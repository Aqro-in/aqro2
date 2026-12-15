"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

const SLICE_COUNT = 7;
const SLICES = Array.from({ length: SLICE_COUNT }, (_, i) => i);

type Phase = "idle" | "prep" | "cover" | "hold" | "reveal";

/**
 * Triggers a 7-slice Jade Silk page transition whenever navigating to /Arcanepictures.
 * Uses pure GPU-composited CSS transforms (`translate3d`) so it works reliably at
 * 60fps on every mobile & desktop browser without WebGL context limits.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const busyRef = useRef(false);
  const pendingResolveRef = useRef<(() => void) | null>(null);

  // Prefetch Arcane route so slow connections have it ready before tap
  useEffect(() => {
    router.prefetch("/Arcanepictures");
  }, [router]);

  // Resolve pending route wait once Next.js mounts /Arcanepictures
  useEffect(() => {
    if (pathname === "/Arcanepictures" && pendingResolveRef.current) {
      pendingResolveRef.current();
      pendingResolveRef.current = null;
    }
  }, [pathname]);

  const runTransition = useCallback(
    async (href: string) => {
      if (busyRef.current) return;
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
      if (reduce) {
        router.push(href);
        return;
      }

      busyRef.current = true;
      try {
        // Mount slices off-screen above viewport first, then animate down on next paint frame
        setPhase("prep");
        await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

        // Phase 1: Sweep 7 sheared Jade slices down to cover the viewport
        setPhase("cover");
        await new Promise((r) => window.setTimeout(r, 600));

        // Phase 2: Hold covered while navigating & waiting for route mount
        setPhase("hold");
        await new Promise<void>((resolve) => {
          const timer = window.setTimeout(() => {
            pendingResolveRef.current = null;
            resolve();
          }, 2500);
          pendingResolveRef.current = () => {
            window.clearTimeout(timer);
            resolve();
          };
          router.push(href);
        });

        // Allow one paint frame for the new Arcane page to render underneath
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

        // Phase 3: Sweep slices off-screen to reveal Arcane
        setPhase("reveal");
        await new Promise((r) => window.setTimeout(r, 560));
      } finally {
        pendingResolveRef.current = null;
        setPhase("idle");
        busyRef.current = false;
      }
    },
    [router]
  );

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target as Element | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(rawHref, window.location.origin);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== "/Arcanepictures") return;
      if (url.pathname === pathname && url.hash) return;
      if (url.pathname === pathname && url.search === window.location.search) return;

      e.preventDefault();
      void runTransition(url.pathname + url.search + url.hash);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname, runTransition]);

  const active = phase !== "idle";

  return (
    <div className="min-h-dvh flex flex-col">
      {children}

      {active && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
        >
          {/* Overscan horizontally so sheared (-12deg) slices cover all 4 corners cleanly */}
          <div className="flex h-full w-[124vw] -ml-[12vw] -skew-x-12">
            {SLICES.map((idx) => {
              const delayMs =
                phase === "reveal"
                  ? (SLICE_COUNT - 1 - idx) * 32
                  : idx * 32;

              const leadTransform =
                phase === "prep"
                  ? "translate3d(0, -105%, 0)"
                  : phase === "cover" || phase === "hold"
                  ? "translate3d(0, 0%, 0)"
                  : "translate3d(0, 105%, 0)";

              const baseTransform =
                phase === "prep"
                  ? "translate3d(0, -105%, 0)"
                  : phase === "cover" || phase === "hold"
                  ? "translate3d(0, 0%, 0)"
                  : "translate3d(0, 105%, 0)";

              return (
                <div key={idx} className="relative h-full flex-1 overflow-hidden">
                  {/* Leading bright Jade slice (#10b981) */}
                  <div
                    className="absolute inset-0 bg-[#10b981] will-change-transform"
                    style={{
                      transform: leadTransform,
                      transitionProperty: phase === "prep" ? "none" : "transform",
                      transitionDuration: "380ms",
                      transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      transitionDelay: phase === "prep" ? "0ms" : `${delayMs}ms`,
                    }}
                  />
                  {/* Trailing deep forest Jade slice (#03130e) */}
                  <div
                    className="absolute inset-0 bg-[#03130e] will-change-transform"
                    style={{
                      transform: baseTransform,
                      transitionProperty: phase === "prep" ? "none" : "transform",
                      transitionDuration: "400ms",
                      transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      transitionDelay: phase === "prep" ? "0ms" : `${delayMs + (phase === "reveal" ? 0 : 75)}ms`,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
