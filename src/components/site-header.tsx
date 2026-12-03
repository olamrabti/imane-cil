import { cn } from "cn";

import { Logo } from "@/components/brand/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { buttonVariants } from "@/components/ui/button";
import { navigation } from "@/content/clinic";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4 lg:gap-8">
        <Logo />

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-sm text-[0.9375rem] whitespace-nowrap text-slate-ink transition-colors duration-150 hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" className={cn(buttonVariants({ size: "sm" }), "hidden h-10 px-5 sm:inline-flex")}>
            Prendre rendez-vous
          </a>
          <MobileMenu />
        </div>
      </div>
      <div aria-hidden className="header-edge absolute inset-x-0 bottom-0 h-px bg-line" />
    </header>
  );
}
