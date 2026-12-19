# MonoBar · Bắt đầu từ đây

MonoBar là ý tưởng web game multiplayer kết hợp kinh doanh bất động sản với việc phán đoán lời khai về xúc xắc. Câu hỏi nghiên cứu trọng tâm là liệu người chơi có thể dùng vị trí trên bản đồ và lợi ích kinh tế để suy luận khi chọn **Skip** hoặc **Liar** hay không.

## Điểm tiếp tục

| Mục | Trạng thái ngày 2026-12-19 |
|---|---|
| GitHub | Repo công khai [Truong205/MonoBar](https://github.com/Truong205/MonoBar), nhánh `main`. Các liên kết tới 24 ảnh Business Tour trong `docs/research/references/` chỉ mở được trên máy có bộ ảnh nội bộ. |
| Giai đoạn | 02 · [Luật chơi v1.0](rules.md). Đã duyệt 48 mục và [6 ngoại lệ](rules.md#sáu-ngoại-lệ-đã-chốt). Còn kiểm tra cách hiểu luật trước khi chuyển sang chơi thử trên giấy. |
| Thiết kế song song | Đã tách gọn toàn bộ asset thiết kế theo kiến trúc modular trong `docs/design/assets/` ([tài liệu bàn giao](design/README.md)) và dựng [Kho Asset độc lập](design/asset-catalog.html): 4 file `.svg` nhân vật Flat Vector có rig & biểu cảm, nền động phân 5 lớp `city-rooftop.svg`, 2 bộ kiến trúc Isometric 3D (`Việt Nam` & `Hiện đại`), Resort, 6 ô đặc biệt (`Xuất phát`, `Đảo hoang`, `Hội chợ` gian hàng chợ quê, `Bến tàu` cầu gỗ + tàu nhả khói, `Thuế`, `Cơ hội`), engine chiếu 3D và CSS tách riêng. Bàn cờ [board-demo.html](design/board-demo.html) đã rút gọn thành shell lắp ráp các module (`localhost:4173`, hỗ trợ live-reload cả thư mục con). |
| Đã có | [Tổng hợp Business Tour](research/summary.md), [7 biên bản](research/business-tour.md) (gồm [BT-06 ván 1](research/BT-06-2026-12-18.md) và [BT-07 ván 2–3](research/BT-07-2026-12-18.md)), [sổ tham khảo giao diện](research/BT-05-2026-12-17.md) và [24 ảnh](research/references/) |
| Đối chiếu BT-06 & BT-07 | [Báo cáo Gemini](research/summary.md#đối-chiếu-bt-06) đối chiếu ván 1 (`BT-06`). [BT-07](research/BT-07-2026-12-18.md) bổ sung ván 2 & 3 cùng video: xác minh thang 1–3 Resort (`25K/50K/100K`), thắng `Resort Monopoly` và `Last Player Standing`, cộng dồn tuyến tính `Color Monopoly + World Cup` (`Tokyo 9.9M`), `Discount Coupon` tự kích hoạt và chủ đất nhận `50%`, `FORCED SALE` hoàn `100%` vốn, `SABOTAGE` hạ `1` cấp nhà, `FINE −50K`, dùng `ROAD HOME` đi ngay, `World Tour` qua `START +300K`, và bán ô bị `Electricity Outage` xóa sạch cắt điện. |
| Chance khi bị nghi oan | [Bảng thử 7 lá](rules.md#trọng-số-chance-khi-bị-nghi-oan) dùng trọng số gốc 45/25/10/10/5/3/2. Trước mỗi lượt thưởng, loại lá thiếu mục tiêu rồi chia lại xác suất theo trọng số còn lại. Đã kiểm tra 16 tổ hợp mục tiêu, chưa chơi thử. Ô Cơ hội giữ nguyên. |
| Kinh tế và ô Cơ hội | Đã lập [bản cân bằng để chơi thử](economy.md) cho 32 ô và 17 lá. Đã kiểm tra 100 mức giá thành phố, 36 kết quả mở màn và 100 số rút. Chưa chơi thử với người thật. |
| Việc tiếp theo | Cho hai người độc lập giải cùng lượt mẫu, gồm vào đảo khi còn thưởng, thanh lý vì Sinh nhật và hết giờ khi còn nợ. Theo dõi lượt rút thiếu mục tiêu, mức thuê thực trả và nguy cơ thông đồng để tấn công người thứ ba. |
| Chưa chốt | Cân bằng sau chơi thử, công nghệ, phạm vi bản đầu, địa danh và bố cục giao diện chi tiết. Chưa triển khai code game. |

## Tra cứu trước khi đề xuất hoặc hỏi lại

Ưu tiên chỉ dẫn mới nhất của chủ dự án. Sau đó tra cứu theo chủ đề, kể cả khi chuyển việc trong cùng một cuộc trò chuyện.

| Cần biết | Đọc ở đâu | Lưu ý |
|---|---|---|
| MonoBar đã chốt luật gì | [Luật chơi](rules.md) và quyết định mới nhất cùng chủ đề ở cuối trang này | Phân biệt luật đã chốt với phương án thử và ví dụ. |
| Mẫu đồ họa đã duyệt | [Bốn cấp nhà Việt Nam](design/building-upgrades-vn.png) | Chờ thiết kế mới cho bàn cờ, giao diện và nhân vật. |
| Business Tour vận hành thế nào | [Tổng hợp nghiên cứu](research/summary.md) rồi mở biên bản liên quan | Kiểm tra bằng chứng trước khi đưa ra con số. Câu hỏi cũ trong biên bản có thể đã được giải quyết. |

Trước khi hỏi, kiểm tra câu trả lời đã có trong tài liệu hoặc tin nhắn mới chưa. Nếu đã chốt, áp dụng luôn. Nếu thiếu bằng chứng, ghi rõ cần xác minh gì. Gom các lựa chọn thực sự cần chủ dự án quyết định để hỏi một lượt.

## Phạm vi đã thống nhất

- Nghiên cứu trực tiếp **Business Tour** trên Steam. Ưu tiên Map Editor, tiếp theo là Chance, kinh tế, gameplay và UI/UX.
- **Liar’s Bar** chỉ là ví dụ về nói dối. Không cần cài đặt, chạy hay lập phiên khảo sát riêng.
- Đang thảo luận luật. Chưa chọn công nghệ hay triển khai game.

## Cách tiếp tục qua nhiều phiên

1. Đọc trạng thái trên và [lộ trình phát triển](roadmap.md). Chọn một việc còn mở phù hợp với yêu cầu mới nhất.
2. Nêu đầu ra và cách xác minh. Nếu có nhiều agent, thống nhất [phạm vi từng bên](collaboration.md) trước khi sửa file.
3. Làm việc, kiểm tra đầu ra và liên kết bằng chứng. Nếu thiếu dữ liệu, ghi rõ điều chưa biết và cách kiểm tra tiếp.
4. Khi có thay đổi, cập nhật tài liệu theo chủ đề trước, rồi cập nhật điểm tiếp tục và ghi quyết định mới vào nhật ký. Tìm các đoạn liên quan còn mô tả phương án cũ như việc đang chờ duyệt, đánh dấu phần đã được thay thế và giữ nguyên dữ liệu quan sát gốc.

## Nhật ký quyết định

| Ngày | Quyết định của chủ dự án | Ảnh hưởng |
|---|---|---|
| 2026-12-17 | Tập trung khảo sát Business Tour, bỏ phiên chạy Liar’s Bar | Giới hạn phạm vi nghiên cứu trực tiếp |
| 2026-12-17 | Hoãn triển khai, chốt luật và chọn công nghệ | Ưu tiên thu thập bằng chứng trước khi thiết kế |
| 2026-12-18 | Muốn kết hợp vui và đấu trí. Nếu người bắt đúng được chọn số bước cho người khai gian thì không nhận thêm Chance. | Áp dụng điều kiện này khi thử phương án C. Chưa chốt toàn bộ luật. |
| 2026-12-18 | Người bắt đúng được chọn một trong cả ba số ban đầu, kể cả số vừa khai gian. | Trong ví dụ ba người ở Chicago, B được chọn 4, 5 hoặc 6 cho A. |
| 2026-12-18 | Dùng hai xúc xắc sáu mặt, cùng cách tung cho kết quả thật và hai kết quả giả. | Mỗi kết quả là tổng từ 2 đến 12. |
| 2026-12-18 | Giữ nguyên tổng thật, tung lại từng kết quả giả bị trùng cho đến khi có ba tổng khác nhau. | Mỗi lượt luôn có ba số bước riêng biệt để lựa chọn. |
| 2026-12-18 | Chỉ xét hai viên xúc xắc thật để xác định tung đôi. | Nếu ra đôi thật, người tung vẫn được tung thêm dù phải đi theo số khác. |
| 2026-12-18 | Ra đôi thật ba lần liên tiếp thì bị đưa ra đảo hoang. | Chỉ hai lần ra đôi đầu tiên trong chuỗi cho quyền tung thêm. |
| 2026-12-18 | Giữ cả ba cách thoát đảo gồm tung đôi thật, trả tiền chuộc và dùng thẻ Chance thoát đảo. | Mức tiền chuộc và mốc tự động thả vẫn là đề xuất. |
| 2026-12-18 | Chance ngẫu nhiên có thể đưa người chơi ra đảo. Giữ cơ chế Chance và thời gian của Business Tour. | Tách các tình huống riêng của Skip/Liar để bàn chung. |
| 2026-12-18 | Cho mua lại đất đối thủ, thanh lý và xác định thắng thua theo Business Tour. | Các thông số và ngoại lệ cần kiểm chứng được ghi trong [luật chơi](rules.md). |
| 2026-12-18 | Chọn A, giảm chi tiết và bóng đổ, thêm nét Việt Nam cho công trình và đổi tên thành phố. | Bản phác thảo dùng địa danh Việt Nam. Ví dụ trong luật đổi sang Đà Lạt, các biên bản nghiên cứu giữ nguyên tên gốc. |
| 2026-12-18 | Duyệt hướng đồ họa của bản toàn bàn Việt Nam và dãy công trình. | Giữ màu pastel, hình khối đơn giản và mức bóng đổ hiện tại cho các màn hình tiếp theo. |
| 2026-12-18 | Muốn duyệt ảnh toàn bàn trước khi làm tiếp demo. Nhà trên bàn đang quá đơn giản. | Giữ chi tiết kiến trúc theo mẫu bốn cấp đã duyệt khi đặt nhà lên bàn. |
| 2026-12-18 | Chốt 3D hoàn toàn. Dùng mẫu 02 để thiết kế toàn bàn, giao diện trận và hai nhân vật mới trên Figma. | Đã dựng ba màn tĩnh để duyệt bố cục. Chưa chọn công nghệ dựng hình. |
| 2026-12-18 | Chuyển phần thiết kế sang Gemini. | Đã dọn thư mục `docs/design`, chỉ giữ mẫu bốn cấp nhà. |
| 2026-12-18 | Không dùng chibi 3D mềm kiểu AI cho nhân vật; chọn tạo hình Flat Vector không viền, sắc gọn, có hiệu ứng hành động nhẹ như Business Tour và mở rộng đủ 4 màu (Vàng, Xanh lá, Xanh nước, Đỏ) cho 4 người chơi. | Đã dựng bản xem thử tương tác 4 nhân vật tại [characters-demo.html](design/characters-demo.html) để duyệt trước khi đưa lên Figma. |
| 2026-12-18 | Duyệt bộ 4 nhân vật 4 màu; thiết kế bàn cờ restyle khác biệt từ bố cục Business Tour với nền có chủ đề (thành phố trên cao hoặc giữa cánh đồng) và animation nền lặp lại nhẹ. | Đã dựng bản xem thử bàn cờ 32 ô hoàn chỉnh với cả 2 chủ đề nền động tại [board-demo.html](design/board-demo.html). |
| 2026-12-18 | Duyệt bản bàn cờ Thành phố trên cao V2 dùng trực tiếp 4 sprite công trình tách từ [building-upgrades-vn.png](design/building-upgrades-vn.png) cùng hệ tag game mới (ruy-băng vát 4 góc, viền giá đá sáng, nút tròn nổi). | Đã khóa mẫu giao diện bàn cờ chính tại [board-demo.html](design/board-demo.html) cùng `building-tier-1..4.png`. |
| 2026-12-18 | Lưu bộ nhà Hiện đại Isometric 3D (V4) làm 1 tùy chọn skin cho người chơi, thiết kế thêm bộ nhà thiên hướng Việt Nam đồng bộ góc chiếu Isometric 3D và làm nổi bật 6 nhóm ô đặc biệt (`Xuất phát`, `Đảo hoang`, `Hội chợ`, `Bến tàu`, `Thuế`, `Cơ hội`). | Đã tích hợp nút đổi trực tiếp 2 bộ nhà (`Việt Nam` / `Hiện đại`) và hoàn thiện cả 6 ô đặc biệt tại [board-demo.html](design/board-demo.html). |
| 2026-12-18 | Chỉnh lại góc `Hội chợ` (gian hàng chợ quê, bỏ dáng rạp xiếc) và `Bến tàu` (cầu gỗ 3D, nhà bán vé, tàu khách nhả khói), đồng thời tách chính xác toàn bộ model, nhân vật, background, dữ liệu bản đồ và CSS giao diện thành các module độc lập để bàn giao và phát triển lâu dài. | Đã cấu trúc hóa toàn bộ `docs/design/assets/**`, viết tài liệu bàn giao [docs/design/README.md](design/README.md), dựng [asset-catalog.html](design/asset-catalog.html) và chuyển [board-demo.html](design/board-demo.html) sang shell lắp ráp ES Modules. |
| 2026-12-19 | Chốt I.4 và II.9 cùng các mục còn lại trong danh sách 01–48. Nếu A nói thật mà B bấm Liar, A nhận 1 Chance có lợi. | Theo [luật v1.0](rules.md), A xử lý ô đích trước khi nhận thưởng. Cần cân bằng riêng trọng số từng lá có lợi. Ô Cơ hội vẫn có lá tốt và xấu. |
| 2026-12-19 | Bỏ qua 31 tên bổ sung và xét cả thẻ tấn công trong 17 tên nhóm xanh khi cân bằng thưởng. | Bản thử dùng 3 lá tấn công với tổng tỷ lệ 10%. Tạm loại Động đất vì chưa rõ hiệu ứng. Trọng số và cách đếm lượt Cắt điện là đề xuất để chơi thử. |
| 2026-12-19 | Với Chance do bị nghi oan, loại lá không có mục tiêu hợp lệ khỏi lần rút hiện tại và phân bổ lại xác suất theo trọng số gốc. | Thay quy tắc mất lá khi thiếu mục tiêu ở mục 12 đối với phần thưởng này. Xét lại cả 7 lá sau khi xử lý ô đích mỗi lần được thưởng. Quy tắc rút từ ô Cơ hội giữ nguyên. |
| 2026-12-19 | Giao tự cân bằng bảng giá và Chance thường dựa trên Business Tour, liệt kê ngoại lệ cần quyết. | Dùng [bảng 32 ô và 17 lá](economy.md) cho chơi thử. Các ngoại lệ được chốt ở dòng tiếp theo. |
| 2026-12-19 | Chọn Đ5 B, các mục Đ1–Đ4 và Đ6 chọn A. | [Sáu ngoại lệ đã chốt](rules.md#sáu-ngoại-lệ-đã-chốt) áp dụng cho luật và bảng kinh tế. Sinh nhật là khoản nợ bắt buộc 25K mỗi đối thủ, có thể dẫn tới thanh lý và phá sản ở cả hai nguồn Chance. |
| 2026-12-19 | Tạo repo công khai trên GitHub. | Lưu dự án tại [Truong205/MonoBar](https://github.com/Truong205/MonoBar). Giữ bộ ảnh đối chiếu nội bộ trên máy. |
