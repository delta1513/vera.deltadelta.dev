"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { VeraApp } from "./apps";

/** Small hand-placed tilts so each icon looks drawn by hand, not stamped. */
const TILTS = [-2.5, 1.8, -1, 2.6, -1.8, 1, -2.2];

export default function HomeScreens({ screens }: { screens: VeraApp[][] }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const goTo = useCallback((index: number) => {
    const el = track.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(screens.length - 1, index));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
  }, [screens.length]);

  const onScroll = () => {
    const el = track.current;
    if (!el || el.clientWidth === 0) return;
    setCurrent(Math.round(el.scrollLeft / el.clientWidth));
  };

  // Sample preview: ?bg=flowers (sharp) or ?bg=flowers-blur (soft).
  useEffect(() => {
    const bg = new URLSearchParams(window.location.search).get("bg");
    if (bg) document.body.dataset.wallpaper = bg;
    return () => {
      delete document.body.dataset.wallpaper;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goTo(current - 1);
      if (e.key === "ArrowRight") goTo(current + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, goTo]);

  return (
    <div className="home">
      <svg className="defs" aria-hidden="true" width="0" height="0">
        <filter id="scrawl" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="turbulence" baseFrequency="0.04" numOctaves="2" seed="9" />
          <feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      {current > 0 && (
        <button
          type="button"
          className="paddle paddle-left"
          aria-label="Previous screen"
          onClick={() => goTo(current - 1)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/arrows/left.svg" alt="" draggable={false} />
        </button>
      )}

      <div className="track" ref={track} onScroll={onScroll}>
        {screens.map((apps, i) => (
          <section className="screen" key={i}>
            <ul className="grid">
              {apps.map((app, j) => (
                <li key={app.url}>
                  <a className="app" href={app.url} style={{ "--tilt": `${TILTS[(i * 3 + j) % TILTS.length]}deg` } as React.CSSProperties}>
                    <span className="icon">
                      <span className="icon-bg" style={{ background: app.color }} />
                      {app.icon ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img className="icon-art" src={app.icon} alt="" draggable={false} />
                      ) : (
                        <span className="icon-emoji">{app.emoji}</span>
                      )}
                    </span>
                    <span className="label">{app.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {current < screens.length - 1 && (
        <button
          type="button"
          className="paddle paddle-right"
          aria-label="Next screen"
          onClick={() => goTo(current + 1)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/arrows/right.svg" alt="" draggable={false} />
        </button>
      )}

      <div className="dots" aria-hidden="true">
        {screens.map((_, i) => (
          <span key={i} className={i === current ? "dot dot-active" : "dot"} />
        ))}
      </div>
    </div>
  );
}
