"use client";

import { useEffect, useRef, useState } from "react";

/** A muted, looping clip in a frame, with a pause button. Loads only when it is actually on screen. */
export default function HeroVideo({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || v.offsetParent === null) return;
    v.src = src;
    v.play().catch(() => {});
  }, [src]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <div className={"relative overflow-hidden " + className}>
      <video ref={ref} className="absolute inset-0 w-full h-full object-cover" poster={poster} muted loop playsInline preload="none" aria-hidden="true" />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play video" : "Pause video"}
        className="absolute z-10 top-3 right-3 w-9 h-9 rounded-full bg-dark/60 text-white text-xs font-bold flex items-center justify-center"
      >
        {paused ? "▶" : "❚❚"}
      </button>
    </div>
  );
}
