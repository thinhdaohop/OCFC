# Ocean City FC (OCFC) – app quỹ CLB

**Đọc `PROGRESS.md` trước khi làm bất cứ việc gì.** Trong đó có quy định quỹ, tiến độ và việc còn mở.

- App tĩnh (GitHub Pages): `index.html`, `app.js`, `app.css`, `config.js`. Mỗi lần sửa thì tăng số `?v=N` để xoá cache.
- Backend: Google Apps Script `apps-script/Code.gs`, gắn với sheet "QUỸ OCEAN CITY FC 2026" (id 1bbEhGT3etBvhWXpqAisyXogigIy_c6QskqgVEu1vIWw).
  Sửa code xong thì tạo Google Doc mới "CODE APPS SCRIPT - QUY OCFC 2026 vN" trong thư mục Drive 1Vh0LcATdDKuD67begl8HXZ58h6ml-Qj4. Người dùng chép từ đó vào Apps Script và Deploy → New version.
- Poster cầu thủ: `tools/poster/gen2.py` (HTML) + `shot2.js` (Playwright). Ảnh gốc lấy từ cột "Ảnh đại diện" (tab HỒ SƠ, giá trị là Drive file id); tách nền bằng rembg `isnet-general-use`. Poster đã xuất nằm ở Drive, thư mục 1EcrMxKJPXFR856AD8u2MVAASxz4KZwQB.
- OCFC và ELP (repo elp-app) là 2 hệ thống riêng, không sửa chung.
- Không ghi token/secret vào repo hay chat.
- Trả lời người dùng bằng tiếng Việt, ngắn gọn.
- Xong việc thì cập nhật `PROGRESS.md` và push.
