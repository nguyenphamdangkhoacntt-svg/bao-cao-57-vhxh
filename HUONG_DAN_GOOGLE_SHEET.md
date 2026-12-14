# Hướng dẫn lưu số liệu chung trên Google Sheet

Trang nhập liệu trên GitHub Pages lưu thẳng số liệu vào Google Sheet của phòng. Cán bộ chỉ cần mở link và nhập, không phải cài đặt gì.

## Cập nhật mã Apps Script (người quản lý, làm một lần)

1. Mở Google Sheet của phòng → **Tiện ích mở rộng → Apps Script**.
2. Xóa hết nội dung `Code.gs`, dán toàn bộ file [`apps-script/Code.gs`](apps-script/Code.gs) mới nhất, bấm **Lưu**.
3. Bấm **Triển khai → Quản lý triển khai** → biểu tượng bút chì → ở ô **Phiên bản** chọn **Phiên bản mới** → **Triển khai**. URL giữ nguyên, không phải sửa trang.

Nếu chưa từng triển khai: **Triển khai → Tùy chọn triển khai mới → Ứng dụng web**, *Thực thi: Tôi*, *Ai có quyền: Bất kỳ ai*, rồi gắn URL vào dòng `const SHEET_URL=...` trong `index.html`.

## Xem và tải số liệu

- Mỗi kỳ có một trang tính **Tháng MM-YYYY** trình bày đủ các bảng, tự cập nhật mỗi khi cán bộ lưu.
- Cần file Excel: mở trang tính của tháng → **Tệp → Tải xuống → Microsoft Excel (.xlsx)**.
- Trang tính **DuLieu** là dữ liệu gốc của trang web. Không sửa tay trang này.
- Lỡ nhập sai: **Tệp → Nhật ký phiên bản** để lấy lại bản cũ.

## Mã truy cập (tùy chọn)

Mặc định `MA_TRUY_CAP = ''`: ai có link trang đều nhập được. Muốn chặn người ngoài, ghi mã vào dòng này và triển khai phiên bản mới; khi đó mỗi máy phải nhập mã một lần qua nút **Lưu trữ**.

## Lưu ý

- Hai người cùng sửa **một bảng** cùng lúc thì bản lưu sau ghi đè bản trước; mỗi người nên phụ trách các bảng khác nhau.
- Chỉ nhập số liệu tổng hợp, không nhập danh sách cá nhân.
