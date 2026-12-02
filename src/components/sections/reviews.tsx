import { StarIcon } from "lucide-react";
import { cn } from "cn";

import { clinic, reviews } from "@/content/clinic";

function Stars({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("flex gap-0.5 text-[#e9a23b]", className)}>
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon key={index} className="size-4 fill-current" />
      ))}
    </span>
  );
}

export function Reviews() {
  const rating = clinic.rating.value.toLocaleString("fr-FR");

  return (
    <section id="avis" className="bg-mist-soft py-24 md:py-32">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="max-w-xl text-4xl font-normal sm:text-5xl">Ce que disent nos patients</h2>
          <a
            href={clinic.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
          >
            <span className="font-heading text-5xl text-brand">{rating}</span>
            <span className="flex flex-col gap-1">
              <Stars />
              <span className="text-sm text-slate-ink underline-offset-4 group-hover:underline">
                {clinic.rating.count} avis sur Google
              </span>
            </span>
          </a>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.author}>
              <figure className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-[0_1px_2px_rgb(26_33_99/0.05)]">
                <Stars />
                <blockquote className="mt-5 flex-1 font-heading text-xl leading-snug text-brand-deep">
                  « {review.text} »
                </blockquote>
                <figcaption className="mt-6 text-sm text-slate-ink">
                  <span className="font-semibold text-brand-deep">{review.author}</span>, {review.date}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
