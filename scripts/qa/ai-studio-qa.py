"""Browser QA for the AI studio pages + navbar "More" panel.

Run with the dev server on http://localhost:8080:
    python3 scripts/qa/ai-studio-qa.py
Writes results to /tmp/browser/qa/out.json and screenshots alongside it.
"""
import asyncio, json, os
from playwright.async_api import async_playwright

BASE = "http://localhost:8080"
AI_PAGES = ["/mock-interviews", "/resume-review", "/ai-tools", "/resume-interview-kit"]
OUT_DIR = "/tmp/browser/qa"


async def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    out = {"errors": [], "pages": {}, "nav": {}}
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        ctx = await browser.new_context(viewport={"width": 1280, "height": 1800})
        page = await ctx.new_page()
        page.on("console", lambda m: out["errors"].append(f"{m.type}:{m.text[:160]}") if m.type == "error" else None)

        # --- AI studio parity: light + dark ---
        for theme in ["light", "dark"]:
            for path in AI_PAGES:
                await page.goto(BASE + path, wait_until="domcontentloaded")
                await page.wait_for_timeout(1200)
                await page.evaluate("t => document.documentElement.classList.toggle('dark', t === 'dark')", theme)
                await page.wait_for_timeout(400)
                out["pages"][f"{theme}{path}"] = {
                    "paywall": await page.locator('[data-testid="ai-paywall"]').count(),
                    "trust": await page.locator('[data-testid="ai-studio-trust"]').count(),
                    "price299": await page.get_by_text("299").count(),
                    "h1": (await page.locator("h1").first.inner_text())[:60],
                }
                await page.screenshot(path=f"{OUT_DIR}/{theme}{path.replace('/', '_')}.png")

        # --- Navbar "More" panel (desktop) / drawer (mobile) ---
        for w, h in [(1440, 900), (1024, 900), (768, 1000), (390, 844)]:
            await page.set_viewport_size({"width": w, "height": h})
            await page.goto(BASE + "/", wait_until="domcontentloaded")
            await page.wait_for_timeout(1200)
            more = page.get_by_role("button", name="More", exact=True)
            desktop = await more.count() > 0 and await more.first.is_visible()
            res = {"mode": "desktop" if desktop else "mobile"}
            if desktop:
                panel = page.locator('[data-testid="more-panel"]')
                await more.first.focus()
                await page.keyboard.press("Enter")
                await page.wait_for_timeout(600)
                res["opens"] = await panel.count() > 0 and await panel.first.is_visible()
                res["aria_expanded"] = await more.first.get_attribute("aria-expanded")
                await page.keyboard.press("Escape")
                await page.wait_for_timeout(600)
                res["escape_closes"] = await panel.count() == 0
                res["focus_returns"] = await page.evaluate(
                    "() => document.activeElement?.textContent?.includes('More') ?? false"
                )
                await more.first.click()
                await page.wait_for_timeout(600)
                links = panel.locator("a[href]")
                res["links"] = await links.count()
                href = await links.first.get_attribute("href")
                await links.first.click()
                await page.wait_for_timeout(1200)
                res["closes_on_nav"] = await panel.count() == 0
                res["navigated_to"] = href
            else:
                toggle = page.get_by_role("button", name="Toggle menu")
                res["toggle"] = await toggle.count()
                drawer = page.locator('[data-testid="mobile-menu"]')
                await toggle.first.dispatch_event("click")
                await page.wait_for_timeout(700)
                res["opens"] = await drawer.count() > 0 and await drawer.first.is_visible()
                links = drawer.first.locator("a[href]")
                res["links"] = await links.count()
                href = await links.nth(1).get_attribute("href")
                await links.nth(1).dispatch_event("click")
                await page.wait_for_timeout(1200)
                res["closes_on_nav"] = not (await drawer.count() > 0 and await drawer.first.is_visible())
                res["navigated_to"] = href
            out["nav"][f"{w}x{h}"] = res

        await browser.close()

    noisy = ("forwardRef", "googlesyndication", "adtrafficquality", "google.com/g/collect", "`ref` is not a prop")
    out["errors"] = sorted({e for e in out["errors"] if not any(n in e for n in noisy)})
    with open(f"{OUT_DIR}/out.json", "w") as f:
        json.dump(out, f, indent=1)
    print(json.dumps({"pages": out["pages"], "nav": out["nav"], "errors": out["errors"]}, indent=1))


asyncio.run(main())
