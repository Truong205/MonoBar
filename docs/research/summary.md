# Business Tour · Tổng hợp nghiên cứu cho MonoBar

[Điểm tiếp tục](../README.md) · [Phiếu khảo sát](business-tour.md) · [Sổ tham khảo UI/UX](BT-05-2026-12-17.md)

**17/12/2026 · Khảo sát trực tiếp bằng Computer Use.** Business Tour 2.21.1 trên Steam Windows, giao diện tiếng Anh, 1920 × 1080. Đã xem menu, Map Editor và chơi một phần Bot Test 1 đấu 1 với cấu hình có sẵn. Các số liệu chỉ mô tả bản đồ và đoạn trận đã quan sát.

**18/12/2026 · Đối chiếu báo cáo Gemini.** Các mốc và số dư trùng với [BT-06](BT-06-2026-12-18.md), ván 1 của video Business Tour #15, phiên bản 2.20.1. Chỉ tính một ván. Lần đối chiếu này dùng văn bản, ảnh Editor đã lưu và phép tính, chưa xem lại video.

## Điều đáng mang sang buổi thiết kế

**Bản đồ có thể cung cấp manh mối để bắt lời khai.** Trong trận thử, từ Chicago đi 5 tới Lyon khiến người chơi trả 510K, khoảng 42% tiền mặt lúc đó. Đi 4 sẽ tới Nice, đi 7 sẽ tới Chance. Nếu số khai có thể thay đổi điểm đến, người phản ứng có lý do để nhìn cả những ô người tung muốn tránh. Cần chơi thử để biết người thật có suy luận như vậy hay không.

**Giao diện có thể làm lộ đáp án.** Business Tour đánh dấu đích đến ngay trong lúc di chuyển. Khi thử cơ chế nói dối, có thể cho xem trước ô ứng với lời khai và giữ hiệu ứng gắn với số thật tới thời điểm được phép tiết lộ. Thử với hai lượt cùng lời khai để phát hiện dấu hiệu ngoài ý muốn.

## Bằng chứng theo chủ đề

| Biên bản | Đã xác minh hoặc quan sát | Giới hạn cần nhớ |
|---|---|---|
| [BT-01 · Map Editor](BT-01-2026-12-17.md) | Vào được từ menu. Bản đồ 32 ô, 4 góc, 3 Chance. Có thiết lập chung, tham số theo ô và Bot Test. | Chưa thử lưu, đổi đường đi hay xuất bản. |
| [BT-02 · Kinh tế](BT-02-2026-12-17.md) | Đối chiếu giá mua, thuê, mua lại và sổ tiền. Trả 50K tổ chức giải tại Beijing, tiền thuê 75K → 150K. | Chưa kiểm tra thời hạn tăng giá, giao dịch mua lại, thuế hoặc cân bằng dài hạn. |
| [BT-03 · Chance](BT-03-2026-12-17.md) | 59 dòng, 48 tên ở ô cạnh Rome. Có cả hiệu ứng giảm tiền thuê và nhường tài sản. Đã xem mô tả Start over sau khi gặp trong trận. | Chưa biết xác suất, ý nghĩa đầy đủ của chấm trạng thái hoặc cách xử lý mọi lá. |
| [BT-04 · Gameplay](BT-04-2026-12-17.md) | Quan sát tung, di chuyển, mua, trả thuê, qua vòng và lượt tung tiếp. Bot Test tự thoát sau ba lần bỏ lỡ tung. | Chưa có kết quả thắng thua, phá sản hoặc kiểm chứng trên nhiều máy. |
| [BT-05 · UI/UX](BT-05-2026-12-17.md) | Phân tích menu, bàn, vị trí thông tin, bảng mua, chọn mục tiêu và thẻ. Có bài thử cho ba vai trò. | Các phương án cho MonoBar chưa qua thử nghiệm người dùng. |
| [BT-06 · Ván 4 người](BT-06-2026-12-18.md) | Trả thuê trước khi xét mua lại, bán nguyên ô để trả nợ, phá sản và kết thúc khi đủ ba bộ màu. Ghi nhận 5 mặt thẻ Chance và 2 hiệu ứng gắn tên theo BT-03. | Chưa thấy hết giờ từng thao tác, bảng thoát đảo, thanh lý ô đã mua lại hay xử lý hòa. |

[Thư mục 24 ảnh tham khảo](references/) gồm toàn cảnh bàn, thuộc tính ô, danh mục và ví dụ thẻ. Dùng nội bộ khi nghiên cứu thiết kế. Các đoạn trận có tên tài khoản được ghi bằng sổ tiền và sơ đồ.

## Đối chiếu BT-06

Các mốc dưới đây tính từ đầu video. Khi dùng [biên bản gốc](BT-06-2026-12-18.md) để đề xuất luật, ưu tiên các giới hạn sau.

| Mốc | Kết quả đối chiếu | Giới hạn |
|---|---|---|
| 03:15–03:25, 08:12–08:17 | London tốn 910K − 240K = 670K và được **báo giá** bán 670K. Người chơi **bán Madrid** rồi trả thuê, còn 220K + 210K − 360K = 70K. Chủ đất có 45K + 360K = 405K. | Giá chào bán London bằng vốn đã bỏ ra. [BT-02](BT-02-2026-12-17.md) ghi giá mua Granada, chưa có giá mua Madrid để kiểm chứng tỷ lệ hoàn vốn của ô đã bán. |
| 16:48, 30:04, 34:04 | Mô tả Shield ghi chặn mua lại và một đòn tấn công. Người chơi nói Hong Kong đã có Hotel nên không mua được. | Chưa thấy thao tác mua lại bị game từ chối ở hai trường hợp này. |
| 19:28, 23:26–30:04 | Rome thu 3 960K = 440K × 9. Các nhãn sau đó phù hợp với ×11. Sydney có giá gốc 660K, đủ bộ màu và hiện 5,3M khi giữ giải. | Nếu giải ở Sydney là ×7 và không có hiệu ứng khác, cộng phần tăng cho 660K × (1 + 1 + 6) = 5,28M, nhân hệ số cho 9,24M. Cần xác nhận lần tổ chức và tiền thực thu trước khi chọn công thức hoặc kết luận về trần. |
| 24:38–27:36 | Giá thuê Granada tăng 75K → 150K. [Ảnh bàn BT-01](references/board.jpeg) cho thấy Granada, Seville và Madrid cùng màu. | Cần kiểm tra chủ sở hữu Madrid trong video trước khi kết luận chỉ cần Granada và Seville. |
| 33:16–33:36 | Khi SNAKE phá sản, hai ô trở về đất trống. Chủ nợ tăng 4 354 500 − 3 516 500 = 838 000. | Trừ 108K tiền mặt còn 730K suy ra từ chênh lệch ví. Chưa có giá thanh lý riêng của Venice và Hamburg để đối chiếu. |
| 33:36–34:20 | Thuế 486K bằng 10% của 6 603K − 1 743K = 4 860K. Mức 10% khớp [thiết lập Tax](references/tax.jpeg). | Phần tài sản ngoài tiền mặt được suy ra từ bảng kết quả. Cần cộng độc lập vốn từng ô để kiểm chứng cách định giá, nhất là ô từng mua lại. |
| 33:46–34:14 | Ván tiếp tục khi người chơi có London–Sydney và Hamburg–Berlin. Mua Osaka hoàn tất bộ Osaka–Tokyo và ván kết thúc. | Cả ba bộ đều có hai ô. Đây là bằng chứng mạnh cho cách hiểu Triple Monopoly theo số bộ hoàn chỉnh. Banner chỉ ghi MONOPOLY. |

**Cách thử hệ số thuê.** Chọn ô không có Festival, giữ nguyên cấp nhà và ghi giá thuê gốc. Khi đủ bộ màu, kiểm tra giá đã tăng gấp đôi rồi tổ chức giải đầu tiên của ván (×2) tại đó. Với giá gốc 75K, cộng phần tăng cho 225K, nhân hai hệ số cho 300K. Đối chiếu số tiền chuyển giữa hai ví khi đối thủ trả đủ và không dùng thẻ.

## Câu hỏi tại thời điểm khảo sát ngày 17/12/2026

Đây là lịch sử thảo luận. Xem [luật hiện hành và các điểm còn mở](../rules.md) trước khi sử dụng. Ví dụ, phương án thưởng Chance khi bắt đúng bên dưới đã được thay thế bằng quyền chọn một trong ba số, kể cả số vừa khai gian. Tên thành phố trong biên bản thuộc Business Tour. Ví dụ tương ứng của MonoBar bắt đầu ở Đà Lạt.

1. **Hệ quả lời khai.** Ở mỗi nhánh Skip, Liar đúng và Liar sai, số nào quyết định đích đến? Thử giải cùng tình huống Chicago. Nếu cả ba nhánh dẫn tới cùng khoản thuê, cần tìm động cơ khai gian nằm ở đâu.
2. **Thông tin.** Người phản ứng thấy lời khai, điểm đến dự kiến hay cả các phương án khác? Sau Skip có lộ số thật không? Ai được biết những gì khi hết giờ?
3. **Chance.** Ý tưởng ban đầu thưởng cho người bắt đúng hoặc người bị nghi oan. Có dùng chung bộ bài với ô ngẫu nhiên không? So sánh cảm nhận công bằng khi bắt đúng mà phải nhường tài sản và khi được giảm tiền thuê.
4. **Nhịp lượt.** Giải quyết Chance trước hay sau khi xử lý ô? Nếu được tung thêm, ai phản ứng? Khi một người không thao tác, đến lúc nào quyền đi tiếp được chuyển?

**Bài thử đề xuất lúc khảo sát.** Thử ba nhánh bằng giấy ở cùng số dư và cùng lời khai. Ghi người nhận Chance, số tiền thay đổi, dữ liệu mỗi người được biết và lượt tiếp theo. Xem [điểm tiếp tục](../README.md) để biết việc cần làm hiện nay.
