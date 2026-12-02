import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, Newsreader } from "next/font/google";

import { Toaster } from "@/components/ui/sonner";
import { clinic } from "@/content/clinic";
import { services } from "@/content/services";
import { formatMinutes, weekSchedule } from "@/lib/hours";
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

const description =
  "Kinésithérapie, physiothérapie, rééducation périnéale, préparation à l’accouchement et drainage lymphatique à Errachidia. Une prise en charge personnalisée, humaine et bienveillante.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: `${clinic.name}, kinésithérapie et physiothérapie à Errachidia`,
  description,
  openGraph: {
    title: clinic.fullName,
    description,
    locale: "fr_MA",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Physiotherapy",
  name: clinic.fullName,
  description,
  telephone: clinic.phone.e164,
  address: {
    "@type": "PostalAddress",
    streetAddress: clinic.address.street,
    addressLocality: clinic.address.city,
    postalCode: clinic.address.postalCode,
    addressCountry: clinic.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: clinic.geo.lat, longitude: clinic.geo.lng },
  hasMap: clinic.mapsUrl,
  availableLanguage: ["fr", "ar"],
  openingHoursSpecification: weekSchedule.flatMap((day) =>
    day.intervals.map((interval) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: dayNames[day.isoDay - 1],
      opens: formatMinutes(interval.open),
      closes: formatMinutes(interval.close),
    })),
  ),
  availableService: services.map((service) => ({
    "@type": "MedicalTherapy",
    name: service.name,
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${newsreader.variable} ${atkinson.variable}`}>
      <body>
        {children}
        <Toaster position="top-center" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
