"use client";

import { useState } from "react";
import { MenuIcon, PhoneIcon } from "lucide-react";

import { FacebookIcon, InstagramIcon } from "@/components/brand/social-icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { clinic, navigation } from "@/content/clinic";

const socialLinks = [
  { icon: InstagramIcon, label: "Instagram", href: clinic.socials.instagram },
  { icon: FacebookIcon, label: "Facebook", href: clinic.socials.facebook },
] as const;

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
          <div className="mb-2 flex items-center gap-2.5">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full border border-line text-sm font-medium text-brand-deep transition-colors duration-150 hover:bg-mist-soft focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
              >
                <Icon aria-hidden className="size-4 text-brand" />
                {label}
              </a>
            ))}
          </div>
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
