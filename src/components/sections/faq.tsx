import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { clinic, faq } from "@/content/clinic";

export function Faq() {
  return (
    <section id="questions" className="py-16 md:py-22">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-start lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <h2 className="text-4xl font-normal sm:text-5xl">Questions fréquentes</h2>
          <p className="mt-5 text-lg text-slate-ink">
            Vous ne trouvez pas votre réponse ? Appelez-nous au{" "}
            <a href={`tel:${clinic.phone.e164}`} className="font-semibold whitespace-nowrap text-brand underline underline-offset-4">
              {clinic.phone.display}
            </a>
            .
          </p>
        </div>
        <Accordion>
          {faq.map((item) => (
            <AccordionItem key={item.question} value={item.question}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
