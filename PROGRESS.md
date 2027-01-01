# TIẾN ĐỘ – APP QUỸ OCEAN CITY FC 2026

_Cập nhật: 15/12/2026_

## 1. Tổng quan hệ thống
| Thành phần | Thông tin |
|---|---|
| App (PWA) | https://thinhdaohop.github.io/OCFC/ · repo riêng https://github.com/thinhdaohop/ocfc (ELP ở repo `elp-app`, không dùng chung) |
| File quỹ | Google Sheet "QUỸ OCEAN CITY FC 2026" |
| Apps Script | Code mới nhất **v27** (v26 đã deploy 15/12; v27 chờ dán + Deploy): https://docs.google.com/document/d/1lApcz6YrNEq8h7ls2Pr9W7rygOXANoiCqmycq-8fYeE/edit (v27b) |
| Bot ngân hàng | MacroDroid (nhân bản từ macro ELP) → POST biến động BIDV về /exec |
| Zalo bot | Đã thêm vào nhóm, có ZALO_CHAT_ID |
| Màu / logo | Deep Ocean Blue #0A2E52 · Aqua Teal #1CA39E · Ivory #F8F8F1 · logo có chữ (`logo-full.png`) |

## 2. Quy định đã cài
- **Quỹ CLB theo quý:** TV 1,5tr/quý · GK/SV 500k/quý. Quý: T12–T2, T3–T5, T6–T8, T9–T11.
- **Phí giải Cúp Tứ Hùng YMY Mùa Ấm 2026:** TV 1tr · GK/SV 500k, **đã gồm áo đấu 220k**. Chỉ người có "x" ở cột Đăng ký (PHÍ GIẢI) mới phải đóng.
- **Quỹ thiện nguyện – ví riêng (v26):** ủng hộ trẻ em vùng cao Yên Minh, Tuyên Quang. ND chuyển khoản (thu hoặc chi) có **"thiện nguyện" / "ủng hộ"** → tab **QUỸ THIỆN NGUYỆN** (cùng cấu trúc QUỸ GIẢI, C4 = số dư), không vào Quỹ CLB / Quỹ giải, xét trước mọi quy tắc khác (kể cả có tên thành viên). "Tài trợ" vẫn là tài trợ CLB. Số dư TK = Quỹ CLB + Quỹ giải + Quỹ thiện nguyện.
- **Quỹ giải tách riêng (v17):** tab **QUỸ GIẢI** là sổ thu/chi riêng của giải. Số dư tài khoản = Quỹ CLB (T12-THU CHI) + Quỹ giải (QUỸ GIẢI!C4). Quyết toán giải: dư thì hoàn, thiếu thì thu thêm, chia theo tỷ lệ phí (TV 2 phần, GK/SV 1 phần) – cột J, K tab PHÍ GIẢI (tạm tính). Sổ âm = Quỹ CLB ứng trước.
- **Áo đấu:** 32 bộ × 220k = 7.040.000 (Quỹ CLB trả trước). 23 áo của cầu thủ giải → Quỹ giải hoàn lại Quỹ CLB 5.060.000 (bút toán nội bộ). 9 áo dự phòng + cờ, băng đeo tay, áo bib → Quỹ CLB.
- **TYPE (tab 2026 cột C, v21):** Player · Stu · **Guest**. Guest = đối tượng tham gia ngắn hạn (thử việc, khách mời, chỉ đá giải): không trạng thái, không đóng quỹ, không điểm danh/vote/check-in; đăng ký giải/giao hữu thì tính phí tại đó. Mức quỹ/phí giải GK lấy từ **Vị trí đá = GK** (HỒ SƠ), không còn GK trong TYPE.
- **Trạng thái tab 2026:** Active / Inactive / Left (chỉ cho Player, Stu). Chỉ admin đổi (form thành viên). Đá giải hay không là thuộc tính riêng (cột Đăng ký ở PHÍ GIẢI).
- **Vị trí đá (HỒ SƠ):** GK / DF / MF / FW. Cột "Loại" HỒ SƠ đã bỏ (gộp vào TYPE).
- **GK = SV** ở giải và giao hữu (cùng được giảm). Chỉ quỹ CLB có mức riêng.
- **Tiền về:** trừ phí giải trước (chỉ người đã đăng ký giải). Nội dung chỉ ghi "quỹ" và đúng bội số phí quý thì vào thẳng quỹ. Phần dư ghi "quỹ đóng dần".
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
- [x] Thêm thành viên mới **Đỗ Việt Minh Khôi** (SV, số áo 15 — đổi với Phạm Văn Tùng, Tùng nhận 26 — đăng ký đá giải, phí giải 500k chưa đóng).
- [x] 04/12: Thêm 2 TV mới từ form ĐĂNG KÝ: **Nguyễn Đình Dương** (Player, DF, size L, **số 31**) và **Mừng Vũ** (Player, MF, size XL, **số 1**). Chưa đăng ký giải. Đổi số: Nguyễn Mạnh Cường 1 → 20, Nguyễn Tuấn Anh bỏ số 31 (chờ chọn số mới). Phạm Văn Tâm quay lại Active (bỏ ngày rời). **Cả 35 người Active**.
- [x] 05/12 20:35: **Nguyễn Văn Trường (Trường Béo) CK 220k** từ TK VCB 1054966307 chủ TK NGUYEN VAN HAI – bot (code cũ) nhận nhầm Minh Tiến/Thịnh suy/Đức Tài → ghi tay QUỸ GIẢI "Phí giải" + PHÍ GIẢI (Trường đã đóng 220k/1tr). STK 1054966307 → Nguyễn Văn Trường đã lưu ở STK ĐỐI CHIẾU (đánh dấu xác nhận). **v24**: bỏ đuôi "toi <STK> DAO HOP THINH tai BIDV" khi dò tên (VCB ghi tên chủ TK quỹ ở cuối); bí danh "truong beo".
- [x] 07/12: **v25 + app ?v=20 (css v15) – Giải ngoài đầy đủ**: mỗi giải ngoài có 👥 DS đăng ký thi đấu (giải GN261205 = `GIAI.maGiai` lấy cột Đăng ký=x tab PHÍ GIẢI, mẫu số `GIAI.tongTV`=32 → 25/32 = 78%), 🛡️ Đội tham dự (tên, logo, bảng – tab ĐỘI GIẢI; Ocean City tự có), 📅 Lịch & kết quả (tab LỊCH GIẢI; trận có Ocean City tự tạo trận trong TRẬN ĐẤU để vote/check-in; nhập tỉ số, luân lưu, sự kiện bàn thắng/kiến tạo/thẻ/xuất sắc – tab SỰ KIỆN GIẢI), 📊 BXH theo bảng (3-1-0; vòng chứa 'kết/tranh hạng' không tính), 📈 Thống kê (Ocean City T-H-B, vua phá lưới, kiến tạo, thẻ, xuất sắc). API: luuDoiGiai, luuTranGiai, kqTranGiai (admin). Việc tiếp: admin nhập tên + logo các đội và lịch thi đấu khi BTC công bố.
- [x] 15/12: **v26 + app ?v=21 – Ví QUỸ THIỆN NGUYỆN** (tab đã tạo sẵn trên sheet). Bot: thu có "thiện nguyện/ủng hộ" → ghi sổ + Zalo "💚 QUỸ THIỆN NGUYỆN"; chi có từ đó → "Chi thiện nguyện". Chốt sổ ngày có nhóm "Thiện nguyện"; app Tổng quan hiện số dư 💚 Thiện nguyện. T12 chưa có khoản ủng hộ nào bị ghi nhầm vào Quỹ CLB.
- [x] 15/12 trưa: v26 đã chạy. Thiện nguyện: Trường Tín 50k, Hợp Thịnh 200k (bot) + **Trường Sơn 200k** (bot ghi nhầm quỹ đóng dần → đã chuyển tay: T12 Thu quỹ đóng dần 670k→470k, tab 2026 THU KHÁC T12 6.730k→6.530k, PHÍ GIẢI F3 đóng dần 0). Quỹ thiện nguyện **450k**. Lỗi "hiện có 0đ": công thức C4 do mình ghi tay bằng dấu phẩy → #ERROR, đã sửa sang `;` (code tự tạo tab thì không bị). Sổ: CLB 4.069k + Giải −787k + TN 450k = 3.732k, TK ngân hàng 3.232k → lệch 500k.
- [x] 15/12: đối chiếu **sao kê BIDV 14/11–15/12** (43 GD, thu 22.860k − chi 19.628k = 3.232k): khoản thiếu là **06/12 chi 500k "OCF tt dv chup anh ngay 512"** → ghi T12 Chi phí media (1 × 500k) + tab 2026 tuần 49 MEDIA. **Văn Chiến 220k (05/12 "dong phuc")** chuyển từ Thu quỹ đóng dần → Thu tiền áo đấu (PHÍ GIẢI F13 đóng dần = 0). **Sổ khớp 100%: CLB 3.569.000 + Giải −787.000 + Thiện nguyện 450.000 = 3.232.000.**
- [x] 16/12: tab QUỸ THIỆN NGUYỆN có **bảng DANH SÁCH ỦNG HỘ** (I5:K, công thức QUERY gom theo người, tự cập nhật). Hiện 6 người, 900.000đ: Như Toàn, Phú Lâm, Hợp Thịnh, Trường Sơn 200k; Trường Tín, Văn Quang 50k.
- [x] 16/12: thêm thiện nguyện **Quang Anh 50k, Đức Anh 50k (tiền mặt, Nguồn = "Tiền mặt")**, **Mừng Vũ 50k CK** (ND "Thien Nguen" sai chính tả → bot ghi nhầm Phí giải: đã xoá dòng QUỸ GIẢI, PHÍ GIẢI D37 550k→500k, chuyển sang TN). Quỹ TN **1.050.000** (9 người, trong đó tiền mặt 100k – ô D4). **v27 + app ?v=22**: bắt cả 'thien ng*' / 'tu thien'; đối chiếu số dư TK dùng TN trừ tiền mặt (soDuTNTk_). Sổ TK: CLB 3.563.500 + Giải −787.000 + TN(CK) 950.000 = 3.726.500.
- [x] 16/12 tối: **sửa lại** – Quang Anh KHÔNG góp; Đức Anh 50k tiền mặt sẽ được anh Thịnh **chuyển hộ vào TK** → đã xoá 2 dòng tiền mặt. Quỹ TN hiện **950.000 (7 người, toàn CK)**. v27b: ND thiện nguyện có "cho <tên>" → ghi cho người được góp hộ (vd "thien nguyen cho Nguyen Duc Anh"). Nếu bot ghi tên Thịnh/ghép 2 tên thì sửa cột Người thành Nguyễn Đức Anh.
- [x] 16/12 20:39: **Nguyễn Xuân Trường 100k thiện nguyện** (MB, LAI BICH NGUYET chuyen tien – ND không tên, bot chưa ghi) → ghi tay QUỸ THIỆN NGUYỆN. Đức Anh (số 5 = Nguyễn Đức Anh) 50k bot đã tự ghi. Quỹ TN **1.100.000 – 9 người**. Sổ TK: CLB 3.563.500 + Giải −787.000 + TN 1.100.000 = 3.876.500.
- [x] 17/12: **Quỹ thiện nguyện đã chi hết, số dư 0**. Thu 1.200.000 (10 người: Hợp Thịnh 260k gồm 60k 17/12 bot ghi nhầm quỹ đóng dần → đã chuyển (T12 đóng dần 310k→250k, 2026 THU KHÁC 6.590k→6.530k, PHÍ GIẢI F7=0); Như Toàn, Phú Lâm, Trường Sơn 200k; Xuân Trường 100k; Trường Tín, Mừng Vũ, Văn Quang, Đức Anh 50k; Đức Thắng 40k). Chi 1.200.000 (16/12 1.100.000 + 17/12 100.000 'OCF ung ho quy thien nguyen Tuyen Quang'). Sổ TK: CLB 3.563.500 + Giải −787.000 + TN 0 = 2.776.500.
- [x] 18/12: tab mới **BÁO CÁO 2 QUỸ** (công thức tự lấy từ T12-THU CHI + QUỸ GIẢI + QUỸ THIỆN NGUYỆN, có "Phí giải còn phải thu" 5.560.000, "Quỹ giải khi thu đủ" 4.773.000). Đã gửi ảnh báo cáo 2 quỹ (CLB 3.563.500 · Giải −787.000 · TN 0 · TK 2.776.500).
- [ ] Dở dang (bị ngắt 07/12): BXH giải ngoài thêm tiêu chí **fair-play** (sau điểm → HS → BT; thẻ vàng 1, đỏ 3) + nhãn Vô địch/Nhì/Ba/Tư (Cúp Mùa Ấm: 4 đội 1 bảng vòng tròn); **nhập DS đăng ký / lịch từ ảnh, link Drive, Excel, Word** (chuyển đổi qua Drive + OCR rồi cho admin duyệt). Chưa code.
- [x] 05/12: **v23 – tiền áo đấu là phiếu thu riêng.** ND có "ao"/"quan ao"/"ao dau" (không nhắc quỹ): người đá giải → QUỸ GIẢI khoản "Tiền áo đấu", tính vào Đã đóng giải (áo đã gồm trong phí giải; quyết toán cuối giải chia đều mọi chi phí giải – lệ phí, áo, chi khác – theo suất: TV 1 suất full, SV/GK ½ suất); người không đá giải → Quỹ CLB dòng mới **"Thu tiền áo đấu"** (T12-THU CHI dòng 24), không tính quỹ quý. Tiền quỹ của thành viên mới **chưa gồm** tiền áo.
- [x] 05/12: **Vũ Tuấn Mạnh CK 220k tiền áo** ("tien quan ao", Viettel Money) – bot nhận nhầm Minh Tiến/Đức Tài (chữ "tien" và "tai" của tiền tố ngân hàng), chưa ghi sổ → ghi tay QUỸ GIẢI + PHÍ GIẢI (Tuấn Mạnh đã đóng 220k/500k). Số dư khớp bot: 2.842.000. **v22** sửa bot: bỏ tiền tố "TKThe…, tai BANK." khi dò tên; "tien, tai, ao, giai, phi, khoan, nhanh" không còn làm bí danh 1 chữ; thêm bí danh "mugvu" cho Mừng Vũ.
- [x] 04/12: **Mừng Vũ đăng ký giải** (x, phí 1tr chưa đóng) → danh sách giải **25 người**; áo nội bộ 25 × 220k = 5.500.000. Ảnh: Minh Khôi, Đình Dương đã có; Mừng Vũ chưa up.
- [x] 04/12 chiều: **Chi 1.600.000 backdrop ra mắt CLB** (Dao Hop Thinh CK qua Zalo) – bot ghi vào "Chi phí khác", đã chuyển sang "Liên hoan, sự kiện". **Thu 1tr Nguyễn Đức Thắng đóng hộ phí giải cho Nguyễn Đình Dương** – bot ghi nhầm "quỹ đóng dần" của Thắng, đã chuyển sang QUỸ GIẢI; Đình Dương đăng ký giải (x), danh sách giải **24 người**. Áo đấu nội bộ 24 × 220k = 5.280.000 (Đình Dương lấy áo dự phòng). Sau ghi: Quỹ CLB dư 4.240.000 · Quỹ giải −1.280.000 · tổng 2.960.000.
- [x] 03/12: **Khổng Văn Chiến không đá giải** → bỏ "x" ở cột Đăng ký (PHÍ GIẢI), phí giải = 0; 500k CK 30/11 tính quỹ CLB quý T12–T2 (đã tick ở tab 2026). Xoá poster của Chiến (vào Thùng rác Drive), làm lại ảnh poster tổng hợp còn 22 người. Danh sách giải còn **23 người**.
- [x] 03/12: Đối soát sao kê BIDV 02/11–03/12: thu 19.750.000 · chi 16.690.000 · **dư 3.060.000** (bổ sung khoản áo bib 350k ngày 02/12 vào sổ: T12-THU CHI "Mua sắm dụng cụ" = 7.690.000, tab 2026 AB66). Ảnh báo cáo tách 2 quỹ (`tools/bao-cao/gen.py` + `shot.js`), file Drive BÁO CÁO `OCFC_BaoCaoThuChi_20261203_v2.png`: Quỹ CLB 5.620.000 + Quỹ giải −2.560.000 (23 áo × 220k tính vào giải, 9 áo dự phòng tính Quỹ CLB). Lưu ý: trên sheet 9tr lệ phí giải vẫn nằm ở dòng "Quà tặng" (bot nhầm vì từ khoá "cup"), sẽ sửa khi tách quỹ giải.
- [ ] Đề xuất tách 3 nhánh Nội bộ / Giải / Giao hữu: `docs/DE-XUAT-3-NHANH.md` (đã duyệt, đang làm).
- [x] **Bước 1–2 (v17, 03/12):** tab QUỸ GIẢI (17 khoản thu phí giải 11.500.000, chi lệ phí 9.000.000 + áo 23 × 220k 5.060.000 → dư −2.560.000). T12-THU CHI chỉ còn Quỹ CLB (thu 13.310.000 gồm "Nhận từ quỹ giải (áo đấu)" 5.060.000, chi 7.690.000, dư 5.620.000). Bot: phí giải và chi giải ghi vào QUỸ GIẢI; lệ phí giải không còn nhầm thành Quà tặng; đối soát = CLB + giải; tin Zalo/app hiện Quỹ CLB · Quỹ giải. Người chưa đăng ký giải: phí giải 0 (tiền vào quỹ hết). STK BTC giải sửa thành "Lệ phí tham dự giải".
- [~] Bước 3 (đóng quỹ theo tháng): **huỷ 03/12** – giữ đóng theo quý như cũ.
- [x] **Bước 4 (v18, app v=16, 03/12):** nút "✍️ Đăng ký đá giải" ở Quỹ › Ví của tôi → cột Đăng ký (PHÍ GIẢI) = "chờ", báo nhóm Zalo. Admin duyệt ở Ban Cán sự › Thành viên › "🏆 Đăng ký …": Duyệt ("x", phí giải theo vị trí, báo Zalo kèm hướng dẫn nộp) / Không / Rút (phí về 0, tiền đã đóng xử lý khi quyết toán). Thành viên tự huỷ được khi còn chờ; đã duyệt thì phải nhờ admin rút. Khoá đăng ký: `GIAI.moDangKy = false`. PDF danh sách thi đấu chỉ lấy người "x".
- [x] **v19 (app v=17):** trạng thái "Giải" (chỉ đá giải, miễn quỹ): thêm vào dropdown tab 2026, ô đếm R6, form admin; Ví hiện "Quỹ CLB: Miễn"; sĩ số tự tính lại "Chưa góp quỹ". Chưa có ai ở trạng thái này – anh Thịnh báo khi có người yêu cầu.
- [x] **v20 (app v=18, 03/12):** đổi trạng thái "Giải" → **Guest** (gộp thử việc, khách mời, chỉ đá giải). Sửa Code.gs, app.js, dropdown + ô đếm R6 tab 2026 ("Guest (miễn quỹ)"). Đã deploy Phiên bản 14.
- [x] **v21 (app v=19, 03/12):** Guest chuyển từ trạng thái thành TYPE (Player / Stu / Guest); GK theo Vị trí đá; Vị trí đá GK/DF/MF/FW; bỏ cột Loại HỒ SƠ; bot không cho tiền của Guest vào quỹ (báo thủ quỹ). Tab 2026 R2 = sĩ số thành viên (không tính Guest), R6 = số Guest.
- [ ] Bước 5: giao hữu (khách chỉ cần tên/tên Zalo; chỉ người check-in trả; suất SV/GK = ½; tiền lẻ dư vào Quỹ CLB; có thể chia ngoài app).

## 4. Việc còn mở
| # | Việc | Ai làm |
|---|---|---|
| 0 | ~~Dán code v19/v20 + gộp PR~~ – xong 03/12 (Apps Script Phiên bản 14, PR #1–#3 đã gộp) | Claude |
| 1 | (v16 cũ) Dán code vào Apps Script → Deploy → New version, in lại PDF danh sách thi đấu (nút In danh sách giải trong app hoặc `xemThuPdfDangKy`) – phải ra **23 người**, không còn Chiến. PDF cũ trên Drive Claude không xoá được, anh tự xoá | Thịnh |
| 2 | Xác nhận tên đúng: "Đỗ Việt Minh Khôi" (theo form) hay "Nguyễn Minh Khôi" | Thịnh |
| 3 | Minh Khôi đăng nhập app, đặt PIN, up ảnh rõ mặt, đóng 500k phí giải | Minh Khôi |
| 4 | Poster cho Minh Khôi, Đình Dương (đã có ảnh), Mừng Vũ (chờ ảnh) | Claude |
| 6 | Duyệt đề xuất 3 nhánh (`docs/DE-XUAT-3-NHANH.md`), trả lời 4 câu hỏi cuối file | Thịnh |
| 7 | ~~Nguyễn Tuấn Anh và Phạm Văn Tâm chọn số áo~~ (đã rời danh sách 31/12) | Thịnh |
| 5 | Ghi khoản 10k chuyển thử macro vào "Khoản thu khác" (nếu muốn) | Thịnh |

## 5. Lưu ý vận hành
- Không chia sẻ SECRET_TOKEN và link macro.
- Không xoá hoặc đổi tên file mẫu Slides "OCFC_Mau_A4_DanhSachDangKy (KHÔNG XOÁ)".
- Mỗi lần sửa code Apps Script phải **Deploy → Manage deployments → New version** thì app mới nhận code mới.
- OCFC và ELP là 2 hệ thống riêng, không cập nhật chung.

### 18/12/2026 – Ảnh báo cáo thu chi (mẫu cũ, số liệu 12h 18/12)
- `tools/bao-cao/gen.py` cập nhật: 35 TV quỹ quý T12–T2, 25 cầu thủ phí giải, 3 ví (CLB 3.563.500 · giải −787.000 · TN 0), số dư TK 2.776.500.
- Chạy: `python3 tools/bao-cao/gen.py` (ra bc.html ở thư mục hiện tại) → `node tools/bao-cao/shot.js <abs>/bc.html out.png`.
- 18/12: QUỸ GIẢI!C32 (Văn Trường/Trường Anh 220k) đổi "Phí giải" → "Tiền áo đấu" (theo anh Thịnh). Tiền áo đã nộp: Chiến (Quỹ CLB), Trường Anh + Tuấn Mạnh (Quỹ giải). Phí giải 13.500.000 + áo 440.000.

### 20/12/2026 – v28: tạm tắt tin Zalo không tài chính
- `guiNhomPhu_()` + cờ `ZALO_CHI_TAI_CHINH = true` (hoặc Script Property `ZALO_CHI_TAI_CHINH`, đặt "khong" để bật lại không cần sửa code).
- Tắt: mở/nhắc/khóa vote, check-in, chốt điểm danh, hạn chế thi đấu, xử thua 0-3, bốc thăm chia team, đăng ký giải.
- Vẫn gửi: giao dịch thu/chi, tổng hợp ngày, báo cáo tháng (chữ + ảnh), nhắc quỹ, chi trận, chia tiền thẻ, cảnh báo lỗi bot.
- Doc v28: 1JGwe8oomo6ZkA4bRTajIl25jTlNdMNtA8tQ7LVBKp4M (chờ anh Thịnh Deploy → New version).

### 20/12/2026 – v29: hoàn ứng liên hoan
- Bill liên hoan 2.759k (quỹ đã chi tạm ứng, nằm trong T12 L19 = 4.359.000). Chia: 6 người × 360k (Thoại, Thịnh, Linh, Thắng, Toàn, Nguyễn Đức Anh số 5), 3 người × 180k (Anh Quân, Hoàng Quân, Tín), Quang 59k.
- Ghi vào T12-PHẢI THU dòng 7–16 (cột D số còn phải hoàn, L "Tạm ứng (t.ư) liên hoan…"), tổng 2.759.000.
- Code v29: CK có "lien hoan" → kw hoanung → Khoản thu khác (diễn giải "… hoàn ứng liên hoan"), trừ dần cột D PHẢI THU; tin Zalo "🍻 HOÀN ỨNG LIÊN HOAN". Doc v29: 1IZa-k_LKMyFV0oSZIjojp7_BEuppGTSc-oHRncawJAQ (chờ deploy, thay v28).
- Đã xác nhận: "Đức Anh" trong danh sách liên hoan = Nguyễn Đức Anh số 5.
- 25/12: 5 khoản sau Quang 59k bot ghi nhầm "quỹ đóng dần" (Quang 59k, Đức Anh 360k, Linh 180k, Thắng 360k, Thoại 360k) → chuyển sang T12 E25 Khoản thu khác (hoàn ứng liên hoan); E23 còn Gia Huy 250k; PHÍ GIẢI cột F của 5 người về 0; PHẢI THU cập nhật. Đã hoàn 1.859k / 2.759k.
- Còn chưa hoàn: Toàn 360k, Linh 180k (mới đóng 180k/360k), Anh Quân 180k, Tín 180k = 900k.
- Chờ anh Thịnh: Tuấn Mạnh CK 180k ngày 21/12 ("Tuan Manh chuyen khoan nhanh qua Zalo") bot ghi phí giải (còn thiếu 100k) – có phải đóng liên hoan hộ ai không?
- 25/12 (2): Tuấn Mạnh 180k 21/12 = đóng liên hoan hộ Linh (anh Thịnh xác nhận) → xoá dòng QUỸ GIẢI 33, PHÍ GIẢI D25 400k→220k, T12 E25 = 2.039.000, 2026!S83 = 8.569.000, PHẢI THU Linh = 0.
- Anh Thịnh nói Toàn đã đóng, và 1 trong 2 (Anh Quân/Tín) đã đóng, nhưng sổ + email bot không có giao dịch nào → chờ số dư BIDV / ảnh CK. Sổ hiện 2.056.500 (nếu có 2 khoản thì BIDV phải là 2.596.500).
- 25/12 (3): sao kê BIDV 24/11–25/12: Toàn CK 360k 21/12 14:58 ("NGUYEN NHU TOAN chuyen tien") bot KHÔNG ghi (không có email cảnh báo) → ghi tay vào T12 E25 (2.399.000), 2026!S83 8.929.000, PHẢI THU Toàn = 0. Sổ = BIDV = 2.416.500 ✓.
- Liên hoan còn: Anh Quân 180k, Tín 180k – sao kê chưa có khoản nào của 2 người.
- Cần xem vì sao bot bỏ sót khoản của Toàn 21/12 (log Apps Script).

### 26/12/2026 – Quyết toán Quỹ giải Cúp Mùa Ấm YMY 2026
- BTC (EOL) hoàn 4.757.250 lúc 11:32 26/12 ("EOL ck tien hoan tra sau giai", bot không nhận diện, chỉ email) → ghi tay QUỸ GIẢI dòng 34, khoản mục "Hoàn trả lệ phí giải". Sổ = BIDV 7.173.750 ✓.
- Chi phí giải = 9.000.000 + 227.000 − 4.757.250 = 4.469.750; 19,5 suất (14 TV × 1 + 11 GK/SV × 0,5) → 1 suất 229.000, ½ suất 115.000 (làm tròn nghìn, dư 1.250). Áo 220k tính riêng.
- PHÍ GIẢI cột I (áo), J (phần chi giải – công thức theo QUỸ GIẢI), K (quyết toán = D − I − J). Hoàn 18 người 5.546.000; thu thêm 1.577.000 (Văn Trường 229k, Xuân Vũ 449k, Sáp 449k, Tuấn Mạnh 115k, Minh Khôi 335k).
- BÁO CÁO 2 QUỸ D29:E31 đổi sang quyết toán. Ảnh: `tools/bao-cao/quyet_toan_giai.py`.
- Sửa PHÍ GIẢI F33 (Thoại) 360k → 0 (sót lần trước).
- Khi chuyển hoàn: ghi QUỸ GIẢI loại Chi, khoản mục "Hoàn tiền quyết toán" (không làm đổi cột J).
- 31/12 quyết toán xong (ghi ngày 31/12/2026 trong T12):
  - Anh Quân, Tín CK 15k/người (bot ghi đóng dần → chuyển sang liên hoan). Liên hoan mỗi người 180k = 165k cấn trừ tiền thừa phí giải + 15k. Liên hoan đã thu đủ 2.759k (T12 E25).
  - Tiền thừa phí giải của 16 người (5.216.000) → Quỹ đóng dần CLB: PHÍ GIẢI cột F (bot dùng cột này để cộng dồn, đủ quý tự tick), T12 E23 = 5.466.000.
  - QUỸ GIẢI dòng 35–36: Chi "Hoàn tiền quyết toán" 330k + 5.216k (nội bộ). PHÍ GIẢI thêm cột L "Đã quyết toán"; K = D − I − J − L.
  - Còn phải thu 5 người (PHÍ GIẢI K âm): Xuân Vũ 449k, Sáp 449k, Văn Trường 229k, Tuấn Mạnh 115k, Minh Khôi 335k = 1.577.000. Quỹ giải −1.575.750 → thu đủ còn +1.250.
  - 2026!S83 = 14.505.286. Tổng sổ 7.204.036 (= BIDV 7.173.750 + 30k + lãi 286).
- Ảnh quyết toán bản gửi nhóm 31/12: tools/bao-cao/quyet_toan_giai.py (cột Quyết toán: → Quỹ đóng dần / Cấn trừ liên hoan / Còn phải đóng).
- 31/12: ảnh báo cáo Quỹ CLB sau quyết toán: tools/bao-cao/bao_cao_clb.py (thu 21.945.286, chi 13.165.500, dư 8.779.786; quý T12–T2: 8 đủ, 27 chưa đủ, còn thiếu 27.568.000 sau trừ quỹ đóng dần).
- 31/12: Nguyễn Văn Thoại rời CLB (2026!D49 = Left). 165k quỹ đóng dần của Thoại chuyển cho Nguyễn Đức Thắng: PHÍ GIẢI F23 = 716k, F33 = 0. Sĩ số: 34 đang sinh hoạt, 1 rời đội.
- 31/12: 6 áo dự phòng – Vinh nhận số 13 → T12-PHẢI THU dòng 17: 220k (ghi dạng 'Tạm ứng (t.ư) áo đấu' để app/nhắc nợ hiện). Khi Vinh CK: bot ghi 'Thu tiền áo đấu' Quỹ CLB, cần tay đặt D17 = 0. Chờ anh Thịnh gửi 5 số áo dự phòng còn lại để tính phải thu cho người trùng số (kể cả chưa nhận áo).
- 31/12: xoá Nguyễn Tuấn Anh, Phạm Văn Tâm, Nguyễn Văn Thoại khỏi tab 2026 và HỒ SƠ; xoá Tuấn Anh, Tâm khỏi PHÍ GIẢI và T12-SAO ĐỎ. Thoại vẫn giữ ở PHÍ GIẢI vì nằm trong quyết toán giải (19,5 suất), và ở T12-PHẢI THU (liên hoan đã hoàn đủ). Sĩ số còn 32. Việc 'chọn số áo cho Tuấn Anh, Tâm' không còn cần.
- 31/12: **Quỹ CLB CHƯA bắt đầu tính theo quý** (dự kiến sau Tết anh Thịnh báo quý bắt đầu). Tiền đã đóng + tiền thừa phí giải chỉ ghi chung 'để cho quý sau', không ghi T12–T2/T3–T5. Đã sửa 2 ảnh (bao_cao_clb.py: bảng 'Tiền của từng thành viên', 32 người, tổng 13.466.000; quyet_toan_giai.py).
- 31/12: ảnh Quỹ CLB thêm cột Phải thu (5 phí giải 1.577.000 + Vinh áo 220.000 = 1.797.000) và Số dư từng người (+ để quý sau / − phải nộp).
