/**
 * MonoBar · Resort Tile Architectural Model (Isometric 3D)
 * Vịnh nước xanh ngọc + cặp chòi lục giác mái chóp màu chủ sở hữu + cờ đỉnh + cây dừa.
 */

import { PLAYER_PALETTES } from "../data/palette.js";

const UNOWNED_PAL = { top: "#FA8052", light: "#E86438", mid: "#C94A22", dark: "#9E3314" };

export function renderResortModel(iso, parent, b, ownerIdx) {
  const { iso: p2, el } = iso;
  const pal = (ownerIdx !== null && ownerIdx !== undefined) ? PLAYER_PALETTES[ownerIdx] : UNOWNED_PAL;
  const uMid = (b.u0 + b.u1) / 2, vMid = (b.v0 + b.v1) / 2;
  let u1 = uMid - 0.19, v1 = vMid - 0.14, u2 = uMid + 0.19, v2 = vMid - 0.14;
  if (b.side === "tl") { u1 = 0.36; v1 = vMid - 0.22; u2 = 0.36; v2 = vMid + 0.22; }
  if (b.side === "br") { u1 = b.u0 + 0.36; v1 = vMid - 0.22; u2 = b.u0 + 0.36; v2 = vMid + 0.22; }
  if (b.side === "bl") { u1 = uMid - 0.22; v1 = b.v0 + 0.36; u2 = uMid + 0.22; v2 = b.v0 + 0.36; }
  if (b.side === "tr") { u1 = uMid - 0.22; v1 = 0.36; u2 = uMid + 0.22; v2 = 0.36; }

  const [wx, wy] = p2(u1, v1);
  el("ellipse", { cx: wx.toFixed(1), cy: (wy - 6).toFixed(1), rx: "28", ry: "14", fill: "#6AD0E0", opacity: "0.75" }, parent);

  const [px, py] = p2((u1 + u2) / 2, (v1 + v2) / 2 - 0.12);
  const gp = el("g", { transform: `translate(${px.toFixed(1)}, ${py.toFixed(1)})` }, parent);
  el("path", { d: "M-4,2 Q-8,-12 -4,-24", fill: "none", stroke: "#8C5427", "stroke-width": "2.6" }, gp);
  el("polygon", { points: "-4,-24 -18,-26 -9,-18", fill: "#289E54" }, gp);
  el("polygon", { points: "-4,-24 9,-27 1,-18", fill: "#3BC26D" }, gp);
  el("polygon", { points: "-4,-24 -3,-34 1,-24", fill: "#1E8545" }, gp);

  [[u1, v1], [u2, v2]].forEach(([cu, cv]) => {
    const [cx, cy] = p2(cu, cv);
    const gc = el("g", { transform: `translate(${cx.toFixed(1)}, ${cy.toFixed(1)})` }, parent);
    el("ellipse", { cx: "2", cy: "2", rx: "15", ry: "8", fill: "#1B3342", opacity: "0.18" }, gc);
    el("polygon", { points: "0,6 13,0 0,-6 -13,0", fill: "#C9924A" }, gc);
    el("line", { x1: "-9", y1: "1", x2: "-9", y2: "-10", stroke: "#8C5A24", "stroke-width": "1.8" }, gc);
    el("line", { x1: "0", y1: "5", x2: "0", y2: "-7", stroke: "#8C5A24", "stroke-width": "1.8" }, gc);
    el("line", { x1: "9", y1: "1", x2: "9", y2: "-10", stroke: "#8C5A24", "stroke-width": "1.8" }, gc);
    el("polygon", { points: "0,-24 -15,-10 -5,-6", fill: pal.mid }, gc);
    el("polygon", { points: "0,-24 -5,-6 6,-6", fill: pal.light }, gc);
    el("polygon", { points: "0,-24 6,-6 15,-10", fill: pal.dark }, gc);
    el("line", { x1: "0", y1: "-24", x2: "0", y2: "-31", stroke: "#4B3522", "stroke-width": "1.3" }, gc);
    el("polygon", { points: "0,-31 8,-28.5 0,-26", fill: pal.top }, gc);
  });
}
