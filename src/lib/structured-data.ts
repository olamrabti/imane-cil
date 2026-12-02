import cabinet from "@/assets/photos/cabinet.jpg";
import imane from "@/assets/photos/imane.webp";
import { clinic, faq } from "@/content/clinic";
import { siteDescription } from "@/content/seo";
import { services } from "@/content/services";
import { formatMinutes, weekSchedule } from "@/lib/hours";
import { absoluteUrl } from "@/lib/site";

const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const ids = {
  website: absoluteUrl("/#website"),
  clinic: absoluteUrl("/#clinic"),
  practitioner: absoluteUrl("/#practitioner"),
};

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": ids.website,
      url: absoluteUrl("/"),
      name: clinic.name,
      inLanguage: "fr",
      publisher: { "@id": ids.clinic },
    },
    {
      "@type": ["Physiotherapy", "MedicalClinic"],
      "@id": ids.clinic,
      name: clinic.fullName,
      alternateName: clinic.name,
      description: siteDescription,
      url: absoluteUrl("/"),
      logo: absoluteUrl("/icon-512.png"),
      image: [absoluteUrl(cabinet.src), absoluteUrl(imane.src)],
      telephone: clinic.phone.e164,
      address: {
        "@type": "PostalAddress",
        streetAddress: clinic.address.street,
        addressLocality: clinic.address.city,
        postalCode: clinic.address.postalCode,
        addressRegion: "Drâa-Tafilalet",
        addressCountry: clinic.address.country,
      },
      geo: { "@type": "GeoCoordinates", latitude: clinic.geo.lat, longitude: clinic.geo.lng },
      hasMap: clinic.mapsUrl,
      areaServed: { "@type": "City", name: clinic.address.city },
      sameAs: [clinic.socials.instagram, clinic.socials.facebook],
      knowsLanguage: ["fr", "ar"],
      medicalSpecialty: "Physiotherapy",
      amenityFeature: {
        "@type": "LocationFeatureSpecification",
        name: "Entrée accessible en fauteuil roulant",
        value: true,
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: clinic.rating.value,
        reviewCount: clinic.rating.count,
        bestRating: 5,
      },
      employee: { "@id": ids.practitioner },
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
        description: service.description,
        image: absoluteUrl(service.image.src),
      })),
    },
    {
      "@type": "Person",
      "@id": ids.practitioner,
      name: clinic.practitioner,
      jobTitle: "Kinésithérapeute, physiothérapeute",
      image: absoluteUrl(imane.src),
      worksFor: { "@id": ids.clinic },
      sameAs: [clinic.socials.instagram, clinic.socials.facebook],
    },
    {
      "@type": "FAQPage",
      "@id": absoluteUrl("/#faq"),
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};
