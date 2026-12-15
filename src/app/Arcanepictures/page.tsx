import type { Metadata } from "next";
import { ArcaneBackdrop, HeroHeadline, StarButton } from "@/components/fx";
import { Reveal } from "@/components/motion";
import { Button, Container, Eyebrow, H1 } from "@/components/ui";

export const metadata: Metadata = {
  title: "Arcane Pictures",
  description:
    "Coming soon — Arcane Pictures, an AI + VFX studio by AQRO crafted for entertainment, micro-dramas, films, and commercials.",
  alternates: { canonical: "/Arcanepictures" },
};

const TAGS = [
  "Micro-Dramas",
  "AI Films",
  "VFX & CGI",
  "Commercials & Ads",
  "Entertainment Content",
];

export default function ArcanePage() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#03130e] text-white">
      {/* Jade Silk EtherFabric backdrop */}
      <ArcaneBackdrop />

      {/* Subtle vignette for crisp typography */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#03130e]/80 via-[#03130e]/35 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#03130e]/75 to-transparent"
      />

      <Container className="relative z-10 pb-16 pt-28 md:pb-20 md:pt-36">
        <div className="max-w-3xl">
          <Reveal fade={false}>
            <Eyebrow light>Arcane Pictures</Eyebrow>
            <HeroHeadline
              lead="Coming soon."
              accent="An AI + VFX Studio."
              className={`mt-5 md:mt-6 ${H1}`}
            />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:mt-7 sm:text-xl">
              Built especially for entertainment content — producing original micro-dramas,
              AI-powered films, visual effects, and high-impact brand commercials.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2 sm:mt-9">
              {TAGS.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 text-xs text-white/85 backdrop-blur-sm sm:px-3.5 sm:py-1.5 sm:text-sm"
                >
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
              <StarButton href="/contact?service=AI%20Video%20Production">
                Pitch a project
              </StarButton>
              <Button href="/services/ai-video-production" variant="outline-light">
                Explore AI Video
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
