import base64,json,sys,os
logo=base64.b64encode(open(''+__import__('os').path.join(__import__('os').path.dirname(__file__),'../../logo.png')+'','rb').read()).decode()
def b64(p):
    ext='png' if p.endswith('png') else 'jpeg'; return f"data:image/{ext};base64,"+base64.b64encode(open(p,'rb').read()).decode()
def poster(d,out):
    ten=d["ten"].upper().split(); ho=" ".join(ten[:-1]); tc=ten[-1]
    tcs=230 if len(tc)<=5 else 200 if len(tc)<=7 else 170
    if d.get("cut"): ph=f'<div class="cutw"><img src="{b64(d["cut"])}"></div>'
    elif d.get("anh"): ph=f'<div class="phm"><img src="{b64(d["anh"])}"></div>'
    else: ph='''<div class="phm sil"><svg viewBox="0 0 800 1400" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E5B8A"/><stop offset="1" stop-color="#0A2E52"/></linearGradient></defs><circle cx="430" cy="420" r="185" fill="url(#g)"/><path d="M90 1400 C90 980 230 700 430 700 C630 700 770 980 770 1400Z" fill="url(#g)"/></svg></div>'''
    cap='<span class="cap">C</span><span class="tag dt">ĐỘI TRƯỞNG</span>' if d.get("doiTruong") else ('<span class="tag dt">ĐỘI PHÓ</span>' if d.get("doiPho") else '')
    nick=f'<span class="tag">{d["bietdanh"].upper()}</span>' if d.get("bietdanh") else ''
    html=f'''<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Anton&family=Be+Vietnam+Pro:wght@500;700;800&display=swap" rel="stylesheet"><style>
*{{box-sizing:border-box;margin:0}}
.p{{width:1600px;height:2000px;position:relative;overflow:hidden;font-family:'Be Vietnam Pro',sans-serif;color:#0A2E52;
 background:linear-gradient(115deg,rgba(255,255,255,0) 0 38%,rgba(255,255,255,.55) 38% 47%,rgba(255,255,255,0) 47% 100%),
 linear-gradient(115deg,rgba(10,46,82,0) 0 58%,rgba(10,46,82,.025) 58% 70%,rgba(10,46,82,0) 70%),
 repeating-linear-gradient(115deg,rgba(10,46,82,0) 0 44px,rgba(10,46,82,.045) 44px 46px),#F8F8F1}}
.kick{{position:absolute;top:118px;left:0;right:0;text-align:center;font-weight:800;font-size:34px;letter-spacing:20px;padding-left:20px}}
.title{{position:absolute;top:96px;left:0;right:0;text-align:center;font-family:Anton;font-size:338px;line-height:1;letter-spacing:0;white-space:nowrap}}
.title i{{font-style:normal;color:#1CA39E}}
.wm{{position:absolute;right:-40px;top:500px;font-family:Anton;font-size:1150px;line-height:.82;color:rgba(28,163,158,.07);letter-spacing:-10px}}
.phw{{position:absolute;right:0;top:360px;width:900px;height:1570px;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 22%,#000 100%);mask-image:linear-gradient(to right,transparent 0,#000 22%,#000 100%)}}
.phm{{width:100%;height:100%;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 9%,#000 78%,transparent 99%);mask-image:linear-gradient(to bottom,transparent 0,#000 9%,#000 78%,transparent 99%)}}
.phm img{{width:100%;height:100%;object-fit:cover;object-position:50% 0;filter:saturate(1.04) contrast(1.03)}}
.cutw{{position:absolute;inset:0;-webkit-mask-image:linear-gradient(to bottom,#000 0,#000 86%,transparent 100%);mask-image:linear-gradient(to bottom,#000 0,#000 86%,transparent 100%)}}
.cutw img{{position:absolute;bottom:0;left:0;width:100%;height:1480px;object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 24px 36px rgba(10,46,82,.22))}}
.phw.c{{-webkit-mask-image:none;mask-image:none;right:-50px;width:980px;top:420px;height:1580px}}
.phm.sil svg{{width:100%;height:100%;opacity:.22}} .phm.sil{{position:relative}} .phm.sil:after{{content:'ẢNH CẦU THỦ';position:absolute;left:0;right:0;bottom:34%;text-align:center;font-weight:800;letter-spacing:12px;font-size:30px;color:rgba(10,46,82,.35)}}
.side{{position:absolute;right:46px;top:1120px;transform:rotate(90deg);transform-origin:right top;font-weight:700;font-size:22px;letter-spacing:9px;color:#1CA39E;white-space:nowrap}}
.left{{position:absolute;left:108px;top:880px;width:760px;z-index:3}}
.shield{{width:150px;height:186px;display:block;margin-bottom:44px;filter:drop-shadow(0 10px 18px rgba(10,46,82,.22))}}
.tags{{display:flex;gap:14px;align-items:center;margin-bottom:26px}}
.tag{{display:inline-block;white-space:nowrap;background:#1CA39E;color:#F8F8F1;font-weight:800;font-size:38px;letter-spacing:9px;padding:10px 24px 10px 30px}}
.tag.dt{{background:#0A2E52;font-size:30px;letter-spacing:7px;padding:12px 20px 12px 26px}}
.cap{{flex:none;width:66px;height:66px;border-radius:50%;background:#F8F8F1;border:5px solid #1CA39E;color:#1CA39E;font-family:Anton;font-size:40px;display:flex;align-items:center;justify-content:center}}
.ho{{font-family:Anton;font-size:96px;line-height:1.05;letter-spacing:2px}}
.tc{{font-family:Anton;font-size:{tcs}px;line-height:1.08;letter-spacing:3px;margin-top:26px}}
.so{{font-family:Anton;font-size:112px;color:#1CA39E;margin-top:34px;display:flex;align-items:center;gap:26px;line-height:1}}
.so s{{display:inline-block;width:5px;height:88px;background:#1CA39E;opacity:.55;text-decoration:none}}
.logo{{position:absolute;left:108px;bottom:90px;z-index:3}} .logo .shield{{width:170px;height:211px;margin:0}}
.ft b{{display:block;font-family:Anton;font-size:64px;letter-spacing:2px;font-weight:400}}
.ft span{{display:block;color:#1CA39E;font-weight:700;font-size:28px;letter-spacing:10px;margin-top:10px}}
</style></head><body><div class="p">
<div class="title">OCEAN <i>CITY</i></div>
<div class="wm">{d["so"]}</div>
<div class="phw{' c' if d.get('cut') else ''}">{ph}</div>
<div class="side">CÚP TỨ HÙNG YMY · MÙA ẤM 2026</div>
<div class="left">

<div class="tags">{nick}{cap}</div>
<div class="ho">{ho}</div><div class="tc">{tc}</div>
<div class="so">{(d["so"]+'<s></s>') if d["so"] else ''}{d["vitri"].upper()}</div></div>
<div class="logo"><svg class="shield" viewBox="0 0 150 186"><path d="M75 4 L142 22 L142 92 C142 140 112 168 75 182 C38 168 8 140 8 92 L8 22 Z" fill="#0A2E52"/>
<path d="M75 14 L132 29 L132 92 C132 133 107 157 75 170 C43 157 18 133 18 92 L18 29 Z" fill="#F8F8F1"/>
<image href="data:image/png;base64,{logo}" x="27" y="30" width="96" height="96"/>
<text x="75" y="140" text-anchor="middle" font-family="Anton" font-size="13.5" fill="#0A2E52" letter-spacing="1">OCEAN CITY FC</text></svg></div>
</div></body></html>'''
    open(out,'w').write(html)
for i,a in enumerate(sys.argv[1:]):
    d=json.loads(a); poster(d,d["out"])
