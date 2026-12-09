"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SCROLL_MARKS = [25, 50, 75, 100];
const TIME_MARKS = [15, 30, 60, 120, 300];

function send(name: string, params: Record<string, unknown> = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}

/**
 * Anonymous engagement signals for Google Analytics, on every page:
 *  - scroll (percent_scrolled 25 / 50 / 75 / 100)
 *  - section_view (section_name = the section's heading, or its data-track-section label)
 *  - time_15s / time_30s / time_60s / time_120s / time_300s (time with the page actually on screen)
 * Nothing a visitor types is read or sent.
 */
export default function EngagementTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const sentScroll = new Set<number>();
    const sentSections = new Set<string>();
    const sentTime = new Set<number>();

    // Scroll depth
    let ticking = false;
    const checkScroll = () => {
      ticking = false;
      const doc = document.documentElement;
      const total = doc.scrollHeight;
      if (total <= 0) return;
      const reached = ((window.scrollY + window.innerHeight) / total) * 100;
      for (const mark of SCROLL_MARKS) {
        if (!sentScroll.has(mark) && reached >= (mark === 100 ? 99 : mark)) {
          sentScroll.add(mark);
          send("scroll", { percent_scrolled: mark });
        }
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(checkScroll);
      }
    };

    // Sections: counted when one crosses the middle of the screen
    const labelFor = (el: Element) => {
      const given = el.getAttribute("data-track-section");
      if (given) return given;
      const heading = el.querySelector("h1, h2");
      return heading?.textContent?.replace(/\s+/g, " ").trim().slice(0, 60) || "";
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const label = labelFor(entry.target);
          if (!label || sentSections.has(label)) continue;
          sentSections.add(label);
          send("section_view", { section_name: label, section_order: sentSections.size });
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    // Time with the page visible
    let seconds = 0;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      seconds += 1;
      for (const mark of TIME_MARKS) {
        if (!sentTime.has(mark) && seconds >= mark) {
          sentTime.add(mark);
          send(`time_${mark}s`);
        }
      }
    }, 1000);

    // Wait a moment so the page has laid out (and ad mode has hidden what it hides)
    const start = window.setTimeout(() => {
      document.querySelectorAll("main section, section, [data-track-section]").forEach((el) => io.observe(el));
      checkScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }, 600);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
