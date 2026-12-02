import { steps } from "@/content/clinic";

export function Process() {
  return (
    <section aria-labelledby="process-title" className="py-24 md:py-32">
      <div className="container-page">
        <h2 id="process-title" className="max-w-2xl text-4xl font-normal sm:text-5xl">
          Comment se déroule votre prise en charge
        </h2>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className="relative">
              <div className="flex items-center gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist font-heading text-lg text-brand">
                  {index + 1}
                </span>
                <span aria-hidden className="hidden h-px flex-1 bg-line lg:block" />
              </div>
              <h3 className="mt-5 font-sans text-lg font-semibold text-brand-deep">{step.title}</h3>
              <p className="mt-2 text-[0.9375rem] text-slate-ink">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
