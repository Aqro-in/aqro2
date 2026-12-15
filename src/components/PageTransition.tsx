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
 * navigations to /Arcanepictures. Children always render synchronously in a
 * stable tree for full SSR/LCP performance, while the fixed WebGL canvas
 * overlay mounts lazily after initial paint.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const transitionRef = useRef<ShaderTransitionHandle>(null);
  const pendingResolveRef = useRef<(() => void) | null>(null);
  const [shaderReady, setShaderReady] = useState(false);

  useEffect(() => {
    router.prefetch("/Arcanepictures");
    const timer = window.setTimeout(() => setShaderReady(true), 1200);
    return () => window.clearTimeout(timer);
  }, [router]);

  useEffect(() => {
    if (pathname.toLowerCase() === "/arcanepictures" && pendingResolveRef.current) {
      pendingResolveRef.current();
      pendingResolveRef.current = null;
    }
  }, [pathname]);

  const navigateWithSlices = useCallback(
    (href: string, originElement: Element | null) => {
      const handle = transitionRef.current;
      if (!handle) {
        router.push(href);
        return;
      }

      void handle.run(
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
      if (url.pathname.toLowerCase() !== "/arcanepictures") return;
      if (url.pathname === pathname && url.hash) return;
      if (url.pathname === pathname && url.search === window.location.search) return;

      e.preventDefault();
      navigateWithSlices(url.pathname + url.search + url.hash, anchor);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname, navigateWithSlices]);

  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-x-clip">
      {children}
      {shaderReady && (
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
