/**
 * MonoBar · Board Surface, Inner Road, Bronze Drum Plaza & 32-Tile Renderer
 * Tách riêng tầng dựng mặt bàn khỏi các model công trình & nhân vật.
 */

import { TILE_GROUP_FILLS, CORNER_FILLS } from "../data/palette.js";
import { renderCityBuilding, renderResortModel } from "../buildings/index.js";
import {
  renderChanceTile,
  renderTaxTile,
  renderAllCorners,
  renderFestivalArch,
  renderShieldOverlay
} from "./special-tiles.js";

function drawTilePavingGrid(iso, parent, b) {
  const { iso: p2, el } = iso;
  const g = el("g", { stroke: "#8F8578", "stroke-width": "0.65", opacity: "0.24" }, parent);
  for (let i = 1; i <= 3; i++) {
    const t = i / 4;
    const u = b.u0 + (b.u1 - b.u0) * t, v = b.v0 + (b.v1 - b.v0) * t;
    const [x1, y1] = p2(u, b.v0), [x2, y2] = p2(u, b.v1);
    el("line", { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1) }, g);
    const [x3, y3] = p2(b.u0, v), [x4, y4] = p2(b.u1, v);
    el("line", { x1: x3.toFixed(1), y1: y3.toFixed(1), x2: x4.toFixed(1), y2: y4.toFixed(1) }, g);
  }
}

export function renderBoardWorld(iso, layers, tiles, options = {}) {
  const { boardLayer, buildingsLayer } = layers;
  const { skinId = "vn", onTileHover = null } = options;
  const { iso: p2, pts, el, addIsoText, getTileBounds, cfg } = iso;
  const C = cfg.CORNER_SIZE;

  boardLayer.innerHTML = "";
  buildingsLayer.innerHTML = "";

  // 1) Outer Architectural Rim & Base Cream Surface
  const pL = p2(0, 9), pB = p2(9, 9), pR = p2(9, 0), pT = p2(0, 0);
  el("polygon", { points: pts([pL, pB, [pB[0], pB[1] + 14], [pL[0], pL[1] + 14]]), fill: "#A2A5AA" }, boardLayer);
  el("polygon", { points: pts([pB, pR, [pR[0], pR[1] + 14], [pB[0], pB[1] + 14]]), fill: "#7C8086" }, boardLayer);
  el("polygon", { points: pts([pT, pR, pB, pL]), fill: "#F6F2E9" }, boardLayer);

  // 2) Inner Asphalt Road Loop + Raised Curb + Sunlit Courtyard + Trống Đồng Motif
  const r0 = C, r1 = 9 - C;
  el("polygon", { points: pts([p2(r0, r0), p2(r1, r0), p2(r1, r1), p2(r0, r1)]), fill: "#757E85" }, boardLayer);
  const curb0 = C + 0.04, curb1 = 9 - C - 0.04;
  el("polygon", { points: pts([p2(curb0, curb0), p2(curb1, curb0), p2(curb1, curb1), p2(curb0, curb1)]), fill: "none", stroke: "#CDD2D6", "stroke-width": "2.4" }, boardLayer);
  const c0 = C + 0.28, c1 = 9 - C - 0.28;
  el("polygon", { points: pts([p2(c0, c0), p2(c1, c0), p2(c1, c1), p2(c0, c1)]), fill: "#B8DFA6" }, boardLayer);
  const rm0 = C + 0.14, rm1 = 9 - C - 0.14;
  el("polygon", { points: pts([p2(rm0, rm0), p2(rm1, rm0), p2(rm1, rm1), p2(rm0, rm1)]), fill: "none", stroke: "#EEF3F6", "stroke-width": "2", "stroke-dasharray": "10 10", opacity: "0.8" }, boardLayer);

  const [mcx, mcy] = p2(4.5, 4.5);
  const drum = el("g", { transform: `translate(${mcx}, ${mcy}) scale(1, 0.553)`, opacity: "0.2" }, boardLayer);
  el("circle", { cx: "0", cy: "0", r: "168", fill: "none", stroke: "#2D7A48", "stroke-width": "5" }, drum);
  el("circle", { cx: "0", cy: "0", r: "132", fill: "none", stroke: "#2D7A48", "stroke-width": "3", "stroke-dasharray": "12 8" }, drum);
  el("circle", { cx: "0", cy: "0", r: "84", fill: "none", stroke: "#2D7A48", "stroke-width": "3" }, drum);
  const starPts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i * 15) * Math.PI / 180, rad = i % 2 === 0 ? 78 : 32;
    starPts.push(`${(Math.cos(a) * rad).toFixed(1)},${(Math.sin(a) * rad).toFixed(1)}`);
  }
  el("polygon", { points: starPts.join(" "), fill: "#2D7A48" }, drum);

  // 3) Painter-Sorted 32 Tiles + On-Tile Isometric Price Strips + Models
  const sortedTiles = [...tiles].sort((a, b) => {
    const ba = getTileBounds(a.id), bb = getTileBounds(b.id);
    return (ba.u0 + ba.u1 + ba.v0 + ba.v1) - (bb.u0 + bb.u1 + bb.v0 + bb.v1);
  });

  sortedTiles.forEach(tile => {
    const b = getTileBounds(tile.id);
    const q0 = p2(b.u0, b.v0), q1 = p2(b.u1, b.v0), q2 = p2(b.u1, b.v1), q3 = p2(b.u0, b.v1);
    const uMid = (b.u0 + b.u1) / 2, vMid = (b.v0 + b.v1) / 2;
    const gTile = el("g", { class: "tile-hit", "data-id": tile.id }, boardLayer);

    const fillCol = tile.corner ? (CORNER_FILLS[tile.corner] || "#EBE6DC") : (TILE_GROUP_FILLS[tile.group] || "#EFECE4");
    el("polygon", { points: pts([q0, q1, q2, q3]), fill: fillCol, stroke: "#B5AFA4", "stroke-width": "1.2" }, gTile);
    if (tile.type === "city") drawTilePavingGrid(iso, gTile, b);

    if (tile.type !== "corner") {
      const pStrip = 0.36;
      const nameSize = tile.name.length >= 9 ? "8.8" : "9.8";
      const priceFill = tile.type === "tax" ? "#C9222C" : "#282F36";
      const stripFill = tile.type === "chance" ? "#FFF7D6" : (tile.type === "tax" ? "#FCE8E8" : "#F5F3EE");

      if (b.side === "bl") {
        el("polygon", { points: pts([p2(b.u0, 9 - pStrip), p2(b.u1, 9 - pStrip), p2(b.u1, 9), p2(b.u0, 9)]), fill: stripFill, stroke: "#BDB8AE", "stroke-width": "1.1" }, gTile);
        addIsoText(gTile, uMid, 9 - pStrip - 0.14, "bl", tile.name, { size: nameSize, weight: "900", fill: "#303840", halo: true, haloWidth: "2.8" });
        if (tile.rent) addIsoText(gTile, uMid, 9 - pStrip / 2, "bl", tile.rent, { size: "15.5", weight: "800", fill: priceFill });
      } else if (b.side === "br") {
        el("polygon", { points: pts([p2(9 - pStrip, b.v0), p2(9, b.v0), p2(9, b.v1), p2(9 - pStrip, b.v1)]), fill: stripFill, stroke: "#BDB8AE", "stroke-width": "1.1" }, gTile);
        addIsoText(gTile, 9 - pStrip - 0.14, vMid, "br", tile.name, { size: nameSize, weight: "900", fill: "#303840", halo: true, haloWidth: "2.8" });
        if (tile.rent) addIsoText(gTile, 9 - pStrip / 2, vMid, "br", tile.rent, { size: "15.5", weight: "800", fill: priceFill });
      } else if (b.side === "tl") {
        el("polygon", { points: pts([p2(C - pStrip, b.v0), p2(C, b.v0), p2(C, b.v1), p2(C - pStrip, b.v1)]), fill: stripFill, stroke: "#BDB8AE", "stroke-width": "1.1" }, gTile);
        addIsoText(gTile, C - pStrip - 0.15, vMid, "tl", tile.name, { size: nameSize, weight: "900", fill: "#303840", halo: true, haloWidth: "2.8" });
        if (tile.rent) addIsoText(gTile, C - pStrip / 2, vMid, "tl", tile.rent, { size: "15.5", weight: "800", fill: priceFill });
      } else if (b.side === "tr") {
        el("polygon", { points: pts([p2(b.u0, C - pStrip), p2(b.u1, C - pStrip), p2(b.u1, C), p2(b.u0, C)]), fill: stripFill, stroke: "#BDB8AE", "stroke-width": "1.1" }, gTile);
        addIsoText(gTile, uMid, C - pStrip - 0.15, "tr", tile.name, { size: nameSize, weight: "900", fill: "#303840", halo: true, haloWidth: "2.8" });
        if (tile.rent) addIsoText(gTile, uMid, C - pStrip / 2, "tr", tile.rent, { size: "15.5", weight: "800", fill: priceFill });
      }
    }

    if (tile.highlight) {
      el("polygon", { class: "highlight-pulse", points: pts([q0, q1, q2, q3]), fill: "rgba(245, 166, 35, 0.18)", stroke: "#F07F19", "stroke-width": "4" }, gTile);
    }

    let bu = uMid, bv = vMid;
    if (b.side === "bl") bv = b.v0 + 0.44;
    if (b.side === "br") bu = b.u0 + 0.44;
    if (b.side === "tl") bu = 0.44;
    if (b.side === "tr") bv = 0.44;

    if (tile.type === "chance") {
      renderChanceTile(iso, buildingsLayer, bu, bv);
    } else if (tile.type === "tax") {
      renderTaxTile(iso, buildingsLayer, b);
    } else if (tile.type === "resort") {
      renderResortModel(iso, buildingsLayer, b, tile.owner);
    } else if (tile.type === "city" && tile.tier > 0) {
      renderCityBuilding(iso, buildingsLayer, tile, b, skinId);
      if (tile.festival) renderFestivalArch(iso, buildingsLayer, bu, bv);
      if (tile.shield) renderShieldOverlay(iso, buildingsLayer, bu, bv);
    }

    if (onTileHover) {
      gTile.addEventListener("mouseenter", () => onTileHover(tile));
    }
  });

  renderAllCorners(iso, buildingsLayer);
}
