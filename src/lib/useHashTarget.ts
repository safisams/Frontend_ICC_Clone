"use client";

import { useEffect, useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

/**
 * The id in the URL's #hash when it is one of `ids`, so tabs and accordions can open the linked item.
 * Also scrolls to the element `scrollTo` (default: the item itself), since the browser can't scroll to hidden content.
 */
export function useHashTarget(ids: string[], scrollTo?: string): string | undefined {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => "",
  );
  const target = ids.includes(hash) ? hash : undefined;

  useEffect(() => {
    if (target) document.getElementById(scrollTo ?? target)?.scrollIntoView();
  }, [target, scrollTo]);

  return target;
}
