# Ngân hàng câu hỏi gốc

Ngân hàng do Góc học của bé tự soạn. Nội dung bám theo mục lục sách Kết nối tri thức với cuộc sống, nhưng không chép câu hỏi, bài đọc hay đề thi nào từ sách, trang web hoặc bộ dữ liệu khác.

## Đang có

| Lớp | Môn | Số câu | Mức 1 / 2 / 3 | Ghi chú |
|---|---|---|---|---|
| 3 | Toán | 280 | 86 / 99 / 95 | 63 dạng bài, nhiều bài toán có lời văn hai, ba bước |
| 3 | Tiếng Việt | 137 | 38 / 61 / 38 | 16 bài đọc mới viết (mỗi chủ điểm hai bài), luyện từ và câu, đặt câu hỏi cho bộ phận câu, chính tả |

Các mức theo Thông tư 27/2020: mức 1 là nhận biết, mức 2 là hiểu và kết nối, mức 3 là vận dụng.

## Cách app dùng ngân hàng

- **Bài học:** mỗi bài trong mục lục có bộ tạo đề (ví dụ `add3`). Nếu ngân hàng có chủ đề trùng tên, câu gốc được trộn với câu do máy tạo.
  - Với Tiếng Việt, bài thuộc chủ điểm N nhận câu luyện từ và câu của chủ điểm đó (`tvN`).
  - Bài "Luyện đọc hiểu" của chủ điểm N nhận bài đọc mới (`tvdhN`).
- **Thi thử:** đề ghép theo tỉ lệ khoảng 50% mức 1, 30% mức 2 và 20% mức 3, xếp từ dễ đến khó.
  - Câu mức 1 lấy từ ngân hàng và từ bộ tạo đề.
  - Đề Tiếng Việt mở đầu bằng một bài đọc kèm 5 câu hỏi, sau đó đến luyện từ và câu.
  - Mỗi câu có nhãn "Mức 1/2/3".
- **Tải file:** `bank3.js` được tải ngầm nên không làm chậm lúc mở app.

## Thêm hoặc sửa câu

1. Sửa file trong `content-src/`:
   - Toán: `bank3_toan.py`, mỗi câu là một lệnh `q(chủ đề, mức, đề, đáp án, các bước, biểu thức kiểm tra, opts=[...])`.
   - Tiếng Việt: `bank3_tv.py`. Bài đọc khai báo bằng `passage(...)` (một chủ điểm có thể có nhiều bài; mỗi bài cần ít nhất 5 câu), câu hỏi khai báo bằng `q(..., read=True)` nếu dựa vào bài đọc vừa khai báo ngay trên, hoặc `skill='...'` nếu là câu luyện từ và câu.
   - "Chủ đề" phải là tên bộ tạo đề có trong mục lục, ví dụ `add3` hoặc `tv5`.
2. Chạy `python3 content-src/build_bank.py`. Script dừng với lỗi nếu gặp một trong các trường hợp:
   - đáp án Toán không khớp biểu thức kiểm tra;
   - đáp án không nằm trong các lựa chọn;
   - câu hỏi bị trùng;
   - thiếu bước giải.
3. Chạy `npx vitest run`. Test kiểm tra mọi chủ đề đều gắn được vào một bài và đề thi thử ghép đủ câu.
4. Để thêm lớp khác, tạo `bank<lớp>_*.py`, thêm lớp đó vào hằng `BANKS` trong `src/legacy/08-lessons.js`, rồi cho `build_bank.py` xuất thêm lớp đó.
