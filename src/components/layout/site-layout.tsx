import type { ReactNode } from "react";
import { MAIN_CONTENT_ID } from "@/lib/navigation";
import { Footer } from "./footer";
import { Header } from "./header";

/** Global page frame: skip link, sticky header, main content, footer. */
export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href={`#${MAIN_CONTENT_ID}`}
        className="text-button sr-only rounded-small bg-background-main px-3 py-2 text-text-primary focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
      >
        Skip to main content
      </a>
      <Header />
      <main id={MAIN_CONTENT_ID} tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}
