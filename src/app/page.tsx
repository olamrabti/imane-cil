import { CallDock } from "@/components/call-dock";
import { Cabinet } from "@/components/sections/cabinet";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Mission } from "@/components/sections/mission";
import { Process } from "@/components/sections/process";
import { Reviews } from "@/components/sections/reviews";
import { Services } from "@/components/sections/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Mission />
        <Services />
        <Cabinet />
        <Process />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <CallDock />
    </>
  );
}
