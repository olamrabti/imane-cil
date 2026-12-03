import Image from "next/image";
import { cn } from "cn";

import logoMark from "@/assets/brand/logo-mark.svg";
import logoMarkWhite from "@/assets/brand/logo-mark-white.svg";
import { clinic } from "@/content/clinic";

type LogoProps = {
  className?: string;
  inverted?: boolean;
  withTagline?: boolean;
};

export function Logo({ className, inverted = false, withTagline = true }: LogoProps) {
  return (
    <a
      href="#top"
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/60 sm:gap-3",
        className,
      )}
    >
      <Image
        src={inverted ? logoMarkWhite : logoMark}
        alt=""
        className="size-10 shrink-0 object-contain sm:size-11"
        preload={!inverted}
      />
      <span className="flex flex-col whitespace-nowrap">
        <span
          className={cn(
            "font-heading text-[1.125rem] leading-[1.08] font-medium tracking-[-0.015em] sm:text-[1.25rem]",
            inverted ? "text-white" : "text-brand-deep",
          )}
        >
          {clinic.name}
        </span>
        {withTagline && (
          <span
            className={cn(
              "mt-1 text-[0.5625rem] leading-none font-medium tracking-[0.055em] uppercase sm:text-[0.625rem] sm:tracking-[0.075em]",
              inverted ? "text-white/65" : "text-slate-ink",
            )}
          >
            Kinésithérapie · Physiothérapie
          </span>
        )}
      </span>
    </a>
  );
}
