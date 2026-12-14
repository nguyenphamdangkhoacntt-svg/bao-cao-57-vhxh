# Hướng dẫn lưu số liệu chung trên Google Sheet

Trang nhập liệu trên GitHub Pages chỉ là giao diện. Để cả phòng dùng chung một bộ số liệu, cần tạo một Google Sheet kèm một đoạn Apps Script làm "cổng lưu trữ". Người quản lý làm một lần (khoảng 10 phút), các cán bộ khác chỉ cần nhập địa chỉ và mã truy cập.

## Bước 1. Tạo Google Sheet

1. Vào https://sheets.google.com, tạo bảng tính mới, đặt tên ví dụ **Báo cáo NQ57 – VHXH**.
2. Nên dùng tài khoản Google của cơ quan hoặc tài khoản sẽ quản lý lâu dài.

## Bước 2. Dán mã Apps Script

1. Trong Google Sheet, chọn **Tiện ích mở rộng → Apps Script**.
2. Xóa hết nội dung có sẵn trong file `Code.gs`, dán toàn bộ nội dung file [`apps-script/Code.gs`](apps-script/Code.gs).
3. Sửa dòng `const MA_TRUY_CAP = 'doi-ma-nay';` thành một mã khó đoán, ví dụ `vhxh-7Kp2-xq94`. **Không** đưa mã này lên GitHub.
4. Bấm biểu tượng **Lưu**.

## Bước 3. Triển khai thành ứng dụng web

1. Bấm **Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)**.
2. Bấm biểu tượng bánh răng, chọn **Ứng dụng web (Web app)**.
3. Điền:
   - **Thực thi với tư cách (Execute as):** Tôi (Me)
   - **Người có quyền truy cập (Who has access):** Bất kỳ ai (Anyone)
4. Bấm **Triển khai**, cấp quyền khi Google hỏi (chọn tài khoản → Nâng cao → Đi tới dự án → Cho phép).
5. Sao chép **URL ứng dụng web**, có dạng `https://script.google.com/macros/s/.../exec`.

## Bước 4. Kết nối trang nhập liệu

1. Mở trang nhập liệu, bấm nút **Lưu trữ** ở góc trên.
2. Dán URL ứng dụng web và mã truy cập, bấm **Kiểm tra và kết nối**.
3. Mỗi máy, mỗi trình duyệt nhập một lần; lần sau trang tự nhớ.

Địa chỉ Web App của phòng đã được gắn sẵn trong `index.html` (dòng `const SHEET_URL=...`), nên cán bộ chỉ cần nhập mã truy cập. Nếu tạo lại Web App với URL mới thì sửa dòng này.

## Số liệu nằm ở đâu

Trong Google Sheet sẽ có trang tính **DuLieu**, mỗi dòng là một bảng của một kỳ báo cáo (ví dụ khóa `2026-12_b22`), cột *Dữ liệu (JSON)* chứa số liệu, cột *Cập nhật lúc* ghi thời điểm lưu gần nhất. Không sửa tay trang tính này. Muốn khôi phục bản cũ, dùng **Tệp → Nhật ký phiên bản** của Google Sheet.

## Lưu ý

- Ai có cả URL và mã truy cập đều đọc, ghi được số liệu. Khi có người chuyển công tác, đổi `MA_TRUY_CAP` rồi **Triển khai → Quản lý triển khai → Chỉnh sửa → Phiên bản mới**.
- Sau khi sửa `Code.gs`, phải tạo **phiên bản mới** của triển khai thì thay đổi mới có hiệu lực (URL giữ nguyên).
- Hai người cùng sửa **một bảng** cùng lúc thì bản lưu sau ghi đè bản trước; nên phân công mỗi người phụ trách các bảng khác nhau.
- Chỉ nhập số liệu tổng hợp, không nhập danh sách cá nhân.
