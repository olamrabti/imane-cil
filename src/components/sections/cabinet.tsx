import Image from "next/image";
import { AccessibilityIcon, CheckIcon } from "lucide-react";

import cabinet from "@/assets/photos/cabinet.jpg";
import { equipment } from "@/content/clinic";

export function Cabinet() {
  return (
    <section id="cabinet" className="bg-brand-deep py-20 text-white md:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.12fr] lg:items-center lg:gap-16 xl:gap-20">
        <div>
          <h2 className="text-4xl font-normal text-white sm:text-5xl">Le cabinet</h2>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            Une salle de rééducation lumineuse et du matériel de physiothérapie moderne, utilisés
            selon les indications et les besoins de chaque patient.
          </p>

          <ul className="mt-9 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
            {equipment.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 sm:last:odd:col-span-2"
              >
                <CheckIcon aria-hidden className="mt-1 size-4 shrink-0 text-sky" />
                <span className="text-white/90">{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-9 flex max-w-xl items-start gap-3 border-t border-white/15 pt-6 text-[0.9375rem] text-white/80">
            <AccessibilityIcon aria-hidden className="mt-0.5 size-5 shrink-0 text-sky" />
            L’entrée du centre est accessible aux personnes en fauteuil roulant.
          </p>
        </div>

        <div className="max-w-2xl overflow-hidden rounded-3xl lg:max-w-none">
          <Image
            src={cabinet}
            alt="La salle de rééducation du centre, avec tapis, ballons et espaliers"
            placeholder="blur"
            sizes="(min-width: 1024px) 38rem, (min-width: 640px) 42rem, 100vw"
            className="aspect-[3/2] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
