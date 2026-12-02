import { Logo } from "@/components/brand/logo";
import { clinic, navigation } from "@/content/clinic";
import { scheduleSummary } from "@/lib/hours";

export function SiteFooter() {
  return (
    <footer className="bg-brand-deep pt-16 pb-28 text-white/75 md:pb-12">
      <div className="container-page grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo inverted withTagline />
          <p className="mt-5 max-w-sm text-[0.9375rem]">
            {clinic.address.street}, {clinic.address.city} {clinic.address.postalCode}, Maroc
          </p>
        </div>
        <nav aria-label="Pied de page">
          <ul className="grid gap-2.5 text-[0.9375rem]">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors duration-150 hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-[0.9375rem]">
          <a href={`tel:${clinic.phone.e164}`} className="font-heading text-2xl text-white">
            {clinic.phone.display}
          </a>
          <dl className="mt-3 grid gap-1.5">
            {scheduleSummary().map((group) => (
              <div key={group.days}>
                <dt className="text-white">{group.days}</dt>
                <dd className="tabular-nums">{group.hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <p className="container-page mt-14 border-t border-white/10 pt-6 text-sm text-white/55">
        © {clinic.fullName}
      </p>
    </footer>
  );
}
