/**
 * MonoBar · Building Skins Registry & Compound Composer
 * Quản lý các gói kiến trúc người chơi có thể chọn (Việt Nam / Hiện đại) và ghép cụm nhà Cấp 1–4.
 */

import { PLAYER_PALETTES } from "../data/palette.js";
import { VIETNAM_SKIN } from "./skin-vietnam.js";
import { MODERN_SKIN } from "./skin-modern.js";
import { renderResortModel } from "./resort.js";

export const BUILDING_SKINS = {
  vn: VIETNAM_SKIN,
  modern: MODERN_SKIN
};

export { renderResortModel };

function drawSignpost(iso, parent, u, v, pal) {
  const { iso3, el } = iso;
  const [x0, y0] = iso3(u, v, 0), [x1, y1] = iso3(u, v, 0.22);
  el("line", { x1: x0.toFixed(1), y1: y0.toFixed(1), x2: x1.toFixed(1), y2: y1.toFixed(1), stroke: "#7A7E82", "stroke-width": "1.6" }, parent);
  el("polygon", {
    points: `${(x1 - 3.5).toFixed(1)},${(y1 - 5).toFixed(1)} ${(x1 + 3.5).toFixed(1)},${(y1 - 3).toFixed(1)} ${(x1 + 3.5).toFixed(1)},${(y1 + 3).toFixed(1)} ${(x1 - 3.5).toFixed(1)},${(y1 + 1).toFixed(1)}`,
    fill: pal.light, stroke: "#FFFFFF", "stroke-width": "0.7"
  }, parent);
}

export function renderCityBuilding(iso, parent, tile, b, skinId = "vn") {
  const skin = BUILDING_SKINS[skinId] || VIETNAM_SKIN;
  const pal = PLAYER_PALETTES[tile.owner];
  const side = b.side;

  if (tile.tier === 4) {
    skin.drawTier4Hotel(iso, parent, b, pal);
    return;
  }

  function lotBox(a0, a1, d0, d1) {
    const padW = 0.06;
    const wSpan = (side === "bl" || side === "tr") ? (b.u1 - b.u0 - 2 * padW) : (b.v1 - b.v0 - 2 * padW);
    const dSpan = 0.78;
    if (side === "bl") return [b.u0 + padW + a0 * wSpan, b.u0 + padW + a1 * wSpan, b.v0 + 0.08 + d0 * dSpan, b.v0 + 0.08 + d1 * dSpan];
    if (side === "tr") return [b.u0 + padW + a0 * wSpan, b.u0 + padW + a1 * wSpan, 0.08 + d0 * dSpan, 0.08 + d1 * dSpan];
    if (side === "br") return [b.u0 + 0.08 + d0 * dSpan, b.u0 + 0.08 + d1 * dSpan, b.v1 - padW - a1 * wSpan, b.v1 - padW - a0 * wSpan];
    return [0.08 + d0 * dSpan, 0.08 + d1 * dSpan, b.v1 - padW - a1 * wSpan, b.v1 - padW - a0 * wSpan];
  }

  if (tile.tier === 1) {
    const [u0, u1, v0, v1] = lotBox(0.22, 0.74, 0.24, 0.78);
    skin.drawTier1Unit(iso, parent, u0, u1, v0, v1, pal, side);
    const [su, , sv] = lotBox(0.84, 0.85, 0.72, 0.73);
    drawSignpost(iso, parent, su, sv, pal);
  } else if (tile.tier === 2) {
    const c1 = lotBox(0.02, 0.45, 0.26, 0.82);
    const c2 = lotBox(0.55, 0.98, 0.24, 0.82);
    if (side === "bl" || side === "tr") {
      skin.drawTier1Unit(iso, parent, ...c1, pal, side);
      skin.drawTier2Unit(iso, parent, ...c2, pal, side);
    } else {
      skin.drawTier2Unit(iso, parent, ...c2, pal, side);
      skin.drawTier1Unit(iso, parent, ...c1, pal, side);
    }
    const [su, , sv] = lotBox(0.50, 0.51, 0.78, 0.79);
    drawSignpost(iso, parent, su, sv, pal);
  } else if (tile.tier === 3) {
    const apt = lotBox(0.16, 0.84, 0.02, 0.44);
    skin.drawTier3BackTower(iso, parent, ...apt, pal, side);
    const c1 = lotBox(0.01, 0.45, 0.50, 0.94);
    const c2 = lotBox(0.55, 0.99, 0.50, 0.94);
    if (side === "bl" || side === "tr") {
      skin.drawTier1Unit(iso, parent, ...c1, pal, side);
      skin.drawTier2Unit(iso, parent, ...c2, pal, side);
    } else {
      skin.drawTier2Unit(iso, parent, ...c2, pal, side);
      skin.drawTier1Unit(iso, parent, ...c1, pal, side);
    }
    const [su, , sv] = lotBox(0.50, 0.51, 0.86, 0.87);
    drawSignpost(iso, parent, su, sv, pal);
  }
}
