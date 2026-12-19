/**
 * MonoBar · Building Skin: Việt Nam (Isometric 3D)
 * 4 cấp công trình phố cổ & Đông Dương:
 *  - Tier 1: Nhà mái ngói 1 tầng tường vàng, cửa gỗ xanh ngọc, mái ngói lưu ly theo màu chủ sở hữu
 *  - Tier 2: Cụm Nhà ngói 1 tầng + Nhà ống 2 tầng mái hiên sọc, ban công xanh & đèn lồng đỏ
 *  - Tier 3: Cụm 3 công trình phố cổ với Nhà phố Hội An 3 tầng đầu hồi giật cấp + đèn lồng đỏ đứng sau
 *  - Tier 4: Khách sạn Đông Dương cửa vòm 3 tầng + hoa giấy hồng + mái ngói 2 tầng + cờ phấp phới
 */

import { ARCH_MATERIALS } from "../data/palette.js";

const M = ARCH_MATERIALS.vn;

export function drawVnHouse1(iso, parent, u0, u1, v0, v1, pal, side) {
  const { iso3, pts, el, isoQuad, isoBox, isoShadow, isoWinV, isoWinU, isoVnShutterV, isoVnShutterU } = iso;
  const zBase = 0.045, zWall = 0.25, zPeak = 0.43, e = 0.03;
  const frontV = (side === "bl" || side === "tr");
  isoShadow(parent, u0, u1, v0, v1, 0.06);
  isoBox(parent, u0 - 0.02, u1 + 0.02, v0 - 0.02, v1 + 0.02, 0, zBase, pal.light, pal.mid, pal.dark);
  isoBox(parent, u0, u1, v0, v1, zBase, zWall, null, M.wallL, M.wallR);

  if (frontV) {
    const vm = (v0 + v1) / 2;
    el("polygon", { points: pts([iso3(u1, v0, zWall), iso3(u1, v1, zWall), iso3(u1, vm, zPeak)]), fill: M.wallR }, parent);
    isoWinV(parent, u0 + (u1 - u0) * 0.16, u0 + (u1 - u0) * 0.52, v1, zBase, zWall * 0.82, M.shutL);
    isoVnShutterV(parent, u0 + (u1 - u0) * 0.62, u0 + (u1 - u0) * 0.88, v1, zBase + 0.06, zWall * 0.80);
    isoQuad(parent, iso3(u0 - e, v0 - e, zWall - 0.01), iso3(u1 + e, v0 - e, zWall - 0.01), iso3(u1 + e, vm, zPeak + 0.01), iso3(u0 - e, vm, zPeak + 0.01), pal.dark);
    isoQuad(parent, iso3(u0 - e, vm, zPeak + 0.01), iso3(u1 + e, vm, zPeak + 0.01), iso3(u1 + e, v1 + e, zWall - 0.01), iso3(u0 - e, v1 + e, zWall - 0.01), pal.light);
    const p1 = iso3(u0 - e, vm, zPeak + 0.02), p2 = iso3(u1 + e, vm, zPeak + 0.02);
    el("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: pal.top, "stroke-width": "2.4", "stroke-linecap": "round" }, parent);
  } else {
    const um = (u0 + u1) / 2;
    el("polygon", { points: pts([iso3(u0, v1, zWall), iso3(u1, v1, zWall), iso3(um, v1, zPeak)]), fill: M.wallL }, parent);
    isoWinU(parent, u1, v0 + (v1 - v0) * 0.48, v0 + (v1 - v0) * 0.84, zBase, zWall * 0.82, M.shutR);
    isoVnShutterU(parent, u1, v0 + (v1 - v0) * 0.12, v0 + (v1 - v0) * 0.38, zBase + 0.06, zWall * 0.80);
    isoQuad(parent, iso3(u0 - e, v0 - e, zWall - 0.01), iso3(um, v0 - e, zPeak + 0.01), iso3(um, v1 + e, zPeak + 0.01), iso3(u0 - e, v1 + e, zWall - 0.01), pal.dark);
    isoQuad(parent, iso3(um, v0 - e, zPeak + 0.01), iso3(u1 + e, v0 - e, zWall - 0.01), iso3(u1 + e, v1 + e, zWall - 0.01), iso3(um, v1 + e, zPeak + 0.01), pal.light);
    const p1 = iso3(um, v0 - e, zPeak + 0.02), p2 = iso3(um, v1 + e, zPeak + 0.02);
    el("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: pal.top, "stroke-width": "2.4", "stroke-linecap": "round" }, parent);
  }
}

export function drawVnShophouse2(iso, parent, u0, u1, v0, v1, pal, side) {
  const { iso3, pts, el, isoQuad, isoBox, isoShadow, isoWinV, isoWinU, isoVnShutterV, isoVnShutterU } = iso;
  const zBase = 0.045, zMid = 0.25, zWall = 0.48, zPeak = 0.62, e = 0.02;
  const frontV = (side === "bl" || side === "tr");
  const du = u1 - u0, dv = v1 - v0;
  isoShadow(parent, u0, u1, v0, v1, 0.07);
  isoBox(parent, u0 - 0.02, u1 + 0.02, v0 - 0.02, v1 + 0.02, 0, zBase, pal.light, pal.mid, pal.dark);
  isoBox(parent, u0, u1, v0, v1, zBase, zWall, null, M.wallL, M.wallR);

  if (frontV) {
    isoWinV(parent, u0 + du * 0.24, u0 + du * 0.76, v1, zBase, zMid - 0.03, M.shutL);
    const awD = 0.09;
    for (let i = 0; i < 4; i++) {
      const su0 = u0 + du * (i / 4), su1 = u0 + du * ((i + 1) / 4);
      isoQuad(parent, iso3(su0, v1, zMid + 0.02), iso3(su1, v1, zMid + 0.02), iso3(su1, v1 + awD, zMid - 0.06), iso3(su0, v1 + awD, zMid - 0.06), i % 2 === 0 ? pal.light : "#FFF5D6");
    }
    isoVnShutterV(parent, u0 + du * 0.24, u0 + du * 0.76, v1, zMid + 0.07, zWall - 0.04);
    isoBox(parent, u0 + du * 0.08, u1 - du * 0.08, v1, v1 + 0.06, zMid + 0.03, zMid + 0.11, "#2CA38B", M.shutL, M.shutR);
    const [l2x, l2y] = iso3((u0 + u1) / 2, v1 + 0.07, zMid + 0.01);
    el("circle", { cx: l2x.toFixed(1), cy: l2y.toFixed(1), r: "3.4", fill: "#EB2D23", stroke: "#FFD447", "stroke-width": "0.9" }, parent);
    const vm = (v0 + v1) / 2;
    el("polygon", { points: pts([iso3(u1, v0, zWall), iso3(u1, v1, zWall), iso3(u1, vm, zPeak)]), fill: M.wallR }, parent);
    isoQuad(parent, iso3(u0 - e, v0 - e, zWall), iso3(u1 + e, v0 - e, zWall), iso3(u1 + e, vm, zPeak), iso3(u0 - e, vm, zPeak), pal.dark);
    isoQuad(parent, iso3(u0 - e, vm, zPeak), iso3(u1 + e, vm, zPeak), iso3(u1 + e, v1 + e, zWall), iso3(u0 - e, v1 + e, zWall), pal.light);
  } else {
    isoWinU(parent, u1, v0 + dv * 0.24, v0 + dv * 0.76, zBase, zMid - 0.03, M.shutR);
    const awD = 0.09;
    for (let i = 0; i < 4; i++) {
      const sv0 = v0 + dv * (i / 4), sv1 = v0 + dv * ((i + 1) / 4);
      isoQuad(parent, iso3(u1, sv0, zMid + 0.02), iso3(u1, sv1, zMid + 0.02), iso3(u1 + awD, sv1, zMid - 0.06), iso3(u1 + awD, sv0, zMid - 0.06), i % 2 === 0 ? pal.light : "#FFF5D6");
    }
    isoVnShutterU(parent, u1, v0 + dv * 0.24, v0 + dv * 0.76, zMid + 0.07, zWall - 0.04);
    isoBox(parent, u1, u1 + 0.06, v0 + dv * 0.08, v1 - dv * 0.08, zMid + 0.03, zMid + 0.11, "#2CA38B", M.shutL, M.shutR);
    const [l2x, l2y] = iso3(u1 + 0.07, (v0 + v1) / 2, zMid + 0.01);
    el("circle", { cx: l2x.toFixed(1), cy: l2y.toFixed(1), r: "3.4", fill: "#EB2D23", stroke: "#FFD447", "stroke-width": "0.9" }, parent);
    const um = (u0 + u1) / 2;
    el("polygon", { points: pts([iso3(u0, v1, zWall), iso3(u1, v1, zWall), iso3(um, v1, zPeak)]), fill: M.wallL }, parent);
    isoQuad(parent, iso3(u0 - e, v0 - e, zWall), iso3(um, v0 - e, zPeak), iso3(um, v1 + e, zPeak), iso3(u0 - e, v1 + e, zWall), pal.dark);
    isoQuad(parent, iso3(um, v0 - e, zPeak), iso3(u1 + e, v0 - e, zWall), iso3(u1 + e, v1 + e, zWall), iso3(um, v1 + e, zPeak), pal.light);
  }
}

export function drawVnHoiAnTower3(iso, parent, u0, u1, v0, v1, pal, side) {
  const { iso3, pts, el, isoQuad, isoBox, isoShadow, isoWinV, isoWinU, isoVnShutterV, isoVnShutterU } = iso;
  const zBase = 0.045, zWall = 0.86, zGable = 1.06;
  const frontV = (side === "bl" || side === "tr");
  const du = u1 - u0, dv = v1 - v0;
  isoShadow(parent, u0, u1, v0, v1, 0.09);
  isoBox(parent, u0 - 0.02, u1 + 0.02, v0 - 0.02, v1 + 0.02, 0, zBase, pal.light, pal.mid, pal.dark);
  isoBox(parent, u0, u1, v0, v1, zBase, zWall, null, M.wallL, M.wallR);
  isoBox(parent, u0 - 0.01, u1 + 0.01, v0 - 0.01, v1 + 0.01, 0.31, 0.34, M.trimL, M.trimL, M.trimR);
  isoBox(parent, u0 - 0.01, u1 + 0.01, v0 - 0.01, v1 + 0.01, 0.59, 0.62, M.trimL, M.trimL, M.trimR);

  if (frontV) {
    isoWinV(parent, u0 + du * 0.26, u0 + du * 0.74, v1, zBase, 0.28, M.shutL);
    isoVnShutterV(parent, u0 + du * 0.22, u0 + du * 0.78, v1, 0.38, 0.54);
    isoVnShutterV(parent, u0 + du * 0.22, u0 + du * 0.78, v1, 0.66, 0.82);
    isoBox(parent, u0 + du * 0.10, u1 - du * 0.10, v1, v1 + 0.06, 0.34, 0.43, "#2CA38B", M.shutL, M.shutR);
    const [lx, ly] = iso3((u0 + u1) / 2, v1 + 0.06, 0.57);
    el("circle", { cx: lx.toFixed(1), cy: ly.toFixed(1), r: "4.2", fill: "#EB2D23", stroke: "#FFD447", "stroke-width": "1" }, parent);
    isoQuad(parent, iso3(u0, v0, zWall), iso3(u1, v0, zWall), iso3(u1, v1, zGable - 0.06), iso3(u0, v1, zGable - 0.06), pal.light);
    const um = (u0 + u1) / 2;
    el("polygon", {
      points: pts([iso3(u0, v1, zWall), iso3(u0, v1, zWall + 0.08), iso3(u0 + du * 0.25, v1, zWall + 0.12), iso3(um, v1, zGable), iso3(u1 - du * 0.25, v1, zWall + 0.12), iso3(u1, v1, zWall + 0.08), iso3(u1, v1, zWall)]),
      fill: M.wallL, stroke: pal.light, "stroke-width": "2"
    }, parent);
  } else {
    isoWinU(parent, u1, v0 + dv * 0.26, v0 + dv * 0.74, zBase, 0.28, M.shutR);
    isoVnShutterU(parent, u1, v0 + dv * 0.22, v0 + dv * 0.78, 0.38, 0.54);
    isoVnShutterU(parent, u1, v0 + dv * 0.22, v0 + dv * 0.78, 0.66, 0.82);
    isoBox(parent, u1, u1 + 0.06, v0 + dv * 0.10, v1 - dv * 0.10, 0.34, 0.43, "#2CA38B", M.shutL, M.shutR);
    const [lx, ly] = iso3(u1 + 0.06, (v0 + v1) / 2, 0.57);
    el("circle", { cx: lx.toFixed(1), cy: ly.toFixed(1), r: "4.2", fill: "#EB2D23", stroke: "#FFD447", "stroke-width": "1" }, parent);
    isoQuad(parent, iso3(u0, v0, zWall), iso3(u1, v0, zGable - 0.06), iso3(u1, v1, zGable - 0.06), iso3(u0, v1, zWall), pal.light);
    const vm = (v0 + v1) / 2;
    el("polygon", {
      points: pts([iso3(u1, v0, zWall), iso3(u1, v0, zWall + 0.08), iso3(u1, v0 + dv * 0.25, zWall + 0.12), iso3(u1, vm, zGable), iso3(u1, v1 - dv * 0.25, zWall + 0.12), iso3(u1, v1, zWall + 0.08), iso3(u1, v1, zWall)]),
      fill: M.wallR, stroke: pal.light, "stroke-width": "2"
    }, parent);
  }
}

export function drawVnIndochineHotel(iso, parent, b, pal) {
  const { iso3, pts, el, isoQuad, isoBox, isoShadow, isoArchV, isoArchU, isoVnShutterV, isoVnShutterU } = iso;
  const side = b.side;
  let u0, u1, v0, v1, frontAxis;
  if (side === "bl")      { u0 = b.u0 + 0.10; u1 = b.u1 - 0.10; v0 = b.v0 + 0.08; v1 = b.v0 + 0.62; frontAxis = "+v"; }
  else if (side === "tr") { u0 = b.u0 + 0.10; u1 = b.u1 - 0.10; v0 = 0.08;        v1 = 0.62;        frontAxis = "+v"; }
  else if (side === "br") { u0 = b.u0 + 0.08; u1 = b.u0 + 0.62; v0 = b.v0 + 0.10; v1 = b.v1 - 0.10; frontAxis = "+u"; }
  else                    { u0 = 0.08;        u1 = 0.62;        v0 = b.v0 + 0.10; v1 = b.v1 - 0.10; frontAxis = "+u"; }

  const du = u1 - u0, dv = v1 - v0, zBase = 0.06, zWall = 0.90;
  isoShadow(parent, u0, u1, v0, v1, 0.10);

  // Twin Bougainvillea Planters
  if (frontAxis === "+v") {
    isoBox(parent, u0, u0 + du * 0.30, v1 + 0.05, v1 + 0.19, 0, 0.045, "#42B55A", "#D9A86C", "#B8884E");
    isoBox(parent, u1 - du * 0.30, u1, v1 + 0.05, v1 + 0.19, 0, 0.045, "#42B55A", "#D9A86C", "#B8884E");
    const [b1x, b1y] = iso3(u0 + du * 0.15, v1 + 0.12, 0.08);
    const [b2x, b2y] = iso3(u1 - du * 0.15, v1 + 0.12, 0.08);
    el("circle", { cx: b1x, cy: b1y, r: "4.5", fill: "#E84B8A" }, parent);
    el("circle", { cx: b2x, cy: b2y, r: "4.5", fill: "#E84B8A" }, parent);
  } else {
    isoBox(parent, u1 + 0.05, u1 + 0.19, v0, v0 + dv * 0.30, 0, 0.045, "#42B55A", "#D9A86C", "#B8884E");
    isoBox(parent, u1 + 0.05, u1 + 0.19, v1 - dv * 0.30, v1, 0, 0.045, "#42B55A", "#D9A86C", "#B8884E");
    const [b1x, b1y] = iso3(u1 + 0.12, v0 + dv * 0.15, 0.08);
    const [b2x, b2y] = iso3(u1 + 0.12, v1 - dv * 0.15, 0.08);
    el("circle", { cx: b1x, cy: b1y, r: "4.5", fill: "#E84B8A" }, parent);
    el("circle", { cx: b2x, cy: b2y, r: "4.5", fill: "#E84B8A" }, parent);
  }

  isoBox(parent, u0 - 0.02, u1 + 0.02, v0 - 0.02, v1 + 0.02, 0, zBase, pal.light, pal.mid, pal.dark);
  isoBox(parent, u0, u1, v0, v1, zBase, zWall, null, M.wallL, M.wallR);
  isoBox(parent, u0 - 0.015, u1 + 0.015, v0 - 0.015, v1 + 0.015, 0.35, 0.38, M.trimL, M.trimL, M.trimR);
  isoBox(parent, u0 - 0.015, u1 + 0.015, v0 - 0.015, v1 + 0.015, 0.62, 0.65, M.trimL, M.trimL, M.trimR);

  for (let c = 0; c < 3; c++) {
    const a0 = 0.08 + c * 0.30, a1 = a0 + 0.22;
    if (frontAxis === "+v") {
      isoArchV(parent, u0 + du * a0, u0 + du * a1, v1, zBase, 0.31, c === 1 ? M.glass : M.shutL);
      isoVnShutterV(parent, u0 + du * a0, u0 + du * a1, v1, 0.42, 0.57);
      isoVnShutterV(parent, u0 + du * a0, u0 + du * a1, v1, 0.69, 0.84);
    } else {
      isoArchU(parent, u1, v0 + dv * a0, v0 + dv * a1, zBase, 0.31, c === 1 ? M.glass : M.shutR);
      isoVnShutterU(parent, u1, v0 + dv * a0, v0 + dv * a1, 0.42, 0.57);
      isoVnShutterU(parent, u1, v0 + dv * a0, v0 + dv * a1, 0.69, 0.84);
    }
  }
  for (let r = 0; r < 2; r++) {
    const zb = 0.42 + r * 0.27, zt = zb + 0.15;
    if (frontAxis === "+v") {
      isoVnShutterU(parent, u1, v0 + dv * 0.16, v0 + dv * 0.42, zb, zt);
      isoVnShutterU(parent, u1, v0 + dv * 0.58, v0 + dv * 0.84, zb, zt);
    } else {
      isoVnShutterV(parent, u0 + du * 0.16, u0 + du * 0.42, v1, zb, zt);
      isoVnShutterV(parent, u0 + du * 0.58, u0 + du * 0.84, v1, zb, zt);
    }
  }

  if (frontAxis === "+v") isoBox(parent, u0 + du * 0.33, u0 + du * 0.67, v1, v1 + 0.10, 0.28, 0.35, pal.top, pal.light, pal.dark);
  else                    isoBox(parent, u1, u1 + 0.10, v0 + dv * 0.33, v0 + dv * 0.67, 0.28, 0.35, pal.top, pal.light, pal.dark);

  const e = 0.03;
  isoBox(parent, u0 - e, u1 + e, v0 - e, v1 + e, zWall, zWall + 0.07, pal.top, pal.mid, pal.dark);
  const t00 = iso3(u0 + 0.08, v0 + 0.08, zWall + 0.26), t10 = iso3(u1 - 0.08, v0 + 0.08, zWall + 0.26);
  const t11 = iso3(u1 - 0.08, v1 - 0.08, zWall + 0.26), t01 = iso3(u0 + 0.08, v1 - 0.08, zWall + 0.26);
  isoQuad(parent, iso3(u0, v1, zWall + 0.07), iso3(u1, v1, zWall + 0.07), t11, t01, pal.light);
  isoQuad(parent, iso3(u1, v0, zWall + 0.07), iso3(u1, v1, zWall + 0.07), t11, t10, pal.mid);
  isoQuad(parent, t00, t10, t11, t01, pal.top);

  if (frontAxis === "+v") {
    const um = (u0 + u1) / 2;
    el("polygon", { points: pts([iso3(u0 + du * 0.12, v1, zWall + 0.04), iso3(u0 + du * 0.28, v1, zWall + 0.18), iso3(um, v1, zWall + 0.34), iso3(u1 - du * 0.28, v1, zWall + 0.18), iso3(u1 - du * 0.12, v1, zWall + 0.04)]), fill: M.wallL, stroke: M.trimL, "stroke-width": "1.6" }, parent);
  } else {
    const vm = (v0 + v1) / 2;
    el("polygon", { points: pts([iso3(u1, v0 + dv * 0.12, zWall + 0.04), iso3(u1, v0 + dv * 0.28, zWall + 0.18), iso3(u1, vm, zWall + 0.34), iso3(u1, v1 - dv * 0.28, zWall + 0.18), iso3(u1, v1 - dv * 0.12, zWall + 0.04)]), fill: M.wallR, stroke: M.trimL, "stroke-width": "1.6" }, parent);
  }

  const [fx, fy] = iso3((u0 + u1) / 2, (v0 + v1) / 2, zWall + 0.28);
  el("line", { x1: fx.toFixed(1), y1: fy.toFixed(1), x2: fx.toFixed(1), y2: (fy - 22).toFixed(1), stroke: "#184F45", "stroke-width": "2.2" }, parent);
  el("polygon", { class: "flag-wave", points: `${fx.toFixed(1)},${(fy - 22).toFixed(1)} ${(fx + 16).toFixed(1)},${(fy - 17).toFixed(1)} ${fx.toFixed(1)},${(fy - 12).toFixed(1)}`, fill: pal.light, stroke: "#FFFFFF", "stroke-width": "0.9" }, parent);
}

export const VIETNAM_SKIN = {
  id: "vn",
  name: "Việt Nam",
  drawTier1Unit: drawVnHouse1,
  drawTier2Unit: drawVnShophouse2,
  drawTier3BackTower: drawVnHoiAnTower3,
  drawTier4Hotel: drawVnIndochineHotel
};
