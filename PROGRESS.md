# TIẾN ĐỘ – APP QUỸ OCEAN CITY FC 2026

_Cập nhật: 03/12/2026_

## 1. Tổng quan hệ thống
| Thành phần | Thông tin |
|---|---|
| App (PWA) | https://thinhdaohop.github.io/OCFC/ · repo riêng https://github.com/thinhdaohop/ocfc (ELP ở repo `elp-app`, không dùng chung) |
| File quỹ | Google Sheet "QUỸ OCEAN CITY FC 2026" |
| Apps Script | Code mới nhất **v16**: https://docs.google.com/document/d/1d39lR-v5WsncSad8-TCyxp8y4DfH8CuSwbXIe2eh1SY/edit |
| Bot ngân hàng | MacroDroid (nhân bản từ macro ELP) → POST biến động BIDV về /exec |
| Zalo bot | Đã thêm vào nhóm, có ZALO_CHAT_ID |
| Màu / logo | Deep Ocean Blue #0A2E52 · Aqua Teal #1CA39E · Ivory #F8F8F1 · logo có chữ (`logo-full.png`) |

## 2. Quy định đã cài
- **Quỹ CLB theo quý:** TV 1,5tr/quý · GK/SV 500k/quý. Quý: T12–T2, T3–T5, T6–T8, T9–T11.
- **Phí giải Cúp Tứ Hùng YMY Mùa Ấm 2026:** TV 1tr · GK/SV 500k.
- **Tiền về:** trừ phí giải trước. Nội dung chỉ ghi "quỹ" và đúng bội số phí quý thì vào thẳng quỹ. Phần dư ghi "quỹ đóng dần".
- **Phạt:** thi đấu/thẻ = 0đ; vi phạm nội quy = 50k/lần.
- **Lịch:** đá Chủ nhật, check-in 14:00–14:15:59, bóng lăn 14:30. Mở vote thứ Hai 10:00, khoá vote thứ Bảy 21:00.
- **Admin:** Đào Hợp Thịnh (Thủ quỹ, Phụ trách Đội), Nguyễn Đức Thắng (Phụ trách Đội).
- **Đội trưởng** Nguyễn Đức Thắng · **Đội phó** Đào Hợp Thịnh.
- **Số áo:** không trùng, app chặn khi ghi số đã có người dùng.

## 3. Tính năng đã làm
- [x] Clone toàn bộ tính năng của ELP sang OCFC (đổi thương hiệu, ví quỹ theo quý, QR phí giải "PHI GIAI").
- [x] Ảnh đại diện: cắt 3:4, kéo/zoom được, lưu vào Drive (cột "Ảnh đại diện" ở HỒ SƠ).
- [x] Kiểm tra trùng số áo trên app và trong Apps Script.
- [x] Danh sách đăng ký thi đấu: xem trong app và xuất PDF A4. Có logo, tiêu đề, dòng ĐT/ĐP căn phải, badge "C", nền ivory, viền xanh. Trang 1 có 12 người, các trang sau 16 người. Lọc theo cột "Đăng ký" ở PHÍ GIẢI.
- [x] PDF v16 chuyển sang `Slides.batchUpdate`, sửa lỗi quá 6 phút làm mất người (file cũ chỉ có 21/23).
- [x] Poster cho 23 cầu thủ (03/12: làm lại 4 poster Văn Trường, Xuân Vũ, Nam, Thoại bằng ảnh mới), kèm ảnh tổng hợp (`/home/user/OCFC-poster-23-cau-thu.zip`, `/home/user/OCFC-poster-tong-hop.jpg`).
- [x] Đối soát sổ với sao kê: thu 19.750.000 · chi 7.040.000 · **dư 12.710.000**.
- [x] Thêm thành viên mới **Đỗ Việt Minh Khôi** (SV, số áo 15 — đổi với Phạm Văn Tùng, Tùng nhận 26 — đăng ký đá giải, phí giải 500k chưa đóng). Danh sách giải hiện có **24 người**.

## 4. Việc còn mở
| # | Việc | Ai làm |
|---|---|---|
| 1 | Dán code **v16** vào Apps Script → Deploy → New version, chạy lại `xemThuPdfDangKy` và kiểm tra PDF đủ 24 người | Thịnh |
| 2 | Xác nhận tên đúng: "Đỗ Việt Minh Khôi" (theo form) hay "Nguyễn Minh Khôi" | Thịnh |
| 3 | Minh Khôi đăng nhập app, đặt PIN, up ảnh rõ mặt, đóng 500k phí giải | Minh Khôi |
| 4 | Làm poster cho Minh Khôi khi đã có ảnh (cho đủ bộ 24 người) | Claude |
| 5 | Ghi khoản 10k chuyển thử macro vào "Khoản thu khác" (nếu muốn) | Thịnh |

## 5. Lưu ý vận hành
- Không chia sẻ SECRET_TOKEN và link macro.
- Không xoá hoặc đổi tên file mẫu Slides "OCFC_Mau_A4_DanhSachDangKy (KHÔNG XOÁ)".
- Mỗi lần sửa code Apps Script phải **Deploy → Manage deployments → New version** thì app mới nhận code mới.
- OCFC và ELP là 2 hệ thống riêng, không cập nhật chung.
