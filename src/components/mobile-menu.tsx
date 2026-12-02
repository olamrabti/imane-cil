"use client";

import { useState } from "react";
import { MenuIcon, PhoneIcon } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { clinic, navigation } from "@/content/clinic";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="ghost" size="icon" className="lg:hidden" />}>
        <MenuIcon aria-hidden className="size-6" />
        <span className="sr-only">Ouvrir le menu</span>
      </SheetTrigger>
      <SheetContent side="right" className="gap-0 p-6 pt-20">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Sections du site</SheetDescription>
        <nav aria-label="Navigation mobile">
          <ul className="flex flex-col">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={close}
                  className="block border-b border-line py-4 font-heading text-2xl text-brand-deep outline-none focus-visible:text-royal"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto flex flex-col gap-3">
          <a href="#contact" onClick={close} className={buttonVariants({ size: "lg" })}>
            Prendre rendez-vous
          </a>
          <a href={`tel:${clinic.phone.e164}`} className={buttonVariants({ variant: "outline", size: "lg" })}>
            <PhoneIcon aria-hidden />
            {clinic.phone.display}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
