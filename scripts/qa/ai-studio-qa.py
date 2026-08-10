import asyncio, json
from playwright.async_api import async_playwright
BASE="http://localhost:8080"
AI=["/mock-interviews","/resume-review","/ai-tools","/resume-interview-kit"]
async def main():
    out={"errors":[],"pages":{},"nav":{}}
    async with async_playwright() as p:
        b=await p.chromium.launch(headless=True)
        ctx=await b.new_context(viewport={"width":1280,"height":1800})
        page=await ctx.new_page()
        page.on("console", lambda m: out["errors"].append(f"{m.type}:{m.text[:160]}") if m.type=="error" else None)
        for theme in ["light","dark"]:
            for path in AI:
                await page.goto(BASE+path, wait_until="domcontentloaded")
                await page.wait_for_timeout(1200)
                await page.evaluate("t=>{document.documentElement.classList.toggle('dark', t==='dark')}", theme)
                await page.wait_for_timeout(400)
                key=f"{theme}{path}"
                out["pages"][key]={
                  "paywall": await page.locator('[data-testid="ai-paywall"], h1').count(),
                  "trust": await page.locator('[data-testid="ai-studio-trust"]').count(),
                  "stepper": await page.locator('[data-testid="ai-studio-stepper"]').count(),
                  "price299": await page.get_by_text("299").count(),
                  "h1": (await page.locator("h1").first.inner_text())[:60],
                }
                await page.screenshot(path=f"/tmp/browser/qa/{theme}{path.replace('/','_')}.png")
        # navbar More panel
        for w,h in [(1440,900),(768,1000),(390,844)]:
            await page.set_viewport_size({"width":w,"height":h})
            await page.goto(BASE+"/", wait_until="domcontentloaded")
            await page.wait_for_timeout(1000)
            btn=page.get_by_role("button", name="More")
            mobile = await btn.count()==0
            if mobile:
                btn=page.get_by_role("button", name="Toggle menu")
                if await btn.count()==0:
                    btn=page.locator("header button").last
            res={"mobile":mobile,"btn":await btn.count()}
            if await btn.count():
                await btn.first.click(); await page.wait_for_timeout(500)
                panel=page.locator('[data-testid="more-panel"]' if not mobile else '#mobile-menu, [data-testid="more-panel"], nav [role="region"]')
                res["open"]=await panel.count() and await panel.first.is_visible()
                await page.keyboard.press("Escape"); await page.wait_for_timeout(400)
                res["escape_closes"]= not (await panel.count() and await panel.first.is_visible())
                await btn.first.click(); await page.wait_for_timeout(400)
                links=page.locator('[data-testid="more-panel"] a' if not mobile else 'header a[href], [data-testid="more-panel"] a')
                res["links"]=await links.count()
                if await links.count():
                    await links.first.click(); await page.wait_for_timeout(900)
                    res["closes_on_nav"]= not (await panel.count() and await panel.first.is_visible())
                    res["url"]=page.url
            out["nav"][f"{w}x{h}"]=res
        await b.close()
    out["errors"]=sorted(set(e for e in out["errors"] if "forwardRef" not in e))
    open("/tmp/browser/qa/out.json","w").write(json.dumps(out,indent=1))
asyncio.run(main())
