import Image from "next/image";
import { AccessibilityIcon, CheckIcon } from "lucide-react";

import cabinet from "@/assets/photos/cabinet.jpg";
import { Reveal } from "@/components/motion/reveal";
import { equipment } from "@/content/clinic";

export function Cabinet() {
  return (
    <section id="cabinet" className="bg-brand-deep py-24 text-white md:py-32">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <Reveal className="overflow-hidden rounded-3xl">
          <Image
            src={cabinet}
            alt="La salle de rééducation du centre, avec tapis, ballons et espaliers"
            placeholder="blur"
            sizes="(min-width: 1024px) 36rem, 100vw"
            className="aspect-[3/2] w-full object-cover"
          />
        </Reveal>

        <div>
          <h2 className="text-4xl font-normal text-white sm:text-5xl">Le cabinet</h2>
          <p className="mt-6 text-lg text-white/80">
            Une salle de rééducation lumineuse et du matériel de physiothérapie moderne, utilisés
            selon les indications et les besoins de chaque patient.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {equipment.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckIcon aria-hidden className="mt-1 size-4 shrink-0 text-sky" />
                <span className="text-white/90">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 flex items-start gap-3 rounded-2xl bg-white/8 p-5 text-white/85">
            <AccessibilityIcon aria-hidden className="mt-0.5 size-5 shrink-0 text-sky" />
            L’entrée du centre est accessible aux personnes en fauteuil roulant.
          </p>
        </div>
      </div>
    </section>
  );
}
