# Ảnh báo cáo thu chi QUỸ CLB (số liệu sau quyết toán giải 31/12/2026)
import base64, os
D = os.path.dirname(os.path.abspath(__file__))
logo = base64.b64encode(open(os.path.join(D, '../../logo.png'), 'rb').read()).decode()
def f(n): return f"{int(round(n)):,}".replace(",", ".")
# (tên, loại, đã đóng quỹ quý T12–T2, quỹ đóng dần)
quy = [("Đặng Trường Sơn","TV",1500000,551000),("Đào Hợp Thịnh","TV",1500000,551000),("Nguyễn Đức Thắng","TV",1500000,551000),("Phan Phú Lâm","TV",1500000,551000),
("Khổng Văn Chiến","SV",500000,0),("Phạm Quang Anh","SV",500000,165000),("Dương Trường Tín","SV",500000,0),("Đặng Văn Linh","SV",500000,165000),
("Nguyễn Nam","TV",0,551000),("Nguyễn Đức Tài","TV",0,551000),("Nguyễn Đình Dương","TV",0,551000),
("Nguyễn Xuân Trường","TV",0,51000),("Hùng Khánh","TV",0,51000),("Nguyễn Như Toàn","TV",0,51000),("Mừng Vũ","TV",0,51000),
("Lưu Gia Huy","SV",0,415000),("Nguyễn Văn Quang","GK",0,165000),("Nguyễn Văn Thoại","GK",0,165000),("Nguyễn Đức Anh","SV",0,165000),("Nguyễn Hoàng Quân","SV",0,165000),
("Đức Anh","TV",0,0),("Phạm Minh Tiến","TV",0,0),("Lưu Xuân Vũ","TV",0,0),("Nguyễn Văn Trường","TV",0,0),("Nguyễn Mạnh Cường","TV",0,0),("Phạm Văn Tùng","TV",0,0),
("Phạm Văn Tâm","TV",0,0),("Dương Việt Bắc","TV",0,0),("Nguyễn Hồng Vinh","TV",0,0),("Lê Văn Sáp","TV",0,0),
("Nguyễn Tuấn Anh","SV",0,0),("Phạm Đức Ninh","SV",0,0),("Lê Anh Quân","SV",0,0),("Vũ Tuấn Mạnh","SV",0,0),("Đỗ Việt Minh Khôi","SV",0,0)]
def muc(l): return 1500000 if l == "TV" else 500000
rows = ""; tm = tq = tdd = tthieu = 0; chua = 0; sang = 0
for i, (t, l, q, dd) in enumerate(quy, 1):
    m = muc(l); tm += m; tq += q; tdd += dd
    if q >= m:
        sang += dd
        st = '<b class="ok">✓ Đủ</b>' + (f' <small>· dư {f(dd)} sang quý sau</small>' if dd else '')
    else:
        thieu = m - q - dd; tthieu += thieu; chua += 1
        st = f'<b class="part">Thiếu {f(thieu)}</b>' if dd else f'<b class="no">Chưa đóng {f(thieu)}</b>'
    rows += f'<tr><td>{i}</td><td class="n">{t}</td><td>{l}</td><td class="r">{f(m)}</td><td class="r">{f(q)}</td><td class="r">{f(dd) if dd else "0"}</td><td>{st}</td></tr>'
THU = [("Quỹ quý T12–T2 (8 người)", "TV 4 × 1.500.000: Trường Sơn, Hợp Thịnh, Đức Thắng, Phú Lâm · SV 4 × 500.000: Trường Tín, Quang Anh, Văn Chiến, Văn Linh", 8000000),
       ("Quỹ đóng dần", "Gia Huy 250.000 + tiền thừa phí giải của 16 cầu thủ chuyển sang 5.216.000 (31/12)", 5466000),
       ("Quỹ giải hoàn tiền áo", "25 cầu thủ giải × 220.000", 5500000),
       ("Tiền áo đấu", "Khổng Văn Chiến (không đá giải)", 220000),
       ("Hoàn ứng liên hoan", "Đã thu đủ bill 2.759.000 (10 người)", 2759000),
       ("Lãi tiền gửi ngân hàng", "", 286)]
CHI = [("Áo đấu 32 bộ", "32 × 220.000 (01/12)", 7040000),
       ("Áo bib, cờ lưu niệm, băng đeo tay", "", 1261000),
       ("Liên hoan (tạm ứng bill)", "19/12 · đã thu lại đủ, xem phần thu", 2759000),
       ("Backdrop ra mắt CLB", "04/12", 1600000),
       ("Chụp ảnh", "06/12 · dịch vụ chụp ảnh ngày 05/12", 500000),
       ("Phí quản lý tài khoản", "BIDV T12", 5500)]
TT = sum(x[2] for x in THU); TC = sum(x[2] for x in CHI); CLB = TT - TC; GIAI = -1575750
assert (TT, TC, CLB, len(quy), tq, tdd) == (21945286, 13165500, 8779786, 35, 8000000, 5466000), (TT, TC, CLB, len(quy), tq, tdd)
li = lambda a: "".join(f'<div class="li"><span>{n}{f"<em>{e}</em>" if e else ""}</span><b>{f(v)}</b></div>' for n, e, v in a)
html = f'''<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Anton&family=Be+Vietnam+Pro:wght@500;600;700;800&display=swap" rel="stylesheet"><style>
*{{box-sizing:border-box;margin:0}} body{{background:#F8F8F1}}
.p{{width:1600px;padding:56px 60px 50px;font-family:'Be Vietnam Pro';color:#0A2E52;background:#F8F8F1}}
.hd{{display:flex;align-items:center;gap:28px;border-bottom:6px solid #0A2E52;padding-bottom:24px}}
.hd img{{width:120px}} .hd h1{{font-family:Anton;font-weight:400;font-size:62px;line-height:1}} .hd h1 i{{font-style:normal;color:#1CA39E}}
.hd p{{font-size:24px;font-weight:600;margin-top:8px;color:#3b5875}}
.tk{{margin:30px 0 8px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px}}
.k{{background:#0A2E52;color:#F8F8F1;padding:22px 28px;border-radius:14px}} .k span{{font-size:20px;font-weight:600;letter-spacing:2px;opacity:.8}}
.k b{{display:block;font-family:Anton;font-weight:400;font-size:56px;margin-top:6px}} .k.t{{background:#1CA39E}}
.note{{font-size:19px;color:#3b5875;margin:10px 0 26px;line-height:1.5}}
.two{{display:grid;grid-template-columns:1fr 1fr;gap:28px}}
.box{{background:#fff;border:3px solid #0A2E52;border-radius:16px;overflow:hidden}} .box.g{{border-color:#1CA39E}}
.box h2{{background:#0A2E52;color:#F8F8F1;font-size:28px;font-weight:800;padding:16px 24px}} .box.g h2{{background:#1CA39E}}
.box h2 small{{display:block;font-size:17px;font-weight:600;opacity:.85;margin-top:2px}}
.sec{{padding:14px 24px 10px}}
.li{{display:flex;justify-content:space-between;gap:16px;font-size:21px;padding:9px 0;border-bottom:1px dashed #cfd8e0}} .li span{{color:#3b5875}} .li em{{font-style:normal;font-size:15px;display:block;color:#7a8c9c;margin-top:2px}} .li b{{white-space:nowrap}}
.tot{{display:flex;justify-content:space-between;font-size:24px;font-weight:800;padding:12px 0 4px}}
table{{width:100%;border-collapse:collapse;font-size:18px}} th{{text-align:left;font-size:15px;letter-spacing:1px;color:#3b5875;padding:10px 8px;border-bottom:2px solid #0A2E52}}
td{{white-space:nowrap;padding:8px 8px;border-bottom:1px solid #e3e8ed}} td.n{{font-weight:700}} td.r,th.r{{text-align:right}} tr:nth-child(even) td{{background:#f7f9fb}} td small{{color:#7a8c9c;font-size:15px}}
.tw{{padding:6px 16px 14px}} b.ok{{color:#11806f}} b.part{{color:#c07a00}} b.no{{color:#c0392b}}
.ft{{margin-top:24px;font-size:18px;color:#3b5875;line-height:1.6;border-top:2px solid #cfd8e0;padding-top:14px}}
</style></head><body><div class="p">
<div class="hd"><img src="data:image/png;base64,{logo}"><div><h1>BÁO CÁO THU CHI <i>QUỸ CLB</i></h1><p>Ocean City FC · Cập nhật 31/12/2026 sau quyết toán giải · Quý T12–T2: TV 1.500.000 · GK/SV 500.000</p></div></div>
<div class="tk"><div class="k"><span>TỔNG THU</span><b>{f(TT)}</b></div><div class="k"><span>TỔNG CHI</span><b>{f(TC)}</b></div><div class="k t"><span>DƯ QUỸ CLB</span><b>{f(CLB)}</b></div></div>
<p class="note">Tài khoản BIDV {f(CLB+GIAI)} = Quỹ CLB {f(CLB)} + Quỹ giải −{f(-GIAI)} (Quỹ CLB đang ứng trước cho giải, chờ 5 cầu thủ đóng nốt 1.577.000) + Quỹ thiện nguyện 0.</p>
<div class="two">
<div class="box g"><h2>THU<small>Tháng 12/2026</small></h2><div class="sec">{li(THU)}<div class="tot"><span>Tổng thu</span><span>{f(TT)}</span></div></div></div>
<div class="box"><h2>CHI<small>Tháng 12/2026</small></h2><div class="sec">{li(CHI)}<div class="tot"><span>Tổng chi</span><span>{f(TC)}</span></div></div></div>
</div>
<div class="box" style="margin-top:28px"><h2>TÌNH HÌNH ĐÓNG QUỸ QUÝ T12–T2<small>35 thành viên đang sinh hoạt · {35-chua} đủ · {chua} chưa đủ · quỹ đóng dần trừ thẳng vào quý</small></h2><div class="tw"><table>
<tr><th>#</th><th>Họ và tên</th><th>Loại</th><th class="r">Mức quỹ</th><th class="r">Đã đóng quý</th><th class="r">Quỹ đóng dần</th><th>Tình trạng</th></tr>{rows}
<tr><td></td><td class="n">TỔNG</td><td></td><td class="r"><b>{f(tm)}</b></td><td class="r"><b>{f(tq)}</b></td><td class="r"><b>{f(tdd)}</b></td><td><b class="no">Còn thiếu {f(tthieu)}</b></td></tr></table></div></div>
<div class="ft">• Quỹ đóng dần = tiền thừa phí giải Cúp Mùa Ấm chuyển sang (31/12) + khoản đóng lẻ. Người đã đủ quý T12–T2 thì phần dư được trừ vào quý T3–T5.<br>
• Chuyển thêm cho đủ quý: bot cộng với quỹ đóng dần và tự tick khi đủ mức. Xem số còn thiếu trong app: Quỹ › Ví của tôi.<br>
• Tiền liên hoan (bill 2.759.000) quỹ đã tạm ứng và đã thu lại đủ; áo đấu 32 bộ: 25 bộ Quỹ giải đã trả, 1 bộ Văn Chiến tự trả, 6 bộ dự phòng quỹ chịu.<br>
• Quét QR trong app, ghi nội dung "QUY" để đóng quỹ CLB.</div>
</div></body></html>'''
open('clb.html', 'w').write(html)
print(chua, tthieu, sang)
