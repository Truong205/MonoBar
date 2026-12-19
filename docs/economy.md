# MonoBar · Giá 32 ô và 17 lá Cơ hội

**Bản cân bằng để chơi thử · 19/12/2026** · [Luật chơi](rules.md) · [Sáu ngoại lệ đã chốt](rules.md#sáu-ngoại-lệ-đã-chốt)

Áp dụng cho 2–4 người, vốn 2M, thưởng vòng 300K và trận 30 phút. Thứ tự ô và nhóm màu lấy từ [bản đồ Việt Nam](design/assets/data/board-map-vn.js). Dùng bảng dưới cho chơi thử. Chủ đất, cấp nhà và giá hiển thị trong demo là dữ liệu minh họa.

## 20 thành phố

Đơn vị **K = 1.000**. Đọc cả hai cột số theo cùng thứ tự **đất / nhà 1 / nhà 2 / nhà 3 / khách sạn**. Giá mua là tổng vốn đến cấp đó. Khi nâng cấp, trả phần chênh lệch. Tiền thuê là số phải trả cho một lần dừng trước các hệ số và thẻ.

| Ô | Thành phố | Bộ màu | Tổng vốn (K) | Thuê gốc (K) |
|---|---|---|---:|---:|
| 01 | Hà Nội | pink | 60 / 110 / 160 / 210 / 360 | 2 / 25 / 50 / 75 / 150 |
| 02 | Bắc Ninh | pink | 70 / 120 / 170 / 220 / 370 | 3 / 28 / 55 / 83 / 165 |
| 03 | Hải Phòng | pink | 80 / 130 / 180 / 230 / 380 | 4 / 30 / 60 / 90 / 180 |
| 05 | Hạ Long | amber | 100 / 150 / 200 / 250 / 400 | 5 / 33 / 65 / 98 / 195 |
| 06 | Lào Cai | amber | 100 / 150 / 200 / 250 / 400 | 6 / 38 / 75 / 113 / 225 |
| 07 | Sa Pa | amber | 120 / 170 / 220 / 270 / 420 | 8 / 45 / 90 / 135 / 270 |
| 09 | Vinh | violet | 140 / 240 / 340 / 440 / 640 | 10 / 70 / 140 / 210 / 350 |
| 10 | Đồng Hới | violet | 150 / 250 / 350 / 450 / 650 | 11 / 75 / 150 / 225 / 375 |
| 11 | Huế | violet | 160 / 260 / 360 / 460 / 660 | 12 / 80 / 160 / 240 / 400 |
| 13 | Đà Nẵng | mint | 180 / 280 / 380 / 480 / 730 | 14 / 85 / 170 / 255 / 450 |
| 15 | Hội An | mint | 200 / 300 / 400 / 500 / 750 | 16 / 90 / 180 / 270 / 495 |
| 17 | Quy Nhơn | rose | 220 / 370 / 520 / 670 / 970 | 18 / 113 / 225 / 338 / 600 |
| 19 | Nha Trang | rose | 240 / 390 / 540 / 690 / 990 | 20 / 120 / 240 / 360 / 660 |
| 21 | Đà Lạt | coral | 260 / 410 / 560 / 710 / 1010 | 22 / 128 / 255 / 383 / 690 |
| 22 | Bảo Lộc | coral | 280 / 430 / 580 / 730 / 1030 | 24 / 135 / 270 / 405 / 720 |
| 23 | Biên Hòa | coral | 300 / 450 / 600 / 750 / 1100 | 26 / 143 / 285 / 428 / 780 |
| 26 | Cần Thơ | gold | 310 / 470 / 630 / 790 / 1140 | 30 / 148 / 295 / 510 / 820 |
| 27 | Mỹ Tho | gold | 320 / 480 / 640 / 800 / 1150 | 32 / 150 / 300 / 525 / 850 |
| 29 | Cà Mau | sky | 350 / 550 / 750 / 950 / 1400 | 40 / 190 / 380 / 570 / 1000 |
| 31 | Sài Gòn | sky | 400 / 600 / 800 / 1000 / 1500 | 50 / 200 / 400 / 600 / 1100 |

- **Mua và xây.** Vòng đầu chọn tối đa nhà 2. Từ lần đầu nhận thưởng Xuất phát, chọn tối đa nhà 3. Chỉ được lên khách sạn khi quay lại ô của mình đã có nhà 3 (Đ2). Chỉ chi tiền mặt sẵn có cho giao dịch tự nguyện.
- **Mua lại.** Trả thuê trước. Nếu được mua lại, trả chủ cũ 2 lần tổng vốn ở cấp hiện tại rồi mới xét nâng cấp. Khách sạn và ô có Khiên chặn mua lại. Tổng vốn trên bảng dùng cho thanh lý, thuế và xếp hạng, kể cả sau khi đổi chủ. Mất cấp thì dùng dòng giá của cấp còn lại.
- **Ví dụ.** Cần Thơ nhà 3 thu 510K. Khách có 1.210K còn 700K sau khi trả thuê, không đủ 1.580K để mua lại. Chủ đất nâng lên khách sạn tốn 1.140 − 790 = 350K nếu đủ điều kiện. Mỹ Tho nhà 2 thu 300K, khớp tình huống ba người trong luật.

## 12 ô còn lại

| Ô | Tên | Chi phí và cách xử lý |
|---|---|---|
| 00 | Xuất phát | Qua hoặc dừng đúng ô nhận 300K một lần trước khi xử lý đích. Không nhận khi đặt quân đầu trận. |
| 04, 14, 18, 25 | Cát Bà, Mỹ Khê, Kỳ Co, Vũng Tàu | Mỗi Resort mua, mua lại hoặc thanh lý 200K, không xây nhà. Có 1/2/3 Resort thì mỗi ô thu 25/50/100K. Có đủ 4 thắng ngay. |
| 08 | Đảo hoang | Không thu phí khi vào. Chuộc 200K hoặc thoát theo mục 14–19. Vẫn nhận thưởng bị nghi oan trước khi hết lượt (Đ1). |
| 12, 20, 28 | Cơ hội | Rút miễn phí một lá theo bảng 17 lá bên dưới. |
| 16 | Hội chợ | Có thể trả 50K để tổ chức giải trên một thành phố hoặc Resort của mình. Không có mục tiêu hoặc đã đủ 10 lần tổ chức trên bàn thì bỏ qua, không thu tiền. |
| 24 | Bến tàu | Có thể trả 50K để đi ngay tới một ô khác theo chiều tiến. Qua Xuất phát vẫn nhận 300K. Xử lý ô đến như bình thường, không khai số lần nữa. |
| 30 | Thuế | Nộp 10% tổng vốn hiện tại của các thành phố và Resort. Không tính tiền mặt, giá mua lại hoặc hệ số thuê. |

**Hội chợ và Bến tàu.** Bản thử cho 15 giây để chọn. Bỏ qua hoặc hết giờ thì không thu phí. Chỉ tính phí khi xác nhận. Qua Xuất phát bằng tàu có lợi ròng 250K trước khi xử lý đích. Quy tắc bỏ qua áp dụng khi đứng ở ô dịch vụ. Nếu nhận quyền tổ chức giải từ thẻ, dùng thời hạn chọn mục tiêu Chance.

**Tính thuê.** Đầu trận chọn ngẫu nhiên 3 thành phố khác nhau gắn cờ Festival cố định. Mỗi lần tổ chức giải thành công, tăng số lần tổ chức toàn bàn lên 1 và chuyển giải sang ô được chọn. Chỉ ô đang giữ giải hưởng phần tăng. Khi ô về đất trống, xóa giải và hiệu ứng của chủ cũ, giữ cờ Festival và số lần tổ chức toàn bàn.

`Thuê = thuê gốc × (1 + bộ màu + Festival + giải)`

- Bộ màu bằng 1 nếu giữ đủ tất cả thành phố cùng màu, Festival bằng 0,5 nếu có cờ, giải bằng số lần tổ chức trên toàn bàn nếu ô đang giữ giải. Mỗi phần không áp dụng bằng 0. Resort chỉ nhận hệ số giải.
- Cắt điện đưa thuê về 0. Nếu còn khoản thuê dương, áp dụng một phiếu giảm thuê sau các hệ số. Tính bằng đơn vị tiền, không làm tròn đến K.
- Ví dụ, Hội An nhà 3 đủ bộ màu, có cờ và giữ giải đầu tiên thu `270 × (1 + 1 + 0,5 + 1) = 945K`. Dùng phiếu thì cả hai ví chỉ chuyển 472,5K.

## 17 lá tại ô Cơ hội

Rút độc lập một số nguyên đều từ 1 đến 100, dùng cùng bảng ở cả ba ô. **Giữ nguyên xác suất dù thiếu mục tiêu.** Nếu lá đã rút không có mục tiêu thì kết thúc hiệu ứng, không rút bù. Chỉ [thưởng khi bị nghi oan](rules.md#trọng-số-chance-khi-bị-nghi-oan) mới lọc trước và chia lại xác suất.

Cột “Căn cứ” phân biệt **BT** (có quan sát về cơ chế chính) với **MB** (hiệu ứng đề xuất cho MonoBar vì dữ liệu gốc chưa đủ). Toàn bộ tỷ lệ do MonoBar đặt. Mọi lựa chọn mục tiêu có 15 giây, hết giờ chọn ngẫu nhiên trong các mục tiêu hợp lệ.

| Số | Lá | Tỷ lệ | Xử lý trong MonoBar | Căn cứ |
|---|---|---:|---|---|
| 01–08 | Discount Coupon · Giảm thuê | 8% | Giữ đến lần trả thuê dương kế tiếp. Giảm 50%, chủ đất chỉ nhận phần đã trả. | BT |
| 09–16 | Happy Birthday · Sinh nhật | 8% | Mỗi đối thủ còn chơi phải trả 25K như tiền thuê, kể cả phải thanh lý hoặc phá sản (Đ5). | BT |
| 17–23 | Shield · Khiên | 7% | Chọn một thành phố của mình chưa có Khiên. Chặn mua lại, đỡ đòn tấn công đầu tiên rồi vỡ hoàn toàn (Đ3). | BT |
| 24–30 | Road Home · Thoát đảo | 7% | Giữ để thoát đảo miễn phí và chơi bình thường ngay trong lượt dùng. | BT |
| 31–37 | Sabotage · Phá hoại | 7% | Chọn nhà cấp 1–3 của đối thủ, hạ một cấp, không hoàn tiền. Nhà 1 về đất có chủ. | BT |
| 38–42 | Electricity Outage · Cắt điện | 5% | Chọn thành phố đối thủ chưa bị cắt điện, kể cả khách sạn. Thuê bằng 0 cho đến hết 3 lượt tiếp theo của chủ đất. | BT |
| 43–45 | Forced Sale · Ép bán | 3% | Chọn thành phố đối thủ chưa có khách sạn. Hoàn cho chủ 100% vốn hiện tại, ô trở về đất trống. | BT |
| 46–48 | Earthquake · Động đất | 3% | Chọn ngẫu nhiên một thành phố đối thủ có nhà cấp 1–3. Hạ tối đa 2 cấp, giữ đất, không hoàn tiền. | MB |
| 49–54 | Invitation · Thư mời | 6% | Nhận 50K từ ngân hàng cho sự kiện địa phương. | MB |
| 55–60 | World Championships · Tổ chức giải | 6% | Tổ chức ngay một giải miễn phí theo luật Hội chợ. Không di chuyển quân. Vẫn tính vào giới hạn 10 lần. | MB |
| 61–65 | Start Over · Về xuất phát | 5% | Đến thẳng Xuất phát và nhận 300K đúng một lần (Đ4). | BT |
| 66–70 | Tourist Trip · Du lịch | 5% | Đi tới Resort kế tiếp theo chiều tiến, nhận thưởng qua vòng nếu có và xử lý mua hoặc thuê như thường. | MB |
| 71–80 | Fine · Tiền phạt | 10% | Trả ngân hàng 50K. | BT |
| 81–86 | A Bad Sign · Điềm xấu | 6% | Trả ngân hàng 100K. | MB |
| 87–92 | Luxury Tax · Thuế xa xỉ | 6% | Nộp 5% tổng vốn bất động sản, tối đa 150K. | MB |
| 93–98 | Lost Island · Ra đảo | 6% | Đến thẳng đảo, không nhận thưởng vòng, mất quyền tung thêm. | MB |
| 99–100 | Royal Gift · Quà hoàng gia | 2% | Chọn một thành phố của mình và một đối thủ để tặng miễn phí. Giữ cấp nhà, kể cả khách sạn. Xét thắng ngay khi chuyển chủ. | BT |

**Quy ước thử chung.** Giảm thuê và Thoát đảo có thể giữ nhiều bản, mỗi lần chỉ dùng một lá tương ứng. Khi chủ đất được tung thêm, cả chuỗi vẫn tính một lượt cho Cắt điện. Khi chuyển chủ trực tiếp, giải và cờ gắn với ô, xóa Khiên và Cắt điện. Nếu lá đưa quân tới nơi khác, xử lý đích trước khi xét thưởng bị nghi oan và Double. Mọi khoản phạt bắt buộc theo luật thanh lý. Lá tấn công chỉ nhắm vào thành phố, không nhắm vào Resort trong bản thử.

## Kiểm tra cân bằng

- **Vốn đầu trận.** Từ Xuất phát, xét đủ 36 kết quả hai viên thật, đi theo tổng thật, mua đến nhà 2 nếu gặp thành phố hoặc mua Resort. Chỉ tính chi phí mua tại điểm dừng đầu tiên, bỏ qua thẻ và lượt thêm. Chi bình quân 205K, còn 1.795K. Ở cuối bàn, mua Sài Gòn nhà 2 cần 800K, bằng 40% vốn khởi điểm.
- **Độ nhạy theo giá thuê.** Phần thưởng qua vòng 300K trả đủ tiền thuê nhà 2 ở 18/20 thành phố trước hệ số. Hai ngoại lệ là Cà Mau 380K và Sài Gòn 400K. Với nhà 3 ở Cần Thơ, chênh lệch giữa đi 4 và đi 5 từ Đà Lạt đủ lớn để thử quyết định Skip/Liar.
- **Tần suất.** 30% hỗ trợ, 18% tấn công, 22% sự kiện hoặc di chuyển, 30% bất lợi. Ưu tiên phạt tiền nhỏ hơn mất tài sản. Ba biến cố Ép bán, Động đất và Quà hoàng gia cộng 8%, tương ứng trung bình 1 lần rút trúng trong 12,5 lượt rút. Khi chưa ai có bất động sản, 33% lượt rút tại ô không có mục tiêu (7 + 18 + 6 + 2). Quy tắc này không làm mất phần thưởng bị nghi oan.
- **Tiền mặt.** Với bất động sản 2M và Đ4 nhận 300K, riêng Thư mời, Về xuất phát, Tiền phạt, Điềm xấu và Thuế xa xỉ có kỳ vọng `0,06 × 50 + 0,05 × 300 − 0,10 × 50 − 0,06 × 100 − 0,06 × 100 = +1K` mỗi lượt rút. Sinh nhật chuyển tiền giữa người chơi. Chưa quy đổi tác động của vị trí, mua đất, thẻ giữ lại và tấn công.
- **Giới hạn.** Đây là kiểm tra từng tình huống. Khi chơi thử, so số lượt thực trả thuê, tần suất né ô bằng khai gian, số lần tấn công bị vô hiệu, phá sản và số trận kết thúc bằng từng điều kiện thắng.

## Căn cứ và giới hạn

- [BT-01, E4–E5](research/BT-01-2026-12-17.md) và [BT-02, K1–K3](research/BT-02-2026-12-17.md) cung cấp mốc 50K cho hai góc dịch vụ, Resort 200K, hai đầu bảng giá và giới hạn xây vòng đầu. Các mức ở giữa được điều chỉnh theo vị trí và ví dụ của MonoBar. Giá nhà 2 tăng từ 160K đến 800K, giá thuê tương ứng từ 50K đến 400K.
- [BT-03, C1–C3](research/BT-03-2026-12-17.md) cho 17 tên nhóm xanh, không cho xác suất. Hai dòng World Championships cùng tên được tính là một loại. [BT-06, mục 3–6](research/BT-06-2026-12-18.md) và [BT-07, mục 1–4](research/BT-07-2026-12-18.md) bổ sung mốc giá, giao dịch và hiệu ứng. Mức Festival +0,5, thời hạn Cắt điện theo lượt chủ đất và chi tiết chưa có bằng chứng là giả định thử.
- Về cách kiểm tra, [Monopoly Simulator for R](https://github.com/JosephThomasGit/Monopoly-Simulator-for-R) tách phân tích vốn và tiền thuê khỏi tần suất ghé ô. [Monopoly Simulation](https://github.com/johntelforduk/monopoly-simulation) mô phỏng di chuyển, thẻ và dòng tiền theo lượt. Cả hai dùng giấy phép MIT. Cách đầu dễ kiểm tra từng giá, cách sau xét được tác động dây chuyền nhưng chưa có hành vi khai gian của MonoBar. Ở đây dùng phép tính trực tiếp và tình huống cố định, không lấy mã từ hai dự án.
