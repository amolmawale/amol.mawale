import type { Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, Manrope } from "next/font/google";
import { NoiseOverlay } from "@/components/graphics/NoiseOverlay";
import { Spotlight } from "@/components/graphics/Spotlight";
import { Footer } from "@/components/layout/Footer";
import { InlineScript } from "@/components/layout/InlineScript";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { SkipLink } from "@/components/layout/SkipLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { getNavItems } from "@/lib/navigation";
import { rootMetadata } from "@/lib/metadata";
import { personJsonLd } from "@/lib/structured-data";
import { themeInitScript } from "@/lib/theme";
import { getCurrentYear } from "@/lib/year";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata = rootMetadata();

export const viewport: Viewport = {
  themeColor: "#0B0D10",
  colorScheme: "dark light",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [items, year] = await Promise.all([getNavItems(), getCurrentYear()]);

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${manrope.variable} ${ibmPlexMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        <InlineScript html={themeInitScript} />
      </head>
      <body className="relative flex min-h-full flex-col bg-background text-foreground">
        <MotionProvider>
          <NoiseOverlay />
          <Spotlight />
          <SkipLink />
          <Navbar items={items} />
          <main id="content" className="relative z-[3] flex-1">
            {children}
          </main>
          <Footer items={items} year={year} />
        </MotionProvider>
        <JsonLd data={personJsonLd()} />
      </body>
    </html>
  );
}
