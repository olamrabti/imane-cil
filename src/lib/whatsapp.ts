import { clinic } from "@/content/clinic";

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${clinic.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
