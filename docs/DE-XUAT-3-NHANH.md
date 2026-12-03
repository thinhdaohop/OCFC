# ĐỀ XUẤT: TÁCH 3 NHÁNH – NỘI BỘ / GIẢI / GIAO HỮU

_03/12/2026 · chưa làm, chờ anh Thịnh duyệt_

## 1. Nguyên tắc
Mỗi nhánh là một **"sổ" riêng**: danh sách người, phải thu, thu, chi, số dư, báo cáo riêng. Tiền vẫn về **một tài khoản BIDV**; app tách bằng **mã nội dung CK**. Số dư tài khoản = Quỹ CLB + Quỹ giải + Quỹ giao hữu (đối soát mỗi ngày).

| Nhánh | Ai | Thu | Chi | Kỳ theo dõi |
|---|---|---|---|---|
| **① Nội bộ (Quỹ CLB)** | Thành viên chính thức (HỒ SƠ, status Active) – mặc định | Quỹ quý (TV 1,5tr · GK/SV 500k), phạt nội quy, tài trợ CLB | Sân, nước, trọng tài, media, dụng cụ, sự kiện | Tuần / tháng / quý |
| **② Giải đấu** | Ai bấm **"Đăng ký đá giải"** và được admin duyệt | Phí giải (theo giải) | Lệ phí BTC, áo/đồ riêng giải, đi lại, liên hoan giải | Theo từng giải (mở → chốt → quyết toán) |
| **③ Giao hữu** | TV + dự khuyết + người thử chân + khách | Chia đều chi phí trận theo người check-in | Sân, trọng tài, nước của trận | Theo từng trận |

## 2. Dữ liệu (Google Sheet) – thêm 4 tab, giữ nguyên tab cũ
- **`SỰ KIỆN`** (gộp cho giải + giao hữu): `Mã | Loại (GIAI/GH) | Tên | Ngày | Phí TV | Phí GK/SV | Trạng thái (Mở/Chốt/Quyết toán) | Số suất`. Ví dụ `G26TH` = Cúp Tứ Hùng 2026, `GH0712` = giao hữu 07/12.
- **`ĐĂNG KÝ`**: `Mã sự kiện | Họ tên | Loại người (TV/Dự khuyết/Thử chân/Khách) | SĐT | Thời gian ĐK | Duyệt | Check-in | Phải đóng | Đã đóng`. Thay thế cột "Đăng ký" ở PHÍ GIẢI.
- **`SỔ SỰ KIỆN`**: mọi bút toán thu/chi của giải và giao hữu: `Ngày | Mã sự kiện | Thu/Chi | Số tiền | Người | Nội dung | Nguồn (bot/ghi tay)`.
- **`KHÁCH`**: hồ sơ rút gọn cho dự khuyết/thử chân (tên, SĐT, vị trí, ảnh, số buổi đã tham gia) – khi lên chính thức thì chuyển sang HỒ SƠ.
- Tab `2026`, `T12-THU CHI`, `T12-PHẢI THU` **chỉ còn tiền Quỹ CLB** (bỏ dòng "Thu phí giải", chuyển 9tr lệ phí giải sang SỔ SỰ KIỆN).

## 3. Nhận tiền tự động (bot BIDV)
Nội dung CK quyết định tiền vào sổ nào:
- `QUY` / `QUY DONG DAN` → Quỹ CLB (như hiện tại).
- `GIAI <mã>` hoặc `PHI GIAI` (khi chỉ có 1 giải đang mở) → sổ giải đó, chỉ nhận nếu người đó đã đăng ký giải.
- `GH <ngày>` / `GIAO HUU` → sổ giao hữu trận gần nhất mà người đó check-in. Khách chưa có trong HỒ SƠ: khớp theo tên tài khoản trong ĐĂNG KÝ.
- **Bỏ quy tắc "trừ phí giải trước"** – không tự chuyển tiền giữa các sổ nữa. Ghi sai/không rõ → vào "Chờ đối chiếu", admin bấm chọn sổ.
- QR trong app tạo sẵn nội dung đúng cho từng nhánh.

## 4. App
- **Trang chủ:** 3 thẻ ví: "Quỹ CLB", "Giải: Cúp Tứ Hùng", "Giao hữu" – mỗi thẻ có số dư và "Bạn còn nợ".
- **Nút "Đăng ký đá giải"** (khi giải ở trạng thái Mở): bấm → vào danh sách chờ duyệt → admin duyệt → phát sinh phí giải. Không bấm = chỉ đá nội bộ, chỉ đóng quỹ.
- **Giao hữu:** admin tạo trận (ngày, sân, chi phí dự kiến) → link đăng ký mở cho cả khách (không cần PIN, chỉ cần tên + SĐT) → vote/check-in riêng → sau trận admin nhập chi thực tế → app **chia đều** cho người check-in (TV và khách cùng mức, hoặc có hệ số nếu muốn) → hiện QR "GH0712 Tên" cho từng người.
- **Vote & check-in tách riêng**: vote Chủ nhật nội bộ không lẫn với vote giải/giao hữu.
- Admin: tab "Sự kiện" để mở/chốt/quyết toán; quyết toán xong thì dư/thiếu xử lý theo lựa chọn (hoàn lại, chuyển sang giải sau, hoặc nhập Quỹ CLB – phải có bút toán rõ ràng).

## 5. Báo cáo
- **Quỹ CLB:** giữ báo cáo ngày/tháng/ảnh hiện tại, chỉ còn tiền quỹ.
- **Mỗi giải:** ảnh báo cáo riêng: danh sách ĐK, đã đóng/còn thiếu, thu – chi – dư, gửi Zalo khi có biến động.
- **Mỗi trận giao hữu:** phiếu chia tiền (tổng chi ÷ số người check-in), ai đã chuyển.
- **Đối soát chung:** 1 ảnh tổng = 3 sổ cộng lại khớp số dư tài khoản (mẫu như ảnh 03/12).

## 6. Poster & danh sách thi đấu
- PDF danh sách thi đấu và poster lấy từ **ĐĂNG KÝ (mã giải, đã duyệt)**, không lấy từ toàn bộ HỒ SƠ.
- Poster có dòng tên giải theo `SỰ KIỆN` (hiện cứng "Cúp Tứ Hùng YMY · Mùa Ấm 2026"); giao hữu có thể in poster/line-up ngắn cho trận.

## 7. Lộ trình gợi ý
1. **Bước 1 (nhanh, 1 phiên):** tạo tab SỰ KIỆN + ĐĂNG KÝ + SỔ SỰ KIỆN, chuyển dữ liệu Cúp Tứ Hùng sang; tách báo cáo 2 sổ; bot nhận `PHI GIAI` vào sổ giải, bỏ "trừ phí giải trước".
2. **Bước 2:** nút "Đăng ký đá giải" + duyệt trong app; PDF/poster đọc từ ĐĂNG KÝ.
3. **Bước 3:** giao hữu: tạo trận, link đăng ký cho khách, check-in, chia tiền, QR riêng.
4. **Bước 4:** báo cáo ảnh riêng cho từng giải/trận, đối soát 3 sổ hằng ngày.

## Đã chốt (03/12)
- **Quyết toán giải:** dư thì hoàn lại từng người (CK về STK đã lưu ở tab STK ĐỐI CHIẾU); thiếu thì tạo phiếu thu thêm. Không giữ lại.
- **Đồ dùng chung → Quỹ CLB:** cờ lưu niệm, băng đeo tay (cọc 300k) và mọi thứ dùng cho cả nội bộ, giải và giao hữu.
- **Áo đấu = sổ riêng:** 32 bộ × 220k = 7.040.000 (xem số áo ở mục "Chốt thêm" bên dưới).
- **Quỹ CLB đóng linh hoạt theo tháng hoặc theo quý:** TV 500k/tháng hoặc 1,5tr/quý; SV/GK 500k/quý, đóng theo tháng thì đề xuất **200k/tháng**.
- **Giao hữu:** tiền mỗi suất = tổng chi ÷ tổng số suất. Đi làm = 1 suất, SV = ½ suất. Khách không cần PIN, không cần SĐT, chỉ nhập tên hoặc tên Zalo.

## Chốt thêm (03/12, lần 2)
- **Áo đấu:** 32 bộ × 220k, quỹ đã trả trước 7.040.000. **23 người đá giải = 23 áo** (không tính Chiến) → 5.060.000 trừ vào phí giải. **9 áo dự phòng** = 1.980.000 → Quỹ CLB.
- **Đối tượng được giảm:** GK = SV ở giải và giao hữu, giảm 50% (mức giảm tuỳ từng chương trình). Chỉ quỹ CLB có mức riêng.
- **Quỹ CLB:** SV đóng tháng 200k.
- **Giao hữu:** chỉ người **check-in** mới trả tiền, vote mà không đến thì không trả. Có thể chia tiền ngoài app. Nếu chia trên app thì tiền lẻ dư (bao nhiêu cũng vậy) vào Quỹ CLB.
- **Sổ tạm âm:** ghi "Quỹ CLB ứng trước".

## Đối soát sao kê BIDV 02/11–03/12
- Sao kê: thu 19.750.000 · chi 16.390.000 · **dư 3.360.000**.
- Sổ: thu 19.750.000 · chi 16.340.000 · dư 3.410.000 → **lệch 50.000**.
  - Sao kê có **350.000 "OCF tt tien ao bib" (02/12)**, sổ không có.
  - Sổ có **300.000 "dat coc lam co luu niem va bang deo tay"**, sao kê không có.
- Bot ghi 9tr lệ phí giải vào "Quà tặng, vinh danh" vì từ khoá **"cup"** (trong "Cup tu hung") trùng với nhóm quà tặng; chưa có nhóm "Lệ phí giải".

## Số liệu theo quy định mới (theo sao kê, giả sử bib 350k là thật và chưa có cọc cờ)
| Sổ | Thu | Chi | Dư |
|---|---|---|---|
| Quỹ CLB | 8.250.000 | 2.330.000 (9 áo dự phòng 1.980.000 + áo bib 350.000) | **5.920.000** |
| Giải Tứ Hùng | 11.500.000 | 14.060.000 (lệ phí 9.000.000 + 23 áo 5.060.000) | **−2.560.000** (Quỹ CLB ứng trước) |
| Tài khoản | 19.750.000 | 16.390.000 | 3.360.000 ✓ |

Dự kiến quyết toán giải nếu không phát sinh thêm: phí 17.500.000 − áo 5.060.000 − lệ phí 9.000.000 = **dư 3.440.000**, hoàn lại từng người.

## Cấu trúc khoản chi mới (để bot nhận diện)
Bot xác định **sổ** trước, rồi mới đến **khoản mục**. Thủ quỹ ghi nội dung CK theo mẫu `OCF <từ khoá> <ngày>`.

| Sổ | Khoản mục | Từ khoá bot nhận |
|---|---|---|
| Quỹ CLB | Sân – tài – nước (trận nội bộ) | san, trong tai, nuoc |
| Quỹ CLB | Media | media, quay, chup |
| Quỹ CLB | Mua sắm dụng cụ (áo đấu, bib, bóng, cờ, băng đeo tay, găng) | ao, bib, bong, co, bang deo, dung cu, gang |
| Quỹ CLB | Thăm hỏi thành viên | tham hoi, hieu, cuoi, mung |
| Quỹ CLB | Liên hoan, sự kiện | lien hoan, su kien, tat nien |
| Quỹ CLB | Quà tặng, vinh danh | qua tang, vinh danh, huy chuong, **mua cup** (bỏ "cup" đứng một mình) |
| Quỹ CLB | Chi khác | còn lại |
| Giải | Lệ phí tham dự giải | le phi, phi tham du, dang ky giai, tham du giai |
| Giải | Chi khác của giải (nước, đi lại, liên hoan giải) | GIAI + từ khoá khác |
| Giải | Hoàn tiền quyết toán | hoan giai, hoan phi giai |
| Giao hữu | Sân – tài – nước trận giao hữu | giao huu, GH |

Bút toán nội bộ (không qua ngân hàng): "Áo đấu cầu thủ giải: 23 × 220k" ghi chi ở sổ Giải, ghi giảm chi "Mua sắm dụng cụ" ở Quỹ CLB.

## Còn hỏi lại
1. **Lệch 50k:** khoản 300k cọc cờ/băng đeo tay trả bằng nguồn nào (tiền mặt, tài khoản khác)? Áo bib 350k (02/12) có đúng là chi từ quỹ không?
2. Quyết toán giải: tiền dư chia lại theo tỷ lệ phí đã đóng (TV 2 phần, GK/SV 1 phần) đúng không?
