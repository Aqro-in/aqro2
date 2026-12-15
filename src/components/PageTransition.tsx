"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import ShaderTransition, { type ShaderTransitionHandle } from "./reactbits/ShaderTransition";

/**
 * Wraps the app in a slices ShaderTransition using Arcane's Jade Silk palette
 * when navigating to /Arcanepictures, prefetching and awaiting route mount so
 * slow connections never reveal prematurely.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<ShaderTransitionHandle>(null);
  const router = useRouter();
  const pathname = usePathname();
  const pendingResolveRef = useRef<(() => void) | null>(null);

  // Prefetch Arcane page so slow connections have the route cached before click
  useEffect(() => {
    router.prefetch("/Arcanepictures");
  }, [router]);

  // Resolve pending transition once Next.js finishes mounting the target route
  useEffect(() => {
    if (pathname === "/Arcanepictures" && pendingResolveRef.current) {
      pendingResolveRef.current();
      pendingResolveRef.current = null;
    }
  }, [pathname]);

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
      ref.current?.run(
        () =>
          new Promise<void>((resolve) => {
            const timer = window.setTimeout(() => {
              pendingResolveRef.current = null;
              resolve();
            }, 3000);
            pendingResolveRef.current = () => {
              window.clearTimeout(timer);
              resolve();
            };
            router.push(url.pathname + url.search + url.hash);
          }),
        { origin: { clientX: e.clientX, clientY: e.clientY } }
      );
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname, router]);

  return (
    <ShaderTransition
      ref={ref}
      effect="slices"
      colors={["#10b981", "#03130e"]}
      duration={1.1}
      layerDelay={0.22}
      softness={0.85}
      depth={0}
      className="min-h-dvh flex flex-col"
    >
      {children}
    </ShaderTransition>
  );
}
