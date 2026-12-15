import Link from "next/link";
import { services, site } from "@/content/site";
import { Container, Logo, Mark } from "./ui";

export function Footer() {
  const { email, phones, location } = site.contact;
  return (
    <footer className="bg-graphite text-white">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo reverse className="h-9" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/70">
              Creatives, AI video, apps and websites — conceived together, executed under one roof.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7">
            <FooterCol title="Company" links={[["About", "/about"], ["Arcane", "/Arcanepictures"], ["Contact", "/contact"]]} />
            <FooterCol title="Services" links={services.map((s) => [s.name, s.href] as [string, string])} />
            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-white/55">Get in touch</h2>
              <ul className="mt-5 space-y-3 text-[15px]">
                {email && <li><a className="transition-colors hover:text-red" href={`mailto:${email}`}>{email}</a></li>}
                {phones.map((num) => (
                  <li key={num}>
                    <a className="transition-colors hover:text-red" href={`tel:${num.replace(/\s/g, "")}`}>
                      {num}
                    </a>
                  </li>
                ))}
                {location && <li className="text-white/70">{location}</li>}
                {site.social.length > 0 && (
                  <li className="pt-1">
                    <div className="flex items-center gap-3">
                      {site.social.map((s) => (
                        <a
                          key={s.href}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.label}
                          title={s.label}
                          className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition-colors hover:border-red hover:bg-red hover:text-white"
                        >
                          <SocialIcon label={s.label} />
                        </a>
                      ))}
                    </div>
                  </li>
                )}
                <li>
                  <Link className="group inline-flex items-center gap-2" href="/contact">
                    Start a project <span aria-hidden className="text-red transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AQRO. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <Mark className="size-2.5" /> Ideas, extraordinarily executed
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-white/55">{title}</h2>
      <ul className="mt-5 space-y-3 text-[15px]">
        {links.map(([l, h]) => (
          <li key={h}>
            <Link className="transition-colors hover:text-red" href={h}>
              {l}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SocialIcon({ label }: { label: string }) {
  const key = label.toLowerCase();
  if (key === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    );
  }
  if (key === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (key === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2m5.81 14.08c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.36-5.16-4.56-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.52.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.08.13.08.73-.16 1.41Z" />
      </svg>
    );
  }
  return <span aria-hidden>↗</span>;
}
