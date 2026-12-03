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
- **Áo đấu = sổ riêng:** 32 bộ × 220k = 7.040.000.
  - 22 bộ của cầu thủ đá giải: mỗi người tự trả 220k, **trừ vào phí giải đã đóng** (TV 1tr = 220k áo + 780k giải; SV/GK 500k = 220k áo + 280k giải).
  - 10 bộ dự phòng = 2.200.000 → Quỹ CLB.
- **Quỹ CLB đóng linh hoạt theo tháng hoặc theo quý:** TV 500k/tháng hoặc 1,5tr/quý; SV/GK 500k/quý, đóng theo tháng thì đề xuất **200k/tháng**.
- **Giao hữu:** tiền mỗi suất = tổng chi ÷ tổng số suất. Đi làm = 1 suất, SV = ½ suất. Khách không cần PIN, không cần SĐT, chỉ nhập tên hoặc tên Zalo.

## Số liệu theo quy định mới (03/12, tạm tính)
| Sổ | Thu | Chi | Dư |
|---|---|---|---|
| Quỹ CLB | 8.250.000 | 2.500.000 (10 áo dự phòng 2,2tr + cọc cờ/băng 300k) | **5.750.000** |
| Giải Tứ Hùng | 11.500.000 | 13.840.000 (lệ phí 9tr + 22 áo 4,84tr) | **−2.340.000** (Quỹ CLB đang ứng trước, còn 6tr phí giải chưa thu) |
| Tài khoản | 19.750.000 | 16.340.000 | 3.410.000 ✓ |

## Còn hỏi lại
1. Đăng ký giải có 23 người nhưng chỉ có 22 áo. Ai chưa có áo (Minh Khôi?) và người đó đóng phí giải bao nhiêu?
2. Chiến có lấy áo không? Nếu có thì Chiến trả 220k tiền áo riêng.
3. Khoản 7.340.000 = áo 7.040.000 + cọc cờ/băng 300.000, đúng không?
4. SV đóng theo tháng 200k (3 tháng = 600k, đắt hơn đóng quý 500k để khuyến khích đóng quý) hay chia đều 167k?
5. Giao hữu: GK đóng 1 suất hay ½ suất? Người vote đi mà không đến có phải trả không? Tiền mỗi suất làm tròn lên 5.000, phần dư nhỏ vào Quỹ CLB?
6. Nếu một sổ âm tạm thời (như giải −2,34tr) thì báo cáo ghi "Quỹ CLB ứng trước" rồi tự trả lại khi thu đủ, được không?
