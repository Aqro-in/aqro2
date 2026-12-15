"use client";

/**
 * AQRO wrappers around the React Bits components (src/components/reactbits).
 * Heavy WebGL / OGL / GSAP / icon-pack components are dynamically imported so
 * every route only ships the effects it actually renders.
 */
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import SpecularButton from "./reactbits/SpecularButton";
import BlurText from "./reactbits/BlurText";
import LogoLoop, { type LogoItem } from "./reactbits/LogoLoop";
import { clients } from "@/content/data";
import { portfolio, type PortfolioItem } from "@/content/portfolio";
import { Lightbox } from "./Portfolio";
import { Mark } from "./ui";
import { services } from "@/content/site";

const Silk = dynamic(() => import("./reactbits/Silk"), { ssr: false });
const FlexCarousel = dynamic(() => import("./reactbits/FlexCarousel"), { ssr: false });
const TearTicket = dynamic(() => import("./reactbits/TearTicket"), { ssr: false });
const ReflectiveCard = dynamic(() => import("./reactbits/ReflectiveCard"), { ssr: false });
const DriftWall = dynamic(() => import("./reactbits/DriftWall"), { ssr: false });
const DepthCarousel = dynamic(() => import("./reactbits/DepthCarousel"), { ssr: false });
const TiltedCard = dynamic(() => import("./reactbits/TiltedCard"), { ssr: false });
const Beams = dynamic(() => import("./reactbits/Beams"), { ssr: false });
const EtherFabric = dynamic(() => import("./reactbits/EtherFabric"), { ssr: false });

export const BRAND = {
  blue: "#004AAD",
  red: "#ED1C24",
  navy: "#001A40",
  sky: "#5B9BFF",
};

/* ------------------------------------------------------------------ Silk */

/**
 * Flowing silk fabric behind a dark section. Parent must be `relative`.
 * When `mobileFallback` is true, mobile viewports (< 768px) render a lightweight
 * CSS silk gradient instead of spawning multiple simultaneous WebGL2 contexts.
 */
export function SilkBackdrop({
  tone = "blue",
  className = "",
  mobileFallback = false,
}: {
  tone?: "blue" | "deep";
  className?: string;
  mobileFallback?: boolean;
}) {
  const [useWebGL, setUseWebGL] = useState(!mobileFallback);

  useEffect(() => {
    if (!mobileFallback) return;
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setUseWebGL(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [mobileFallback]);

  if (!useWebGL) {
    return (
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 ${className}`}
        style={{
          background:
            tone === "blue"
              ? "radial-gradient(120% 80% at 80% 15%, rgba(91,155,255,0.32) 0%, rgba(0,74,173,0.38) 42%, rgba(0,26,64,0.96) 100%)"
              : "radial-gradient(120% 80% at 20% 20%, rgba(30,99,214,0.34) 0%, rgba(0,58,138,0.36) 45%, rgba(0,26,64,0.98) 100%)",
        }}
      />
    );
  }

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <Silk
        color={tone === "blue" ? "#1E63D6" : "#164FB0"}
        sheenColor="#BBD3FF"
        speed={3.2}
        scale={1.1}
        rotation={0.35}
        sheen={0.55}
        depth={0.6}
        glow={0.35}
        noiseIntensity={1.1}
        mouseInteraction
        clickRipple={false}
      />
    </div>
  );
}

/* ------------------------------------------------------------ StarButton */

/**
 * Primary CTA: a solid AQRO-red pill with a specular light that runs along its
 * edge and follows the cursor (React Bits SpecularButton).
 */
export function StarButton({
  href,
  children,
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <SpecularButton
      as={Link}
      href={href}
      size={size}
      radius={999}
      tint={BRAND.red}
      tintOpacity={1}
      textColor="#FFFFFF"
      lineColor="#FFFFFF"
      baseColor="#FF8A8F"
      intensity={1.1}
      idleIntensity={0.45}
      shineSize={12}
      shineFade={38}
      thickness={1.4}
      glow={1}
      proximity={220}
      followMouse
      className={`group aqro-cta ${size === "sm" ? "!px-5 !py-2.5 !text-sm" : "!px-6 !py-3.5 !text-[15px]"} ${className}`}
    >
      <span>{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className="size-4 transition-transform duration-500 group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M4 10h11M11 5l5 5-5 5" />
      </svg>
    </SpecularButton>
  );
}

/* ------------------------------------------------------------- BlurText */

/** Home hero headline: words blur into focus on load, second line a beat later. */
export function HeroHeadline({
  lead,
  accent,
  className = "",
  lineClassName = "",
}: {
  lead: string;
  accent: string;
  className?: string;
  lineClassName?: string;
}) {
  return (
    <h1 className={className} aria-label={`${lead} ${accent}`}>
      <BlurText
        as="span"
        text={lead}
        trigger="load"
        animateBy="words"
        direction="top"
        delay={110}
        stepDuration={0.4}
        blur={12}
        distance={40}
        className={lineClassName}
      />
      <BlurText
        as="span"
        text={accent}
        trigger="load"
        animateBy="words"
        direction="top"
        delay={110}
        stepDuration={0.4}
        blur={12}
        distance={40}
        startDelay={0.35}
        className={`text-white/55 ${lineClassName}`.trim()}
      />
    </h1>
  );
}

/* --------------------------------------------------------- ParallaxImage */

/**
 * Image that subtly shifts toward the cursor on desktop pointers.
 * Skips animation entirely on coarse/touch screens and reduced-motion setups,
 * and pauses its rAF loop once settled to avoid burning CPU/battery when idle.
 */
export function ParallaxImage({
  src,
  alt,
  width,
  height,
  className = "",
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  caption?: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const rafRef = useRef<number>(0);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (reduced || coarse) return;

    const MAX_SHIFT = 14;
    const LERP = 0.06;

    const step = () => {
      rafRef.current = 0;
      const img = imgRef.current;
      if (!img) return;
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;
      currentRef.current.x += dx * LERP;
      currentRef.current.y += dy * LERP;
      img.style.transform = `translate3d(${currentRef.current.x.toFixed(2)}px, ${currentRef.current.y.toFixed(2)}px, 0)`;

      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      targetRef.current.x = ((e.clientX - cx) / cx) * MAX_SHIFT;
      targetRef.current.y = ((e.clientY - cy) / cy) * MAX_SHIFT;
      if (!rafRef.current) rafRef.current = requestAnimationFrame(step);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div ref={containerRef}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        fetchPriority="high"
        decoding="async"
        className={className}
        draggable={false}
      />
      {caption}
    </div>
  );
}

/* --------------------------------------------------------- FlexCarousel */

const WEB_HERO_ITEMS = [
  { src: "/portfolio/web-development/web-01-inspireai.jpg", alt: "InspireAI — Where Creativity Meets AI", title: "InspireAI" },
  { src: "/portfolio/web-development/web-02-terragrip.jpg", alt: "TerraGrip — Stronger Grip for Bigger Journeys", title: "TerraGrip" },
  { src: "/portfolio/web-development/web-03-mindly.jpg", alt: "Mindly — Find Peace in Every Moment", title: "Mindly" },
  { src: "/portfolio/web-development/web-04-railroad.jpg", alt: "Railroad.ai — Focus in a Constantly Distracted World", title: "Railroad.ai" },
];

/** Web development hero backdrop: a row of website work bending through invisible glass. */
export function WebFlexBackdrop() {
  const items = useMemo(() => {
    const real = portfolio["web-development"].map((p) => ({ src: p.cover, alt: p.title, title: p.title }));
    return real.length > 0 ? [...real, ...WEB_HERO_ITEMS] : WEB_HERO_ITEMS;
  }, []);
  return (
    <FlexCarousel
      items={items}
      preset="liquid"
      intro="rise"
      fit="1.55:1"
      cardHeight={0.44}
      gap={14}
      radius={14}
      squeeze={0.2}
      autoplay
      interval={3.2}
      captions={false}
      focusOnClick={false}
      captureWheel={false}
    />
  );
}

/* ----------------------------------------------------------- TearTicket */

/** AI video hero: a cinema ticket whose stub tears off. It comes back after a moment so it can be torn again. */
export function PremiereTicket() {
  const [torn, setTorn] = useState(false);
  useEffect(() => {
    if (!torn) return;
    const id = window.setTimeout(() => setTorn(false), 3800);
    return () => window.clearTimeout(id);
  }, [torn]);
  return (
    <div className="flex flex-col items-center">
      <TearTicket
        torn={torn}
        onTear={() => setTorn(true)}
        image="/hero/aqro-productions-ticket.jpg"
        imageAlt="AQRO Productions — vintage cinema camera on a sunlit hill"
        scrim
        imageRadius={10}
        orientation="horizontal"
        width={470}
        height={260}
        stubSize={150}
        radius={18}
        holes={12}
        holeSize={6}
        notch={4}
        rotate={-4}
        tilt
        tiltMax={10}
        tiltReach={320}
        parallax={8}
        background="#F5F1E8"
        stubBackground={BRAND.blue}
        color="#292929"
        borderColor="rgba(41,41,41,0.18)"
        recenter
        ariaLabel="Tear off the ticket stub"
        stub={
          <div className="flex h-full flex-col justify-between p-5 text-white">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/80">Admit one</span>
            <div>
              <p className="font-display text-xl font-semibold leading-tight tracking-tight">Premiere</p>
              <p className="mt-1 text-xs text-white/80">Row A · Seat 01</p>
            </div>
            <span className="font-mono text-[11px] tracking-wider text-white/80">No. 000284</span>
          </div>
        }
      >
        <div className="flex h-full flex-col justify-end p-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-graphite/70">AQRO Pictures presents</p>
          <p className="mt-1 font-display text-2xl font-semibold leading-none tracking-tight">Stories without limits</p>
        </div>
      </TearTicket>
      <p className="mt-6 text-sm text-white/55" aria-hidden>
        {torn ? "Enjoy the show." : "Drag the blue stub to tear your ticket."}
      </p>
    </div>
  );
}

/* ------------------------------------------------------- ReflectiveCard */

/** Metal ID card for a founder. */
export function FounderCard({
  name,
  role,
  photo,
  index,
}: {
  name: string;
  role: string;
  photo?: string;
  index: number;
}) {
  return (
    <ReflectiveCard
      name={name}
      role={role}
      photo={photo}
      badge="AQRO"
      status="Founder"
      statusColor={BRAND.red}
      idLabel="Member no."
      idValue={`AQ-${String(index + 1).padStart(2, "0")} · 2026`}
      theme="dark"
      tint="#D6E4FF"
      metalness={1}
      roughness={0.3}
      blurStrength={6}
      shine={1}
      glare={0.5}
      enableTilt
      tiltStrength={12}
      width={300}
      height={440}
      radius={24}
    />
  );
}

/* -------------------------------------------------------------- LogoLoop */

/** Past clients marquee. */
export function ClientLoop({ light = false }: { light?: boolean }) {
  const logos: LogoItem[] = useMemo(() => {
    if (clients.length)
      return clients.map((c) => ({
        title: c.name,
        node: (
          <span
            className="inline-flex h-12 w-36 items-center justify-center rounded-2xl bg-white px-4 shadow-sm sm:h-14 sm:w-44"
            style={{ opacity: 1 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={c.logo}
              alt={c.name}
              loading="lazy"
              decoding="async"
              className="max-h-9 max-w-full object-contain sm:max-h-10"
              style={{ transform: `scale(${c.scale ?? 1})` }}
            />
          </span>
        ),
      }));
    return Array.from({ length: 8 }, (_, i) => ({
      title: `Client ${i + 1}`,
      node: (
        <span
          className={`inline-flex h-14 w-40 items-center justify-center gap-2 rounded-xl border border-dashed text-xs font-medium uppercase tracking-[0.18em] ${
            light ? "border-white/25 text-white/45" : "border-graphite/20 text-graphite/40"
          }`}
        >
          <Mark className="size-2" /> Logo
        </span>
      ),
    }));
  }, [light]);

  return (
    <LogoLoop
      logos={logos}
      speed={60}
      direction="left"
      logoHeight={56}
      gap={36}
      hoverSpeed={12}
      scaleOnHover={false}
      muted={0}
      fadeOut
      fadeOutWidth={0.14}
      ariaLabel="Past clients"
    />
  );
}

/* ------------------------------------------------------------- Creatives */

const PLACEHOLDERS = Array.from({ length: 12 }, (_, i) => `/placeholders/creative-${String(i + 1).padStart(2, "0")}.svg`);

const HERO_CREATIVE_WALL_IMAGES = [
  "/portfolio/creatives/hero-wall/hero_01_onam.webp",
  "/portfolio/creatives/hero-wall/hero_02_chatkah.webp",
  "/portfolio/creatives/hero-wall/hero_03_flash.webp",
  "/portfolio/creatives/hero-wall/hero_04_bellydance.webp",
  "/portfolio/creatives/hero-wall/hero_05_muse.webp",
  "/portfolio/creatives/hero-wall/hero_06_sevendays.webp",
  "/portfolio/creatives/hero-wall/hero_07_doughlicious.webp",
];

function creativeImages() {
  const seen = new Set<string>();
  const unique: string[] = [];
  for (const img of HERO_CREATIVE_WALL_IMAGES) {
    if (!seen.has(img)) {
      seen.add(img);
      unique.push(img);
    }
  }
  for (const p of portfolio.creatives) {
    if (!seen.has(p.cover)) {
      seen.add(p.cover);
      unique.push(p.cover);
    }
  }
  return unique.length > 0 ? unique : PLACEHOLDERS;
}

/** Tilted, drifting wall of creatives — used as the Creatives hero backdrop. */
export function CreativeWall() {
  const items = useMemo(() => creativeImages().map((image) => ({ image })), []);
  return (
    <DriftWall
      items={items}
      columns={6}
      tileWidth={200}
      tileHeight={255}
      gap={20}
      radius={18}
      tilt={18}
      turn={-18}
      roll={-6}
      perspective={1100}
      depth={80}
      speed={24}
      variance={0.5}
      parallax={0.5}
      lift={56}
      fade={0.35}
      dim={0.2}
      overlayColor={BRAND.navy}
      eagerLoad={true}
      eagerCount={12}
    />
  );
}

type Entry = PortfolioItem & { service: "creatives" };

/** Creative portfolio as a 3D depth stack. Clicking the front card opens the project. */
export function CreativeCarousel() {
  const projects: Entry[] = portfolio.creatives.map((p) => ({ ...p, service: "creatives" }));
  const usingSamples = projects.length === 0;
  const items = usingSamples
    ? PLACEHOLDERS.slice(0, 7).map((image, i) => ({ image, alt: `Sample creative ${i + 1}` }))
    : projects.map((p) => ({ image: p.cover, alt: p.title }));
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<Entry | null>(null);
  const current = projects[active];

  return (
    <div>
      <div className="relative h-[460px] sm:h-[600px]">
        <DepthCarousel
          items={items}
          cardWidth={340}
          cardHeight={425}
          radius={22}
          tint={BRAND.navy}
          depth={200}
          spread={95}
          tilt={22}
          tiltDirection="right"
          perspective={1400}
          visibleCards={4}
          falloff={0.2}
          blur={5}
          autoplay
          autoplayDelay={3400}
          loop
          onChange={(i) => setActive(i)}
          onActiveClick={usingSamples ? undefined : (i) => setOpen(projects[i])}
        />
      </div>
      <div className="mt-6 flex min-h-14 flex-wrap items-end justify-between gap-4 text-white">
        {usingSamples ? (
          <p className="text-sm text-white/60">Sample artwork — your creative projects appear here once added.</p>
        ) : (
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight">{current?.title}</p>
            <p className="text-sm text-white/65">{[current?.client, current?.year].filter(Boolean).join(" · ")}</p>
          </div>
        )}
        <p className="font-display text-sm tabular-nums text-white/60">
          {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
      </div>
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </div>
  );
}

/* --------------------------------------------------------- ServiceTiltedCards */

const SERVICE_BG: Record<string, string> = {
  creatives: "/services/creatives-bg.webp",
  "ai-video-production": "/services/ai-video-bg.webp",
  "app-development": "/services/app-bg.webp",
  "web-development": "/services/web-bg.webp",
};

const SERVICE_GLARE: Record<string, string> = {
  creatives: "#FFA4A7",
  "ai-video-production": "#FFFFFF",
  "app-development": "#BBD3FF",
  "web-development": "#E0ECFF",
};

/** Four interactive tilted cards showcasing each AQRO discipline. */
export function ServiceTiltedCards() {
  return (
    <ul className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
      {services.map((sv, i) => {
        const glareColor = SERVICE_GLARE[sv.slug] ?? "#BBD3FF";
        return (
          <li key={sv.slug} className="flex flex-col items-center">
            <Link href={sv.href} className="group block w-full focus:outline-none">
              {/* Mobile compact immersive card (2-column grid), full TiltedCard on sm+ */}
              <div className="relative h-[230px] w-full overflow-hidden rounded-2xl text-white shadow-lg sm:hidden">
                {SERVICE_BG[sv.slug] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={SERVICE_BG[sv.slug]}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: "linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.72) 100%)",
                  }}
                />
                <div className="relative z-10 flex h-full flex-col justify-between p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-bold tracking-widest text-white/80">
                      {sv.no}
                    </span>
                    <span className="rounded-full bg-white/18 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                      {sv.workLabel}
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-1.5">
                    <h3 className="font-display text-base font-bold leading-tight tracking-tight text-white">
                      {sv.name}
                    </h3>
                    <span aria-hidden className="font-display text-sm text-white/90">
                      →
                    </span>
                  </div>
                </div>
              </div>

              <div className="hidden sm:block">
                <TiltedCard
                  containerHeight="420px"
                  containerWidth="100%"
                  imageHeight="400px"
                  imageWidth="100%"
                  rotateAmplitude={12}
                  scaleOnHover={1.04}
                  glare={0.45}
                  glareColor={glareColor}
                  shadow={0.55}
                  radius={24}
                  intro
                  introDelay={i * 80}
                  showTooltip={false}
                >
                  <div
                    className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[24px] p-6 text-white transition-all duration-300"
                    style={{ background: "transparent" }}
                  >
                    {SERVICE_BG[sv.slug] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={SERVICE_BG[sv.slug]}
                        alt=""
                        aria-hidden
                        loading="lazy"
                        decoding="async"
                        className="pointer-events-none absolute inset-0 h-full w-full rounded-[24px] object-cover object-center"
                        style={{ opacity: 1 }}
                      />
                    )}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-[24px]"
                      style={{
                        background:
                          "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.65) 100%)",
                      }}
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-display text-sm font-bold tracking-widest text-white/80">
                        {sv.no}
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur-md"
                        style={{ background: "rgba(255,255,255,0.18)" }}
                      >
                        {sv.workLabel}
                      </span>
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                          {sv.name}
                        </h3>
                        <span
                          aria-hidden
                          className="translate-x-0 font-display text-lg text-white transition-transform duration-300 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/85 sm:text-[13px]">
                        {sv.short}
                      </p>
                    </div>
                  </div>
                </TiltedCard>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------ AppMockup */

const APP_MOCKUP_SCREENS = [
  "/portfolio/app-development/timewallet-1.webp",
  "/portfolio/app-development/timewallet-2.webp",
  "/portfolio/app-development/timewallet-3.webp",
  "/portfolio/app-development/timewallet-4.webp",
];

/**
 * Interactive iPhone screen mockup displaying application UI in a smooth carousel.
 */
export function AppMockup() {
  const [current, setCurrent] = useState(0);
  const screens = APP_MOCKUP_SCREENS;

  useEffect(() => {
    if (screens.length <= 1) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % screens.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [screens.length]);

  return (
    <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px]">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 rounded-[3.5rem] bg-gradient-to-b from-blue/40 via-sky/25 to-transparent opacity-70 blur-3xl"
      />

      <div className="relative rounded-[54px] bg-gradient-to-b from-[#71767B] via-[#2D3136] to-[#121417] p-[3px] shadow-[0_25px_60px_-15px_rgba(0,10,35,0.7),0_12px_24px_-8px_rgba(0,0,0,0.5),inset_0_1px_2px_rgba(255,255,255,0.4),inset_0_-1px_2px_rgba(0,0,0,0.8)]">
        <div className="relative rounded-[51px] bg-[#16181D] p-[10px] shadow-[inset_0_0_4px_rgba(0,0,0,0.9)]">
          <div className="absolute -left-[5px] top-[108px] h-8 w-[3px] rounded-l-sm bg-[#3A3F45]" />
          <div className="absolute -left-[5px] top-[152px] h-12 w-[3px] rounded-l-sm bg-[#3A3F45]" />
          <div className="absolute -left-[5px] top-[214px] h-12 w-[3px] rounded-l-sm bg-[#3A3F45]" />
          <div className="absolute -right-[5px] top-[168px] h-16 w-[3px] rounded-r-sm bg-[#3A3F45]" />

          <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[42px] bg-[#121316] shadow-inner">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-20 rounded-[42px] bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.12]"
            />

            {screens.map((src, i) => (
              <div
                key={src + i}
                className="absolute inset-0 transition-opacity duration-700 ease-in-out"
                style={{
                  opacity: i === current ? 1 : 0,
                  pointerEvents: i === current ? "auto" : "none",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`AQRO App UI Screen ${i + 1}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full select-none object-contain object-center"
                  draggable={false}
                />
              </div>
            ))}

            <button
              type="button"
              onClick={() => setCurrent((prev) => (prev - 1 + screens.length) % screens.length)}
              className="absolute inset-y-0 left-0 z-25 w-1/4 cursor-w-resize bg-transparent"
              aria-label="Previous screen"
            />
            <button
              type="button"
              onClick={() => setCurrent((prev) => (prev + 1) % screens.length)}
              className="absolute inset-y-0 right-0 z-25 w-1/4 cursor-e-resize bg-transparent"
              aria-label="Next screen"
            />

            <div className="pointer-events-none absolute bottom-2 left-1/2 z-30 h-1 w-32 -translate-x-1/2 rounded-full bg-white/60 shadow-[0_1px_3px_rgba(0,0,0,0.5)]" />
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-2">
        {screens.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? "w-7 bg-blue" : "w-2 bg-graphite/30 hover:bg-graphite/50"
            }`}
            aria-label={`Show screen ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------- AboutBeamsBackdrop */

/** Full-width glowing Beams backdrop for the About page hero with Aqro brand colors. */
export function AboutBeamsBackdrop({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <Beams
        color="#5B9BFF"
        backgroundColor="#001A40"
        beamWidth={140}
        rotation={35}
        speed={1.2}
        waveLength={260}
        depth={1.1}
        sharpness={0.7}
        brightness={1.7}
        glow={0.7}
        opacity={0.85}
        mouseInteraction
      />
    </div>
  );
}

/* ----------------------------------------------------------- ArcaneBackdrop */

/** Jade Silk EtherFabric backdrop for Arcane Pictures, loaded lazily on the client. */
export function ArcaneBackdrop() {
  return (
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
  );
}

/* ----------------------------------------------------------- AiVideoShowreel */

export type AiVideoReelItem = {
  src: string;
  alt?: string;
  title?: string;
  subtitle?: string;
};

/** Interactive 9:16 liquid FlexCarousel reel for the AI Video Production showreel area. */
export function AiVideoShowreel({ items }: { items: AiVideoReelItem[] }) {
  return (
    <FlexCarousel
      items={items}
      preset="ribbon"
      intro="rise"
      fit="9:16"
      cardHeight={0.68}
      gap={16}
      radius={14}
      tilt={0}
      bend={0}
      dispersion={0}
      squeeze={0.12}
      autoplay
      interval={2.5}
      captureWheel={false}
      focusOnClick
      captions={false}
    />
  );
}
