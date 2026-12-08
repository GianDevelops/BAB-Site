"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Homepage header visual. Starts as the four building blocks, then (once, shortly after it is on screen)
 * the blocks shrink and move aside and a clip of a real session grows into the middle.
 * Geometry for both states lives in globals.css under ".hb".
 */
const labels = {
  en: { years: "Years of Experience", led: "Led Programs", family: "Family-Centered", home: "In-Home Therapy", play: "Play video", pause: "Pause video", caption: "A social skills group in session" },
  es: { years: "A\u00f1os de Experiencia", led: "Programas Certificados", family: "Centrado en la Familia", home: "Terapia en el Hogar", play: "Reproducir video", pause: "Pausar video", caption: "Un grupo de habilidades sociales en sesi\u00f3n" },
};

export default function HeroBlocksVideo({ src, poster, lang = "en" }: { src: string; poster: string; lang?: "en" | "es" }) {
  const t = labels[lang];
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      setOn(true);
      const v = video.current;
      if (v) {
        v.src = src;
        v.play().catch(() => {});
      }
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timer = setTimeout(start, reduce ? 0 : 1300);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [src]);

  const toggle = () => {
    const v = video.current;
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
    <div ref={wrap} className="hb max-w-xs sm:max-w-sm mx-auto lg:max-w-none" data-on={on ? "1" : "0"}>
      <div className="hb-video rounded-3xl lg:rounded-[2rem] overflow-hidden shadow-2xl ring-4 lg:ring-8 ring-white">
        <video ref={video} className="absolute inset-0 w-full h-full object-cover" poster={poster} muted loop playsInline preload="none" aria-hidden="true" />
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? t.play : t.pause}
          className="absolute z-10 top-3 right-3 w-9 h-9 rounded-full bg-dark/60 text-white text-xs font-bold flex items-center justify-center"
        >
          {paused ? "▶" : "❚❚"}
        </button>
      </div>

      <p className="hb-cap text-xs text-gray text-center">{t.caption}</p>
      <div className="hb-block hb-b1">
        <div className="hb-face bg-blue shadow-xl shadow-blue/20 animate-float text-white">
          <div className="hb-big font-bold font-display">10+</div>
          <div className="hb-label opacity-80">{t.years}</div>
        </div>
      </div>
      <div className="hb-block hb-b2">
        <div className="hb-face bg-orange shadow-lg shadow-orange/20 animate-float-slow text-white" style={{ animationDelay: "1s" }}>
          <div className="hb-big hb-big-sm font-bold font-display">BCBA</div>
          <div className="hb-label opacity-80">{t.led}</div>
        </div>
      </div>
      <div className="hb-block hb-b3">
        <div className="hb-face bg-yellow shadow-lg shadow-yellow/20 animate-float text-dark" style={{ animationDelay: "2s" }}>
          <svg className="hb-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
          <div className="hb-label font-bold">{t.family}</div>
        </div>
      </div>
      <div className="hb-block hb-b4">
        <div className="hb-face bg-blue-light shadow-lg animate-float-slow text-blue-dark" style={{ animationDelay: "0.5s" }}>
          <svg className="hb-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
          </svg>
          <div className="hb-label font-bold">{t.home}</div>
        </div>
      </div>
    </div>
  );
}
