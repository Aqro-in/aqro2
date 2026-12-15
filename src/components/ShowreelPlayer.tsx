"use client";

import { useState } from "react";
import { portfolio } from "@/content/portfolio";
import { site } from "@/content/site";
import { embedUrl } from "@/lib/media";

type ReelEntry = {
  title: string;
  client?: string;
  src: string;
  poster?: string;
};

function buildReels(): ReelEntry[] {
  if (site.showreel.src) {
    return [
      {
        title: "AQRO Studio Showreel",
        client: "Featured Reel",
        src: site.showreel.src,
        poster: site.showreel.poster || "/hero/aqro-productions-ticket.jpg",
      },
    ];
  }

  return portfolio["ai-video-production"]
    .filter((item) => Boolean(item.video))
    .map((item) => ({
      title: item.title,
      client: item.client,
      src: item.video!,
      poster: item.cover,
    }));
}

/**
 * Lite click-to-play showreel showcase.
 * Renders a zero-JS poster facade until clicked (avoiding heavy YouTube iframe payloads on first paint)
 * and cycles through AQRO's real AI video productions when no single showreel URL is set.
 */
export function ShowreelPlayer() {
  const reels = buildReels();
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const current = reels[activeIdx] ?? reels[0];
  if (!current) return null;

  const embed = embedUrl(current.src);

  return (
    <div className="mt-8 md:mt-12">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-white/80 via-blue/20 to-sky/30 p-[3px] shadow-[0_30px_80px_-20px_rgba(0,26,64,0.18)] md:rounded-[2.5rem]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[1.75rem] bg-gradient-to-tr from-white/40 via-white/10 to-transparent backdrop-blur-xl md:rounded-[2.5rem]"
        />

        <div className="relative aspect-video w-full overflow-hidden rounded-[1.6rem] bg-navy shadow-inner md:rounded-[2.3rem]">
          {playing ? (
            embed ? (
              <iframe
                key={current.src}
                src={embed}
                title={current.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="size-full border-0"
              />
            ) : (
              <video
                key={current.src}
                src={current.src}
                poster={current.poster}
                controls
                autoPlay
                playsInline
                className="size-full object-cover"
              />
            )
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play ${current.title}`}
              className="group relative block size-full cursor-pointer text-left focus-visible:outline-none"
            >
              {current.poster && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={current.poster}
                  alt={current.title}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
                />
              )}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/25 to-navy/10 transition-opacity duration-300 group-hover:opacity-90"
              />

              {/* Centered Play Button */}
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-16 place-items-center rounded-full border border-white/30 bg-red/95 text-white shadow-[0_20px_50px_rgba(237,28,36,0.5)] backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110 sm:size-20">
                  <svg viewBox="0 0 24 24" className="ml-1 size-7 sm:size-8" fill="currentColor" aria-hidden>
                    <path d="M6 4.5v15l13-7.5-13-7.5z" />
                  </svg>
                </span>
              </span>

              {/* Bottom caption overlay */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-7">
                <div>
                  {current.client && (
                    <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/90 backdrop-blur-md">
                      {current.client}
                    </span>
                  )}
                  <p className="mt-2 font-display text-lg font-semibold tracking-tight text-white sm:text-2xl">
                    {current.title}
                  </p>
                </div>
                <span className="hidden rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md sm:inline-block">
                  Watch film
                </span>
              </div>
            </button>
          )}
        </div>
      </div>

      {/* Reel selector pills when multiple AI films are showcased */}
      {reels.length > 1 && (
        <div
          role="tablist"
          aria-label="Select featured film"
          className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:mt-5"
        >
          {reels.map((reel, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={reel.title}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveIdx(idx);
                  setPlaying(false);
                }}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all sm:px-4 sm:py-2 sm:text-sm ${
                  active
                    ? "border-blue bg-blue text-white shadow-sm"
                    : "border-graphite/15 bg-white text-graphite/75 hover:border-graphite/40 hover:text-graphite"
                }`}
              >
                {reel.title}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
