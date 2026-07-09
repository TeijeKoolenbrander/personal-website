import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <div className="flex min-h-screen flex-col bg-bg text-fg">
        {/* Header region: name wordmark + global nav + theme toggle (Feature 002). */}
        <header className="border-b border-border">
          <SiteHeader />
        </header>

        <main
          id="main"
          className="mx-auto w-full max-w-[var(--measure)] flex-1 px-[var(--gutter)] py-12"
        >
          {children}
        </main>

        {/* Footer region: secondary nav + socials from SiteConfig (Feature 002). */}
        <footer className="border-t border-border">
          <SiteFooter />
        </footer>
      </div>
    </>
  );
}
