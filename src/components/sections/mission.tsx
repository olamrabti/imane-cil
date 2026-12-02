import Image from "next/image";

import accompagnement from "@/assets/photos/accompagnement.jpg";
import consultation from "@/assets/photos/consultation.jpg";
import { Reveal } from "@/components/motion/reveal";
import { mission } from "@/content/clinic";

export function Mission() {
  return (
    <section id="mission" className="py-24 md:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-24">
        <div className="relative order-last grid grid-cols-[1.2fr_1fr] items-start gap-4 lg:order-first">
          <Reveal className="overflow-hidden rounded-3xl">
            <Image
              src={consultation}
              alt="Consultation et bilan avec une patiente"
              placeholder="blur"
              sizes="(min-width: 1024px) 26rem, 55vw"
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>
          <Reveal className="mt-20 overflow-hidden rounded-3xl" delay={0.15}>
            <Image
              src={accompagnement}
              alt="La thérapeute tient les mains d’une patiente pour la rassurer"
              placeholder="blur"
              sizes="(min-width: 1024px) 22rem, 45vw"
              className="aspect-[3/4] w-full object-cover"
            />
          </Reveal>
        </div>

        <div>
          <h2 className="text-4xl font-normal sm:text-5xl">Notre mission</h2>
          <p className="mt-8 max-w-[34ch] font-heading text-2xl leading-snug text-brand-deep sm:text-[1.625rem]">
            {mission}
          </p>
        </div>
      </div>
    </section>
  );
}
