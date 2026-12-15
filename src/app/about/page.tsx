import type { Metadata } from "next";
import { CTA } from "@/components/blocks";
import { Reveal } from "@/components/motion";
import { Container, Eyebrow, H1, H2, Mark } from "@/components/ui";
import { AboutBeamsBackdrop, ClientLoop, FounderCard, StarButton } from "@/components/fx";
import { founders, teamGroups } from "@/content/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "AQRO is a creative and technology studio combining brand creatives, AI video production, app and web development in one unified team.",
  alternates: { canonical: "/about" },
};

function Portrait({ src, alt, bg = "bg-ivory" }: { src?: string; alt: string; bg?: string }) {
  return (
    <div className={`relative aspect-square overflow-hidden rounded-2xl ${bg}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="size-full object-cover" />
      ) : (
        <div className="grid size-full place-items-center">
          <svg viewBox="0 0 100 100" className="w-1/3 text-graphite/15" aria-hidden>
            <circle cx="50" cy="36" r="18" fill="currentColor" />
            <path d="M16 92c4-20 18-30 34-30s30 10 34 30z" fill="currentColor" />
          </svg>
        </div>
      )}
      <Mark className="absolute right-3 top-3 size-2.5" />
    </div>
  );
}

export default function AboutPage() {
  const founderCards = founders.length ? founders : [null, null];

  return (
    <>
      {/* 1 — Full-width Hero with React Bits Beams background using Aqro brand colours */}
      <section className="relative flex min-h-[60svh] items-center overflow-hidden bg-navy pb-16 pt-28 text-white md:min-h-[75vh] md:pb-28 md:pt-40">
        <AboutBeamsBackdrop className="opacity-90" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent"
        />
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <Reveal fade={false}>
              <Eyebrow light>Creative & Technology Studio</Eyebrow>
              <h1 className={`mt-6 ${H1}`}>
                Built on purpose, <span className="text-sky">driven by craft.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
                AQRO brings together visionary brand design, generative AI cinema, and production software
                engineering under one roof.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <StarButton href="/contact">Start a Project</StarButton>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 2 — Editorial About AQRO story section */}
      <section className="relative overflow-hidden bg-paper py-20 md:py-28">
        <Container className="relative">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-x-14 lg:gap-y-12">
            {/* Left column (row 1): Eyebrow & Main Headline */}
            <Reveal className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
              <Eyebrow>About AQRO</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#242424]">
                <span className="block">A creative beginning.</span>
                <span className="mt-1 block">
                  An <span className="whitespace-nowrap text-[#F21D2B]">ever-evolving</span> studio.
                </span>
              </h2>
            </Reveal>

            {/* Right column (row 1): Story Paragraphs */}
            <div className="max-w-xl space-y-5 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:pt-9">
              <Reveal delay={0.08}>
                <p className="text-lg leading-[1.7] text-[#242424] sm:text-[1.1875rem] sm:leading-[1.7]">
                  Founded in 2025, AQRO began as a creative agency helping brands turn ideas into
                  impactful visual experiences.
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <p className="text-base leading-[1.75] text-[#666666] sm:text-[1.0625rem] sm:leading-[1.75]">
                  As we grew, we embraced new technologies, explored AI-powered creativity and
                  expanded beyond traditional creative boundaries.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="text-base leading-[1.75] text-[#666666] sm:text-[1.0625rem] sm:leading-[1.75]">
                  Today, we bring creativity and technology together to turn ambitious ideas into
                  reality.
                </p>
              </Reveal>
            </div>

            {/* Left column (row 2 on desktop, below story on mobile): Philosophy & Closing */}
            <div className="max-w-md lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-center">
              <Reveal delay={0.24}>
                <div className="border-l-2 border-[#F21D2B] pl-6 sm:pl-7">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#666666]">
                    Our Philosophy
                  </h3>
                  <p className="mt-3 font-display text-xl font-medium leading-snug tracking-tight text-[#242424] sm:text-2xl">
                    Creativity has no boundaries. We stay curious, challenge conventions and keep
                    evolving to create what&apos;s next.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <p className="mt-8 font-display text-lg font-semibold tracking-tight text-[#242424] sm:text-xl">
                  Always creating. Always evolving.
                </p>
              </Reveal>
            </div>

            {/* Right column (row 2 on desktop, bottom on mobile): Temple Architecture Visual */}
            <Reveal
              delay={0.18}
              className="relative -mb-20 mt-4 md:-mb-28 lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:-mt-6"
            >
              <div className="relative mx-auto w-full max-w-xl md:max-w-2xl lg:mx-0 lg:w-[116%] lg:max-w-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/about/temple-gopuram.webp"
                  alt="Monochrome South Indian temple architecture"
                  width={1024}
                  height={682}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full select-none object-contain grayscale contrast-[1.06] opacity-[0.92]"
                  draggable={false}
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3 — Clients */}
      <section className="border-y border-graphite/10 bg-white py-12">
        <Container>
          <p className="mb-6 text-center text-[13px] font-medium uppercase tracking-[0.16em] text-graphite/60">
            Trusted by brands across industries
          </p>
        </Container>
        <ClientLoop />
      </section>

      {/* 4 — Team */}
      <section className="bg-ivory py-20 md:py-28">
        <Container>
          <Reveal>
            <Eyebrow>Our team</Eyebrow>
            <h2 className={`mt-5 max-w-3xl ${H2}`}>The people behind every idea we bring to life.</h2>
          </Reveal>

          {/* Founders */}
          <ul className="mt-12 grid gap-10 md:grid-cols-2">
            {founderCards.map((f, i) => (
              <Reveal
                as="li"
                key={f?.name ?? i}
                delay={i * 0.08}
                className="grid items-center gap-8 rounded-3xl bg-white p-6 sm:grid-cols-[auto_1fr] sm:p-8 md:grid-cols-1 xl:grid-cols-[auto_1fr]"
              >
                <div className="mx-auto">
                  <FounderCard
                    name={f?.name ?? "Founder name"}
                    role={f?.role ?? "Co-founder"}
                    photo={f?.photo}
                    index={i}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.14em] text-red-ink">
                    {f?.role ?? "Co-founder"}
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold tracking-tight">
                    {f?.name ?? "Profile coming soon"}
                  </p>
                  {f?.bio ? (
                    <p className="mt-2 text-[15px] leading-relaxed text-graphite/70">{f.bio}</p>
                  ) : !f ? (
                    <p className="mt-2 text-[15px] leading-relaxed text-graphite/70">
                      Founder profiles will be added here.
                    </p>
                  ) : null}
                  <p className="mt-4 text-xs text-graphite/50">Touch or move your cursor over the card to tilt it.</p>
                </div>
              </Reveal>
            ))}
          </ul>

          {/* Grouped roster (only shown when team members exist) */}
          {teamGroups.some((g) => g.members.length > 0) && (
            <div className="mt-16 grid gap-10 md:grid-cols-2">
              {teamGroups
                .filter((g) => g.members.length > 0)
                .map((g) => (
                  <div key={g.title}>
                    <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.16em] text-graphite/60">
                      {g.title}
                    </h3>
                    <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
                      {g.members.map((m, i) => (
                        <Reveal as="li" key={m.name} delay={i * 0.05}>
                          <Portrait src={m.photo} alt={m.name} bg="bg-white" />
                          <p className="mt-3 font-display font-semibold tracking-tight">{m.name}</p>
                          <p className="text-sm text-graphite/60">{m.role}</p>
                        </Reveal>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          )}
        </Container>
      </section>

      <CTA
        title="Let's create something extraordinary."
        body="Tell us what you're building — we'll show you how we'd bring it to life."
        cta="Work With AQRO"
      />
    </>
  );
}
