/**
 * MonoBar · Design Tokens & Color Palettes
 * Quy chuẩn màu cho 4 người chơi, nhóm đất và vật liệu kiến trúc (2 bộ nhà).
 */

export const PLAYER_PALETTES = {
  0: {
    id: 0,
    key: "yellow",
    label: "Vàng",
    charKey: "tycoon",
    charName: "CÔ BA PHỐ CỔ",
    hex: "#E6A010",
    top: "#FFD447",
    light: "#F2B21B",
    mid: "#D9950B",
    dark: "#A66C04"
  },
  1: {
    id: 1,
    key: "green",
    label: "Xanh lá",
    charKey: "frog",
    charName: "ẾCH NÓN LÁ",
    hex: "#24A34E",
    top: "#52D46E",
    light: "#2FB353",
    mid: "#218F40",
    dark: "#166B2E"
  },
  2: {
    id: 2,
    key: "blue",
    label: "Xanh nước",
    charKey: "captain",
    charName: "THUYỀN TRƯỞNG",
    hex: "#1984D6",
    top: "#52B8FA",
    light: "#2591E3",
    mid: "#1770BA",
    dark: "#0F518A"
  },
  3: {
    id: 3,
    key: "red",
    label: "Đỏ",
    charKey: "dragon",
    charName: "TIỂU LONG",
    hex: "#DF3542",
    top: "#FF4F66",
    light: "#EB2648",
    mid: "#C41637",
    dark: "#910E27"
  }
};

export const TILE_GROUP_FILLS = {
  pink:   "#E8DDD2",
  amber:  "#F2DFBF",
  violet: "#DCD6EB",
  mint:   "#CFE6C9",
  rose:   "#EDD6DE",
  coral:  "#F2DACB",
  gold:   "#ECE3C8",
  sky:    "#D5E1EC",
  resort: "#F7E5C4",
  chance: "#FFF5D6",
  tax:    "#DFD8CE",
  corner: "#EBE6DC"
};

export const CORNER_FILLS = {
  start:    "#FBE9BA",
  island:   "#72C7DC",
  festival: "#9BD67A",
  harbor:   "#AEE0EC"
};

export const ARCH_MATERIALS = {
  modern: {
    wallL: "#FAF7F2",
    wallR: "#E2DCD5",
    winL:  "#5C474B",
    winR:  "#7B666B"
  },
  vn: {
    wallL: "#FCE28A",
    wallR: "#E2BE57",
    trimL: "#FFF1B8",
    trimR: "#D4AE44",
    shutL: "#1F826E",
    shutR: "#156354",
    glass: "#13473D"
  }
};
