import { MapPinIcon, MessageCircleIcon, PhoneIcon } from "lucide-react";

import { AppointmentForm } from "@/components/sections/appointment-form";
import { OpeningHours } from "@/components/sections/opening-hours";
import { clinic } from "@/content/clinic";
import { whatsappUrl } from "@/lib/whatsapp";

const channels = [
  { icon: PhoneIcon, label: "Téléphone", value: clinic.phone.display, href: `tel:${clinic.phone.e164}`, external: false },
  { icon: MessageCircleIcon, label: "WhatsApp", value: clinic.phone.display, href: whatsappUrl(), external: true },
  {
    icon: MapPinIcon,
    label: "Adresse",
    value: `${clinic.address.street}, ${clinic.address.city}`,
    href: clinic.mapsUrl,
    external: true,
  },
] as const;

const mapSrc = `https://www.google.com/maps?q=${clinic.geo.lat},${clinic.geo.lng}&z=16&output=embed`;

export function Contact() {
  return (
    <section id="contact" className="bg-mist-soft py-24 md:py-32">
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-normal sm:text-5xl">Prendre rendez-vous</h2>
          <p className="mt-5 text-lg text-slate-ink">
            Remplissez le formulaire : votre demande s’ouvre dans WhatsApp, prête à être envoyée.
            Vous pouvez aussi nous appeler directement.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-3xl bg-white p-6 shadow-[0_1px_2px_rgb(26_33_99/0.05)] sm:p-10">
            <AppointmentForm />
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-[0_1px_2px_rgb(26_33_99/0.05)] sm:p-8">
              <ul className="grid gap-5">
                {channels.map(({ icon: Icon, label, value, href, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external && { target: "_blank", rel: "noreferrer" })}
                      className="group flex items-start gap-4 rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-brand">
                        <Icon aria-hidden className="size-[1.125rem]" />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-sm text-slate-ink">{label}</span>
                        <span className="font-semibold text-brand-deep underline-offset-4 group-hover:underline">
                          {value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-line pt-6">
                <OpeningHours />
              </div>
          </div>
        </div>

        <iframe
          title={`Plan d’accès au ${clinic.name}`}
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="mt-6 h-80 w-full rounded-3xl border-0 bg-mist md:h-96"
        />
      </div>
    </section>
  );
}
