import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { SiteLayout } from "@/components/layout/site-layout";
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "AutoGlass Pro",
  description:
    "AutoGlass Pro is a portfolio project: a modern automotive glass service website.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable} scroll-pt-20`}>
      <body className="flex min-h-dvh flex-col">
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
