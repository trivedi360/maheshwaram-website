import type { Metadata } from "next";
import localFont from "next/font/local";
import { BrandedLoader } from "@/components/branded-loader";
import { InitialLoadIndicator } from "@/components/initial-load-indicator";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { hotel } from "@/content/site";
import "./globals.css";

const dmSans = localFont({
  src: "./fonts/dm-sans.woff2",
  variable: "--font-dm-sans",
  weight: "400 800",
  display: "swap",
});

const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-regular.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  icons: { icon: "/assets/logo/07_black_gold_square_badge.svg" },
  title: {
    default: `${hotel.name} | ${hotel.location}`,
    template: `%s | ${hotel.name}`,
  },
  description: `${hotel.name} in ${hotel.location}. Explore rooms, furnished flats and facilities, and contact the hotel about your stay.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${cormorant.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col">
          {children}
        </main>
        <SiteFooter />
        <InitialLoadIndicator>
          <BrandedLoader placement="initial" />
        </InitialLoadIndicator>
      </body>
    </html>
  );
}
