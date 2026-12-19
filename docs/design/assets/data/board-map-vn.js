/**
 * MonoBar · Dữ liệu chuẩn 32 ô bản đồ Việt Nam
 * Tách hoàn toàn khỏi tầng hiển thị để dùng chung cho UI demo, game client và server.
 * Thứ tự di chuyển theo chiều kim đồng hồ từ 00 (Xuất phát) -> 31 (Sài Gòn).
 */

export const BOARD_TILES_VN = [
  { id: 0,  name: "XUẤT PHÁT", type: "corner", corner: "start",    rent: "+300K" },
  { id: 1,  name: "HÀ NỘI",    type: "city",   group: "pink",      rent: "150K", owner: 1, tier: 4 },
  { id: 2,  name: "BẮC NINH",  type: "city",   group: "pink",      rent: "83K",  owner: 3, tier: 3 },
  { id: 3,  name: "HẢI PHÒNG", type: "city",   group: "pink",      rent: "90K",  owner: 3, tier: 3 },
  { id: 4,  name: "CÁT BÀ",    type: "resort", group: "resort",    rent: "75K",  owner: 3 },
  { id: 5,  name: "HẠ LONG",   type: "city",   group: "amber",     rent: "110K", owner: 0, tier: 2 },
  { id: 6,  name: "LÀO CAI",   type: "city",   group: "amber",     rent: "",     owner: null, tier: 0 },
  { id: 7,  name: "SA PA",     type: "city",   group: "amber",     rent: "45K",  owner: 1, tier: 1 },
  { id: 8,  name: "ĐẢO HOANG", type: "corner", corner: "island",   rent: "" },
  { id: 9,  name: "VINH",      type: "city",   group: "violet",    rent: "50K",  owner: 0, tier: 1 },
  { id: 10, name: "ĐỒNG HỚI",  type: "city",   group: "violet",    rent: "170K", owner: 2, tier: 3 },
  { id: 11, name: "HUẾ",       type: "city",   group: "violet",    rent: "",     owner: null, tier: 0 },
  { id: 12, name: "CƠ HỘI",    type: "chance", group: "chance",    rent: "" },
  { id: 13, name: "ĐÀ NẴNG",   type: "city",   group: "mint",      rent: "140K", owner: 1, tier: 2 },
  { id: 14, name: "MỸ KHÊ",    type: "resort", group: "resort",    rent: "90K",  owner: 0 },
  { id: 15, name: "HỘI AN",    type: "city",   group: "mint",      rent: "440K", owner: 1, tier: 3, festival: true },
  { id: 16, name: "HỘI CHỢ",   type: "corner", corner: "festival", rent: "" },
  { id: 17, name: "QUY NHƠN",  type: "city",   group: "rose",      rent: "95K",  owner: 2, tier: 2 },
  { id: 18, name: "KỲ CO",     type: "resort", group: "resort",    rent: "",     owner: null },
  { id: 19, name: "NHA TRANG", type: "city",   group: "rose",      rent: "165K", owner: 3, tier: 3, shield: true },
  { id: 20, name: "CƠ HỘI",    type: "chance", group: "chance",    rent: "" },
  { id: 21, name: "ĐÀ LẠT",    type: "city",   group: "coral",     rent: "120K", owner: 0, tier: 2 },
  { id: 22, name: "BẢO LỘC",   type: "city",   group: "coral",     rent: "180K", owner: 1, tier: 3 },
  { id: 23, name: "BIÊN HÒA",  type: "city",   group: "coral",     rent: "110K", owner: 0, tier: 1 },
  { id: 24, name: "BẾN TÀU",   type: "corner", corner: "harbor",   rent: "" },
  { id: 25, name: "VŨNG TÀU",  type: "resort", group: "resort",    rent: "",     owner: null, highlight: true },
  { id: 26, name: "CẦN THƠ",   type: "city",   group: "gold",      rent: "510K", owner: 2, tier: 4 },
  { id: 27, name: "MỸ THO",    type: "city",   group: "gold",      rent: "145K", owner: 3, tier: 2 },
  { id: 28, name: "CƠ HỘI",    type: "chance", group: "chance",    rent: "" },
  { id: 29, name: "CÀ MAU",    type: "city",   group: "sky",       rent: "330K", owner: 0, tier: 3 },
  { id: 30, name: "THUẾ",      type: "tax",    group: "tax",       rent: "−10%" },
  { id: 31, name: "SÀI GÒN",   type: "city",   group: "sky",       rent: "290K", owner: 2, tier: 3 }
];

export const INITIAL_DEMO_PLAYERS = [
  { id: 0, key: "tycoon",  name: "Cô Ba Phố Cổ",  cash: "1 210 000", tile: 18, color: "#E6A010", scale: 0.24 },
  { id: 1, key: "frog",    name: "Ếch Nón Lá",    cash: "980 000",   tile: 11, color: "#24A34E", scale: 0.24 },
  { id: 2, key: "captain", name: "Thuyền Trưởng", cash: "840 000",   tile: 6,  color: "#1984D6", scale: 0.25 },
  { id: 3, key: "dragon",  name: "Tiểu Long",     cash: "1 450 000", tile: 25, color: "#DF3542", scale: 0.25 }
];
