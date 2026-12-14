import type { Metadata } from "next";
import { HeroHeadline } from "@/components/fx";
import { Reveal } from "@/components/motion";
import EtherFabric from "@/components/reactbits/EtherFabric";
import { Container, Eyebrow, H1 } from "@/components/ui";

export const metadata: Metadata = {
  title: "Arcane",
  description:
    "Coming soon — Arcane Pictures, an AI + VFX studio crafted for entertainment, micro-dramas, films, and commercials.",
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
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <EtherFabric
          colors={["#03130e", "#0a3a2a", "#10b981", "#a7f3d0"]}
          speed={0.5}
          scale={1.15}
          warp={1}
          detail={6}
          bands={0.9}
          angle={25}
          sheen={0.85}
          softness={1}
          grain={0.45}
          mouseInfluence={0.6}
        />
      </div>

      {/* Subtle vignette for crisp typography */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#03130e]/80 via-[#03130e]/35 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#03130e]/75 to-transparent"
      />

      <Container className="relative z-10 pb-20 pt-32 md:pt-36">
        <div className="max-w-3xl">
          <Reveal fade={false}>
            <Eyebrow light>Arcane Pictures</Eyebrow>
            <HeroHeadline
              lead="Coming soon."
              accent="An AI + VFX Studio."
              className={`mt-6 ${H1}`}
            />
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
              Built especially for entertainment content — producing original micro-dramas,
              AI-powered films, visual effects, and high-impact brand commercials.
            </p>
            <ul className="mt-10 flex flex-wrap gap-2">
              {TAGS.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 text-sm text-white/85 backdrop-blur-sm"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
