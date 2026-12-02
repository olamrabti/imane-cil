import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, Newsreader } from "next/font/google";

import { Toaster } from "@/components/ui/sonner";
import { clinic } from "@/content/clinic";
import { keywords, siteDescription, siteTitle } from "@/content/seo";
import { siteUrl } from "@/lib/site";
import { structuredData } from "@/lib/structured-data";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: siteTitle, template: `%s | ${clinic.name}` },
  description: siteDescription,
  keywords,
  applicationName: clinic.name,
  authors: [{ name: clinic.practitioner }],
  creator: clinic.practitioner,
  publisher: clinic.fullName,
  category: "health",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: clinic.fullName,
    description: siteDescription,
    url: "/",
    siteName: clinic.name,
    locale: "fr_MA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: clinic.fullName,
    description: siteDescription,
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  other: {
    "geo.region": "MA-08",
    "geo.placename": clinic.address.city,
    "geo.position": `${clinic.geo.lat};${clinic.geo.lng}`,
    ICBM: `${clinic.geo.lat}, ${clinic.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${newsreader.variable} ${atkinson.variable}`}>
      <body>
        {children}
        <Toaster position="top-center" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
