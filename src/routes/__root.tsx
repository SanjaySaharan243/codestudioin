import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { AuthProvider } from "@/contexts/AuthContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { CookieConsent } from "@/components/CookieConsent";
import { AITutorButton } from "@/components/AITutorButton";
import { ScrollToTop } from "@/components/ScrollToTop";
import { useGlobalEffects } from "@/hooks/useGlobalEffects";
import NotFound from "@/pages/NotFound";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { getSiteAnalyticsConfig } from "@/lib/site-config.functions";
import appCss from "@/styles.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "5fzQD4JvWx7iT7vMSaGFxUgWlRvxg_sKiKkPYWk2PQo" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png" },
    ],
  }),
  loader: ({ context }) =>
    context.queryClient.ensureQueryData({
      queryKey: ["site-analytics-config"],
      queryFn: () => getSiteAnalyticsConfig(),
      staleTime: Infinity,
    }),
  component: RootDocument,
  notFoundComponent: NotFound,
});

function GlobalEffects() {
  useGlobalEffects();
  return null;
}

function RootDocument() {
  const { queryClient } = Route.useRouteContext();
  const analytics = Route.useLoaderData();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('cs-theme-v2');var h=document.documentElement;if(t!=='theme-arctic'){h.classList.add('dark','theme-midnight')}else{h.classList.add('theme-arctic')}}catch(e){}" }} />
      </head>
      <body className="launch-site">
        <QueryClientProvider client={queryClient}>
            <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
              <AuthProvider>
                <TooltipProvider>
                  <ScrollToTop />
                  <GlobalEffects />
                  <Outlet />
                  <AITutorButton />
                  <CookieConsent />
                  <GoogleAnalytics measurementId={analytics?.measurementId ?? null} />
                  <Toaster />
                </TooltipProvider>
              </AuthProvider>
            </ThemeProvider>
        </QueryClientProvider>
        <Scripts />
      </body>
    </html>
  );
}
