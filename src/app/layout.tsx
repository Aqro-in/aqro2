import type { Metadata, Viewport } from "next";
import "@fontsource-variable/sora";
import "@fontsource-variable/instrument-sans";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { founders } from "@/content/data";
import { services, site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "AQRO — Creative & Technology Agency",
    template: "%s — AQRO",
  },
  description: site.description,
  keywords: [
    "AQRO",
    "creative agency India",
    "brand creatives",
    "AI video production",
    "AI commercials",
    "app development",
    "web development",
    "Arcane Pictures",
  ],
  authors: [{ name: "AQRO", url: site.url }],
  creator: "AQRO",
  publisher: "AQRO",
  alternates: {
    canonical: "/",
    types: {
      "text/plain": `${site.url}/llms.txt`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: "AQRO",
    locale: "en_IN",
    title: "AQRO — Ideas deserve extraordinary execution",
    description: site.description,
    images: [
      {
        url: "/hero/meenakshi.webp",
        width: 1059,
        height: 1200,
        alt: "AQRO — Creative & Technology Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AQRO — Ideas deserve extraordinary execution",
    description: site.description,
    images: ["/hero/meenakshi.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#004AAD",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/aqro-logo.svg`,
      description: site.description,
      email: site.contact.email,
      telephone: site.contact.phones.map((p) => p.replace(/\s/g, "")),
      address: {
        "@type": "PostalAddress",
        addressCountry: "IN",
      },
      sameAs: site.social
        .map((s) => s.href)
        .filter((href) => !href.startsWith("https://wa.me")),
      founder: founders.map((f) => ({
        "@type": "Person",
        name: f.name,
        jobTitle: f.role,
      })),
      contactPoint: site.contact.phones.map((p) => ({
        "@type": "ContactPoint",
        telephone: p.replace(/\s/g, ""),
        contactType: "sales",
        email: site.contact.email,
        availableLanguage: ["English", "Tamil"],
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AQRO Services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name,
            description: s.short,
            url: `${site.url}${s.href}`,
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PageTransition>
          <Nav />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </PageTransition>
      </body>
    </html>
  );
}
