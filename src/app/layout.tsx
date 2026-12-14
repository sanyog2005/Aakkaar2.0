import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/footer";
import { Intro } from "@/components/intro";
import { Nav } from "@/components/nav";
import { SectionElevation } from "@/components/section-elevation";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ViewLabel } from "@/components/view-label";
import { SiteJsonLd } from "@/components/site-jsonld";
import { site } from "@/content/site";
import { siteOrigin } from "@/lib/seo";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: {
    default: `${site.fullName} — Architecture and home construction in Delhi`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.fullName,
  authors: [{ name: site.fullName, url: siteOrigin() }],
  creator: site.fullName,
  category: "architecture",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    siteName: site.fullName,
    locale: "en_IN",
    type: "website",
    description: site.description,
    images: [{ url: site.hero.src, alt: site.hero.alt }],
  },
  twitter: {
    card: "summary_large_image",
    description: site.description,
    images: [site.hero.src],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${outfit.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full bg-paper font-sans text-ink antialiased">
        <SiteJsonLd />
        <Script id="aakar-intro-flag" strategy="beforeInteractive">
          {`try{var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var seen=sessionStorage.getItem("aakar-intro-seen")==="1";if(!reduce&&!seen)document.documentElement.dataset.intro="pending";}catch(e){}`}
        </Script>
        <div id="aakar-intro" className="intro-overlay" aria-hidden="true">
          <div id="aakar-intro-lockup" className="text-center">
            <svg className="mx-auto h-16 w-16 text-ink" viewBox="0 0 80 80" aria-hidden="true">
              <rect data-intro-line className="sheet-line" x="10" y="10" width="60" height="60" pathLength="1" />
              <rect data-intro-line className="sheet-line" x="26" y="26" width="28" height="28" pathLength="1" />
            </svg>
            <p className="eyebrow mt-6">Studio</p>
            <p className="mt-3 font-serif text-6xl tracking-[-0.04em] md:text-7xl">{site.name}</p>
          </div>
        </div>
        <SmoothScroll>
          <a href="#content" className="skip-link">
            Skip to content
          </a>
          <Intro />
          <Nav />
          <SectionElevation />
          <ViewLabel />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
