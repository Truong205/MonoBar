# MonoBar · Kiến Trúc & Quy Chuẩn Bàn Giao Asset Thiết Kế

Tài liệu này mô tả cấu trúc phân tách toàn bộ thành phần đồ họa (nhân vật, 2 bộ kiến trúc nhà, Resort, 6 ô đặc biệt, mặt bàn, nền động và giao diện HUD) để nhóm thiết kế và lập trình phát triển độc lập từng phần mà không dính chùm trong một file HTML.

## 1. Cách xem trực tiếp (Local Dev Server)

Do các màn hình sử dụng **ES Modules** (`import/export`) và `fetch()` nạp trực tiếp file `.svg`, hãy mở qua máy chủ HTTP cục bộ (không mở bằng `file:///`):

- **Bàn cờ hoàn chỉnh (có đổi bộ nhà Việt Nam / Hiện đại + zoom):** `http://localhost:4173/board-demo.html`
- **Kho Asset độc lập (soi từng model, đổi 4 màu, bật/tắt lớp nền):** `http://localhost:4173/asset-catalog.html`
- **Bản kiểm thử riêng 4 nhân vật (biểu cảm, cỡ quân cờ, đen trắng):** `http://localhost:4173/characters-demo.html`

## 2. Sơ đồ thư mục bàn giao (`docs/design/`)

```text
docs/design/
├── README.md                              # Tài liệu bàn giao này
├── board-demo.html                        # Shell lắp ráp toàn bộ bàn cờ + HUD (~260 dòng)
├── asset-catalog.html                     # Trang trưng bày & kiểm tra từng asset độc lập
├── characters-demo.html                   # Trang thử nghiệm riêng 4 nhân vật Flat Vector
├── assets/
│   ├── data/
│   │   ├── palette.js                     # Bảng màu 4 người chơi, màu nhóm ô & vật liệu kiến trúc
│   │   └── board-map-vn.js                # Dữ liệu chuẩn 32 ô Việt Nam & trạng thái mẫu 4 người chơi
│   ├── engine/
│   │   └── iso-projection.js              # Engine chiếu Isometric 3D (u, v, z) & primitive SVG dùng chung
│   ├── characters/
│   │   ├── index.js                       # Registry nhân vật + hàm tải SVG/crop Avatar dùng chung
│   │   ├── tycoon-yellow.svg              # P1 (Vàng) · Cô Ba Phố Cổ (có đủ rig-part & 4 biểu cảm)
│   │   ├── frog-green.svg                 # P2 (Xanh lá) · Ếch Nón Lá
│   │   ├── captain-blue.svg               # P3 (Xanh nước) · Thuyền Trưởng Biển Đông
│   │   └── dragon-red.svg                 # P4 (Đỏ) · Tiểu Long Đại Gia
│   ├── backgrounds/
│   │   ├── index.js                       # Registry chủ đề nền động
│   │   └── city-rooftop.svg               # Nền Thành phố trên cao tách 5 layer <g>
│   ├── buildings/
│   │   ├── index.js                       # Registry chọn skin kiến trúc & bố cục cụm nhà Cấp 1–4
│   │   ├── skin-vietnam.js                # Skin 1: Bộ nhà Việt Nam (ngói lưu ly, Hội An, Đông Dương)
│   │   ├── skin-modern.js                 # Skin 2: Bộ nhà Hiện đại (option đã lưu kiểu Business Tour)
│   │   └── resort.js                      # Model độc lập cho 4 ô Resort (vịnh xanh + cặp chòi + dừa)
│   ├── tiles/
│   │   ├── special-tiles.js               # 6 ô đặc biệt (Xuất phát, Đảo hoang, Hội chợ, Bến tàu, Cơ hội, Thuế) + Lễ hội/Khiên
│   │   └── board-surface.js               # Mặt bàn 32 ô, đường nhựa trong, sân cỏ Trống Đồng & viền giá
│   └── ui/
│       ├── hud.css                        # Stylesheet HUD (4 thẻ góc, thanh chọn skin, nút tròn phải, Skip/Liar)
│       └── animations.css                 # Toàn bộ animation 60fps (ambient nền/ô + skeletal rig nhân vật)
├── building-upgrades-vn.png               # Ảnh concept tham khảo nâng cấp nhà Việt Nam (lưu giữ lịch sử)
└── building-tier-1..4.png                 # Cutout 2.5D thử nghiệm giai đoạn đầu (không còn dùng trên bàn cờ 3D)
```

## 3. Quy chuẩn kỹ thuật cốt lõi (Contract cho Dev & Artist)

### A. Hệ tọa độ Isometric 3D (`assets/engine/iso-projection.js`)
Mọi công trình, ô đặc biệt và vị trí quân cờ đều tính theo không gian `(u, v, z)` thay vì pixel cứng:
- `u ∈ [0, 9]`: trục chéo từ góc Trên (`Hội chợ`) sang góc Phải (`Bến tàu`).
- `v ∈ [0, 9]`: trục chéo từ góc Trên (`Hội chợ`) sang góc Trái (`Đảo hoang`).
- `z ≥ 0`: chiều cao thẳng đứng (`Z_SCALE = 54px` ứng với `1.0` đơn vị chiều cao).
- Kích thước ô góc `CORNER_SIZE = 1.44`, mỗi ô thường `TILE_SIZE = (9 - 2 × 1.44) / 7 ≈ 0.8743`.
- Mọi module đều nhận đối tượng `iso = createIsoContext(overrides)` nên có thể render cùng một model lên bàn cờ lớn (`CX = 800, TOP_Y = 108`) hoặc lên đế nhỏ trong `asset-catalog.html` hay cửa hàng skin (`CX = 140, TOP_Y = 102`) mà không cần sửa code model.

### B. Quy chuẩn bảng màu 4 người chơi (`assets/data/palette.js`)
Mỗi người chơi (`0: Vàng`, `1: Xanh lá`, `2: Xanh nước`, `3: Đỏ`) định nghĩa 4 sắc độ khối 3D:
- `top`: mặt mái sáng nhất đón nắng đỉnh
- `light`: mặt nghiêng chính nhận sáng
- `mid`: mặt trung gian / gờ mái
- `dark`: mặt đổ bóng khuất sáng

Nhờ tách token này, toàn bộ công trình Cấp 1–4 và Resort tự động đổi màu chính xác cho cả 4 người chơi mà không phải nhân bản file đồ họa.

### C. Quy chuẩn file nhân vật độc lập (`assets/characters/*.svg`)
- Khung chuẩn: `viewBox="0 0 276 356"`, tâm chân tại `(138, 324)`.
- Các lớp xương chuẩn hóa theo class CSS: `.part-shadow`, `.part-root`, `.part-head`, `.part-torso`, `.part-arm-l`, `.part-arm-r`, `.part-legs`, kèm tùy chọn `.part-hat`, `.part-glasses`, `.part-wing-l`, `.part-wing-r`, `.part-tail`, `.part-prop-float`.
- 4 lớp biểu cảm: `.expr-normal` (mặc định), `.expr-bluff`, `.expr-liar`, `.expr-win`.
- **Lưu ý quan trọng khi thêm hoạt ảnh CSS:** Không gắn CSS `animation` trực tiếp lên thẻ `<g>` đang có sẵn thuộc tính `transform="translate(...)"` (sẽ làm ghi đè tọa độ); luôn bọc thêm một `<g>` con bên trong để chạy animation.

### D. Quy chuẩn tách lớp nền động (`assets/backgrounds/*.svg`)
Khung chuẩn `viewBox="0 0 1600 900"`, gồm 5 nhóm `<g>` cố định để bật/tắt hoặc gắn hiệu ứng parallax khi lên bản game chính thức:
1. `#bg-sky` — nền trời và vầng mặt trời
2. `#bg-skyline-far` — đường chân trời xa
3. `#bg-skyline-mid` — kiến trúc tầm trung hai bên
4. `#bg-ambient-motion` — vật thể động lặp (mây, khinh khí cầu, chim én)
5. `#bg-tower-foundation` — phần đế nâng đỡ mặt bàn cờ (khớp mép dưới bàn tại `y = 430` hai góc trái/phải và `y = 739` mũi dưới)

## 4. Hướng dẫn mở rộng về sau

1. **Thêm nhân vật mới (Skin / Nhân vật thứ 5+):**
   - Xuất file `.svg` theo khung `276×356` có đủ lớp `.part-*` và `.expr-*`, lưu vào `assets/characters/<id>.svg`.
   - Khai báo metadata (`avatarViewBox`, `boardScale`, `svgUrl`) trong `assets/characters/index.js`.
2. **Thêm bộ kiến trúc nhà mới (ví dụ: Cổ điển Châu Âu, Tương lai Sci-Fi):**
   - Tạo file `assets/buildings/skin-<id>.js` xuất 4 hàm: `drawTier1Unit`, `drawTier2Unit`, `drawTier3BackTower`, `drawTier4Hotel`.
   - Đăng ký vào `BUILDING_SKINS` trong `assets/buildings/index.js` — toàn bộ bàn cờ và Asset Catalog sẽ hỗ trợ ngay.
3. **Thêm chủ đề nền bản đồ mới (ví dụ: Cánh đồng lúa Việt Nam `rice-fields.svg`):**
   - Tạo file `assets/backgrounds/rice-fields.svg` theo chuẩn `1600×900` gồm 5 layer `#bg-*`.
   - Đăng ký vào `BACKGROUND_THEMES` trong `assets/backgrounds/index.js`.
4. **Chuyển sang dự án Game chính (React / PixiJS / Canvas / Phaser):**
   - `assets/data/*` dùng trực tiếp cho cả Client & Server (đồng bộ 32 ô).
   - `assets/characters/*.svg` có thể nạp thẳng làm DOM SVG, chuyển sang Spine/Rive theo đúng 6–11 nhóm `.part-*`, hoặc xuất sprite sheet từng bộ phận.
   - `assets/engine/iso-projection.js`, `assets/buildings/*`, `assets/tiles/*` thuần JavaScript không phụ thuộc framework — dễ đóng gói thành component React/Vue hoặc render sẵn thành texture bitmap cache ở độ phân giải 2× để tối ưu hiệu năng khi cần.
