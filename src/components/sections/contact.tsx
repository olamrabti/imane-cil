import { ArrowUpRightIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from "lucide-react";

import { FacebookIcon, InstagramIcon } from "@/components/brand/social-icons";
import { AppointmentForm } from "@/components/sections/appointment-form";
import { OpeningHours } from "@/components/sections/opening-hours";
import { buttonVariants } from "@/components/ui/button";
import { clinic } from "@/content/clinic";
import { whatsappUrl } from "@/lib/whatsapp";

const socialLinks = [
  { icon: InstagramIcon, label: "Instagram", href: clinic.socials.instagram },
  { icon: FacebookIcon, label: "Facebook", href: clinic.socials.facebook },
] as const;

const mapSrc = `https://www.google.com/maps?q=${clinic.geo.lat},${clinic.geo.lng}&z=16&output=embed`;

export function Contact() {
  return (
    <section id="contact" className="bg-mist-soft py-20 md:py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-normal sm:text-5xl">Prendre rendez-vous</h2>
          <p className="mt-4 text-lg text-slate-ink">
            Remplissez le formulaire : votre demande s’ouvre dans WhatsApp, prête à être envoyée.
            Vous pouvez aussi nous appeler directement.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.22fr_1fr]">
          <div className="rounded-3xl border border-line/70 bg-white p-6 sm:p-8 lg:p-10">
            <AppointmentForm />
          </div>

          <div className="flex flex-col rounded-3xl border border-line/70 bg-white p-6 sm:p-8 lg:p-9">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:flex-col lg:items-start lg:gap-5">
              <div>
                <h3 className="font-sans text-sm font-medium text-slate-ink">Téléphone & WhatsApp</h3>
                <a
                  href={`tel:${clinic.phone.e164}`}
                  className="mt-1.5 inline-block rounded-md font-heading text-3xl font-medium tracking-[-0.02em] tabular-nums text-brand-deep transition-colors duration-150 hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none sm:text-[2.125rem]"
                >
                  {clinic.phone.display}
                </a>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a href={`tel:${clinic.phone.e164}`} className={buttonVariants({ variant: "secondary" })}>
                  <PhoneIcon aria-hidden />
                  Appeler
                </a>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonVariants({ variant: "outline" })}
                >
                  <MessageCircleIcon aria-hidden />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-line pt-7">
              <OpeningHours />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 lg:mt-auto">
              <h3 className="font-sans text-sm font-medium text-slate-ink">Suivre le centre</h3>
              <ul className="flex items-center gap-5">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-md text-[0.9375rem] font-medium text-brand-deep transition-colors duration-150 hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
                    >
                      <Icon aria-hidden className="size-[1.125rem] text-royal" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-line/70 bg-white">
          <div className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex items-start gap-3.5 sm:items-center">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-brand">
                <MapPinIcon aria-hidden className="size-[1.125rem]" />
              </span>
              <div>
                <p className="text-xs font-medium text-slate-ink">Adresse du centre</p>
                <p className="font-semibold text-brand-deep">
                  {clinic.address.street}, {clinic.address.city} {clinic.address.postalCode}
                </p>
              </div>
            </div>
            <a
              href={clinic.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-line px-4 py-2 text-sm font-medium whitespace-nowrap text-brand-deep transition-colors duration-150 hover:border-royal/40 hover:bg-mist-soft focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none sm:self-auto"
            >
              Ouvrir dans Google Maps
              <ArrowUpRightIcon aria-hidden className="size-4 text-royal" />
            </a>
          </div>
          <iframe
            title={`Plan d’accès au ${clinic.name}`}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-72 w-full border-t border-line/70 bg-mist md:h-84"
          />
        </div>
      </div>
    </section>
  );
}
