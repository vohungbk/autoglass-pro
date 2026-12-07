import type { Metadata } from "next";
import { Instrument_Serif, Inter, Manrope } from "next/font/google";
import { SiteLayout } from "@/components/layout/site-layout";
import { robotsDirective, siteOrigin } from "@/lib/seo";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

/** Italic serif for the accent words of headings. Decorative styling only. */
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
});

/**
 * Site-wide defaults. Each page sets its own title, description, canonical and Open Graph through
 * `pageMetadata`. The robots directive is set here too, so a response without page metadata
 * (such as the Custom 404) is still `noindex`.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "AutoGlass Pro",
  description:
    "AutoGlass Pro is a portfolio project: a modern automotive glass service website.",
  robots: robotsDirective,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable} ${instrumentSerif.variable} scroll-pt-20`}>
      <body className="flex min-h-dvh flex-col">
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
