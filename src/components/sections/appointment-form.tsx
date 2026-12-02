"use client";

import { useRef, useState } from "react";
import { MessageCircleIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/content/services";
import { whatsappUrl } from "@/lib/whatsapp";

const slots = ["Le matin", "L’après-midi", "Peu importe"] as const;
const UNDECIDED = "Je ne sais pas encore";

const controlClass =
  "h-12 w-full rounded-xl border-line bg-mist-soft/55 px-4 text-base text-ink transition-[background-color,border-color,box-shadow] duration-150 placeholder:text-slate-ink/60 hover:border-royal/40 focus-visible:bg-white md:text-base";

function composeMessage(data: FormData) {
  const field = (name: string) => String(data.get(name) ?? "").trim();
  const service = field("service");
  const slot = field("slot");
  return [
    `Bonjour, je souhaite prendre rendez-vous au centre.`,
    `Nom : ${field("name")}`,
    service && service !== UNDECIDED && `Soin : ${service}`,
    slot && slot !== "Peu importe" && `Préférence : ${slot.toLowerCase()}`,
    field("message") && `Message : ${field("message")}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function AppointmentForm() {
  const nameRef = useRef<HTMLInputElement>(null);
  const [nameError, setNameError] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();

    if (!name) {
      setNameError(true);
      nameRef.current?.focus();
      return;
    }

    setNameError(false);
    window.open(whatsappUrl(composeMessage(formData)), "_blank", "noopener");
    toast.success("WhatsApp s’ouvre avec votre message", {
      description: "Il ne vous reste plus qu’à l’envoyer. Nous vous répondons pendant les horaires d’ouverture.",
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="name" className="text-[0.9375rem] font-semibold text-brand-deep">
          Nom et prénom
        </Label>
        <Input
          ref={nameRef}
          id="name"
          name="name"
          autoComplete="name"
          required
          placeholder="Ex. Salma El Mansouri"
          aria-invalid={nameError || undefined}
          aria-describedby={nameError ? "name-error" : undefined}
          onChange={(event) => {
            if (nameError && event.target.value.trim()) setNameError(false);
          }}
          className={controlClass}
        />
        {nameError && (
          <p id="name-error" role="alert" className="text-sm text-destructive">
            Veuillez indiquer votre nom et prénom pour préparer la demande.
          </p>
        )}
      </div>

      <div className="grid gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <Label id="service-label" className="text-[0.9375rem] font-semibold text-brand-deep">
            Soin souhaité
          </Label>
          <span className="text-xs text-slate-ink">Facultatif</span>
        </div>
        <Select name="service" defaultValue={UNDECIDED}>
          <SelectTrigger aria-labelledby="service-label" className={controlClass}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-xl p-1">
            <SelectItem value={UNDECIDED} className="rounded-lg py-2.5 text-[0.9375rem] text-slate-ink">
              Je ne sais pas encore
            </SelectItem>
            <SelectSeparator />
            {services.map((service) => (
              <SelectItem key={service.id} value={service.name} className="rounded-lg py-2.5 text-[0.9375rem]">
                {service.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <fieldset className="grid gap-2.5">
        <legend id="slot-label" className="text-[0.9375rem] leading-none font-semibold text-brand-deep">
          Moment préféré
        </legend>
        <RadioGroup
          name="slot"
          aria-labelledby="slot-label"
          defaultValue={slots[2]}
          className="grid grid-cols-1 gap-2 sm:grid-cols-3"
        >
          {slots.map((slot) => (
            <Label
              key={slot}
              className="flex h-11 cursor-pointer items-center gap-2.5 rounded-xl border border-line bg-mist-soft/55 px-3.5 text-[0.9375rem] font-normal text-ink transition-[background-color,border-color,color] duration-150 hover:border-royal/40 has-data-checked:border-brand has-data-checked:bg-white has-data-checked:font-medium has-data-checked:text-brand-deep has-data-checked:shadow-[0_1px_2px_rgb(26_33_99/0.06)]"
            >
              <RadioGroupItem value={slot} />
              {slot}
            </Label>
          ))}
        </RadioGroup>
      </fieldset>

      <div className="grid gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <Label htmlFor="message" className="text-[0.9375rem] font-semibold text-brand-deep">
            Message
          </Label>
          <span className="text-xs text-slate-ink">Facultatif</span>
        </div>
        <Textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Ordonnance, motif de consultation, disponibilités…"
          className="min-h-24 rounded-xl border-line bg-mist-soft/55 px-4 py-3 text-base text-ink transition-[background-color,border-color,box-shadow] duration-150 placeholder:text-slate-ink/60 hover:border-royal/40 focus-visible:bg-white md:text-base"
        />
      </div>

      <Button type="submit" size="lg" className="mt-1 w-full sm:w-auto sm:justify-self-start">
        <MessageCircleIcon aria-hidden />
        Continuer sur WhatsApp
      </Button>
    </form>
  );
}
