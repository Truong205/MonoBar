/**
 * MonoBar · Characters Asset Registry
 * Mỗi nhân vật là một file SVG độc lập có sẵn nhóm lớp rigging (part-root, part-head, part-torso,
 * part-arm-l, part-arm-r, part-legs, part-hat/part-glasses) và 4 bộ biểu cảm (normal/bluff/liar/win).
 */

export const CHARACTER_CATALOG = {
  tycoon: {
    id: "tycoon",
    playerIndex: 0,
    name: "Cô Ba Phố Cổ",
    colorName: "Vàng",
    colorHex: "#E6A010",
    group: "Người (Nữ)",
    svgUrl: "./assets/characters/tycoon-yellow.svg",
    avatarViewBox: "85 32 108 108",
    boardScale: 0.24,
    rigParts: ["part-root", "part-head", "part-torso", "part-arm-l", "part-arm-r", "part-legs"]
  },
  frog: {
    id: "frog",
    playerIndex: 1,
    name: "Ếch Nón Lá",
    colorName: "Xanh lá",
    colorHex: "#24A34E",
    group: "Linh vật",
    svgUrl: "./assets/characters/frog-green.svg",
    avatarViewBox: "66 20 144 144",
    boardScale: 0.24,
    rigParts: ["part-root", "part-head", "part-hat", "part-torso", "part-arm-l", "part-arm-r", "part-legs", "part-prop-float"]
  },
  captain: {
    id: "captain",
    playerIndex: 2,
    name: "Thuyền Trưởng Biển Đông",
    colorName: "Xanh nước",
    colorHex: "#1984D6",
    group: "Người (Nam)",
    svgUrl: "./assets/characters/captain-blue.svg",
    avatarViewBox: "84 26 108 108",
    boardScale: 0.25,
    rigParts: ["part-root", "part-head", "part-hat", "part-torso", "part-arm-l", "part-arm-r", "part-legs", "part-prop-float"]
  },
  dragon: {
    id: "dragon",
    playerIndex: 3,
    name: "Tiểu Long Đại Gia",
    colorName: "Đỏ",
    colorHex: "#DF3542",
    group: "Linh vật",
    svgUrl: "./assets/characters/dragon-red.svg",
    avatarViewBox: "84 30 108 108",
    boardScale: 0.25,
    rigParts: ["part-root", "part-head", "part-glasses", "part-torso", "part-arm-l", "part-arm-r", "part-legs", "part-wing-l", "part-wing-r", "part-tail", "part-prop-float"]
  }
};

const svgCache = new Map();

/**
 * Tải nội dung SVG bên trong file nhân vật độc lập (có cache) để tái sử dụng làm quân cờ hoặc avatar.
 */
export async function loadCharacterSvgMarkup(charKey) {
  if (svgCache.has(charKey)) return svgCache.get(charKey);
  const meta = CHARACTER_CATALOG[charKey];
  if (!meta) throw new Error("Unknown character key: " + charKey);
  const res = await fetch(meta.svgUrl);
  const raw = await res.text();
  const inner = raw
    .replace(/^<svg[^>]*>/i, "")
    .replace(/<\/svg>\s*$/i, "")
    .replace(/<style>[\s\S]*?<\/style>/i, "");
  svgCache.set(charKey, { raw, inner, meta });
  return { raw, inner, meta };
}

/**
 * Gắn Avatar cận mặt cắt trực tiếp từ file SVG gốc của nhân vật vào một container DOM.
 */
export async function mountCharacterAvatar(container, charKey) {
  const { inner, meta } = await loadCharacterSvgMarkup(charKey);
  container.innerHTML = `<svg viewBox="${meta.avatarViewBox}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}
