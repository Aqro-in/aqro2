"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { ShaderTransitionHandle } from "@/components/reactbits/ShaderTransition";

const ShaderTransition = dynamic(
  () => import("@/components/reactbits/ShaderTransition"),
  { ssr: false }
);

/**
 * WebGL2 ShaderTransition ("slices" effect in Arcane Jade Silk colors) for
 * navigations to /Arcanepictures.
 * Mounts its WebGL2 canvas ONLY during an active Arcane navigation and tears
 * it down immediately afterward so it consumes ZERO WebGL2 contexts during
 * normal page browsing (preventing context eviction of Silk canvases).
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const transitionRef = useRef<ShaderTransitionHandle>(null);
  const pendingResolveRef = useRef<(() => void) | null>(null);
  const queuedNavRef = useRef<{ href: string; origin: Element | null } | null>(null);
  const [shaderActive, setShaderActive] = useState(false);

  useEffect(() => {
    router.prefetch("/Arcanepictures");
  }, [router]);

  useEffect(() => {
    if (pathname.toLowerCase() === "/arcanepictures" && pendingResolveRef.current) {
      pendingResolveRef.current();
      pendingResolveRef.current = null;
    }
  }, [pathname]);

  const runTransition = useCallback(
    async (href: string, originElement: Element | null) => {
      // Wait up to 400ms for the dynamically mounted ShaderTransition ref
      let handle = transitionRef.current;
      const start = performance.now();
      while (!handle && performance.now() - start < 400) {
        await new Promise((r) => requestAnimationFrame(r));
        handle = transitionRef.current;
      }
      if (!handle) {
        router.push(href);
        setShaderActive(false);
        return;
      }

      try {
        await handle.run(
          () =>
            new Promise<void>((resolve) => {
              const timer = window.setTimeout(() => {
                pendingResolveRef.current = null;
                resolve();
              }, 2500);

              pendingResolveRef.current = () => {
                window.clearTimeout(timer);
                resolve();
              };

              router.push(href);
            }),
          { origin: originElement, effect: "slices", direction: "forward" }
        );
      } finally {
        setShaderActive(false);
      }
    },
    [router]
  );

  useEffect(() => {
    if (!shaderActive || !queuedNavRef.current) return;
    const { href, origin } = queuedNavRef.current;
    queuedNavRef.current = null;
    void runTransition(href, origin);
  }, [shaderActive, runTransition]);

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
      if (url.pathname.toLowerCase() !== "/arcanepictures") return;
      if (url.pathname === pathname && url.hash) return;
      if (url.pathname === pathname && url.search === window.location.search) return;

      e.preventDefault();
      queuedNavRef.current = { href: url.pathname + url.search + url.hash, origin: anchor };
      setShaderActive(true);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname]);

  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-x-clip">
      {children}
      {shaderActive && (
        <ShaderTransition
          ref={transitionRef}
          effect="slices"
          colors={["#10b981", "#03130e"]}
          duration={1.15}
          layerDelay={0.28}
          softness={0.8}
          depth={0}
        />
      )}
    </div>
  );
}
