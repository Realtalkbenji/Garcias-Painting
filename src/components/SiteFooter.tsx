import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { Link } from "react-router-dom"
import { business, cta, nav, services } from "@/content"

const year = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-brand-deep text-brand-foreground">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.3fr_0.8fr_1fr] md:gap-8">
        {/* Logo + blurb */}
        <div>
          <Link to="/" className="inline-block rounded-2xl bg-white px-3 py-2" aria-label={`${business.name} home`}>
            <img
              src={business.logo.src}
              alt={business.logo.alt}
              width={640}
              height={390}
              className="h-16 w-auto"
              loading="lazy"
              decoding="async"
            />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-brand-foreground/75">
            {business.yearsInBusiness}+ years of painting, cleaning, power washing,
            reglazing, and carpet care for homes and commercial properties across{" "}
            {business.serviceArea}.
          </p>
          <nav aria-label="Footer" className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {nav.map((item) => (
              <Link key={item.to} to={item.to} className="hover:text-white">
                {item.label}
              </Link>
            ))}
            <Link to={cta.primary.to} className="hover:text-white">
              {cta.primary.label}
            </Link>
          </nav>
        </div>

        {/* Services */}
        <div>
          <h2 className="font-heading text-sm font-bold tracking-[0.14em] text-white/70 uppercase">
            Services
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((service) => (
              <li key={service.id}>
                <Link to={`/services#${service.id}`} className="hover:text-white">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="font-heading text-sm font-bold tracking-[0.14em] text-white/70 uppercase">
            Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={business.phoneHref} className="inline-flex items-start gap-3 hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-white/70" aria-hidden="true" />
                {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="inline-flex items-start gap-3 break-all hover:text-white">
                <Mail className="mt-0.5 size-4 shrink-0 text-white/70" aria-hidden="true" />
                {business.email}
              </a>
            </li>
            <li className="inline-flex items-start gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-white/70" aria-hidden="true" />
              {business.hours}
            </li>
            <li className="inline-flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-white/70" aria-hidden="true" />
              Serving {business.serviceArea}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-brand-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p>Commercial and residential. Bay Area wide.</p>
        </div>
      </div>
    </footer>
  )
}
