# Phối hợp giữa chủ dự án, Codex và Gemini Neon

[Điểm tiếp tục](README.md) · [Lộ trình](roadmap.md)

## Phân công đề xuất

| Vai trò | Việc phụ trách | Đầu ra |
|---|---|---|
| Chủ dự án | Xác định mục tiêu và quyết định các phương án còn tranh luận | Quyết định về luật, phạm vi, công nghệ và phát hành |
| Codex | Điều phối phiên, khảo sát khi được phép, đối chiếu bằng chứng và tổng hợp | Biên bản, tài liệu chính, trạng thái phiên sau |
| Gemini Neon | Phản biện độc lập, tìm giả định ngầm, đề xuất phản ví dụ và cách kiểm chứng | Một bản nhận xét riêng cho từng nhiệm vụ |

Đây là cách chia việc ban đầu. Có thể đổi người phụ trách từng nhiệm vụ. Mỗi file chỉ có một người sửa tại một thời điểm.

## Cách bàn giao

1. Người điều phối ghi mã nhiệm vụ, đầu vào, câu hỏi, giới hạn, file đầu ra và tiêu chí hoàn thành. Chỉ giao tài liệu cần thiết.
2. Nếu cả hai agent có quyền đọc cùng thư mục, agent phản biện ghi kết quả vào file riêng. Nếu chỉ dùng được giao diện chat, chủ dự án có thể chuyển phần giao việc và trích đoạn cần thiết, rồi đưa phản hồi về phiên tổng hợp.
3. Người tổng hợp đối chiếu từng nhận xét với tài liệu gốc. Ghi lại nhận xét được tiếp thu, điểm cần thử và lý do giữ nguyên nếu có. Khi ý kiến trái nhau, tìm bằng chứng hoặc trình bày lựa chọn để chủ dự án quyết định.
4. Cập nhật [điểm tiếp tục](README.md) sau khi kiểm tra. Việc tạo phiếu chưa có nghĩa là agent khác đã nhận hoặc hoàn thành việc.

## Phiếu G-01 · Phản biện kế hoạch khảo sát

**Trạng thái:** đã soạn, chưa gửi. Có thể dùng nguyên văn đoạn dưới khi muốn bắt đầu phối hợp.

> Bạn là người phản biện độc lập cho MonoBar, một web game multiplayer đang ở bước chuẩn bị nghiên cứu. Hãy đọc `docs/README.md` và `docs/research/business-tour.md` hoặc các trích đoạn được cung cấp.  
> Tìm tối đa 5 điểm mà kế hoạch có thể bỏ sót dữ liệu cần cho cơ chế một kết quả thật, hai kết quả giả và quyền Skip/Liar của người kế tiếp. Ưu tiên thông tin ở ô đích, thời gian phản ứng và cách phân biệt hiệu ứng Chance với giao dịch trên bàn cờ.  
> Với mỗi điểm, ghi mục tài liệu liên quan, tình huống cụ thể, dữ liệu cần quan sát và tiêu chí kiểm chứng. Phân biệt giả thuyết cho MonoBar với thông tin đã xác minh về Business Tour.  
> Chỉ trả lời trong chat hoặc ghi vào `docs/review-G-01.md` nếu có quyền ghi trong project. Không sửa tài liệu gốc, không mở game, không viết code, không chốt luật hoặc công nghệ.

**Cách kiểm tra kết quả:** mỗi nhận xét phải dẫn tới một quan sát có thể thực hiện hoặc một câu hỏi thiết kế cần tách riêng. Loại bỏ ý trùng và mọi khẳng định về game thiếu nguồn trước khi tổng hợp.
