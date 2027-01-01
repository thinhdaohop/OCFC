# Ảnh quyết toán Quỹ giải Cúp Mùa Ấm YMY 2026 (số liệu 26/12/2026, tab PHÍ GIẢI cột I–K, QUỸ GIẢI)
import base64, os
D = os.path.dirname(os.path.abspath(__file__))
logo = base64.b64encode(open(os.path.join(D, '../../logo.png'), 'rb').read()).decode()
def f(n): return f"{int(round(n)):,}".replace(",", ".")
# (tên, loại, đã đóng giải gồm áo)
ds = [("Đặng Trường Sơn","TV",1000000),("Đào Hợp Thịnh","TV",1000000),("Nguyễn Đức Thắng","TV",1000000),("Phan Phú Lâm","TV",1000000),
("Nguyễn Nam","TV",1000000),("Nguyễn Đức Tài","TV",1000000),("Nguyễn Đình Dương","TV",1000000),
("Nguyễn Xuân Trường","TV",500000),("Hùng Khánh","TV",500000),("Nguyễn Như Toàn","TV",500000),("Mừng Vũ","TV",500000),
("Nguyễn Văn Trường","TV",220000),("Lưu Xuân Vũ","TV",0),("Lê Văn Sáp","TV",0),
("Nguyễn Văn Quang","GK",500000),("Nguyễn Văn Thoại","GK",500000),("Phạm Quang Anh","SV",500000),("Dương Trường Tín","SV",500000),
("Lê Anh Quân","SV",500000),("Đặng Văn Linh","SV",500000),("Nguyễn Đức Anh","SV",500000),("Lưu Gia Huy","SV",500000),
("Nguyễn Hoàng Quân","SV",500000),("Vũ Tuấn Mạnh","SV",220000),("Đỗ Việt Minh Khôi","SV",0)]
LH = ('Lê Anh Quân', 'Dương Trường Tín')
AO = 220000; LEPHI = 9000000; KHAC = 227000; HOAN = 4757250
CP = LEPHI + KHAC - HOAN
suat = sum(1 if l == "TV" else .5 for _, l, _ in ds)
S1 = round(CP / suat, -3); S05 = round(CP / suat / 2, -3)
rows = ""; hoan = thu = 0; dong = 0
for i, (t, l, d) in enumerate(ds, 1):
    cp = S1 if l == "TV" else S05; pd = AO + cp; k = d - pd; dong += d
    if k > 0:
        hoan += k
        st = f'<b class="lh">Cấn trừ liên hoan {f(k)}</b>' if t in LH else f'<b class="ok">→ Quỹ đóng dần {f(k)}</b>'
    elif k < 0: thu -= k; st = f'<b class="no">Còn phải đóng {f(-k)}</b>'
    else: st = '<b>Đủ</b>'
    rows += f'<tr><td>{i}</td><td class="n">{t}</td><td>{l}</td><td>{"100%" if l=="TV" else "50%"}</td><td class="r">{f(d) if d else "0"}</td><td class="r">{f(AO)}</td><td class="r">{f(int(cp))}</td><td class="r">{f(int(pd))}</td><td class="r">{st}</td></tr>'
thu_giai = dong + HOAN + thu; chi_giai = LEPHI + KHAC + AO * 25 + hoan
assert (CP, S1, S05, hoan, thu, dong) == (4469750, 229000, 115000, 5546000, 1577000, 13940000), (CP, S1, S05, hoan, thu, dong)
html = f'''<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Anton&family=Be+Vietnam+Pro:wght@500;600;700;800&display=swap" rel="stylesheet"><style>
*{{box-sizing:border-box;margin:0}} body{{background:#F8F8F1}}
.p{{width:1600px;padding:56px 60px 50px;font-family:'Be Vietnam Pro';color:#0A2E52;background:#F8F8F1}}
.hd{{display:flex;align-items:center;gap:28px;border-bottom:6px solid #0A2E52;padding-bottom:24px}}
.hd img{{width:120px}} .hd h1{{font-family:Anton;font-weight:400;font-size:60px;line-height:1}} .hd h1 i{{font-style:normal;color:#1CA39E}}
.hd p{{font-size:24px;font-weight:600;margin-top:8px;color:#3b5875}}
.tk{{margin:30px 0 8px;display:grid;grid-template-columns:repeat(4,1fr);gap:18px}}
.k{{background:#0A2E52;color:#F8F8F1;padding:20px 24px;border-radius:14px}} .k span{{font-size:18px;font-weight:600;letter-spacing:1.5px;opacity:.8}}
.k b{{display:block;font-family:Anton;font-weight:400;font-size:48px;margin-top:6px}} .k small{{font-size:16px;opacity:.85}} .k.t{{background:#1CA39E}}
.two{{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:24px}}
.box{{background:#fff;border:3px solid #0A2E52;border-radius:16px;overflow:hidden}} .box.g{{border-color:#1CA39E}}
.box h2{{background:#0A2E52;color:#F8F8F1;font-size:26px;font-weight:800;padding:14px 24px}} .box.g h2{{background:#1CA39E}}
.box h2 small{{display:block;font-size:16px;font-weight:600;opacity:.85;margin-top:2px}}
.sec{{padding:12px 24px 6px}} .sec h3{{font-size:17px;letter-spacing:3px;color:#1CA39E;margin-bottom:4px}}
.li{{display:flex;justify-content:space-between;gap:16px;font-size:20px;padding:7px 0;border-bottom:1px dashed #cfd8e0}} .li span{{color:#3b5875}} .li em{{font-style:normal;font-size:15px;display:block;color:#7a8c9c}} .li b{{white-space:nowrap}}
.tot{{display:flex;justify-content:space-between;font-size:22px;font-weight:800;padding:10px 0 4px}}
.bal{{margin:8px 24px 18px;padding:14px 20px;border-radius:12px;background:#eaf6f5;display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:22px}}
.bal b{{font-family:Anton;font-weight:400;font-size:40px;color:#1CA39E}}
.f{{font-size:20px;line-height:1.7;padding:14px 24px}} .f b{{color:#0A2E52}} .f .eq{{background:#f1f5f9;border-radius:10px;padding:10px 16px;margin:8px 0;font-weight:700}}
table{{width:100%;border-collapse:collapse;font-size:18px}} th{{text-align:left;font-size:15px;letter-spacing:1px;color:#3b5875;padding:10px 8px;border-bottom:2px solid #0A2E52}}
td{{white-space:nowrap;padding:8px 8px;border-bottom:1px solid #e3e8ed}} td.n{{font-weight:700}} td.r,th.r{{text-align:right}} tr:nth-child(even) td{{background:#f7f9fb}}
.tw{{padding:6px 16px 14px}} b.ok{{color:#11806f}} b.lh{{color:#7a4fb5}} b.no{{color:#c0392b}}
.ft{{margin-top:24px;font-size:18px;color:#3b5875;line-height:1.6;border-top:2px solid #cfd8e0;padding-top:14px}}
</style></head><body><div class="p">
<div class="hd"><img src="data:image/png;base64,{logo}"><div><h1>QUYẾT TOÁN QUỸ GIẢI <i>CÚP MÙA ẤM YMY 2026</i></h1><p>Ocean City FC · 25 cầu thủ · Quyết toán xong 31/12/2026 · Tiền thừa đã chuyển thành quỹ đóng dần CLB</p></div></div>
<div class="tk"><div class="k"><span>CHI PHÍ GIẢI THỰC TẾ</span><b>{f(CP)}</b><small>lệ phí + bánh mì − BTC hoàn (không gồm áo)</small></div>
<div class="k"><span>1 SUẤT (TV 100%)</span><b>{f(int(S1))}</b><small>+ áo 220.000 = {f(int(S1+AO))}/người</small></div>
<div class="k"><span>½ SUẤT (GK/SV 50%)</span><b>{f(int(S05))}</b><small>+ áo 220.000 = {f(int(S05+AO))}/người</small></div>
<div class="k t"><span>CÒN PHẢI THU</span><b>{f(thu)}</b><small>5 người · đã xử lý tiền thừa {f(hoan)} (18 người)</small></div></div>
<div class="two">
<div class="box g"><h2>THU – CHI QUỸ GIẢI<small>Tab QUỸ GIẢI, đến 31/12/2026</small></h2>
<div class="sec"><h3>THU</h3>
<div class="li"><span>Phí giải cầu thủ đã đóng<em>gồm tiền áo 220k/người</em></span><b>{f(dong)}</b></div>
<div class="li"><span>BTC Eleven Open League hoàn trả<em>26/12 · hoàn sau phạt 4.257.250 + thưởng 500.000</em></span><b>{f(HOAN)}</b></div>
<div class="tot"><span>Tổng thu</span><span>{f(dong+HOAN)}</span></div></div>
<div class="sec"><h3>CHI</h3>
<div class="li"><span>Lệ phí tham dự giải<em>03/12 nộp BTC</em></span><b>{f(LEPHI)}</b></div>
<div class="li"><span>Áo đấu 25 cầu thủ → hoàn Quỹ CLB<em>25 × 220.000</em></span><b>{f(AO*25)}</b></div>
<div class="li"><span>Chi khác (bánh mì)</span><b>{f(KHAC)}</b></div>
<div class="tot"><span>Tổng chi</span><span>{f(LEPHI+AO*25+KHAC)}</span></div></div>
<div class="bal"><span>Dư trước quyết toán</span><b>{f(dong+HOAN-LEPHI-AO*25-KHAC)}</b></div>
<div class="sec" style="padding-bottom:16px"><h3>QUYẾT TOÁN 31/12</h3>
<div class="li"><span>− Tiền thừa 16 người → Quỹ đóng dần CLB<em>7 × 551k · 4 × 51k · 7 × 165k (gồm Gia Huy)</em></span><b>{f(hoan-330000)}</b></div>
<div class="li"><span>− Anh Quân, Tín: 165k/người cấn trừ liên hoan<em>+ mỗi người CK thêm 15k → liên hoan xong</em></span><b>330.000</b></div>
<div class="li"><span>Quỹ giải sau quyết toán</span><b style="color:#c0392b">−{f(hoan-(dong+HOAN-LEPHI-AO*25-KHAC))}</b></div>
<div class="li"><span>+ Còn phải thu 5 người</span><b>{f(thu)}</b></div>
<div class="tot"><span>Thu đủ → còn lại (làm tròn)</span><span>{f(thu_giai-chi_giai)}</span></div></div></div>
<div class="box"><h2>CÁCH TÍNH<small>Suất TV 100% · GK/SV 50% · tiền áo 220k tính riêng</small></h2>
<div class="f">
<div class="eq">Chi phí giải = 9.000.000 + 227.000 − 4.757.250 = {f(CP)}</div>
<div class="eq">Số suất = 14 TV × 1 + 11 GK/SV × 0,5 = {str(suat).replace('.',',')} suất</div>
<div class="eq">1 suất = {f(CP)} ÷ {str(suat).replace('.',',')} ≈ {f(int(S1))} · ½ suất ≈ {f(int(S05))}</div>
<b>Mỗi người phải chịu</b> = áo 220.000 + phần chi giải.<br>
· TV: 220.000 + {f(int(S1))} = <b>{f(int(S1+AO))}</b><br>
· GK/SV: 220.000 + {f(int(S05))} = <b>{f(int(S05+AO))}</b><br>
<b>Quyết toán</b> = đã đóng − phải chịu.<br>· Thừa → chuyển thành <b>quỹ đóng dần</b> ở Quỹ CLB (tiền thừa để cho quý sau).<br>· Thiếu → <b>còn phải đóng</b>, CK ghi "PHI GIAI".<br>
Làm tròn đến nghìn đồng; phần lẻ {f(int(thu_giai-chi_giai))}đ để lại quỹ.</div></div>
</div>
<div class="box" style="margin-top:28px"><h2>QUYẾT TOÁN TỪNG CẦU THỦ<small>25 cầu thủ đăng ký thi đấu</small></h2><div class="tw"><table>
<tr><th>#</th><th>Họ và tên</th><th>Loại</th><th>Suất</th><th class="r">Đã đóng</th><th class="r">Áo đấu</th><th class="r">Phần chi giải</th><th class="r">Phải chịu</th><th class="r">Quyết toán</th></tr>{rows}
<tr><td></td><td class="n">TỔNG</td><td></td><td>{str(suat).replace('.',',')}</td><td class="r"><b>{f(dong)}</b></td><td class="r"><b>{f(AO*25)}</b></td><td class="r"><b>{f(int(14*S1+11*S05))}</b></td><td class="r"><b>{f(int(14*(S1+AO)+11*(S05+AO)))}</b></td><td class="r"><b class="ok">Đã xử lý {f(hoan)}</b> · <b class="no">Còn thu {f(thu)}</b></td></tr></table></div></div>
<div class="ft">• BTC hoàn 4.757.250 = hoàn trả sau phạt 4.257.250 (đã trừ 2 thẻ vàng 100.000) + tiền thưởng 500.000; tính chung vào chi phí giải của cả đội.<br>
• Tiền thừa phí giải không chuyển trả lại mà giữ làm <b>quỹ đóng dần</b> của từng người ở Quỹ CLB, để cho quý sau (Quỹ CLB chưa bắt đầu tính theo quý). Xem số dư trong app: Quỹ › Ví của tôi.<br>
• Lê Anh Quân, Dương Trường Tín: tiền liên hoan 180k = 165k cấn trừ + 15k đã CK. Tiền liên hoan đã thu đủ 2.759.000.<br>
• 5 bạn còn thiếu (Xuân Vũ, Sáp, Văn Trường, Tuấn Mạnh, Minh Khôi): quét QR trong app hoặc CK nội dung "PHI GIAI".</div>
</div></body></html>'''
open('qt.html', 'w').write(html)
