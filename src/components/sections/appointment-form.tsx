"use client";

import { SendIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/content/services";
import { whatsappUrl } from "@/lib/whatsapp";

const slots = ["Le matin", "L’après-midi", "Peu importe"] as const;

const fieldClass = "h-12 rounded-xl bg-white px-4 text-base";

function composeMessage(data: FormData) {
  const field = (name: string) => String(data.get(name) ?? "").trim();
  return [
    `Bonjour, je souhaite prendre rendez-vous au centre.`,
    `Nom : ${field("name")}`,
    field("service") && `Soin : ${field("service")}`,
    field("slot") && `Préférence : ${field("slot").toLowerCase()}`,
    field("message") && `Message : ${field("message")}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function AppointmentForm() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.open(whatsappUrl(composeMessage(new FormData(event.currentTarget))), "_blank", "noopener");
    toast.success("WhatsApp s’ouvre avec votre message", {
      description: "Il ne vous reste plus qu’à l’envoyer. Nous vous répondons pendant les horaires d’ouverture.",
    });
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="name">Nom et prénom</Label>
        <Input id="name" name="name" autoComplete="name" required className={fieldClass} />
      </div>

      <div className="grid gap-2">
        <Label id="service-label">Soin souhaité</Label>
        <Select name="service">
          <SelectTrigger aria-labelledby="service-label" className={`${fieldClass} w-full`}>
            <SelectValue placeholder="Je ne sais pas encore" />
          </SelectTrigger>
          <SelectContent>
            {services.map((service) => (
              <SelectItem key={service.id} value={service.name} className="py-2 text-[0.9375rem]">
                {service.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-3">
        <Label id="slot-label">Moment préféré</Label>
        <RadioGroup name="slot" aria-labelledby="slot-label" defaultValue={slots[2]} className="flex flex-wrap gap-x-6 gap-y-3">
          {slots.map((slot) => (
            <Label key={slot} className="flex items-center gap-2.5 font-normal text-ink">
              <RadioGroupItem value={slot} />
              {slot}
            </Label>
          ))}
        </RadioGroup>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="message">
          Message <span className="font-normal text-slate-ink">(facultatif)</span>
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Ordonnance, douleur, disponibilités…"
          className="min-h-24 rounded-xl bg-white px-4 py-3 text-base"
        />
      </div>

      <Button type="submit" size="lg" className="mt-1 w-full sm:w-auto sm:justify-self-start">
        <SendIcon aria-hidden />
        Envoyer sur WhatsApp
      </Button>
    </form>
  );
}
