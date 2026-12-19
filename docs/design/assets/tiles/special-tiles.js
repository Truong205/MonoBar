/**
 * MonoBar · Special Tiles & Status Overlays Module (Isometric 3D)
 * Chứa riêng biệt 6 nhóm ô đặc biệt để dễ chỉnh sửa, kiểm thử và tái sử dụng:
 *  1. Xuất phát (Start Gate + 3D Arrow)
 *  2. Đảo hoang (Cove + Ripple + Castaway Hut + Twin Palms)
 *  3. Hội chợ (Vietnamese Market Fair Stalls + Lantern Garland)
 *  4. Bến tàu (Quay + Ticket Booth + 3D Wooden Pier + Puffing Ship)
 *  5. Cơ hội (Lucky Wheel + Stacked Card Deck + "?" Medallion)
 *  6. Thuế (Treasury Counter + Gold Coin Stack + Red "%" Seal)
 * Kèm 2 hiệu ứng trạng thái ô: Lễ hội (Festival Arch) & Khiên bảo vệ (Shield).
 */

export function renderChanceTile(iso, parent, u, v) {
  const { iso: p2, el } = iso;
  const [x, y] = p2(u, v);
  const g = el("g", { transform: `translate(${x.toFixed(1)}, ${y.toFixed(1)})` }, parent);
  el("polygon", { points: "0,18 32,0 0,-18 -32,0", fill: "#FFF3BF", stroke: "#F0B424", "stroke-width": "1.6" }, g);
  el("polygon", { points: "-24,-4 -12,-11 0,-4 -12,3", fill: "#136358" }, g);
  el("polygon", { points: "-24,-8 -12,-15 0,-8 -12,-1", fill: "#1D9482", stroke: "#FFE066", "stroke-width": "1.1" }, g);
  el("polygon", { points: "-24,-12 -12,-19 0,-12 -12,-5", fill: "#23B09B", stroke: "#FFE066", "stroke-width": "1.2" }, g);

  el("ellipse", { cx: "6", cy: "4", rx: "21", ry: "12", fill: "#C98D10" }, g);
  const wheelWrap = el("g", { transform: "translate(6, 0) scale(1, 0.56)" }, g);
  const spinner = el("g", { class: "wheel-spin-slow" }, wheelWrap);
  const colors = ["#F04A42", "#FFD147", "#28B55B", "#228CE0", "#9E78DC", "#30BDA0"];
  for (let i = 0; i < 6; i++) {
    const a1 = (i * 60) * Math.PI / 180, a2 = ((i + 1) * 60) * Math.PI / 180, r = 20;
    el("path", { d: `M0,0 L${(Math.cos(a1) * r).toFixed(1)},${(Math.sin(a1) * r).toFixed(1)} A${r},${r} 0 0,1 ${(Math.cos(a2) * r).toFixed(1)},${(Math.sin(a2) * r).toFixed(1)} Z`, fill: colors[i], stroke: "#FFFFFF", "stroke-width": "1.2" }, spinner);
  }
  el("circle", { cx: "0", cy: "0", r: "8", fill: "#FFFDF5", stroke: "#E6A010", "stroke-width": "2" }, wheelWrap);

  const qBadge = el("g", { class: "shield-bob" }, el("g", { transform: "translate(6, -15)" }, g));
  el("circle", { cx: "0", cy: "0", r: "9.5", fill: "#168072", stroke: "#FFE066", "stroke-width": "2.2" }, qBadge);
  el("text", { x: "0", y: "4", "text-anchor": "middle", "font-size": "13", "font-weight": "900", fill: "#FFF8DC" }, qBadge).textContent = "?";
}

export function renderTaxTile(iso, parent, b) {
  const { iso3, el, isoBox, isoShadow } = iso;
  const vMid = (b.v0 + b.v1) / 2;
  const u0 = b.u0 + 0.14, u1 = b.u0 + 0.62, v0 = vMid - 0.24, v1 = vMid + 0.24;
  isoShadow(parent, u0, u1, v0, v1, 0.08);
  isoBox(parent, u0, u1, v0, v1, 0, 0.14, "#E5DDD0", "#CFC6B8", "#B3A99A");
  isoBox(parent, u0 + 0.06, u1 - 0.08, v0 + 0.06, v1 - 0.06, 0.14, 0.19, "#FFFFFF", "#E6E2DA", "#CFCBC2");

  const [c1x, c1y] = iso3(u1 - 0.06, v0 + 0.08, 0.18);
  for (let i = 0; i < 4; i++) {
    el("ellipse", { cx: c1x.toFixed(1), cy: (c1y - i * 4.2).toFixed(1), rx: "8", ry: "4.5", fill: "#D9940B", stroke: "#FFF0A6", "stroke-width": "0.9" }, parent);
  }
  el("ellipse", { cx: c1x.toFixed(1), cy: (c1y - 13).toFixed(1), rx: "8", ry: "4.5", fill: "#FFD447" }, parent);

  const [bx, by] = iso3((u0 + u1) / 2, vMid, 0.44);
  const badge = el("g", { class: "shield-bob" }, el("g", { transform: `translate(${bx.toFixed(1)}, ${by.toFixed(1)})` }, parent));
  el("circle", { cx: "0", cy: "0", r: "13", fill: "#DF3542", stroke: "#FFFFFF", "stroke-width": "2.4" }, badge);
  el("text", { x: "0", y: "5", "text-anchor": "middle", "font-size": "15", "font-weight": "900", fill: "#FFFFFF" }, badge).textContent = "%";
}

export function renderStartCorner(iso, parent, uOrigin = 9 - 1.44, vOrigin = 9 - 1.44, showLabel = true) {
  const { iso: p2, el, cfg } = iso;
  const C = cfg.CORNER_SIZE;
  const [sx, sy] = p2(uOrigin + C * 0.5, vOrigin + C * 0.5);
  const gS = el("g", { transform: `translate(${sx.toFixed(1)}, ${(sy - 8).toFixed(1)})` }, parent);
  el("ellipse", { cx: "0", cy: "2", rx: "40", ry: "21", fill: "#FFF4D1", stroke: "#E6B538", "stroke-width": "2" }, gS);
  el("polygon", { points: "-26,4 -5,-7 -5,-1 20,-1 20,8 -5,8 -5,14", fill: "#0F6156" }, gS);
  el("polygon", { points: "-26,1 -5,-10 -5,-4 20,-4 20,5 -5,5 -5,11", fill: "#1CA38E", stroke: "#FFFFFF", "stroke-width": "1.2" }, gS);
  el("rect", { x: "-25", y: "-38", width: "6", height: "38", rx: "2", fill: "#B82924" }, gS);
  el("rect", { x: "19", y: "-26", width: "6", height: "38", rx: "2", fill: "#991E1A" }, gS);
  el("polygon", { points: "-30,-38 30,-24 30,-10 -30,-24", fill: "#DF3538", stroke: "#FFD447", "stroke-width": "2" }, gS);
  el("polygon", { points: "-35,-42 35,-27 28,-22 -28,-36", fill: "#F5B82E", stroke: "#B57806", "stroke-width": "1.2" }, gS);
  el("text", { x: "0", y: "-20.5", "text-anchor": "middle", "font-size": "8.4", "font-weight": "900", fill: "#FFFDF5", transform: "rotate(13, 0, -20.5)" }, gS).textContent = "START +300K";
  el("line", { x1: "-22", y1: "-40", x2: "-22", y2: "-55", stroke: "#5C3D24", "stroke-width": "2" }, gS);
  el("polygon", { class: "flag-wave", points: "-22,-55 -6,-50 -22,-45", fill: "#28B55B" }, gS);
  el("line", { x1: "22", y1: "-28", x2: "22", y2: "-43", stroke: "#5C3D24", "stroke-width": "2" }, gS);
  el("polygon", { class: "flag-wave", points: "22,-43 38,-38 22,-33", fill: "#FFD447" }, gS);
  if (showLabel) drawCornerLabel(el, parent, sx, sy + 28, "XUẤT PHÁT");
}

export function renderIslandCorner(iso, parent, uOrigin = 0, vOrigin = 9 - 1.44, showLabel = true) {
  const { iso: p2, el, cfg } = iso;
  const C = cfg.CORNER_SIZE;
  const [ix, iy] = p2(uOrigin + C * 0.48, vOrigin + C * 0.50);
  const gI = el("g", { transform: `translate(${ix.toFixed(1)}, ${(iy - 8).toFixed(1)})` }, parent);
  el("ellipse", { cx: "0", cy: "2", rx: "46", ry: "23", fill: "#3EAAC0" }, gI);
  el("ellipse", { class: "wave-ripple", cx: "0", cy: "2", rx: "36", ry: "18", fill: "none", stroke: "#B5F2FA", "stroke-width": "2.4" }, gI);
  el("ellipse", { cx: "-2", cy: "1", rx: "31", ry: "16", fill: "#F5D98E", stroke: "#FFF4C7", "stroke-width": "2" }, gI);
  el("path", { d: "M-24,1 Q-4,-14 22,1 Q0,12 -24,1 Z", fill: "#EBC86E" }, gI);
  el("ellipse", { cx: "20", cy: "5", rx: "7", ry: "4.5", fill: "#8C98A0" }, gI);
  el("ellipse", { cx: "14", cy: "7", rx: "4.5", ry: "3", fill: "#A7B3BA" }, gI);
  el("polygon", { points: "2,2 14,-4 14,-16 2,-10", fill: "#B87A3D" }, gI);
  el("polygon", { points: "-10,-4 2,2 2,-10 -10,-16", fill: "#D49655" }, gI);
  el("polygon", { points: "2,-26 19,-14 2,-8 -15,-14", fill: "#DF9C38", stroke: "#A86C18", "stroke-width": "1.2" }, gI);
  el("path", { d: "M-16,2 Q-28,-22 -18,-44", fill: "none", stroke: "#8C5427", "stroke-width": "4.5", "stroke-linecap": "round" }, gI);
  el("polygon", { points: "-18,-44 -42,-46 -26,-34", fill: "#23A455" }, gI);
  el("polygon", { points: "-18,-44 4,-50 -8,-35", fill: "#3BC76E" }, gI);
  el("polygon", { points: "-18,-44 -22,-60 -10,-44", fill: "#1B8543" }, gI);
  el("polygon", { points: "-18,-44 -34,-34 -18,-36", fill: "#1A7D3F" }, gI);
  el("circle", { cx: "-18", cy: "-40", r: "2.8", fill: "#6E3D1A" }, gI);
  el("circle", { cx: "-14", cy: "-39", r: "2.6", fill: "#5C3114" }, gI);
  el("path", { d: "M-10,4 Q-6,-14 2,-28", fill: "none", stroke: "#9E6332", "stroke-width": "3.2", "stroke-linecap": "round" }, gI);
  el("polygon", { points: "2,-28 18,-30 8,-22", fill: "#2CB860" }, gI);
  el("polygon", { points: "2,-28 -12,-33 -4,-23", fill: "#23A455" }, gI);
  if (showLabel) drawCornerLabel(el, parent, ix, iy + 27, "ĐẢO HOANG");
}

export function renderFestivalCorner(iso, parent, uOrigin = 0, vOrigin = 0, showLabel = true) {
  const { iso: p2, iso3, el, isoQuad, isoBox, isoShadow, cfg } = iso;
  const C = cfg.CORNER_SIZE;
  const U = (d) => uOrigin + d;
  const V = (d) => vOrigin + d;
  const [fx, fy] = p2(U(C * 0.50), V(C * 0.50));

  isoQuad(parent, p2(U(0.14), V(0.14)), p2(U(C - 0.14), V(0.14)), p2(U(C - 0.14), V(C - 0.14)), p2(U(0.14), V(C - 0.14)), "#FCECC7", "#DFB974", 1.4);

  // Stall 1 (Left-back: Terracotta/Cream Striped Awning)
  const s1u0 = U(0.16), s1u1 = U(0.58), s1v0 = V(0.54), s1v1 = V(1.04);
  isoShadow(parent, s1u0, s1u1, s1v0, s1v1, 0.06);
  isoBox(parent, s1u0 + 0.04, s1u1 - 0.04, s1v0 + 0.04, s1v1 - 0.04, 0, 0.16, "#F5D393", "#B8783A", "#965D28");
  const [g1x, g1y] = iso3(U(0.38), V(0.70), 0.19), [g2x, g2y] = iso3(U(0.38), V(0.86), 0.19);
  el("circle", { cx: g1x.toFixed(1), cy: g1y.toFixed(1), r: "4.2", fill: "#F27D24" }, parent);
  el("circle", { cx: (g1x + 4).toFixed(1), cy: (g1y + 1).toFixed(1), r: "3.6", fill: "#F5C33B" }, parent);
  el("circle", { cx: g2x.toFixed(1), cy: g2y.toFixed(1), r: "4.2", fill: "#2EB85C" }, parent);
  el("circle", { cx: (g2x + 3).toFixed(1), cy: (g2y + 2).toFixed(1), r: "3.5", fill: "#E8453C" }, parent);
  [[s1u0 + 0.04, s1v0 + 0.04], [s1u1 - 0.04, s1v0 + 0.04], [s1u0 + 0.04, s1v1 - 0.04], [s1u1 - 0.04, s1v1 - 0.04]].forEach(([pu, pv]) => {
    const [x0, y0] = iso3(pu, pv, 0.14), [x1, y1] = iso3(pu, pv, 0.44);
    el("line", { x1: x0.toFixed(1), y1: y0.toFixed(1), x2: x1.toFixed(1), y2: y1.toFixed(1), stroke: "#7A481E", "stroke-width": "2.2" }, parent);
  });
  for (let i = 0; i < 4; i++) {
    const va = s1v0 + (s1v1 - s1v0) * (i / 4), vb = s1v0 + (s1v1 - s1v0) * ((i + 1) / 4);
    isoQuad(parent, iso3(s1u0 - 0.03, va, 0.50), iso3(s1u1 + 0.05, va, 0.41), iso3(s1u1 + 0.05, vb, 0.41), iso3(s1u0 - 0.03, vb, 0.50), i % 2 === 0 ? "#E04A34" : "#FFF6DF");
  }

  // Stall 2 (Right-back: Jade-Teal/Cream Striped Awning)
  const s2u0 = U(0.56), s2u1 = U(1.06), s2v0 = V(0.16), s2v1 = V(0.58);
  isoShadow(parent, s2u0, s2u1, s2v0, s2v1, 0.06);
  isoBox(parent, s2u0 + 0.04, s2u1 - 0.04, s2v0 + 0.04, s2v1 - 0.04, 0, 0.16, "#F5D393", "#B8783A", "#965D28");
  const [g3x, g3y] = iso3(U(0.74), V(0.38), 0.19), [g4x, g4y] = iso3(U(0.90), V(0.38), 0.19);
  el("circle", { cx: g3x.toFixed(1), cy: g3y.toFixed(1), r: "4.2", fill: "#F5B82E" }, parent);
  el("circle", { cx: g4x.toFixed(1), cy: g4y.toFixed(1), r: "4.2", fill: "#E84B8A" }, parent);
  el("circle", { cx: (g4x - 4).toFixed(1), cy: (g4y + 1).toFixed(1), r: "3.5", fill: "#28B55B" }, parent);
  [[s2u0 + 0.04, s2v0 + 0.04], [s2u1 - 0.04, s2v0 + 0.04], [s2u0 + 0.04, s2v1 - 0.04], [s2u1 - 0.04, s2v1 - 0.04]].forEach(([pu, pv]) => {
    const [x0, y0] = iso3(pu, pv, 0.14), [x1, y1] = iso3(pu, pv, 0.44);
    el("line", { x1: x0.toFixed(1), y1: y0.toFixed(1), x2: x1.toFixed(1), y2: y1.toFixed(1), stroke: "#7A481E", "stroke-width": "2.2" }, parent);
  });
  for (let i = 0; i < 4; i++) {
    const ua = s2u0 + (s2u1 - s2u0) * (i / 4), ub = s2u0 + (s2u1 - s2u0) * ((i + 1) / 4);
    isoQuad(parent, iso3(ua, s2v0 - 0.03, 0.50), iso3(ub, s2v0 - 0.03, 0.50), iso3(ub, s2v1 + 0.05, 0.41), iso3(ua, s2v1 + 0.05, 0.41), i % 2 === 0 ? "#1F967E" : "#FFF6DF");
  }

  // Center Bamboo Pole + Lantern Garland
  const [pL1x, pL1y] = iso3(U(0.42), V(0.96), 0.52);
  const [pR1x, pR1y] = iso3(U(0.96), V(0.42), 0.52);
  const [pTopX, pTopY] = iso3(U(0.45), V(0.45), 0.72);
  const [pBaseX, pBaseY] = iso3(U(0.46), V(0.46), 0);
  el("line", { x1: pBaseX.toFixed(1), y1: pBaseY.toFixed(1), x2: pTopX.toFixed(1), y2: pTopY.toFixed(1), stroke: "#7A481E", "stroke-width": "2.6" }, parent);
  el("polygon", { class: "flag-wave", points: `${pTopX.toFixed(1)},${(pTopY - 10).toFixed(1)} ${(pTopX + 18).toFixed(1)},${(pTopY - 5).toFixed(1)} ${pTopX.toFixed(1)},${pTopY.toFixed(1)}`, fill: "#E83830", stroke: "#FFD447", "stroke-width": "1" }, parent);
  el("path", { d: `M${pL1x.toFixed(1)},${pL1y.toFixed(1)} Q${((pL1x + pTopX) / 2).toFixed(1)},${((pL1y + pTopY) / 2 + 10).toFixed(1)} ${pTopX.toFixed(1)},${(pTopY + 6).toFixed(1)} Q${((pR1x + pTopX) / 2).toFixed(1)},${((pR1y + pTopY) / 2 + 10).toFixed(1)} ${pR1x.toFixed(1)},${pR1y.toFixed(1)}`, fill: "none", stroke: "#D97A18", "stroke-width": "1.6" }, parent);
  [
    [pL1x * 0.72 + pTopX * 0.28, pL1y * 0.72 + pTopY * 0.28 + 7, "#F24438"],
    [pL1x * 0.38 + pTopX * 0.62, pL1y * 0.38 + pTopY * 0.62 + 8, "#FFD447"],
    [pR1x * 0.38 + pTopX * 0.62, pR1y * 0.38 + pTopY * 0.62 + 8, "#28B55B"],
    [pR1x * 0.72 + pTopX * 0.28, pR1y * 0.72 + pTopY * 0.28 + 7, "#F24438"]
  ].forEach(([lx, ly, lc]) => {
    el("circle", { cx: lx.toFixed(1), cy: ly.toFixed(1), r: "4.2", fill: lc, stroke: "#FFF5CC", "stroke-width": "0.9" }, parent);
  });

  if (showLabel) drawCornerLabel(el, parent, fx, fy + 28, "HỘI CHỢ");
}

export function renderHarborCorner(iso, parent, uOrigin = 9 - 1.44, vOrigin = 0, showLabel = true) {
  const { iso: p2, iso3, el, isoQuad, isoBox, isoWinU, cfg } = iso;
  const C = cfg.CORNER_SIZE;
  const U = (d) => uOrigin + d;
  const V = (d) => vOrigin + d;
  const [hx, hy] = p2(U(C * 0.52), V(C * 0.48));

  // Harbor Water Basin + Animated Waves
  isoQuad(parent, p2(U(0.46), V(0.04)), p2(U(C - 0.04), V(0.04)), p2(U(C - 0.04), V(C - 0.04)), p2(U(0.46), V(C - 0.04)), "#39A6BF");
  const [rw1x, rw1y] = p2(U(1.06), V(0.34));
  el("path", { class: "wave-ripple", d: `M${(rw1x - 12).toFixed(1)},${rw1y.toFixed(1)} Q${rw1x.toFixed(1)},${(rw1y - 4).toFixed(1)} ${(rw1x + 12).toFixed(1)},${rw1y.toFixed(1)}`, fill: "none", stroke: "#B5F2FA", "stroke-width": "2", "stroke-linecap": "round" }, parent);
  const [rw2x, rw2y] = p2(U(1.14), V(1.02));
  el("path", { class: "wave-ripple", d: `M${(rw2x - 10).toFixed(1)},${rw2y.toFixed(1)} Q${rw2x.toFixed(1)},${(rw2y - 3.5).toFixed(1)} ${(rw2x + 10).toFixed(1)},${rw2y.toFixed(1)}`, fill: "none", stroke: "#B5F2FA", "stroke-width": "1.8", "stroke-linecap": "round" }, parent);

  // Stone Seawall Quay + Blue-Roofed Harbor Ticket Booth
  isoBox(parent, U(0.02), U(0.48), V(0.04), V(C - 0.04), 0, 0.08, "#E8E2D6", "#CFC8BA", "#B5AEA0");
  isoBox(parent, U(0.08), U(0.42), V(0.14), V(0.56), 0.08, 0.30, null, "#FFFDF7", "#E2DDD4");
  isoWinU(parent, U(0.42), V(0.22), V(0.48), 0.14, 0.26, "#2D5978");
  isoBox(parent, U(0.05), U(0.46), V(0.11), V(0.59), 0.30, 0.37, "#4DB3F7", "#1D82D4", "#125B96");

  // 3D Wooden Harbor Pier + Timber Pilings + Bollards + Lifebuoy
  const pU0 = U(0.46), pU1 = U(0.86), pV0 = V(0.26), pV1 = V(0.62);
  [[pU1 - 0.06, pV0 + 0.04], [pU1 - 0.06, pV1 - 0.04], [pU0 + 0.22, pV1 - 0.04]].forEach(([pu, pv]) => {
    const [bx, by] = iso3(pu, pv, -0.02), [tx, ty] = iso3(pu, pv, 0.12);
    el("line", { x1: bx.toFixed(1), y1: by.toFixed(1), x2: tx.toFixed(1), y2: ty.toFixed(1), stroke: "#6E431E", "stroke-width": "3.4", "stroke-linecap": "round" }, parent);
  });
  isoBox(parent, pU0, pU1, pV0, pV1, 0.05, 0.10, "#D49B54", "#A67032", "#875722");
  for (let k = 1; k <= 4; k++) {
    const pu = pU0 + (pU1 - pU0) * (k / 5);
    const [x1, y1] = iso3(pu, pV0, 0.10), [x2, y2] = iso3(pu, pV1, 0.10);
    el("line", { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), stroke: "#9E692C", "stroke-width": "1" }, parent);
  }
  [[pU1 - 0.08, pV0 + 0.06], [pU1 - 0.08, pV1 - 0.06]].forEach(([bu, bv]) => {
    const [bx, by] = iso3(bu, bv, 0.12);
    el("circle", { cx: bx.toFixed(1), cy: by.toFixed(1), r: "3.2", fill: "#26333D", stroke: "#FFD447", "stroke-width": "1.1" }, parent);
  });
  const [lbx, lby] = iso3(pU0 + 0.25, pV1 + 0.01, 0.10);
  el("circle", { cx: lbx.toFixed(1), cy: lby.toFixed(1), r: "4.5", fill: "#FFFFFF", stroke: "#E8352E", "stroke-width": "2.2" }, parent);

  // Sleek Pointed Passenger Ship rocking & puffing smoke!
  const [shX, shY] = p2(U(0.90), V(0.94));
  const ship = el("g", { class: "boat-bob" }, el("g", { transform: `translate(${shX.toFixed(1)}, ${(shY - 2).toFixed(1)})` }, parent));
  el("polygon", { points: "-28,4 -6,17 24,8 34,-6 6,-13", fill: "#1B6E82", opacity: "0.45" }, ship);
  el("polygon", { points: "-24,0 -6,12 22,2 32,-9 16,-14 -16,-8", fill: "#FFFFFF" }, ship);
  el("polygon", { points: "-24,0 -6,12 -6,17 -24,5", fill: "#1B69B0" }, ship);
  el("polygon", { points: "-6,12 22,2 32,-9 32,-4 22,7 -6,17", fill: "#14518A" }, ship);
  el("polygon", { points: "-6,15 22,5 30,-5 30,-2 22,8 -6,18", fill: "#DF3538" }, ship);
  el("circle", { cx: "3", cy: "11", r: "1.9", fill: "#B5E8FF" }, ship);
  el("circle", { cx: "10", cy: "8.5", r: "1.9", fill: "#B5E8FF" }, ship);
  el("circle", { cx: "17", cy: "6", r: "1.9", fill: "#B5E8FF" }, ship);
  el("polygon", { points: "-15,-4 -2,4 16,-3 3,-11", fill: "#FAFDFE" }, ship);
  el("polygon", { points: "-15,-4 -2,4 -2,10 -15,2", fill: "#DCE8F0" }, ship);
  el("polygon", { points: "-2,4 16,-3 16,3 -2,10", fill: "#C4D6E2" }, ship);
  el("polygon", { points: "0,2 14,-3 14,1 0,6", fill: "#1F4463" }, ship);
  el("polygon", { points: "-13,-2 -4,3 -4,6 -13,1", fill: "#28557A" }, ship);
  el("polygon", { points: "-9,-14 -3,-16 1,-13 -5,-11", fill: "#26333D" }, ship);
  el("polygon", { points: "-9,-14 -5,-11 -5,-3 -9,-6", fill: "#E03A34" }, ship);
  el("polygon", { points: "-5,-11 1,-13 1,-5 -5,-3", fill: "#B82621" }, ship);
  el("polygon", { points: "-9,-10 -5,-7 1,-9 1,-6 -5,-4 -9,-7", fill: "#FFFFFF" }, ship);
  el("circle", { class: "smoke-puff", cx: "-4", cy: "-19", r: "4.2", fill: "#FFFFFF" }, ship);
  el("circle", { class: "smoke-puff", style: "animation-delay:-1.4s;", cx: "-2", cy: "-21", r: "3.2", fill: "#FFFFFF" }, ship);
  el("line", { x1: "23", y1: "-4", x2: "23", y2: "-19", stroke: "#4B3522", "stroke-width": "1.6" }, ship);
  el("polygon", { class: "flag-wave", points: "23,-19 34,-16 23,-13", fill: "#E8352E" }, ship);

  if (showLabel) drawCornerLabel(el, parent, hx, hy + 29, "BẾN TÀU");
}

export function renderAllCorners(iso, parent) {
  const C = iso.cfg.CORNER_SIZE;
  renderStartCorner(iso, parent, 9 - C, 9 - C, true);
  renderIslandCorner(iso, parent, 0, 9 - C, true);
  renderFestivalCorner(iso, parent, 0, 0, true);
  renderHarborCorner(iso, parent, 9 - C, 0, true);
}

export function renderFestivalArch(iso, parent, u, v) {
  const { iso3, el } = iso;
  const [x, y] = iso3(u, v, 0.96);
  const g = el("g", { transform: `translate(${x.toFixed(1)}, ${y.toFixed(1)})` }, parent);
  el("line", { x1: "-24", y1: "48", x2: "-24", y2: "0", stroke: "#E68A1E", "stroke-width": "2.4" }, g);
  el("line", { x1: "24", y1: "48", x2: "24", y2: "0", stroke: "#E68A1E", "stroke-width": "2.4" }, g);
  el("path", { d: "M-24,4 Q0,16 24,4", fill: "none", stroke: "#D96A14", "stroke-width": "1.8" }, g);
  const cols = ["#E84A3C", "#F5C33B", "#26A856", "#2282D4", "#F07F19"];
  for (let i = 0; i < 5; i++) {
    const bx = -16 + i * 8, by = 6 + (i === 2 ? 6 : (i === 1 || i === 3 ? 4 : 1));
    el("polygon", { points: `${bx - 3},${by} ${bx + 3},${by} ${bx},${by + 9}`, fill: cols[i] }, g);
  }
}

export function renderShieldOverlay(iso, parent, u, v) {
  const { iso3, el } = iso;
  const [x, y] = iso3(u, v, 0.62);
  const inner = el("g", { class: "shield-bob" }, el("g", { transform: `translate(${(x + 18).toFixed(1)}, ${y.toFixed(1)})` }, parent));
  el("path", { d: "M0,-14 L12,-9 L10,5 Q6,13 0,16 Q-6,13 -10,5 L-12,-9 Z", fill: "#F5B82E", stroke: "#B54016", "stroke-width": "2.2" }, inner);
  el("path", { d: "M0,-10 L8,-6.5 L6.5,4 Q3.5,9.5 0,11.5 L0,-10 Z", fill: "#FFE27A" }, inner);
}

function drawCornerLabel(el, parent, tx, ty, label) {
  el("text", {
    x: tx.toFixed(1), y: ty.toFixed(1), "text-anchor": "middle",
    "font-size": "12", "font-weight": "900", fill: "#1B2E3A",
    stroke: "#FFFFFF", "stroke-width": "3.8", "stroke-linejoin": "round", "paint-order": "stroke"
  }, parent).textContent = label;
}
