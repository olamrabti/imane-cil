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
  const [featured, ...supporting] = reviews;

  return (
    <section id="avis" className="bg-mist-soft py-20 md:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-xl text-4xl font-normal sm:text-5xl">Ce que disent nos patients</h2>
          <a
            href={clinic.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
          >
            <span className="font-heading text-5xl tabular-nums text-brand">{rating}</span>
            <span className="flex flex-col gap-1">
              <Stars />
              <span className="text-sm text-slate-ink underline-offset-4 group-hover:underline">
                {clinic.rating.count} avis sur Google
              </span>
            </span>
          </a>
        </div>

        <ul className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_1fr] lg:grid-rows-2">
          <li className="lg:row-span-2">
            <figure className="flex h-full flex-col justify-between rounded-3xl border border-line/70 bg-white p-7 sm:p-9">
              <div>
                <Stars />
                <blockquote className="mt-6 font-heading text-2xl leading-snug text-brand-deep sm:text-[1.625rem]">
                  « {featured.text} »
                </blockquote>
              </div>
              <figcaption className="mt-8 text-sm text-slate-ink">
                <span className="font-semibold text-brand-deep">{featured.author}</span>, {featured.date}
              </figcaption>
            </figure>
          </li>

          {supporting.map((review) => (
            <li key={review.author}>
              <figure className="flex h-full flex-col justify-between rounded-3xl border border-line/70 bg-white p-6 sm:p-7">
                <div>
                  <Stars />
                  <blockquote className="mt-4 font-heading text-lg leading-snug text-brand-deep sm:text-xl">
                    « {review.text} »
                  </blockquote>
                </div>
                <figcaption className="mt-5 text-sm text-slate-ink">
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
