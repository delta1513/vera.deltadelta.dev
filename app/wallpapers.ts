export type Wallpaper = {
  id: string;
  /** One simple word, shown under the thumbnail. */
  name: string;
  /** "light" means dark marks are needed on top of it. */
  tone: "light" | "dark";
  /** CSS background for colour wallpapers. */
  css?: string;
  /** Full image for photo wallpapers (blurred on the home screen). */
  image?: string;
  /** Average colour, shown while the photo loads. */
  color?: string;
  /** Small image for the picker. */
  thumb?: string;
};

export const WALLPAPER_KEY = "vera-wallpaper";
export const DEFAULT_WALLPAPER = "default";

const photo = (id: string, name: string, color: string, tone: "light" | "dark" = "dark"): Wallpaper => ({
  id,
  name,
  tone,
  color,
  image: `/wallpapers/${id}.webp`,
  thumb: `/wallpapers/thumbs/${id}.webp`,
});

export const wallpapers: Wallpaper[] = [
  { id: "default", name: "Colors", tone: "dark", css: "linear-gradient(160deg, #6a8dff 0%, #b06cf0 55%, #ff8fb1 100%)" },
  { id: "plain", name: "Plain", tone: "light", css: "#f6f1e7" },
  { id: "sky", name: "Sky", tone: "dark", css: "linear-gradient(170deg, #4f9be8 0%, #7cc4f2 50%, #cfe9fb 100%)" },
  { id: "sunset", name: "Sunset", tone: "dark", css: "linear-gradient(165deg, #f47c6a 0%, #f9a86b 50%, #ffd59a 100%)" },
  photo("flowers", "Flowers", "#75731f"),
  photo("italy", "Italy", "#6c627b"),
  photo("sydney", "Sydney", "#6e7485"),
  photo("uluru", "Uluru", "#8a6f68"),
  photo("beach", "Beach", "#8da0a9"),
  photo("mountains", "Mountains", "#494949"),
  photo("ocean", "Ocean", "#698695"),
  photo("space", "Space", "#090806"),
];

export function findWallpaper(id: string | null | undefined): Wallpaper {
  return wallpapers.find((w) => w.id === id) ?? wallpapers[0];
}

/** CSS that paints the background layer from <html data-wallpaper>. */
export function wallpaperCss(): string {
  return wallpapers
    .map((w) => {
      const bg = w.image ? `url("${w.image}") center / cover no-repeat, ${w.color ?? "#555"}` : w.css;
      return `html[data-wallpaper="${w.id}"] .wallpaper-layer{background:${bg}}`;
    })
    .join("\n");
}

/** Runs in <head> before paint: picks the saved wallpaper with no flash. */
export function wallpaperBootScript(): string {
  const tones = Object.fromEntries(wallpapers.map((w) => [w.id, [w.tone, w.image ? 1 : 0]]));
  return `(function(){var t=${JSON.stringify(tones)},id="${DEFAULT_WALLPAPER}";try{var s=localStorage.getItem("${WALLPAPER_KEY}");if(s&&t.hasOwnProperty(s))id=s}catch(e){}var d=document.documentElement;d.setAttribute("data-wallpaper",id);d.setAttribute("data-tone",t[id][0]);d.setAttribute("data-photo",t[id][1]?"1":"0")})();`;
}

/** Apply a wallpaper to <html> and remember it. */
export function applyWallpaper(w: Wallpaper, save: boolean) {
  const d = document.documentElement;
  d.setAttribute("data-wallpaper", w.id);
  d.setAttribute("data-tone", w.tone);
  d.setAttribute("data-photo", w.image ? "1" : "0");
  if (save) {
    try {
      localStorage.setItem(WALLPAPER_KEY, w.id);
    } catch {
      /* storage may be blocked; the choice still shows now */
    }
  }
}
