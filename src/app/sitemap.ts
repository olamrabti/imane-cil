import type { MetadataRoute } from "next";

import cabinet from "@/assets/photos/cabinet.jpg";
import imane from "@/assets/photos/imane.webp";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "monthly",
      priority: 1,
      images: [imane, cabinet, ...services.map((service) => service.image)].map((image) =>
        absoluteUrl(image.src),
      ),
    },
  ];
}
