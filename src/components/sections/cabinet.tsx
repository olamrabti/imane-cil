import { AccessibilityIcon, CheckIcon } from "lucide-react";

import { CabinetGallery } from "@/components/sections/cabinet-gallery";
import { equipment } from "@/content/clinic";

export function Cabinet() {
  return (
    <section id="cabinet" className="bg-brand-deep py-20 text-white md:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-normal text-white sm:text-5xl">Le cabinet</h2>
          <p className="mt-3 text-lg text-white/80">
            Une salle de rééducation lumineuse et du matériel de physiothérapie moderne, utilisés
            selon les indications et les besoins de chaque patient.
          </p>
        </div>
      </div>

      <CabinetGallery />

      <div className="container-page mt-10 md:mt-12">
        <div className="grid gap-6 border-t border-white/15 pt-8 lg:grid-cols-[1fr_minmax(17rem,21rem)] lg:items-center lg:gap-10">
          <ul className="flex max-w-2xl flex-wrap gap-x-7 gap-y-3">
            {equipment.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[0.96875rem] text-white/90">
                <CheckIcon aria-hidden className="size-4 shrink-0 text-sky" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="flex items-start gap-3 border-t border-white/12 pt-5 text-[0.9375rem] text-white/80 lg:border-t-0 lg:border-l lg:border-white/15 lg:pt-0 lg:pl-8">
            <AccessibilityIcon aria-hidden className="mt-0.5 size-5 shrink-0 text-sky" />
            <span>L’entrée du centre est accessible aux personnes en fauteuil roulant.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
