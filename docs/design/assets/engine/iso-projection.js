/**
 * MonoBar · Shared 3D Isometric Projection & SVG Primitives Engine
 * Dùng chung cho toàn bộ bàn cờ, 2 bộ kiến trúc nhà, Resort và 6 ô đặc biệt.
 *
 * Hệ tọa độ thế giới (u, v, z):
 *  - u ∈ [0, 9]: trục chéo đi từ góc Trên (Hội chợ) -> góc Phải (Bến tàu)
 *  - v ∈ [0, 9]: trục chéo đi từ góc Trên (Hội chợ) -> góc Trái (Đảo hoang)
 *  - z ≥ 0     : chiều cao thẳng đứng hướng lên
 */

import { ARCH_MATERIALS } from "../data/palette.js";

export const SVG_NS = "http://www.w3.org/2000/svg";

export const BOARD_GRID = {
  CX: 800,
  TOP_Y: 108,
  STEP_X: 62,
  STEP_Y: 34.3,
  Z_SCALE: 54,
  CORNER_SIZE: 1.44,
  TILE_SIZE: (9 - 2 * 1.44) / 7 // 0.8743
};

export function createIsoContext(overrides = {}) {
  const cfg = { ...BOARD_GRID, ...overrides };
  const L_VEC = Math.hypot(cfg.STEP_X, cfg.STEP_Y);
  const UX = cfg.STEP_X / L_VEC;
  const UY = cfg.STEP_Y / L_VEC;

  function iso3(u, v, z = 0) {
    return [cfg.CX + (u - v) * cfg.STEP_X, cfg.TOP_Y + (u + v) * cfg.STEP_Y - z * cfg.Z_SCALE];
  }

  function iso(u, v) {
    return iso3(u, v, 0);
  }

  function pts(list) {
    return list.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  }

  function el(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (parent) parent.appendChild(node);
    return node;
  }

  function isoQuad(parent, p0, p1, p2, p3, fill, stroke = null, sw = 0.6) {
    const attrs = { points: pts([p0, p1, p2, p3]), fill };
    if (stroke) {
      attrs.stroke = stroke;
      attrs["stroke-width"] = sw;
    }
    return el("polygon", attrs, parent);
  }

  function isoBox(parent, u0, u1, v0, v1, z0, z1, colTop, colV, colU) {
    const b00 = iso3(u0, v0, z0), b10 = iso3(u1, v0, z0), b11 = iso3(u1, v1, z0), b01 = iso3(u0, v1, z0);
    const t00 = iso3(u0, v0, z1), t10 = iso3(u1, v0, z1), t11 = iso3(u1, v1, z1), t01 = iso3(u0, v1, z1);
    if (colV) isoQuad(parent, b01, b11, t11, t01, colV);
    if (colU) isoQuad(parent, b10, b11, t11, t10, colU);
    if (colTop) isoQuad(parent, t00, t10, t11, t01, colTop);
  }

  function isoShadow(parent, u0, u1, v0, v1, sh = 0.08) {
    const p = isoQuad(
      parent,
      iso3(u0 + sh, v0 + sh, 0),
      iso3(u1 + sh, v0 + sh, 0),
      iso3(u1 + sh, v1 + sh, 0),
      iso3(u0 + sh, v1 + sh, 0),
      "#1B2E3B"
    );
    p.setAttribute("opacity", "0.18");
  }

  function isoWinV(parent, u0, u1, vFace, z0, z1, fill) {
    isoQuad(parent, iso3(u0, vFace, z0), iso3(u1, vFace, z0), iso3(u1, vFace, z1), iso3(u0, vFace, z1), fill);
  }

  function isoWinU(parent, uFace, v0, v1, z0, z1, fill) {
    isoQuad(parent, iso3(uFace, v0, z0), iso3(uFace, v1, z0), iso3(uFace, v1, z1), iso3(uFace, v0, z1), fill);
  }

  function isoVnShutterV(parent, u0, u1, vFace, z0, z1) {
    const du = u1 - u0;
    isoWinV(parent, u0, u1, vFace, z0, z1, ARCH_MATERIALS.vn.shutL);
    isoWinV(parent, u0 + du * 0.25, u1 - du * 0.25, vFace, z0 + 0.015, z1 - 0.015, ARCH_MATERIALS.vn.glass);
  }

  function isoVnShutterU(parent, uFace, v0, v1, z0, z1) {
    const dv = v1 - v0;
    isoWinU(parent, uFace, v0, v1, z0, z1, ARCH_MATERIALS.vn.shutR);
    isoWinU(parent, uFace, v0 + dv * 0.25, v1 - dv * 0.25, z0 + 0.015, z1 - 0.015, ARCH_MATERIALS.vn.glass);
  }

  function isoArchV(parent, u0, u1, vFace, z0, z1, fill) {
    const um = (u0 + u1) / 2, zArch = z0 + (z1 - z0) * 0.65;
    const pBL = iso3(u0, vFace, z0), pBR = iso3(u1, vFace, z0);
    const pML = iso3(u0, vFace, zArch), pMR = iso3(u1, vFace, zArch), pTop = iso3(um, vFace, z1);
    el("path", {
      d: `M${pBL[0].toFixed(1)},${pBL[1].toFixed(1)} L${pBR[0].toFixed(1)},${pBR[1].toFixed(1)} L${pMR[0].toFixed(1)},${pMR[1].toFixed(1)} Q${pTop[0].toFixed(1)},${pTop[1].toFixed(1)} ${pML[0].toFixed(1)},${pML[1].toFixed(1)} Z`,
      fill
    }, parent);
  }

  function isoArchU(parent, uFace, v0, v1, z0, z1, fill) {
    const vm = (v0 + v1) / 2, zArch = z0 + (z1 - z0) * 0.65;
    const pBL = iso3(uFace, v0, z0), pBR = iso3(uFace, v1, z0);
    const pML = iso3(uFace, v0, zArch), pMR = iso3(uFace, v1, zArch), pTop = iso3(uFace, vm, z1);
    el("path", {
      d: `M${pBL[0].toFixed(1)},${pBL[1].toFixed(1)} L${pBR[0].toFixed(1)},${pBR[1].toFixed(1)} L${pMR[0].toFixed(1)},${pMR[1].toFixed(1)} Q${pTop[0].toFixed(1)},${pTop[1].toFixed(1)} ${pML[0].toFixed(1)},${pML[1].toFixed(1)} Z`,
      fill
    }, parent);
  }

  function addIsoText(parent, u, v, side, text, opts = {}) {
    const [x, y] = iso(u, v);
    const yComp = opts.yComp || 0.78;
    const mat = (side === "bl" || side === "tr")
      ? `matrix(${UX.toFixed(4)},${UY.toFixed(4)},${(-UX * yComp).toFixed(4)},${(UY * yComp).toFixed(4)},${x.toFixed(1)},${y.toFixed(1)})`
      : `matrix(${UX.toFixed(4)},${(-UY).toFixed(4)},${(UX * yComp).toFixed(4)},${(UY * yComp).toFixed(4)},${x.toFixed(1)},${y.toFixed(1)})`;
    const attrs = {
      transform: mat,
      "text-anchor": "middle",
      "dominant-baseline": "central",
      "font-size": opts.size || "14",
      "font-weight": opts.weight || "800",
      "letter-spacing": opts.spacing || "0.02em",
      fill: opts.fill || "#26313A"
    };
    if (opts.halo) {
      attrs.stroke = "#FFFFFF";
      attrs["stroke-width"] = opts.haloWidth || "3";
      attrs["stroke-linejoin"] = "round";
      attrs["paint-order"] = "stroke";
    }
    const node = el("text", attrs, parent);
    node.textContent = text;
    return node;
  }

  function getTileBounds(idx) {
    const C = cfg.CORNER_SIZE;
    const S = cfg.TILE_SIZE;
    if (idx === 0)  return { u0: 9 - C, u1: 9,     v0: 9 - C, v1: 9,     side: "corner-b" };
    if (idx <= 7)   { const k = idx - 1, u1 = 9 - C - k * S; return { u0: u1 - S, u1, v0: 9 - C, v1: 9, side: "bl" }; }
    if (idx === 8)  return { u0: 0,     u1: C,     v0: 9 - C, v1: 9,     side: "corner-l" };
    if (idx <= 15)  { const k = idx - 9, v1 = 9 - C - k * S; return { u0: 0, u1: C, v0: v1 - S, v1, side: "tl" }; }
    if (idx === 16) return { u0: 0,     u1: C,     v0: 0,     v1: C,     side: "corner-t" };
    if (idx <= 23)  { const k = idx - 17, u0 = C + k * S; return { u0, u1: u0 + S, v0: 0, v1: C, side: "tr" }; }
    if (idx === 24) return { u0: 9 - C, u1: 9,     v0: 0,     v1: C,     side: "corner-r" };
    const k = idx - 25, v0 = C + k * S;
    return { u0: 9 - C, u1: 9, v0, v1: v0 + S, side: "br" };
  }

  return {
    cfg, UX, UY,
    iso3, iso, pts, el,
    isoQuad, isoBox, isoShadow,
    isoWinV, isoWinU, isoVnShutterV, isoVnShutterU,
    isoArchV, isoArchU, addIsoText, getTileBounds
  };
}
