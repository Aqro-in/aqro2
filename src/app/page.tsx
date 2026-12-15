import { CTA, SectionHead } from "@/components/blocks";
import {
  ClientLoop,
  HeroHeadline,
  ParallaxImage,
  ServiceTiltedCards,
  SilkBackdrop,
  StarButton,
} from "@/components/fx";
import { FAQ } from "@/components/FAQ";
import { Reveal } from "@/components/motion";
import { ShowreelPlayer } from "@/components/ShowreelPlayer";
import { Container, Eyebrow, H1, H2, Mark, TextLink } from "@/components/ui";
import { stats } from "@/content/data";

const TAGS = [
  "Brand Creatives",
  "Ad Campaigns",
  "AI Commercials",
  "AI Films",
  "Mobile Apps",
  "Websites & Web Apps",
];

const PILLARS = [
  {
    t: "Creative-first, tech-enabled",
    d: "The idea leads. We pick the tools — AI included — that make it better.",
  },
  {
    t: "One team, end to end",
    d: "Design, film and code planned together, so nothing gets lost between vendors.",
  },
  {
    t: "Built around outcomes",
    d: "We agree what success looks like upfront and design towards it.",
  },
];

const FAQS = [
  {
    q: "What kinds of projects do you take on?",
    a: "Brand creatives and campaigns, AI-produced commercials and films, mobile and product apps, and websites or web apps — on their own or combined.",
  },
  {
    q: "Can you work with our existing brand guidelines?",
    a: "Yes. We extend existing identities all the time and keep everything consistent with your style.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends on scope. After a short discovery call we share a timeline with clear milestones before any work starts.",
  },
  {
    q: "How do you use AI in your work?",
    a: "As a production tool, not a replacement for judgement. People direct, review and approve everything we deliver.",
  },
  {
    q: "Do you work with agencies?",
    a: "Yes. We can work as your production or development partner, under your brand or ours.",
  },
  {
    q: "Can one project cover several formats?",
    a: "Yes — a campaign can include key visuals, video cut-downs for every platform and a landing page, planned together.",
  },
];

export default function Home() {
  return (
    <>
      {/* 1 — Hero */}
      <section className="grain relative overflow-hidden bg-navy text-white">
        <SilkBackdrop />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/50 via-navy/25 to-navy/75 lg:bg-gradient-to-r lg:from-navy/80 lg:via-navy/30 lg:to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy/80 to-transparent lg:h-40 lg:from-navy/70"
        />

        {/*
          Mobile (< lg): Centered immersive studio poster — compact headline above,
          Crystal Meenakshi dead-center and fully visible above the fold, reduced copy + CTA below.
          Desktop (lg+): Editorial 12-column split (7 cols copy + tags left, 5 cols full artwork right).
        */}
        <Container className="pointer-events-none relative grid min-h-[100svh] content-center items-center justify-items-center gap-4 pb-8 pt-[78px] text-center sm:gap-5 sm:pb-12 sm:pt-24 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:content-center lg:justify-items-stretch lg:gap-x-12 lg:gap-y-0 lg:pb-16 lg:pt-24 lg:text-left [&_a]:pointer-events-auto">
          {/* Headline block */}
          <div className="relative z-10 w-full lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end">
            <Reveal fade={false}>
              <Eyebrow light className="justify-center lg:justify-start">
                Creative &amp; technology studio
              </Eyebrow>
              <HeroHeadline
                lead="Ideas deserve"
                accent="extraordinary execution."
                lineClassName="justify-center lg:justify-start"
                className={`mt-3 font-display text-[clamp(1.75rem,7.2vw,2.5rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-balance lg:mt-6 ${H1.replace("text-[clamp(2.6rem,6.4vw,5.75rem)]", "lg:text-[clamp(2.6rem,6.4vw,5.75rem)]").replace("leading-[0.98]", "lg:leading-[0.98]")}`}
              />
            </Reveal>
          </div>

          {/* Crystal Meenakshi — centered hero centerpiece on mobile, right column on desktop */}
          <Reveal
            delay={0.12}
            fade={false}
            className="relative z-10 flex w-full justify-center lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center"
          >
            <div className="pointer-events-auto relative mx-auto w-[min(64vw,265px)] sm:w-[min(50vw,310px)] lg:w-[min(82vw,480px)]">
              {/* Soft sapphire aura behind crystal sculpture on mobile */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-4 rounded-full bg-sky/25 blur-3xl lg:hidden"
              />
              <ParallaxImage
                src="/hero/meenakshi.webp"
                alt="Crystal Meenakshi holding a clapperboard, laptop, phone and pen — the four AQRO disciplines"
                width={1059}
                height={1200}
                className="relative mx-auto h-auto w-full drop-shadow-[0_24px_48px_rgba(0,30,80,0.6)] lg:drop-shadow-[0_30px_60px_rgba(0,30,80,0.55)]"
                caption={
                  <p className="relative mt-2 flex items-center justify-center gap-1.5 font-display text-xs font-semibold tracking-tight text-white/90 sm:mt-3 sm:text-sm lg:mt-4 lg:gap-2 lg:text-lg lg:text-white">
                    <Mark className="size-2.5 lg:size-3" /> Creative, but engineered.
                  </p>
                }
              />
            </div>
          </Reveal>

          {/* Supporting copy + CTA (+ desktop tags) */}
          <div className="relative z-10 flex w-full flex-col items-center lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:items-start lg:self-start">
            <Reveal fade={false} delay={0.15} className="flex flex-col items-center lg:items-start">
              {/* Concise single-line copy for mobile immersion */}
              <p className="max-w-[270px] text-[13px] leading-snug text-white/75 sm:max-w-sm sm:text-sm lg:hidden">
                Visuals, AI films &amp; digital products crafted to move brands forward.
              </p>

              {/* Full copy preserved for desktop */}
              <p className="mt-7 hidden max-w-xl text-lg leading-relaxed text-white/80 lg:block">
                We bring creativity, AI and technology together to build visuals, films and digital
                products that move brands forward.
              </p>

              <div className="mt-4 flex flex-wrap justify-center gap-3 sm:mt-5 lg:mt-9 lg:justify-start">
                <StarButton href="/contact">Book a call</StarButton>
              </div>

              {/* Discipline pills kept on desktop only to avoid cluttering mobile */}
              <ul className="mt-10 hidden flex-wrap gap-2 lg:flex">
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

      {/* 2 — Client marquee directly below the Hero */}
      <section className="border-y border-graphite/10 bg-white py-6 md:py-10">
        <Container className="mb-3 md:mb-4">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-graphite/50 md:text-xs">
            Trusted by brands &amp; creators
            <span className="hidden sm:inline"> across disciplines</span>
          </p>
        </Container>
        <ClientLoop />
      </section>

      {/* 3 — Showreel Section (Lite Click-to-Play Showcase of Real AQRO Films) */}
      <section id="showreel" className="border-b border-graphite/10 bg-paper py-14 md:py-28">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
              <div>
                <Eyebrow>Showreel</Eyebrow>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-graphite sm:text-4xl lg:mt-4 lg:text-5xl">
                  Work in motion. <span className="text-blue">Crafted to captivate.</span>
                </h2>
              </div>
              <p className="hidden max-w-xl text-base leading-relaxed text-graphite/75 sm:block sm:text-lg">
                Brand creatives, AI-powered commercial films, apps and digital experiences engineered
                to move audiences and scale modern brands.
              </p>
            </div>

            <ShowreelPlayer />
          </Reveal>
        </Container>
      </section>

      {/* 4 — Metrics Snapshot (Liquid Glass Cards with Silk Backdrop) */}
      <section className="grain relative overflow-hidden bg-navy py-14 text-white md:py-28">
        <SilkBackdrop mobileFallback />

        {/* Soft vignette overlay so cards and headings remain crisp */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/25 to-navy/75"
        />

        <Container className="relative z-10">
          <SectionHead
            light
            eyebrow="Impact & Performance"
            title="Measured by impact, proven by execution."
          />
          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-6 md:mt-12 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal
                key={s.title || s.label}
                delay={i * 0.08}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-5 shadow-[0_20px_50px_-15px_rgba(0,10,40,0.4),inset_0_1px_2px_rgba(255,255,255,0.4)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-sky/50 hover:bg-white/20 hover:shadow-[0_28px_60px_-12px_rgba(0,74,173,0.35),inset_0_1px_3px_rgba(255,255,255,0.8)] sm:rounded-[2rem] sm:p-8"
              >
                {/* Specular Liquid Glass Top Highlight */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/30 via-white/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100 sm:h-28"
                />

                {/* Inner refractive sheen */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full bg-gradient-to-br from-blue/30 via-sky/20 to-transparent blur-2xl transition-transform duration-700 ease-out group-hover:scale-150"
                />

                <div className="relative z-10">
                  <span className="bg-gradient-to-r from-sky via-white to-sky/90 bg-clip-text font-display text-3xl font-extrabold tracking-tight text-transparent drop-shadow-sm sm:text-5xl lg:text-6xl">
                    {s.value}
                  </span>
                  <h3 className="mt-2 font-display text-sm font-semibold text-white sm:mt-4 sm:text-xl">
                    {s.title}
                  </h3>
                  <p className="mt-2 hidden text-sm leading-relaxed text-white/75 sm:block">
                    {s.label}
                  </p>
                </div>

                {/* Liquid bottom accent indicator */}
                <div className="relative z-10 mt-4 flex items-center gap-1.5 sm:mt-6">
                  <div className="h-1 w-6 rounded-full bg-sky/60 transition-all duration-300 group-hover:w-10 group-hover:bg-sky" />
                  <div className="h-1 w-1.5 rounded-full bg-blue/60 transition-colors group-hover:bg-blue" />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 5 — Services */}
      <section className="bg-paper pb-16 pt-12 md:pb-28 md:pt-14">
        <Container>
          <SectionHead
            title="Our services."
            aside={
              <p className="hidden max-w-sm text-[15px] leading-relaxed text-graphite/75 sm:block">
                Four disciplines that work alone or together. Tap or hover each card to explore.
              </p>
            }
          />
          <ServiceTiltedCards />
        </Container>
      </section>

      {/* 6 — Why aqro / Partner */}
      <section className="grain relative overflow-hidden bg-navy py-14 text-white md:py-28">
        {/* Animated flowing silk fabric in AQRO blue */}
        <SilkBackdrop tone="blue" className="opacity-75" mobileFallback />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/75"
        />

        <Container className="relative z-10 grid gap-8 md:gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow light>Why aqro</Eyebrow>
            <h2 className={`mt-4 md:mt-5 ${H2} text-white`}>
              Partner with us to bring your idea to life.
            </h2>
            <p className="mt-3 text-base text-white/75 md:mt-5 md:text-lg">
              Powered by technology, imagined by people.
            </p>
            <div className="mt-6 md:mt-8">
              <StarButton href="/contact">Get in touch</StarButton>
            </div>
          </Reveal>
          <ul className="grid gap-3 sm:gap-4 lg:col-span-7">
            {PILLARS.map((p, i) => (
              <Reveal
                as="li"
                key={p.t}
                delay={i * 0.08}
                className="group flex gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky/50 hover:bg-white/15 hover:shadow-[0_20px_40px_-15px_rgba(0,74,173,0.35)] sm:gap-5 sm:p-6"
              >
                <Mark className="mt-1.5 size-2.5 shrink-0 sm:size-3" />
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-sky sm:text-xl">
                    {p.t}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                    {p.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 7 — FAQ */}
      <section className="bg-paper py-14 md:py-28">
        <Container className="grid gap-8 md:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className={`mt-4 md:mt-5 ${H2}`}>Questions, answered.</h2>
            <p className="mt-4 text-[15px] text-graphite/70 md:mt-5">
              Something else? <TextLink href="/contact">Ask us</TextLink>
            </p>
          </div>
          <div className="lg:col-span-8">
            <FAQ items={FAQS} />
          </div>
        </Container>
      </section>

      <CTA title="Have an idea? Let's make it happen." />
    </>
  );
}
