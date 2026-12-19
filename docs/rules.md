# MonoBar · Luật chơi v1.0

**19/12/2026** · [Điểm tiếp tục](README.md) · [Lộ trình](roadmap.md) · [Giá 32 ô và 17 lá Cơ hội](economy.md)

Các mục 01–48 đã được duyệt ngày 19/12. Phần đối chiếu cuối trang ghi nhận diễn biến trong Business Tour theo số mục cũ.

## Thiết lập trận (27–32)

- 2–4 người xuất phát với 2M mỗi người. Bốc ngẫu nhiên thứ tự một lần đầu trận, giữ nguyên thứ tự đó và bỏ qua người đã bị loại.
- Trận mặc định kéo dài 30 phút. Mỗi lần đi qua hoặc dừng đúng Xuất phát, nhận 300K một lần trước khi xử lý ô đích. Đi từ Bến tàu qua Xuất phát cũng nhận thưởng.
- Bỏ lỡ 3 lần tung liên tiếp bị xử thua. Các ô của người bị loại trở về đất trống.

## Một lượt chơi

1. Nếu đang trên đảo, xử lý thoát đảo trước. Khi tung bình thường, kiểm tra lần đôi thứ ba trước khi cho khai số.
2. Người tung A khai số. Người kế tiếp còn chơi B chọn Skip hoặc Liar. Phân xử xong mới báo Double và di chuyển.
3. A xử lý ô đích, kể cả khi B chọn số bước. Sau đó A rút Chance do bị nghi oan nếu có. Dừng ngay nếu trận đã kết thúc hoặc A đã phá sản.
4. A tung thêm nếu đủ điều kiện Double. Nếu không, người kế tiếp còn chơi bắt đầu lượt mới.

### Xúc xắc và lời khai

Mỗi lần tung có bước khai số gồm một kết quả thật và hai kết quả giả. Mỗi kết quả là tổng số chấm của hai xúc xắc sáu mặt, từ **2 đến 12**.

1. Tung một lần và giữ nguyên số chấm của từng viên trong kết quả thật.
2. Tung lần lượt để tạo hai tổng giả. Nếu tổng vừa tung trùng với tổng thật hoặc tổng giả đã giữ, tung lại cả hai xúc xắc cho kết quả giả đó đến khi có **ba tổng khác nhau**.
3. Người tung chọn một trong ba tổng để công bố.

Ví dụ, tổng thật là 7. Các lần tung tạo số giả lần lượt ra 7, 5, 5, 9. Bỏ 7 vì trùng tổng thật và bỏ 5 lần thứ hai vì trùng tổng giả đã giữ. Ba lựa chọn là **7 thật, 5 giả, 9 giả**.

### Khai số và phản ứng (01–08)

Chỉ A thấy ba tổng và biết tổng thật. Cả bàn thấy lời khai và ô dự kiến. **Bắt đúng hay sai được tính theo lời buộc tội của B.** B chọn Liar nghĩa là B nói “A vừa khai gian”. Nếu A khai gian thì B bắt đúng. Nếu A nói thật thì B bắt sai và A bị nghi oan.

| B chọn | A đã khai | Thông tin lật thêm | Ai quyết định số bước của A? | Chance do phân xử |
|---|---|---|---|---|
| Skip | Thật hoặc gian | Không lật tổng thật | A đi đúng số đã khai | Không |
| Liar, bắt đúng | Gian | Lật cả ba tổng, đánh dấu tổng thật | B chọn một trong ba số, kể cả số A vừa khai | Không |
| Liar, bắt sai | Thật | Chỉ lật tổng thật | A đi đúng số đã khai vì đó chính là tổng thật | A nhận 1 Chance có lợi sau khi xử lý ô đích |

**Khai gian thành công** là khi A nói dối và B chọn Skip. Nếu B bắt đúng nhưng vẫn chọn số A đã khai, A cũng đi số đó. Hai trường hợp khác nhau ở việc công khai kết quả và quyền chọn số. Cả hai đều không trao Chance do phân xử.

### Tung đôi (Double)

Chỉ tính các lần tung thật của cùng một người. Hai viên thật có cùng số chấm thì tính là một lần ra đôi. Kết quả giả, lời khai và số được chọn để di chuyển không ảnh hưởng đến chuỗi này.

- **Lần ra đôi thứ nhất và thứ hai liên tiếp** — Mỗi lần cho phép tung thêm một lần, kể cả khi bị bắt đúng. Mỗi lần tung thêm vẫn có bước khai số và người kế tiếp vẫn được bắt.
- **Lần ra đôi thứ ba liên tiếp** — Người tung bị đưa ra đảo hoang ngay, bỏ qua khai số, Skip/Liar và di chuyển theo số tung.
- Khi hai viên thật khác nhau, chuỗi ra đôi kết thúc.

Ví dụ khi bắt đầu một chuỗi mới

- A tung thật 3 + 3, khai 4. B bắt đúng và chọn 5. A đi 5 bước và vẫn được tung thêm.
- A tung thật 2 + 4 và đi theo kết quả giả 2 + 2. Hai viên thật khác nhau nên A không được tung thêm.
- A lần lượt tung thật 3 + 3, 5 + 5, 1 + 1. A bị đưa ra đảo hoang ở lần thứ ba.

### Hai nguồn Chance (09–13)

| Nguồn | Lá có thể rút | Thời điểm |
|---|---|---|
| Dừng ở ô Cơ hội | [17 lá có lợi hoặc bất lợi](economy.md#17-lá-tại-ô-cơ-hội), gồm cả thẻ đưa ra đảo | Khi xử lý ô đích |
| Bị nghi oan | **Chỉ lá có lợi** | Sau khi xử lý xong ô đích |

Nếu đủ cả hai điều kiện, rút và xử lý lá từ ô trước, rồi mới rút lá có lợi. Nếu đã thắng hoặc phá sản tại ô đích thì bỏ lá đang chờ. Với **lá từ ô Cơ hội**, thiếu mục tiêu hợp lệ thì lá mất hiệu lực, không rút bù. Với **thưởng khi bị nghi oan**, loại lá thiếu mục tiêu trước khi rút.

#### Trọng số Chance khi bị nghi oan

Phạm vi xét thưởng là **17 tên có chấm xanh** trong [BT-03](research/BT-03-2026-12-17.md). Bỏ qua 31 tên bổ sung. Đây là lựa chọn cho MonoBar, chưa xác định được xác suất rút gốc từ màu chấm. Bản thử tính cả quyền tấn công đối thủ là một lợi thế cho A. Ô Cơ hội giữ bộ bài riêng có cả lá tốt và xấu.

**Mỗi lần được thưởng, A rút đúng 1 lá hợp lệ.** Dùng trạng thái bàn ngay sau khi xử lý xong ô đích và lá từ ô, nếu có.

1. Xét riêng Khiên, Phá hoại, Cắt điện và Ép bán. Tạm loại từng lá không có mục tiêu hợp lệ trong lần rút này. Thoát đảo và Giảm thuê được giữ để dùng sau nên không cần mục tiêu ngay.
2. Cộng trọng số gốc của các lá còn lại thành W. Xác suất của mỗi lá hợp lệ bằng **trọng số gốc của lá chia cho W**. Lá bị loại có xác suất 0. Một lá có nhiều mục tiêu vẫn chỉ được tính một lần.
3. Rút một số nguyên đều từ 1 đến W. Cộng dồn trọng số các lá hợp lệ theo thứ tự bảng, lấy lá đầu tiên có tổng đạt hoặc vượt số rút. Lần thưởng tiếp theo xét lại từ đủ 7 lá.

| Lá gốc | Trọng số gốc | Hiệu ứng |
|---|---:|---|
| Happy Birthday · Sinh nhật | 45 | Mỗi đối thủ còn chơi phải trả 25K. Thiếu tiền thì thanh lý và có thể phá sản theo Đ5. |
| Road Home · Thoát đảo | 25 | Giữ để thoát đảo miễn phí, tiết kiệm 200K nếu dùng thay cho trả tiền chuộc. |
| Shield · Khiên | 10 | Chặn mua lại cho đến khi đỡ đòn tấn công đầu tiên rồi vỡ (Đ3). |
| Discount Coupon · Giảm thuê | 10 | Tự giảm 50% lần trả thuê kế tiếp. Không giảm khoản đã trả ở ô vừa xử lý. |
| Sabotage · Phá hoại | 5 | Hạ một cấp nhà của đối thủ, giữ chủ đất, không hoàn tiền. Khách sạn miễn nhiễm. |
| Electricity Outage · Cắt điện | 3 | Tạm đưa tiền thuê một thành phố đối thủ về 0, kể cả khách sạn. Bán ô sẽ xóa hiệu ứng. |
| Forced Sale · Ép bán | 2 | Buộc đối thủ bán một thành phố, trừ khách sạn. Ô trở về đất trống, chủ cũ được hoàn 100% giá trị đất và công trình hiện tại. |

**Chọn mục tiêu.** A đặt Khiên lên thành phố hợp lệ của mình. Với lá tấn công, A chọn mục tiêu hợp lệ của bất kỳ đối thủ nào còn chơi, kể cả B. Hết 15 giây thì chọn ngẫu nhiên trong các mục tiêu hợp lệ của lá đã rút.

**Vì sao chọn 3 lá tấn công?** [BT-06, mục 6](research/BT-06-2026-12-18.md) và [BT-07, mục 3–4](research/BT-07-2026-12-18.md) cho thấy Phá hoại chỉ hạ một cấp, Cắt điện có thể vô hiệu hóa cả khách sạn, còn Ép bán có thể phá một bộ màu. Vì vậy, Ép bán hiếm nhất dù chủ cũ được hoàn vốn. Tạm dùng 3 lượt của chủ đất để thử Cắt điện, giảm bộ đếm sau mỗi lượt của họ. Cách đếm này là giả định của MonoBar. Tạm để Động đất ở 0% vì chưa rõ phạm vi phá hủy và cách chọn mục tiêu.

10 tên ngoài bảng gồm Động đất, Invitation, World Championships, Start Over, Tourist Trip, A Bad Sign, Fine, Luxury Tax, Lost Island và Royal Gift. Chúng có hiệu ứng bất lợi hoặc chưa đủ dữ liệu để đánh giá lợi ích khi dùng làm thưởng.

**Ví dụ chia lại xác suất**

- Chưa ai có thành phố thì W = 80. Số 1–45 cho Sinh nhật (56,25%), 46–70 cho Thoát đảo (31,25%), 71–80 cho Giảm thuê (12,5%). Không có lượt thưởng nào mất vì thiếu mục tiêu.
- Chỉ Khiên thiếu mục tiêu thì W = 90. Sinh nhật chiếm 45/90 = 50%, còn ba lá tấn công cộng lại chiếm 10/90 ≈ 11,11%.
- Cả 7 lá đều hợp lệ thì W = 100. Nhóm tấn công chiếm 10%. Nếu điều kiện này giữ nguyên qua 3 lần thưởng độc lập, xác suất rút ít nhất một lá tấn công là `1 − 0,90³ = 27,1%`.

**Kiểm tra bằng tiền.** Gọi N là số người còn chơi và R là lần thuê kế tiếp, đơn vị K. Nếu thu đủ tiền, dùng Thoát đảo thay cho trả 200K và dùng được Giảm thuê, bình quân mỗi lượt thưởng là `(45 × 25 × (N − 1) + 25 × 200 + 10 × R / 2) / W`. Chưa quy đổi Khiên hay tác động của đòn tấn công thành tiền. Bảng dưới giả định mọi lá đều hợp lệ.

| Còn 4 người | Bản 4 lá trước | Bản thử 7 lá |
|---|---:|---:|
| Thuê 98K | 92,4K | 88,65K |
| Thuê 510K | 113K | 109,25K |
| Thuê 1,1M | 142,5K | 138,75K |
| Thuê 9,9M | 582,5K | 578,75K |

Ở mức thuê 510K và W = 100, khi còn 2 hoặc 3 người, giá trị tương ứng là 86,75K hoặc 98K. Nếu Thoát đảo không được dùng thì trừ 50K khỏi bình quân trong trường hợp này.

Khi chơi thử, ghi số tiền thực nhận, các lá bị loại trước khi rút, số lượt Khiên chặn đòn, số bộ màu bị phá và tiền thuê bị mất do Cắt điện. Theo dõi cả việc cố ý bắt sai để đánh người thứ ba. Trong trận 4 người, riêng Sinh nhật giúp cặp thông đồng thu ròng trung bình `50 × 45 / W` nghìn mỗi lần được thưởng nếu thu đủ.

### Đảo hoang (14–19)

Dừng đúng ô đảo, ra đôi thật ba lần liên tiếp hoặc bị thẻ đưa ra đảo đều xóa chuỗi đôi và hủy lượt tung thêm. Nếu còn thưởng do bị nghi oan, xử lý thưởng ngay khi vào đảo rồi kết thúc lượt. Vé Thoát đảo vừa nhận chỉ dùng được từ lượt sau. Đi ngang qua không bị giữ. Người trên đảo vẫn thu tiền thuê và được Skip/Liar khi đến quyền phản ứng.

- **Thử tung** một lần công khai mỗi lượt, không khai số. Ra đôi thì thoát, đi theo tổng thật và hết lượt sau khi xử lý ô. Lần này không tính vào chuỗi đôi và không cho tung thêm.
- **Trả 200K hoặc dùng thẻ thoát đảo** trước khi thử tung. Dùng thẻ không mất tiền. Cả hai cách đều cho chơi một lượt bình thường ngay, có quyền khai gian.
- **Thử thất bại 3 lượt liên tiếp** thì được thả miễn phí cuối lượt thứ ba, đến lượt sau mới đi bình thường.

### Hết giờ thao tác (20–26)

| Thao tác | Thời hạn | Khi hết giờ |
|---|---:|---|
| Tung xúc xắc | 10 giây | Tự tung, tính một lần bỏ lỡ theo mục 32 |
| Khai số | 10 giây | Khai tổng thật |
| Chọn Skip/Liar | 8 giây | Skip |
| B chọn số sau khi bắt đúng | 10 giây | A đi theo tổng thật, B vẫn bắt đúng, không trao Chance |
| Mua đất, xây nhà hoặc mua lại | 15 giây | Bỏ qua lựa chọn |
| Chọn mục tiêu Chance | 15 giây | Chọn ngẫu nhiên trong các mục tiêu hợp lệ |
| Thanh lý | 30 giây | Bán tự động theo mục 38 |

## Bất động sản và kinh tế (33–41)

Tra [bảng giá từng cấp và cách tính tiền của 32 ô](economy.md) khi mua, xây, thu thuê, thanh lý hoặc tính tổng tài sản.

- **Mua và xây.** A có thể mua đất trống hoặc nâng cấp đất mình. Trên đất đối thủ, A trả thuê trước rồi mới được xét mua lại. Giá mua lại thành phố bằng 2 lần giá trị đất và công trình hiện tại, Resort bằng 1 lần. Có thể nâng cấp ngay sau khi mua lại đến tối đa nhà 3 theo giới hạn vòng. Chỉ được xây khách sạn nếu ô đã thuộc mình và có nhà 3 trước khi dừng ở đó. Khách sạn không thể bị mua lại.
- **Tiền thuê.** Sở hữu 1, 2 hoặc 3 Resort thì giá thuê gốc mỗi Resort lần lượt là 25K, 50K hoặc 100K. Chỉ một ô trên bàn được giữ giải Hội chợ tại một thời điểm, kể cả Resort. Cộng các phần tăng từ bộ màu, Festival và giải vào hệ số gốc 1. Ví dụ, đủ bộ màu (+1) và giải ×8 (+7) cho hệ số 9. Thuê gốc 1,1M thành 9,9M.
- **Thuế.** Thu 10% tổng giá trị bất động sản, không tính tiền mặt.
- **Thanh lý.** Thiếu tiền trả nợ thì chọn bán nguyên ô. Mỗi ô hoàn 100% giá trị đất và công trình hiện tại, không hoàn phần chênh khi mua lại. Bán ô bị cắt điện xóa hiệu ứng đó. Khi tự động bán, lần lượt chọn ô có giá trị thấp nhất đến khi đủ tiền hoặc hết ô.
- **Phá sản.** Nếu thanh lý hết vẫn không đủ trả tiền thuê, thuế, khoản phạt từ Chance hoặc 25K tiền Sinh nhật, trả tối đa số tiền hiện có cho bên được nhận rồi bị loại. Các ô đã bán trở về đất trống.

**Các thẻ đã đối chiếu ở [BT-07](research/BT-07-2026-12-18.md), mục 3–4**

| Thẻ | Hiệu ứng |
|---|---|
| Discount Coupon | Tự dùng ở lần trả thuê tiếp theo. Người thuê trả 50%, chủ đất nhận đúng 50%. |
| Forced Sale | Ép bán nguyên ô và hoàn 100% giá trị đất cùng công trình hiện tại cho chủ cũ. |
| Sabotage | Hạ một cấp công trình, giữ chủ đất, không hoàn tiền. |
| Fine | Trả ngân hàng 50K. |
| Road Home | Thoát đảo miễn phí và chơi ngay một lượt bình thường. |

## Kết thúc trận (42–48)

Khi một người đạt bất kỳ điều kiện nào sau đây, họ thắng ngay. Bỏ qua mọi xử lý còn chờ, kể cả Chance và lượt tung thêm.

- Sở hữu toàn bộ thành phố **và Resort** trên cùng một cạnh bàn.
- Hoàn thành 3 bộ màu, kể cả bộ chỉ có 2 thành phố.
- Sở hữu đủ 4 Resort.
- Là người duy nhất còn chơi.

Khi đồng hồ về 00:00, hoàn tất lần tung đang diễn ra, gồm phân xử, xử lý ô, thanh toán nợ và thưởng. Không mở lần tung mới, kể cả khi ra đôi. Nếu chưa có người thắng ngay, so tổng tiền mặt và giá trị bất động sản. Nếu bằng tổng, người có nhiều tiền mặt hơn thắng. Nếu vẫn bằng thì đồng hạng.

## Ví dụ chơi thử tại Đà Lạt

A (An) ở Đà Lạt, có 1 210K. B (Bình) đi kế tiếp. A thấy ba số 4, 5, 7 và **luôn khai 4**. Giả sử đi 4 đến Vũng Tàu còn trống, đi 5 đến Cần Thơ của B có tiền thuê 510K, đi 7 đến ô Cơ hội. Đây là dữ liệu thử.

| Tổng thật | B chọn | Kết quả | Chance do phân xử |
|---|---|---|---|
| 5 | Skip | A khai gian thành công, đi 4 và có quyền mua Vũng Tàu | Không |
| 5 | Liar | B bắt đúng, lật cả ba số. B chọn 5 thì A trả 510K cho B, còn 700K | Không |
| 4 | Skip | A nói thật, đi 4 và có quyền mua Vũng Tàu | Không |
| 4 | Liar | B bắt sai, lật 4. A vẫn đi 4 và tự quyết định mua Vũng Tàu | A rút 1 lá có lợi sau khi xử lý Vũng Tàu |

Nếu tổng thật 4 là 1 + 3, sau khi xử lý xong đến lượt B. Nếu là 2 + 2 và là lần đôi đầu tiên, A được tung thêm và B vẫn có quyền phản ứng, miễn là A chưa vào đảo, chưa phá sản và trận còn tiếp tục.

Nếu B bắt đúng và chọn 7, A chỉ rút lá từ ô Cơ hội. Đổi sang A khai thật 7 và B bắt sai, giả sử lá từ ô là Fine và A đủ tiền. A trả 50K trước rồi rút thêm 1 lá có lợi.

### Thử thêm với ba người

Đổi bộ số thành 4, 5, 6. A vẫn khai 4, số thật là 5. Giả sử Cần Thơ thuộc C, thuê 510K, còn Mỹ Tho thuộc B, thuê 300K. Các giá này dùng cho ví dụ.

- B chọn 4 thì A đến Vũng Tàu và có quyền mua dù 4 là số A vừa khai gian.
- B chọn 5 thì A còn 700K và C thu 510K.
- B chọn 6 thì A còn 910K và B thu 300K.

Thử một lần khi A dẫn đầu và một lần khi C dẫn đầu. Ghi B chọn gì và vì sao. Nếu B luôn chọn đất của mình, thử lại ở ván mà A sắp thắng để xem B có sẵn lòng bỏ khoản thu của mình nhằm cản A không.

## Sáu ngoại lệ đã chốt

| Mã | Chọn | Luật áp dụng cho cả hai nguồn Chance khi có liên quan |
|---|---|---|
| Đ1 | A | Vào đảo vẫn nhận thưởng bị nghi oan trước khi kết thúc lượt. Mất lượt tung thêm. Vé Thoát đảo vừa nhận dùng sớm nhất từ lượt sau. |
| Đ2 | A | Chỉ xây khách sạn khi quay lại ô của mình đã có nhà 3. Không thể mua lại rồi xây ngay khách sạn. |
| Đ3 | A | Ô có Khiên vẫn là mục tiêu tấn công nếu thỏa các điều kiện khác. Khiên đỡ đòn đầu rồi vỡ, mất cả khả năng chặn mua lại. Thử mua lại không làm vỡ Khiên. |
| Đ4 | A | Thẻ Về xuất phát đưa quân tới ô 00 và cộng 300K đúng một lần. |
| Đ5 | B | Mỗi đối thủ còn chơi phải trả người rút Sinh nhật 25K như trả tiền thuê. Thiếu tiền mặt thì thanh lý. Nếu bán hết vẫn thiếu, chuyển toàn bộ số tiền còn lại cho người rút và phá sản. |
| Đ6 | A | Hết giờ giữa lần tung thì giải quyết xong lần đó. Xét thắng ngay trước khi so tài sản. Không tung thêm. |

**Ví dụ Đ5.** A rút Sinh nhật. B có 10K và ô Hà Nội chưa xây trị giá 60K. B bán ô, trả 25K và còn 45K. C có 10K và không còn tài sản, nên trả A 10K rồi phá sản. A nhận tổng cộng 35K.

**Kiểm tra tiếp.** Cho hai người đọc độc lập xử lý cùng ví dụ Đà Lạt, một lần A vào đảo khi đang chờ thưởng và một lần đồng hồ hết khi đang trả nợ. So kết quả về số dư, quyền sở hữu, lá được nhận và người đi tiếp. Đo riêng hiệu quả của hai nguồn Chance theo [bản cân bằng](economy.md#kiểm-tra-cân-bằng).

## Ghi nhận nghiên cứu

Các câu hỏi chưa kiểm chứng bên dưới nói về Business Tour ở thời điểm khảo sát. Khi chơi MonoBar, áp dụng các quyết định ở trên.

### Đối chiếu với ván khảo sát ngày 17/12/2026

Các giá trị dưới đây thuộc bản đồ đã mở trong Business Tour 2.21.1. Phân biệt thiết lập có thể đổi trong Editor với kết quả đã quan sát trong trận.

| Mục | Bằng chứng dùng cho luật | Phần chưa kiểm tra trực tiếp |
|---|---|---|
| 03–08 · Double và đảo | [BT-01, E4–E5](research/BT-01-2026-12-17.md) bật tung thêm khi ra đôi, phạt ba lần đôi và thu thuê khi ở đảo. [Ô đảo](research/references/island.jpeg) hiện Jamming 3 và phí 200K. [BT-04, G2](research/BT-04-2026-12-17.md) ghi hai lần ví bot giảm đúng 200K khi ở đảo. | Chưa thấy bot chọn cách thoát. Chỉ số 3 chưa đủ để kết luận được thả miễn phí cuối lượt thứ ba. |
| 09 · Chance | [BT-03, C1–C3](research/BT-03-2026-12-17.md) ghi 59 dòng với 48 tên ở một ô, gồm Lost Island. Đã đọc mô tả giảm thuê và nhường thành phố. | Số dòng không cho biết xác suất rút. Chưa rút trực tiếp Lost Island. |
| 10–11 · Thời gian và tiền | [BT-01, E4](research/BT-01-2026-12-17.md) đặt 20 phút, vốn 2M và thưởng vòng 300K. [BT-02, K3](research/BT-02-2026-12-17.md) ghi ví tăng từ 700K lên 1M khi qua Start. [BT-04, G3](research/BT-04-2026-12-17.md) ghi ván tự thoát sau ba lần bỏ lỡ tung liên tiếp. | Đồng hồ trận không cho biết thời hạn của từng thao tác. Chưa thử dừng đúng Start. |
| 12–13 · Giao dịch | [BT-02, K1–K3](research/BT-02-2026-12-17.md) ghi Granada đến nhà cấp 3 có giá mua 210K, thuê 75K và giá mua lại 420K. Ở Lyon đã đối soát chuyển tiền thuê 510K giữa hai ví. | Chưa thực hiện giao dịch mua lại hoặc thanh lý. Ba mức giá ở Granada không cho biết bán tài sản khi thiếu tiền sẽ thu về bao nhiêu. |
| 14 · Kết thúc | [BT-01, E4](research/BT-01-2026-12-17.md) cho thấy cả Line, Triple và Resort Monopoly đều bật. | [BT-04, G3](research/BT-04-2026-12-17.md) kết thúc do tự thoát trước màn hình thắng thua. |

### Đối chiếu ngày 18/12/2026 với video 4 người và các nguồn bổ sung

[BT-06](research/BT-06-2026-12-18.md) và báo cáo Gemini cùng mô tả một ván Business Tour 2.20.1. Các mốc sau bổ sung bằng chứng cho luật đã chọn. Xem [phép tính và giới hạn](research/summary.md#đối-chiếu-bt-06).

- **03–08 · Double và đảo.** Lần đôi thứ ba đưa người chơi thẳng ra đảo (32:11). Road Home có thể giữ để dùng sau (06:36). Chưa rõ thời điểm tự thả và quyền tung thêm sau khi thoát bằng đôi.
- **09–11 · Chance, thời gian và tiền.** Happy Birthday thu 25K từ mỗi đối thủ còn chơi, tổng 50K (32:51–33:16). Ván này đặt 60 phút, vốn 2M và thưởng qua Start 300K. Chưa xác định thời hạn từng thao tác.
- **12 · Bất động sản.** Ở Venice (00:45), người chơi trả 140K tiền thuê rồi mới xét mua lại, khớp [trao đổi với nhà phát triển trên Steam](https://steamcommunity.com/app/397900/discussions/5/1745643248316330876/). [Báo giá trong Editor và Bot Test](research/BT-02-2026-12-17.md) cho thấy Granada dùng hệ số ×2, Bali ×1. Shield ghi rõ bảo vệ khỏi mua lại. Việc Hotel chặn mua lại mới có lời thoại hỗ trợ (34:04).
- **13 · Thanh lý.** Người chơi chọn bán nguyên ô Madrid để trả thuê (08:12–08:17). Giá chào bán London bằng vốn mua và xây 670K. Khi một người khác phá sản vì tiền thuê, chủ nợ nhận 838K và các ô trở về đất trống (33:16–33:36). Cần kiểm tra giá bán ô từng mua lại, cách bán tự động và phá sản do thuế hoặc Chance.
- **14 · Kết thúc.** Ván kết thúc khi người chơi hoàn tất bộ màu thứ ba (34:11–34:14). Cả ba bộ đều có hai ô. Đây là cơ sở để hiểu Triple Monopoly là đủ ba bộ màu hoàn chỉnh, kể cả bộ hai ô. Thuế 486K khớp 10% phần tài sản ngoài tiền mặt trên bảng kết quả (33:36–34:20). Cần kiểm tra cách định giá từng ô và trường hợp hòa khi hết giờ.

[Thông báo của Business Tour trên Steam](https://store.steampowered.com/news/posts/?appids=397900&enddate=1712820902&feed=steam_community_announcements) liệt kê năm điều kiện thắng ở mục 14. Riêng Triple Monopoly, thông báo ghi ba thành phố cùng màu, còn [hướng dẫn cộng đồng](https://steamcommunity.com/sharedfiles/filedetails/?id=2709808229) ghi ba bộ ba. Khi chơi thử, ưu tiên cách hiểu theo diễn biến BT-06 ở trên.

### Đối chiếu bổ sung ngày 18/12/2026

[BT-07](research/BT-07-2026-12-18.md) ghi nhận mua Resort thứ tư thắng ngay (59:17–59:28), Tokyo hiển thị giá thuê 9,9M khi đủ màu và giữ giải ×8 (1:30:31), dùng Road Home rồi đi ngay (1:26:14–1:26:40) và thắng khi đối thủ cuối cùng phá sản (1:34:54–1:35:06). Phép cộng với Festival, giá thanh lý sau mua lại và cách xử lý hòa là quyết định của MonoBar, chưa được xác minh trong các ván này.
