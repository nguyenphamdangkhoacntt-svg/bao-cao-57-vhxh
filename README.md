# Nhập liệu báo cáo Nghị quyết 57 – Phòng Văn hóa - Xã hội

Trang web tĩnh (một file `index.html`) để cán bộ Phòng Văn hóa - Xã hội nhập số liệu các bảng phụ lục báo cáo tháng triển khai Nghị quyết 57-NQ/TW được phân công.

## Các bảng

- Đề án 06: Bảng 2.2 (dòng 4, 5, 6: chi trả không dùng tiền mặt)
- Cơ sở dữ liệu: Bảng 3.1 (Bảo trợ xã hội; thêm dòng khi phát sinh cơ sở dữ liệu khác)
- Hạ tầng, hệ thống: Bảng 3.2 (theo quý), Bảng 3.3
- Tổ Công nghệ số: Phụ lục 02B, mô hình tiêu biểu, khó khăn vướng mắc
- KHCN, kinh phí: bài toán lớn (Phụ lục 04), Bảng 5.1 dự toán và giải ngân
- Nhân lực CĐS: Bảng 6.2 (theo quý)

`du-lieu-mau/YYYY-MM.json`: số liệu lấy từ báo cáo đã có; trang tự nạp vào những bảng chưa từng lưu của kỳ đó.

## Sử dụng

Mở `index.html` bằng trình duyệt, hoặc bật GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root).

## Lưu trữ

- **Google Sheet (dùng chung cả phòng):** làm theo [HUONG_DAN_GOOGLE_SHEET.md](HUONG_DAN_GOOGLE_SHEET.md), mã máy chủ ở [apps-script/Code.gs](apps-script/Code.gs).
- **Chưa kết nối:** số liệu lưu trong trình duyệt của từng máy (localStorage), không chia sẻ giữa các máy.
