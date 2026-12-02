import Image from "next/image";
import { AccessibilityIcon, PhoneIcon, StarIcon } from "lucide-react";

import imane from "@/assets/photos/imane.webp";
import { Watercolor } from "@/components/brand/watercolor";
import { buttonVariants } from "@/components/ui/button";
import { clinic } from "@/content/clinic";

const facts = [
  { icon: StarIcon, text: `${clinic.rating.value.toLocaleString("fr-FR")} sur Google, ${clinic.rating.count} avis` },
  { icon: AccessibilityIcon, text: "Entrée accessible en fauteuil" },
] as const;

const stagger = (step: number) => ({ animationDelay: `${120 + step * 70}ms` });

export function Hero() {
  return (
    <section id="top" className="relative overflow-clip border-b border-line bg-mist-soft">
      <div className="container-page grid items-end gap-8 pt-10 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-20">
        <div className="pb-2 lg:pb-24">
          <h1
            className="animate-rise text-[2.625rem] leading-[1.05] font-normal tracking-[-0.015em] sm:text-6xl lg:text-[4.25rem]"
            style={stagger(0)}
          >
            Soulager la douleur, retrouver le mouvement.
          </h1>
          <p className="animate-rise mt-6 max-w-xl text-lg text-slate-ink" style={stagger(1)}>
            Kinésithérapie et physiothérapie à Errachidia : une prise en charge personnalisée pour
            vous accompagner vers une meilleure santé et le retour à l’autonomie.
          </p>
          <div className="animate-rise mt-8 flex flex-wrap gap-3" style={stagger(2)}>
            <a href="#contact" className={buttonVariants({ size: "lg" })}>
              Prendre rendez-vous
            </a>
            <a href={`tel:${clinic.phone.e164}`} className={buttonVariants({ size: "lg", variant: "outline" })}>
              <PhoneIcon aria-hidden />
              Appeler le centre
            </a>
          </div>
          <ul className="animate-rise mt-10 flex flex-wrap gap-x-7 gap-y-3 text-[0.9375rem] text-slate-ink" style={stagger(3)}>
            {facts.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-2.5 whitespace-nowrap">
                <Icon aria-hidden className="mt-0.5 size-[1.125rem] shrink-0 text-royal" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <figure className="relative mx-auto w-full max-w-[26rem] sm:max-w-[30rem] lg:max-w-none">
          <Watercolor className="absolute inset-x-[-6%] top-[-2%] aspect-square lg:inset-x-[-10%] lg:top-[-4%]" />
          <Image
            src={imane}
            alt={`${clinic.practitioner}, kinésithérapeute, dans son cabinet`}
            preload
            sizes="(min-width: 1024px) 34rem, 90vw"
            className="animate-rise relative mx-auto block w-[90%] lg:w-[88%]"
            style={{ animationDelay: "260ms", animationDuration: "1000ms" }}
          />
          <figcaption
            className="animate-rise absolute inset-x-0 bottom-3 mx-auto w-fit rounded-xl border border-line/80 bg-white px-4 py-2 text-center shadow-[0_6px_20px_rgb(26_33_99/0.08)] lg:inset-x-auto lg:bottom-6 lg:left-2 lg:mx-0 lg:rounded-2xl lg:px-5 lg:py-3.5 lg:text-left"
            style={{ animationDelay: "620ms" }}
          >
            <span className="block font-heading text-lg text-brand-deep lg:text-xl">{clinic.practitioner}</span>
            <span className="text-xs text-slate-ink lg:text-sm">Kinésithérapeute, physiothérapeute</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
