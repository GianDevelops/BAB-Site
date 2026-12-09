"use client";

import { useEffect, useRef, useState } from "react";

/** Muted, looping clip in a portrait frame. Downloads and plays only once it scrolls into view. */
export default function ClinicVideo({ src, poster, caption }: { src: string; poster: string; caption?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        v.src = src;
        v.play().catch(() => {});
        io.disconnect();
      },
      { threshold: 0.2 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <figure data-track-section="Clinic video">
      <div className="relative aspect-[4/5] lg:aspect-[9/16] rounded-3xl overflow-hidden shadow-xl ring-4 ring-white bg-blue-lightest">
        <video ref={ref} className="absolute inset-0 w-full h-full object-cover" poster={poster} muted loop playsInline preload="none" aria-hidden="true" />
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play video" : "Pause video"}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-dark/60 text-white text-xs font-bold flex items-center justify-center"
        >
          {paused ? "▶" : "❚❚"}
        </button>
      </div>
      {caption && <figcaption className="text-xs text-gray text-center mt-2">{caption}</figcaption>}
    </figure>
  );
}
