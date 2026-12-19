/**
 * MonoBar · Building Skin: Hiện đại (Modern / Business Tour Classic Option)
 * Bộ kiến trúc đã lưu làm tùy chọn thứ 2 cho người chơi chọn trong game:
 *  - Tier 1: Nhà mái dốc tường trắng + mái màu chủ sở hữu
 *  - Tier 2: Cụm Nhà mái dốc + Nhà phố mái bằng có mái hiên & cục nóng điều hòa
 *  - Tier 3: Cụm 3 công trình xếp tầng với Cao ốc 3 tầng cửa kính dọc + chảo vệ tinh trắng
 *  - Tier 4: Khách sạn lâu đài phố cửa vòm + 2 bồn cỏ trước sân + mái giật cấp 4 chóp
 */

import { ARCH_MATERIALS } from "../data/palette.js";

const M = ARCH_MATERIALS.modern;

export function drawModernCottage(iso, parent, u0, u1, v0, v1, pal, side) {
  const { iso3, pts, el, isoQuad, isoBox, isoShadow, isoWinV, isoWinU, isoArchV, isoArchU } = iso;
  const ridgeAlong = (side === "bl" || side === "tr") ? "v" : "u";
  const zBase = 0.045, zWall = 0.25, zPeak = 0.44, e = 0.025;
  isoShadow(parent, u0, u1, v0, v1, 0.06);
  isoBox(parent, u0 - 0.02, u1 + 0.02, v0 - 0.02, v1 + 0.02, 0, zBase, pal.light, pal.mid, pal.dark);
  isoBox(parent, u0, u1, v0, v1, zBase, zWall, null, M.wallL, M.wallR);

  if (ridgeAlong === "v") {
    const um = (u0 + u1) / 2;
    el("polygon", { points: pts([iso3(u0, v1, zWall), iso3(u1, v1, zWall), iso3(um, v1, zPeak)]), fill: M.wallL }, parent);
    isoArchV(parent, u0 + (u1 - u0) * 0.33, u0 + (u1 - u0) * 0.67, v1, zBase, zWall * 0.85, "#4E383C");
    isoWinU(parent, u1, v0 + (v1 - v0) * 0.24, v0 + (v1 - v0) * 0.48, zBase + 0.06, zWall - 0.04, M.winR);
    isoWinU(parent, u1, v0 + (v1 - v0) * 0.58, v0 + (v1 - v0) * 0.82, zBase + 0.06, zWall - 0.04, M.winR);
    isoQuad(parent, iso3(u0 - e, v0 - e, zWall - 0.01), iso3(um, v0 - e, zPeak + 0.01), iso3(um, v1 + e, zPeak + 0.01), iso3(u0 - e, v1 + e, zWall - 0.01), pal.mid);
    isoQuad(parent, iso3(um, v0 - e, zPeak + 0.01), iso3(u1 + e, v0 - e, zWall - 0.01), iso3(u1 + e, v1 + e, zWall - 0.01), iso3(um, v1 + e, zPeak + 0.01), pal.light);
    el("polyline", { points: pts([iso3(u0 - e, v1 + e, zWall - 0.01), iso3(um, v1 + e, zPeak + 0.01), iso3(u1 + e, v1 + e, zWall - 0.01)]), fill: "none", stroke: pal.dark, "stroke-width": "2.2", "stroke-linejoin": "round" }, parent);
  } else {
    const vm = (v0 + v1) / 2;
    el("polygon", { points: pts([iso3(u1, v0, zWall), iso3(u1, v1, zWall), iso3(u1, vm, zPeak)]), fill: M.wallR }, parent);
    isoArchU(parent, u1, v0 + (v1 - v0) * 0.33, v0 + (v1 - v0) * 0.67, zBase, zWall * 0.85, "#4E383C");
    isoWinV(parent, u0 + (u1 - u0) * 0.22, u0 + (u1 - u0) * 0.46, v1, zBase + 0.06, zWall - 0.04, M.winL);
    isoWinV(parent, u0 + (u1 - u0) * 0.56, u0 + (u1 - u0) * 0.80, v1, zBase + 0.06, zWall - 0.04, M.winL);
    isoQuad(parent, iso3(u0 - e, v0 - e, zWall - 0.01), iso3(u1 + e, v0 - e, zWall - 0.01), iso3(u1 + e, vm, zPeak + 0.01), iso3(u0 - e, vm, zPeak + 0.01), pal.dark);
    isoQuad(parent, iso3(u0 - e, vm, zPeak + 0.01), iso3(u1 + e, vm, zPeak + 0.01), iso3(u1 + e, v1 + e, zWall - 0.01), iso3(u0 - e, v1 + e, zWall - 0.01), pal.light);
    el("polyline", { points: pts([iso3(u1 + e, v0 - e, zWall - 0.01), iso3(u1 + e, vm, zPeak + 0.01), iso3(u1 + e, v1 + e, zWall - 0.01)]), fill: "none", stroke: pal.dark, "stroke-width": "2.2", "stroke-linejoin": "round" }, parent);
  }
}

export function drawModernShop(iso, parent, u0, u1, v0, v1, pal, side) {
  const { isoBox, isoShadow, isoWinV, isoWinU } = iso;
  const zBase = 0.045, zWall = 0.25, zRoof = 0.34;
  isoShadow(parent, u0, u1, v0, v1, 0.06);
  isoBox(parent, u0 - 0.02, u1 + 0.02, v0 - 0.02, v1 + 0.02, 0, zBase, pal.light, pal.mid, pal.dark);
  isoBox(parent, u0, u1, v0, v1, zBase, zWall, null, M.wallL, M.wallR);
  if (side === "br" || side === "tl") {
    isoWinU(parent, u1, v0 + (v1 - v0) * 0.45, v0 + (v1 - v0) * 0.78, zBase, zWall * 0.72, "#46353A");
    isoWinU(parent, u1, v0 + (v1 - v0) * 0.12, v0 + (v1 - v0) * 0.35, zBase + 0.06, zWall * 0.72, M.winR);
    isoBox(parent, u1, u1 + 0.06, v0 + (v1 - v0) * 0.42, v0 + (v1 - v0) * 0.82, zWall * 0.68, zWall * 0.77, pal.top, pal.mid, pal.dark);
    isoWinV(parent, u0 + (u1 - u0) * 0.18, u0 + (u1 - u0) * 0.45, v1, zBase + 0.07, zWall - 0.05, M.winL);
    isoWinV(parent, u0 + (u1 - u0) * 0.56, u0 + (u1 - u0) * 0.83, v1, zBase + 0.07, zWall - 0.05, M.winL);
  } else {
    isoWinV(parent, u0 + (u1 - u0) * 0.22, u0 + (u1 - u0) * 0.55, v1, zBase, zWall * 0.72, "#46353A");
    isoWinV(parent, u0 + (u1 - u0) * 0.65, u0 + (u1 - u0) * 0.88, v1, zBase + 0.06, zWall * 0.72, M.winL);
    isoBox(parent, u0 + (u1 - u0) * 0.18, u0 + (u1 - u0) * 0.58, v1, v1 + 0.06, zWall * 0.68, zWall * 0.77, pal.top, pal.mid, pal.dark);
    isoWinU(parent, u1, v0 + (v1 - v0) * 0.18, v0 + (v1 - v0) * 0.45, zBase + 0.07, zWall - 0.05, M.winR);
    isoWinU(parent, u1, v0 + (v1 - v0) * 0.56, v0 + (v1 - v0) * 0.83, zBase + 0.07, zWall - 0.05, M.winR);
  }
  isoBox(parent, u0 - 0.015, u1 + 0.015, v0 - 0.015, v1 + 0.015, zWall, zRoof, pal.top, pal.light, pal.dark);
  const um = (u0 + u1) / 2, vm = (v0 + v1) / 2;
  isoBox(parent, um - 0.04, um + 0.04, vm - 0.04, vm + 0.04, zRoof, zRoof + 0.05, "#FFFFFF", "#ECE8E1", "#CFC9C0");
}

export function drawModernApartment(iso, parent, u0, u1, v0, v1, pal, side) {
  const { iso3, el, isoQuad, isoBox, isoShadow, isoWinV, isoWinU } = iso;
  const zBase = 0.045, zWall = 0.82, zParapet = 0.90;
  const du = u1 - u0, dv = v1 - v0;
  isoShadow(parent, u0, u1, v0, v1, 0.09);
  isoBox(parent, u0 - 0.02, u1 + 0.02, v0 - 0.02, v1 + 0.02, 0, zBase, pal.light, pal.mid, pal.dark);
  isoBox(parent, u0, u1, v0, v1, zBase, zWall, null, M.wallL, M.wallR);
  for (let r = 0; r < 3; r++) {
    const zb = zBase + 0.09 + r * 0.23, zt = zb + 0.14;
    if (side === "bl" || side === "tr") {
      isoWinV(parent, u0 + du * 0.14, u0 + du * 0.44, v1, zb, zt, M.winL);
      isoWinV(parent, u0 + du * 0.56, u0 + du * 0.86, v1, zb, zt, M.winL);
    } else {
      isoWinU(parent, u1, v0 + dv * 0.14, v0 + dv * 0.44, zb, zt, M.winR);
      isoWinU(parent, u1, v0 + dv * 0.56, v0 + dv * 0.86, zb, zt, M.winR);
    }
  }
  if (side === "bl" || side === "tr") {
    isoWinU(parent, u1, v0 + dv * 0.16, v0 + dv * 0.44, zBase + 0.10, zWall - 0.07, "#85747B");
    isoWinU(parent, u1, v0 + dv * 0.56, v0 + dv * 0.84, zBase + 0.10, zWall - 0.07, "#85747B");
  } else {
    isoWinV(parent, u0 + du * 0.16, u0 + du * 0.44, v1, zBase + 0.10, zWall - 0.07, "#705D64");
    isoWinV(parent, u0 + du * 0.56, u0 + du * 0.84, v1, zBase + 0.10, zWall - 0.07, "#705D64");
  }
  isoBox(parent, u0 - 0.01, u1 + 0.01, v0 - 0.01, v1 + 0.01, zWall, zParapet, pal.top, pal.light, pal.dark);
  isoQuad(parent, iso3(u0 + 0.04, v0 + 0.04, zParapet), iso3(u1 - 0.04, v0 + 0.04, zParapet), iso3(u1 - 0.04, v1 - 0.04, zParapet), iso3(u0 + 0.04, v1 - 0.04, zParapet), pal.mid);
  const [dx, dy] = iso3((u0 + u1) / 2, (v0 + v1) / 2, zParapet + 0.04);
  el("ellipse", { cx: dx.toFixed(1), cy: dy.toFixed(1), rx: "4.2", ry: "2.8", fill: "#FFFFFF", stroke: "#B5BDC4", "stroke-width": "0.9" }, parent);
  el("circle", { cx: (dx + 0.8).toFixed(1), cy: (dy - 0.6).toFixed(1), r: "1", fill: "#606B73" }, parent);
}

export function drawModernHotel(iso, parent, b, pal) {
  const { iso3, pts, el, isoQuad, isoBox, isoShadow, isoArchV, isoArchU } = iso;
  const side = b.side;
  let u0, u1, v0, v1, frontAxis;
  if (side === "bl")      { u0 = b.u0 + 0.12; u1 = b.u1 - 0.12; v0 = b.v0 + 0.09; v1 = b.v0 + 0.62; frontAxis = "+v"; }
  else if (side === "tr") { u0 = b.u0 + 0.12; u1 = b.u1 - 0.12; v0 = 0.09;        v1 = 0.62;        frontAxis = "+v"; }
  else if (side === "br") { u0 = b.u0 + 0.09; u1 = b.u0 + 0.62; v0 = b.v0 + 0.12; v1 = b.v1 - 0.12; frontAxis = "+u"; }
  else                    { u0 = 0.09;        u1 = 0.62;        v0 = b.v0 + 0.12; v1 = b.v1 - 0.12; frontAxis = "+u"; }

  const du = u1 - u0, dv = v1 - v0, zBase = 0.06, zWall = 0.86, zCornice = 0.94;
  isoShadow(parent, u0, u1, v0, v1, 0.10);
  if (frontAxis === "+v") {
    isoBox(parent, u0, u0 + du * 0.34, v1 + 0.06, v1 + 0.22, 0, 0.035, "#78C947", "#E6E2D8", "#CFCBC0");
    isoBox(parent, u1 - du * 0.34, u1, v1 + 0.06, v1 + 0.22, 0, 0.035, "#78C947", "#E6E2D8", "#CFCBC0");
  } else {
    isoBox(parent, u1 + 0.06, u1 + 0.22, v0, v0 + dv * 0.34, 0, 0.035, "#78C947", "#E6E2D8", "#CFCBC0");
    isoBox(parent, u1 + 0.06, u1 + 0.22, v1 - dv * 0.34, v1, 0, 0.035, "#78C947", "#E6E2D8", "#CFCBC0");
  }
  isoBox(parent, u0 - 0.02, u1 + 0.02, v0 - 0.02, v1 + 0.02, 0, zBase, pal.light, pal.mid, pal.dark);
  isoBox(parent, u0, u1, v0, v1, zBase, zWall, null, M.wallL, M.wallR);
  for (let r = 0; r < 2; r++) {
    const zb = zBase + 0.12 + r * 0.36, zt = zb + 0.24;
    isoArchV(parent, u0 + du * 0.14, u0 + du * 0.36, v1, zb, zt, M.winL);
    isoArchV(parent, u0 + du * 0.64, u0 + du * 0.86, v1, zb, zt, M.winL);
    isoArchU(parent, u1, v0 + dv * 0.14, v0 + dv * 0.36, zb, zt, M.winR);
    isoArchU(parent, u1, v0 + dv * 0.64, v0 + dv * 0.86, zb, zt, M.winR);
  }
  if (frontAxis === "+v") {
    const pu0 = u0 + du * 0.36, pu1 = u0 + du * 0.64, pm = (pu0 + pu1) / 2;
    isoBox(parent, pu0, pu1, v1, v1 + 0.11, zBase, zBase + 0.42, null, M.wallL, M.wallR);
    isoArchV(parent, pu0 + 0.04, pu1 - 0.04, v1 + 0.11, zBase, zBase + 0.34, "#4A3236");
    isoQuad(parent, iso3(pu0 - 0.02, v1, zBase + 0.42), iso3(pm, v1, zBase + 0.56), iso3(pm, v1 + 0.13, zBase + 0.56), iso3(pu0 - 0.02, v1 + 0.13, zBase + 0.42), pal.mid);
    isoQuad(parent, iso3(pm, v1, zBase + 0.56), iso3(pu1 + 0.02, v1, zBase + 0.42), iso3(pu1 + 0.02, v1 + 0.13, zBase + 0.42), iso3(pm, v1 + 0.13, zBase + 0.56), pal.top);
  } else {
    const pv0 = v0 + dv * 0.36, pv1 = v0 + dv * 0.64, pm = (pv0 + pv1) / 2;
    isoBox(parent, u1, u1 + 0.11, pv0, pv1, zBase, zBase + 0.42, null, M.wallL, M.wallR);
    isoArchU(parent, u1 + 0.11, pv0 + 0.04, pv1 - 0.04, zBase, zBase + 0.34, "#4A3236");
    isoQuad(parent, iso3(u1, pv0 - 0.02, zBase + 0.42), iso3(u1 + 0.13, pv0 - 0.02, zBase + 0.42), iso3(u1 + 0.13, pm, zBase + 0.56), iso3(u1, pm, zBase + 0.56), pal.dark);
    isoQuad(parent, iso3(u1, pm, zBase + 0.56), iso3(u1 + 0.13, pm, zBase + 0.56), iso3(u1 + 0.13, pv1 + 0.02, zBase + 0.42), iso3(u1, pv1 + 0.02, zBase + 0.42), pal.top);
  }
  isoBox(parent, u0 - 0.03, u1 + 0.03, v0 - 0.03, v1 + 0.03, zWall, zCornice, pal.top, pal.light, pal.dark);
  const drawSpire = ([su, sv]) => {
    const spL = iso3(su - 0.03, sv + 0.03, zCornice), spR = iso3(su + 0.03, sv - 0.03, zCornice), spF = iso3(su + 0.03, sv + 0.03, zCornice), spTop = iso3(su, sv, zCornice + 0.28);
    el("polygon", { points: pts([spL, spF, spTop]), fill: pal.light }, parent);
    el("polygon", { points: pts([spF, spR, spTop]), fill: pal.dark }, parent);
  };
  drawSpire([u0 + 0.04, v0 + 0.04]);
  drawSpire([u1 - 0.04, v0 + 0.04]);
  drawSpire([u0 + 0.04, v1 - 0.04]);
  isoBox(parent, u0 + du * 0.16, u1 - du * 0.16, v0 + dv * 0.16, v1 - dv * 0.16, zCornice, zCornice + 0.12, pal.top, pal.mid, pal.dark);
  isoBox(parent, u0 + du * 0.34, u1 - du * 0.34, v0 + dv * 0.34, v1 - dv * 0.34, zCornice + 0.12, zCornice + 0.34, pal.top, pal.light, pal.dark);
  drawSpire([u1 - 0.04, v1 - 0.04]);
}

export const MODERN_SKIN = {
  id: "modern",
  name: "Hiện đại",
  drawTier1Unit: drawModernCottage,
  drawTier2Unit: drawModernShop,
  drawTier3BackTower: drawModernApartment,
  drawTier4Hotel: drawModernHotel
};
