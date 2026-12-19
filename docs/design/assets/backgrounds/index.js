/**
 * MonoBar · Background Themes Registry
 * Tách riêng tầng Background SVG để về sau có thể thêm nhiều map/skin nền (ví dụ: rice-fields, sunset-harbor...).
 */

export const BACKGROUND_THEMES = {
  "city-rooftop": {
    id: "city-rooftop",
    name: "Thành phố trên cao",
    svgUrl: "./assets/backgrounds/city-rooftop.svg",
    layers: ["bg-sky", "bg-skyline-far", "bg-skyline-mid", "bg-ambient-motion", "bg-tower-foundation"]
  }
};

const bgCache = new Map();

export async function mountBackgroundTheme(targetGroup, themeId = "city-rooftop") {
  const theme = BACKGROUND_THEMES[themeId];
  if (!theme) throw new Error("Unknown background theme: " + themeId);
  let inner = bgCache.get(themeId);
  if (!inner) {
    const res = await fetch(theme.svgUrl);
    const raw = await res.text();
    inner = raw.replace(/^<svg[^>]*>/i, "").replace(/<\/svg>\s*$/i, "");
    bgCache.set(themeId, inner);
  }
  targetGroup.innerHTML = inner;
}
