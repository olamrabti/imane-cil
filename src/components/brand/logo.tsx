import Image from "next/image";
import { cn } from "cn";

import monogram from "@/assets/brand/monogram.svg";
import { clinic } from "@/content/clinic";

type LogoProps = {
  className?: string;
  inverted?: boolean;
  withTagline?: boolean;
};

export function Logo({ className, inverted = false, withTagline = false }: LogoProps) {
  return (
    <a
      href="#top"
      className={cn("flex items-center gap-3 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/60", className)}
    >
      <Image src={monogram} alt="" className={cn("h-9 w-auto", inverted && "brightness-0 invert")} priority />
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span className={cn("font-heading text-xl font-medium", inverted ? "text-white" : "text-brand")}>
          {clinic.name}
        </span>
        {withTagline && (
          <span className={cn("mt-1 text-[0.8125rem]", inverted ? "text-white/70" : "text-slate-ink")}>
            Kinésithérapie et physiothérapie
          </span>
        )}
      </span>
    </a>
  );
}
