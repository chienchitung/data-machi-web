"use client";

import { useEffect } from "react";

const CHECK_INTERVAL_MS = 60_000;
const RELOADED_KEY = "datamachi_reloaded_for";

/* A tab left open keeps showing the version it was loaded with. When the
   visitor comes back to it, reload once if a newer version is live, unless
   they have started typing in a form. */
export function RefreshStaleTab({ version }: { version: string }) {
  useEffect(() => {
    if (!version) return;
    let lastCheck = 0;

    async function check() {
      if (document.visibilityState !== "visible" || Date.now() - lastCheck < CHECK_INTERVAL_MS) return;
      lastCheck = Date.now();
      try {
        const res = await fetch("/api/version", { cache: "no-store" });
        if (!res.ok) return;
        const { version: live } = (await res.json()) as { version?: string };
        if (!live || live === version) return;
        const typing = Array.from(document.querySelectorAll<HTMLInputElement>("input, textarea")).some((el) => el.value !== el.defaultValue);
        if (typing || sessionStorage.getItem(RELOADED_KEY) === live) return;
        sessionStorage.setItem(RELOADED_KEY, live);
        location.reload();
      } catch {
        // Offline, or storage blocked: keep the page as it is.
      }
    }

    // Back/forward navigation can restore a page from memory, old version included.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) check();
    };

    document.addEventListener("visibilitychange", check);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [version]);

  return null;
}
