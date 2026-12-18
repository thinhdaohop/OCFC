import base64,json
logo=base64.b64encode(open(''+__import__('os').path.join(__import__('os').path.dirname(__file__),'../../logo.png')+'','rb').read()).decode()
def f(n): return f"{n:,}".replace(",",".")
# Số liệu cập nhật 12h 18/12/2026 (tab 2026 cột T12, PHÍ GIẢI, BÁO CÁO 2 QUỸ)
# (tên, loại, đã đóng quỹ quý)
quy=[("Đặng Trường Sơn","TV",1500000),("Đào Hợp Thịnh","TV",1500000),("Nguyễn Đức Thắng","TV",1500000),("Phan Phú Lâm","TV",1500000),
("Khổng Văn Chiến","SV",500000),("Phạm Quang Anh","SV",500000),("Dương Trường Tín","SV",500000),("Đặng Văn Linh","SV",500000),
("Lưu Gia Huy","SV",250000),
("Đức Anh","TV",0),("Phạm Minh Tiến","TV",0),("Lưu Xuân Vũ","TV",0),("Nguyễn Văn Trường","TV",0),("Nguyễn Mạnh Cường","TV",0),("Phạm Văn Tùng","TV",0),
("Nguyễn Xuân Trường","TV",0),("Phạm Văn Tâm","TV",0),("Dương Việt Bắc","TV",0),("Nguyễn Hồng Vinh","TV",0),("Nguyễn Nam","TV",0),("Hùng Khánh","TV",0),("Nguyễn Đức Tài","TV",0),
("Lê Văn Sáp","TV",0),("Nguyễn Như Toàn","TV",0),("Nguyễn Đình Dương","TV",0),("Mừng Vũ","TV",0),
("Nguyễn Văn Quang","GK",0),("Nguyễn Văn Thoại","GK",0),("Nguyễn Tuấn Anh","SV",0),("Phạm Đức Ninh","SV",0),("Lê Anh Quân","SV",0),("Nguyễn Đức Anh","SV",0),
("Vũ Tuấn Mạnh","SV",0),("Nguyễn Hoàng Quân","SV",0),("Đỗ Việt Minh Khôi","SV",0)]
giai=[("Đặng Trường Sơn","TV",1000000),("Đào Hợp Thịnh","TV",1000000),("Nguyễn Đức Thắng","TV",1000000),("Phan Phú Lâm","TV",1000000),("Nguyễn Nam","TV",1000000),("Nguyễn Đức Tài","TV",1000000),("Nguyễn Đình Dương","TV",1000000),
("Nguyễn Văn Quang","GK",500000),("Nguyễn Văn Thoại","GK",500000),("Phạm Quang Anh","SV",500000),("Dương Trường Tín","SV",500000),("Lê Anh Quân","SV",500000),("Đặng Văn Linh","SV",500000),("Nguyễn Đức Anh","SV",500000),("Lưu Gia Huy","SV",500000),("Nguyễn Hoàng Quân","SV",500000),
("Nguyễn Xuân Trường","TV",500000),("Hùng Khánh","TV",500000),("Nguyễn Như Toàn","TV",500000),("Mừng Vũ","TV",500000),
("Nguyễn Văn Trường","TV",220000),("Vũ Tuấn Mạnh","SV",220000),
("Lưu Xuân Vũ","TV",0),("Lê Văn Sáp","TV",0),("Đỗ Việt Minh Khôi","SV",0)]
def phiQ(l): return 1500000 if l=="TV" else 500000
def phiG(l): return 1000000 if l=="TV" else 500000
def rows(ds,phi):
    h="";tp=td=0
    for i,(t,l,d) in enumerate(ds,1):
        p=phi(l);c=p-d;tp+=p;td+=d
        st='<b class="ok">✓ Đủ</b>' if c==0 else (f'<b class="part">Thiếu {f(c)}</b>' if d else '<b class="no">Chưa đóng</b>')
        h+=f'<tr><td>{i}</td><td class="n">{t}</td><td>{l}</td><td class="r">{f(p)}</td><td class="r">{f(d)}</td><td>{st}</td></tr>'
    return h,tp,td
qh,qp,qd=rows(quy,phiQ); gh,gp,gd=rows(giai,phiG)
assert len(quy)==35 and len(giai)==25 and qd==8250000 and gd==13940000, (qd,gd)
TT=8470000+13940000+1200000; TC=10406500+9227000+1200000; CLB=3563500; GIAI=-787000
assert TT-TC==2776500 and CLB+GIAI==2776500
html=f'''<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Anton&family=Be+Vietnam+Pro:wght@500;600;700;800&display=swap" rel="stylesheet"><style>
*{{box-sizing:border-box;margin:0}} body{{background:#F8F8F1}}
.p{{width:1600px;padding:56px 60px 50px;font-family:'Be Vietnam Pro';color:#0A2E52;background:#F8F8F1}}
.hd{{display:flex;align-items:center;gap:28px;border-bottom:6px solid #0A2E52;padding-bottom:24px}}
.hd img{{width:120px}} .hd h1{{font-family:Anton;font-weight:400;font-size:64px;letter-spacing:1px;line-height:1}} .hd h1 i{{font-style:normal;color:#1CA39E}}
.hd p{{font-size:24px;font-weight:600;margin-top:8px;color:#3b5875}}
.tk{{margin:30px 0 8px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px}}
.k{{background:#0A2E52;color:#F8F8F1;padding:22px 28px;border-radius:14px}} .k span{{font-size:20px;font-weight:600;letter-spacing:2px;opacity:.8}}
.k b{{display:block;font-family:Anton;font-weight:400;font-size:56px;margin-top:6px}} .k.t{{background:#1CA39E}}
.note{{font-size:19px;color:#3b5875;margin:10px 0 28px}}
.two{{display:grid;grid-template-columns:1fr 1fr;gap:28px}}
.box{{background:#fff;border:3px solid #0A2E52;border-radius:16px;overflow:hidden}}
.box h2{{background:#0A2E52;color:#F8F8F1;font-size:28px;font-weight:800;padding:16px 24px;letter-spacing:1px}} .box.g h2{{background:#1CA39E}} .box.g{{border-color:#1CA39E}}
.box h2 small{{display:block;font-size:17px;font-weight:600;opacity:.85;letter-spacing:0;margin-top:2px}}
.sec{{padding:14px 24px 6px}} .sec h3{{font-size:18px;letter-spacing:3px;color:#1CA39E;margin-bottom:6px}}
.li{{display:flex;justify-content:space-between;gap:16px;font-size:20px;padding:7px 0;border-bottom:1px dashed #cfd8e0}} .li span{{color:#3b5875}} .li em{{font-style:normal;font-size:15px;display:block;color:#7a8c9c}}
.li b{{white-space:nowrap}} .tot{{display:flex;justify-content:space-between;font-size:22px;font-weight:800;padding:10px 0 4px}}
.bal{{margin:8px 24px 20px;padding:14px 20px;border-radius:12px;background:#eaf6f5;display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:24px}}
.bal b.neg{{color:#c0392b !important}} .bal b{{font-family:Anton;font-weight:400;font-size:44px;color:#1CA39E}} .box:not(.g) .bal{{background:#e6edf4}} .box:not(.g) .bal b{{color:#0A2E52}}
.due{{margin:0 24px 20px;font-size:18px;color:#3b5875}}
table{{width:100%;border-collapse:collapse;font-size:17px}} th{{text-align:left;font-size:15px;letter-spacing:1px;color:#3b5875;padding:10px 8px;border-bottom:2px solid #0A2E52}}
td{{white-space:nowrap;padding:7px 6px;border-bottom:1px solid #e3e8ed}} td.n{{font-weight:700}} td.r,th.r{{text-align:right}} tr:nth-child(even) td{{background:#f7f9fb}}
.tw{{padding:6px 16px 14px}}
b.ok{{color:#11806f}} b.part{{color:#c07a00}} b.no{{color:#c0392b}}
.tn{{margin-top:24px;background:#fff;border:3px solid #2e9e5b;border-radius:14px;padding:16px 24px;display:flex;justify-content:space-between;font-size:21px;color:#1f6e40}}
.ft{{margin-top:26px;font-size:18px;color:#3b5875;line-height:1.6;border-top:2px solid #cfd8e0;padding-top:16px}}
</style></head><body><div class="p">
<div class="hd"><img src="data:image/png;base64,{logo}"><div><h1>BÁO CÁO THU CHI <i>OCEAN CITY FC</i></h1><p>Cập nhật 12h00 18/12/2026 · Tách riêng Quỹ CLB, Quỹ giải và Quỹ thiện nguyện</p></div></div>
<div class="tk"><div class="k"><span>TỔNG THU (TÀI KHOẢN)</span><b>{f(TT)}</b></div><div class="k"><span>TỔNG CHI (TÀI KHOẢN)</span><b>{f(TC)}</b></div><div class="k t"><span>SỐ DƯ TÀI KHOẢN</span><b>{f(TT-TC)}</b></div></div>
<p class="note">Số dư {f(TT-TC)} = Quỹ CLB {f(CLB)} + Quỹ giải −{f(-GIAI)} + Quỹ thiện nguyện 0 (Quỹ CLB đang ứng trước cho giải). Khớp số dư BIDV. Không tính 5.500.000 Quỹ giải hoàn tiền áo cho Quỹ CLB (chuyển nội bộ).</p>
<div class="two">
<div class="box"><h2>① QUỸ CLB (sinh hoạt nội bộ)<small>Quý T12–T2 · TV 1.500.000 · GK/SV 500.000</small></h2>
<div class="sec"><h3>THU</h3>
<div class="li"><span>Quỹ TV (4 người × 1.500.000)<em>Trường Sơn, Hợp Thịnh, Đức Thắng, Phú Lâm</em></span><b>6.000.000</b></div>
<div class="li"><span>Quỹ SV (4 người × 500.000)<em>Trường Tín, Quang Anh, Văn Chiến, Văn Linh</em></span><b>2.000.000</b></div>
<div class="li"><span>Quỹ đóng dần<em>Gia Huy 250.000</em></span><b>250.000</b></div>
<div class="li"><span>Tiền áo đấu<em>Khổng Văn Chiến (không đá giải) 220.000</em></span><b>220.000</b></div>
<div class="li"><span>Quỹ giải hoàn tiền áo<em>25 bộ của 25 cầu thủ giải × 220.000</em></span><b>5.500.000</b></div>
<div class="tot"><span>Tổng thu</span><span>13.970.000</span></div></div>
<div class="sec"><h3>CHI</h3>
<div class="li"><span>Áo đấu 32 bộ<em>32 × 220.000</em></span><b>7.040.000</b></div>
<div class="li"><span>Áo bib, cờ lưu niệm, băng đeo tay</span><b>1.261.000</b></div>
<div class="li"><span>Backdrop, liên hoan sự kiện</span><b>1.600.000</b></div>
<div class="li"><span>Chụp ảnh<em>06/12 · dịch vụ chụp ảnh ngày 05/12</em></span><b>500.000</b></div>
<div class="li"><span>Phí quản lý tài khoản ngân hàng</span><b>5.500</b></div>
<div class="tot"><span>Tổng chi</span><span>10.406.500</span></div></div>
<div class="bal"><span>Dư quỹ CLB</span><b>{f(CLB)}</b></div>
<p class="due">Áo 32 bộ: 7.040.000 − hoàn 5.500.000 (25 cầu thủ giải) − 220.000 (Văn Chiến) → Quỹ CLB chịu 1.320.000 cho 6 bộ dự phòng.<br>Còn phải thu quý T12–T2: <b>{f(qp-qd)}</b> · {sum(1 for x in quy if x[2]<phiQ(x[1]))}/{len(quy)} người chưa đủ</p></div>
<div class="box g"><h2>② QUỸ GIẢI Cúp Mùa Ấm YMY 2026<small>Phí giải (đã gồm áo 220k) · TV 1.000.000 · GK/SV 500.000 · 25 cầu thủ</small></h2>
<div class="sec"><h3>THU</h3>
<div class="li"><span>Phí giải đã đóng<em>{sum(1 for x in giai if x[2]>=phiG(x[1]))} người đủ, 4 người đóng một phần</em></span><b>13.500.000</b></div>
<div class="li"><span>Tiền áo đấu<em>Trường Anh (Văn Trường) 220.000, Tuấn Mạnh 220.000 – trừ vào phí giải</em></span><b>440.000</b></div>
<div class="tot"><span>Tổng thu</span><span>13.940.000</span></div></div>
<div class="sec"><h3>CHI</h3>
<div class="li"><span>Lệ phí tham dự giải<em>Nộp BTC (03/12)</em></span><b>9.000.000</b></div>
<div class="li"><span>Hoàn tiền áo cho Quỹ CLB<em>25 cầu thủ × 220.000</em></span><b>5.500.000</b></div>
<div class="li"><span>Chi khác của giải<em>Bánh mì, nước</em></span><b>227.000</b></div>
<div class="tot"><span>Tổng chi</span><span>14.727.000</span></div></div>
<div class="bal"><span>Dư quỹ giải</span><b class="neg">−{f(-GIAI)}</b></div>
<p class="due">Phí giải phải thu: {f(gp)} · đã thu {f(gd)} · <b>còn thiếu {f(gp-gd)}</b> ({sum(1 for x in giai if x[2]<phiG(x[1]))} người). Thu đủ và không phát sinh thêm → dư {f(gp-gd+GIAI)}, quyết toán hoàn lại từng người.</p></div>
</div>
<div class="tn"><span>💚 <b>QUỸ THIỆN NGUYỆN</b> – ủng hộ trẻ em vùng cao Yên Minh, Tuyên Quang (ví riêng)</span><span>Thu <b>1.200.000</b> · Chi <b>1.200.000</b> · Dư <b>0</b> (đã trao hết)</span></div>
<div class="two" style="margin-top:28px">
<div class="box"><h2>DANH SÁCH ĐÓNG QUỸ QUÝ T12–T2<small>{len(quy)} thành viên đang sinh hoạt</small></h2><div class="tw"><table><tr><th>#</th><th>Họ và tên</th><th>Loại</th><th class="r">Mức quỹ</th><th class="r">Đã đóng quỹ</th><th>Tình trạng</th></tr>{qh}
<tr><td></td><td class="n">TỔNG</td><td></td><td class="r"><b>{f(qp)}</b></td><td class="r"><b>{f(qd)}</b></td><td><b class="no">Thiếu {f(qp-qd)}</b></td></tr></table></div></div>
<div class="box g"><h2>DANH SÁCH ĐÓNG PHÍ GIẢI<small>{len(giai)} cầu thủ đăng ký thi đấu</small></h2><div class="tw"><table><tr><th>#</th><th>Họ và tên</th><th>Loại</th><th class="r">Mức phí giải</th><th class="r">Đã đóng giải</th><th>Tình trạng</th></tr>{gh}
<tr><td></td><td class="n">TỔNG</td><td></td><td class="r"><b>{f(gp)}</b></td><td class="r"><b>{f(gd)}</b></td><td><b class="no">Thiếu {f(gp-gd)}</b></td></tr></table></div></div>
</div>
<div class="ft">• Đã nộp tiền áo 220.000: <b>Khổng Văn Chiến</b> (không đá giải → Quỹ CLB), <b>Trường Anh</b> và <b>Tuấn Mạnh</b> (đá giải → Quỹ giải, trừ vào phí giải).<br>
• Thủ môn (GK) đóng quỹ quý 500.000 như SV: Nguyễn Văn Quang, Nguyễn Văn Thoại. Lưu Gia Huy đã đóng dần 250.000 quỹ quý.<br>
• Áo đấu: Quỹ CLB mua 32 bộ; 25 cầu thủ dự giải trả áo trong phí giải → Quỹ giải đã hoàn 5.500.000 cho Quỹ CLB.<br>
• Khoản có nội dung "thiện nguyện"/"ủng hộ" vào ví thiện nguyện riêng, không tính vào Quỹ CLB và Quỹ giải.<br>
• Cách ghi khi một người chuyển nhiều lần: 500k đầu (SV/GK) hoặc 1tr đầu (TV) vào <b>phí giải</b>, phần còn lại vào <b>quỹ quý</b>. VD: Gia Huy 750k = 500k phí giải + 250k quỹ.<br>
• Quét QR trong app, ghi nội dung "QUY" để đóng quỹ CLB, "PHI GIAI" để đóng phí giải.</div>
</div></body></html>'''
open('bc.html','w').write(html)
