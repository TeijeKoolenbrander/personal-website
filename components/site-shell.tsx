import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <div className="flex min-h-screen flex-col bg-bg text-fg">
        {/* Header region: hosts the theme toggle now; Feature 002 adds nav here. */}
        <header className="border-b border-border">
          <div className="mx-auto flex w-full max-w-[var(--measure)] items-center justify-between px-[var(--gutter)] py-4">
            <span className="font-bold">Teije Koolenbrander</span>
            <ThemeToggle />
          </div>
        </header>

        <main
          id="main"
          className="mx-auto w-full max-w-[var(--measure)] flex-1 px-[var(--gutter)] py-12"
        >
          {children}
        </main>

        {/* Footer placeholder; Feature 002 adds footer nav + socials. */}
        <footer className="border-t border-border">
          <div className="mx-auto w-full max-w-[var(--measure)] px-[var(--gutter)] py-6 text-sm text-muted" />
        </footer>
      </div>
    </>
  );
}
