"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { applyWallpaper, findWallpaper, wallpapers, WALLPAPER_KEY, type Wallpaper } from "./wallpapers";

const TILTS = [-2.5, 1.8, -1, 2.6, -1.8, 1, -2.2];
const tilt = (i: number) => ({ "--tilt": `${TILTS[i % TILTS.length]}deg` }) as React.CSSProperties;

type View = "menu" | "wallpaper";

/** One option in the settings menu. Add more entries here later. */
const OPTIONS: { view: View; name: string; icon: string; color: string }[] = [
  { view: "wallpaper", name: "Wallpaper", icon: "/icons/wallpaper.svg", color: "#8b5cf6" },
];

export default function Settings({ tilt: tileTilt }: { tilt: number }) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [view, setView] = useState<View>("menu");
  const [current, setCurrent] = useState<string>("default");
  const opener = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Keep React in sync with what the boot script already painted.
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(WALLPAPER_KEY);
    } catch {}
    const w = findWallpaper(saved);
    applyWallpaper(w, false);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrent(w.id);
  }, []);

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
      setView("menu");
      opener.current?.focus();
    }, 220);
  }, []);

  useEffect(() => {
    if (!open) return;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
      e.stopPropagation();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, close]);

  useEffect(() => {
    if (open) panel.current?.focus();
  }, [view, open]);

  const choose = (w: Wallpaper) => {
    applyWallpaper(w, true);
    setCurrent(w.id);
  };

  return (
    <>
      <button
        ref={opener}
        type="button"
        className="app settings-tile"
        aria-label="Settings"
        aria-haspopup="dialog"
        style={{ "--tilt": `${tileTilt}deg` } as React.CSSProperties}
        onClick={() => setOpen(true)}
      >
        <span className="icon">
          <span className="icon-bg" style={{ background: "#6b7280" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="icon-art" src="/icons/settings.svg" alt="" draggable={false} />
        </span>
        <span className="label">Settings</span>
      </button>

      {open && (
        <div className={closing ? "modal modal-closing" : "modal"} onClick={close}>
          <div
            ref={panel}
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label={view === "menu" ? "Settings" : "Wallpaper"}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sheet-bar">
              {view !== "menu" ? (
                <button type="button" className="sheet-back" aria-label="Back" onClick={() => setView("menu")}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/arrows/left.svg" alt="" draggable={false} />
                </button>
              ) : (
                <span />
              )}
              <button type="button" className="sheet-close" aria-label="Close" onClick={close}>
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <path d="M17 15 C27 26 37 37 48 49 M47 16 C37 26 27 38 16 48" />
                </svg>
              </button>
            </div>

            <div className="sheet-body">
            {view === "menu" ? (
              <ul className="grid sheet-grid" key="menu">
                {OPTIONS.map((o, i) => (
                  <li key={o.view}>
                    <button type="button" className="app" style={tilt(i)} aria-label={o.name} onClick={() => setView(o.view)}>
                      <span className="icon">
                        <span className="icon-bg" style={{ background: o.color }} />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className="icon-art" src={o.icon} alt="" draggable={false} />
                      </span>
                      <span className="label">{o.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="wp-grid" key="wallpaper">
                {wallpapers.map((w, i) => {
                  const on = w.id === current;
                  return (
                    <li key={w.id}>
                      <button
                        type="button"
                        className={on ? "wp wp-on" : "wp"}
                        style={tilt(i + 1)}
                        aria-label={w.name}
                        aria-pressed={on}
                        onClick={() => choose(w)}
                      >
                        <span
                          className="wp-thumb"
                          style={{ background: w.thumb ? `url("${w.thumb}") center / cover no-repeat, ${w.color ?? "#777"}` : w.css }}
                        />
                        {on && (
                          <span className="wp-check" aria-hidden="true">
                            <svg viewBox="0 0 64 64">
                              <path d="M14 34 C20 39 24 44 28 49 C35 36 43 25 52 15" />
                            </svg>
                          </span>
                        )}
                        <span className="label">{w.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
