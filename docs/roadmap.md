# Lộ trình phát triển MonoBar

[Điểm tiếp tục và phạm vi hiện tại](README.md)

Đây là kế hoạch đề xuất. Mỗi giai đoạn có một kết quả cần kiểm tra. Khi thử nghiệm bác bỏ giả thuyết, quay lại bước liên quan và ghi lý do. Chỉ ước lượng thời gian triển khai sau khi biết phạm vi bản chơi thử, số người tham gia và công nghệ.

## 00 · Chuẩn bị

- Xác định câu hỏi nghiên cứu, giới hạn thao tác và cách lưu bằng chứng.
- **Hoàn thành khi** có thể bắt đầu [BT-01](research/business-tour.md) với sự đồng ý của chủ dự án về Computer Use. Khả năng truy cập Map Editor là điều cần xác minh trong phiên đầu.

## 01 · Research & Discovery

- Khảo sát Business Tour theo [các phiên BT-01 đến BT-05](research/business-tour.md). Ghi dữ liệu gốc trước khi diễn giải.
- Tổng hợp điều học được, điều chưa biết, giả thuyết cho MonoBar và cách kiểm tra từng giả thuyết. Tách tác động của luật, bố cục bản đồ và cách giao diện truyền đạt thông tin.
- **Hoàn thành khi** cả năm chủ đề có bằng chứng hoặc giới hạn cụ thể, mỗi nhận định chính truy được nguồn và đã xác định câu hỏi cần chủ dự án quyết định.

## 02 · Thiết kế luật chơi

- Cùng chủ dự án viết GDD v0.1, tức tài liệu mô tả luật dùng cho chơi thử. Mô tả lượt chơi, quyền hành động, thông tin công khai và riêng tư, di chuyển, giao dịch, Chance, phá sản và kết thúc trận.
- Lập bảng cho ba nhánh **Skip**, **Liar đúng**, **Liar sai**. Mỗi nhánh ghi ai biết gì, số dùng để di chuyển, ai nhận Chance, lúc nào xử lý ô và ai đi tiếp. Ghi riêng trường hợp hết giờ.
- **Hoàn thành khi** hai người đọc luật có thể xử lý cùng một lượt mẫu và đi đến cùng kết quả. Ghi những biến thể còn tranh luận để thử ở bước 03.

## 03 · Chơi thử trên giấy và cân bằng ban đầu

- Dùng bản đồ nhỏ, thẻ giấy và bảng tính. Chạy lại cùng tình huống với các cách chơi khác nhau, gồm luôn Skip, luôn Liar và quyết định theo lợi ích tại ô đích.
- Ghi số lượt, số lần nói dối, số lần bắt, số lần bắt đúng, Chance được cấp, biến động tài sản và thời gian chờ. Tách tỷ lệ bắt đúng trên số lần bắt khỏi tỷ lệ nói dối trên số lượt có lựa chọn.
- Hỏi người chơi lý do họ nghi ngờ. Kiểm tra thông đồng để kiếm Chance, lợi thế người dẫn đầu và cơ hội lật ngược tình thế.
- **Hoàn thành khi** có biên bản chơi thử, biết tình huống nào tạo lựa chọn có ý nghĩa và đã xử lý hoặc lên lịch thử lại chiến thuật áp đảo. Chưa đủ bằng chứng thì quay lại 02.

## 04 · Thiết kế UI/UX

- Dựng wireframe từ phòng chờ tới kết quả trận. Đối chiếu ba góc nhìn trong cùng lượt gồm người tung, người phản ứng và người đang chờ.
- **Hoàn thành khi** người thử xác định được ai đang hành động, họ được biết gì và vì sao Chance được trao. Đo cả thời gian chờ và các lần hiểu sai.

## 05 · Thiết kế kỹ thuật và chốt phạm vi bản đầu

- Chốt với chủ dự án thiết bị mục tiêu, số người, thời lượng, tính năng bắt buộc và những gì có thể hoãn. Đánh giá riêng nhu cầu tự xây Map Editor.
- So sánh dự án GitHub, kiến trúc, giấy phép, chi phí vận hành và trade-off. Mô tả nơi lưu kết quả thật, cách lọc dữ liệu cho từng người, thứ tự hành động, hết giờ và kết nối lại.
- **Hoàn thành khi** chủ dự án đã chọn phạm vi, công nghệ và đồng ý bắt đầu code. Có kế hoạch kiểm thử cho các rủi ro chính.

## 06 · Prototype gameplay

- Triển khai một trận tối giản với luật đã thống nhất. Tách tình huống kiểm thử khỏi kết quả ngẫu nhiên để có thể tái hiện lỗi.
- **Hoàn thành khi** chơi được từ đầu tới cuối, kiểm tra được ba nhánh phản ứng, các giao dịch tiền, quyền sở hữu và điều kiện thắng.

## 07 · Multiplayer

- Kết nối các phiên người chơi độc lập trong cùng phòng. Xử lý lượt, hành động trùng, hết giờ, mất kết nối và quay lại.
- **Hoàn thành khi** các bên đồng nhất về trạng thái công khai, dữ liệu riêng vẫn đúng quyền sau kết nối lại và một hành động gửi lặp không trao Chance hai lần. Kiểm tra cả dữ liệu truyền tới người chơi.

## 08 · Nội dung và trải nghiệm

- Hoàn thiện bản đồ, Chance, tài sản, hướng dẫn và phản hồi hình ảnh, âm thanh trong phạm vi đã duyệt.
- **Hoàn thành khi** từng ô và từng Chance trong bản đầu có mô tả, tình huống kiểm thử và kết quả khớp luật. Kiểm tra khả năng đọc trên thiết bị mục tiêu.

## 09 · Playtest và điều chỉnh

- Mời nhóm thử phù hợp, ghi phiên bản luật, cấu hình và kết quả. So sánh với số liệu bước 03, ghi cả cảm nhận công bằng và ý định chơi lại.
- **Hoàn thành khi** đã đánh giá theo mục tiêu đặt trước buổi thử, kiểm tra lại lỗi nghiêm trọng và có quyết định phát hành hoặc tiếp tục chỉnh.

## 10 · Chuẩn bị phát hành

- Kiểm thử tải dự kiến, mạng yếu, trình duyệt, giám sát lỗi và phương án quay lại phiên bản ổn định. Kiểm tra khôi phục dữ liệu nếu có lưu trữ lâu dài.
- **Hoàn thành khi** chạy thử thành công trên môi trường thử nghiệm, có phương án xử lý sự cố và chủ dự án duyệt phát hành.

## 11 · Vận hành

- Sau mỗi bản phát hành, đối chiếu lỗi, thời lượng trận, tỷ lệ rời trận và phản hồi. Chọn thay đổi tiếp theo theo bằng chứng.
- **Kết thúc mỗi vòng khi** có kết luận về tác động của thay đổi, nhật ký phiên bản và ưu tiên tiếp theo.
