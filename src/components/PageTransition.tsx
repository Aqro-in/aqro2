"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import ShaderTransition, { type ShaderTransitionHandle } from "./reactbits/ShaderTransition";

/**
 * Wraps the app in a liquid ShaderTransition using AQRO's Silk blue palette
 * and intercepts internal link clicks for smooth shader page transitions.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<ShaderTransitionHandle>(null);
  const router = useRouter();
  const pathname = usePathname();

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
        () => {
          router.push(url.pathname + url.search + url.hash);
        },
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
      duration={1.35}
      layerDelay={0.28}
      softness={1}
      depth={0.65}
      className="min-h-dvh flex flex-col"
    >
      {children}
    </ShaderTransition>
  );
}
