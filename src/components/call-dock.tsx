import { MessageCircleIcon, PhoneIcon } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { clinic } from "@/content/clinic";
import { whatsappUrl } from "@/lib/whatsapp";

/** Phone-sized shortcut bar; it slides in once the hero's own buttons have scrolled away. */
export function CallDock() {
  return (
    <div className="call-dock fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a href={`tel:${clinic.phone.e164}`} className={buttonVariants({ variant: "outline" })}>
          <PhoneIcon aria-hidden />
          Appeler
        </a>
        <a href={whatsappUrl()} target="_blank" rel="noreferrer" className={buttonVariants()}>
          <MessageCircleIcon aria-hidden />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
