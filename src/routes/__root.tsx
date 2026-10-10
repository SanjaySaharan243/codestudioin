import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import { QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "next-themes";
import { AuthProvider } from "@/contexts/AuthContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { CookieConsent } from "@/components/CookieConsent";
import { AITutorButton } from "@/components/AITutorButton";
import { ScrollToTop } from "@/components/ScrollToTop";
import { RouteSeo } from "@/components/RouteSeo";
import { useGlobalEffects } from "@/hooks/useGlobalEffects";
import NotFound from "@/pages/NotFound";
import appCss from "@/styles.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "5fzQD4JvWx7iT7vMSaGFxUgWlRvxg_sKiKkPYWk2PQo" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png" },
    ],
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
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="launch-site">
        <QueryClientProvider client={queryClient}>
          <HelmetProvider>
            <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
              <AuthProvider>
                <TooltipProvider>
                  <ScrollToTop />
                  <RouteSeo />
                  <GlobalEffects />
                  <Outlet />
                  <AITutorButton />
                  <CookieConsent />
                  <Toaster />
                </TooltipProvider>
              </AuthProvider>
            </ThemeProvider>
          </HelmetProvider>
        </QueryClientProvider>
        <Scripts />
      </body>
    </html>
  );
}
