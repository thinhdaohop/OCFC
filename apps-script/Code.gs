/**
 * QUỸ OCEAN CITY FC (OCFC) 2026 – Tự động cập nhật quỹ từ thông báo ngân hàng + báo Zalo
 * Bản nhân bản độc lập cho Ocean City FC, dựng từ bot quỹ + App CLB v32.
 * v2 (01/12/2026): quỹ đóng theo QUÝ (TV 1.500.000đ, GK/SV 500.000đ; quý T12–T2, T3–T5, T6–T8, T9–T11)
 *   + phí giải Cúp Tứ Hùng YMY Mùa Ấm 2026 (TV 1.000.000đ, GK/SV 500.000đ) – tab PHÍ GIẢI.
 *   Tiền vào: trừ phí giải còn thiếu trước (CHỈ người có "x" ở cột Đăng ký), phần còn lại vào quỹ (đủ quý thì tick, lẻ giữ ở "Quỹ đóng dần").
 *   v17: tiền giải ghi riêng ở tab QUỸ GIẢI (sổ thu/chi riêng), không cộng vào THU CHI / tab 2026. Số dư tài khoản = Quỹ CLB + Quỹ giải.
 *   v24: dò tên bỏ đuôi "toi <STK> DAO HOP THINH tai BIDV" (VCB) – không nhận nhầm chủ TK quỹ; bí danh "truong beo".
 *   v29: CK có "liên hoan" → Thu hoàn ứng liên hoan (trừ khoản tạm ứng trên tab PHẢI THU tháng, ghi vào Khoản thu khác).
 *   v28: TẠM TẮT tin Zalo vote / điểm danh / check-in / chia team / đăng ký giải – chỉ gửi tin tài chính (ZALO_CHI_TAI_CHINH).
 *   v27: thiện nguyện "… cho <tên>" ghi cho người được góp hộ; nhận cả viết sai/thiếu dấu ("Thien Nguen", "thien ngyen", "tu thien"); tiền mặt (Nguồn = "Tiền mặt", ô D4) không tính khi đối chiếu số dư ngân hàng.
 *   v26: QUỸ THIỆN NGUYỆN (ủng hộ trẻ em vùng cao Yên Minh, Tuyên Quang) – ví riêng: ND có "thiện nguyện" / "ủng hộ" (thu hoặc chi) → tab QUỸ THIỆN NGUYỆN, không vào Quỹ CLB / Quỹ giải. Số dư TK = CLB + Giải + Thiện nguyện.
 *   v25: giải ngoài có Đội tham dự (tên, logo, bảng), DS đăng ký thi đấu (lấy cột Đăng ký tab PHÍ GIẢI, 25/32), Lịch – kết quả – sự kiện, BXH, Thống kê (tab ĐỘI GIẢI, LỊCH GIẢI, SỰ KIỆN GIẢI tự tạo).
 *   v23: tiền áo đấu (ND có "ao") là phiếu thu riêng: người đá giải → QUỸ GIẢI "Tiền áo đấu" (gồm trong phí giải); người khác → Quỹ CLB "Thu tiền áo đấu", không tính quỹ.
 *   v22: bot không còn nhận nhầm tên từ chữ "tai" (tiền tố ngân hàng) và "tien"/"ao" trong nội dung (vd "tien quan ao" → Minh Tiến, Đức Tài).
 *   v21: tab 2026 cột C = TYPE (Player / Stu / Guest), không còn trạng thái Guest. Trạng thái chỉ Active / Inactive / Left (Guest để trống).
 *        Guest = tham gia ngắn hạn (thử việc, khách mời, chỉ đá giải): không đóng quỹ, không điểm danh/vote/check-in; đá giải/giao hữu thì tính phí tại đó.
 *        Mức GK lấy từ Vị trí đá = GK (HỒ SƠ). Vị trí đá: GK / DF / MF / FW. Cột "Loại" HỒ SƠ bỏ, gộp vào TYPE.
 *   v18: nút "Đăng ký đá giải" trong app → cột Đăng ký tab PHÍ GIẢI = "chờ" → admin duyệt ("x", phát sinh phí giải) / không duyệt / rút. Báo nhóm Zalo.
 *   v17: khoản chi nhận diện theo SỔ trước (giải: le phi / tham du giai / hoan phi giai → QUỸ GIẢI), bỏ từ khoá "cup" ở Quà tặng; thêm bib, cờ lưu niệm, băng đeo tay vào Dụng cụ.
 *   ND chỉ ghi quỹ (không nhắc giải) và chẵn quý → vào quỹ luôn. ND ghi giai/tuhung/cup → phí giải.
 * Khác biệt: lỗi thi đấu / thẻ = 0đ (chỉ ghi nhận), mọi lỗi nội quy đồng giá 50.000đ/lỗi;
 * STK, ngân hàng, chủ TK, tọa độ sân, đơn giá sân/trọng tài/media đọc từ Script Properties.
 * ------------------------------------------------------------------
 * MacroDroid gọi: <URL /exec>?token=<SECRET_TOKEN>&text={notification}
 *
 * Quy tắc hạch toán:
 *  - Chỉ nhận thông báo của tài khoản quỹ OCFC (Script Property ACCOUNT_STK).
 *  - Quỹ quý   → tick ô tháng đầu quý (T3/T6/T9/T12) + 2 tháng kèm trên tab 2026 (ưu tiên trả nợ trong [T]-PHẢI THU trước)
 *                 + cập nhật bảng THU của tab [T]-THU CHI (trong kỳ / kỳ trước / kỳ sau).
 *  - Tiền phạt  → cộng vào cột ĐÃ THU của tab [T]-SAO ĐỎ.
 *  - Lãi BIDV   → mục "10. Khoản thu khác" của [T]-THU CHI.
 *  - Tiền RA    → bảng CHI của [T]-THU CHI + bảng chi theo tuần của tab 2026 (sân/tài/media tích, nước/khác cộng tiền).
 *  - Mỗi giao dịch: đối soát "Số dư cuối" BIDV với ô Cuối tháng của [T]-THU CHI, lệch thì báo Zalo.
 *  - Trường hợp không chắc chắn (không rõ tên, số tiền lạ, tài trợ, nộp thừa...)
 *    → KHÔNG ghi gì, chỉ báo Zalo 🟡 để thủ quỹ xử lý. Không phán bừa, không ép cho khớp.
 *  - Không tạo Notes/Comments trên trang tính.
 *
 * Script Properties (⚙️ Cài đặt dự án > Thuộc tính tập lệnh):
 *   SECRET_TOKEN   (bắt buộc)
 *   ACCOUNT_STK    (bắt buộc) số tài khoản quỹ OCFC – thiếu thì bot báo lỗi, không xử lý
 *   BANK_NAME      (tuỳ chọn, mặc định BIDV) · BANK_OWNER (tên chủ TK in trên mã QR, không dấu)
 *   ZALO_BOT_TOKEN, ZALO_CHAT_ID (nhóm Zalo Ocean City FC), ZALO_CHI_CANH_BAO ("co" = chỉ gửi cảnh báo)
 *   APP_SAN_TEN, APP_SAN_LAT, APP_SAN_LNG (tọa độ sân để check-in GPS) · APP_SAN_BAN_KINH (m, mặc định 500)
 *   GIA_SAN, GIA_TRONG_TAI, GIA_MEDIA (tuỳ chọn, đơn giá/trận; để trống = ghi theo số tiền thực chi)
 */




// ====================== CẤU HÌNH ======================




var DEFAULT_STK = "";   // OCFC: không mặc định – bắt buộc khai ACCOUNT_STK trong Script Properties
function propSo_(k0) { try { return Number(String(PropertiesService.getScriptProperties().getProperty(k0) || "").replace(/[^\d.]/g, "")) || 0; } catch (x) { return 0; } }
function propStr_(k0, md) { try { return String(PropertiesService.getScriptProperties().getProperty(k0) || md || "").trim(); } catch (x) { return md || ""; } }
var TZ = "Asia/Ho_Chi_Minh";
var ROSTER_SHEET = "2026";
var ROSTER_FIRST_ROW = 18;   // dòng thành viên đầu tiên
var COL_NAME = 2, COL_POS = 3, COL_STATUS = 4, COL_T1 = 8; // B, C, D, H(=T1)..S(=T12)




var RATE_GK = 500000, RATE_TV = 1500000;   // OCFC: quỹ đóng theo QUÝ (GK/SV 500k/quý · TV 1,5tr/quý)
/** Quý bắt đầu từ T12: T12–T2 · T3–T5 · T6–T8 · T9–T11. Tháng đầu quý mang đơn giá cả quý, 2 tháng sau tick kèm (0đ). */
var THANG_DAU_QUY = [3, 6, 9, 12];
function laDauQuy_(k) { return k % 3 === 0; }
function dauQuy_(k) { var s = k - (k % 3); return s === 0 ? 12 : s; }   // T1, T2 → T12 (năm trước)
/** Các tháng của quý bắt đầu tháng s nằm trong sổ năm nay (T12 → chỉ T12; T1, T2 thuộc sổ năm sau). */
function thangCuaQuy_(s) { return s === 12 ? [12] : [s, s + 1, s + 2]; }
function tenQuy_(s) { return s === 12 ? "T12–T2" : "T" + s + "–T" + (s + 2); }
/** Phí giải Cúp Tứ Hùng YMY Mùa Ấm 2026 – trừ trước, phần còn lại vào quỹ. Mức từng người: tab PHÍ GIẢI. */
var GIAI = { ten: "Cúp Tứ Hùng YMY Mùa Ấm 2026", tab: "PHÍ GIẢI", TV: 1000000, GK: 500000,
  doiTruong: "Nguyễn Đức Thắng", doiPho: "Đào Hợp Thịnh",          // in trên danh sách đăng ký thi đấu
  soSuat: 0, trang1: 12, moiTrang: 16, moDangKy: true,               // moDangKy: false = khoá nút "Đăng ký đá giải" trong app                               // soSuat 0 = in toàn bộ; chốt 25 người thì đặt 25 (trang 1 = 12, trang sau = 13)
  mauA4: "1HEfNWMn4Qsfm4F1dWrBPfBA74m4YOL2XKeYPBGFKzpg" };          // file Slides mẫu khổ A4 dọc (thư mục code) – KHÔNG XOÁ                                         // 25 ô: trang 1 = 12, trang 2 = 13
function phiGiai_(pos) { return (pos === "GK" || pos === "Stu") ? GIAI.GK : GIAI.TV; }




/** Tên 1 chữ trùng từ thông dụng → không dùng làm bí danh đơn lẻ. */
var COMMON_WORDS = ["quy", "thang", "tuan", "ba", "hai", "tu", "son", "dung", "long", "duy",
  "dat", "van", "vu", "nhat", "hoa", "minh", "anh", "viet", "nam", "bac", "quan", "ngoc",
  "tung", "truong", "kiem", "dang", "doan", "lai", "hoan", "luat", "thinh", "phuoc", "khang",
  // v22: chữ thường gặp trong nội dung CK – không dùng làm bí danh 1 chữ ("tien quan ao", "tai MSCBVNVX")
  "tien", "tai", "ao", "giai", "phi", "khoan", "nhanh"];




/** Bí danh nhận diện: bảng biệt danh (11/2026) + kiểu ghi gặp trong sao kê. Không dấu hay có dấu đều được. */
var EXTRA_ALIASES = {
  "Đức Anh": ["ca hoi", "duc anh ca hoi"],
  "Nguyễn Văn Quang": ["quang lux", "quang simon"],
  "Lưu Xuân Vũ": ["xuan vu"],
  "Đào Hợp Thịnh": ["thinh suy"],
  "Nguyễn Văn Trường": ["truong anh", "truong beo"],
  "Nguyễn Tuấn Anh": ["tuan ca"],
  "Mừng Vũ": ["mugvu"],                                     // v22: tên TK VCB "Mugvu"
  "Phạm Đức Ninh": ["ninh alexiss", "ninh alexis"],
  "Nguyễn Xuân Trường": ["truong tq"],
  "Phan Phú Lâm": ["lam voi"],
  "Dương Trường Tín": ["tin tia"],
  "Phạm Văn Tâm": ["tam garage"],
  "Nguyễn Hồng Vinh": ["vinh xoan"]
};




/** Từ đứng sau tên người gửi trong ND chuyển khoản (không dấu). */
var PAY_VERBS = ["dong", "nop", "ck", "chuyen", "gui", "transfer", "transfers", "chuyenkhoan", "quy", "qui"];
var STOP_WORDS = ["chuyen", "ck", "dong", "nop", "transfer", "transfers", "gui", "tra", "thanh toan",
  "qr", "ft", "mbvcb", "ibft", "quy", "qui", "phat", "cho", "tien", "chuyenkhoan", "ung", "ungho", "taitro", "sponsor"];




// ====================== WEB APP ======================




function doGet(e) {
  if (laAppApi_(e)) return appApi_(e);
  if (!e || !e.parameter || !e.parameter.text) return jsonOut({ status: "ok", app: "Quy OCFC 2026" });
  return doPost(e);
}




function doPost(e) {
  if (laAppApi_(e)) return appApi_(e);   // yêu cầu từ App CLB (JSON có trường "api")
  var lock = LockService.getScriptLock(), text = "";
  try {
    var props = PropertiesService.getScriptProperties();
    var body = docBody(e);




    var secret = props.getProperty("SECRET_TOKEN");
    var token = (e && e.parameter && e.parameter.token) || body.token;
    if (!secret || token !== secret) return jsonOut({ status: "forbidden" });




    text = String(body.text || body.message || body.content || "").trim();
    if (!text) return jsonOut({ status: "ignored", reason: "empty" });




    var stk = String(props.getProperty("ACCOUNT_STK") || DEFAULT_STK).replace(/\s/g, "");
    if (!stk) throw new Error("Chưa khai báo ACCOUNT_STK (số tài khoản quỹ OCFC) trong Script Properties");
    if (text.replace(/\s/g, "").indexOf(stk) === -1) return jsonOut({ status: "ignored", reason: "other_account" });




    lock.waitLock(25000);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var roster = docDanhSach(ss);
    var tx = bocTachGiaoDich(text, roster.members);
    if (!tx) return jsonOut({ status: "ignored", reason: "not_transaction" });




    var cache = CacheService.getScriptCache();
    if (cache.get(tx.key)) return jsonOut({ status: "duplicate" });
    cache.put(tx.key, "1", 21600);




    var curMonth = parseInt(Utilities.formatDate(new Date(), TZ, "M"), 10);
    var bang = docBangStk_(ss);
    traStk_(tx, bang, roster.members);
    var plan;
    if (tx.dir === "out") {
      plan = lapKeHoachChi(tx);
      if (plan.actions) thucHienChi(ss, plan, tx, curMonth);
    } else {
      var ctx = docNguCanh(ss, roster, tx.hits, curMonth);
      plan = lapKeHoach(tx, ctx);
      if (plan.actions) thucHien(ss, plan, ctx);
    }
    try { hocStk_(ss, bang, tx, plan); } catch (x) { Logger.log("Không ghi được bảng STK: " + x); }
    SpreadsheetApp.flush();
    doiSoat(ss, tx, plan, curMonth);
    lock.releaseLock();




    ghiNhatKy(tx, plan);
    guiZalo(tx, plan);
    var lech = plan.balance && plan.balance.diff !== 0;
    if (!plan.ok || lech) baoCanhBao(tx, plan);
    return jsonOut({ status: "success", ok: plan.ok, summary: plan.lines });
  } catch (err) {
    Logger.log("doPost lỗi: " + err + "\n" + err.stack);
    try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "🔴 [QUỸ OCFC] Bot gặp lỗi",
        "Bot không xử lý được một thông báo BIDV.\n\nLỗi: " + err + "\n\nNội dung nhận được:\n" + (typeof text === "string" ? text : ""));
    } catch (x) {}
    try { guiZaloToi(PropertiesService.getScriptProperties().getProperty("ZALO_CHAT_ID"), tin_("🚨 BOT GẶP SỰ CỐ KỸ THUẬT", [chon_(CAU_LOI_BOT)])); } catch (x) {}
    return jsonOut({ status: "error", message: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}




function docBody(e) {
  var body = {};
  if (e && e.postData && e.postData.contents) {
    try { body = JSON.parse(e.postData.contents); } catch (x) { body = { text: e.postData.contents }; }
  }
  if (e && e.parameter) for (var k in e.parameter) if (body[k] === undefined) body[k] = e.parameter[k];
  return body;
}




// ====================== THÀNH VIÊN ======================




function docDanhSach(ss) {
  var sh = ss.getSheetByName(ROSTER_SHEET);
  var n = sh.getLastRow() - ROSTER_FIRST_ROW + 1;
  var vals = sh.getRange(ROSTER_FIRST_ROW, COL_NAME, n, COL_T1 + 12 - COL_NAME).getValues();
  var rows = [], info = {}, vt = docViTriHs_(ss);
  vals.forEach(function (r, i) {
    var name = String(r[0] || "").trim();
    if (!name || /^(thu |tong|nhan tai tro)/.test(normalize(name).trim())) return;
    rows.push([name, ""]);
    var type = typeChuan_(r[COL_POS - COL_NAME]), raw = String(r[COL_STATUS - COL_NAME] || "").trim();
    var gk = /^gk$/i.test(String(r[COL_POS - COL_NAME] || "").trim()) || vt[name] === "GK";
    info[name] = {
      row: ROSTER_FIRST_ROW + i,
      type: type, viTri: vt[name] || "",
      pos: type === "Stu" ? "Stu" : gk ? "GK" : "TV",            // mức phí: Stu / GK (theo Vị trí đá) / TV
      status: type === "Guest" ? "Guest" : raw, rawStatus: raw,  // Guest: nội bộ coi như không Active → không quỹ/vote/check-in
      paid: r.slice(COL_T1 - COL_NAME, COL_T1 - COL_NAME + 12).map(function (v) { return v === true; })
    };
  });
  rows.forEach(function (x) { x[1] = info[x[0]].pos; });
  return { members: buildMembers(rows), info: info };
}

var TYPE_LIST = ["Player", "Stu", "Guest"];
/** Cột C tab 2026 → Player / Stu / Guest (nhận cả giá trị cũ TV / GK / SV). */
function typeChuan_(v) {
  var t = normalize(String(v || "")).trim();
  return /^(stu|sv|student)$/.test(t) ? "Stu" : /^(guest|khach|khach moi|thu viec)$/.test(t) ? "Guest" : "Player";
}
/** Vị trí đá → GK / DF / MF / FW (nhận cả Thủ môn / Hậu vệ / Tiền vệ / Tiền đạo). */
function viTriChuan_(v) {
  var t = normalize(String(v || "")).trim().toUpperCase().replace(/\s/g, "");
  if (!t) return "";
  if (/^(GK|THUMON)$/.test(t)) return "GK";
  if (/^(DF|CD|CB|LB|RB|SW|HAUVE)$/.test(t)) return "DF";
  if (/^(MF|MD|CM|DM|AM|LM|RM|TIENVE)$/.test(t)) return "MF";
  if (/^(FW|ST|CF|LW|RW|TIENDAO)$/.test(t)) return "FW";
  return "";
}
/** HỒ SƠ: tên → vị trí chuẩn. Lỗi/thiếu tab → {} (không chặn bot). */
function docViTriHs_(ss) {
  var out = {};
  try {
    var sh = ss.getSheetByName(APP_TAB.HS); if (!sh || sh.getLastRow() < 2) return out;
    var v = sh.getDataRange().getValues(), h = v[0].map(function (x) { return String(x).trim(); });
    var cT = h.indexOf("Họ và tên"), cV = h.indexOf("Vị trí đá"); if (cT < 0 || cV < 0) return out;
    for (var r = 1; r < v.length; r++) { var n = String(v[r][cT]).trim(); if (n) out[n] = viTriChuan_(v[r][cV]); }
  } catch (e) { Logger.log("docViTriHs_: " + e); }
  return out;
}




/** [tên, vị trí] → [{name, pos, aliases}] với bí danh không trùng giữa các người. */
function buildMembers(rows) {
  var members = [], owners = {};
  rows.forEach(function (r) {
    var name = String(r[0] || "").trim();
    if (!name) return;
    var m = { name: name, pos: String(r[1] || "").trim(), aliases: [] };
    var paren = name.match(/\(([^)]+)\)/);
    var clean = name.replace(/\([^)]*\)/g, " ").replace(/\s+c[uũ]\s*$/i, "");
    var w = normalize(clean).trim().split(" ");
    var last = w[w.length - 1], isNum = /^\d+$/.test(last);




    var c = [w.join(" ")];
    if (w.length >= 3) c.push(w.slice(-2).join(" "));                      // "quang anh", "thang 85"
    if (w.length >= 2) c.push(w.slice(-2).join(""));                       // "quanganh", "thang85"
    if (isNum && w.length >= 3) c.push(w.slice(-3).join(" "));             // "duc thang 85"
    if (w.length >= 3 && !isNum) c.push(w[0] + " " + last);                // "trinh minh", "phan thinh"
    if (!isNum && last.length >= 3 && COMMON_WORDS.indexOf(last) === -1) c.push(last);
    if (paren) {
      var p = normalize(paren[1]).trim();
      if (p.indexOf(" ") !== -1 || COMMON_WORDS.indexOf(p) === -1) c.push(p);
    }
    (EXTRA_ALIASES[name] || []).forEach(function (a) { c.push(normalize(a).trim()); });




    c.forEach(function (a) {
      if (!a || m.aliases.indexOf(a) !== -1) return;
      m.aliases.push(a);
      (owners[a] = owners[a] || []).push(name);
    });
    members.push(m);
  });
  members.forEach(function (m) { m.aliases = m.aliases.filter(function (a) { return owners[a].length === 1; }); });
  return members;
}




/** Trả về danh sách thành viên được nhắc trong ND (khớp nguyên từ, không dấu). */
/** v22: bỏ tiền tố ngân hàng "TKThe :xxx, tai BANK." để chữ "tai" không khớp nhầm tên (vd Đức Tài). */
function boTienToNH_(content) {
  return String(content || "").replace(/^.*?\btai\s+[A-Za-z]+\s*\.\s*/i, "")
    .replace(/\s+t[oớ]i\s+\d{6,}\b.*$/i, "");   // v23: bỏ đuôi "toi <STK> DAO HOP THINH tai BIDV" (tên chủ TK quỹ, không phải người nộp)
}

function timThanhVien(content, members) {
  var t = normalize(boTienToNH_(content)), hits = [];
  members.forEach(function (m) {
    var used = null;
    m.aliases.forEach(function (a) { if (t.indexOf(" " + a + " ") !== -1 && (!used || a.length > used.length)) used = a; });
    if (used) hits.push({ m: m, alias: used });
  });
  // Bỏ người khớp bằng bí danh nằm gọn trong bí danh dài hơn đã khớp của người khác
  return hits.filter(function (h) {
    return !hits.some(function (o) {
      return o !== h && o.alias.length > h.alias.length && (" " + o.alias + " ").indexOf(" " + h.alias + " ") !== -1;
    });
  }).map(function (h) { return h.m; });
}




// ====================== BÓC TÁCH ======================




/**
 * Ví dụ: "TK 0123456789 tai BIDV +500,000VND vao 12:30 13/11/2026. So du: 39,774,770VND. ND: PHAN PHU LAM NOP QUY T11"
 * Trả về null nếu không phải tiền vào.
 */
function bocTachGiaoDich(text, members) {
  // Số tiền ĐẦU TIÊN kèm VND là số giao dịch; "-" = tiền ra. "+" có thể thành khoảng trắng khi đi qua URL.
  var m = text.match(/([+-]?)\s*(\d[\d.,]*)\s*(VND|VNĐ)/i);
  if (!m) return null;
  var amount = parseInt(m[2].replace(/[^\d]/g, ""), 10);
  if (!amount) return null;
  var dir = m[1] === "-" ? "out" : "in";
  var bal = text.match(/S[oố]\s*d[uư]\s*(?:cu[oố]i)?\s*:?\s*(\d[\d.,]*)\s*VN/i);
  var dt = text.match(/(?:(\d{1,2}):(\d{2})\s+)?(\d{1,2})\/(\d{1,2})\/(20\d\d)/);
  var content = layNoiDungCK(text);
  var who = nhanDien(content, members);
  var ma = text.match(/M[aã]\s*giao\s*d[iị]ch\s*:?\s*([A-Za-z0-9\-]+)/i);
  return {
    time: dt ? new Date(+dt[5], +dt[4] - 1, +dt[3], dt[1] ? +dt[1] : 12, dt[2] ? +dt[2] : 0) : new Date(),
    dir: dir,
    raw: text,
    balance: bal ? parseInt(bal[1].replace(/[^\d]/g, ""), 10) : null,
    amount: amount,
    content: content,
    hits: who.hits,
    beneficiary: who.beneficiary,
    period: layKy(content),
    stk: (function () { var m2 = content.match(/TKThe\s*:?\s*(\d{6,20})\s*,?\s*tai\s+([A-Za-z]+)/i); return m2 ? { so: m2[1], nh: m2[2] } : null; })(),
    key: "tx_" + (ma ? ma[1] : hashText(normalize(text)))
  };
}




/**
 * Mẫu BIDV thật:
 *   Thời gian giao dịch: 14:09 14/11/2026 Tài khoản thanh toán: 0123456789 Số tiền GD: +500,000 VND
 *   Số dư cuối: 42,105,770 VND Nội dung giao dịch: TKThe :1800180017979, tai MSCBVNVX. Hoang Long chuyen
 *   khoan nhanh qua Zalo-0200970422... Mã giao dịch: 8681NWVo-8Dbe4lXrk
 */
function layNoiDungCK(text) {
  var flat = String(text).replace(/\s+/g, " ");
  var m = flat.match(/N[oộ]i\s*dung(?:\s*giao\s*d[iị]ch)?\s*:?\s*(.*?)(?:\s*M[aã]\s*giao\s*d[iị]ch\s*:.*)?$/i) ||
          flat.match(/\bND\s*:?\s*(.*?)(?:\s*M[aã]\s*giao\s*d[iị]ch\s*:.*)?$/i);
  return (m ? m[1] : flat).trim();
}




/** Lấy cụm tên người gửi: bỏ "TKThe :xxx, tai BANK.", số TK đầu dòng, "QR -"; dừng ở từ khoá. */
function cumTen(s, allowSingle) {
  var t = String(s).replace(/^.*?\btai\s+[A-Za-z]+\s*\.\s*/i, "").replace(/^\s*QR\s*-\s*/i, "");
  var w = normalize(t).trim().split(" "), out = [], i;
  for (i = 0; i < w.length && out.length < 5; i++) {
    if (/^\d+$/.test(w[i]) && !out.length) continue;           // số TK đứng đầu
    if (STOP_WORDS.indexOf(w[i]) !== -1 || /^\d+$/.test(w[i])) break;
    out.push(w[i]);
  }
  // Tên 1 chữ (vd "Tu", "Bac") chỉ được chấp nhận khi ngay sau là động từ nộp tiền
  // ("Tu dong qui", "Bac nop quy"); "KIEM TRA ..." thì bỏ.
  if (!allowSingle && out.length === 1 && PAY_VERBS.indexOf(w[i]) === -1) return "";
  return out.join(" ");
}




/** Thành viên khớp đúng cụm tên: trùng bí danh, hoặc tên đầy đủ kết thúc bằng cụm đó (duy nhất). */
function khopCumTen(chunk, members, allowSingle) {
  // Thử cả cụm, rồi bớt dần từ cuối ("bac ctl" → "bac")
  var w = String(chunk || "").split(" ").filter(String);
  for (var n = w.length; n >= (allowSingle ? 1 : Math.min(2, w.length)); n--) {
    var r = khopCumTenDung(w.slice(0, n).join(" "), members);
    if (r.length) return r;
  }
  return [];
}




function khopCumTenDung(chunk, members) {
  if (!chunk) return [];
  var exact = members.filter(function (m) { return m.aliases.indexOf(chunk) !== -1; });
  if (exact.length) return exact;
  return members.filter(function (m) {
    var full = normalize(m.name.replace(/\([^)]*\)/g, " ").replace(/\s+c[uũ]\s*$/i, ""));
    return full.slice(-(chunk.length + 2)) === " " + chunk + " ";
  });
}




/**
 * Ưu tiên: (1) người được nhắc sau chữ "cho" (chuyển hộ), (2) cụm tên người gửi ở đầu ND,
 * (3) dò bí danh trong toàn bộ ND.
 */
function nhanDien(content, members) {
  var res = { hits: [], beneficiary: null };
  var t = normalize(content), mc = t.match(/ cho (.+)$/);
  var ben = mc ? khopCumTen(cumTen(mc[1], true), members, true) : [];
  var sender = khopCumTen(cumTen(content), members);
  if (ben.length === 1) {
    res.beneficiary = ben[0];
    res.hits = (sender.length === 1 && sender[0] !== ben[0]) ? [sender[0], ben[0]] : [ben[0]];
    return res;
  }
  if (sender.length) { res.hits = sender; return res; }
  res.hits = timThanhVien(content, members);
  return res;
}




function normalize(s) {
  return " " + String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d")
    .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " ";
}




/** "T11", "thang 11", "T10 T11" → [10, 11] */
function layKy(content) {
  var t = normalize(content), out = [], re = /\s(?:t|thg ?|thang )(\d{1,2})(?=\s)/g, m;
  while ((m = re.exec(t))) { var k = +m[1]; if (k >= 1 && k <= 12 && out.indexOf(k) === -1) out.push(k); }
  return out.sort(function (a, b) { return a - b; });
}




function tuKhoa(content) {
  var t = normalize(content);
  function has(w) { return t.indexOf(" " + w + " ") !== -1; }
  if (has("the doi") || has("phat the doi") || has("the team")) return "theDoi";
  if (has("hoan ung") || has("tra ung") || has("tam ung") || has("hoan t u") || has("tra t u")) return "hoanung";
  if (has("lien hoan") || has("lienhoan") || has("lien hoang")) return "hoanung";   // v29: CK có "liên hoan" = hoàn ứng liên hoan (quỹ đã chi tạm ứng bill)
  if (has("lai tien gui") || has("tra lai") || has("thanh toan lai") || has("interest")) return "lai";
  if (has("tai tro") || has("taitro") || has("sponsor") || has("ung ho")) return "taitro";
  if (has("phat") || has("the") || has("sao do") || has("loi") || has("vi pham")) return "phat";
  return "";
}




function hashText(s) {
  var h = 0;
  for (var i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}




// ====================== LẬP KẾ HOẠCH (thuần logic, test được) ======================




function donGia(pos, month) { if (month != null && !laDauQuy_(month)) return 0; return (pos === "GK" || pos === "Stu") ? RATE_GK : RATE_TV; }




function tenNgan(name) {
  var w = name.replace(/\([^)]*\)/g, "").replace(/\s+c[uũ]\s*$/i, "").trim().split(/\s+/);
  return w.slice(-2).join(" ");
}




/**
 * ctx = { curMonth, people: { <tên>: { pos, status, paid[12], debts[], inSaoDo, owed } } }
 * Kết quả: { ok, lines[], actions: { ticks:[{name,month}], penalties:[{name,amount}], other:{amount,label} } | null }
 * Quy tắc mục III của tài liệu chỉ dẫn.
 */
function lapKeHoach(tx, ctx) {
  var kw = tuKhoa(tx.content), A = { ticks: [], penalties: [], other: null };
  function fail(msg) { return { ok: false, lines: [msg], actions: null }; }
  if (laThienNguyen_(tx.content)) {   // v26: ủng hộ / thiện nguyện → ví riêng QUỸ THIỆN NGUYỆN (kể cả có tên thành viên)
    var ai0 = tx.beneficiary ? tx.beneficiary.name : tx.hits.length ? tx.hits.map(function (h) { return h.name; }).join(", ") : tenNgoai_(tx.content);   // v27: "… cho <tên>" = góp hộ → ghi tên người được góp hộ
    A.thienNguyen = { amount: tx.amount, who: ai0 || "Nhà hảo tâm", member: !!(ai0 && (tx.beneficiary || tx.hits.length === 1)), nd: noiDungGon(tx) };
    return { ok: true, lines: ["Thiện nguyện: " + (ai0 || "chưa rõ tên") + " ủng hộ " + k(tx.amount) + " → QUỸ THIỆN NGUYỆN"], actions: A };
  }




  if (kw === "lai") {
    A.other = { amount: tx.amount, label: "Thu lãi tiền gửi ngân hàng" };
    return { ok: true, lines: ["Lãi BIDV → mục 10. Khoản thu khác"], actions: A };
  }
  if (kw === "theDoi") {   // nộp phần phạt thẻ vàng/đỏ của team (chia cuối mùa)
    if (tx.hits.length !== 1) { var f3 = fail("Nộp phạt thẻ team " + vnd(tx.amount) + " nhưng " + (tx.hits.length ? "ND có nhiều tên" : "không rõ người chuyển") + " – thủ quỹ kiểm tra"); if (!tx.hits.length) f3.reason = "Chưa nhận diện được người nộp"; return f3; }
    var nt = tx.hits[0].name, no3 = appNoTheDoi_()[nt];
    if (!no3 || !no3.con) return fail(tenNgan(nt) + " chuyển " + vnd(tx.amount) + " ghi phạt thẻ team nhưng không có khoản nợ – thủ quỹ kiểm tra");
    if (tx.amount > no3.con) return fail(tenNgan(nt) + " nộp " + vnd(tx.amount) + " > số còn nợ thẻ team " + vnd(no3.con) + " – thủ quỹ kiểm tra");
    A.theDoi = { name: nt, amount: tx.amount, rows: no3.rows, con: no3.con - tx.amount };
    return { ok: true, lines: ["Phạt thẻ team: " + tenNgan(nt) + " " + k(tx.amount) + (A.theDoi.con ? ", còn " + k(A.theDoi.con) : ", đã đủ")], actions: A };
  }
  if (kw === "hoanung") {   // thành viên hoàn tạm ứng → Thu khác + giảm khoản t.ư trên PHẢI THU
    if (tx.hits.length !== 1) { var f2 = fail("Hoàn tạm ứng " + vnd(tx.amount) + " nhưng " + (tx.hits.length ? "ND có nhiều tên" : "không rõ người chuyển") + " – thủ quỹ kiểm tra"); if (!tx.hits.length) f2.reason = "Chưa nhận diện được người nộp"; return f2; }
    var nu = tx.hits[0].name, pu = ctx.people[nu], tu = pu && pu.tamUng;
    if (!tu || !tu.amount) return fail(tenNgan(nu) + " chuyển " + vnd(tx.amount) + " ghi hoàn ứng nhưng PHẢI THU không có khoản tạm ứng của " + tenNgan(nu) + " – thủ quỹ kiểm tra");
    if (tx.amount > tu.amount) return fail(tenNgan(nu) + " hoàn ứng " + vnd(tx.amount) + " > số còn tạm ứng " + vnd(tu.amount) + " – thủ quỹ kiểm tra");
    A.hoanUng = { name: nu, amount: tx.amount, con: tu.amount - tx.amount, row: tu.row, col: tu.col, ndCol: tu.ndCol, lienHoan: / lien ?hoang? /.test(normalize(tx.content)) };
    return { ok: true, lines: [(A.hoanUng.lienHoan ? "Thu hoàn ứng liên hoan: " : "Hoàn tạm ứng: ") + tenNgan(nu) + " " + k(tx.amount) + (A.hoanUng.con ? ", còn " + k(A.hoanUng.con) : ", đã hoàn đủ")], actions: A };
  }
  if (kw === "taitro") {   // ủng hộ / tài trợ có tên người chuyển → tự ghi "Nhận tài trợ"
    var ai = tx.hits.length === 1 ? tx.hits[0].name : (tx.hits.length ? "" : tenNgoai_(tx.content));
    if (!ai) {
      var f1 = fail("Tài trợ " + vnd(tx.amount) + " nhưng " + (tx.hits.length ? "ND có nhiều tên" : "không có tên người chuyển") + " – thủ quỹ xác nhận");
      if (!tx.hits.length) f1.reason = "Chưa nhận diện được người nộp";
      return f1;
    }
    A.sponsor = { amount: tx.amount, who: ai, member: tx.hits.length === 1, muc: mucDichTaiTro_(tx.content) };
    return { ok: true, lines: ["Tài trợ: " + ai + " ủng hộ " + A.sponsor.muc + " " + k(tx.amount)], actions: A };
  }
  if (!tx.hits.length) { var f0 = fail("Không tìm thấy tên thành viên trong nội dung chuyển khoản"); f0.reason = "Chưa nhận diện được người nộp"; return f0; }




  // Một người chuyển hộ nhiều người: chỉ tự xử lý khi đúng 1 tháng quỹ cho mỗi người
  if (tx.hits.length > 1) {
    var sum = 0, lines = [];
    for (var i = 0; i < tx.hits.length; i++) {
      var nm = tx.hits[i].name, p = ctx.people[nm];
      if (!p) return fail("Không tìm thấy " + nm + " trên tab 2026");
      if (p.status === "Guest") return fail(nm + " là Guest (không đóng quỹ) – thủ quỹ kiểm tra");
      sum += donGia(p.pos);
      var ch = chonThang(1, p, tx.period.length === 1 ? tx.period : [], ctx.curMonth);
      if (!ch.ok) return fail(nm + ": " + ch.msg);
      tickQuy_(A, nm, ch.months[0]);
      lines.push(tenNgan(nm) + " quý " + tenQuy_(ch.months[0]));
    }
    if (sum !== tx.amount && tx.beneficiary) {
      A.ticks = []; tx = Object.assign({}, tx, { hits: [tx.beneficiary] });
      return lapKeHoach(tx, ctx);
    }
    if (sum !== tx.amount) return fail("ND có " + tx.hits.length + " người nhưng số tiền " + vnd(tx.amount) + " ≠ tổng quỹ " + vnd(sum) + " – thủ quỹ kiểm tra");
    return { ok: true, lines: ["Quỹ: " + lines.join(", ")], actions: A };
  }




  var name = tx.hits[0].name, p = ctx.people[name];
  if (!p) return fail("Không tìm thấy " + name + " trên tab 2026");
  var rate = donGia(p.pos), out = { ok: true, lines: [], actions: A };
  var t0 = normalize(tx.content);
  tx.hits[0].aliases.forEach(function (al) { t0 = t0.split(" " + al + " ").join(" "); });   // bỏ tên ("Phan Quý" ≠ "quỹ")
  var nhacQuy = tx.period.length > 0 || / (quy|qui|membership) /.test(t0);
  var nhacGiai = / (giai|tu hung|tuhung|cup|ymy) /.test(t0);
  if (kw === "phat" && !nhacQuy && !nhacGiai) return ghiPhat(out, name, p, tx.amount, kw, tx.content);

  // v23: tiền áo đấu (ND có "ao" / "quan ao" / "ao dau") là phiếu thu riêng, không phải quỹ.
  //   – Người đá giải: áo đã gồm trong phí giải → ghi QUỸ GIẢI khoản "Tiền áo đấu", tính vào "Đã đóng giải" (quyết toán cuối giải).
  //   – Người không đá giải: → Quỹ CLB dòng "Thu tiền áo đấu" (CLB đã trả trước tiền áo).
  if (/ (ao|aodau|quanao) /.test(t0) && !nhacQuy) {
    var Ga = p.giai || { phi: 0, da: 0, du: 0 };
    if (Ga.phi > 0) {
      var conA = Math.max(0, Ga.phi - Ga.da);
      if (tx.amount > conA) return fail(tenNgan(name) + " chuyển " + vnd(tx.amount) + " tiền áo nhưng phí giải chỉ còn thiếu " + vnd(conA) + " – thủ quỹ kiểm tra");
      A.giai = { name: name, tien: tx.amount, muc: "Tiền áo đấu", phi: Ga.phi, da: Ga.da + tx.amount, duCu: Ga.du, du: Ga.du, dungDu: 0, row: Ga.row, rate: rate, nd: noiDungGon(tx) };
      out.lines.push("Tiền áo đấu " + tenNgan(name) + ": " + k(tx.amount) + " – gồm trong phí giải" + (Ga.da + tx.amount >= Ga.phi ? " (đủ)" : " (còn " + k(Ga.phi - Ga.da - tx.amount) + ")"));
      return out;
    }
    A.ao = { name: name, amount: tx.amount };
    out.lines.push("Tiền áo đấu " + tenNgan(name) + ": " + k(tx.amount) + " → Quỹ CLB (phiếu thu riêng, không tính quỹ)");
    return out;
  }

  // OCFC: (1) phí giải trừ trước – trừ khi ND chỉ ghi quỹ (không nhắc giải) và số tiền chẵn quý
  //       (2) phần còn lại + quỹ đóng dần → đủ quý nào tick quý đó, lẻ thì giữ lại (đóng dần)
  var G = p.giai || { phi: 0, da: 0, du: 0 };
  var giaiCon = Math.max(0, G.phi - G.da), tien = tx.amount;
  var chiQuy = nhacQuy && !nhacGiai && (tien + G.du) % rate === 0;
  var g = chiQuy ? 0 : Math.min(tien, giaiCon);
  if (!g && !nhacQuy && !nhacGiai && tien < rate && p.owed > 0 && tien % 50000 === 0 && tien <= p.owed && !G.du)
    return ghiPhat(out, name, p, tien, kw, tx.content);   // nộp phạt không ghi chữ "phat"
  var conLai = tien - g, quyCo = G.du + conLai, n = Math.floor(quyCo / rate);
  if (p.status === "Guest" && conLai > 0) return fail(tenNgan(name) + " là Guest (không đóng quỹ): " + vnd(conLai) + " ngoài phí giải – thủ quỹ kiểm tra");
  if (tx.period.length) {
    var ky = []; tx.period.forEach(function (k0) { var q = dauQuy_(k0); if (ky.indexOf(q) === -1) ky.push(q); });
    tx = Object.assign({}, tx, { period: ky.length === n ? ky : [] });
  }
  A.giai = { name: name, tien: g, phi: G.phi, da: G.da + g, duCu: G.du, row: G.row, rate: rate, nd: noiDungGon(tx) };
  if (g) out.lines.push("Phí giải " + tenNgan(name) + ": " + k(g) + (G.da + g >= G.phi ? " (đủ)" : " (còn " + k(G.phi - G.da - g) + ")"));
  if (n > 0) {
    var ch = chonThang(n, p, tx.period, ctx.curMonth);
    if (!ch.ok) return fail(ch.msg);
    ch.months.forEach(function (s0) { tickQuy_(A, name, s0); });
    out.lines.push("Quỹ " + tenNgan(name) + ": quý " + ch.months.map(tenQuy_).join(", quý "));
  }
  A.giai.du = quyCo - n * rate;            // quỹ đóng dần còn giữ lại
  A.giai.dungDu = Math.min(G.du, n * rate);  // phần đóng dần cũ đã chuyển thành quý
  if (A.giai.du) out.lines.push("Quỹ đóng dần " + tenNgan(name) + ": " + k(A.giai.du) + "/" + k(rate));
  if (!g && !n && !A.giai.du) return fail("Không xác định được khoản " + vnd(tien) + " – thủ quỹ kiểm tra");
  return out;
}

/** Tick 1 quý: tháng đầu quý (mang tiền) + các tháng còn lại trong sổ năm nay (phu = tick kèm, 0đ). */
function tickQuy_(A, name, s) {
  thangCuaQuy_(s).forEach(function (k0, i) { A.ticks.push({ name: name, month: k0, phu: i > 0 }); });
}

/** Đọc tab PHÍ GIẢI: tên → { row, phi, da, du }. Thiếu tab/dòng → mức mặc định theo vị trí. */
function docPhiGiai_(ss) {
  var sh = ss.getSheetByName(GIAI.tab), out = {}; if (!sh) return out;
  var v = sh.getDataRange().getValues(), h = v[0].map(function (x) { return normalize(x).trim(); });
  var cT = h.indexOf("ho va ten"), cP = h.indexOf("phi giai"), cD = h.indexOf("da dong giai"), cQ = h.indexOf("quy dong dan"), cK = h.indexOf("dang ky");
  if (cT < 0) return out;
  for (var r = 1; r < v.length; r++) {
    var n = String(v[r][cT]).trim(); if (!n) continue;
    var dk = cK < 0 || /^(x|co|có|yes|1)$/i.test(String(v[r][cK]).trim());   // v17: không đăng ký giải → phí giải 0, tiền vào quỹ hết
    out[n] = { row: r + 1, dk: dk, phi: !dk ? 0 : (cP < 0 || v[r][cP] === "" ? null : soTien_(v[r][cP])), da: cD < 0 ? 0 : soTien_(v[r][cD]), du: cQ < 0 ? 0 : soTien_(v[r][cQ]), cP: cP + 1, cD: cD + 1, cQ: cQ + 1 };
  }
  return out;
}

/**
 * Tiền phạt OCFC: mọi lỗi nội quy 50k/lỗi; lỗi thi đấu, thẻ = 0đ (không thu tiền).
 * Bot tự quyết: phần vượt số nợ đang ghi trên SAO ĐỎ → tự ghi thêm số lỗi NQ để THÀNH TIỀN = ĐÃ THU (sổ cân).
 */
function tachLoi_(amount, content) {
  if (amount <= 0 || amount % 50000) return null;
  return { nq: amount / 50000, td: 0 };
}




function ghiPhat(out, name, p, amount, kw, content) {
  var ten = tenNgan(name);
  if (!p.inSaoDo) {
    out.ok = false; out.reason = "Chưa có dòng trên SAO ĐỎ";
    out.lines.push("Phạt " + vnd(amount) + " của " + ten + ": chưa có dòng trên tab SAO ĐỎ tháng này – thủ quỹ thêm dòng rồi ghi tay");
    return out;
  }
  var them = Math.max(0, amount - p.owed);
  var loi = them ? tachLoi_(them, content) : { nq: 0, td: 0 };
  if (!loi) {
    out.ok = false; out.reason = "Số tiền lẻ không khớp mức phạt";
    out.lines.push(vnd(amount) + " của " + ten + ": không chia được thành lỗi 50k – thủ quỹ kiểm tra");
    return out;
  }
  out.actions.penalties.push({ name: name, amount: amount, nq: loi.nq, td: loi.td });
  out.phat = (out.phat || []).concat([{ name: name, amount: amount, nq: loi.nq, td: loi.td, tra: amount - them }]);
  var mo = [];
  if (amount - them > 0) mo.push("trả nợ " + vnd(amount - them));
  if (loi.nq) mo.push(loi.nq + " lỗi NQ");
  if (loi.td) mo.push(loi.td + " lỗi TĐ");
  out.lines.push("Phạt " + ten + ": " + vnd(amount) + " (" + mo.join(" + ") + ")");
  if (them >= 150000) {          // 3 lỗi trở lên mà Sao đỏ chưa ghi → vẫn ghi tạm, email thủ quỹ xem lại
    out.ok = false; out.reason = "Bot tự ghi nhiều lỗi phạt";
    out.lines.push("Bot đã tự ghi " + mo.join(" + ") + " cho " + ten + " – thủ quỹ xem lại giúp");
  }
  return out;
}




/**
 * Chọn n tháng để tick:
 *  - ND ghi tháng → đúng các tháng đó.
 *  - Không ghi → nợ trong [T]-PHẢI THU (cũ trước) → tháng hiện tại → các tháng sau, bỏ tháng đã tick.
 */
function chonThang(n, p, period, curMonth) {
  // OCFC: chọn THÁNG ĐẦU QUÝ (T3, T6, T9, T12). Quý đang chạy tính từ tháng đầu quý của tháng hiện tại.
  var months;
  if (period && period.length) {
    if (period.length !== n) return { ok: false, msg: "ND ghi " + period.length + " quý nhưng số tiền ứng với " + n + " quý" };
    months = period.slice();
  } else {
    var cand = [], tu = dauQuy_(curMonth); if (tu > curMonth) tu = curMonth;   // T1/T2: quý T12 năm trước không có trong sổ này
    (p.debts || []).slice().sort(function (a, b) { return a - b; }).forEach(function (k) { var q = dauQuy_(k); if (q <= 12 && !p.paid[q - 1] && cand.indexOf(q) === -1 && laDauQuy_(q)) cand.push(q); });
    for (var k = tu; k <= 12; k++) if (laDauQuy_(k) && !p.paid[k - 1] && cand.indexOf(k) === -1) cand.push(k);
    if (cand.length < n) return { ok: false, msg: "Không đủ quý trống tới T12 cho " + n + " quý – thủ quỹ kiểm tra (quý sau thuộc sổ năm mới)" };
    months = cand.slice(0, n);
  }
  var dup = months.filter(function (k) { return p.paid[k - 1]; });
  if (dup.length) return { ok: false, msg: "Quý " + dup.map(tenQuy_).join(", ") + " đã tick sẵn – có thể đóng trùng" };
  return { ok: true, months: months.sort(function (a, b) { return a - b; }) };
}




// ====================== ĐỌC & GHI TRANG TÍNH ======================




/** Tìm tab tháng: "T11-THU CHI", "T11 Thu Chi", "T11-SAO ĐỎ", "T11-PHẢI THU"... */
function tabThang(ss, month, kind) {
  var want = normalize(kind).trim();
  var sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    var t = normalize(sheets[i].getName()).trim();
    if (t.indexOf("t" + month + " ") === 0 && t.slice(String(month).length + 2) === want) return sheets[i];
  }
  return null;
}




/** Tìm ô có nội dung (đã bỏ dấu) bắt đầu bằng label trong 60 dòng × 20 cột đầu. */
function timO(values, label) {
  var want = normalize(label).trim();
  for (var r = 0; r < values.length; r++)
    for (var c = 0; c < values[r].length; c++)
      if (normalize(values[r][c]).trim() === want) return { r: r, c: c };
  return null;
}




function docNguCanh(ss, roster, hits, curMonth) {
  var ctx = { curMonth: curMonth, people: {}, day: parseInt(Utilities.formatDate(new Date(), TZ, "d"), 10) };
  var pt = tabThang(ss, curMonth, "PHẢI THU"), sd = tabThang(ss, curMonth, "SAO ĐỎ");
  var ptV = pt ? pt.getDataRange().getValues() : [], sdV = sd ? sd.getDataRange().getValues() : [];
  var ptH = timO(ptV, "HỌ VÀ TÊN"), sdH = timO(sdV, "HỌ VÀ TÊN");
  var sdTT = sdH ? timO(sdV, "THÀNH TIỀN") : null, sdDT = sdH ? timO(sdV, "ĐÃ THU") : null;
  var giai = docPhiGiai_(ss);




  hits.forEach(function (m) {
    var base = roster.info[m.name];
    if (!base) return;
    var p = { pos: base.pos, status: base.status, paid: base.paid, row: base.row, debts: [], inSaoDo: false, owed: 0 };
    if (ptH) {
      var monthCols = [];
      var hdr = ptV[ptH.r + 1] || [];
      hdr.forEach(function (v, c) { var mm = String(v).match(/^T(\d{1,2})$/); if (mm) monthCols.push({ c: c, k: +mm[1] }); });
      var ptTien = timO(ptV, "PHẢI THU"), ptND = timO(ptV, "NỘI DUNG");
      for (var r = ptH.r + 2; r < ptV.length; r++) if (String(ptV[r][ptH.c]).trim() === m.name) {
        if (laTamUng_(ptND ? ptV[r][ptND.c] : "")) {
          if (ptTien) p.tamUng = { row: r + 1, col: ptTien.c + 1, ndCol: ptND.c + 1, amount: soTien_(ptV[r][ptTien.c]) };
          continue;
        }
        monthCols.forEach(function (mc) { if (/x/i.test(String(ptV[r][mc.c]))) p.debts.push(mc.k); });
      }
    }
    if (sdH && sdTT && sdDT) {
      for (var r2 = sdH.r + 2; r2 < sdV.length; r2++) if (String(sdV[r2][sdH.c]).trim() === m.name) {
        p.inSaoDo = true; p.sdRow = r2 + 1; p.sdCol = sdDT.c + 1; p.sdV = {};
        (sdV[sdH.r] || []).forEach(function (v, c) { var mm = String(v).trim().match(/^V(\d)$/i); if (mm) p.sdV[+mm[1]] = c + 1; });
        p.owed = Math.max(0, (Number(sdV[r2][sdTT.c]) || 0) - (Number(sdV[r2][sdDT.c]) || 0));
        break;
      }
    }
    var gx = giai[m.name];
    p.giai = { phi: gx ? (gx.phi != null ? gx.phi : phiGiai_(base.pos)) : 0, da: gx ? gx.da : 0, du: gx ? gx.du : 0, row: gx ? gx.row : 0 };
    ctx.people[m.name] = p;
  });
  return ctx;
}




function thucHien(ss, plan, ctx) {
  var A = plan.actions, roster = ss.getSheetByName(ROSTER_SHEET);
  if (A.thienNguyen) {   // v26: chỉ ghi sổ QUỸ THIỆN NGUYỆN
    ghiSoTN_(ss, { loai: "Thu", muc: "Ủng hộ thiện nguyện", nguoi: A.thienNguyen.who, tien: A.thienNguyen.amount, nd: A.thienNguyen.nd, nguon: "Bot" });
    return;
  }
  var tc = tabThang(ss, ctx.curMonth, "THU CHI");
  var tcV = tc ? tc.getRange(1, 1, 60, 20).getValues() : null;




  // 1. Tick tab 2026
  A.ticks.forEach(function (t) {
    var p = ctx.people[t.name];
    roster.getRange(p.row, COL_T1 + t.month - 1).setValue(true);
  });




  // 2. Bảng THU của [T]-THU CHI
  if (tc && A.ticks.length) {
    A.ticks.forEach(function (t) {
      if (t.phu) return;                     // tháng tick kèm trong quý: không cộng tiền
      var p = ctx.people[t.name], gk = donGia(p.pos) === RATE_GK;
      var ky = t.month === ctx.curMonth ? "trong kỳ" : (t.month < ctx.curMonth ? "kỳ trước" : "kỳ sau");
      var label = "Thu quỹ " + (gk ? "GK/SV " : "TV # ") + ky;
      if (ky === "trong kỳ") {
        // TV # trong kỳ = (Hạch toán kỳ này) − GK trong kỳ → chỉ cần giảm "Chưa góp quỹ"
        if (/^active$|^a$/i.test(p.status)) congO(tc, tcV, "Chưa góp quỹ", -1, plan);
        if (gk) { congO(tc, tcV, label, 1, plan, 1); themDienGiai(tc, tcV, label, tenNgan(t.name)); }
      } else {
        congO(tc, tcV, label, 1, plan, 1);
        themDienGiai(tc, tcV, label, tenNgan(t.name));
      }
    });
  } else if (!tc && A.ticks.length) {
    plan.ok = false; plan.lines.push("Không thấy tab T" + ctx.curMonth + "-THU CHI – chưa cập nhật bảng THU");
  }




  // 2b. OCFC: phí giải + quỹ đóng dần → THU CHI + tab PHÍ GIẢI
  if (A.giai) ghiGiai_(ss, roster, tc, tcV, A.giai, plan, ctx.curMonth);

  // 3. Phạt → ĐÃ THU trên SAO ĐỎ
  var sd = tabThang(ss, ctx.curMonth, "SAO ĐỎ");
  A.penalties.forEach(function (x) {
    var p = ctx.people[x.name], cell = sd.getRange(p.sdRow, p.sdCol);
    cell.setValue((Number(cell.getValue()) || 0) + x.amount);
    if (x.nq || x.td) {                       // ghi thêm số lỗi để THÀNH TIỀN = ĐÃ THU và THU CHI tự cộng tiền phạt
      var w = Math.min(Math.ceil(ctx.day / 7), Math.max.apply(null, Object.keys(p.sdV).map(Number)));
      var col = p.sdV[w] || p.sdV[1];
      if (col) { themLoi_(sd.getRange(p.sdRow, col), x.nq); themLoi_(sd.getRange(p.sdRow, col + 1), x.td); }
    }
    sd.showRows(p.sdRow);   // dòng đang ẩn thì hiện ra vì đã có số liệu
  });




  // 4. Tài trợ / ủng hộ → "Nhận tài trợ" (THU CHI tháng) + dòng NHẬN TÀI TRỢ tab 2026 (nếu là số, không phải công thức)
  if (A.sponsor) {
    var S = A.sponsor, dg = S.who + " ủng hộ " + S.muc + " (" + k(S.amount) + ")";
    if (!tc) { plan.ok = false; plan.lines.push("Không thấy tab THU CHI tháng – thủ quỹ ghi tay"); }
    else { congO(tc, tcV, "Nhận tài trợ", S.amount, plan, 3); themDienGiai(tc, tcV, "Nhận tài trợ", dg); }
    cong2026_(roster, "NHẬN TÀI TRỢ", ctx.curMonth, S.amount, plan);
  }




  // 4b. Phạt thẻ team → Khoản thu khác + ghi đã nộp trên tab PHẠT THẺ TEAM
  if (A.theDoi) {
    var TD = A.theDoi, conTien = TD.amount;
    if (!tc) { plan.ok = false; plan.lines.push("Không thấy tab THU CHI tháng – thủ quỹ ghi tay"); }
    else { congO(tc, tcV, "Khoản thu khác", TD.amount, plan, 3); themDienGiai(tc, tcV, "Khoản thu khác", tenNgan(TD.name) + " phạt thẻ team (" + k(TD.amount) + ")"); }
    cong2026_(roster, "THU KHÁC", ctx.curMonth, TD.amount, plan);
    TD.rows.forEach(function (r) { if (conTien <= 0) return; var tra = Math.min(conTien, r.con); appSua_("PT", r.row, { "Đã nộp": r.daNop + tra }); conTien -= tra; });
  }




  // 5. Hoàn tạm ứng → Khoản thu khác + giảm số trên PHẢI THU
  if (A.hoanUng) {
    var H = A.hoanUng, ptS = tabThang(ss, ctx.curMonth, "PHẢI THU");
    if (!tc) { plan.ok = false; plan.lines.push("Không thấy tab THU CHI tháng – thủ quỹ ghi tay"); }
    else { congO(tc, tcV, "Khoản thu khác", H.amount, plan, 3); themDienGiai(tc, tcV, "Khoản thu khác", tenNgan(H.name) + (H.lienHoan ? " hoàn ứng liên hoan (" : " hoàn tạm ứng (") + k(H.amount) + ")"); }
    cong2026_(roster, "THU KHÁC", ctx.curMonth, H.amount, plan);
    if (ptS) {
      ptS.getRange(H.row, H.col).setValue(H.con);
      if (!H.con) ptS.getRange(H.row, H.ndCol).setValue(H.lienHoan ? "Tạm ứng (t.ư) liên hoan – đã hoàn đủ" : "Tạm ứng (t.ư) – đã hoàn đủ");
    }
  }




  // 5b. v23: tiền áo đấu của người không đá giải → Quỹ CLB dòng "Thu tiền áo đấu" (thiếu dòng thì "Khoản thu khác")
  if (A.ao) {
    var nhanAo = tcV && timO(tcV, "Thu tiền áo đấu") ? "Thu tiền áo đấu" : "Khoản thu khác";
    if (!tc) { plan.ok = false; plan.lines.push("Không thấy tab THU CHI tháng – thủ quỹ ghi tay"); }
    else { congO(tc, tcV, nhanAo, A.ao.amount, plan, 3); themDienGiai(tc, tcV, nhanAo, tenNgan(A.ao.name) + " áo " + k(A.ao.amount)); }
    cong2026_(roster, "THU KHÁC", ctx.curMonth, A.ao.amount, plan);
  }

  // 6. Thu khác (lãi ngân hàng)
  if (A.other) {
    if (!tc) { plan.ok = false; plan.lines.push("Không thấy tab THU CHI tháng – thủ quỹ ghi tay"); }
    else { congO(tc, tcV, "Khoản thu khác", A.other.amount, plan, 3); themDienGiai(tc, tcV, "Khoản thu khác", A.other.label); }
    cong2026_(roster, "THU KHÁC", ctx.curMonth, A.other.amount, plan);
  }
}




/** Phí giải → sổ riêng tab QUỸ GIẢI (v17, không vào THU CHI/2026). Quỹ đóng dần → dòng "Thu quỹ đóng dần" (Quỹ CLB). Cập nhật tab PHÍ GIẢI. */
function ghiGiai_(ss, roster, tc, tcV, G, plan, month) {
  var ten = tenNgan(G.name), doiDu = G.du - G.duCu;    // + giữ thêm, − đã chuyển thành quý
  if (G.tien) ghiSoGiai_(ss, { loai: "Thu", muc: G.muc || "Phí giải", nguoi: G.name, tien: G.tien, nd: G.nd || "", nguon: "Bot" });
  if (doiDu) {
    if (!tc) { plan.ok = false; plan.lines.push("Không thấy tab THU CHI tháng – thủ quỹ ghi tay quỹ đóng dần"); }
    else { congO(tc, tcV, "Thu quỹ đóng dần", doiDu, plan, 3); if (doiDu > 0) themDienGiai(tc, tcV, "Thu quỹ đóng dần", ten + " " + k(doiDu)); }
    cong2026_(roster, "THU KHÁC", month, doiDu, plan);
  }
  var sh = ss.getSheetByName(GIAI.tab);
  if (!sh) { sh = ss.insertSheet(GIAI.tab); sh.appendRow(["Họ và tên", "Phí giải", "Đã đóng giải", "Còn thiếu", "Quỹ đóng dần", "Ghi chú"]); }
  var gx = docPhiGiai_(ss)[G.name];
  if (!gx) { sh.appendRow([G.name, G.phi, G.da, Math.max(0, G.phi - G.da), G.du, ""]); return; }
  if (gx.cD > 0) sh.getRange(gx.row, gx.cD).setValue(G.da);
  if (gx.cQ > 0) sh.getRange(gx.row, gx.cQ).setValue(G.du);
}

// ====================== QUỸ GIẢI (sổ riêng, v17) ======================
/**
 * Tab "QUỸ GIẢI": dòng 1 tiêu đề · dòng 3–4 TỔNG THU | TỔNG CHI | SỐ DƯ (công thức) · dòng 6 tiêu đề bảng · từ dòng 7 là bút toán:
 * Ngày | Loại (Thu/Chi) | Khoản mục | Người | Số tiền | Nội dung | Nguồn (Bot / Ghi tay / Nội bộ)
 * Nội bộ = chuyển giữa 2 quỹ, không qua ngân hàng (vd áo đấu 23 × 220k quỹ CLB đã trả trước).
 */
var SO_GIAI = { tab: "QUỸ GIẢI", dongDau: 7 };
function tabSoGiai_(ss) {
  var sh = ss.getSheetByName(SO_GIAI.tab);
  if (sh) return sh;
  sh = ss.insertSheet(SO_GIAI.tab);
  sh.getRange(1, 1).setValue("QUỸ GIẢI – " + GIAI.ten.toUpperCase());
  sh.getRange(3, 1, 1, 3).setValues([["TỔNG THU", "TỔNG CHI", "SỐ DƯ"]]);
  sh.getRange(4, 1, 1, 3).setFormulas([['=SUMIF(B7:B,"Thu",E7:E)', '=SUMIF(B7:B,"Chi",E7:E)', "=A4-B4"]]);
  sh.getRange(6, 1, 1, 7).setValues([["Ngày", "Loại", "Khoản mục", "Người", "Số tiền", "Nội dung", "Nguồn"]]);
  sh.setFrozenRows(6);
  return sh;
}
function ghiSoGiai_(ss, o) {
  var sh = tabSoGiai_(ss);
  sh.appendRow([o.ngay || Utilities.formatDate(new Date(), TZ, "dd/MM/yyyy"), o.loai, o.muc, o.nguoi || "", o.tien, o.nd || "", o.nguon || "Bot"]);
}
/** Số dư quỹ giải (ô C4 tab QUỸ GIẢI). Không có tab → 0. */
function soDuGiai_(ss) {
  var sh = (ss || SpreadsheetApp.getActiveSpreadsheet()).getSheetByName(SO_GIAI.tab);
  return sh ? (Number(sh.getRange(4, 3).getValue()) || 0) : 0;
}

// ====================== QUỸ THIỆN NGUYỆN (ví riêng, v26) ======================
/** Cùng cấu trúc QUỸ GIẢI. ND có "thiện nguyện" / "ủng hộ" (thu hoặc chi) → ghi vào đây, không đụng Quỹ CLB / Quỹ giải. */
var SO_TN = { tab: "QUỸ THIỆN NGUYỆN", ten: "QUỸ THIỆN NGUYỆN – ỦNG HỘ TRẺ EM VÙNG CAO YÊN MINH, TUYÊN QUANG", dongDau: 7 };
function laThienNguyen_(content) { return / (thien ?ng[a-z]*|tu thien|ung ?ho) /.test(normalize(content)); }   // v27: cả "Thien Nguen", "thien ngyen"
function tabSoTN_(ss) {
  var sh = ss.getSheetByName(SO_TN.tab);
  if (sh) return sh;
  sh = ss.insertSheet(SO_TN.tab);
  sh.getRange(1, 1).setValue(SO_TN.ten).setFontWeight("bold").setFontSize(13).setFontColor("#0A2E52");
  sh.getRange(3, 1, 1, 4).setValues([["TỔNG THU", "TỔNG CHI", "SỐ DƯ", "TRONG ĐÓ TIỀN MẶT"]]).setFontWeight("bold");
  sh.getRange(4, 1, 1, 4).setFormulas([['=SUMIF(B7:B,"Thu",E7:E)', '=SUMIF(B7:B,"Chi",E7:E)', "=A4-B4", '=SUMIFS(E7:E,B7:B,"Thu",G7:G,"Tiền mặt")-SUMIFS(E7:E,B7:B,"Chi",G7:G,"Tiền mặt")']]).setNumberFormat("#,##0").setFontWeight("bold");
  sh.getRange(6, 1, 1, 7).setValues([["Ngày", "Loại", "Khoản mục", "Người", "Số tiền", "Nội dung", "Nguồn"]]).setFontWeight("bold").setFontColor("#F8F8F1").setBackground("#0A2E52");
  sh.getRange("E7:E").setNumberFormat("#,##0");
  sh.setFrozenRows(6);
  return sh;
}
function ghiSoTN_(ss, o) {
  tabSoTN_(ss).appendRow([o.ngay || Utilities.formatDate(new Date(), TZ, "dd/MM/yyyy"), o.loai, o.muc, o.nguoi || "", o.tien, o.nd || "", o.nguon || "Bot"]);
}
/** Số dư quỹ thiện nguyện (ô C4). Không có tab → 0. */
function soDuTN_(ss) {
  var sh = (ss || SpreadsheetApp.getActiveSpreadsheet()).getSheetByName(SO_TN.tab);
  return sh ? (Number(sh.getRange(4, 3).getValue()) || 0) : 0;
}
/** v27: phần quỹ thiện nguyện nằm trong tài khoản ngân hàng = số dư − tiền mặt (ô D4). Dùng khi đối chiếu số dư TK. */
function soDuTNTk_(ss) {
  var sh = (ss || SpreadsheetApp.getActiveSpreadsheet()).getSheetByName(SO_TN.tab);
  return sh ? (Number(sh.getRange(4, 3).getValue()) || 0) - (Number(sh.getRange(4, 4).getValue()) || 0) : 0;
}

/** Cộng tiền vào dòng tổng hợp cuối tab 2026 (NHẬN TÀI TRỢ, THU KHÁC…), cột tháng. Ô công thức → báo thủ quỹ. */
function cong2026_(roster, label, month, amount, plan) {
  var rv = roster.getRange(1, COL_NAME, roster.getLastRow(), 1).getValues(), want = normalize(label).trim();
  for (var i = rv.length - 1; i >= 0; i--) {
    if (normalize(rv[i][0]).trim() !== want) continue;
    var c = roster.getRange(i + 1, COL_T1 + month - 1);
    if (c.getFormula()) { plan.ok = false; plan.lines.push("Tab 2026: ô " + label + " T" + month + " là công thức – thủ quỹ cộng tay " + vnd(amount)); }
    else c.setValue((Number(c.getValue()) || 0) + amount);
    return;
  }
  plan.ok = false; plan.lines.push("Tab 2026: không thấy dòng " + label + " – thủ quỹ cộng tay " + vnd(amount));
}




/** Tên người ngoài đội ở đầu ND ("Nguyen Van An ung ho ...") → "Nguyen Van An". Ít nhất 2 chữ. */
function tenNgoai_(content) {
  var c = cumTen(content, true).replace(/(^| )(tai tro|ho tro|ung ho|thien nguyen|chuyen tien)( .*)?$/, "").trim();
  if (!c || c.split(" ").length < 2) return "";
  return c.split(" ").map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(" ");
}




/** Mục đích tài trợ: chữ sau "ung ho / tai tro". Mục quen thuộc thì viết lại có dấu. */
var MUC_TAI_TRO = { "lien hoan": "liên hoan",
  "tat nien": "tất niên", "ao dau": "áo đấu", "sinh nhat": "sinh nhật đội", "du dau": "du đấu",
  "doi bong": "đội bóng", "quy doi": "quỹ đội" };
function mucDichTaiTro_(content) {
  var t = normalize(String(content).replace(/\s*-?\s*(CTLNHIDI|FT\d|0200970\d).*$/i, ""));
  for (var key in MUC_TAI_TRO) if (t.indexOf(" " + key + " ") !== -1) return MUC_TAI_TRO[key];
  var m = t.match(/ (?:ung ho|ungho|tai tro|taitro|sponsor) (.*)$/);
  var w = m ? m[1].trim().split(" ").filter(function (x) { return x && !/^\d{5,}$/.test(x); }).slice(0, 6) : [];
  return w.length ? w.join(" ") : "quỹ đội";
}




/** Cộng n lỗi vào ô SAO ĐỎ: ô đang dùng "x" thì thêm "x", ô số thì +n, ô trống thì ghi n. */
function themLoi_(cell, n) {
  if (!n) return;
  var v = cell.getValue();
  if (typeof v === "string" && /^x+$/i.test(v.trim())) cell.setValue(v.trim() + new Array(n + 1).join("x"));
  else cell.setValue((Number(v) || 0) + n);
}




/** Cộng delta vào ô cách ô nhãn `offset` cột (mặc định ô ngay bên phải). Không đụng ô có công thức. */
function congO(sh, vals, label, delta, plan, offset) {
  var pos = timO(vals, label);
  if (!pos) { plan.ok = false; plan.lines.push("Không thấy dòng \"" + label + "\" trên THU CHI"); return; }
  var cell = sh.getRange(pos.r + 1, pos.c + 1 + (offset || 1));
  if (cell.getFormula()) { plan.ok = false; plan.lines.push("\"" + label + "\" là công thức – không sửa"); return; }
  cell.setValue((Number(cell.getValue()) || 0) + delta);
}




/** Thêm tên vào cột DIỄN GIẢI (cột F, cách nhãn ở cột B 4 cột). */
function themDienGiai(sh, vals, label, text) {
  var pos = timO(vals, label);
  if (!pos) return;
  var cell = sh.getRange(pos.r + 1, pos.c + 5);
  if (cell.getFormula()) return;
  var cur = String(cell.getValue() || "").trim();
  if (cur.split(/,\s*/).indexOf(text) !== -1) return;
  cell.setValue(cur ? cur + ", " + text : text);
}




// ====================== TIỀN RA (CHI) ======================




/**
 * Khoản chi theo bảng CHI của [T]-THU CHI và cột tuần của tab 2026.
 * col2026: "X" sân, "Y" tài, "Z" media (ô tích) | "AA" nước, "AB" khác (cộng tiền)
 * Thứ tự kiểm tra quan trọng: trọng tài trước sân.
 */
var CHI_RULES = [
  { label: "Chi thiện nguyện", so: "TN", keys: ["thien nguyen", "thiennguyen", "ung ho", "ungho"] },   // v26: ví thiện nguyện, xét trước hết
  // v17: chi của GIẢI → sổ QUỸ GIẢI (kiểm tra trước để "Cup tu hung" không rơi vào Quà tặng)
  { label: "Hoàn tiền quyết toán giải", so: "GIAI", keys: ["hoan giai", "hoan phi giai", "quyet toan giai", "tra lai phi giai"] },
  { label: "Lệ phí tham dự giải", so: "GIAI", keys: ["le phi", "phi tham du", "tham du giai", "dang ky giai", "phi giai", "lephi"] },
  { label: "Chi khác của giải", so: "GIAI", keys: ["chi giai", "giai dau", "cho giai", "tu hung", "tuhung", "ymy"] },
  { label: "Thuê trọng tài", keys: ["trong tai", "trongtai", "tien tai"], col2026: "Y", unit: propSo_("GIA_TRONG_TAI"), match: true },
  { label: "Tiền thuê sân", keys: ["thue san", "tien san", "san bong", "tt san"], col2026: "X", unit: propSo_("GIA_SAN"), match: true },
  { label: "Chi phí media", keys: ["media", "quay phim", "chup anh", "photo", "quay chup"], col2026: "Z", unit: propSo_("GIA_MEDIA"), match: true },
  { label: "Nước uống", keys: ["nuoc", "ocany", "da vien", "tien da"], col2026: "AA", match: true },
  { label: "Mua sắm dụng cụ", keys: ["dung cu", "bong", "ao dau", "ao thi dau", "ao", "bib", "gang tay", "coc", "luoi", "co luu niem", "lam co", "bang deo", "bang doi truong"], col2026: "AB" },
  { label: "Thăm hỏi thành viên", keys: ["tham hoi", "tham om", "dam hieu", "dam cuoi", "mung"], col2026: "AB" },
  { label: "Liên hoan, sự kiện", keys: ["lien hoan", "su kien", "an uong", "party", "tat nien"], col2026: "AB" },
  { label: "Quà tặng, vinh danh", keys: ["qua tang", "vinh danh", "mua cup", "cup vinh danh", "huy chuong", "ky niem chuong"], col2026: "AB" },
  { label: "Chi phí du đấu/giao hữu", keys: ["giao huu", "du dau"], col2026: "AB" },
  { label: "Chi phí khác", keys: ["hoan tien", "hoan ung", "hoan"], col2026: "AB" }
];
var COL_2026 = { X: 24, Y: 25, Z: 26, AA: 27, AB: 28 };




function phanLoaiChi(content) {
  var t = normalize(content);
  for (var i = 0; i < CHI_RULES.length; i++)
    for (var j = 0; j < CHI_RULES[i].keys.length; j++)
      if (t.indexOf(" " + CHI_RULES[i].keys[j] + " ") !== -1) return CHI_RULES[i];
  return null;
}




/** "ngay 14.11", "14/11" trong ND → "14/11"; không có thì lấy ngày giao dịch. */
function ngayTran(tx) {
  var m = normalize(tx.content).match(/ (\d{1,2}) (\d{1,2}) /);
  if (m && +m[1] <= 31 && +m[2] <= 12) return ("0" + m[1]).slice(-2) + "/" + ("0" + m[2]).slice(-2);
  return Utilities.formatDate(tx.time, TZ, "dd/MM");
}




/** Tuần ISO (khớp cách đánh số tuần trên tab 2026: trận 07/11/2026 = tuần 45). */
function tuanISO(d) {
  var x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  var day = x.getUTCDay() || 7;
  x.setUTCDate(x.getUTCDate() + 4 - day);
  var y0 = new Date(Date.UTC(x.getUTCFullYear(), 0, 1));
  return Math.ceil(((x - y0) / 86400000 + 1) / 7);
}




/**
 * Kế hoạch chi: trả về { ok, lines, actions: [{label, amount, note, col2026, tick}] }.
 * Sân/tài/media: đúng bội số đơn giá → tick; dư → phần chênh vào Chi phí khác (theo tài liệu).
 */
function lapKeHoachChi(tx) {
  var rule = phanLoaiChi(tx.content) || (tx.chiLabel ? CHI_RULES.filter(function (r) { return r.label === tx.chiLabel; })[0] : null), acts = [], lines = [];
  var cleanND = tx.content.replace(/^.*?\btai\s+[A-Za-z]+\s*\.\s*/i, "").replace(/\s*-?CTLNHIDI.*$/i, "").slice(0, 60);
  if (!rule) {
    acts.push({ label: "Chi phí khác", amount: tx.amount, note: cleanND, col2026: "AB" });
    return { ok: false, lines: ["Chưa rõ khoản chi → tạm ghi Chi phí khác: " + vnd(tx.amount)], actions: acts };
  }
  var note = rule.match ? "Trận " + ngayTran(tx) : cleanND;
  if (rule.unit) {
    var n = Math.floor(tx.amount / rule.unit), diff = tx.amount - n * rule.unit;
    if (n < 1) return { ok: false, lines: [rule.label + ": " + vnd(tx.amount) + " thấp hơn định mức " + vnd(rule.unit) + " – thủ quỹ ghi tay"], actions: null };
    acts.push({ label: rule.label, amount: n * rule.unit, units: n, note: note, col2026: rule.col2026, tran: rule.match ? ngayTran(tx) : null });   // OCFC: tab 2026 ghi số tiền (không ô tích)
    lines.push(rule.label + ": " + vnd(n * rule.unit) + " (" + note + ")");
    if (diff) {
      acts.push({ label: "Chi phí khác", amount: diff, note: "Chênh lệch " + rule.label.toLowerCase() + " " + note, col2026: "AB", tran: rule.match ? ngayTran(tx) : null, ngan: "Chênh lệch " + rule.label.toLowerCase().replace(/^tiền |^thuê |^chi phí /, "") });
      lines.push("Chênh lệch " + vnd(diff) + " → Chi phí khác");
    }
  } else {
    acts.push({ label: rule.label, amount: tx.amount, units: rule.match ? 1 : undefined, note: note, col2026: rule.col2026, tran: rule.match ? ngayTran(tx) : null, so: rule.so });
    lines.push(rule.label + ": " + vnd(tx.amount) + " (" + note + ")");
  }
  return { ok: true, lines: lines, actions: acts };
}




function thucHienChi(ss, plan, tx, curMonth) {
  var tc = tabThang(ss, curMonth, "THU CHI");
  var tcV = tc ? tc.getRange(1, 1, 60, 20).getValues() : null;
  var sh = ss.getSheetByName(ROSTER_SHEET);
  var row = ROSTER_FIRST_ROW - 1 + tuanISO(tx.time);




  plan.actions.forEach(function (a) {
    if (a.so === "TN") {     // v26: chi thiện nguyện → sổ QUỸ THIỆN NGUYỆN
      ghiSoTN_(ss, { ngay: Utilities.formatDate(tx.time, TZ, "dd/MM/yyyy"), loai: "Chi", muc: a.label, tien: a.amount, nd: a.note, nguon: "Bot" });
      return;
    }
    if (a.so === "GIAI") {   // v17: chi của giải → sổ QUỸ GIẢI, không đụng THU CHI / tab 2026
      ghiSoGiai_(ss, { ngay: Utilities.formatDate(tx.time, TZ, "dd/MM/yyyy"), loai: "Chi", muc: a.label, tien: a.amount, nd: a.note, nguon: "Bot" });
      return;
    }
    // 1. Bảng CHI của [T]-THU CHI: KHOẢN MỤC | SL | ĐƠN GIÁ | THÀNH TIỀN | DIỄN GIẢI
    if (!tc) { plan.ok = false; plan.lines.push("Không thấy tab T" + curMonth + "-THU CHI"); }
    else {
      var pos = timO(tcV, a.label);
      if (!pos) { plan.ok = false; plan.lines.push("Không thấy dòng \"" + a.label + "\" trên THU CHI"); }
      else {
        var slC = tc.getRange(pos.r + 1, pos.c + 2), tienC = tc.getRange(pos.r + 1, pos.c + 4);
        if (tienC.getFormula()) {                          // THÀNH TIỀN = SL × ĐƠN GIÁ
          if (a.units) slC.setValue((Number(slC.getValue()) || 0) + a.units);
          else { plan.ok = false; plan.lines.push("\"" + a.label + "\" là công thức – không cộng được"); }
        } else {
          tienC.setValue((Number(tienC.getValue()) || 0) + a.amount);
          if (a.units && slC.getValue() !== "") slC.setValue((Number(slC.getValue()) || 0) + a.units);
        }
        themDienGiai(tc, tcV, a.label, a.note);
      }
    }
    // 2. Bảng chi theo tuần của tab 2026
    var cell = sh.getRange(row, COL_2026[a.col2026]);
    if (a.tick) {
      if (cell.getValue() === true) { plan.ok = false; plan.lines.push("Tab 2026 tuần " + (row - ROSTER_FIRST_ROW + 1) + ": ô " + a.label + " đã tích sẵn – kiểm tra trùng"); }
      else cell.setValue(true);
    } else {
      var f = cell.getFormula(), v = cell.getValue();
      if (f) cell.setFormula(f + "+" + a.amount);
      else if (v === "" || v === null) cell.setValue(a.amount);
      else cell.setFormula("=" + (Number(v) || 0) + "+" + a.amount);
    }
  });
}




// ====================== ĐỐI SOÁT SỐ DƯ ======================




/** So "Số dư cuối" của BIDV với ô Cuối tháng trên [T]-THU CHI (tài liệu: phải khớp 100%). */
function doiSoat(ss, tx, plan, curMonth) {
  if (tx.balance == null) return;
  var tc = tabThang(ss, curMonth, "THU CHI");
  if (!tc) return;
  var v = tc.getRange(1, 1, 20, 20).getValues(), pos = timO(v, "Cuối tháng");
  if (!pos) return;
  var sheetBal = (Number(v[pos.r + 1][pos.c]) || 0) + soDuGiai_(ss) + soDuTNTk_(ss);   // v17: Quỹ CLB + Quỹ giải · v26: + Quỹ thiện nguyện
  plan.balance = { bank: tx.balance, sheet: sheetBal, diff: sheetBal - tx.balance };
}




// ====================== ZALO ======================








// ====================== BẢNG STK ĐỐI CHIẾU ======================
/**
 * Tab "STK ĐỐI CHIẾU": STK | Ngân hàng | Loại (THU/CHI) | Thành viên / Hạng mục chi | Số lần | Lần cuối | Ghi chú
 * - THU: STK người chuyển → thành viên. Nhiều người dùng chung 1 STK (ghi "A, B") thì bot KHÔNG tự dùng.
 * - CHI: STK người nhận → hạng mục (vd TK chủ sân → "Tiền thuê sân").
 * Bot tự học sau mỗi giao dịch nhận diện chắc chắn; anh có thể sửa/điền tay.
 */
var STK_SHEET = "STK ĐỐI CHIẾU";




function bangStkSheet_(ss) {
  var sh = ss.getSheetByName(STK_SHEET);
  if (!sh) {
    sh = ss.insertSheet(STK_SHEET);
    sh.getRange(1, 1, 1, 7).setValues([["STK", "Ngân hàng", "Loại", "Thành viên / Hạng mục chi", "Số lần", "Lần cuối", "Ghi chú"]]).setFontWeight("bold");
    sh.setFrozenRows(1);
    sh.getRange("A:A").setNumberFormat("@");
  }
  return sh;
}




function docBangStk_(ss) {
  var sh = ss.getSheetByName(STK_SHEET), b = { thu: {}, chi: {}, row: {}, khoa: {} };
  if (!sh || sh.getLastRow() < 2) return b;
  sh.getRange(2, 1, sh.getLastRow() - 1, 7).getValues().forEach(function (r, i) {
    var so = String(r[0]).replace(/\D/g, ""), loai = String(r[2]).trim().toUpperCase(), v = String(r[3]).trim();
    if (!so || !v) return;
    b.row[loai + so] = i + 2;
    if (/chủ tk|xác nhận/i.test(String(r[6]))) b.khoa[loai + so] = true;   // dòng đã xác nhận: bot không sửa tên
    if (loai === "CHI") b.chi[so] = v; else b.thu[so] = v.split(/\s*,\s*/);
  });
  return b;
}




/** Nội dung CK không có tên → thử nhận diện qua STK người chuyển; chi chưa rõ hạng mục → qua STK người nhận. */
function traStk_(tx, bang, members) {
  if (!tx.stk) return;
  if (tx.dir === "out") {
    if (!phanLoaiChi(tx.content) && bang.chi[tx.stk.so]) tx.chiLabel = bang.chi[tx.stk.so];
    return;
  }
  if (tx.hits.length) return;
  if (/ (fc|doi ban|giao huu|tai tro|zz) /.test(normalize(tx.content))) return;   // tiền của đội bạn / đối tác qua TK thành viên
  var ds = bang.thu[tx.stk.so];
  if (!ds || ds.length !== 1) return;                      // chưa biết hoặc TK dùng chung → không đoán
  var m = members.filter(function (x) { return x.name === ds[0]; })[0];
  if (m) { tx.hits = [m]; tx.viaStk = true; }
}




/** Học STK sau giao dịch nhận diện chắc chắn. */
function hocStk_(ss, bang, tx, plan) {
  if (!tx.stk || !plan.ok) return;
  var loai, val;
  if (tx.dir === "out") {
    var a = (plan.actions || [])[0]; if (!a || a.label === "Chi phí khác") return;
    loai = "CHI"; val = a.label;
  } else {
    if (tx.hits.length !== 1 || tx.beneficiary || tx.viaStk) {          // chuyển hộ / đã tra từ bảng → chỉ cộng lần dùng
      if (!tx.viaStk) return;
    }
    loai = "THU"; val = tx.hits[0].name;
  }
  var sh = bangStkSheet_(ss), now = Utilities.formatDate(new Date(), TZ, "dd/MM/yyyy HH:mm"), r = bang.row[loai + tx.stk.so];
  if (r) {
    var cur = String(sh.getRange(r, 4).getValue()).trim();
    if (loai === "THU" && !bang.khoa[loai + tx.stk.so] && cur.split(/\s*,\s*/).indexOf(val) === -1) {      // STK này đã gắn với người khác → TK dùng chung
      sh.getRange(r, 4).setValue(cur + ", " + val);
      sh.getRange(r, 7).setValue("Dùng chung nhiều người – bot không tự nhận diện qua STK này");
    }
    sh.getRange(r, 5).setValue((Number(sh.getRange(r, 5).getValue()) || 0) + 1);
    sh.getRange(r, 6).setValue(now);
  } else {
    sh.appendRow(["'" + tx.stk.so, tx.stk.nh, loai, val, 1, now, ""]);
  }
}




// ====================== MẪU THÔNG BÁO (giọng vui, đời thường) ======================




/** Biệt danh hiển thị trong tin Zalo (bảng biệt danh 11/2026): [biệt danh 1, biệt danh 2], bot dùng luân phiên.
 *  Key = họ tên đúng như tab 2026. Muốn cố định 1 tên thì để mảng 1 phần tử. */
var BIET_DANH = {
  "Đức Anh": ["Cá Hồi"],
  "Đặng Trường Sơn": ["Trường Sơn"],
  "Nguyễn Văn Quang": ["Quang Lux"],
  "Lưu Xuân Vũ": ["Xuân Vũ"],
  "Đào Hợp Thịnh": ["Thịnh suy"],
  "Nguyễn Văn Trường": ["Trường Anh"],
  "Nguyễn Tuấn Anh": ["Tuấn Cá"],
  "Phạm Đức Ninh": ["Ninh Alexiss"],
  "Phạm Quang Anh": ["Ashh"],
  "Nguyễn Xuân Trường": ["Trường TQ"],
  "Phan Phú Lâm": ["Lâm Voi"],
  "Dương Trường Tín": ["Tín Tỉa"],
  "Phạm Văn Tâm": ["Tâm Garage"],
  "Lê Anh Quân": ["Anh Quân"],
  "Nguyễn Hồng Vinh": ["Vinh Xoăn"]
};




var NICK_MEMO_ = {};   // trong 1 lần chạy: mỗi người 1 biệt danh, tin nhắn không lẫn lộn




/** Biệt danh luân phiên 1 → 2 → 1… qua từng tin. co_dinh = true: luôn biệt danh 1 (dùng cho ảnh báo cáo). */
function nick(name, co_dinh) {
  var ds = BIET_DANH[name], p = String(name).match(/\(([^)]+)\)/);
  if (!ds || !ds.length) return p ? p[1].trim() : tenNgan(name);
  if (co_dinh === true || ds.length === 1) return ds[0];
  if (NICK_MEMO_[name]) return NICK_MEMO_[name];
  var idx = 0;
  try {
    var props = PropertiesService.getScriptProperties(), map = JSON.parse(props.getProperty("NICK_IDX") || "{}");
    idx = (map[name] || 0) % ds.length;
    map[name] = (idx + 1) % ds.length;
    props.setProperty("NICK_IDX", JSON.stringify(map));
  } catch (e) { idx = 0; }
  return (NICK_MEMO_[name] = ds[idx]);
}




/** "anh" + biệt danh, tránh "anh A Nghị". */
function anhNick_(name) {
  var n = nick(name);
  return /^(A|Anh|Bác)\s/.test(n) ? n : "anh " + n;
}




/** 500000 → "500k" · 2600000 → "2,6tr" · 2766 → "2.766đ" */
function k(n) {
  if (n >= 1000000) return String(Math.round(n / 10000) / 100).replace(".", ",") + "tr";
  if (n % 1000 === 0) return (n / 1000) + "k";
  return vnd(n);
}




/** Chọn 1 câu trong danh sách, cố định theo mã giao dịch (mỗi giao dịch 1 câu khác nhau cho đỡ nhàm). */
function chon_(arr, seed) {
  var h = 0, s = String(seed || Math.random());
  for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return arr[h % arr.length];
}
function dien_(tpl, o) { return tpl.replace(/\{(\w+)\}/g, function (_, key) { return o[key] != null ? o[key] : ""; }); }




function gio(d) { return Utilities.formatDate(d, TZ, "HH:mm dd/MM"); }
function noiDungGon(tx) {
  return tx.content.replace(/^.*?\btai\s+[A-Za-z]+\s*\.\s*/i, "").replace(/^SMB-/i, "")
    .replace(/\s*-?\s*(CTLNHIDI|FT\d|0200970\d).*$/i, "").replace(/\s+/g, " ").trim().slice(0, 80);
}
function dongQuy_(bal) {
  if (bal == null) return "";
  var clb = null, giai = 0, tn = 0; try { clb = soDuSo_(); giai = soDuGiai_(); tn = soDuTNTk_(); } catch (e) {}
  return "🏦 Tài khoản: " + vnd(bal) + (clb != null && (giai || tn) ? " (Quỹ CLB " + vnd(clb) + (giai ? " · Quỹ giải " + vnd(giai) : "") + (tn ? " · Thiện nguyện " + vnd(tn) : "") + ")" : "");
}




/** Tin Zalo cho 1 giao dịch. null = không gửi nhóm (chỉ email, hoặc đang gom chi phí trận). */
function taoTinNhanZalo(tx, plan) {
  if (tx.dir === "out") return mauChiVui(tx, plan);      // mọi khoản chi đều báo ngay, từng khoản
  var A = plan.actions || {};
  if (A.thienNguyen) { var T = A.thienNguyen; return tin_("💚 QUỸ THIỆN NGUYỆN +" + K_(T.amount), [
    "🙏 Cảm ơn " + (T.member ? nick(T.who) : T.who) + " đã ủng hộ " + k(T.amount) + " cho quỹ thiện nguyện trẻ em vùng cao Yên Minh, Tuyên Quang.",
    (function () { var t = soDuTN_(), m = t - soDuTNTk_(); return "💚 Quỹ thiện nguyện hiện có " + vnd(t) + (m ? " (gồm " + vnd(m) + " tiền mặt)" : "") + " – ví riêng, không tính vào Quỹ CLB / Quỹ giải."; })(), dongQuy_(tx.balance)]); }
  if (A.sponsor) return mauTaiTro(tx, plan);
  if (A.hoanUng) return mauHoanUng(tx, plan);
  if (A.theDoi) return tin_("🟨 PHẠT THẺ TEAM +" + K_(A.theDoi.amount), [dien_(chon_(CAU_THE_TEAM, tx.key), { N: nick(A.theDoi.name), A: k(A.theDoi.amount),
    C2: A.theDoi.con ? " (còn " + k(A.theDoi.con) + ")" : ", hết nợ" }), dongQuy_(tx.balance)]);
  if (A.other) return mauThuVui(tx, plan);
  if (A.ao) return tin_("👕 TIỀN ÁO ĐẤU +" + K_(A.ao.amount), [nick(A.ao.name) + " nộp " + k(A.ao.amount) + " tiền áo đấu. Phiếu thu riêng vào Quỹ CLB, không tính vào quỹ quý nhé! 👕", dongQuy_(tx.balance)]);
  if (!tx.hits.length) return mauKhongRoNguoi(tx);
  if (A.giai && (A.giai.tien || A.giai.du !== A.giai.duCu)) return mauGiai_(tx, plan);
  var daGhi = (A.ticks || []).length || (A.penalties || []).length;
  return daGhi ? mauThuVui(tx, plan) : mauThuChoDoiChieu(tx);
}




/** OCFC: tin phí giải Cúp Tứ Hùng (+ quỹ quý / quỹ đóng dần) của 1 người. */
function mauGiai_(tx, plan) {
  var A = plan.actions || {}, G = A.giai, n = nick(G.name), khoi = [];
  var quy = (A.ticks || []).filter(function (t) { return !t.phu; }).map(function (t) { return tenQuy_(t.month); });
  var tieu = G.tien && quy.length ? "🏆 PHÍ GIẢI + QUỸ +" : G.tien ? "🏆 PHÍ GIẢI TỨ HÙNG +" : quy.length ? "💰 TING TING · QUỸ +" : "💰 QUỸ ĐÓNG DẦN +";
  if (G.tien && G.muc === "Tiền áo đấu") { tieu = "👕 TIỀN ÁO ĐẤU +"; khoi.push(n + " nộp " + k(G.tien) + " tiền áo đấu – đã gồm trong phí giải, quyết toán cuối giải" + (G.da >= G.phi ? ". Đủ phí giải rồi! ⚽" : ", phí giải còn thiếu " + k(G.phi - G.da) + ".")); }
  else if (G.tien) khoi.push(n + " nộp " + k(G.tien) + " phí " + GIAI.ten + (G.da >= G.phi ? ". Đủ phí giải rồi, sẵn sàng chiến! ⚽" : ", còn thiếu " + k(G.phi - G.da) + "."));
  if (quy.length) khoi.push("Quỹ CLB: đã đóng quý " + quy.join(", quý ") + ". Uy tín! 😎");
  if (G.du) khoi.push("Quỹ đóng dần: " + k(G.du) + "/" + k(G.rate) + " – đủ 1 quý bot tự tick.");
  khoi.push(dongQuy_(tx.balance));
  return tin_(tieu + K_(tx.amount), khoi);
}

/** Giữ tên cũ cho các chỗ còn gọi. */
function taoTinNhan(tx, plan) { return taoTinNhanZalo(tx, plan) || mauEmail(tx, plan); }




// ---------- THU ----------




var CAU_QUY = [
  "{N} vừa bơm {A} vào quỹ {T}. Đẹp trai lại còn sòng phẳng, hết nước chấm! 😎",
  "Ting ting 💸 {N} chốt đơn quỹ {T} ({A}). Khỏi cần Thủ quỹ phải gõ cửa đòi nợ!",
  "+{A} từ {N} cho quỹ {T}. Uy tín còn hơn cả cam kết của mấy ông hay báo bận phút chót 🤣",
  "{N} đã nộp {A} quỹ {T}. Ae nhìn gương sáng này mà noi theo nhé 🫡",
  "Quỹ {T} của {N} ({A}) đã ting ting. Tuần này cứ tự tin mà xỏ giày ra sân thôi 👌"
];
var CAU_PHAT = [
  "😅 {N} vừa cúng quỹ {A} tiền phạt ({L}). Cảm ơn tấm lòng \"tự nguyện\" của đồng chí!",
  "Ting ting 🫣 {N} đóng {A} học phí ({L}). Tiền vào quỹ rồi, tuần sau nhớ né Sao đỏ ra nhé 😂",
  "+{A} tiền phạt từ {N} ({L}). Đá hay chưa bàn, riêng khoản nộp phạt là rất nhanh nhẹn 👏",
  "{N} góp {A} vào quỹ nước uống vì {L}. Cả đội trân trọng sự đóng góp này 🤣",
  "Đã nhận {A} tiền phạt của {N} ({L}). Coi như giải hạn, trận tới đá khét hơn nha! 🔥"
];
var CAU_TRA_NO = [
  "{N} vừa thanh toán {A} nợ phạt cũ. Sạch sổ, tối nay kê cao gối ngủ ngon rồi 😌",
  "Ting ting +{A}! {N} đã dứt điểm khoản nợ với Sao đỏ. Từ nay đi ngang không cần cúi mặt nữa 😂",
  "{N} trả xong {A} tiền phạt tồn đọng. Uy tín lại quay trở lại! 👏",
  "Hết nợ! {N} vừa bơm {A} xóa sạch sổ đen của Sao đỏ 😎",
  "{N} chốt hạ {A} nợ phạt. Quỹ vui, Sao đỏ cũng đỡ phải đi đòi 👌"
];
var CAU_QUY_PHAT = [
  "{N} quất luôn combo quỹ {T} kèm {P} tiền phạt (+{A}). Chơi lớn thế này Sao đỏ thích lắm 😂",
  "Ting ting +{A} từ {N}: đóng gọn quỹ {T} lẫn {P} tiền phạt. Sạch nợ, nhẹ đầu, cuối tuần đá cho bay! 👏",
  "{N} chuyển +{A} (quỹ {T} + {P} phạt). Đúng chuẩn công dân gương mẫu của Ocean City 😎",
  "Vừa đóng quỹ {T} vừa thanh toán {P} tiền phạt (+{A}), {N} nay uy tín quá trời!",
  "Combo hủy diệt từ {N}: quỹ {T} + {P} phạt (+{A}). Tiền vào tới đâu mát lòng tới đó 💸"
];
var CAU_HO = [
  "{S} bao trọn gói quỹ {T} cho {B} (+{A}). Tình anh em keo sơn gắn bó là đây chứ đâu 🤝",
  "Đại gia {S} vừa rút hầu bao +{A} đóng quỹ {T} hộ {B}. Lát lên sân nhớ kiến tạo trả lễ nha! 😎",
  "Ting ting +{A}! {S} gánh luôn quỹ {T} cho {B}. Đúng chuẩn đồng đội trong mơ 👏",
  "{S} chuyển +{A} lo quỹ {T} cho {B}. Tình nghĩa anh em chắc có bền lâu 🤣",
  "Quỹ {T} của {B} đã được {S} chốt đơn hộ (+{A}). Quá ấm áp! 🍻"
];
var CAU_LAI = [
  "Ngân hàng vừa lì xì quỹ {A} tiền lãi 😆 Ít nhưng mà nó vui!",
  "+{A} tiền lãi BIDV. Ngồi không quỹ cũng tự đẻ ra tiền luôn 🐣",
  "Ting ting +{A} lãi tiền gửi. Đủ mua thêm vài chai nước đá cho anh em rồi 🧊",
  "BIDV vừa ting ting {A} tiền lãi. Tích tiểu thành đại, quỹ ngày càng phình to 💪",
  "+{A} lãi ngân hàng nhập quỹ. Của ít lòng nhiều, xin nhận hết! 😂"
];




var CAU_THE_TEAM = [
  "{N} vừa góp {A} tiền thẻ của team{C2}. Chơi hết mình, chịu phạt hết lòng 👏",
  "Ting ting +{A} từ {N} cho quỹ thẻ team{C2}. Anh em cùng team nhìn vào mà trả nợ cho đều nhé 😂",
  "{N} đã thanh toán {A} phần thẻ vàng/đỏ của đội{C2}. Rất sòng phẳng! 😎",
  "+{A} tiền chia thẻ team từ {N}{C2}. Lần sau bớt cãi trọng tài là đỡ tốn khoản này ngay 🤣",
  "{N} nộp {A} tiền thẻ đội{C2}. Uy tín, gọn gàng, không lằng nhằng 👌"
];
var CAU_KHONG_RO = [
  "Đại gia ẩn danh nào vừa chuyển thì quăng cái biên lai cho Thủ quỹ ghi sổ nhé! 🕵️",
  "Tiền về nhưng nội dung tàng hình rồi ae ơi. Chủ nhân khoản này nhận hàng giúp Thủ quỹ nha 😅",
  "Ai chuyển khoản này thì inbox Thủ quỹ nhận mặt kẻo cuối tháng vẫn bị réo tên đóng quỹ đó 😂",
  "Ting ting {A} mà không biết của ai. Ae nhận nhanh kẻo Thủ quỹ sung vào công quỹ uống bia bây giờ 🍻",
  "Chủ nhân khoản {A} này ơi, gửi ảnh giao dịch cho Thủ quỹ khớp sổ giúp nha 🤔"
];
var CAU_CHO_DOI_CHIEU = [
  "🔎 Tiền đã vào két an toàn, để Thủ quỹ ngó lại nội dung rồi tick sổ cho {N} nhé!",
  "🧐 Khoản này hơi đặc biệt nên bot xin phép nhường Thủ quỹ kiểm tra và vào sổ tay nha.",
  "📝 Bot đã ghi nhận ting ting của {N}, chờ Thủ quỹ đối chiếu xong là lên đèn ngay 👌",
  "⏳ Tiền đã về quỹ! Thủ quỹ sẽ rà soát lại ghi chú của {N} để hạch toán cho chuẩn.",
  "🔍 Đã nhận {A} từ {N}. Khoản này cần Thủ quỹ check lại một chút trước khi gạch nợ nha!"
];
var CAU_CHI = [
  "Tiêu đúng chỗ, chi đúng việc nha ae 👌",
  "Hậu cần đã lo chu toàn, việc của ae là ra sân cháy hết mình 💪",
  "Đã xuất quỹ và ghi sổ minh bạch từng đồng 🧾",
  "Tiền đi phục vụ đam mê, quỹ vơi nhưng ae vui là được 😁",
  "Xong xuôi khoản này, cứ thế mà ra sân chiến thôi ae ⚽"
];




function moTaLoi_(x) {
  var v = [];
  if (x.nq) v.push(x.nq + " lỗi nội quy");
  if (x.td) v.push(x.td + " lỗi thi đấu");
  return v.join(" + ");
}




/** Tin Zalo theo mẫu: TIÊU ĐỀ (icon + viết hoa) · dòng trống · các khối cách nhau 1 dòng trống. */
function tin_(tieuDe, khoi) {
  return tieuDe + "\n\n" + khoi.map(function (x) { return Array.isArray(x) ? x.filter(Boolean).join("\n") : x; })
    .filter(function (x) { return x && String(x).trim(); }).join("\n\n");
}
function K_(n) { return k(n).toUpperCase(); }




function mauThuVui(tx, plan) {
  var A = plan.actions || {}, seed = tx.key, quy = dongQuy_(tx.balance);
  if (A.other) return tin_("🐣 LÃI NGÂN HÀNG +" + K_(tx.amount), [dien_(chon_(CAU_LAI, seed), { A: k(tx.amount) }), quy]);
  var by = {}, order = [];
  function get(n) { if (!by[n]) { by[n] = { thang: [], phat: null }; order.push(n); } return by[n]; }
  (A.ticks || []).forEach(function (t) { if (!t.phu) get(t.name).thang.push(t.month); });
  (plan.phat || []).forEach(function (x) { get(x.name).phat = x; });
  var T = function (arr) { return "quý " + arr.sort(function (a, b) { return a - b; }).map(tenQuy_).join(", quý "); };
  var nguoiHo = tx.hits.filter(function (m) { return !by[m.name]; });
  var cau, tieu;
  if (nguoiHo.length && order.length) {
    tieu = "💰 ĐÓNG QUỸ HỘ +" + K_(tx.amount);
    cau = dien_(chon_(CAU_HO, seed), { S: nick(nguoiHo[0].name), B: order.map(nick).join(", "),
      T: T([].concat.apply([], order.map(function (n) { return by[n].thang; }))), A: k(tx.amount) });
  } else if (order.length > 1) {
    tieu = "💰 ĐÓNG QUỸ HỘ +" + K_(tx.amount);
    cau = dien_(chon_(CAU_HO, seed), { S: nick(order[0]), B: order.slice(1).map(nick).join(", "),
      T: T([].concat.apply([], order.map(function (n) { return by[n].thang; }))), A: k(tx.amount) });
  } else {
    var n = order[0], x = by[n];
    if (x.thang.length && x.phat) { tieu = "💰 QUỸ + PHẠT +" + K_(tx.amount); cau = dien_(chon_(CAU_QUY_PHAT, seed), { N: nick(n), T: T(x.thang), P: k(x.phat.amount), A: k(tx.amount) }); }
    else if (x.thang.length) { tieu = "💰 TING TING · QUỸ +" + K_(tx.amount); cau = dien_(chon_(CAU_QUY, seed), { N: nick(n), T: T(x.thang), A: k(tx.amount) }); }
    else if (x.phat && !x.phat.nq && !x.phat.td) { tieu = "🚩 TRẢ NỢ PHẠT +" + K_(tx.amount); cau = dien_(chon_(CAU_TRA_NO, seed), { N: nick(n), A: k(tx.amount) }); }
    else { tieu = "🚩 NỘP PHẠT +" + K_(tx.amount); cau = dien_(chon_(CAU_PHAT, seed), { N: nick(n), A: k(tx.amount), L: moTaLoi_(x.phat) }); }
  }
  return tin_(tieu, [cau, quy]);
}




var CAU_TAI_TRO = [
  "🙏 Ting ting +{A}! {N} vừa tài trợ {M}. Chân ái của Ocean City đây rồi, cả đội xin đa tạ 💚",
  "⚽🔥 Xin cảm ơn {N} đã ủng hộ {M} số tiền {A}. Anh em ra sân đá rực lửa để đáp lại tấm lòng này nhé!",
  "🎉 {N} tiếp đạn {A} cho {M}! Quỹ đã nhận đủ, thay mặt toàn đội xin trân trọng cảm ơn 🙇",
  "🙌 +{A} từ {N} ủng hộ {M}. Có mạnh thường quân xịn thế này thì anh em chỉ việc cháy hết mình thôi!",
  "💚 Quỹ vừa nhận {A} tài trợ {M} từ {N}. Quá tuyệt vời, chúc nhà tài trợ luôn rực rỡ! 👏"
];
var CAU_HOAN_UNG = [
  "🤝 {N} vừa hoàn tạm ứng {A}{C}. Chuẩn chỉ từng đồng như kế toán trưởng 😎",
  "Ting ting +{A}! {N} trả tiền tạm ứng về quỹ{C}. Nhanh gọn lẹ 👏",
  "{N} đã hoàn lại {A} tiền ứng trước{C}. Sòng phẳng thế này Thủ quỹ ưng cái bụng lắm 👌",
  "+{A} hoàn tạm ứng từ {N}{C}. Sổ sách lại đẹp như tranh vẽ rồi!",
  "{N} chốt sổ khoản tạm ứng {A}{C}. Uy tín khỏi bàn! 💯"
];
function mauHoanUng(tx, plan) {
  var H = plan.actions.hoanUng;
  if (H.lienHoan) return tin_("🍻 HOÀN ỨNG LIÊN HOAN +" + K_(H.amount), [nick(H.name) + " đã hoàn ứng liên hoan " + k(H.amount) + (H.con ? " (còn " + k(H.con) + ")" : ", xong phần mình ✅"), dongQuy_(tx.balance)]);
  return tin_("🤝 HOÀN TẠM ỨNG +" + K_(H.amount), [dien_(chon_(CAU_HOAN_UNG, tx.key), { N: nick(H.name), A: k(H.amount), C: H.con ? " (còn " + k(H.con) + ")" : ", hết nợ" }), dongQuy_(tx.balance)]);
}




function mauTaiTro(tx, plan) {
  var S = plan.actions.sponsor;
  return tin_("🙏 TÀI TRỢ +" + K_(tx.amount), [dien_(chon_(CAU_TAI_TRO, tx.key), { N: S.member ? nick(S.who) : S.who, M: S.muc, A: k(tx.amount) }), dongQuy_(tx.balance)]);
}




/** Không biết ai chuyển → nhờ anh em xác nhận, giọng nhẹ nhàng. */
function mauKhongRoNguoi(tx) {
  return tin_("👀 AI VỪA CHUYỂN " + K_(tx.amount) + "?", [
    ["🕐 TK quỹ nhận " + k(tx.amount) + " lúc " + Utilities.formatDate(tx.time, TZ, "HH:mm"), "📝 Nội dung: \"" + (noiDungGon(tx) || "trống") + "\""],
    dien_(chon_(CAU_KHONG_RO, tx.key), { A: k(tx.amount) })]);
}




// ---------- CHI ----------




var TEN_NGAN_CHI = { "Chi thiện nguyện": "thiện nguyện", "Tiền thuê sân": "sân", "Thuê trọng tài": "trọng tài", "Chi phí media": "media", "Nước uống": "nước",
  "Mua sắm dụng cụ": "dụng cụ", "Thăm hỏi thành viên": "thăm hỏi", "Liên hoan, sự kiện": "liên hoan",
  "Quà tặng, vinh danh": "quà tặng", "Chi phí du đấu/giao hữu": "giao hữu", "Chi phí khác": "khoản khác" };




var IC_CHI = { "thiện nguyện": "💚", "sân": "🏟️", "trọng tài": "🧑‍⚖️", "nước": "💧", "media": "📸", "dụng cụ": "⚽", "thăm hỏi": "💐",
  "liên hoan": "🍻", "quà tặng": "🎁", "giao hữu": "🤝", "khoản khác": "🧾" };




/** Báo NGAY từng khoản chi (không gom theo trận). */
function mauChiVui(tx, plan) {
  var acts = plan.actions || [];
  var ten = acts.map(function (a) { return a.ngan ? a.ngan.toLowerCase() : (TEN_NGAN_CHI[a.label] || a.label); });
  var ic = IC_CHI[ten[0]] || "💸";
  var tran = acts.filter(function (a) { return a.tran; })[0];
  var muc = ten.length ? ten.map(function (t, i) { return t + (acts.length > 1 ? " " + k(acts[i].amount) : ""); }).join(" + ") : "chờ Thủ quỹ phân loại";
  return tin_(ic + " QUỸ CHI −" + K_(tx.amount), [
    ["🧾 Khoản: " + muc + (tran ? " · trận " + tran.tran : ""),
     "🕐 Lúc " + Utilities.formatDate(tx.time, TZ, "HH:mm dd/MM"),
     noiDungGon(tx) ? "📝 " + noiDungGon(tx) : ""],
    !plan.ok ? "🔎 Thủ quỹ sẽ xác nhận lại khoản này." :
      ten[0] === "thăm hỏi" ? "💐 Chúc đồng đội và gia đình luôn mạnh khỏe, bình an." : chon_(CAU_CHI, tx.key),
    dongQuy_(tx.balance)]);
}




/** Tiền vào có tên thành viên nhưng bot chưa tự ghi được: vẫn báo ngay. */
function mauThuChoDoiChieu(tx) {
  var ai = tx.hits.map(function (h) { return nick(h.name); }).join(", ");
  return tin_("💰 QUỸ THU +" + K_(tx.amount), [
    ["👤 Từ: " + ai, "🕐 Lúc " + Utilities.formatDate(tx.time, TZ, "HH:mm dd/MM"), noiDungGon(tx) ? "📝 " + noiDungGon(tx) : ""],
    dien_(chon_(CAU_CHO_DOI_CHIEU, tx.key), { N: ai, A: k(tx.amount) }),
    dongQuy_(tx.balance)]);
}




function xepHangChiTran_(tran, tx) {
  var props = PropertiesService.getScriptProperties();
  var q = {}; try { q = JSON.parse(props.getProperty("CHI_TRAN") || "{}"); } catch (x) {}
  tran.forEach(function (a) {
    var key = a.tran;
    if (!q[key]) q[key] = { first: Date.now(), items: [] };
    q[key].items.push({ l: TEN_NGAN_CHI[a.label] || a.ngan || a.label, a: a.amount });
  });
  props.setProperty("CHI_TRAN", JSON.stringify(q));
  var has = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === "guiChiTran"; });
  if (!has) ScriptApp.newTrigger("guiChiTran").timeBased().after(60 * 60 * 1000).create();
}




/** Chạy tự động ~60 phút sau khoản chi trận đầu tiên. */
function guiChiTran() {
  var props = PropertiesService.getScriptProperties();
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === "guiChiTran") ScriptApp.deleteTrigger(t); });
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  var q = {}; try { q = JSON.parse(props.getProperty("CHI_TRAN") || "{}"); } catch (x) {}
  var now = Date.now(), con = {}, msgs = [];
  Object.keys(q).forEach(function (key) {
    if (now - q[key].first >= 55 * 60 * 1000) msgs.push(mauChiTran(key, q[key].items)); else con[key] = q[key];
  });
  props.setProperty("CHI_TRAN", JSON.stringify(con));
  lock.releaseLock();
  msgs.forEach(function (m) { guiZaloToi(props.getProperty("ZALO_CHAT_ID"), m); });
  if (Object.keys(con).length) ScriptApp.newTrigger("guiChiTran").timeBased().after(30 * 60 * 1000).create();
}




function mauChiTran(ngay, items) {
  var tong = items.reduce(function (s, x) { return s + x.a; }, 0);
  var bidv = null; try { bidv = JSON.parse(PropertiesService.getScriptProperties().getProperty("SO_DU_BIDV") || "null"); } catch (x) {}
  var IC = { "sân": "🏟️", "trọng tài": "🧑‍⚖️", "nước": "💧", "media": "📸" };
  return tin_("⚽ CHI PHÍ TRẬN " + ngay, [
    ["💸 Tổng: " + k(tong)].concat(items.map(function (x) { return (IC[x.l] || "•") + " " + x.l.charAt(0).toUpperCase() + x.l.slice(1) + ": " + k(x.a); })),
    chon_(["Đá hay thì quỹ vơi cũng vui 😁", "Ae đá sung, quỹ đã lo 💪", "Hẹn ae trận sau nhé 🔥"], ngay + tong),
    bidv ? dongQuy_(bidv.b) : ""]);
}




// ---------- EMAIL cho thủ quỹ (nghiệp vụ, đầy đủ) ----------




var LINE = "━━━━━━━━━━━━━━";




function mauEmail(tx, plan) {
  var thu = tx.dir !== "out";
  var lyDo = plan.reason || (plan.ok ? "Sổ quỹ lệch số dư BIDV" : (thu ? "Khoản thu cần kiểm tra" : "Khoản chi chưa rõ hạng mục"));
  var out = ["[QUỸ OCFC] Khoản cần thủ quỹ xem lại", LINE,
    (thu ? "THU +" : "CHI −") + vnd(tx.amount) + " · " + gio(tx.time), "Lý do: " + lyDo];
  if (thu && tx.hits.length) out.push("Bot nhận diện: " + tx.hits.map(function (m) { return m.name; }).join(", "));
  out.push("Nội dung CK: " + noiDungGon(tx));
  plan.lines.forEach(function (l) { out.push("- " + l); });
  var a = plan.actions;
  var daGhi = a && (a.length || (a.ticks || []).length || (a.penalties || []).length || a.other);
  out.push(daGhi ? "Bot ĐÃ ghi vào sổ như trên – kiểm tra và sửa nếu cần." : "Bot CHƯA ghi khoản này vào sổ.");
  var b = plan.balance;
  if (b) out.push("Số dư BIDV: " + vnd(b.bank) + (b.diff === 0 ? " (khớp sổ)" : " · Sổ quỹ: " + vnd(b.sheet) + " · lệch " + (b.diff > 0 ? "+" : "−") + vnd(Math.abs(b.diff))));
  return out.join("\n");
}




// ====================== NHẬT KÝ TRONG NGÀY ======================




function khoaNgay(d) { return "NK_" + Utilities.formatDate(d || new Date(), TZ, "yyyyMMdd"); }




/** Số dư BIDV mới nhất. Thông báo có thể tới lệch thứ tự (CK liên ngân hàng về chậm) → không ghi đè
 *  bằng số dư của giao dịch xảy ra TRƯỚC giao dịch đã lưu. */
function capNhatSoDu_(props, tx) {
  if (tx.balance == null) return;
  var s = tx.dir === "out" ? -tx.amount : tx.amount, cu = null;
  try { cu = JSON.parse(props.getProperty("SO_DU_BIDV") || "null"); } catch (x) {}
  if (cu && cu.ms != null) {
    var laTruoc = cu.s != null && cu.b - cu.s === tx.balance;      // tx là giao dịch ngay trước số dư đã lưu
    var laSau = tx.balance - s === cu.b;                             // tx nối tiếp số dư đã lưu
    if (!laSau && (laTruoc || tx.time.getTime() < cu.ms)) return;
  }
  props.setProperty("SO_DU_BIDV", JSON.stringify({ b: tx.balance, t: gio(tx.time), ms: tx.time.getTime(), s: s }));
}




/** Số dư cuối ngày theo chuỗi giao dịch: giao dịch không có giao dịch nào "nối tiếp" là giao dịch cuối. */
function soDuCuoi_(arr) {
  var c = arr.filter(function (x) { return x.b != null; });
  if (!c.length) return null;
  var sg = function (x) { return x.d === "out" ? -x.a : x.a; };
  var cuoi = c.filter(function (x) { return !c.some(function (y) { return y !== x && y.b - sg(y) === x.b; }); });
  var ds = cuoi.length ? cuoi : c;
  ds.sort(function (x, y) { return (x.ms || 0) - (y.ms || 0) || String(x.h).localeCompare(String(y.h)); });
  return ds[ds.length - 1].b;
}




/** Lưu tóm tắt từng giao dịch trong ngày (để gửi tổng hợp lúc 22h). Không tạo thêm tab nào. */
function ghiNhatKy(tx, plan) {
  var props = PropertiesService.getScriptProperties(), k = khoaNgay(new Date());
  var arr = []; try { arr = JSON.parse(props.getProperty(k) || "[]"); } catch (x) {}
  arr.push({
    h: Utilities.formatDate(tx.time, TZ, "HH:mm"), d: tx.dir, a: tx.amount,
    // lưu HỌ TÊN (không lưu biệt danh) → lúc chốt sổ mới đặt biệt danh, 1 người = 1 tên trong cả tin
    nm: tx.dir === "out" ? [] : (plan.actions && plan.actions.sponsor && !plan.actions.sponsor.member ? [plan.actions.sponsor.who]
       : tx.hits.map(function (m) { return m.name; })),
    ms: tx.time.getTime(), n: (plan.lines[0] || "").slice(0, 70), ok: plan.ok, b: tx.balance,
    c: loaiThu_(tx, plan), mt: plan.actions && plan.actions.sponsor ? plan.actions.sponsor.muc : ""
  });
  props.setProperty(k, JSON.stringify(arr));
  capNhatSoDu_(props, tx);
  var cut = khoaNgay(new Date(Date.now() - 7 * 86400000));   // dọn nhật ký cũ hơn 7 ngày
  Object.keys(props.getProperties()).forEach(function (key) { if (key.indexOf("NK_") === 0 && key < cut) props.deleteProperty(key); });
}




/** MẪU 3 – Tổng hợp thu chi trong ngày. Chạy tự động 22h; ngày không có giao dịch thì không gửi. */
function baoCaoNgay() {
  var props = PropertiesService.getScriptProperties();
  var arr = []; try { arr = JSON.parse(props.getProperty(khoaNgay(new Date())) || "[]"); } catch (x) {}
  if (!arr.length) return;
  arr.sort(function (x, y) { return (x.ms || 0) - (y.ms || 0) || String(x.h).localeCompare(String(y.h)); });
  var soClb = soDuSo_();
  guiZaloToi(props.getProperty("ZALO_CHAT_ID"), mauTongHopNgay(arr, new Date(), soClb == null ? null : soClb + soDuGiai_() + soDuTNTk_()));
}




/** Loại khoản thu để chốt sổ gom nhóm: quy | phat | tt (tài trợ) | hu (hoàn ứng) | lai | cho (chờ xác nhận) | chi */
function loaiThu_(tx, plan) {
  if (tx.dir === "out") return "chi";
  var A = plan.actions || {};
  var coGiai = A.giai && (A.giai.tien || A.giai.du !== A.giai.duCu);
  if (!plan.ok && !(A.ticks || []).length && !(A.penalties || []).length && !A.sponsor && !A.hoanUng && !A.other && !A.ao && !coGiai) return "cho";
  if (A.thienNguyen) return "tn";
  if (A.sponsor) return "tt";
  if (A.hoanUng) return "hu";
  if (A.theDoi) return "phat";
  if (A.other) return "lai";
  if ((A.ticks || []).length || coGiai || A.ao) return "quy";
  if ((A.penalties || []).length) return "phat";
  return "cho";
}




/** Nhật ký cũ (chưa có trường c) → đoán loại từ dòng mô tả. */
function loaiCu_(x) {
  if (x.c) return x.c;
  var t = normalize(x.n || "");
  if (/ thien nguyen /.test(t)) return "tn";
  if (/ tai tro | ung ho /.test(t)) return "tt";
  if (!x.ok) return "cho";
  if (/ hoan tam ung /.test(t)) return "hu";
  if (/ lai /.test(t)) return "lai";
  if (/ quy /.test(t)) return "quy";
  if (/ phat /.test(t)) return "phat";
  return "cho";
}




var CAU_CHOT_NGAY = [
  "😴 Sổ sách vuông vắn rồi, chúc ae ngủ ngon mai cày tiếp!",
  "💪 Quỹ khỏe thì đội mới khỏe, cảm ơn ae đã chung tay!",
  "⚽ Thu chi rõ ràng, cuối tuần cứ thế mà ra sân quẩy thôi ae!",
  "🌙 Hết ngày trọn vẹn, chúc cả đội ngủ ngon nhé!",
  "🔥 Tiền vào như nước, ra sân đá khét lẹt nha ae!"
];
var CAU_MO_BC_THANG = [
  "Điểm qua tình hình tài chính của đội nhà tháng vừa rồi nha ae 👇",
  "Mùng 1 đầu tháng, mời cả đội ngó qua bức tranh thu chi tháng qua 📊",
  "Tổng kết nhanh túi tiền của Ocean City sau một tháng cày ải đây ae 👀",
  "Báo cáo tài chính tháng vừa rồi đã lên kệ, minh bạch từng xu 🧾",
  "Cùng xem tháng qua đội mình kiếm được bao nhiêu và tiêu vào đâu nhé 👇"
];
var CAU_KET_BC_THANG = [
  "🚀 Tháng mới rồi, chúc cả đội chân cứng đá mềm, quỹ luôn rủng rỉnh!",
  "⚽ Cảm ơn ae đã luôn đồng hành, tháng này tiếp tục cháy hết mình nhé!",
  "💪 Sổ sách đã chốt gọn gàng, chúc ae tháng mới công việc hanh thông, ra sân đều đặn!",
  "🔥 Khép lại tháng cũ trọn vẹn, sang tháng mới ae giữ vững phong độ nha!",
  "💚 Quỹ vững là nhờ tất cả anh em, hẹn gặp cả đội trên sân tuần này!"
];




function mauTongHopNgay(arr, d, sheetBal) {
  var thu = arr.filter(function (x) { return x.d !== "out"; }), chi = arr.filter(function (x) { return x.d === "out"; });
  var sum = function (a) { return a.reduce(function (s, x) { return s + x.a; }, 0); };
  var ten = function (x) { return (x.nm && x.nm.length ? x.nm.map(function (n) { return BIET_DANH[n] ? nick(n) : n; }).join(", ") : x.w) || "chưa rõ tên"; };
  var khoi = [];
  if (thu.length) {
    var kt = ["💰 Thu " + thu.length + " khoản · +" + k(sum(thu))];
    [["quy", "Quỹ"], ["phat", "Phạt"], ["tt", "Tài trợ"], ["tn", "Thiện nguyện"], ["hu", "Hoàn tạm ứng"], ["lai", "Lãi ngân hàng"], ["cho", "Chờ xác nhận"]].forEach(function (g) {
      var ds = thu.filter(function (x) { return loaiCu_(x) === g[0]; });
      if (ds.length) kt.push("• " + g[1] + ": " + (g[0] === "lai" ? k(sum(ds)) : ds.map(function (x) { return ten(x) + " " + k(x.a); }).join(", ")));
    });
    khoi.push(kt);
    var tt = thu.filter(function (x) { return loaiCu_(x) === "tt"; });
    if (tt.length) {
      var ai = []; tt.forEach(function (x) { var n = ten(x); if (ai.indexOf(n) === -1) ai.push(n); });
      var muc = []; tt.forEach(function (x) { if (x.mt && muc.indexOf(x.mt) === -1) muc.push(x.mt); });
      khoi.push("🙏 Cảm ơn " + ai.join(", ") + " đã ủng hộ " + (muc.length ? muc.join(", ") + " " : "") + k(sum(tt)) + ". Chân ái của đội 💚");
    }
  }
  if (chi.length) khoi.push(["💸 Chi " + chi.length + " khoản · −" + k(sum(chi)),
    "• " + chi.map(function (x) { return (TEN_NGAN_CHI[(x.n || "").replace(/:.*$/, "")] || (x.n || "").replace(/:.*$/, "").toLowerCase()) + " " + k(x.a); }).join(" · ")]);
  var last = soDuCuoi_(arr);
  if (last != null) khoi.push(sheetBal == null || sheetBal === last ? "🏦 Tài khoản còn " + vnd(last) + " (Quỹ CLB + Quỹ giải + Thiện nguyện), khớp từng đồng với ngân hàng ✅"
    : "🏦 Tài khoản còn " + vnd(last) + " (sổ đang lệch " + k(Math.abs(sheetBal - last)) + ", thủ quỹ đang dò 🔍)");
  var cho = arr.filter(function (x) { return x.d !== "out" ? loaiCu_(x) === "cho" : !x.ok; }).length;
  if (cho) khoi.push("📝 " + cho + " khoản thủ quỹ đang xác nhận thêm.");
  khoi.push(chon_(CAU_CHOT_NGAY, Utilities.formatDate(d, TZ, "yyyyMMdd")));
  return tin_("📒 CHỐT SỔ NGÀY " + Utilities.formatDate(d, TZ, "dd/MM"), khoi);
}




/** Số dư cuối tháng đang ghi trên [T]-THU CHI. */
function soDuSo_(month) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var m = month || parseInt(Utilities.formatDate(new Date(), TZ, "M"), 10);
  var tc = tabThang(ss, m, "THU CHI"); if (!tc) return null;
  var v = tc.getRange(1, 1, 20, 20).getValues(), pos = timO(v, "Cuối tháng");
  return pos ? (Number(v[pos.r + 1][pos.c]) || 0) : null;
}




// ====================== BÁO CÁO THÁNG ======================




/** MẪU 4 – Báo cáo quỹ tháng. Chạy tự động 10h ngày 1, cho tháng vừa kết thúc. */
function baoCaoThang() {
  var now = new Date(), m = parseInt(Utilities.formatDate(now, TZ, "M"), 10) - 1, y = parseInt(Utilities.formatDate(now, TZ, "yyyy"), 10);
  if (m === 0) { m = 12; y -= 1; }
  var chat = PropertiesService.getScriptProperties().getProperty("ZALO_CHAT_ID");
  try {
    var r = taoBaoCaoAnh(m, y, true);
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "📘 [QUỸ OCFC] Báo cáo quỹ tháng " + m + "/" + y,
      r.text + "\n\nẢnh báo cáo:\n" + r.files.map(function (f) { return f.getUrl(); }).join("\n"));
  } catch (err) {                         // dựng ảnh lỗi → vẫn gửi bản chữ, báo email
    Logger.log("Báo cáo ảnh lỗi: " + err);
    var data = docSoLieuThang_(m);
    if (data) guiZaloToi(chat, mauBaoCaoThang(m, y, data));
    try { MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "[QUỸ OCFC] Không dựng được ảnh báo cáo T" + m, "Lỗi: " + err + "\nĐã gửi bản chữ vào nhóm."); } catch (x) {}
  }
}




function docSoLieuThang_(m) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), tc = tabThang(ss, m, "THU CHI");
  if (!tc) return null;
  var v = tc.getRange(1, 1, 40, 20).getValues();
  function duoi(label) { var p = timO(v, label); return p ? (Number(v[p.r + 2][p.c]) || 0) : 0; }
  function canh(label) { var p = timO(v, label); return p ? v[p.r][p.c + 1] : ""; }
  var d = { ton: duoi("TỒN"), thu: duoi("THU"), chi: duoi("CHI"), du: duoi("SỐ DƯ"), thuRows: [], chiRows: [],
    siSo: canh("Sĩ số"), dangSH: canh("Đang sinh hoạt"), daGop: canh("Đã góp quỹ"), chuaGop: canh("Chưa góp quỹ") };
  for (var r = 0; r < v.length; r++) for (var c = 0; c < v[r].length; c++) {
    if (normalize(v[r][c]).trim() !== "khoan muc") continue;
    var list = c < 5 ? d.thuRows : d.chiRows;
    for (var rr = r + 1; rr < v.length; rr++) {
      var lab = String(v[rr][c] || "").trim();
      if (!lab || normalize(v[rr][c - 1]).trim().indexOf("tong") === 0) break;
      var tien = Number(v[rr][c + 3]) || 0;
      if (tien) list.push({ lab: lab, sl: v[rr][c + 1], tien: tien });
    }
  }
  var roster = docDanhSach(ss); d.noQuy = [];
  Object.keys(roster.info).forEach(function (name) {
    var p = roster.info[name];
    if (/^active$|^a$/i.test(p.status) && !p.paid[m - 1]) d.noQuy.push(tenNgan(name));
  });
  d.noPhat = [];
  var sd = tabThang(ss, m, "SAO ĐỎ");
  if (sd) {
    var sv = sd.getDataRange().getValues(), h = timO(sv, "HỌ VÀ TÊN"), tt = timO(sv, "THÀNH TIỀN"), dt = timO(sv, "ĐÃ THU");
    if (h && tt && dt) for (var i = h.r + 2; i < sv.length; i++) {
      var nm = String(sv[i][h.c]).trim();
      if (!nm || normalize(sv[i][h.c - 1]).trim().indexOf("tong") === 0) continue;
      var con = (Number(sv[i][tt.c]) || 0) - (Number(sv[i][dt.c]) || 0);
      if (con > 0) d.noPhat.push(tenNgan(nm) + " " + vnd(con));
    }
  }
  try { d.bidv = JSON.parse(PropertiesService.getScriptProperties().getProperty("SO_DU_BIDV") || "null"); } catch (x) { d.bidv = null; }
  d.giai = soDuGiai_(ss);   // v17: số dư quỹ giải (sổ riêng)
  d.tn = soDuTN_(ss);       // v26: số dư quỹ thiện nguyện (ví riêng)
  d.tnTk = soDuTNTk_(ss);   // v27: phần thiện nguyện nằm trong TK (trừ tiền mặt)
  return d;
}




function mauBaoCaoThang(m, y, d) {
  function nhom(rows, map) {
    var g = {};
    rows.forEach(function (x) {
      var key = map(x.lab); g[key] = (g[key] || 0) + x.tien;
    });
    return Object.keys(g).map(function (key) { return key + " " + k(g[key]); }).join(" · ");
  }
  var thuMap = function (l) { var t = normalize(l); return / phat /.test(t) ? "phạt" : / tai tro /.test(t) ? "tài trợ" : / quy /.test(t) ? "quỹ" : "khác"; };
  var chiMap = function (l) { return TEN_NGAN_CHI[l] || l.toLowerCase(); };
  var tongSH = d.noQuy.length + (Number(d.daGop) || 0);
  return tin_("📘 TỔNG KẾT QUỸ THÁNG " + m + "/" + y, [
    ["💼 Đầu tháng: " + vnd(d.ton),
     "💰 Thu: +" + k(d.thu) + (d.thuRows.length ? " (" + nhom(d.thuRows, thuMap) + ")" : ""),
     "💸 Chi: −" + k(d.chi) + (d.chiRows.length ? " (" + nhom(d.chiRows, chiMap) + ")" : ""),
     "🏦 Quỹ CLB cuối tháng: " + vnd(d.du) + (d.giai ? " · Quỹ giải: " + vnd(d.giai) : "") + (d.bidv ? (d.bidv.b === d.du + (d.giai || 0) ? ", khớp ngân hàng ✅" : " (ngân hàng " + vnd(d.bidv.b) + ", thủ quỹ đang đối chiếu 🔍)") : "")],
    d.noQuy.length ? "👥 " + (d.daGop !== "" ? d.daGop + "/" + tongSH + " ae đã đóng quỹ. " : "") + "Còn " + d.noQuy.join(", ") + " chưa đóng T" + m + " nha, chốt đơn sớm kẻo bị réo tên 😆"
      : "👥 100% ae đang đá đã đóng quỹ T" + m + ". Đội mình đỉnh thật sự 👏",
    d.noPhat.length ? "🚩 Còn nợ phạt: " + d.noPhat.join(", ") + ". Thanh toán gọn cho nhẹ người nhé 😁" : "😇 Không ai nợ phạt, ngoan quá trời!",
    chon_(CAU_KET_BC_THANG, "k" + m)]);
}




// ====================== BÁO CÁO THÁNG DẠNG ẢNH ======================
/**
 * 3 ảnh PNG theo bộ nhận diện Ocean City FC (Deep Ocean Blue · Aqua Teal · Ivory) (dựng bằng Google Slides, xuất PNG):
 *   1. Báo cáo quỹ (bảng thu – chi)   2. Dashboard   3. Phải thu
 * Lưu vào thư mục Drive BÁO CÁO (chia sẻ "ai có link đều xem") rồi gửi Zalo kèm đoạn nhận định.
 * Cần bật dịch vụ nâng cao "Google Slides API" (Dịch vụ + → Google Slides API → Thêm).
 */
var REPORT_FOLDER_ID = "1XBrddxceAxG6H8R42p9YeC-zH81gOPmM";   // APP OCEAN CITY FC / BÁO CÁO
/** File Slides mẫu đúng khổ ảnh (trong thư mục BÁO CÁO – không xoá). Slides API không cho đặt khổ trang khi tạo mới. */
var TPL = { baoCao: "1ERafZzuNvf9uu8vpCdlCLWZhnVT89qhoSxT0qHVD6J4", dashboard: "1kMefAoZTNG0y5kzxPvg7vUxfktfWE97MsT5y9Qssej0",
  phaiThu: { 300: "1PfmTn6Fm-OrQ2X9MGYmbDih9Czu2nRcfVZGnFiLMaCU", 360: "1zR_HsqYRiqtylF4Wq_NBL6b_i2HLeDid3ZjQbOe9N4A", 440: "16hCCLeHrpQ3Pa_tLZA14fDUEFQaIHK8AZt6L9IraIVM" } };
/** Nhận diện OCFC: green = Deep Ocean Blue (chủ đạo), gold = Aqua Teal (nhấn), ivory = nền. Giữ tên khoá cũ để không phải sửa hàm vẽ. */
var BRAND = { green: "#0A2E52", gold: "#1CA39E", ivory: "#F8F8F1", black: "#1A1D1E", white: "#FFFFFF",
  grey: "#6B7480", line: "#DDE3E8", soft: "#E9EEF2", band: "#FAFBFC", mid: "#2F5C86", goldDark: "#13807C" };
var FONT = "Inter";




// ---------- đọc số liệu ----------




function soTien_(v) { return Number(String(v).replace(/[^\d-]/g, "")) || 0; }




/** Đọc toàn bộ bảng [T]-THU CHI của tháng m. */
function docThuChi_(ss, m) {
  var tc = tabThang(ss, m, "THU CHI"); if (!tc) return null;
  var v = tc.getRange(1, 1, 40, 20).getValues();
  function duoi(label) { var p = timO(v, label); return p ? soTien_(v[p.r + 2][p.c]) : 0; }
  function canh(label) { var p = timO(v, label); return p ? soTien_(v[p.r][p.c + 1]) : 0; }
  var d = { m: m, ton: duoi("TỒN"), thu: duoi("THU"), chi: duoi("CHI"), du: duoi("SỐ DƯ"), thuRows: [], chiRows: [],
    siSo: canh("Sĩ số"), roi: canh("Đã rời đội"), nghi: canh("Tạm nghỉ"), dangSH: canh("Đang sinh hoạt"),
    chuaGop: canh("Chưa góp quỹ"), daGop: canh("Đã góp quỹ"), kyTruoc: canh("Hạch toán kỳ trước"), kyNay: canh("Hạch toán kỳ này") };
  for (var r = 0; r < v.length; r++) for (var c = 0; c < v[r].length; c++) {
    if (normalize(v[r][c]).trim() !== "khoan muc") continue;
    var list = c < 5 ? d.thuRows : d.chiRows;
    for (var rr = r + 1; rr < v.length; rr++) {
      var lab = String(v[rr][c] || "").trim();
      if (!lab || normalize(v[rr][c - 1]).trim().indexOf("tong") === 0) break;
      list.push({ lab: lab, sl: v[rr][c + 1] === "" ? "" : soTien_(v[rr][c + 1]), gia: v[rr][c + 2] === "" ? "" : soTien_(v[rr][c + 2]),
        tien: soTien_(v[rr][c + 3]), dg: String(v[rr][c + 4] || "").trim() });
    }
  }
  return d;
}




function hang_(rows, kw) {
  var w = normalize(kw).trim();
  return rows.filter(function (x) { return normalize(x.lab).indexOf(" " + w + " ") !== -1 || normalize(x.lab).trim() === w; })[0] || { sl: 0, gia: 0, tien: 0, dg: "" };
}




/** Dòng PHẢI THU là khoản tạm ứng: nội dung có "tạm ứng" / "t.ư". */
function laTamUng_(nd) { return / (tam ung|t u) /.test(normalize(nd)) && !/ membership /.test(normalize(nd)); }




/** Danh sách phải thu cuối tháng m: nợ quỹ (tab 2026 + [T]-PHẢI THU) và nợ phạt (SAO ĐỎ). */
function docPhaiThu_(ss, m) {
  var roster = docDanhSach(ss), list = {}, order = [];
  function get(n) { if (!list[n]) { list[n] = { name: n, thang: [], phat: 0, rate: donGia(roster.info[n] ? roster.info[n].pos : "") }; order.push(n); } return list[n]; }
  Object.keys(roster.info).forEach(function (n) {
    var p = roster.info[n];
    if (!/^active$|^a$/i.test(p.status)) return;
    var first = 0; for (var k = 1; k <= 12; k++) if (p.paid[k - 1]) { first = k; break; }
    if (first > m) return;                       // vào đội sau tháng m (tân binh) → không nợ tháng m
    var dq = dauQuy_(m), tu = first || (dq <= m ? dq : m);
    for (var k2 = tu; k2 <= m; k2++) if (laDauQuy_(k2) && !p.paid[k2 - 1]) get(n).thang.push(k2);   // OCFC: nợ theo quý
  });
  var pt = tabThang(ss, m, "PHẢI THU");                       // tháng nợ cũ thủ quỹ đã ghi
  if (pt) {
    var v = pt.getDataRange().getValues(), h = timO(v, "HỌ VÀ TÊN"), hT = timO(v, "PHẢI THU"), hN = timO(v, "NỘI DUNG");
    if (h) {
      var cols = []; (v[h.r + 1] || []).forEach(function (x, c) { var mm = String(x).match(/^T(\d{1,2})$/); if (mm) cols.push({ c: c, k: +mm[1] }); });
      for (var r = h.r + 2; r < v.length; r++) {
        var n = String(v[r][h.c]).trim(); if (!n || /^tong/.test(normalize(v[r][h.c - 1] || n).trim())) continue;
        var nd = hN ? String(v[r][hN.c] || "").trim() : "", tien = hT ? soTien_(v[r][hT.c]) : 0;
        // Tạm ứng (của bất kỳ ai) và nợ của người không còn trong danh sách: lấy đúng số tiền thủ quỹ ghi
        if (laTamUng_(nd) || !roster.info[n]) {
          if (tien > 0 && !/da hoan/.test(normalize(nd))) {
            var key = n + (laTamUng_(nd) ? "#tu" : "#cu");
            list[key] = { name: n, thang: [], phat: 0, rate: 0, co: tien, nd: laTamUng_(nd) ? "Tạm ứng (t.ư)" : (nd || "Membership"), tamUng: laTamUng_(nd),
              hien: cols.filter(function (o) { return /x/i.test(String(v[r][o.c])); }).map(function (o) { return o.k; }) };   // tháng đánh "x" – chỉ để hiện trên ảnh
            order.push(key);
          }
          continue;
        }
        cols.forEach(function (o) { if (/x/i.test(String(v[r][o.c])) && !roster.info[n].paid[o.k - 1] && o.k <= m) { var e = get(n); if (e.thang.indexOf(o.k) === -1) e.thang.push(o.k); } });
      }
    }
  }
  var sd = tabThang(ss, m, "SAO ĐỎ");
  if (sd) {
    var sv = sd.getDataRange().getValues(), hh = timO(sv, "HỌ VÀ TÊN"), tt = timO(sv, "THÀNH TIỀN"), dt = timO(sv, "ĐÃ THU");
    if (hh && tt && dt) for (var i = hh.r + 2; i < sv.length; i++) {
      var nm = String(sv[i][hh.c]).trim(); if (!nm || normalize(sv[i][hh.c - 1]).trim().indexOf("tong") === 0) continue;
      var con = soTien_(sv[i][tt.c]) - soTien_(sv[i][dt.c]);
      if (con > 0) get(nm).phat = con;
    }
  }
  return order.map(function (n) { var e = list[n]; e.thang.sort(function (a, b) { return a - b; }); e.tong = e.co != null ? e.co : e.thang.length * e.rate + e.phat; return e; })
    .filter(function (e) { return e.tong > 0; })
    .sort(function (a, b) { return (a.thang[0] || 99) - (b.thang[0] || 99) || b.tong - a.tong; });
}




// ---------- nhận định tự động ----------




function nhanDinhThang_(d, t, pt) {
  var out = [], net = d.thu - d.chi;
  var tran = hang_(d.chiRows, "Tiền thuê sân").sl || 0, tranTr = t ? (hang_(t.chiRows, "Tiền thuê sân").sl || 0) : null;
  var lyDo = [];
  if (tran >= 5) lyDo.push("tháng có tới " + tran + " trận");
  if (t && d.dangSH < t.dangSH) lyDo.push("ae đang sinh hoạt giảm còn " + d.dangSH + " (tháng trước " + t.dangSH + ")");
  if (net < 0) out.push("📉 Quỹ hụt " + k(-net) + " (thu " + k(d.thu) + " – chi " + k(d.chi) + ")" + (lyDo.length ? " vì " + lyDo.join(" và ") : "") + ".");
  else out.push("📈 Quỹ dư thêm " + k(net) + " (thu " + k(d.thu) + " – chi " + k(d.chi) + ")" + (tran ? ", đá " + tran + " trận" : "") + ".");
  if (tranTr !== null && tran && tran !== tranTr) out.push("⚽ Đá " + tran + " trận (tháng trước " + tranTr + "), tiền sân + trọng tài " + k(hang_(d.chiRows, "Tiền thuê sân").tien + hang_(d.chiRows, "Thuê trọng tài").tien) + ".");
  // giá tăng / giảm
  if (t) ["Tiền thuê sân", "Thuê trọng tài", "Chi phí media"].forEach(function (lab) {
    var a = hang_(d.chiRows, lab).gia, b = hang_(t.chiRows, lab).gia;
    if (a && b && a !== b) out.push("💲 Giá " + (TEN_NGAN_CHI[lab] || lab) + " " + (a > b ? "tăng" : "giảm") + " còn " + k(a) + "/trận (" + (a > b ? "+" : "−") + k(Math.abs(a - b)) + ").");
  });
  // ghi chú đáng chú ý ở chi phí trận
  ["Tiền thuê sân", "Thuê trọng tài", "Chi phí media", "Nước uống"].forEach(function (lab) {
    var x = hang_(d.chiRows, lab);
    if (x.dg && (!/^(trận|tran|giá cố định|click|xem)/i.test(x.dg.trim()) || /tăng|giảm/i.test(x.dg))) out.push("📝 " + (TEN_NGAN_CHI[lab] || lab).replace(/^./, function (c) { return c.toUpperCase(); }) + " " + k(x.tien) + ": " + x.dg + ".");
  });
  // thành viên
  if (t && d.siSo > t.siSo) out.push("🎉 Chào mừng " + (d.siSo - t.siSo) + " tân binh, sĩ số lên " + d.siSo + "!");
  if (t && d.roi > t.roi) out.push("👋 " + (d.roi - t.roi) + " ae rời đội tháng này.");
  // tài trợ & khoản không thường xuyên
  var tt = hang_(d.thuRows, "Nhận tài trợ");
  if (tt.tien) {
    var ds = docDanhSach(SpreadsheetApp.getActiveSpreadsheet()).info;
    var ds_tt = String(tt.dg || "").split(/,\s*/).map(function (e) {
      var mt = e.match(/^(.*?)\s*(?:tài trợ|ủng hộ)\s*(.*)$/i);
      if (!mt) return e.trim();
      var ai = mt[1].replace(/^(anh|a\.)\s*/i, "").trim();
      return (ds[ai] ? nick(ai, true) : ai) + " (" + mt[2].trim() + ")";
    }).filter(String);
    out.push("🙏 Nhận tài trợ " + k(tt.tien) + (ds_tt.length ? ": cảm ơn " + ds_tt.join(", ") : "") + ". Chân ái của đội 💚");
  }
  var khac = hang_(d.thuRows, "Khoản thu khác");
  if (khac.tien) out.push("💵 Thu khác " + k(khac.tien) + (khac.dg && !/click|xem/i.test(khac.dg) ? ": " + khac.dg : " (phí gia nhập, lãi ngân hàng…)") + ".");
  ["Mua sắm dụng cụ", "Thăm hỏi thành viên", "Liên hoan, sự kiện", "Quà tặng, vinh danh", "Chi phí du đấu/giao hữu", "Chi phí khác"].forEach(function (lab) {
    var x = hang_(d.chiRows, lab);
    if (x.tien) out.push("🧾 " + lab + " " + k(x.tien) + (x.dg ? ": " + x.dg : "") + ".");
  });
  // phạt
  var nq = hang_(d.thuRows, "Thu phạt nội quy"), td = hang_(d.thuRows, "Thu phạt thẻ/lỗi thi đấu");
  var phat = nq.tien + td.tien, phatTr = t ? hang_(t.thuRows, "Thu phạt nội quy").tien + hang_(t.thuRows, "Thu phạt thẻ/lỗi thi đấu").tien : null;
  if (phat) out.push("😅 Tiền phạt " + k(phat) + " (" + (nq.sl || 0) + " lỗi NQ, " + (td.sl || 0) + " lỗi TĐ)" +
    (phatTr !== null && phatTr ? (phat > phatTr ? ", tăng so với tháng trước (" + k(phatTr) + ")" : phat < phatTr ? ", giảm so với tháng trước (" + k(phatTr) + ") 👏" : "") : "") + ".");
  // góp quỹ & nợ
  var no = pt.filter(function (e) { return e.thang.length; }).map(function (e) { return nick(e.name); });
  var tuCon = pt.filter(function (e) { return e.tamUng; });
  if (tuCon.length) out.push("🧾 Tạm ứng chưa hoàn: " + tuCon.map(function (e) { return nick(e.name, true) + " " + k(e.co); }).join(", ") + ".");
  out.push("👥 " + d.daGop + "/" + d.dangSH + " ae đã đóng quỹ" + (no.length ? ", còn " + no.join(", ") + " nha 😆" : ". Đủ 100%, đỉnh! 👏"));
  return tin_("📘 BÁO CÁO QUỸ T" + d.m, [chon_(CAU_MO_BC_THANG, "m" + d.m), out.map(function (x) { return "• " + x; }), chon_(CAU_KET_BC_THANG, "k" + d.m)]);
}




// ---------- vẽ bằng Slides API ----------




function V_(pageId) { this.p = pageId; this.req = []; this.n = 0; }
V_.prototype.id = function () { return "x" + (this.n++) + Utilities.getUuid().slice(0, 8).replace(/-/g, ""); };
function rgb_(hex) { var h = hex.replace("#", ""); return { red: parseInt(h.substr(0, 2), 16) / 255, green: parseInt(h.substr(2, 2), 16) / 255, blue: parseInt(h.substr(4, 2), 16) / 255 }; }
function ep_(page, x, y, w, h) {
  return { pageObjectId: page, size: { width: { magnitude: Math.max(w, 1), unit: "PT" }, height: { magnitude: Math.max(h, 1), unit: "PT" } },
    transform: { scaleX: 1, scaleY: 1, translateX: x, translateY: y, unit: "PT" } };
}
V_.prototype.rect = function (x, y, w, h, fill, line) {
  var id = this.id();
  this.req.push({ createShape: { objectId: id, shapeType: "RECTANGLE", elementProperties: ep_(this.p, x, y, w, h) } });
  var sp = { shapeBackgroundFill: { solidFill: { color: { rgbColor: rgb_(fill) } } } }, f = "shapeBackgroundFill.solidFill.color";
  if (line) { sp.outline = { outlineFill: { solidFill: { color: { rgbColor: rgb_(line) } } }, weight: { magnitude: 1.5, unit: "PT" } }; f += ",outline.outlineFill.solidFill.color,outline.weight"; }
  else { sp.outline = { propertyState: "NOT_RENDERED" }; f += ",outline.propertyState"; }
  this.req.push({ updateShapeProperties: { objectId: id, shapeProperties: sp, fields: f } });
  return this;
};
/** o: {size, bold, color, align: START|CENTER|END, valign: TOP|MIDDLE|BOTTOM} – bù lề trong 7pt của hộp chữ. */
V_.prototype.text = function (str, x, y, w, h, o) {
  o = o || {}; str = String(str); if (!str) return this;
  var id = this.id(), pad = 7;
  this.req.push({ createShape: { objectId: id, shapeType: "TEXT_BOX", elementProperties: ep_(this.p, x - pad, y - 3, w + 2 * pad, h + 6) } });
  this.req.push({ insertText: { objectId: id, text: str } });
  this.req.push({ updateTextStyle: { objectId: id, textRange: { type: "ALL" }, fields: "fontFamily,fontSize,bold,foregroundColor",
    style: { fontFamily: o.font || FONT, fontSize: { magnitude: o.size || 8, unit: "PT" }, bold: !!o.bold, foregroundColor: { opaqueColor: { rgbColor: rgb_(o.color || BRAND.black) } } } } });
  this.req.push({ updateParagraphStyle: { objectId: id, textRange: { type: "ALL" }, fields: "alignment,lineSpacing", style: { alignment: o.align || "START", lineSpacing: o.ls || 100 } } });
  this.req.push({ updateShapeProperties: { objectId: id, shapeProperties: { contentAlignment: o.valign || "MIDDLE" }, fields: "contentAlignment" } });
  return this;
};
V_.prototype.image = function (url, x, y, w, h) {
  this.req.push({ createImage: { objectId: this.id(), url: url, elementProperties: ep_(this.p, x, y, w, h) } });
  return this;
};




function taoTrang_(title, W, H, tplId) {
  var id = DriveApp.getFileById(tplId).makeCopy(title + " (tạm)").getId();
  var pres = Slides.Presentations.get(id), pageId = pres.slides[0].objectId, v = new V_(pageId);
  (pres.slides[0].pageElements || []).forEach(function (el) { v.req.push({ deleteObject: { objectId: el.objectId } }); });
  v.req.push({ updatePageProperties: { objectId: pageId, pageProperties: { pageBackgroundFill: { solidFill: { color: { rgbColor: rgb_(BRAND.ivory) } } } }, fields: "pageBackgroundFill.solidFill.color" } });
  return { id: id, page: pageId, v: v };
}




function header_(v, W, title) {
  v.rect(0, 0, W, 63, BRAND.green).rect(0, 63, W, 3, BRAND.gold);
  v.text("OCEAN CITY FC  ·  BÁO CÁO TÀI CHÍNH", 20, 12, 400, 12, { size: 7, bold: true, color: BRAND.gold });
  v.text(title, 20, 27, 600, 26, { size: 19, bold: true, color: BRAND.white });
}




function kpi4_(v, x0, y, cards, W) {
  var gap = 4, w = (W - 2 * x0 - 3 * gap) / 4;
  cards.forEach(function (c, i) {
    var x = x0 + i * (w + gap), dark = !!c.dark;
    v.rect(x, y, w, 67, dark ? BRAND.green : BRAND.white).rect(x, y, w, 3, c.top);
    v.text(c.label, x + 11, y + 11, w - 20, 10, { size: 6.5, color: dark ? BRAND.gold : BRAND.grey, bold: dark });
    v.text(c.value, x + 11, y + 24, w - 16, 26, { size: c.vsize || 21, bold: true, color: dark ? BRAND.white : (c.vcolor || BRAND.black) });
    v.text(c.sub || "VNĐ", x + 11, y + 52, w - 16, 9, { size: 6, color: dark ? BRAND.gold : BRAND.grey, bold: dark });
  });
}




function so_(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function kpiTop_(d) {
  var bd = d.du - d.ton, pct = d.ton ? Math.round(bd / d.ton * 1000) / 10 : 0;
  return [
    { label: "TỒN ĐẦU THÁNG", value: so_(d.ton), top: BRAND.black },
    { label: "▲ TỔNG THU", value: "+" + so_(d.thu), top: BRAND.green, vcolor: BRAND.green },
    { label: "▼ TỔNG CHI", value: "–" + so_(d.chi), top: BRAND.gold, vcolor: BRAND.goldDark },
    { label: "SỐ DƯ CUỐI THÁNG", value: so_(d.du), top: BRAND.gold, dark: true,
      sub: "VNĐ · " + (bd >= 0 ? "tăng " : "giảm ") + so_(Math.abs(bd)) + " (" + (bd >= 0 ? "+" : "–") + String(Math.abs(pct)).replace(".", ",") + "%)" }
  ];
}




/** Ảnh 1 – Báo cáo quỹ. */
function veBaoCao_(d, y4) {
  var W = 880, H = 456, t = taoTrang_("Báo cáo quỹ T" + d.m + "." + y4, W, H, TPL.baoCao), v = t.v;
  header_(v, W, "BÁO CÁO QUỸ T" + d.m + "." + y4);
  kpi4_(v, 17, 77, kpiTop_(d), W);
  var st = [[d.siSo, "Sĩ số", BRAND.green], [d.dangSH, "Đang sinh hoạt", BRAND.green], [d.nghi, "Tạm nghỉ", BRAND.goldDark], [d.roi, "Đã rời đội", BRAND.goldDark],
    [d.daGop, "Đã góp quỹ", BRAND.green], [d.chuaGop, "Chưa góp quỹ", BRAND.goldDark], [d.kyTruoc + " / " + d.kyNay, "Hạch toán kỳ trước / này", BRAND.mid]];
  var sw = (W - 34 - 6 * 4) / 7;
  st.forEach(function (s, i) {
    var x = 17 + i * (sw + 4);
    v.rect(x, 152, sw, 38, BRAND.white);
    v.text(s[0], x, 155, sw, 18, { size: 15, bold: true, color: s[2], align: "CENTER" });
    v.text(s[1], x, 174, sw, 10, { size: 6.5, color: BRAND.grey, align: "CENTER" });
  });
  bangTC_(v, 17, 199, 421, "▲  KHOẢN THU", BRAND.green, d.thuRows, d.thu, BRAND.white);
  bangTC_(v, 442, 199, 421, "▼  KHOẢN CHI", BRAND.gold, d.chiRows, d.chi, BRAND.black);
  v.text("Đơn vị: VNĐ · Nguồn: Quỹ Ocean City FC " + y4 + " (Google Sheets)", 0, 436, W, 10, { size: 5.5, color: BRAND.grey, align: "CENTER" });
  return xuat_(t, v);
}




function bangTC_(v, x, y, w, title, color, rows, tong, titleColor) {
  v.rect(x, y, w, 21, color).text(title, x + 10, y + 3, 200, 15, { size: 9, bold: true, color: titleColor });
  v.rect(x, y + 21, w, 15, BRAND.soft);
  var C = [[8, 14, "#", "CENTER"], [30, 110, "KHOẢN MỤC", "START"], [134, 26, "SL", "CENTER"], [162, 52, "ĐƠN GIÁ", "END"], [216, 60, "THÀNH TIỀN", "END"], [282, w - 286, "DIỄN GIẢI", "START"]];
  C.forEach(function (c) { v.text(c[2], x + c[0], y + 23, c[1], 11, { size: 5.5, bold: true, color: BRAND.grey, align: c[3] }); });
  rows.slice(0, 10).forEach(function (r, i) {
    var ry = y + 36 + i * 17;
    v.rect(x, ry, w, 17, i % 2 ? BRAND.band : BRAND.white).rect(x, ry + 16.5, w, 0.5, BRAND.line);
    var cells = [String(i + 1), r.lab, r.sl === "" ? "" : String(r.sl), r.gia ? so_(r.gia) : "", r.tien ? so_(r.tien) : "—", r.dg];
    cells.forEach(function (s, j) {
      var c = C[j];
      v.text(s, x + c[0], ry + 2, c[1], 13, { size: j === 5 ? 6 : 6.5, bold: j === 1 || j === 4, color: j === 0 || j === 5 || (j === 4 && !r.tien) ? BRAND.grey : BRAND.black, align: c[3] });
    });
  });
  var ty = y + 36 + 10 * 17;
  v.rect(x, ty, w, 22, color);
  v.text("TỔNG CỘNG", x + 12, ty + 3, 150, 16, { size: 11, bold: true, color: titleColor });
  v.text(so_(tong), x + C[4][0] - 60, ty + 3, C[4][1] + 60, 16, { size: 11, bold: true, color: titleColor, align: "END" });
}




/** Ảnh 2 – Dashboard. */
function veDashboard_(d, y4) {
  var W = 880, H = 650, t = taoTrang_("Dashboard quỹ T" + d.m + "." + y4, W, H, TPL.dashboard), v = t.v;
  header_(v, W, "BÁO CÁO QUỸ T" + d.m + "." + y4);
  kpi4_(v, 17, 77, kpiTop_(d), W);
  function panel(x, y, w, h, title) { v.rect(x, y, w, h, BRAND.white).rect(x + 12, y + 12, 2.5, 10, BRAND.gold).text(title, x + 19, y + 11, w - 30, 12, { size: 7, bold: true, color: BRAND.green }); }
  // --- thác nước
  panel(17, 154, 388, 250, "BIẾN ĐỘNG QUỸ TRONG THÁNG");
  var base = 154 + 168, maxV = Math.max(d.ton + d.thu, d.ton, d.du, 1), s = 120 / maxV;
  var bars = [["Tồn đầu\ntháng", 0, d.ton, BRAND.black, so_tr_(d.ton)], ["Tổng thu", d.ton, d.ton + d.thu, BRAND.green, "+" + so_tr_(d.thu)],
    ["Tổng chi", d.ton + d.thu - d.chi, d.ton + d.thu, BRAND.goldDark, "–" + so_tr_(d.chi)], ["Số dư\ncuối tháng", 0, d.du, BRAND.green, so_tr_(d.du)]];
  bars.forEach(function (b, i) {
    var bx = 17 + 43 + i * 85, top = base - b[2] * s, h = Math.max((b[2] - b[1]) * s, 1);
    v.rect(bx, top, 48, h, b[3], i === 3 ? BRAND.gold : null);
    v.text(b[4], bx - 20, top - 17, 88, 14, { size: 10, bold: true, color: i === 2 ? BRAND.goldDark : (i === 0 ? BRAND.black : BRAND.green), align: "CENTER" });
    v.text(b[0], bx - 20, base + 6, 88, 18, { size: 6.5, color: BRAND.grey, align: "CENTER", valign: "TOP" });
  });
  v.rect(17 + 28, base, 330, 0.6, BRAND.line);
  // --- cơ cấu nguồn thu (thanh xếp chồng + chú thích)
  panel(412, 154, 227, 250, "CƠ CẤU NGUỒN THU");
  var nguon = coCauThu_(d), pal = [BRAND.green, BRAND.mid, "#7FA1BF", "#C3D3E2", BRAND.gold, "#7FD0CC", BRAND.goldDark], bx0 = 424, bw = 203, cx = bx0;
  v.text(so_tr_(d.thu), 412, 182, 227, 22, { size: 17, bold: true, color: BRAND.green, align: "CENTER" });
  v.text("TỔNG THU", 412, 203, 227, 9, { size: 5.5, color: BRAND.grey, align: "CENTER" });
  nguon.forEach(function (n, i) { var w = d.thu ? bw * n.tien / d.thu : 0; if (w > 0.5) v.rect(cx, 220, w, 16, pal[i % pal.length]); cx += w; });
  nguon.forEach(function (n, i) {
    var ly = 248 + i * 19;
    v.rect(424, ly + 3, 6, 6, pal[i % pal.length]);
    v.text(n.lab, 434, ly, 100, 12, { size: 6.5, color: BRAND.black });
    v.text(so_(n.tien), 520, ly, 60, 12, { size: 6.5, bold: true, color: BRAND.black, align: "END" });
    v.text(String(Math.round(n.tien / Math.max(d.thu, 1) * 1000) / 10).replace(".", ",") + "%", 585, ly, 42, 12, { size: 5.5, color: BRAND.grey, align: "END" });
  });
  // --- thành viên
  panel(646, 154, 217, 250, "THÀNH VIÊN");
  [[d.siSo, "Sĩ số", BRAND.green], [d.dangSH, "Sinh hoạt", BRAND.mid], [d.nghi, "Tạm nghỉ", BRAND.goldDark], [d.roi, "Đã rời đội", BRAND.goldDark]].forEach(function (s2, i) {
    var x = 655 + i * 50;
    v.text(s2[0], x, 180, 48, 22, { size: 17, bold: true, color: s2[2], align: "CENTER" });
    v.text(s2[1], x, 203, 48, 9, { size: 5.5, color: BRAND.grey, align: "CENTER" });
  });
  var tot = Math.max(d.siSo, 1), act = d.dangSH / tot;
  v.rect(658, 218, 193 * act, 7, BRAND.mid).rect(658 + 193 * act, 218, 193 * (1 - act), 7, BRAND.gold);
  var tl = d.dangSH ? d.daGop / d.dangSH : 0;
  v.text("TỶ LỆ GÓP QUỸ (" + d.daGop + " / " + d.dangSH + ")", 658, 244, 130, 10, { size: 6, color: BRAND.grey });
  v.text(String(Math.round(tl * 1000) / 10).replace(".", ",") + "%", 760, 238, 91, 20, { size: 15, bold: true, color: BRAND.green, align: "END" });
  v.rect(658, 262, 193 * tl, 8, BRAND.green).rect(658 + 193 * tl, 262, 193 * (1 - tl), 8, BRAND.gold);
  v.text("■ Đã góp: " + d.daGop, 658, 275, 90, 9, { size: 5.5, color: BRAND.grey });
  v.text("■ Chưa góp: " + d.chuaGop, 760, 275, 91, 9, { size: 5.5, color: BRAND.goldDark, align: "END" });
  v.text("Hạch toán kỳ trước: " + d.kyTruoc, 658, 291, 90, 9, { size: 5.5, color: BRAND.grey });
  v.text("Hạch toán kỳ này: " + d.kyNay, 760, 291, 91, 9, { size: 5.5, color: BRAND.grey, align: "END" });
  // --- cơ cấu chi phí
  panel(17, 413, 507, 209, "CƠ CẤU CHI PHÍ");
  var chi = d.chiRows.filter(function (x) { return x.tien; }).sort(function (a, b) { return b.tien - a.tien; }).slice(0, 8), mx = chi.length ? chi[0].tien : 1;
  chi.forEach(function (c, i) {
    var ry = 440 + i * 20, codinh = /sân|trọng tài/i.test(c.lab);
    v.text(c.lab, 29, ry, 90, 12, { size: 6.5, color: BRAND.black });
    v.rect(120, ry + 3, 296, 7, BRAND.soft).rect(120, ry + 3, 296 * c.tien / mx, 7, codinh ? BRAND.green : BRAND.gold);
    v.text(so_(c.tien), 420, ry, 63, 12, { size: 8, bold: true, color: BRAND.black, align: "END" });
    v.text(String(Math.round(c.tien / Math.max(d.chi, 1) * 1000) / 10).replace(".", ",") + "%", 486, ry, 30, 12, { size: 5.5, color: BRAND.grey, align: "END" });
  });
  // --- 4 chỉ số
  var san = hang_(d.chiRows, "Tiền thuê sân").tien + hang_(d.chiRows, "Thuê trọng tài").tien;
  var quy = d.thuRows.filter(function (x) { return / quy /.test(normalize(x.lab)) && !/ phat /.test(normalize(x.lab)); }).reduce(function (a, x) { return a + x.tien; }, 0);
  var nq = hang_(d.thuRows, "Thu phạt nội quy").tien, td = hang_(d.thuRows, "Thu phạt thẻ/lỗi thi đấu").tien;
  var pct = function (a, b) { return String(b ? Math.round(a / b * 1000) / 10 : 0).replace(".", ",") + "%"; };
  [[pct(san, d.chi), "Chi phí cố định (thuê sân + trọng tài): " + so_(san)],
   [pct(quy, d.thu), "Nguồn thu từ quỹ thành viên: " + so_(quy)],
   [pct(d.chi, d.thu), "Tỷ lệ chi / thu: " + (d.chi > d.thu ? "chi vượt thu " + so_(d.chi - d.thu) : "thu vượt chi " + so_(d.thu - d.chi))],
   [so_(nq + td), "Thu phạt: nội quy " + so_(nq) + " + lỗi thi đấu " + so_(td)]].forEach(function (k4, i) {
    var ky = 413 + i * 53;
    v.rect(533, ky, 330, 49, BRAND.white).rect(533, ky, 3, 49, BRAND.gold);
    v.text(k4[0], 546, ky + 6, 300, 24, { size: 19, bold: true, color: BRAND.green });
    v.text(k4[1], 546, ky + 31, 310, 11, { size: 6.5, color: BRAND.grey });
  });
  v.text("Đơn vị: VNĐ · Nguồn: Quỹ Ocean City FC " + y4 + " (Google Sheets)", 0, 632, W, 10, { size: 5.5, color: BRAND.grey, align: "CENTER" });
  return xuat_(t, v);
}




function so_tr_(n) { return String(Math.round(n / 10000) / 100).replace(".", ",") + " tr"; }




function coCauThu_(d) {
  var g = [], idx = {};
  d.thuRows.forEach(function (x) {
    if (!x.tien) return;
    var t = normalize(x.lab), lab = / phat /.test(t) ? "Thu phạt (NQ + thi đấu)" : x.lab.replace(/^Thu /, "").replace(/^quỹ/, "Quỹ").replace("Khoản thu khác", "Thu khác");
    if (idx[lab] === undefined) { idx[lab] = g.length; g.push({ lab: lab, tien: 0 }); }
    g[idx[lab]].tien += x.tien;
  });
  return g;
}




/** Ảnh 3 – Phải thu. */
function vePhaiThu_(m, y4, pt) {
  var rows = pt.slice(0, 10), conLai = pt.length - rows.length, nDong = Math.max(rows.length, 1) + (conLai ? 1 : 0);
  var W = 700, H = nDong <= 3 ? 300 : nDong <= 6 ? 360 : 440;   // chọn khổ mẫu vừa số dòng
  var RH = Math.min(19.5, (H - 154 - 20 - 15 - 24 - 24) / Math.max(rows.length + (conLai ? 1 : 0), 1));
  var t = taoTrang_("Phải thu quỹ T" + m + "." + y4, W, H, TPL.phaiThu[H]), v = t.v;
  header_(v, W, "PHẢI THU QUỸ T" + m + "." + y4);
  var tong = pt.reduce(function (a, e) { return a + e.tong; }, 0);
  var cu = pt.filter(function (e) { return e.co != null || e.thang.some(function (k2) { return k2 < m; }); }).length;
  var nay = pt.filter(function (e) { return e.thang.length && e.thang.every(function (k2) { return k2 === m; }); }).length;
  kpi4_(v, 17, 77, [{ label: "TỔNG PHẢI THU", value: so_(tong), top: BRAND.gold, dark: true },
    { label: "SỐ KHOẢN CÒN NỢ", value: String(pt.length), sub: "khoản", top: BRAND.mid, vcolor: BRAND.mid },
    { label: "NỢ TỪ KỲ TRƯỚC", value: String(cu), sub: "khoản", top: BRAND.gold, vcolor: BRAND.goldDark },
    { label: "NỢ KỲ NÀY (T" + m + ")", value: String(nay), sub: "khoản", top: BRAND.green, vcolor: BRAND.green }], W);
  var x = 17, y = 154, w = W - 34, mths = [m - 2, m - 1, m].filter(function (k2) { return k2 >= 1; });
  v.rect(x, y, w, 20, BRAND.green).text("DANH SÁCH PHẢI THU", x + 10, y + 3, 300, 14, { size: 9, bold: true, color: BRAND.white });
  v.rect(x, y + 20, w, 15, BRAND.soft);
  var C = [[10, 18, "#", "CENTER"], [40, 140, "HỌ VÀ TÊN", "START"]];
  mths.forEach(function (k2, i) { C.push([190 + i * 60, 50, "QUỸ T" + k2, "CENTER"]); });
  C.push([370, 70, "PHẠT VI PHẠM", "CENTER"], [450, 110, "NỘI DUNG", "START"], [570, w - 580, "PHẢI THU", "END"]);
  C.forEach(function (c) { v.text(c[2], x + c[0], y + 22, c[1], 11, { size: 5.5, bold: true, color: BRAND.grey, align: c[3] }); });
  if (!rows.length) v.text("Không ai nợ quỹ hay nợ phạt – cả đội ngoan quá! 🎉", x, y + 37, w, 18, { size: 8, color: BRAND.green, align: "CENTER" });
  rows.forEach(function (e, i) {
    var ry = y + 35 + i * RH;
    v.rect(x, ry, w, RH, i % 2 ? BRAND.band : BRAND.white).rect(x, ry + RH - 0.5, w, 0.5, BRAND.line);
    v.text(String(i + 1), x + C[0][0], ry + (RH - 13) / 2, C[0][1], 13, { size: 6.5, color: BRAND.grey, align: "CENTER" });
    v.text(nick(e.name, true), x + C[1][0], ry + (RH - 13) / 2, C[1][1], 13, { size: 7, bold: true });
    mths.forEach(function (k2, j) {
      var c = C[2 + j];
      if (e.thang.indexOf(k2) !== -1 || (e.hien || []).indexOf(k2) !== -1) {
        v.rect(x + c[0] + c[1] / 2 - 12, ry + (RH - 12) / 2, 24, 12, k2 === m ? BRAND.green : BRAND.gold);
        v.text("T" + k2, x + c[0], ry + (RH - 13) / 2 + 0.5, c[1], 13, { size: 6.5, bold: true, color: k2 === m ? BRAND.white : BRAND.black, align: "CENTER" });
      } else v.text("—", x + c[0], ry + (RH - 13) / 2, c[1], 13, { size: 6.5, color: BRAND.grey, align: "CENTER" });
    });
    var cp = C[2 + mths.length], cn = C[3 + mths.length], ct = C[4 + mths.length];
    v.text(e.phat ? so_(e.phat) : "—", x + cp[0], ry + (RH - 13) / 2, cp[1], 13, { size: 6.5, color: e.phat ? BRAND.black : BRAND.grey, align: "CENTER" });
    v.text(e.nd || (e.thang.length ? (e.phat ? "Membership + phạt" : "Membership") : "Phạt vi phạm"), x + cn[0], ry + (RH - 13) / 2, cn[1], 13, { size: 6.5, color: BRAND.grey });
    v.text(so_(e.tong), x + ct[0], ry + (RH - 13) / 2, ct[1], 13, { size: 7, bold: true, align: "END" });
  });
  if (conLai) v.text("… và " + conLai + " ae khác", x + 40, y + 35 + rows.length * RH, 300, RH, { size: 6.5, color: BRAND.grey });
  var ty = y + 35 + (Math.max(rows.length, 1) + (conLai ? 1 : 0)) * RH;
  v.rect(x, ty, w, 24, BRAND.green).text("TỔNG CỘNG", x + 12, ty + 4, 150, 16, { size: 11, bold: true, color: BRAND.white })
    .text(so_(tong), x + w - 200, ty + 4, 188, 16, { size: 11, bold: true, color: BRAND.white, align: "END" });
  v.text("Đơn vị: VNĐ · Nguồn: Quỹ Ocean City FC " + y4 + " (Google Sheets)", 0, Math.min(ty + 32, H - 14), W, 10, { size: 5.5, color: BRAND.grey, align: "CENTER" });
  return xuat_(t, v);
}




/** Gửi lệnh vẽ, xuất PNG (ảnh lớn 1600px), trả về blob; xoá file Slides tạm. */
function xuat_(t, v) {
  for (var i = 0; i < v.req.length; i += 400) Slides.Presentations.batchUpdate({ requests: v.req.slice(i, i + 400) }, t.id);
  var th = Slides.Presentations.Pages.getThumbnail(t.id, t.page, { "thumbnailProperties.thumbnailSize": "LARGE", "thumbnailProperties.mimeType": "PNG" });
  var blob = UrlFetchApp.fetch(th.contentUrl).getBlob();
  try { DriveApp.getFileById(t.id).setTrashed(true); } catch (x) {}
  return blob;
}




// ---------- chạy & gửi ----------




/**
 * Tạo 3 ảnh báo cáo tháng m/y4, lưu vào thư mục BÁO CÁO (chia sẻ có link).
 * gui = true → gửi 3 ảnh + nhận định vào nhóm Zalo. Trả về {files, text}.
 */
function taoBaoCaoAnh(m, y4, gui) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var d = docThuChi_(ss, m); if (!d) throw new Error("Không thấy tab T" + m + "-THU CHI");
  var t = m > 1 ? docThuChi_(ss, m - 1) : null, pt = docPhaiThu_(ss, m);
  var folder = DriveApp.getFolderById(REPORT_FOLDER_ID), files = [];
  var ten = ["Bao_cao_quy_T" + m + "_" + y4, "Bao_cao_quy_T" + m + "_" + y4 + "_dashboard", "Phai_thu_quy_T" + m + "_" + y4];
  [veBaoCao_(d, y4), veDashboard_(d, y4), vePhaiThu_(m, y4, pt)].forEach(function (blob, i) {
    folder.getFilesByName(ten[i] + ".png").hasNext() && folder.getFilesByName(ten[i] + ".png").next().setTrashed(true);
    var f = folder.createFile(blob.setName(ten[i] + ".png"));
    f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    files.push(f);
  });
  var text = nhanDinhThang_(d, t, pt);
  Logger.log(text + "\n\n" + files.map(function (f) { return f.getUrl(); }).join("\n"));
  if (gui) {
    var chat = PropertiesService.getScriptProperties().getProperty("ZALO_CHAT_ID");
    guiZaloToi(chat, text);
    var loi = files.filter(function (f) { return !guiAnhZalo_(chat, f, ""); });
    if (loi.length) try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "[QUỸ OCFC] Bot chưa gửi được ảnh báo cáo T" + m + " vào Zalo",
        "Zalo không nhận " + loi.length + " ảnh. Ảnh vẫn nằm trong thư mục BÁO CÁO:\n" + loi.map(function (f) { return f.getUrl(); }).join("\n") +
        "\n\nXem chi tiết lỗi ở Apps Script → Lần thực thi.");
    } catch (x) {}
  }
  return { files: files, text: text };
}




/**
 * Gửi ảnh để nhóm Zalo xem trước ngay (không gửi link):
 *   1) sendPhoto với link ảnh công khai trên Drive (2 kiểu link)  2) tải thẳng file ảnh lên (multipart).
 * Trả về true nếu Zalo nhận.
 */
function guiAnhZalo_(chat, file, caption) {
  var id = file.getId();
  var urls = ["https://lh3.googleusercontent.com/d/" + id + "=w1600", "https://drive.google.com/uc?export=download&id=" + id];
  for (var i = 0; i < urls.length; i++) {
    var body = { chat_id: chat, photo: urls[i] }; if (caption) body.caption = caption;
    var r = zaloApi("sendPhoto", body);
    if (r.ok) return true;
    Logger.log("sendPhoto lỗi (" + urls[i] + "): " + r.body);
  }
  var up = zaloUpload_("sendPhoto", { chat_id: chat, caption: caption || "" }, "photo", file.getBlob());
  if (up.ok) return true;
  Logger.log("sendPhoto (tải file) lỗi: " + up.body);
  return false;
}




/** Gửi multipart/form-data (kèm file) tới Zalo Bot API, dùng địa chỉ đã dò được. */
function zaloUpload_(method, fields, fileField, blob) {
  var props = PropertiesService.getScriptProperties();
  var tok = String(props.getProperty("ZALO_BOT_TOKEN") || "").replace(/\s+/g, "");
  var base = (props.getProperty("ZALO_URL_BASE_ID") || "https://bot-api.zaloplatforms.com/bot{T}").replace("{T}", tok);
  var payload = {}; for (var k0 in fields) payload[k0] = String(fields[k0]);
  payload[fileField] = blob;
  try {
    var res = UrlFetchApp.fetch(base + "/" + method, { method: "post", payload: payload, muteHttpExceptions: true });
    var j = {}; try { j = JSON.parse(res.getContentText()); } catch (x) {}
    return { ok: res.getResponseCode() === 200 && j.ok !== false, body: res.getResponseCode() + " " + res.getContentText().slice(0, 300) };
  } catch (err) { return { ok: false, body: String(err) }; }
}




/** Chạy tay: gửi thử 1 ảnh mới nhất trong thư mục BÁO CÁO vào nhóm để kiểm tra Zalo hiển thị ảnh. */
function testGuiAnhZalo() {
  var it = DriveApp.getFolderById(REPORT_FOLDER_ID).getFilesByType(MimeType.PNG), f = it.hasNext() ? it.next() : null;
  if (!f) { Logger.log("Thư mục BÁO CÁO chưa có ảnh – chạy xemThuBaoCaoT10 trước."); return; }
  Logger.log(guiAnhZalo_(PropertiesService.getScriptProperties().getProperty("ZALO_CHAT_ID"), f, "") ? "✅ Zalo đã nhận ảnh " + f.getName() : "❌ Zalo chưa nhận ảnh – xem các dòng lỗi phía trên");
}




/** Menu: xem thử báo cáo ảnh của tháng trước (chỉ tạo ảnh trong thư mục, không gửi Zalo). */
function xemThuBaoCaoAnh() {
  var now = new Date(), m = parseInt(Utilities.formatDate(now, TZ, "M"), 10) - 1, y = parseInt(Utilities.formatDate(now, TZ, "yyyy"), 10);
  if (m === 0) { m = 12; y -= 1; }
  var r = taoBaoCaoAnh(m, y, false);
  try { SpreadsheetApp.getUi().alert("Đã tạo 3 ảnh báo cáo T" + m + " trong thư mục BÁO CÁO.\n\n" + r.text); } catch (x) {}
}




/** Menu: gửi báo cáo ảnh tháng trước vào nhóm Zalo ngay. */
function guiBaoCaoAnhNgay() {
  var now = new Date(), m = parseInt(Utilities.formatDate(now, TZ, "M"), 10) - 1, y = parseInt(Utilities.formatDate(now, TZ, "yyyy"), 10);
  if (m === 0) { m = 12; y -= 1; }
  taoBaoCaoAnh(m, y, true);
}




/** Chạy tay trong editor để xem thử báo cáo T10/2026 (không gửi Zalo). */
function xemThuBaoCaoT10() { taoBaoCaoAnh(10, 2026, false); }




// ====================== LỊCH GỬI TỰ ĐỘNG ======================




/** Chạy 1 lần: đặt lịch 22h hằng ngày (mẫu 3) và 10h ngày 1 hằng tháng (mẫu 4), giờ Việt Nam. */
function caiLichBaoCao() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (["baoCaoNgay", "baoCaoThang"].indexOf(t.getHandlerFunction()) !== -1) ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger("baoCaoNgay").timeBased().atHour(22).nearMinute(0).everyDays(1).inTimezone(TZ).create();
  ScriptApp.newTrigger("baoCaoThang").timeBased().onMonthDay(1).atHour(10).nearMinute(0).inTimezone(TZ).create();
  Logger.log("Đã đặt lịch: tổng hợp ngày lúc 22h, báo cáo tháng lúc 10h ngày 1 (giờ Việt Nam).");
}




/** Xem trước mẫu 4 với số liệu tháng hiện tại (chỉ in ra Nhật ký, không gửi Zalo). */
function xemThuBaoCaoThang() {
  var m = parseInt(Utilities.formatDate(new Date(), TZ, "M"), 10), y = parseInt(Utilities.formatDate(new Date(), TZ, "yyyy"), 10);
  Logger.log(mauBaoCaoThang(m, y, docSoLieuThang_(m)));
}




/** Cảnh báo qua Gmail của chủ file (hiện thông báo trên điện thoại qua app Gmail). */
function baoCanhBao(tx, plan) {
  try {
    var lech = plan.balance && plan.balance.diff !== 0;
    var subj = "🟡 [QUỸ OCFC] " + (plan.ok ? "Sổ lệch số dư BIDV" : "Cần kiểm tra") + ": " +
      (tx.dir === "out" ? "CHI −" : "THU +") + vnd(tx.amount);
    var body = mauEmail(tx, plan) + "\n\n— Nội dung gốc BIDV —\n" + tx.raw +
      "\n\nSổ quỹ: https://docs.google.com/spreadsheets/d/" + SpreadsheetApp.getActiveSpreadsheet().getId();
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(), subj, body);
  } catch (err) { Logger.log("Lỗi gửi email cảnh báo: " + err); }
}




/**
 * Zalo Bot – gửi vào NHÓM chat Zalo của đội (Script Properties):
 *   ZALO_BOT_TOKEN   token nhận từ "Zalo Bot Manager"
 *   ZALO_CHAT_ID     chat_id của nhóm Zalo đội bóng (lấy bằng hàm layChatIdZalo)
 *   ZALO_CHI_CANH_BAO = "co"  → chỉ gửi CẢNH BÁO vào nhóm; để trống → gửi mọi giao dịch + cảnh báo.
 */
/** Zalo nhóm: tin vui cho giao dịch đã ghi; khi không biết ai chuyển thì nhờ anh em xác nhận. Còn lại chỉ email. */
function guiZalo(tx, plan) {
  var props = PropertiesService.getScriptProperties();
  var msg = taoTinNhanZalo(tx, plan);
  if (msg) guiZaloToi(props.getProperty("ZALO_CHAT_ID"), msg);
}




/**
 * v28: TẠM TẮT tin Zalo không thuộc tài chính (vote, nhắc vote, khóa vote, check-in, chốt điểm danh, hạn chế thi đấu,
 * xử thua, bốc thăm chia team, đăng ký giải). Tin tài chính (giao dịch, tổng hợp ngày, báo cáo tháng, nhắc quỹ,
 * chi trận, chia tiền thẻ) và cảnh báo lỗi bot vẫn gửi bình thường.
 * Bật lại: đổi ZALO_CHI_TAI_CHINH = false, hoặc đặt Script Property ZALO_CHI_TAI_CHINH = "khong" (không cần sửa code).
 */
var ZALO_CHI_TAI_CHINH = true;
function chiTaiChinh_() {
  var p = String(PropertiesService.getScriptProperties().getProperty("ZALO_CHI_TAI_CHINH") || "").trim().toLowerCase();
  if (p) return !/^(khong|không|no|false|0|tat|tắt)$/.test(p);
  return ZALO_CHI_TAI_CHINH;
}
function guiNhomPhu_(text) {
  if (chiTaiChinh_()) { Logger.log("[Tạm tắt tin không tài chính] " + String(text).split("\n")[0]); return; }
  guiZaloToi(PropertiesService.getScriptProperties().getProperty("ZALO_CHAT_ID"), text);
}




function guiZaloToi(ids, text) {
  String(ids || "").split(",").map(function (x) { return x.trim(); }).filter(String).forEach(function (id) {
    chiaTin_(String(text), 1900).forEach(function (part) {
      var r = zaloApi("sendMessage", { chat_id: id, text: part });
      if (!r.ok) Logger.log("Zalo gửi tới " + id + " lỗi: " + r.body);
    });
  });
}




/** Zalo giới hạn ~2000 ký tự/tin: tách theo dòng. */
function chiaTin_(text, max) {
  var parts = [], cur = "";
  text.split("\n").forEach(function (l) {
    if ((cur + "\n" + l).length > max && cur) { parts.push(cur); cur = l; } else cur = cur ? cur + "\n" + l : l;
  });
  if (cur) parts.push(cur);
  return parts;
}




/**
 * Gọi Zalo Bot API. Tự dò host (zaloplatforms.com / zapps.me) × kiểu đường dẫn (/bot<token>/ hoặc /<token>/),
 * POST rồi GET; nhớ tổ hợp chạy được vào ZALO_URL_BASE.
 */
var ZALO_HOSTS = ["https://bot-api.zaloplatforms.com", "https://bot-api.zapps.me"];




function zaloApi(method, payload, log) {
  var props = PropertiesService.getScriptProperties();
  var tok = String(props.getProperty("ZALO_BOT_TOKEN") || "").replace(/\s+/g, "");
  if (!tok) return { ok: false, body: "Chưa có ZALO_BOT_TOKEN" };
  var bases = [];
  ZALO_HOSTS.forEach(function (h) { bases.push(h + "/bot" + tok); bases.push(h + "/" + tok); });
  var saved = props.getProperty("ZALO_URL_BASE_ID");
  if (saved) {
    var savedBase = saved.replace("{T}", tok);
    bases = [savedBase].concat(bases.filter(function (b) { return b !== savedBase; }));
  }
  var last = "";
  for (var i = 0; i < bases.length; i++) {
    var verbs = payload && Object.keys(payload).length ? ["post"] : ["post", "get"];
    for (var v = 0; v < verbs.length; v++) {
      try {
        var opt = { method: verbs[v], muteHttpExceptions: true };
        if (verbs[v] === "post") { opt.contentType = "application/json"; opt.payload = JSON.stringify(payload || {}); }
        var res = UrlFetchApp.fetch(bases[i] + "/" + method, opt);
        var txt = res.getContentText();
        var j = {}; try { j = JSON.parse(txt); } catch (x) {}
        var shown = bases[i].replace(tok, "<TOKEN>") + "/" + method + " [" + verbs[v].toUpperCase() + "]";
        last = shown + " → " + res.getResponseCode() + " " + txt.slice(0, 300);
        if (log) Logger.log(last);
        if (res.getResponseCode() === 200 && j.ok !== false) {
          props.setProperty("ZALO_URL_BASE_ID", bases[i].replace(tok, "{T}"));
          return { ok: true, body: txt, json: j };
        }
      } catch (err) { last = String(err); if (log) Logger.log(last); }
    }
  }
  return { ok: false, body: last };
}




/** Kiểm tra token: in kết quả từng địa chỉ thử. */
function kiemTraZalo() {
  var r = zaloApi("getMe", {}, true);
  Logger.log(r.ok ? "✅ Token đúng. Thông tin bot: " + r.body : "❌ Không gọi được Zalo Bot API. Kiểm tra lại ZALO_BOT_TOKEN (token mới nhất, liền một dòng).");
}




/**
 * Lấy chat_id: thêm bot vào nhóm (hoặc nhắn riêng cho bot), gửi 1 tin bất kỳ (trong nhóm thì tag @bot),
 * rồi chạy hàm này và xem Nhật ký thực thi.
 */
function layChatIdZalo() {
  var r = zaloApi("getUpdates", {}, true);
  Logger.log("Phản hồi getUpdates: " + r.body);
  var found = {};
  (function scan(o) {
    if (!o || typeof o !== "object") return;
    if (o.chat && o.chat.id) found[o.chat.id] = (o.chat.chat_type || o.chat.type || "") + " " + (o.chat.title || o.chat.display_name || "");
    for (var k in o) scan(o[k]);
  })(r.json);
  var ids = Object.keys(found);
  Logger.log(ids.length ? "CHAT_ID tìm thấy:\n" + ids.map(function (id) { return id + "  ←  " + found[id]; }).join("\n")
                        : "Chưa thấy chat_id nào. Hãy nhắn 1 tin cho bot (hoặc tag bot trong nhóm) rồi chạy lại ngay.");
}




/** Gửi tin thử tới các chat_id đã cấu hình. */
function testZalo() {
  var props = PropertiesService.getScriptProperties();
  guiZaloToi(props.getProperty("ZALO_CHAT_ID"), tin_("✅ BOT QUỸ OCEAN CITY FC ĐÃ LÊN SÓNG!", [chon_(CAU_KET_NOI_BOT)]));
  Logger.log("Đã gửi tin thử. Xem Zalo.");
}




function vnd(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ"; }




function jsonOut(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}








// ====================== ẨN / HIỆN DÒNG SAO ĐỎ ======================




/** Menu "Quỹ OCFC" trên thanh công cụ của file Sheets. */
function onOpen() {
  SpreadsheetApp.getUi().createMenu("Quỹ OCFC")
    .addItem("Ẩn dòng trống SAO ĐỎ (tháng này)", "anDongTrongSaoDo")
    .addItem("Hiện tất cả dòng SAO ĐỎ (để nhập lỗi)", "hienTatCaSaoDo")
    .addSeparator()
    .addItem("Xem thử báo cáo ảnh tháng trước", "xemThuBaoCaoAnh")
    .addItem("Gửi báo cáo ảnh tháng trước vào Zalo", "guiBaoCaoAnhNgay")
    .addSeparator()
    .addItem("App CLB: tạo trận Chủ nhật tuần này", "appTaoTranTuanNay")
    .addItem("App CLB: chốt trận (ghi lỗi vào SAO ĐỎ)", "appChotTranTuDong")
    .addToUi();
}




function dongThanhVienSaoDo_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var m = parseInt(Utilities.formatDate(new Date(), TZ, "M"), 10);
  var sh = tabThang(ss, m, "SAO ĐỎ");
  if (!sh) throw new Error("Không thấy tab T" + m + "-SAO ĐỎ");
  var v = sh.getDataRange().getValues(), h = timO(v, "HỌ VÀ TÊN"), dt = timO(v, "ĐÃ THU");
  var rows = [];
  for (var r = h.r + 2; r < v.length; r++) {
    var name = String(v[r][h.c]).trim(), stt = normalize(v[r][h.c - 1]).trim();
    if (stt.indexOf("tong") === 0 || normalize(name).trim().indexOf("tong") === 0) break;
    if (!name) continue;
    var co = false;
    for (var c = h.c + 1; c <= dt.c; c++) { var x = v[r][c]; if (x !== "" && x !== 0 && x !== "0" && x !== false) { co = true; break; } }
    rows.push({ row: r + 1, co: co });
  }
  return { sh: sh, rows: rows };
}




/** Chỉ hiện thành viên có phát sinh lỗi / tiền phạt; ẩn các dòng không có số liệu. */
function anDongTrongSaoDo() {
  var d = dongThanhVienSaoDo_();
  d.rows.forEach(function (x) { if (x.co) d.sh.showRows(x.row); else d.sh.hideRows(x.row); });
}




/** Hiện lại toàn bộ để Sao đỏ nhập lỗi cho thành viên chưa có dòng hiện. */
function hienTatCaSaoDo() {
  var d = dongThanhVienSaoDo_();
  if (d.rows.length) d.sh.showRows(d.rows[0].row, d.rows[d.rows.length - 1].row - d.rows[0].row + 1);
}




// ====================== CHẠY TAY TRONG EDITOR ======================




/** Chạy 1 lần: cấp quyền + kiểm tra đọc được thành viên và các tab tháng. */
function caiDat() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var roster = docDanhSach(ss);
  var m = parseInt(Utilities.formatDate(new Date(), TZ, "M"), 10);
  Logger.log("Đọc được " + roster.members.length + " thành viên từ tab 2026.");
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "✅ [QUỸ OCFC] Bot đã bật cảnh báo email",
    "Từ giờ, khoản nào bot không chắc chắn, sổ lệch số dư BIDV, hoặc bot gặp lỗi sẽ được gửi cảnh báo về email này.");
  Logger.log("Đã gửi email thử tới " + Session.getEffectiveUser().getEmail());
  ["THU CHI", "PHẢI THU", "SAO ĐỎ"].forEach(function (k) {
    var sh = tabThang(ss, m, k);
    Logger.log("Tab T" + m + "-" + k + ": " + (sh ? "OK (" + sh.getName() + ")" : "KHÔNG THẤY"));
  });
}




/** Mô phỏng (KHÔNG ghi sheet): xem bot sẽ làm gì với vài nội dung mẫu. */
function testMoPhong() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var roster = docDanhSach(ss);
  var m = parseInt(Utilities.formatDate(new Date(), TZ, "M"), 10);
  var stk = propStr_("ACCOUNT_STK", "0000000000");
  [
    "TK " + stk + " +500,000VND. So du: 1VND. ND: PHAN PHU LAM NOP QUY",
    "TK " + stk + " +550,000VND. So du: 1VND. ND: PHAM VAN TAM QUY T12 PHAT",
    "TK " + stk + " +750,000VND. So du: 1VND. ND: LUU XUAN VU CK QUY T12 CHO NGUYEN VAN QUANG",
    "TK " + stk + " +50,000VND. So du: 1VND. ND: NGUYEN HONG VINH NOP PHAT",
    "TK " + stk + " +2,766VND. So du: 1VND. ND: TRA LAI TIEN GUI",
    "TK " + stk + " +250,000VND. So du: 1VND. ND: TUAN CA DONG QUY"
].forEach(function (s) {
    var tx = bocTachGiaoDich(s, roster.members);
    var plan = lapKeHoach(tx, docNguCanh(ss, roster, tx.hits, m));
    Logger.log((plan.ok ? "🟢 " : "🟡 ") + tx.content + "\n    " + plan.lines.join("\n    "));
  });
}








// ============================================================================
// ===================== APP CLB OCEAN CITY FC =====================
// ============================================================================
/**
 * Giao diện app đặt trên GitHub Pages, gọi API tới chính URL /exec của bot này (POST JSON có trường "api").
 * Tab mới (tạo bằng hàm appCaiDat, chạy 1 lần): HỒ SƠ, TRẬN ĐẤU, ĐIỂM DANH, VI PHẠM. Tab quỹ cũ giữ nguyên.
 * Lịch tự động (appCaiLich): T2 10h mở vote · T7 12h, 20h nhắc vote · T7 21h khóa vote (trận Chủ nhật) ·
 * CN 19h chốt trận (ghi lỗi vào SAO ĐỎ) · 9h hằng ngày nhắc nợ quỹ theo Điều 24.
 */
/** GIAI ĐOẠN THỬ NGHIỆM (đến khi BCS cho chạy chính thức): lỗi vote/Sao đỏ chỉ lưu ở tab VI PHẠM,
 *  KHÔNG ghi vào SAO ĐỎ, không tính phạt, không nhắc nợ; tin Zalo của app gắn nhãn THỬ NGHIỆM. Chạy chính thức: đổi thành false. */
var APP_THU_NGHIEM = true;
var APP_LINK = "https://thinhdaohop.github.io/OCFC/";   // link GitHub Pages của app – để trống thì tin Zalo không kèm link
/** 2 team của mùa giải (đúng như cột Team trong HỒ SƠ). Team đầu mặc "Áo Team 1", team sau mặc "Áo Team 2". */
var APP_TEAMS = ["Đội Xanh Biển", "Đội Xanh Ngọc"];   // tên mặc định; tạo giải nội bộ trong app thì lấy tên team của giải




var APP_TAB = { HS: "HỒ SƠ", TRAN: "TRẬN ĐẤU", DD: "ĐIỂM DANH", VP: "VI PHẠM" };
var APP_COT = {
  HS: ["Họ và tên", "Biệt danh", "SĐT", "Ngày sinh", "Số áo", "Size áo", "Vai trò", "Team", "Ngày vào", "Ngày rời", "Nghỉ từ", "Nghỉ đến", "Ghi chú", "PIN", "Vị trí đá", "Trình độ tự nhận", "Trình độ BCS", "Thiết bị", "Ảnh đại diện"],
  TRAN: ["Mã trận", "Ngày", "Bóng lăn", "Hạn check-in", "Khóa vote", "Sân", "Vĩ độ", "Kinh độ", "Bán kính (m)", "Áo Team 1", "Áo Team 2", "Trạng thái", "Ghi chú", "Loại", "Mã giải", "Vòng", "Đối thủ"],
  DD: ["Mã trận", "Họ và tên", "Vote", "Phút muộn", "Lý do", "Giờ vote", "Check-in", "Khoảng cách (m)", "Check-in bởi", "Thiết bị"],
  VP: ["Mã", "Mã trận", "Ngày", "Đối tượng", "Mã lỗi", "Lỗi", "Số tiền", "Nguồn", "Ảnh", "Người ghi", "Trạng thái", "Ghi chú"]
};
/** Sân OCFC: khai trong Script Properties (APP_SAN_TEN, APP_SAN_LAT, APP_SAN_LNG). Chưa có tọa độ → check-in GPS báo lỗi rõ ràng, BCS check-in hộ. */
var APP_SAN = { ten: propStr_("APP_SAN_TEN", "Sân bóng Ocean Park"), lat: propSo_("APP_SAN_LAT"), lng: propSo_("APP_SAN_LNG"), banKinh: propSo_("APP_SAN_BAN_KINH") || 500 };
var APP_GIO = { bongLan: "14:30", hanCheckin: "14:15:59", khoaVote: "21:00:00", moCheckin: "14:00:00", dongCheckin: "16:00:00" };
function appSo_(v) { return Number(String(v == null ? "" : v).replace(",", ".")); }
/** Vai trò (cột Vai trò trong HỒ SƠ, nhiều vai trò cách nhau dấu phẩy). Khớp theo từ khóa, không phân biệt dấu. */
var APP_BCS = ["Chủ tịch", "Phụ trách chung", "Phụ trách Đội", "Ban quản trị", "Đội trưởng", "Đội phó", "Sao đỏ", "Thủ quỹ", "Hậu cần", "Truyền thông", "Trưởng ban", "Pháp chế"];
var APP_ADMIN = ["Chủ tịch", "Phụ trách chung", "Phụ trách Đội", "Thủ quỹ"];
function appCoVaiTro_(roles, ds) {
  return roles.some(function (r) { var x = normalize(r); return ds.some(function (d) { return x.indexOf(normalize(d)) !== -1; }); });
}
/** Chuẩn hóa tên team về đúng chữ trong APP_TEAMS ("Thủy" = "Thuỷ"); không khớp → giữ nguyên. */
function appTeam_(v) {
  var x = normalize(v || "").trim(); if (!x) return "";
  for (var i = 0; i < APP_TEAMS.length; i++) if (normalize(APP_TEAMS[i]).trim() === x) return APP_TEAMS[i];
  var m = x.match(/^team ([12])$/); if (m) return APP_TEAMS[+m[1] - 1];
  return String(v).trim();
}
function appDemTeam_() { var o = { "": 0 }; APP_TEAMS.forEach(function (t) { o[t] = 0; }); return o; }
function appChuoiTeam_(dem) {
  return APP_TEAMS.some(function (t) { return dem[t]; }) ? " (" + APP_TEAMS.map(function (t) { return t + ": " + dem[t]; }).join(" · ") + ")" : "";
}
var APP_VOTE = { DUNG_GIO: "Có mặt đúng giờ", DI_MUON: "Có mặt, đi muộn", NGHI: "Nghỉ có lý do" };
/** Lỗi Sao đỏ OCFC: mọi lỗi nội quy đồng giá 50k/lỗi (cột NQ). Lỗi thi đấu và thẻ = 0đ: vẫn ghi nhận để thống kê, không thu tiền.
 *  td = lỗi thi đấu (0đ) · team = thẻ của team (0đ). */
var APP_LOI = {
  KHONG_VOTE: { ten: "Không vote điểm danh", tien: 50000, tuDong: true },
  VOTE_VANG: { ten: "Vote đi nhưng vắng mặt", tien: 50000, tuDong: true },
  VOTE_NGHI_CO_MAT: { ten: "Vote không đi nhưng có mặt", tien: 50000, tuDong: true },
  DI_MUON: { ten: "Đi muộn", tien: 50000, tuDong: true },
  SAI_AO: { ten: "Sai màu trang phục", tien: 50000, hanChe: true },
  LANG_MA: { ten: "Lăng mạ, chửi tục, phản ứng", tien: 50000 },
  BAO_LUC: { ten: "Đá xấu, bạo lực, gây chấn thương", tien: 50000 },
  LOI_TD: { ten: "Ném biên, lỗi thi đấu cá nhân (không phạt)", tien: 0, td: true },
  THE_VANG: { ten: "Thẻ vàng (không phạt)", tien: 0, team: true },
  THE_DO: { ten: "Thẻ đỏ (không phạt)", tien: 0, team: true }
};




// ---------- tiện ích ----------




function appLoi_(msg) { var e = new Error(msg); e.userMsg = msg; return e; }
function appSs_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function appFmt_(d, f) { return Utilities.formatDate(d, TZ, f); }
function appParse_(s) { return Utilities.parseDate(String(s).length <= 10 ? s + " 00:00:00" : (String(s).length === 16 ? s + ":00" : s), TZ, "yyyy-MM-dd HH:mm:ss"); }
function appStr_(v, f) {
  if (v instanceof Date) return appFmt_(v, f || "yyyy-MM-dd");
  return v == null ? "" : String(v).trim();
}
function appAscii_(ten) { return normalize(String(ten).replace(/\([^)]*\)/g, " ")).trim().toUpperCase(); }
function appTab_(key) {
  var sh = appSs_().getSheetByName(APP_TAB[key]);
  if (!sh) throw appLoi_("App chưa được cài đặt (thiếu tab " + APP_TAB[key] + "). Thủ quỹ chạy hàm appCaiDat một lần.");
  return sh;
}
function appDoc_(key) {
  var v = appTab_(key).getDataRange().getValues(), cot = APP_COT[key], rows = [];
  for (var i = 1; i < v.length; i++) {
    if (v[i].every(function (x) { return x === "" || x == null; })) continue;
    var o = { _row: i + 1 };
    cot.forEach(function (h, j) { o[h] = v[i][j]; });
    rows.push(o);
  }
  return rows;
}
function appThem_(key, o) { appTab_(key).appendRow(APP_COT[key].map(function (h) { return o[h] != null ? o[h] : ""; })); }
function appSua_(key, row, o) {
  var sh = appTab_(key), cot = APP_COT[key];
  Object.keys(o).forEach(function (h) { var j = cot.indexOf(h); if (j !== -1) sh.getRange(row, j + 1).setValue(o[h]); });
}
function appKhoa_() { var l = LockService.getScriptLock(); l.waitLock(25000); return l; }
function appKhoangCach_(a1, o1, a2, o2) {
  var R = 6371000, r = Math.PI / 180, da = (a2 - a1) * r, dob = (o2 - o1) * r;
  var x = Math.sin(da / 2) * Math.sin(da / 2) + Math.cos(a1 * r) * Math.cos(a2 * r) * Math.sin(dob / 2) * Math.sin(dob / 2);
  return 2 * R * Math.asin(Math.sqrt(x));
}
function appM_(d) { return d >= 1000 ? (Math.round(d / 100) / 10 + " km").replace(".", ",") : Math.round(d) + " m"; }
function appNgayVN_(s) { var d = appParse_(s); return ["CN", "T2", "T3", "T4", "T5", "T6", "T7"][+appFmt_(d, "u") % 7] + " " + appFmt_(d, "dd/MM"); }
function appLinkTxt_() { return APP_LINK ? "\n👉 " + APP_LINK : ""; }




// ---------- dữ liệu dùng chung ----------




/** HỒ SƠ theo tên; tự thêm người mới có trên tab 2026 mà HỒ SƠ chưa có. */
function appHsMap_(ds) {
  appDamBaoCot_("HS");
  var rows = appDoc_("HS"), map = {};
  rows.forEach(function (r) { var n = appStr_(r["Họ và tên"]); if (n) map[n] = r; });
  if (ds) {
    var them = Object.keys(ds.info).filter(function (n) { return !map[n] && !/^left$/i.test(ds.info[n].status); });
    them.forEach(function (n) {
      appThem_("HS", { "Họ và tên": n, "Vai trò": "Thành viên" });
      map[n] = { _row: appTab_("HS").getLastRow(), "Họ và tên": n, "Vai trò": "Thành viên" };
    });
  }
  return map;
}
function appDangNghi_(hs, ngay) {
  if (!hs) return false;
  var tu = appStr_(hs["Nghỉ từ"]), den = appStr_(hs["Nghỉ đến"]);
  return !!tu && tu <= ngay && (!den || ngay <= den);
}
/** Ai phải vote trận ngày `ngay`: Active trên tab 2026, không trong thời gian nghỉ hợp lệ, chưa rời đội. */
function appCanVote_(ds, hs, ngay) {
  return Object.keys(ds.info).filter(function (n) {
    var h = hs[n];
    return /^(active|a)$/i.test(ds.info[n].status) && !appDangNghi_(h, ngay) && !(h && appStr_(h["Ngày rời"]));
  });
}
/** SAO ĐỎ tháng m (và tháng trước): tên → tiền phạt còn nợ. */
function appPhatCon_(ss, m) {
  var out = {};
  [m - 1, m].forEach(function (mm) {
    if (mm < 1) return;
    var sd = tabThang(ss, mm, "SAO ĐỎ"); if (!sd) return;
    var v = sd.getDataRange().getValues(), h = timO(v, "HỌ VÀ TÊN"), tt = timO(v, "THÀNH TIỀN"), dt = timO(v, "ĐÃ THU");
    if (!h || !tt || !dt) return;
    for (var r = h.r + 2; r < v.length; r++) {
      var n = String(v[r][h.c]).trim(); if (!n || normalize(v[r][h.c - 1]).trim().indexOf("tong") === 0) continue;
      var con = soTien_(v[r][tt.c]) - soTien_(v[r][dt.c]);
      if (con > 0) out[n] = (out[n] || 0) + con;
    }
  });
  return out;
}
/** PHẢI THU tháng m: { thang: tên → [tháng nợ quỹ], tamUng: tên → số tiền tạm ứng còn lại }. */
function appPhaiThu_(ss, m) {
  var out = { thang: {}, tamUng: {} }, pt = tabThang(ss, m, "PHẢI THU"); if (!pt) return out;
  var v = pt.getDataRange().getValues(), h = timO(v, "HỌ VÀ TÊN"), hT = timO(v, "PHẢI THU"), hN = timO(v, "NỘI DUNG");
  if (!h) return out;
  var cols = []; (v[h.r + 1] || []).forEach(function (x, c) { var mm = String(x).match(/^T(\d{1,2})$/); if (mm) cols.push({ c: c, k: +mm[1] }); });
  for (var r = h.r + 2; r < v.length; r++) {
    var n = String(v[r][h.c]).trim(); if (!n) continue;
    var nd = hN ? String(v[r][hN.c] || "") : "";
    if (laTamUng_(nd)) { if (hT && !/da hoan/.test(normalize(nd))) out.tamUng[n] = (out.tamUng[n] || 0) + soTien_(v[r][hT.c]); continue; }
    cols.forEach(function (o) { if (/x/i.test(String(v[r][o.c]))) (out.thang[n] = out.thang[n] || []).push(o.k); });
  }
  return out;
}
/** Bậc chế tài Điều 24 theo ngày trong tháng (nợ quỹ tháng hiện tại). */
function appBacDieu24_(day, cuoiThang) {
  if (day >= cuoiThang) return "Phút 46 · mai cấm thi đấu nếu chưa đóng";
  if (day >= 26) return "Phút 46 · tạm xóa nhóm chat";
  if (day >= 21) return "Phút 46 · nhắc tên công khai";
  return "Phút 46";
}
/** Ngữ cảnh 1 lần đọc: danh sách, hồ sơ, nợ quỹ, nợ phạt, hạn chế. */
function appCtx_(d) {
  var ss = appSs_(), now = d || new Date(), m = +appFmt_(now, "M"), day = +appFmt_(now, "d");
  var ds = docDanhSach(ss), hs = appHsMap_(ds), phat = appPhatCon_(ss, m), pt = appPhaiThu_(ss, m);
  var cuoiThang = new Date(+appFmt_(now, "yyyy"), m, 0).getDate(), ngay = appFmt_(now, "yyyy-MM-dd"), theDoi = appNoTheDoi_(), giai = docPhiGiai_(ss);
  var no = {};
  Object.keys(ds.info).forEach(function (n) {
    var p = ds.info[n], first = 0;
    for (var k = 1; k <= 12; k++) if (p.paid[k - 1]) { first = k; break; }
    var cu = [];
    if (first && first < m) for (var k2 = first; k2 < m; k2++) if (laDauQuy_(k2) && !p.paid[k2 - 1] && k2 < dauQuy_(m)) cu.push(k2);
    (pt.thang[n] || []).forEach(function (k3) { if (k3 < m && !p.paid[k3 - 1] && cu.indexOf(k3) === -1) cu.push(k3); });
    cu.sort(function (a, b) { return a - b; });
    var phaiDong = /^(active|a)$/i.test(p.status) && !appDangNghi_(hs[n], ngay);
    var dq = dauQuy_(m), thangNay = dq <= m ? dq : m;   // quý đang chạy: tick ở tháng đầu quý (T1/T2: tick kèm sổ năm mới)
    var nay = phaiDong && !p.paid[thangNay - 1] && !(first > m);
    var gx = giai[n], phiG = gx ? (gx.phi != null ? gx.phi : phiGiai_(p.pos)) : 0;
    no[n] = { cu: cu, nay: nay, quyNay: thangNay, phat: phat[n] || 0, tamUng: pt.tamUng[n] || 0, rate: donGia(p.pos), theDoi: (theDoi[n] || {}).con || 0,
      giai: Math.max(0, phiG - (gx ? gx.da : 0)), phiGiai: phiG, dongDan: gx ? gx.du : 0 };
  });
  return { ss: ss, now: now, m: m, day: day, ngay: ngay, cuoiThang: cuoiThang, ds: ds, hs: hs, no: no };
}
/** Danh sách hạn chế thi đấu tại thời điểm ctx (và lỗi sai áo của trận maTran). */
function appHanChe_(ctx, maTran, vpRows) {
  var out = {};
  Object.keys(ctx.ds.info).forEach(function (n) {
    var p = ctx.ds.info[n], x = ctx.no[n];
    if (!/^(active|a)$/i.test(p.status) || appDangNghi_(ctx.hs[n], ctx.ngay)) return;
    var ly = [], muc = null, nhan = "";
    if (x.cu.length) { muc = "CAM"; nhan = "Cấm thi đấu"; ly.push("Nợ quỹ T" + x.cu.join(", T")); }
    else if (x.nay && ctx.day > 10) { muc = "PHUT46"; nhan = appBacDieu24_(ctx.day, ctx.cuoiThang); ly.push("Chưa đóng quỹ T" + ctx.m); }
    if (x.phat > 0) { if (!muc) { muc = "PHUT46"; nhan = "Phút 46"; } ly.push("Nợ phạt " + k(x.phat)); }
    if (x.theDoi > 0) { if (!muc) { muc = "PHUT46"; nhan = "Phút 46"; } ly.push("Nợ phạt thẻ team " + k(x.theDoi)); }
    if (muc) out[n] = { muc: muc, nhan: nhan, lyDo: ly.join(" · ") };
  });
  (vpRows || []).forEach(function (r) {
    if (appStr_(r["Mã trận"]) !== String(maTran) || appStr_(r["Mã lỗi"]) !== "SAI_AO" || appStr_(r["Trạng thái"]) === "Hủy") return;
    var n = appStr_(r["Đối tượng"]), o = out[n];
    if (!o) out[n] = { muc: "PHUT46", nhan: "Phút 46", lyDo: "Sai màu áo" };
    else if (o.lyDo.indexOf("Sai màu áo") === -1) o.lyDo += " · Sai màu áo";
  });
  return out;
}




// ---------- trận đấu ----------




function appTranObj_(r) {
  var loai = appStr_(r["Loại"]) || "Nội bộ", lat = appSo_(r["Vĩ độ"]), lng = appSo_(r["Kinh độ"]);
  var noiBo = loai === "Nội bộ";
  return {
    row: r._row, ma: appStr_(r["Mã trận"]), ngay: appStr_(r["Ngày"]), bongLan: appStr_(r["Bóng lăn"], "HH:mm") || APP_GIO.bongLan,
    hanCheckin: appStr_(r["Hạn check-in"], "HH:mm:ss") || APP_GIO.hanCheckin, khoaVote: appStr_(r["Khóa vote"], "yyyy-MM-dd HH:mm:ss"),
    san: appStr_(r["Sân"]) || (noiBo ? APP_SAN.ten : ""), lat: lat || (noiBo ? APP_SAN.lat : 0), lng: lng || (noiBo ? APP_SAN.lng : 0),
    banKinh: appSo_(r["Bán kính (m)"]) || APP_SAN.banKinh, ao1: appStr_(r["Áo Team 1"]), ao2: appStr_(r["Áo Team 2"]),
    trangThai: appStr_(r["Trạng thái"]) || "Mở", ghiChu: appStr_(r["Ghi chú"]),
    loai: loai, noiBo: noiBo, maGiai: appStr_(r["Mã giải"]), vong: appSo_(r["Vòng"]) || "", doiThu: appStr_(r["Đối thủ"]),
    coGps: !!((lat || (noiBo ? APP_SAN.lat : 0)) && (lng || (noiBo ? APP_SAN.lng : 0)))
  };
}
var APP_COT_OK_ = {};
/** Tab cũ thiếu cột mới (vd TRẬN ĐẤU thêm Loại, Mã giải…) → tự ghi thêm tiêu đề vào ô trống. */
function appDamBaoCot_(key) {
  if (APP_COT_OK_[key]) return;
  var sh = appTab_(key), cot = APP_COT[key], w = Math.max(sh.getLastColumn(), cot.length), head = sh.getRange(1, 1, 1, w).getValues()[0];
  cot.forEach(function (c, i) { if (!String(head[i] || "").trim()) sh.getRange(1, i + 1).setValue(c).setFontWeight("bold").setFontColor("#F8F8F1").setBackground("#0A2E52"); });
  APP_COT_OK_[key] = true;
}
function appDsTran_() { appDamBaoCot_("TRAN"); return appDoc_("TRAN").map(appTranObj_).filter(function (t) { return t.ma && t.ngay; }); }
var APP_ELP = "Ocean City";   // tên đội mình trong trận giao hữu / giải ngoài
/** Tên trận để hiện: "Trận T7 21/11" · "Giao hữu T7 28/11 vs FC A" · "Cúp X T7 05/12 vs FC B". */
function appTenTran_(t) {
  if (t.noiBo) return "Trận " + appNgayVN_(t.ngay) + (t.vong ? " · Vòng " + t.vong : "");
  return (t.loai === "Giao hữu" ? "Giao hữu " : "Giải " + (appGiaiMap_()[t.maGiai] || {}).ten + " ") + appNgayVN_(t.ngay) + (t.doiThu ? " vs " + t.doiThu : "");
}
function appTranTheoMa_(ma) {
  var t = appDsTran_().filter(function (x) { return x.ma === String(ma); })[0];
  if (!t) throw appLoi_("Không tìm thấy trận " + ma);
  return t;
}
/** Trận sắp tới gần nhất (kể cả hôm nay); không có thì trận gần nhất đã qua. */
function appTranHienTai_() {
  var ds = appDsTran_(), hom = appFmt_(new Date(), "yyyy-MM-dd");
  var sap = ds.filter(function (t) { return t.ngay >= hom; }).sort(function (a, b) { return a.ngay < b.ngay ? -1 : 1; });
  if (sap.length) return sap[0];
  var qua = ds.sort(function (a, b) { return a.ngay < b.ngay ? 1 : -1; });
  return qua[0] || null;
}
function appTaoTran_(ngay, opt) {
  opt = opt || {};
  var loai = opt.loai || "Nội bộ", ds = appDsTran_();
  if (loai === "Nội bộ") {
    var co = ds.filter(function (t) { return t.ngay === ngay && t.noiBo; })[0];
    if (co) return co;
    if (!opt.maGiai) { var g = appGiaiTheoNgay_(ngay); if (g) { opt.maGiai = g.ma; opt.vong = g.vongCua(ngay); opt.ao1 = opt.ao1 || g.ao1; opt.ao2 = opt.ao2 || g.ao2; } }
  }
  var p = PropertiesService.getScriptProperties(), truoc = new Date(appParse_(ngay).getTime() - 86400000), base = ngay.replace(/-/g, ""), ma = base, i = 2;
  while (ds.some(function (t) { return t.ma === ma; })) ma = base + "-" + (i++);
  var noiBo = loai === "Nội bộ";
  appThem_("TRAN", {
    "Mã trận": ma, "Ngày": ngay, "Bóng lăn": opt.gio || APP_GIO.bongLan, "Hạn check-in": opt.hanCheckin || APP_GIO.hanCheckin,
    "Khóa vote": appFmt_(truoc, "yyyy-MM-dd") + " " + APP_GIO.khoaVote, "Sân": opt.san || (noiBo ? APP_SAN.ten : ""),
    "Vĩ độ": opt.lat || (noiBo ? APP_SAN.lat : ""), "Kinh độ": opt.lng || (noiBo ? APP_SAN.lng : ""), "Bán kính (m)": APP_SAN.banKinh,
    "Áo Team 1": opt.ao1 || (noiBo ? p.getProperty("APP_AO1") || "" : ""), "Áo Team 2": opt.ao2 || (noiBo ? p.getProperty("APP_AO2") || "" : ""),
    "Trạng thái": "Mở", "Ghi chú": opt.ghiChu || "", "Loại": loai, "Mã giải": opt.maGiai || "", "Vòng": opt.vong || "", "Đối thủ": opt.doiThu || ""
  });
  return appTranTheoMa_(ma);
}
function appDd_(ma) {
  var map = {};
  appDoc_("DD").forEach(function (r) { if (appStr_(r["Mã trận"]) === String(ma)) map[appStr_(r["Họ và tên"])] = r; });
  return map;
}
function appGhiDd_(ma, ten, data) {
  var r = appDd_(ma)[ten];
  if (r) appSua_("DD", r._row, data);
  else appThem_("DD", Object.assign({ "Mã trận": ma, "Họ và tên": ten }, data));
}
function appVpTran_(ma) { return appDoc_("VP").filter(function (r) { return appStr_(r["Mã trận"]) === String(ma); }); }




/** Dữ liệu màn hình Trận đấu. */
function appXemTran_(t, me, ctx) {
  if (!t) return null;
  ctx = ctx || appCtx_();
  var dd = appDd_(t.ma), vp = appVpTran_(t.ma), hc = appHanChe_(ctx, t.ma, vp);
  var can = t.noiBo ? appCanVote_(ctx.ds, ctx.hs, t.ngay) : [], ten = can.slice();
  Object.keys(dd).forEach(function (n) { if (ten.indexOf(n) === -1) ten.push(n); });
  var ds = ten.map(function (n) {
    var r = dd[n] || {}, ci = appStr_(r["Check-in"], "yyyy-MM-dd HH:mm:ss"), gio = ci ? ci.slice(11, 19) : "";
    return {
      ten: n, nick: nick(n, true), team: appTeam_(appStr_((ctx.hs[n] || {})["Team"])), vote: appStr_(r["Vote"]),
      phut: r["Phút muộn"] || "", lyDo: appStr_(r["Lý do"]), checkin: gio, muon: !!gio && gio > t.hanCheckin,
      hoBoi: appBoiNhan_(r["Check-in bởi"]), hanChe: hc[n] || null, batBuoc: can.indexOf(n) !== -1
    };
  });
  var khoa = t.khoaVote ? appParse_(t.khoaVote).getTime() : 0, bl = appParse_(t.ngay + " " + t.bongLan + ":00").getTime();
  return {
    tran: Object.assign({}, t, { ngayVN: appNgayVN_(t.ngay), khoaMs: khoa, bongLanMs: bl, homNay: t.ngay === appFmt_(new Date(), "yyyy-MM-dd"),
      moCiMs: appParse_(t.ngay + " " + APP_GIO.moCheckin).getTime(), dongCiMs: appParse_(t.ngay + " " + APP_GIO.dongCheckin).getTime(),
      moCi: APP_GIO.moCheckin.slice(0, 5), dongCi: APP_GIO.dongCheckin.slice(0, 5),
      tenTran: appTenTran_(t), tenGiai: (appGiaiMap_()[t.maGiai] || {}).ten || "", teams: appTeamsTran_(t) }),
    toi: me ? ds.filter(function (x) { return x.ten === me.ten; })[0] || null : null,
    ds: ds, gioServer: Date.now(),
    loi: me && me.bcs ? appDsLoi_(vp) : null
  };
}
function appDsLoi_(vp) {
  return vp.map(function (r) {
    return { ma: appStr_(r["Mã"]), doiTuong: appStr_(r["Đối tượng"]), nick: APP_TEAMS.indexOf(appStr_(r["Đối tượng"])) !== -1 ? appStr_(r["Đối tượng"]) : nick(appStr_(r["Đối tượng"]), true),
      maLoi: appStr_(r["Mã lỗi"]), loi: appStr_(r["Lỗi"]), tien: Number(r["Số tiền"]) || 0, nguon: appStr_(r["Nguồn"]),
      anh: appStr_(r["Ảnh"]), nguoiGhi: appStr_(r["Người ghi"]), trangThai: appStr_(r["Trạng thái"]), ghiChu: appStr_(r["Ghi chú"]) };
  });
}




// ---------- ví & hồ sơ ----------




function appVi_(ten, ctx) {
  var p = ctx.ds.info[ten], x = ctx.no[ten];
  if (!p || !x) return null;
  var thangDong = x.cu.concat(x.nay ? [x.quyNay || ctx.m] : []), ascii = appAscii_(ten);
  var hc = appHanChe_(ctx, null, [])[ten] || null;
  return {
    m: ctx.m, day: ctx.day, thang: p.paid, rate: x.rate, guest: /^guest$/i.test(String(p.status).trim()), noCu: x.cu, nay: x.nay, phat: x.phat, tamUng: x.tamUng, hanChe: hc,
    quy: thangDong.length ? { tien: Math.max(0, thangDong.length * x.rate - (x.dongDan || 0)), thang: thangDong, quy: thangDong.map(tenQuy_), nd: ascii + " QUY T" + thangDong.join(" T") } : null,
    dongDan: x.dongDan || 0,
    giai: x.giai, phiGiai: x.phiGiai, tenGiai: GIAI.ten, giaiQr: x.giai ? { tien: x.giai, nd: ascii + " PHI GIAI" } : null,
    dkGiai: { ten: GIAI.ten, mo: GIAI.moDangKy, tt: (appDkGiai_()[ten] || {}).tt || "chua", phi: phiGiai_(p.pos) },
    phatQr: x.phat ? { tien: x.phat, nd: ascii + " PHAT" } : null,
    theDoi: x.theDoi, theDoiQr: x.theDoi ? { tien: x.theDoi, nd: ascii + " THE DOI" } : null,
    nganHang: propStr_("BANK_NAME", "BIDV"), stk: propStr_("ACCOUNT_STK", DEFAULT_STK), chuTk: propStr_("BANK_OWNER", "")
  };
}
function appChuyenCan_(ten, hs) {
  var tran = appDsTran_().filter(function (t) { return t.trangThai === "Đã chốt"; });
  var dd = appDoc_("DD").filter(function (r) { return appStr_(r["Họ và tên"]) === ten; });
  var vao = appStr_((hs || {})["Ngày vào"]), daDen = {};
  dd.forEach(function (r) { if (appStr_(r["Check-in"], "yyyy-MM-dd HH:mm:ss")) daDen[appStr_(r["Mã trận"])] = true; });
  var tinh = tran.filter(function (t) { return !vao || t.ngay >= vao; });
  var co = tinh.filter(function (t) { return daDen[t.ma]; }).length;
  return { coMat: co, tong: tinh.length, tyLe: tinh.length ? Math.round(co * 100 / tinh.length) : null };
}
function appHoSoView_(n, h, ctx, kemPin) {
  h = h || {};
  var p = ctx.ds.info[n] || {};
  var o = { ten: n, nick: nick(n, true), viTri: p.pos || "", type: p.type || "", trangThai: p.rawStatus || "" };
  APP_COT.HS.forEach(function (c) { if (c !== "PIN" && c !== "Họ và tên") o[c] = appStr_(h[c]); });
  o.Team = appTeam_(o.Team);
  if (kemPin) { o.coPin = !!appStr_(h["PIN"]); o.coTb = !!appStr_(h["Thiết bị"]); }
  o.viTriDa = appViTri_(h, p.pos); o.trinhDo = appTrinhDo_(h);
  return o;
}




// ---------- đăng nhập ----------




function appSecret_() {
  var p = PropertiesService.getScriptProperties(), s = p.getProperty("APP_SECRET");
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty("APP_SECRET", s); }
  return s;
}
function appHash_(s) { return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8)); }
function appToken_(ten, pinField) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(ten + "|" + pinField, appSecret_())).slice(0, 40); }
function appNguoi_(ten, hs) {
  var roles = appStr_(hs["Vai trò"] || "Thành viên").split(/\s*[,;]\s*/).filter(String), capTeam = -1;
  try {
    var g = appGiaiHienTai_();
    if (g) [0, 1].forEach(function (i) { if (g.dt[i] === ten || g.dp[i] === ten) { capTeam = i; roles.push((g.dt[i] === ten ? "Đội trưởng " : "Đội phó ") + g.teams[i]); } });
  } catch (x) {}
  return { ten: ten, roles: roles, bcs: appCoVaiTro_(roles, APP_BCS) || capTeam !== -1, admin: appCoVaiTro_(roles, APP_ADMIN), capTeam: capTeam };
}
function appXacThuc_(req) {
  var ten = String(req.ten || "").trim(), hs = ten ? appHsMap_()[ten] : null;
  if (!hs || !appStr_(hs["PIN"]) || appToken_(ten, appStr_(hs["PIN"])) !== String(req.token || "")) throw appLoi_("PHIEN_HET_HAN");
  if (!appStr_(hs["Thiết bị"]) && appDevHopLe_(req.dev)) { try { appGhiMay_(appHsMap_(), ten, req.dev); } catch (x) {} }   // ghi máy chính cho phiên cũ
  return appNguoi_(ten, hs);
}




// ---------- theo dõi thiết bị (không giới hạn, chỉ cảnh báo & đánh dấu check-in hộ) ----------
function appDevHopLe_(dev) { return /^[A-Za-z0-9-]{16,64}$/.test(String(dev || "")); }
function appChuTb_(hs, dev, tru) {
  if (!appDevHopLe_(dev)) return "";
  return Object.keys(hs).filter(function (n) { return n !== tru && appStr_(hs[n]["Thiết bị"]) === dev; })[0] || "";
}
/** Ghi máy chính cho tài khoản (máy đầu tiên dùng, chưa thuộc ai). Trả về tên chủ máy nếu máy là của người khác. */
function appGhiMay_(hs, ten, dev) {
  var h = hs[ten], chu = appChuTb_(hs, dev, ten);
  if (h && !chu && appDevHopLe_(dev) && !appStr_(h["Thiết bị"])) { appSua_("HS", h._row, { "Thiết bị": dev }); h["Thiết bị"] = dev; }
  return chu;
}
/** Nhãn "check-in bởi" để hiển thị. */
function appBoiNhan_(boi) {
  boi = appStr_(boi);
  if (!boi || boi === "GPS") return "";
  return /^Máy của /.test(boi) ? "máy của " + nick(boi.replace(/^Máy của /, ""), true) : nick(boi, true);
}




// ---------- API ----------




function laAppApi_(e) {
  if (e && e.parameter && e.parameter.api) return true;
  var c = e && e.postData && e.postData.contents;
  return !!c && /^\s*\{/.test(c) && /"api"\s*:/.test(c);
}




function appApi_(e) {
  var req = {};
  try { req = JSON.parse((e.postData && e.postData.contents) || "{}"); } catch (x) {}
  if (!req.api && e.parameter) req = Object.assign({}, e.parameter);
  try {
    var fn = APP_API[req.api];
    if (!fn) throw appLoi_("Không có chức năng " + req.api);
    try { appNapTeams_(); } catch (x) {}
    var me = fn.auth === false ? null : appXacThuc_(req);
    if (fn.quyen === "bcs" && !me.bcs) throw appLoi_("Chức năng dành cho Ban Cán sự");
    if (fn.quyen === "admin" && !me.admin) throw appLoi_("Chức năng dành cho Phụ trách Đội / Thủ quỹ");
    return jsonOut({ ok: true, data: fn.run(req, me) });
  } catch (err) {
    if (!err.userMsg) Logger.log("App lỗi: " + (err.stack || err));
    return jsonOut({ ok: false, error: err.userMsg || ("Lỗi hệ thống: " + (err.message || err)) });
  }
}




var APP_API = {
  ping: { auth: false, run: function () { return { app: "OCFC", gio: Date.now() }; } },




  danhSach: { auth: false, run: function () {
    var l = appKhoa_();
    try {
      var ds = docDanhSach(appSs_()), hs = appHsMap_(ds);
      return Object.keys(hs).filter(function (n) {
        var st = ds.info[n] ? ds.info[n].status : "";
        return !/^left$/i.test(st) && !appStr_(hs[n]["Ngày rời"]);
      }).sort(function (a, b) { return nick(a, true).localeCompare(nick(b, true), "vi"); })
        .map(function (n) { return { ten: n, nick: nick(n, true), coPin: !!appStr_(hs[n]["PIN"]) }; });
    } finally { l.releaseLock(); }
  } },




  dangNhap: { auth: false, run: function (req) {
    var ten = String(req.ten || "").trim(), pin = String(req.pin || "");
    if (!/^\d{4}$/.test(pin)) throw appLoi_("Mã PIN gồm đúng 4 chữ số");
    var cache = CacheService.getScriptCache(), ck = "pin_" + appHash_(ten).slice(0, 24), sai = +(cache.get(ck) || 0);
    if (sai >= 5) throw appLoi_("Nhập sai quá 5 lần. Thử lại sau 10 phút hoặc nhờ Thủ quỹ đặt lại PIN.");
    var l = appKhoa_();
    try {
      var hsAll = appHsMap_(), hs = hsAll[ten];
      if (!hs) throw appLoi_("Không thấy tên trong danh sách");
      var pf = appStr_(hs["PIN"]), moi = false;
      if (!pf) {
        if (String(req.pin2 || "") !== pin) throw appLoi_("Hai lần nhập PIN chưa khớp");
        var salt = Utilities.getUuid().slice(0, 8); pf = salt + ":" + appHash_(salt + pin);
        appSua_("HS", hs._row, { "PIN": pf }); moi = true;
      } else {
        var sp = pf.split(":");
        if (appHash_(sp[0] + pin) !== sp[1]) { cache.put(ck, String(sai + 1), 600); throw appLoi_("Sai mã PIN (còn " + (4 - sai) + " lần thử)"); }
      }
      cache.remove(ck);
      var chuMay = appGhiMay_(hsAll, ten, req.dev);
      return { ten: ten, token: appToken_(ten, pf), moi: moi,
        canhBao: chuMay ? "⚠️ Điện thoại này trước đó đã đăng nhập tài khoản " + nick(chuMay, true) + ". Check-in trên máy này sẽ ghi là check-in hộ." : "" };
    } finally { l.releaseLock(); }
  } },




  tongQuan: { run: function (req, me) {
    var ctx = appCtx_(), t = appTranHienTai_(), h = ctx.hs[me.ten];
    return {
      me: Object.assign(appHoSoView_(me.ten, h, ctx), { roles: me.roles, bcs: me.bcs, admin: me.admin, chuyenCan: appChuyenCan_(me.ten, h) }),
      tran: appXemTran_(t, me, ctx), vi: appVi_(me.ten, ctx),
      cauHinh: { vote: APP_VOTE, loi: Object.keys(APP_LOI).map(function (k2) { var L = APP_LOI[k2]; return { ma: k2, ten: L.ten, tien: L.tien, team: !!L.team, tuDong: !!L.tuDong }; }),
        san: APP_SAN, vaiTro: APP_BCS, teams: APP_TEAMS, link: APP_LINK, thuNghiem: APP_THU_NGHIEM }
    };
  } },




  tran: { run: function (req, me) { return appXemTran_(req.maTran ? appTranTheoMa_(req.maTran) : appTranHienTai_(), me); } },




  vote: { run: function (req, me) {
    var l = appKhoa_();
    try {
      var t = appTranTheoMa_(req.maTran), v = String(req.vote || "");
      if (t.trangThai !== "Mở" || (t.khoaVote && new Date() > appParse_(t.khoaVote))) throw appLoi_("Vote đã khóa lúc 21h hôm trước trận");
      if (!APP_VOTE[v]) throw appLoi_("Lựa chọn không hợp lệ");
      var phut = v === "DI_MUON" ? Math.min(120, parseInt(req.phut, 10) || 0) : "";
      if (v === "DI_MUON" && !phut) throw appLoi_("Ghi số phút dự kiến đến muộn");
      var lyDo = String(req.lyDo || "").trim().slice(0, 200);
      if (v === "NGHI" && !lyDo) throw appLoi_("Ghi lý do nghỉ");
      appGhiDd_(t.ma, me.ten, { "Vote": v, "Phút muộn": phut, "Lý do": lyDo, "Giờ vote": appFmt_(new Date(), "yyyy-MM-dd HH:mm:ss") });
    } finally { l.releaseLock(); }
    return appXemTran_(appTranTheoMa_(req.maTran), me);
  } },




  checkin: { run: function (req, me) {
    var t = appTranTheoMa_(req.maTran), now = new Date();
    if (t.trangThai === "Hủy") throw appLoi_("Trận này đã hủy");
    if (!t.coGps) throw appLoi_("Trận này chưa có tọa độ sân nên không check-in GPS. Báo Ban Cán sự điểm danh hộ.");
    if (t.ngay !== appFmt_(now, "yyyy-MM-dd")) throw appLoi_("Chỉ check-in được trong ngày thi đấu (" + appNgayVN_(t.ngay) + ")");
    if (now.getTime() < appParse_(t.ngay + " " + APP_GIO.moCheckin).getTime()) throw appLoi_("Check-in mở từ " + APP_GIO.moCheckin.slice(0, 5) + " đến " + APP_GIO.dongCheckin.slice(0, 5));
    if (now.getTime() > appParse_(t.ngay + " " + APP_GIO.dongCheckin).getTime()) throw appLoi_("Đã hết giờ check-in (đóng lúc " + APP_GIO.dongCheckin.slice(0, 5) + ")");
    var lat = Number(req.lat), lng = Number(req.lng), acc = Math.max(0, Number(req.acc) || 0);
    if (!isFinite(lat) || !isFinite(lng) || (!lat && !lng)) throw appLoi_("Không lấy được vị trí. Bật định vị (GPS) rồi thử lại.");
    var d = appKhoangCach_(lat, lng, t.lat, t.lng);
    if (d - Math.min(acc, 100) > t.banKinh) throw appLoi_("Bạn đang cách sân khoảng " + appM_(d) + ". Đến sân rồi bấm lại nhé.");
    var l = appKhoa_();
    try {
      var dev = appDevHopLe_(req.dev) ? String(req.dev) : "", dd = appDd_(t.ma), r = dd[me.ten], chu = "";
      if (dev) {   // máy chính của người khác, hoặc máy đã check-in cho người khác trận này → ghi là check-in hộ (vẫn cho phép)
        chu = appGhiMay_(appHsMap_(), me.ten, dev) ||
          Object.keys(dd).filter(function (n) { return n !== me.ten && appStr_(dd[n]["Thiết bị"]) === dev; })[0] || "";
      }
      if (!(r && appStr_(r["Check-in"], "yyyy-MM-dd HH:mm:ss")))
        appGhiDd_(t.ma, me.ten, { "Check-in": appFmt_(now, "yyyy-MM-dd HH:mm:ss"), "Khoảng cách (m)": Math.round(d), "Check-in bởi": chu ? "Máy của " + chu : "GPS", "Thiết bị": dev });
    } finally { l.releaseLock(); }
    var v = appXemTran_(t, me);
    if (chu) v.canhBao = "Đã check-in trên máy của " + nick(chu, true) + ", ghi nhận là check-in hộ.";
    return v;
  } },




  luuHoSo: { run: function (req, me) {
    var l = appKhoa_();
    try {
      var hs = appHsMap_(), h = hs[me.ten], o = {};
      ["Biệt danh", "SĐT", "Ngày sinh", "Size áo", "Số áo", "Vị trí đá", "Trình độ tự nhận"].forEach(function (c) { if (req[c] != null) o[c] = String(req[c]).trim().slice(0, 60); });
      if (o["Vị trí đá"]) { o["Vị trí đá"] = viTriChuan_(o["Vị trí đá"]); if (APP_VI_TRI.indexOf(o["Vị trí đá"]) === -1) throw appLoi_("Vị trí chưa đúng"); }
      if (o["Trình độ tự nhận"] && !(+o["Trình độ tự nhận"] >= 1 && +o["Trình độ tự nhận"] <= APP_MUC_MAX)) throw appLoi_("Trình độ từ 1 đến " + APP_MUC_MAX);
      if (o["SĐT"] && !/^[0-9+ .]{8,15}$/.test(o["SĐT"])) throw appLoi_("Số điện thoại chưa đúng");
      if (o["Ngày sinh"] && !/^\d{4}-\d{2}-\d{2}$/.test(o["Ngày sinh"])) throw appLoi_("Ngày sinh chưa đúng");
      if (o["Số áo"]) o["Số áo"] = appKiemSoAo_(hs, me.ten, o["Số áo"]);
      appSua_("HS", h._row, o);
    } finally { l.releaseLock(); }
    var ctx = appCtx_();
    return appHoSoView_(me.ten, ctx.hs[me.ten], ctx);
  } },




  /** Ảnh đại diện: thành viên tự đổi ảnh mình; admin đổi hộ người khác (req.ten2). */
  luuAnhDaiDien: { run: function (req, me) {
    var ten = me.ten;
    if (req.ten2 && req.ten2 !== me.ten) { if (!me.admin) throw appLoi_("Chỉ quản trị mới đổi ảnh hộ người khác"); ten = String(req.ten2); }
    if (!req.anh) throw appLoi_("Chưa chọn ảnh");
    var l = appKhoa_();
    try {
      var hs = appHsMap_(), h = hs[ten]; if (!h) throw appLoi_("Không thấy " + ten + " trong HỒ SƠ");
      var cu = appStr_(h["Ảnh đại diện"]);
      var id = appLuuAnhDaiDien_(req.anh, appAscii_(ten).replace(/ /g, "_"));
      appSua_("HS", h._row, { "Ảnh đại diện": id });
      if (cu) { try { DriveApp.getFileById(cu).setTrashed(true); } catch (x) {} }
      return { id: id };
    } finally { l.releaseLock(); }
  } },

  doiPin: { run: function (req, me) {
    var l = appKhoa_();
    try {
      var h = appHsMap_()[me.ten], sp = appStr_(h["PIN"]).split(":");
      if (appHash_(sp[0] + String(req.pinCu || "")) !== sp[1]) throw appLoi_("Mã PIN cũ chưa đúng");
      if (!/^\d{4}$/.test(String(req.pinMoi || ""))) throw appLoi_("Mã PIN mới gồm 4 chữ số");
      var salt = Utilities.getUuid().slice(0, 8), pf = salt + ":" + appHash_(salt + req.pinMoi);
      appSua_("HS", h._row, { "PIN": pf });
      return { token: appToken_(me.ten, pf) };
    } finally { l.releaseLock(); }
  } },




  ghiLoi: { quyen: "bcs", run: function (req, me) {
    var t = appTranTheoMa_(req.maTran), L = APP_LOI[req.maLoi], doi = String(req.doiTuong || "").trim();
    if (!L) throw appLoi_("Chọn lỗi vi phạm");
    if (L.team) { doi = appTeam_(doi); if (APP_TEAMS.indexOf(doi) === -1) throw appLoi_("Thẻ vàng, thẻ đỏ ghi cho " + APP_TEAMS.join(" hoặc ")); }
    else if (!docDanhSach(appSs_()).info[doi]) throw appLoi_("Chọn thành viên vi phạm");
    var anh = req.anh ? appLuuAnh_(req.anh, t.ma + "_" + appAscii_(doi).replace(/ /g, "") + "_" + req.maLoi) : "";
    var l = appKhoa_();
    try {
      var ma = "VP" + appFmt_(new Date(), "yyMMddHHmmss") + Math.floor(10 + Math.random() * 90);
      appThem_("VP", { "Mã": ma, "Mã trận": t.ma, "Ngày": t.ngay, "Đối tượng": doi, "Mã lỗi": req.maLoi, "Lỗi": L.ten, "Số tiền": L.tien,
        "Nguồn": "Ghi tay", "Ảnh": anh, "Người ghi": me.ten, "Trạng thái": L.team ? "Team – chia cuối mùa" : "Chờ chốt",
        "Ghi chú": String(req.ghiChu || "").slice(0, 200) });
      if (t.trangThai === "Đã chốt" && !L.team) appDayLenSaoDo_(t, appVpTran_(t.ma).filter(function (r) { return appStr_(r["Mã"]) === ma; }));
    } finally { l.releaseLock(); }
    return appDsLoi_(appVpTran_(t.ma));
  } },




  huyLoi: { quyen: "bcs", run: function (req, me) {
    var l = appKhoa_(), r;
    try {
      r = appDoc_("VP").filter(function (x) { return appStr_(x["Mã"]) === String(req.ma); })[0];
      if (!r) throw appLoi_("Không thấy lỗi " + req.ma);
      if (appStr_(r["Trạng thái"]) !== "Chờ chốt" && appStr_(r["Trạng thái"]) !== "Team – chia cuối mùa")
        throw appLoi_("Lỗi đã vào sổ SAO ĐỎ, sửa trực tiếp trên trang tính");
      appSua_("VP", r._row, { "Trạng thái": "Hủy", "Ghi chú": (appStr_(r["Ghi chú"]) + " · Hủy bởi " + me.ten).replace(/^ · /, "") });
    } finally { l.releaseLock(); }
    return appDsLoi_(appVpTran_(appStr_(r["Mã trận"])));
  } },




  checkinHo: { quyen: "bcs", run: function (req, me) {
    var t = appTranTheoMa_(req.maTran), ten2 = String(req.ten2 || "").trim();
    if (t.ngay !== appFmt_(new Date(), "yyyy-MM-dd")) throw appLoi_("Chỉ check-in hộ trong ngày thi đấu");
    if (Date.now() < appParse_(t.ngay + " " + APP_GIO.moCheckin).getTime()) throw appLoi_("Check-in mở từ " + APP_GIO.moCheckin.slice(0, 5));
    if (t.trangThai === "Đã chốt") throw appLoi_("Trận đã chốt");
    if (!appHsMap_()[ten2]) throw appLoi_("Chọn thành viên");
    var l = appKhoa_();
    try {
      var r = appDd_(t.ma)[ten2];
      if (r && appStr_(r["Check-in"], "yyyy-MM-dd HH:mm:ss")) throw appLoi_(nick(ten2, true) + " đã check-in rồi");
      appGhiDd_(t.ma, ten2, { "Check-in": appFmt_(new Date(), "yyyy-MM-dd HH:mm:ss"), "Check-in bởi": me.ten });
    } finally { l.releaseLock(); }
    return appXemTran_(t, me);
  } },




  suaTran: { quyen: "admin", run: function (req, me) {
    var t = appTranTheoMa_(req.maTran), o = {};
    if (req.ao1 != null) o["Áo Team 1"] = String(req.ao1).slice(0, 30);
    if (req.ao2 != null) o["Áo Team 2"] = String(req.ao2).slice(0, 30);
    if (req.ghiChu != null) o["Ghi chú"] = String(req.ghiChu).slice(0, 200);
    if (req.trangThai) { if (["Mở", "Khóa", "Hủy"].indexOf(req.trangThai) === -1) throw appLoi_("Trạng thái không hợp lệ"); o["Trạng thái"] = req.trangThai; }
    if (req.macDinh) { var p = PropertiesService.getScriptProperties(); if (req.ao1) p.setProperty("APP_AO1", req.ao1); if (req.ao2) p.setProperty("APP_AO2", req.ao2); }
    appSua_("TRAN", t.row, o);
    return appXemTran_(appTranTheoMa_(t.ma), me);
  } },




  taoTran: { quyen: "admin", run: function (req, me) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(req.ngay || ""))) throw appLoi_("Chọn ngày thi đấu");
    return appXemTran_(appTaoTran_(req.ngay), me);
  } },




  chotTran: { quyen: "admin", run: function (req, me) {
    var t = appTranTheoMa_(req.maTran);
    if (t.trangThai === "Đã chốt") throw appLoi_("Trận đã chốt rồi");
    if (t.trangThai === "Hủy") throw appLoi_("Trận đã hủy");
    appChotTran_(t, me.ten);
    return appXemTran_(appTranTheoMa_(t.ma), me);
  } },




  /** File PDF danh sách đăng ký thi đấu (ảnh 3x4 + họ tên, ngày sinh, số áo, vị trí). Trả về link PDF. */
  inDanhSachGiai: { quyen: "admin", run: function () { return appPdfDangKy_(); } },

  thanhVien: { quyen: "admin", run: function () {
    var ctx = appCtx_();
    var chon = appChonDangKy_();
    return Object.keys(ctx.hs).sort(function (a, b) { return a.localeCompare(b, "vi"); })
      .map(function (n) { var o = appHoSoView_(n, ctx.hs[n], ctx, true); if (chon) o.dangKy = !!chon[n]; return o; });
  } },




  suaThanhVien: { quyen: "admin", run: function (req, me) {
    var ten2 = String(req.ten2 || "").trim(), l = appKhoa_();
    try {
      var hs = appHsMap_(), h = hs[ten2], o = {};
      if (!h) throw appLoi_("Không thấy " + ten2);
      ["Vai trò", "Team", "Ngày vào", "Ngày rời", "Nghỉ từ", "Nghỉ đến", "Ghi chú", "Số áo", "Biệt danh", "SĐT", "Ngày sinh", "Size áo"]
        .forEach(function (c) { if (req[c] != null) o[c] = String(req[c]).trim().slice(0, 120); });
      if (o["Số áo"]) o["Số áo"] = appKiemSoAo_(hs, ten2, o["Số áo"]);
      if (req.datLaiPin) o["PIN"] = "";
      if (req.goThietBi) o["Thiết bị"] = "";
      appSua_("HS", h._row, o);
      if (req["Vị trí đá"] != null) {
        var vtm = viTriChuan_(req["Vị trí đá"]); if (req["Vị trí đá"] && !vtm) throw appLoi_("Vị trí chưa đúng");
        appSua_("HS", h._row, { "Vị trí đá": vtm });
      }
      if (req.type || req.trangThai != null) {
        if (req.type && TYPE_LIST.indexOf(req.type) === -1) throw appLoi_("Type không hợp lệ");
        if (req.trangThai && ["Active", "Inactive", "Left"].indexOf(req.trangThai) === -1) throw appLoi_("Trạng thái không hợp lệ");
        var info = docDanhSach(appSs_()).info[ten2], sh2 = appSs_().getSheetByName(ROSTER_SHEET);
        if (info) {
          var typeMoi = req.type || info.type;
          if (req.type) sh2.getRange(info.row, COL_POS).setValue(req.type);
          // Guest không có trạng thái; Player/Stu mặc định Active
          sh2.getRange(info.row, COL_STATUS).setValue(typeMoi === "Guest" ? "" : (req.trangThai || info.rawStatus || "Active"));
          appCapNhatSiSo_();
        }
      }
    } finally { l.releaseLock(); }
    var ctx = appCtx_();
    return appHoSoView_(ten2, ctx.hs[ten2], ctx, true);
  } }
};




/** Số áo không trùng: "08" = "8"; bỏ qua người đã rời đội (Ngày rời hoặc Left trên tab 2026). Trả về số đã chuẩn hóa. */
function appKiemSoAo_(hs, ten, so) {
  so = String(so).trim();
  if (!/^\d{1,3}$/.test(so)) throw appLoi_("Số áo là số từ 0 đến 999");
  so = String(+so);
  appSoAoDung_(hs).forEach(function (x) { if (x.ten !== ten && x.so === so) throw appLoi_("Số áo " + so + " đang là của " + x.nick + ". Chọn số khác nhé"); });
  return so;
}
/** Danh sách số áo đang dùng (người còn sinh hoạt). */
function appSoAoDung_(hs) {
  hs = hs || appHsMap_(); var info = docDanhSach(appSs_()).info;
  return Object.keys(hs).filter(function (n) { return appStr_(hs[n]["Số áo"]) !== "" && !appStr_(hs[n]["Ngày rời"]) && !(info[n] && /^left$/i.test(info[n].status)); })
    .map(function (n) { return { ten: n, nick: nick(n, true), so: String(+appStr_(hs[n]["Số áo"])) }; });
}




/** Lưu ảnh vi phạm (base64 JPEG) vào thư mục Drive riêng, không chia sẻ công khai. */
function appLuuAnh_(b64, ten) {
  var data = String(b64).replace(/^data:image\/\w+;base64,/, "");
  if (data.length > 8 * 1024 * 1024) throw appLoi_("Ảnh quá lớn");
  var f = appThuMucAnh_().createFile(Utilities.newBlob(Utilities.base64Decode(data), "image/jpeg", ten + ".jpg"));
  return f.getUrl();
}
/** Ảnh đại diện (JPEG) → thư mục "Ảnh đại diện (App CLB)", ai có link mới xem được (để app hiện ảnh). Trả về ID file. */
function appLuuAnhDaiDien_(b64, ten) {
  var data = String(b64).replace(/^data:image\/\w+;base64,/, "");
  if (data.length > 4 * 1024 * 1024) throw appLoi_("Ảnh quá lớn");
  var p = PropertiesService.getScriptProperties(), fid = p.getProperty("APP_AVATAR_FOLDER"), folder = null;
  if (fid) { try { folder = DriveApp.getFolderById(fid); } catch (x) {} }
  if (!folder) { folder = DriveApp.getFolderById(REPORT_FOLDER_ID).createFolder("Ảnh đại diện (App CLB)"); p.setProperty("APP_AVATAR_FOLDER", folder.getId()); }
  var f = folder.createFile(Utilities.newBlob(Utilities.base64Decode(data), "image/jpeg", ten + "_" + appFmt_(new Date(), "yyyyMMddHHmmss") + ".jpg"));
  f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return f.getId();
}
function appThuMucAnh_() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty("APP_PHOTO_FOLDER");
  if (id) { try { return DriveApp.getFolderById(id); } catch (x) {} }
  var f = DriveApp.getFolderById(REPORT_FOLDER_ID).createFolder("Ảnh vi phạm (App CLB)");
  p.setProperty("APP_PHOTO_FOLDER", f.getId());
  return f;
}




/** Cập nhật sĩ số trên T[tháng]-THU CHI theo trạng thái tab 2026 (bỏ qua ô công thức). */
function appCapNhatSiSo_() {
  var ss = appSs_(), m = +appFmt_(new Date(), "M"), tc = tabThang(ss, m, "THU CHI"); if (!tc) return;
  var info = docDanhSach(ss).info, dem = { all: 0, a: 0, i: 0, l: 0, chua: 0 };
  var dq = dauQuy_(m), thangQuy = dq <= m ? dq : m;   // ô tích của quý đang chạy
  Object.keys(info).forEach(function (n) {
    var s = info[n].status.toLowerCase(); if (s === "guest") return; dem.all++;
    if (s === "left") dem.l++; else if (s === "inactive") dem.i++;
    else if (s === "active" || s === "a") { dem.a++; if (!info[n].paid[thangQuy - 1]) dem.chua++; }
    // Type Guest (v21): không tính vào sĩ số / Đang sinh hoạt / Chưa góp quỹ
  });
  var v = tc.getRange(1, 1, 20, 20).getValues();
  [["Sĩ số", dem.all], ["Đã rời đội", dem.l], ["Tạm nghỉ", dem.i], ["Đang sinh hoạt", dem.a], ["Chưa góp quỹ", dem.chua]].forEach(function (x) {
    var pos = timO(v, x[0]); if (!pos) return;
    var c = tc.getRange(pos.r + 1, pos.c + 2); if (!c.getFormula()) c.setValue(x[1]);
  });
}




// ---------- lỗi tự động & đẩy vào SAO ĐỎ ----------




function appThemLoiTuDong_(t, ten, maLoi, vp) {
  var co = vp.some(function (r) { return appStr_(r["Đối tượng"]) === ten && appStr_(r["Mã lỗi"]) === maLoi && appStr_(r["Trạng thái"]) !== "Hủy"; });
  if (co) return false;
  var L = APP_LOI[maLoi], row = { "Mã": "VP" + appFmt_(new Date(), "yyMMddHHmmss") + Math.floor(10 + Math.random() * 90), "Mã trận": t.ma, "Ngày": t.ngay,
    "Đối tượng": ten, "Mã lỗi": maLoi, "Lỗi": L.ten, "Số tiền": L.tien, "Nguồn": "Tự động", "Người ghi": "App", "Trạng thái": "Chờ chốt" };
  appThem_("VP", row);
  vp.push(row);
  return true;
}




/** Khóa vote: ai phải vote mà chưa vote → lỗi Không vote (chờ chốt). Trả về danh sách tên. */
function appApDungKhoaVote_(t) {
  var ctx = appCtx_(), dd = appDd_(t.ma), vp = appVpTran_(t.ma), chua = [];
  (t.noiBo ? appCanVote_(ctx.ds, ctx.hs, t.ngay) : []).forEach(function (n) {
    if (!dd[n] || !appStr_(dd[n]["Vote"])) { chua.push(n); appThemLoiTuDong_(t, n, "KHONG_VOTE", vp); }
  });
  appSua_("TRAN", t.row, { "Trạng thái": "Khóa" });
  return { chua: chua, ctx: ctx, dd: dd };
}




/** Chốt trận: đối chiếu vote với check-in, ghi lỗi, đẩy toàn bộ lỗi chờ chốt vào SAO ĐỎ, báo Zalo. */
function appChotTran_(t, nguoi) {
  var l = appKhoa_(), tom = { muon: [], vang: [], khongVote: [], nghiCoMat: [], khac: [], loiGhi: [], ho: [] }, coMat = appDemTeam_();
  try {
    if (t.trangThai === "Mở") appApDungKhoaVote_(t);
    var ctx = appCtx_(), dd = appDd_(t.ma), vp = appVpTran_(t.ma), can = t.noiBo ? appCanVote_(ctx.ds, ctx.hs, t.ngay) : [];
    var ten = can.slice(); Object.keys(dd).forEach(function (n) { if (ten.indexOf(n) === -1) ten.push(n); });
    ten.forEach(function (n) {
      var r = dd[n] || {}, v = appStr_(r["Vote"]), ci = appStr_(r["Check-in"], "yyyy-MM-dd HH:mm:ss");
      if (t.noiBo) {   // lỗi vote/check-in tự động chỉ áp dụng trận nội bộ hằng tuần
        if (can.indexOf(n) !== -1 && !v) appThemLoiTuDong_(t, n, "KHONG_VOTE", vp);
        if ((v === "DUNG_GIO" || v === "DI_MUON") && !ci) appThemLoiTuDong_(t, n, "VOTE_VANG", vp);
        if (v === "NGHI" && ci) appThemLoiTuDong_(t, n, "VOTE_NGHI_CO_MAT", vp);
        if (ci && ci.slice(11, 19) > t.hanCheckin) appThemLoiTuDong_(t, n, "DI_MUON", vp);
      }
      var boi = appStr_(r["Check-in bởi"]);
      if (ci && appBoiNhan_(boi)) tom.ho.push(nick(n, true) + " (" + (/^Máy của /.test(boi) ? "" : "bởi ") + appBoiNhan_(boi) + ")");
      if (ci && t.noiBo) { var tm = appTeam_(appStr_((ctx.hs[n] || {})["Team"])); coMat[coMat[tm] != null ? tm : ""]++; }
      else if (ci) coMat[""]++;
    });
    vp = appVpTran_(t.ma);
    var cho = vp.filter(function (r) { return appStr_(r["Trạng thái"]) === "Chờ chốt"; });
    tom.loiGhi = appDayLenSaoDo_(t, cho);
    vp = appVpTran_(t.ma);
    vp.forEach(function (r) {
      var st = appStr_(r["Trạng thái"]), n = appStr_(r["Đối tượng"]), ml = appStr_(r["Mã lỗi"]);
      if (st === "Hủy") return;
      var key = { DI_MUON: "muon", VOTE_VANG: "vang", KHONG_VOTE: "khongVote", VOTE_NGHI_CO_MAT: "nghiCoMat" }[ml];
      if (key) tom[key].push(nick(n, true));
      else tom.khac.push((APP_TEAMS.indexOf(n) !== -1 ? n : nick(n, true)) + " (" + appStr_(r["Lỗi"]).toLowerCase() + ")");
    });
    appSua_("TRAN", t.row, { "Trạng thái": "Đã chốt", "Ghi chú": (t.ghiChu ? t.ghiChu + " · " : "") + "Chốt " + appFmt_(new Date(), "dd/MM HH:mm") + (nguoi ? " bởi " + nguoi : " tự động") });
  } finally { l.releaseLock(); }




  var tong = Object.keys(coMat).reduce(function (a, x) { return a + coMat[x]; }, 0);
  var coMatKhoi = ["✅ Có mặt: " + tong + " ae", APP_TEAMS.some(function (x) { return coMat[x]; }) ? "👕 " + APP_TEAMS.map(function (x) { return x + ": " + coMat[x]; }).join(" · ") : "",
    tom.ho.length ? "🤝 Check-in hộ: " + tom.ho.join(", ") : ""];
  var soLoi = tom.muon.length + tom.vang.length + tom.khongVote.length + tom.nghiCoMat.length + tom.khac.length, msg;
  if (APP_THU_NGHIEM) {
    msg = tin_("📋 CHỐT ĐIỂM DANH " + appTenTran_(t).toUpperCase() + TN_(), [coMatKhoi,
      ["📊 Thống kê lỗi (chạy thử):", "⏰ Đi muộn: " + tom.muon.length + " · 🫥 Vote đi mà vắng: " + tom.vang.length,
       "🙈 Không vote: " + tom.khongVote.length + " · 🔄 Vote nghỉ mà tới: " + tom.nghiCoMat.length + " · 📸 Lỗi khác: " + tom.khac.length],
      "🧪 Đang chạy thử: chưa ghi sổ Sao đỏ, chưa tính phạt.", APP_LINK ? "👉 Chi tiết trong app: " + APP_LINK : ""]);
  } else {
    msg = tin_("📋 CHỐT ĐIỂM DANH " + appTenTran_(t).toUpperCase(), [coMatKhoi,
      [tom.muon.length ? "⏰ Đi muộn (50k): " + tom.muon.join(", ") : "", tom.vang.length ? "🫥 Vote đi mà vắng (50k): " + tom.vang.join(", ") : "",
       tom.khongVote.length ? "🙈 Không vote (50k): " + tom.khongVote.join(", ") : "", tom.nghiCoMat.length ? "🔄 Vote nghỉ mà vẫn tới (50k): " + tom.nghiCoMat.join(", ") : "",
       tom.khac.length ? "📸 Lỗi khác: " + tom.khac.join(", ") : ""],
      appXoay_(soLoi ? CAU_CHOT_DD_CO_LOI : CAU_CHOT_DD_SACH, t.ngay, 3), APP_LINK ? "👉 " + APP_LINK : ""]);
  }
  try { guiNhomPhu_(msg); } catch (x) { Logger.log(x); }
  if (tom.loiGhi.length) {
    try { MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "🟡 [APP OCFC] Lỗi chưa vào được SAO ĐỎ", tom.loiGhi.join("\n")); } catch (x) {}
  }
  return tom;
}




/** Ghi các lỗi (dòng VI PHẠM) vào SAO ĐỎ tháng của trận, cột tuần V = ceil(ngày/7). Trả về các lỗi không ghi được. */
function appDayLenSaoDo_(t, rows) {
  if (APP_THU_NGHIEM) {   // giai đoạn thử nghiệm: không ghi vào sổ, không tính phạt
    rows.forEach(function (r) { if (r._row) appSua_("VP", r._row, { "Trạng thái": "Thử nghiệm – không tính" }); });
    return [];
  }
  var ss = appSs_(), m = +t.ngay.slice(5, 7), day = +t.ngay.slice(8, 10), loi = [];
  var sd = tabThang(ss, m, "SAO ĐỎ");
  var v = sd ? sd.getDataRange().getValues() : [], h = sd ? timO(v, "HỌ VÀ TÊN") : null, cot = {}, dong = {};
  if (h) {
    (v[h.r] || []).forEach(function (x, c) { var mm = String(x).trim().match(/^V(\d)$/i); if (mm) cot[+mm[1]] = c + 1; });
    for (var r = h.r + 2; r < v.length; r++) { var n = String(v[r][h.c]).trim(); if (n) dong[n] = r + 1; }
  }
  var maxV = Math.max.apply(null, Object.keys(cot).map(Number).concat([1])), w = Math.min(Math.ceil(day / 7), maxV);
  rows.forEach(function (r) {
    var n = appStr_(r["Đối tượng"]), L = APP_LOI[appStr_(r["Mã lỗi"])], tien = Number(r["Số tiền"]) || (L ? L.tien : 0);
    var st;
    if (!sd || !h) st = "Lỗi: chưa có tab T" + m + "-SAO ĐỎ";
    else if (!dong[n]) st = "Lỗi: chưa có dòng " + n + " trên SAO ĐỎ";
    else if (!cot[w] && !cot[1]) st = "Lỗi: không thấy cột tuần trên SAO ĐỎ";
    else {
      var c = cot[w] || cot[1];
      if (!tien) st = "Ghi nhận – không phạt (0đ)";          // OCFC: lỗi thi đấu / thẻ không thu tiền
      else {
        themLoi_(sd.getRange(dong[n], c), Math.round(tien / 50000));   // mọi lỗi nội quy 50k/lỗi → cột NQ
        try { sd.showRows(dong[n]); } catch (x) {}
        st = "Đã ghi SAO ĐỎ";
      }
    }
    if (r._row) appSua_("VP", r._row, { "Trạng thái": st });
    if (st.indexOf("Lỗi") === 0) loi.push(n + " – " + appStr_(r["Lỗi"]) + ": " + st);
  });
  return loi;
}




// ---------- lịch tự động ----------




function appCaiLich() {
  var ten = ["appMoVoteTuan", "appNhacVote", "appKhoaVote", "appChotTranTuDong", "appNhacNo", "appBaoHanChe", "appBaoCheckin"];
  ScriptApp.getProjectTriggers().forEach(function (t) { if (ten.indexOf(t.getHandlerFunction()) !== -1) ScriptApp.deleteTrigger(t); });
  var W = ScriptApp.WeekDay;
  ScriptApp.newTrigger("appMoVoteTuan").timeBased().onWeekDay(W.MONDAY).atHour(10).nearMinute(5).inTimezone(TZ).create();
  ScriptApp.newTrigger("appNhacVote").timeBased().onWeekDay(W.SATURDAY).atHour(12).nearMinute(0).inTimezone(TZ).create();
  ScriptApp.newTrigger("appNhacVote").timeBased().onWeekDay(W.SATURDAY).atHour(20).nearMinute(0).inTimezone(TZ).create();
  ScriptApp.newTrigger("appKhoaVote").timeBased().onWeekDay(W.SATURDAY).atHour(21).nearMinute(20).inTimezone(TZ).create();
  ScriptApp.newTrigger("appBaoHanChe").timeBased().onWeekDay(W.SUNDAY).atHour(12).nearMinute(5).inTimezone(TZ).create();
  ScriptApp.newTrigger("appBaoCheckin").timeBased().onWeekDay(W.SUNDAY).atHour(13).nearMinute(55).inTimezone(TZ).create();
  ScriptApp.newTrigger("appChotTranTuDong").timeBased().onWeekDay(W.SUNDAY).atHour(19).nearMinute(0).inTimezone(TZ).create();
  ScriptApp.newTrigger("appNhacNo").timeBased().everyDays(1).atHour(9).nearMinute(0).inTimezone(TZ).create();
  Logger.log("Đã đặt lịch app (OCFC đá Chủ nhật): T2 10h mở vote · T7 12h, 20h nhắc vote · T7 21h khóa vote · CN 12h05 hạn chế · CN 13h55 check-in · CN 19h chốt trận · 9h nhắc nợ.");
}




var CAU_MO_VOTE = [
  "Cổng đăng ký ra sân tuần này chính thức mở, ae vào điểm danh sớm cho nóng! 🔥",
  "Thứ 3 rồi, lên kèo cuối tuần thôi ae ơi! Vào chốt suất đá chính kẻo quên 😎",
  "Trái bóng lại sắp lăn, ae vào báo quân số để Đội trưởng còn xếp đội hình nhé ⚽",
  "Tuần mới khí thế mới, mời cả đội vào bấm vote cho xôm tụ nào! 🙌",
  "Cổng vote đã mở, ae tranh thủ bấm ngay mất 3 giây thôi, để lâu lại quên mất 👌"
];
var CAU_NHAC_VOTE_12H = [
  "Nghỉ trưa tranh thủ bấm cái vote chiều mai ra sân ae ơi, còn tới tối nay thôi đó 😉",
  "Điểm danh nhẹ buổi trưa, vẫn còn mấy gương mặt chưa thấy tăm hơi đâu nè 👇",
  "Cơm nước xong xuôi thì vào app chốt kèo đá bóng cuối tuần nha ae 🍚⚽",
  "Nhắc nhẹ buổi trưa: đừng để tới tối mải nhậu lại quên bấm vote nhé 😂",
  "Đội trưởng đang ngóng quân số, ae chưa vote vào bấm cái cho yên tâm nào!"
];
var CAU_NHAC_VOTE_20H = [
  "🚨 Còn đúng 1 tiếng nữa khóa sổ rồi! Mấy ông em chưa vote vào bấm gấp đi nào!",
  "21h chốt hạ rồi ae ơi, bấm nhanh kẻo Sao đỏ lại có cớ ghi sổ bây giờ 😅",
  "Tiếng chuông 20h vang lên, những cái tên dưới đây mau mau lộ diện nhé 👇",
  "Đừng để 1 cú click chuột làm rơi mất 50k tiền bia ae ơi, vote lẹ! 🍻",
  "Gấp lắm rồi, chỉ còn 60 phút cuối cùng để điểm danh trận ngày mai thôi ⏰"
];
var CAU_KHOA_VOTE = [
  "Quân số đã chốt, mai ae nhớ mang đúng màu áo và ra sân đúng giờ nhé! 🔥",
  "Kèo đã lên nòng, chúc cả đội ngủ ngon lấy sức mai chiến hết mình ⚽",
  "Chốt sổ! Hẹn gặp tất cả anh em trên thảm cỏ chiều mai nha 💪",
  "Đội hình quá đẹp, mai cứ thế mà bung lụa thôi ae ơi 😎",
  "Sổ vote đã đóng, mai ae ra sân đúng giờ kẻo lại góp quỹ cho Sao đỏ nhé 😂"
];
var CAU_CHOT_DD_CO_LOI = [
  "🧾 Đã vào sổ Sao đỏ, ae có tên trên đây nộp phạt bằng mã QR trong app cho nhẹ người nha 😁",
  "💸 Sao đỏ đã chốt đơn, mời các đồng chí tự giác ting ting vào quỹ nước uống của đội 😂",
  "🚩 Danh sách đóng góp cho quỹ liên hoan cuối mùa đã được cập nhật, quét QR thôi ae!",
  "😅 Lỗi thì đã ghi, ae thanh toán sớm để tuần sau ra sân không bị ngồi hiệp 1 nhé!",
  "📲 Mọi thứ đã minh bạch trên app, ae có tên tranh thủ giải quyết gọn lẹ nha 👌"
];
var CAU_CHOT_DD_SACH = [
  "👏 Không một ai dính lỗi, kỷ luật thép thế này Sao đỏ thất nghiệp mất thôi!",
  "🏆 100% chuẩn chỉ! Cả đội hôm nay ngoan như cún, đỉnh của chóp 🔥",
  "😇 Sổ Sao đỏ trắng tinh không tì vết, tự hào về anh em quá!",
  "🎉 Không tốn một xu tiền phạt nào, tiền đó để ra quán làm vài vại bia cho mát ae ơi 🍻",
  "💯 Tuyệt đối điện ảnh! Cả đội giữ vững phong độ kỷ luật này nhé 💪"
];
var CAU_BOC_THAM = [
  "🔥 Duyên nợ đã an bài! Nhìn hai đội hình này thì kèo tới căng đét đèn đẹt rồi ae ơi!",
  "⚔️ Anh em trên bến dưới thuyền, ra sân là đối thủ! Team nào thua nhớ chuẩn bị tinh thần mời nước nhé 😂",
  "🏆 Cân tài cân sức thế này thì chức vô địch chắc phải đợi tới vòng cuối mới ngã ngũ đây!",
  "😎 Đội hình trong mơ đã lộ diện, hai Đội trưởng mau họp kín lên chiến thuật đi là vừa!",
  "⚽ Gặp nhau trên sân không nể nang, hết trận lại khoác vai ra quán bia nha ae 🍻"
];
var CAU_CHIA_THE = [
  "😂 Một người ăn thẻ cả team cùng vui! Mùa sau ae đá hiền lại chút cho đỡ tốn tiền nhé!",
  "💸 Bảng giá sưu tầm thẻ vàng thẻ đỏ của mùa giải đã chốt, mời hai team tự giác ting ting!",
  "🤝 Tình đồng đội thể hiện rõ nhất ở lúc chia nhau trả tiền thẻ thế này đây 🤣",
  "🏆 Đá máu lửa thì khó tránh thẻ, ae thanh toán gọn gàng để chốt sổ liên hoan cuối mùa nào 🍻",
  "😅 Nhìn số thẻ mà xót ví thay cho anh em, thôi coi như đóng góp quỹ liên hoan vậy!"
];
var CAU_KET_NOI_BOT = [
  "🤖 Trợ lý ảo của Ocean City FC chính thức nhận việc! Từ nay tiền vào ra, điểm danh hay sổ nợ đều được báo tự động tại đây nha ae!",
  "👋 Xin chào cả đội! Bot quỹ đã kết nối thành công, sẵn sàng đồng hành cùng ae từ sân cỏ tới bàn nhậu ⚽🍻",
  "🚀 Hệ thống tự động hóa của Ocean City FC đã kích hoạt! Minh bạch từng đồng, nhắc lịch từng trận, ae cứ yên tâm ra sân nhé!",
  "😎 Bot đã vào nhóm! Ae đóng quỹ hay dính thẻ cứ chuẩn bị tinh thần lên sóng tự động nha 😂",
  "✅ Kết nối hoàn tất! Mọi biến động số dư BIDV và lịch thi đấu sẽ được cập nhật real-time ngay tại đây 👌"
];
var CAU_LOI_BOT = [
  "⚠️ Bot vừa bị chuột rút nhẹ khi xử lý dữ liệu, Thủ quỹ kiểm tra email để xử lý thủ công giúp nhé!",
  "🛠️ Hệ thống đang hơi quá tải một chút, nhờ Thủ quỹ check email xem chi tiết lỗi nha!",
  "😅 Bot vừa vấp bóng ngã nhẹ, chưa cập nhật được thông báo mới nhất – Thủ quỹ ngó email kiểm tra giúp nhé!",
  "🚨 Có trục trặc nhỏ ở khâu đồng bộ dữ liệu, Thủ quỹ check hòm thư để xử lý kịp thời nha!",
  "🤖 Bot xin tạm nghỉ ít phút để bảo trì, chi tiết lỗi đã được gửi thẳng vào email của Thủ quỹ rồi ạ!"
];
/** Thử nghiệm: bỏ các câu nhắc tiền phạt 50k. */
function appCauTN_(arr) { return APP_THU_NGHIEM ? arr.filter(function (x) { return !/50k/.test(x); }) : arr; }




var TN_ = function () { return APP_THU_NGHIEM ? " · THỬ NGHIỆM" : ""; };
/** T2 10h: tạo trận Chủ nhật tuần này và báo nhóm. */
function appMoVoteTuan() {
  var now = new Date(), dow = +appFmt_(now, "u") % 7, them = (7 - dow) % 7;   // OCFC: trận Chủ nhật
  var ngay = appFmt_(new Date(now.getTime() + them * 86400000), "yyyy-MM-dd");
  appNapTeams_();
  var coSan = appDsTran_().filter(function (x) { return x.ngay === ngay && x.trangThai !== "Hủy"; }).sort(function (a, b) { return (b.noiBo ? 1 : 0) - (a.noiBo ? 1 : 0); })[0];
  var t = coSan || appTaoTran_(ngay);
  if (t.trangThai !== "Mở") return;
  guiNhomPhu_(tin_("⚽ MỞ VOTE " + appTenTran_(t).toUpperCase() + TN_(), [
    appXoay_(CAU_MO_VOTE, t.ngay),
    [t.ao1 || t.ao2 ? "👕 " + APP_TEAMS[0] + ": áo " + (t.ao1 || "?") + " · " + APP_TEAMS[1] + ": áo " + (t.ao2 || "?") : "",
     "🔒 Khóa vote: 21h thứ 7", APP_THU_NGHIEM ? "🧪 Đang chạy thử: chưa tính phạt" : "💸 Quá giờ chưa vote: 50k"],
    APP_LINK ? "👉 Vote tại: " + APP_LINK : ""]));
}




/** T7 12h, 20h: nhắc ai chưa vote. */
function appNhacVote() {
  appNapTeams_();
  var t = appTranHienTai_(); if (!t || t.trangThai !== "Mở" || !t.noiBo) return;
  var conGio = appParse_(t.khoaVote).getTime() - Date.now();
  if (conGio < 0 || conGio > 36 * 3600000) return;
  var ctx = appCtx_(), dd = appDd_(t.ma);
  var chua = appCanVote_(ctx.ds, ctx.hs, t.ngay).filter(function (n) { return !dd[n] || !appStr_(dd[n]["Vote"]); }).map(function (n) { return nick(n, true); });
  if (!chua.length) return;
  var boCau = +appFmt_(new Date(), "H") < 16 ? CAU_NHAC_VOTE_12H : appCauTN_(CAU_NHAC_VOTE_20H);
  guiNhomPhu_(tin_("⏰ NHẮC VOTE " + appTenTran_(t).toUpperCase() + TN_(), [
    appXoay_(boCau, t.ngay, 1),
    ["🙋 Còn " + chua.length + " ae chưa vote:", chua.join(", ")],
    ["🔒 Khóa vote: 21h tối nay", APP_THU_NGHIEM ? "🧪 Đang chạy thử: chưa tính phạt" : "💸 Quá giờ chưa vote: 50k"],
    APP_LINK ? "👉 Vote tại: " + APP_LINK : ""]));
}




/** T7 21h: khóa vote, ghi lỗi không vote, báo quân số. */
function appKhoaVote() {
  appNapTeams_();
  var t = appTranHienTai_(); if (!t || t.trangThai !== "Mở" || !t.khoaVote || Date.now() < appParse_(t.khoaVote).getTime()) return;
  var l = appKhoa_(), kq;
  try { kq = appApDungKhoaVote_(t); } finally { l.releaseLock(); }
  var dem = appDemTeam_();
  Object.keys(kq.dd).forEach(function (n) {
    var v = appStr_(kq.dd[n]["Vote"]); if (v !== "DUNG_GIO" && v !== "DI_MUON") return;
    var tm = t.noiBo ? appTeam_(appStr_((kq.ctx.hs[n] || {})["Team"])) : ""; dem[dem[tm] != null ? tm : ""]++;
  });
  var tong = Object.keys(dem).reduce(function (a, x) { return a + dem[x]; }, 0);
  guiNhomPhu_(tin_("🔒 KHÓA VOTE " + appTenTran_(t).toUpperCase() + TN_(), [
    ["⚽ Đăng ký đá: " + tong + " ae"].concat((t.noiBo ? APP_TEAMS : []).map(function (tm, i) { var ao = i ? t.ao2 : t.ao1; return "👕 " + tm + (ao ? " (áo " + ao + ")" : "") + ": " + dem[tm] + " ae"; })),
    kq.chua.length ? ["🙈 Chưa vote" + (APP_THU_NGHIEM ? " (chạy thử, chưa phạt):" : ", ghi lỗi 50k:"), kq.chua.map(function (n) { return nick(n, true); }).join(", ")] : "👏 100% ae đã vote!",
    appXoay_(CAU_KHOA_VOTE, t.ngay, 2),
    APP_LINK ? "👉 Đội hình, danh sách hạn chế: " + APP_LINK : ""]));
}




/** CN 19h: chốt trận hôm nay. */
function appChotTranTuDong() {
  appNapTeams_();
  var hom = appFmt_(new Date(), "yyyy-MM-dd");
  appDsTran_().filter(function (t) { return t.ngay <= hom && (t.trangThai === "Mở" || t.trangThai === "Khóa"); })
    .forEach(function (t) { appChotTran_(t, ""); });
}




var CAU_NHAC_QUY = {
  8: ["Mới mùng 8 nhưng nhắc trước cho chắc, ae tranh thủ ting ting kẻo quên nhé 😉",
    "Lương về rồi ae ơi, trích một góc nhỏ nuôi đam mê sân cỏ nào 💸",
    "Đóng sớm cho Thủ quỹ vui, cuối tuần ra sân tâm lý nó cũng thoải mái 😎",
    "Còn 2 ngày nữa là tới hạn, ae chốt đơn sớm cho gọn sổ nha 👌",
    "Nhắc nhẹ một tiếng, ae tự giác là chính chứ Thủ quỹ ngại đòi lắm 😅"],
  10: ["Nay chốt sổ hạn đóng quỹ rồi, ae đừng để sang mai phải ngồi hiệp 1 xem đồng đội đá nhé 😂",
    "Tiếng chuông cảnh báo vang lên: hôm nay hạn cuối rồi đó ae ơi! 🔔",
    "Chỉ mất 10 giây quét QR để bảo toàn suất đá chính từ phút đầu tiên 😎",
    "Đừng để Thủ quỹ phải đi tìm, tự giác ting ting là đẹp trai nhất đội 👌",
    "Hết hôm nay là qua ranh giới \"hiệp 2 mới được vào sân\" rồi nha ae ⏱️"],
  11: ["Chào mừng {SO} ae gia nhập câu lạc bộ \"Dự bị chiến lược hiệp 2\" 😅",
    "Quét QR phát là bot tự gỡ tên ngay, lại đá chính từ đầu như chưa có gì xảy ra 😉",
    "Ngồi ngoài hết hiệp 1 nhìn ae ghi bàn ngứa chân lắm đó, ting ting sớm nha 🤣",
    "Vẫn kịp quay đầu trước giờ bóng lăn cuối tuần này, nhanh tay ae ơi!",
    "Chỉ cần một cú chuyển khoản là thoát kiếp ngồi ghế dự bị hiệp 1 liền 👌"],
  21: ["Qua ngày 21 rồi nên bot xin phép lên sóng danh sách các gương mặt thân quen này nhé 😂",
    "Tên đã lên bảng vàng, ae nhanh tay ting ting để Thủ quỹ gạch tên sớm nha!",
    "Lên tivi bất đắc dĩ rồi các đồng chí ơi, quét QR giải cứu bản thân đi nào 🤣",
    "Đừng để tên mình nằm mãi trên bản tin này, ngại chết đi được 😅",
    "Ae có tên trên đây tranh thủ chốt đơn cho nhẹ nợ cuối tháng nhé 👌"],
  26: ["Đã tới mốc ngày 26, mong ae thông cảm cho quy định chung của đội nhé 🙏",
    "Tạm chia tay nhóm chat ít hôm, đóng quỹ xong bot lại rước ae về liền!",
    "Nhanh tay quét QR kẻo lỡ mất mấy kèo chém gió trong nhóm ae ơi 😂",
    "Quy định đã ban hành, Thủ quỹ đành làm người xấu chút vậy 😅",
    "Đóng phát là lại quay về nhóm chém gió bình thường ngay nha ae 👌"],
  cuoi: ["Chuyến tàu cuối cùng của tháng rồi, ae chốt đơn kẻo tháng sau thành khán giả bất đắc dĩ nha!",
    "Đừng để sang tháng mới bị treo giò oan uổng ae ơi, quét QR ngay cho nóng 🔥",
    "Cơ hội cuối trong tháng để giữ suất ra sân tuần tới, nhanh tay nào!",
    "Hết hôm nay là từ \"hiệp 2\" chuyển thành \"ngồi ngoài cả trận\" luôn đó ae 😂",
    "Chốt hạ ngày cuối tháng cho sạch nợ, sang tháng mới đá cho bay nhé 💪"]
};
/** 9h hằng ngày: nhắc đóng quỹ theo mốc Điều 24 (chỉ nêu tên từ ngày 21). */
function appNhacNo() {
  if (APP_THU_NGHIEM) return;   // thử nghiệm: chưa nhắc nợ theo Điều 24
  var ctx = appCtx_(), d = ctx.day, m = ctx.m;
  if ([8, 10, 11, 21, 26, ctx.cuoiThang].indexOf(d) === -1) return;
  var chua = Object.keys(ctx.no).filter(function (n) { return ctx.no[n].nay; }).map(function (n) { return nick(n, true); });
  var noPhat = Object.keys(ctx.no).filter(function (n) { return ctx.no[n].phat > 0 && /^(active|a)$/i.test(ctx.ds.info[n].status); }).map(function (n) { return nick(n, true); });
  if (!chua.length && !(d === 21 && noPhat.length)) return;
  var tieu, khoi, cau = CAU_NHAC_QUY[d === ctx.cuoiThang ? "cuoi" : d];
  if (d === 8) { tieu = "💰 NHẮC NHẸ QUỸ T" + m; khoi = [["🗓️ Hạn đóng quỹ: hết ngày 10", "🙋 Còn " + chua.length + " ae chưa đóng"]]; }
  else if (d === 10) { tieu = "⏳ HÔM NAY HẠN CUỐI QUỸ T" + m; khoi = [["🙋 Còn " + chua.length + " ae chưa đóng", "⚽ Từ mai chưa đóng: chỉ vào sân từ phút 46"]]; }
  else if (d === 11) { tieu = "🚦 HẠN CHẾ THI ĐẤU TỪ HÔM NAY"; khoi = [["🙋 Còn " + chua.length + " ae chưa đóng quỹ T" + m, "⚽ Chỉ được vào sân từ phút 46 (Điều 24)", "✅ Đóng xong là gỡ ngay"]]; }
  else if (d === 21) { tieu = "📢 ĐIỂM DANH QUỸ T" + m; khoi = [chua.length ? ["Theo Điều 24, ae chưa đóng quỹ T" + m + ":", chua.join(", ")] : "", noPhat.length ? ["🚩 Còn nợ phạt Sao đỏ:", noPhat.join(", ")] : "", "⚽ Chưa đóng: chỉ vào sân từ phút 46"]; }
  else if (d === 26) { tieu = "📢 THÔNG BÁO QUỸ T" + m; khoi = [["Ae chưa đóng quỹ T" + m + ":", chua.join(", ")], "👋 Theo Điều 24, thủ quỹ tạm mời ra khỏi nhóm chat sinh hoạt cho tới khi đóng."]; }
  else { tieu = "⛔ NGÀY CUỐI ĐÓNG QUỸ T" + m; khoi = [["Ae chưa đóng quỹ T" + m + ":", chua.join(", ")], "⚠️ Hết hôm nay chưa đóng: cấm thi đấu (Điều 24)."]; }
  if (cau) khoi.push(chon_(cau, m + "-" + d).replace("{SO}", chua.length));
  khoi.push(["💳 Đóng nhanh: Quỹ › Ví của tôi › quét QR", APP_LINK ? "👉 " + APP_LINK : ""]);
  guiZaloToi(PropertiesService.getScriptProperties().getProperty("ZALO_CHAT_ID"), tin_(tieu, khoi));
}




// ---------- cài đặt ----------




/** Chạy 1 lần: tạo 4 tab mới, điền HỒ SƠ từ tab 2026, tạo thư mục ảnh, đặt lịch tự động. */
function appCaiDat() {
  var ss = appSs_();
  Object.keys(APP_TAB).forEach(function (key) {
    var sh = ss.getSheetByName(APP_TAB[key]);
    if (!sh) sh = ss.insertSheet(APP_TAB[key]);
    var cot = APP_COT[key];
    sh.getRange(1, 1, 1, cot.length).setValues([cot]).setFontWeight("bold").setFontColor("#F8F8F1").setBackground("#0A2E52");
    sh.setFrozenRows(1);
    sh.getRange(2, 1, Math.max(sh.getMaxRows() - 1, 1), cot.length).setNumberFormat("@");
    if (key === "VP") sh.getRange(2, cot.indexOf("Số tiền") + 1, Math.max(sh.getMaxRows() - 1, 1), 1).setNumberFormat("#,##0");
    if (key === "TRAN") ["Vĩ độ", "Kinh độ", "Bán kính (m)"].forEach(function (c) { sh.getRange(2, cot.indexOf(c) + 1, Math.max(sh.getMaxRows() - 1, 1), 1).setNumberFormat("0.######"); });
    if (key === "DD") sh.getRange(2, cot.indexOf("Khoảng cách (m)") + 1, Math.max(sh.getMaxRows() - 1, 1), 1).setNumberFormat("0");
  });
  var ds = docDanhSach(ss);
  appHsMap_(ds);
  appSecret_();
  appThuMucAnh_();
  appCaiLich();
  Logger.log("Cài đặt app xong. HỒ SƠ có " + Object.keys(appHsMap_()).length + " người. Nhớ điền cột Vai trò, Team.");
}




/** Chạy tay khi cần: tạo ngay trận Chủ nhật tuần này (không gửi Zalo). */
function appTaoTranTuanNay() {
  var now = new Date(), dow = +appFmt_(now, "u") % 7, them = (7 - dow) % 7;   // OCFC: trận Chủ nhật
  Logger.log(JSON.stringify(appTaoTran_(appFmt_(new Date(now.getTime() + them * 86400000), "yyyy-MM-dd"))));
}




// ---------- TỔNG QUAN (dashboard), SỔ QUỸ ĐỘI, TÀI SẢN ----------




APP_TAB.TS = "TÀI SẢN"; APP_TAB.GN = "GIAO NHẬN";
APP_COT.TS = ["Mã", "Tên", "Loại", "Số lượng", "Tình trạng", "Người giữ", "Nơi để", "Ngày mua", "Giá mua", "Ghi chú", "Cập nhật"];
APP_COT.GN = ["Thời gian", "Mã tài sản", "Tên", "Số lượng", "Từ", "Đến", "Người ghi", "Ghi chú"];
var APP_LOAI_TS = ["Bóng", "Áo đấu", "Y tế", "Dụng cụ tập", "Khác"];
var APP_TINH_TRANG = ["Tốt", "Cũ", "Hỏng", "Mất", "Thanh lý"];




/** Tab TÀI SẢN / GIAO NHẬN tự tạo khi dùng lần đầu. */
function appTabTao_(key) {
  var ss = appSs_(), sh = ss.getSheetByName(APP_TAB[key]);
  if (sh) return sh;
  sh = ss.insertSheet(APP_TAB[key]);
  var cot = APP_COT[key];
  sh.getRange(1, 1, 1, cot.length).setValues([cot]).setFontWeight("bold").setFontColor("#F8F8F1").setBackground("#0A2E52");
  sh.setFrozenRows(1);
  sh.getRange(2, 1, Math.max(sh.getMaxRows() - 1, 1), cot.length).setNumberFormat("@");
  if (key === "TS") ["Số lượng", "Giá mua"].forEach(function (c) { sh.getRange(2, cot.indexOf(c) + 1, Math.max(sh.getMaxRows() - 1, 1), 1).setNumberFormat("#,##0"); });
  return sh;
}




function appNhomThu_(rows) {
  var g = { "Quỹ tháng": 0, "Phạt": 0, "Tài trợ": 0, "Thu khác": 0 };
  rows.forEach(function (x) {
    var t = normalize(x.lab);
    var k2 = / phat /.test(t) ? "Phạt" : / tai tro /.test(t) ? "Tài trợ" : / quy /.test(t) ? "Quỹ tháng" : "Thu khác";
    g[k2] += x.tien;
  });
  return Object.keys(g).filter(function (x) { return g[x]; }).map(function (x) { return { lab: x, tien: g[x] }; });
}
function appNhomChi_(rows) {
  return rows.filter(function (x) { return x.tien; }).map(function (x) {
    var ten = TEN_NGAN_CHI[x.lab] || x.lab;
    return { lab: ten.charAt(0).toUpperCase() + ten.slice(1), tien: x.tien };
  }).sort(function (a, b) { return b.tien - a.tien; });
}




/** Giao dịch gần đây từ nhật ký bot (7 ngày). */
function appGiaoDich_(n) {
  var props = PropertiesService.getScriptProperties().getProperties(), out = [];
  Object.keys(props).filter(function (k2) { return k2.indexOf("NK_") === 0; }).sort().reverse().forEach(function (key) {
    var ngay = key.slice(9, 11) + "/" + key.slice(7, 9), arr = [];
    try { arr = JSON.parse(props[key]) || []; } catch (x) {}
    arr.slice().sort(function (a, b) { return (b.ms || 0) - (a.ms || 0) || String(b.h).localeCompare(String(a.h)); }).forEach(function (x) {
      var ten = x.d === "out" ? (TEN_NGAN_CHI[(x.n || "").replace(/:.*$/, "")] || (x.n || "").replace(/:.*$/, "").replace(/^Chi:?\s*/i, "")) :
        ((x.nm && x.nm.length ? x.nm.map(function (m) { return BIET_DANH[m] ? nick(m, true) : m; }).join(", ") : x.w) || "Chưa rõ tên");
      var loai = x.d === "out" ? "Chi" : ({ quy: "Quỹ", phat: "Phạt", tt: "Tài trợ", tn: "Thiện nguyện", hu: "Hoàn ứng", lai: "Lãi", cho: "Chờ xác nhận" })[loaiCu_(x)] || "Thu";
      out.push({ ngay: ngay, gio: x.h, vao: x.d !== "out", tien: x.a, ten: String(ten).slice(0, 60), loai: loai });
    });
  });
  return out.slice(0, n || 12);
}




function appDash_(ctx, me) {
  var ss = ctx.ss, m = ctx.m, d = docThuChi_(ss, m), lich = [];
  for (var k2 = Math.max(1, m - 11); k2 <= m; k2++) { var x = k2 === m ? d : docThuChi_(ss, k2); if (x) lich.push({ m: k2, thu: x.thu, chi: x.chi, du: x.du }); }
  var bidv = null; try { bidv = JSON.parse(PropertiesService.getScriptProperties().getProperty("SO_DU_BIDV") || "null"); } catch (x2) {}
  var phaiDong = 0, daDong = 0, chua = [], phat = 0, noPhat = 0, tamUng = 0;
  Object.keys(ctx.ds.info).forEach(function (n) {
    var p = ctx.ds.info[n], x3 = ctx.no[n];
    if (/^(active|a)$/i.test(p.status) && !appDangNghi_(ctx.hs[n], ctx.ngay)) {
      phaiDong++;
      if (p.paid[m - 1]) daDong++; else chua.push(nick(n, true));
      if (x3.phat > 0) { phat += x3.phat; noPhat++; }
    }
    tamUng += x3.tamUng || 0;
  });
  var sn = [];
  Object.keys(ctx.hs).forEach(function (n) {
    var ns = appStr_(ctx.hs[n]["Ngày sinh"]);
    if (/^\d{4}-\d{2}-\d{2}$/.test(ns) && +ns.slice(5, 7) === m) sn.push({ nick: nick(n, true), ngay: ns.slice(8, 10) + "/" + ns.slice(5, 7), d: +ns.slice(8, 10) });
  });
  sn.sort(function (a, b) { return a.d - b.d; });
  var t = appTranHienTai_(), tran = null;
  if (t) {
    var dd = appDd_(t.ma), dk = 0, ci = 0;
    Object.keys(dd).forEach(function (n) { var v = appStr_(dd[n]["Vote"]); if (v === "DUNG_GIO" || v === "DI_MUON") dk++; if (appStr_(dd[n]["Check-in"], "yyyy-MM-dd HH:mm:ss")) ci++; });
    tran = { ma: t.ma, ngayVN: appNgayVN_(t.ngay), bongLan: t.bongLan, trangThai: t.trangThai, dangKy: dk, checkin: ci, tong: appCanVote_(ctx.ds, ctx.hs, t.ngay).length };
  }
  return {
    m: m, day: ctx.day,
    soDu: { so: d ? d.du + (d.giai || 0) + (d.tnTk || 0) : null, clb: d ? d.du : null, giai: d ? d.giai || 0 : 0, tn: d ? d.tn || 0 : 0, tnTm: d ? (d.tn || 0) - (d.tnTk || 0) : 0, bank: bidv ? bidv.b : null, luc: bidv ? bidv.t : "", khop: !!(d && bidv && d.du + (d.giai || 0) + (d.tnTk || 0) === bidv.b) },
    thang: d ? { ton: d.ton, thu: d.thu, chi: d.chi, du: d.du, thuNhom: appNhomThu_(d.thuRows), chiNhom: appNhomChi_(d.chiRows) } : null,
    lich: lich,
    gop: { phaiDong: phaiDong, daDong: daDong, chua: chua.length, ten: ctx.day >= 21 ? chua : [] },
    phat: { tong: phat, nguoi: noPhat }, tamUng: tamUng,
    giaoDich: appGiaoDich_(12), sinhNhat: sn, tran: tran
  };
}




/** Sổ quỹ đội tháng m: bảng THU, CHI như tab [T]-THU CHI (bỏ dòng 0đ). */
function appSoQuy_(ss, m) {
  var thangCo = []; for (var k2 = 1; k2 <= 12; k2++) if (tabThang(ss, k2, "THU CHI")) thangCo.push(k2);
  if (thangCo.indexOf(m) === -1) m = thangCo[thangCo.length - 1];
  var d = m ? docThuChi_(ss, m) : null;
  if (!d) return { thangCo: thangCo, m: m || null };
  var dong = function (r) { return { lab: r.lab.trim(), sl: r.sl, gia: r.gia, tien: r.tien, dg: /click|xem ghi/i.test(r.dg) ? "" : r.dg }; };
  return { thangCo: thangCo, m: m, ton: d.ton, thu: d.thu, chi: d.chi, du: d.du,
    thuRows: d.thuRows.filter(function (r) { return r.tien; }).map(dong), chiRows: d.chiRows.filter(function (r) { return r.tien; }).map(dong),
    siSo: d.siSo, dangSH: d.dangSH, daGop: d.daGop };
}




function appTaiSanView_(me) {
  appTabTao_("TS"); appTabTao_("GN");
  var ds = appDoc_("TS").map(function (r) {
    var giu = appStr_(r["Người giữ"]);
    return { row: r._row, ma: appStr_(r["Mã"]), ten: appStr_(r["Tên"]), loai: appStr_(r["Loại"]) || "Khác", sl: Number(r["Số lượng"]) || 0,
      tinhTrang: appStr_(r["Tình trạng"]) || "Tốt", giu: giu, giuNick: giu ? (BIET_DANH[giu] ? nick(giu, true) : giu) : "", noiDe: appStr_(r["Nơi để"]),
      ngayMua: appStr_(r["Ngày mua"]), gia: Number(r["Giá mua"]) || 0, ghiChu: appStr_(r["Ghi chú"]), capNhat: appStr_(r["Cập nhật"], "yyyy-MM-dd HH:mm") };
  });
  var gn = appDoc_("GN").slice(-20).reverse().map(function (r) {
    var f = function (n) { n = appStr_(n); return n && BIET_DANH[n] ? nick(n, true) : n; };
    return { luc: appStr_(r["Thời gian"], "yyyy-MM-dd HH:mm").slice(0, 16), ten: appStr_(r["Tên"]), sl: appStr_(r["Số lượng"]), tu: f(r["Từ"]), den: f(r["Đến"]), ghiChu: appStr_(r["Ghi chú"]) };
  });
  var ss = appSs_(), mua = [];
  for (var k2 = 1; k2 <= 12; k2++) {
    var d = tabThang(ss, k2, "THU CHI") ? docThuChi_(ss, k2) : null; if (!d) continue;
    d.chiRows.forEach(function (r) { if (r.tien && / dung cu | trang thiet bi | do nghe /.test(normalize(r.lab))) mua.push({ m: k2, tien: r.tien, dg: r.dg }); });
  }
  var hs = appHsMap_();
  return { ds: ds, gn: gn, mua: mua.reverse(), loai: APP_LOAI_TS, tinhTrang: APP_TINH_TRANG, sua: me.bcs,
    nguoi: Object.keys(hs).filter(function (n) { return !appStr_(hs[n]["Ngày rời"]); }).map(function (n) { return { ten: n, nick: nick(n, true) }; })
      .sort(function (a, b) { return a.nick.localeCompare(b.nick, "vi"); }) };
}




APP_API.dashboard = { run: function (req, me) { return appDash_(appCtx_(), me); } };
APP_API.soQuy = { run: function (req, me) { return appSoQuy_(appSs_(), parseInt(req.m, 10) || +appFmt_(new Date(), "M")); } };
APP_API.taiSan = { run: function (req, me) { return appTaiSanView_(me); } };
APP_API.luuTaiSan = { quyen: "bcs", run: function (req, me) {
  appTabTao_("TS"); appTabTao_("GN");
  var ten = String(req.tenTs || "").trim().slice(0, 80), sl = parseInt(req.sl, 10);
  if (!ten) throw appLoi_("Nhập tên tài sản");
  if (!(sl >= 0)) throw appLoi_("Số lượng chưa đúng");
  var giu = String(req.giu || "").trim(), hs = appHsMap_();
  if (giu && !hs[giu]) throw appLoi_("Người giữ không có trong danh sách");
  var o = { "Tên": ten, "Loại": APP_LOAI_TS.indexOf(req.loai) !== -1 ? req.loai : "Khác", "Số lượng": sl,
    "Tình trạng": APP_TINH_TRANG.indexOf(req.tinhTrang) !== -1 ? req.tinhTrang : "Tốt", "Người giữ": giu,
    "Nơi để": String(req.noiDe || "").slice(0, 80), "Ngày mua": /^\d{4}-\d{2}-\d{2}$/.test(String(req.ngayMua || "")) ? req.ngayMua : "",
    "Giá mua": parseInt(String(req.gia || "").replace(/\D/g, ""), 10) || "", "Ghi chú": String(req.ghiChu || "").slice(0, 200),
    "Cập nhật": appFmt_(new Date(), "yyyy-MM-dd HH:mm") + " · " + me.ten };
  var l = appKhoa_();
  try {
    if (req.ma) {
      var r = appDoc_("TS").filter(function (x) { return appStr_(x["Mã"]) === String(req.ma); })[0];
      if (!r) throw appLoi_("Không thấy tài sản " + req.ma);
      if (appStr_(r["Người giữ"]) !== giu)
        appThem_("GN", { "Thời gian": appFmt_(new Date(), "yyyy-MM-dd HH:mm:ss"), "Mã tài sản": req.ma, "Tên": ten, "Số lượng": sl, "Từ": appStr_(r["Người giữ"]), "Đến": giu, "Người ghi": me.ten, "Ghi chú": "Sửa thông tin" });
      appSua_("TS", r._row, o);
    } else {
      var so = appDoc_("TS").length + 1, ma = "TS" + ("00" + so).slice(-3);
      while (appDoc_("TS").some(function (x) { return appStr_(x["Mã"]) === ma; })) { so++; ma = "TS" + ("00" + so).slice(-3); }
      appThem_("TS", Object.assign({ "Mã": ma }, o));
      if (giu) appThem_("GN", { "Thời gian": appFmt_(new Date(), "yyyy-MM-dd HH:mm:ss"), "Mã tài sản": ma, "Tên": ten, "Số lượng": sl, "Từ": "", "Đến": giu, "Người ghi": me.ten, "Ghi chú": "Nhập tài sản" });
    }
  } finally { l.releaseLock(); }
  return appTaiSanView_(me);
} };
APP_API.banGiao = { run: function (req, me) {
  appTabTao_("TS"); appTabTao_("GN");
  var den = String(req.den || "").trim(), l = appKhoa_();
  try {
    var r = appDoc_("TS").filter(function (x) { return appStr_(x["Mã"]) === String(req.ma); })[0];
    if (!r) throw appLoi_("Không thấy tài sản");
    var tu = appStr_(r["Người giữ"]);
    if (!me.bcs && tu !== me.ten) throw appLoi_("Chỉ người đang giữ hoặc Ban Cán sự mới bàn giao được");
    if (den && !appHsMap_()[den]) throw appLoi_("Chọn người nhận");
    if (den === tu) throw appLoi_("Người nhận đang giữ món này rồi");
    appSua_("TS", r._row, { "Người giữ": den, "Nơi để": req.noiDe != null ? String(req.noiDe).slice(0, 80) : appStr_(r["Nơi để"]), "Cập nhật": appFmt_(new Date(), "yyyy-MM-dd HH:mm") + " · " + me.ten });
    appThem_("GN", { "Thời gian": appFmt_(new Date(), "yyyy-MM-dd HH:mm:ss"), "Mã tài sản": appStr_(r["Mã"]), "Tên": appStr_(r["Tên"]), "Số lượng": r["Số lượng"],
      "Từ": tu, "Đến": den || "(cất kho)", "Người ghi": me.ten, "Ghi chú": String(req.ghiChu || "").slice(0, 200) });
  } finally { l.releaseLock(); }
  return appTaiSanView_(me);
} };




// ---------- KẾT QUẢ TRẬN, SỰ KIỆN (bàn thắng, thẻ), BẢNG XẾP HẠNG ----------




APP_TAB.KQ = "KẾT QUẢ"; APP_TAB.SK = "SỰ KIỆN TRẬN";
APP_COT.KQ = ["Mã trận", "Ngày", "Mùa", "Bàn Team 1", "Bàn Team 2", "Tính BXH", "Người nhập", "Cập nhật", "Ghi chú"];
APP_COT.SK = ["Mã", "Mã trận", "Loại", "Cầu thủ", "Team", "Kiến tạo", "Phút", "Người ghi", "Thời gian", "Mã vi phạm"];
var APP_SK = { BAN: "Bàn thắng", PHAN_LUOI: "Phản lưới", VANG: "Thẻ vàng", DO: "Thẻ đỏ" };




/** Mùa giải = quý: "2026-Q4". */
function appMua_(ngay) { return String(ngay).slice(0, 4) + "-Q" + Math.ceil(+String(ngay).slice(5, 7) / 3); }
function appTenMua_(mua) { return "Mùa Q" + mua.slice(-1) + "/" + mua.slice(0, 4); }
function appTabKq_() {
  ["KQ", "SK"].forEach(function (key) {
    var ss = appSs_(); if (ss.getSheetByName(APP_TAB[key])) return;
    var sh = ss.insertSheet(APP_TAB[key]), cot = APP_COT[key];
    sh.getRange(1, 1, 1, cot.length).setValues([cot]).setFontWeight("bold").setFontColor("#F8F8F1").setBackground("#0A2E52");
    sh.setFrozenRows(1);
    sh.getRange(2, 1, Math.max(sh.getMaxRows() - 1, 1), cot.length).setNumberFormat("@");
  });
}
function appDocKq_() {
  appTabKq_();
  var kq = {}, sk = {};
  appDoc_("KQ").forEach(function (r) {
    var ma = appStr_(r["Mã trận"]); if (!ma) return;
    kq[ma] = { row: r._row, b1: appSo_(r["Bàn Team 1"]) || 0, b2: appSo_(r["Bàn Team 2"]) || 0, tinh: !/khong/.test(normalize(r["Tính BXH"])),
      nguoi: appStr_(r["Người nhập"]), luc: appStr_(r["Cập nhật"], "yyyy-MM-dd HH:mm"), ghiChu: appStr_(r["Ghi chú"]) };
  });
  appDoc_("SK").forEach(function (r) {
    var ma = appStr_(r["Mã trận"]); if (!ma) return;
    var loai = appStr_(r["Loại"]);
    (sk[ma] = sk[ma] || []).push({ row: r._row, ma: appStr_(r["Mã"]), loai: loai, ten: appStr_(r["Cầu thủ"]), team: appTeam_(appStr_(r["Team"])),
      kienTao: appStr_(r["Kiến tạo"]), phut: appStr_(r["Phút"]), vp: appStr_(r["Mã vi phạm"]) });
  });
  return { kq: kq, sk: sk };
}
function appNick_(n) { return n ? (BIET_DANH[n] ? nick(n, true) : n) : ""; }




/** Danh sách trận đã/đang đá kèm kết quả và sự kiện. */




/** Bảng xếp hạng mùa: team + cá nhân (ghi bàn, kiến tạo, thẻ, chuyên cần). */




APP_API.ketQua = { run: function (req, me) { return appKetQuaView_(me, req.mua); } };
APP_API.bxh = { run: function (req, me) { return appBxh_(req.mua); } };
APP_API.luuKetQua = { quyen: "bcs", run: function (req, me) {
  var t = appTranTheoMa_(req.maTran), b1 = parseInt(req.b1, 10), b2 = parseInt(req.b2, 10);
  if (!(b1 >= 0 && b1 <= 50 && b2 >= 0 && b2 <= 50)) throw appLoi_("Tỉ số chưa đúng");
  if (t.ngay > appFmt_(new Date(), "yyyy-MM-dd")) throw appLoi_("Trận chưa diễn ra");
  appTabKq_();
  var l = appKhoa_();
  try {
    var r = appDocKq_().kq[t.ma], o = { "Bàn Team 1": b1, "Bàn Team 2": b2, "Người nhập": me.ten, "Cập nhật": appFmt_(new Date(), "yyyy-MM-dd HH:mm"),
      "Ghi chú": String(req.ghiChu || "").slice(0, 200) };
    if (r) appSua_("KQ", r.row, o);
    else appThem_("KQ", Object.assign({ "Mã trận": t.ma, "Ngày": t.ngay, "Mùa": appMua_(t.ngay), "Tính BXH": APP_THU_NGHIEM ? "Không (thử nghiệm)" : "Có" }, o));
  } finally { l.releaseLock(); }
  return appKetQuaView_(me, appMua_(t.ngay));
} };
APP_API.themSuKien = { quyen: "bcs", run: function (req, me) {
  var t = appTranTheoMa_(req.maTran), loai = String(req.loai || ""), ten = String(req.cauThu || "").trim();
  if (!APP_SK[loai]) throw appLoi_("Chọn loại sự kiện");
  var hs = appHsMap_();
  if (!hs[ten]) throw appLoi_("Chọn cầu thủ");
  if (t.ngay > appFmt_(new Date(), "yyyy-MM-dd")) throw appLoi_("Trận chưa diễn ra");
  var teamCt = appTeam_(appStr_(hs[ten]["Team"])) || appTeam_(req.team);
  if (APP_TEAMS.indexOf(teamCt) === -1) throw appLoi_(nick(ten, true) + " chưa có team trong HỒ SƠ, chọn team");
  var teamHuong = loai === "PHAN_LUOI" ? APP_TEAMS[1 - APP_TEAMS.indexOf(teamCt)] : teamCt;
  var kt = loai === "BAN" ? String(req.kienTao || "").trim() : "";
  if (kt && (!hs[kt] || kt === ten)) throw appLoi_("Người kiến tạo chưa đúng");
  var phut = String(req.phut || "").replace(/[^\d+]/g, "").slice(0, 6);
  appTabKq_();
  var l = appKhoa_();
  try {
    var maVp = "";
    if (loai === "VANG" || loai === "DO") {   // thẻ → quỹ phạt của team (chia đều cuối mùa)
      var L = APP_LOI[loai === "VANG" ? "THE_VANG" : "THE_DO"];
      maVp = "VP" + appFmt_(new Date(), "yyMMddHHmmss") + Math.floor(10 + Math.random() * 90);
      appThem_("VP", { "Mã": maVp, "Mã trận": t.ma, "Ngày": t.ngay, "Đối tượng": teamCt, "Mã lỗi": loai === "VANG" ? "THE_VANG" : "THE_DO", "Lỗi": L.ten, "Số tiền": L.tien,
        "Nguồn": "Kết quả trận", "Người ghi": me.ten, "Trạng thái": APP_THU_NGHIEM ? "Thử nghiệm – không tính" : "Team – chia cuối mùa", "Ghi chú": "Cầu thủ: " + ten + (phut ? " · phút " + phut : "") });
    }
    appThem_("SK", { "Mã": "SK" + appFmt_(new Date(), "yyMMddHHmmss") + Math.floor(10 + Math.random() * 90), "Mã trận": t.ma, "Loại": loai, "Cầu thủ": ten,
      "Team": loai === "PHAN_LUOI" ? teamHuong : teamCt, "Kiến tạo": kt, "Phút": phut, "Người ghi": me.ten, "Thời gian": appFmt_(new Date(), "yyyy-MM-dd HH:mm:ss"), "Mã vi phạm": maVp });
  } finally { l.releaseLock(); }
  return appKetQuaView_(me, appMua_(t.ngay));
} };
APP_API.xoaSuKien = { quyen: "bcs", run: function (req, me) {
  var l = appKhoa_(), mua;
  try {
    var r = appDoc_("SK").filter(function (x) { return appStr_(x["Mã"]) === String(req.ma); })[0];
    if (!r) throw appLoi_("Không thấy sự kiện");
    mua = appMua_(appTranTheoMa_(appStr_(r["Mã trận"])).ngay);
    var vp = appStr_(r["Mã vi phạm"]);
    if (vp) appDoc_("VP").forEach(function (x) { if (appStr_(x["Mã"]) === vp) appSua_("VP", x._row, { "Trạng thái": "Hủy", "Ghi chú": appStr_(x["Ghi chú"]) + " · Xóa ở kết quả bởi " + me.ten }); });
    appTab_("SK").deleteRow(r._row);
  } finally { l.releaseLock(); }
  return appKetQuaView_(me, mua);
} };




// ---------- GIẢI ĐẤU: giải nội bộ (2 team, N vòng), giải ngoài (cúp), giao hữu; chia cặp & bốc thăm ----------




APP_TAB.GD = "GIẢI ĐẤU"; APP_TAB.CD = "CHIA ĐỘI"; APP_TAB.DK = "ĐĂNG KÝ GIẢI";
APP_COT.GD = ["Mã giải", "Tên giải", "Loại", "Từ ngày", "Đến ngày", "Số vòng", "Team 1", "Team 2", "Áo Team 1", "Áo Team 2", "Lệ phí", "Tiền cọc", "Trạng thái", "Ghi chú", "Tạo bởi"];
APP_COT.CD = ["Mã giải", "Cặp", "Cầu thủ A", "Cầu thủ B", "A về", "B về", "Bốc lúc", "Người bốc"];
APP_COT.DK = ["Mã giải", "Họ và tên", "Thời gian"];
var APP_GIAI_MAP_ = null;




function appGiaiMap_() {
  if (APP_GIAI_MAP_) return APP_GIAI_MAP_;
  var map = {};
  if (appSs_().getSheetByName(APP_TAB.GD)) appDoc_("GD").forEach(function (r) {
    var ma = appStr_(r["Mã giải"]); if (!ma) return;
    var g = { ma: ma, row: r._row, ten: appStr_(r["Tên giải"]), loai: appStr_(r["Loại"]) || "Nội bộ", tu: appStr_(r["Từ ngày"]), den: appStr_(r["Đến ngày"]),
      soVong: appSo_(r["Số vòng"]) || 0, teams: [appStr_(r["Team 1"]), appStr_(r["Team 2"])], ao1: appStr_(r["Áo Team 1"]), ao2: appStr_(r["Áo Team 2"]),
      lePhi: appSo_(r["Lệ phí"]) || 0, coc: appSo_(r["Tiền cọc"]) || 0, trangThai: appStr_(r["Trạng thái"]) || "Chuẩn bị", ghiChu: appStr_(r["Ghi chú"]) };
    g.vongCua = function (ngay) { if (!g.tu || ngay < g.tu) return ""; var v = Math.floor((appParse_(ngay).getTime() - appParse_(g.tu).getTime()) / (7 * 86400000)) + 1; return g.soVong && v > g.soVong ? "" : v; };
    map[ma] = g;
  });
  return (APP_GIAI_MAP_ = map);
}
function appGiaiNoiBo_() {
  var m = appGiaiMap_();
  return Object.keys(m).map(function (k2) { return m[k2]; }).filter(function (g) { return g.loai === "Nội bộ" && g.trangThai !== "Hủy"; })
    .sort(function (a, b) { return a.tu < b.tu ? -1 : 1; });
}
function appGiaiTheoNgay_(ngay) { return appGiaiNoiBo_().filter(function (g) { return g.tu && g.tu <= ngay && (!g.den || ngay <= g.den); })[0] || null; }
/** Giải nội bộ hiện hành: đang diễn ra, không thì sắp tới gần nhất, không thì giải gần nhất. */
function appGiaiHienTai_() {
  var hom = appFmt_(new Date(), "yyyy-MM-dd"), ds = appGiaiNoiBo_();
  return appGiaiTheoNgay_(hom) || ds.filter(function (g) { return g.tu > hom; })[0] || ds.slice(-1)[0] || null;
}
/** Tên 2 team lấy theo giải nội bộ hiện hành (nếu đã tạo giải). */
function appNapTeams_() {
  var g = appGiaiHienTai_();
  if (g && g.teams[0] && g.teams[1]) APP_TEAMS = g.teams.slice();
}
function appTeamsTran_(t) {
  if (!t.noiBo) return [APP_ELP, t.doiThu || "Đối thủ"];
  var g = appGiaiMap_()[t.maGiai];
  return g && g.teams[0] && g.teams[1] ? g.teams.slice() : APP_TEAMS.slice();
}
function appKhoaNhom_(t) { return t.noiBo ? (t.maGiai || appMua_(t.ngay)) : "DN"; }
function appTenNhom_(k2) { return k2 === "DN" ? "Giao hữu & giải ngoài" : (appGiaiMap_()[k2] || {}).ten || appTenMua_(k2); }




// kết quả: nhóm theo giải (nội bộ) hoặc "Giao hữu & giải ngoài"
function appKetQuaView_(me, nhomChon) {
  var D = appDocKq_(), hom = appFmt_(new Date(), "yyyy-MM-dd");
  var ds = appDsTran_().filter(function (t) { return t.trangThai !== "Hủy" && t.ngay <= hom; });
  var co = []; ds.forEach(function (t) { var k2 = appKhoaNhom_(t); if (co.indexOf(k2) === -1) co.push(k2); });
  var g = appGiaiHienTai_(), macDinh = g && co.indexOf(g.ma) !== -1 ? g.ma : null;
  co.sort(function (a, b) { return a === "DN" ? 1 : b === "DN" ? -1 : a < b ? 1 : -1; });
  var nhom = nhomChon && co.indexOf(nhomChon) !== -1 ? nhomChon : (macDinh || co[0] || (g ? g.ma : appMua_(hom)));
  var tran = ds.filter(function (t) { return appKhoaNhom_(t) === nhom; }).sort(function (a, b) { return a.ngay < b.ngay ? 1 : a.ngay > b.ngay ? -1 : a.ma < b.ma ? 1 : -1; }).map(function (t) {
    var k2 = D.kq[t.ma] || null, ev = (D.sk[t.ma] || []).map(function (e) {
      return { ma: e.ma, loai: e.loai, ten: e.ten, nick: appNick_(e.ten), team: e.team, kienTao: e.kienTao, ktNick: appNick_(e.kienTao), phut: e.phut };
    }).sort(function (a, b) { return (parseInt(a.phut, 10) || 999) - (parseInt(b.phut, 10) || 999); });
    return { ma: t.ma, ngay: t.ngay, ngayVN: appNgayVN_(t.ngay), ao1: t.ao1, ao2: t.ao2, loai: t.loai, noiBo: t.noiBo, doiThu: t.doiThu, vong: t.vong,
      tenGiai: (appGiaiMap_()[t.maGiai] || {}).ten || "", teams: appTeamsTran_(t),
      kq: k2 ? { b1: k2.b1, b2: k2.b2, tinh: k2.tinh, nguoi: appNick_(k2.nguoi), luc: k2.luc, ghiChu: k2.ghiChu } : null, ev: ev };
  });
  var hs = appHsMap_();
  return { mua: nhom, tenMua: appTenNhom_(nhom), muaCo: co.map(function (m) { return { ma: m, ten: appTenNhom_(m) }; }), tran: tran, sua: !!(me && me.bcs),
    nguoi: Object.keys(hs).filter(function (n) { return !appStr_(hs[n]["Ngày rời"]); })
      .map(function (n) { return { ten: n, nick: nick(n, true), team: appTeam_(appStr_(hs[n]["Team"])) }; })
      .sort(function (a, b) { return a.nick.localeCompare(b.nick, "vi"); }) };
}




/** BXH của 1 giải nội bộ + thành tích đối ngoại (giao hữu, giải ngoài). */
function appBxh_(nhomChon) {
  var V = appKetQuaView_(null, nhomChon && nhomChon !== "DN" ? nhomChon : null);
  if (V.mua === "DN") V = { mua: "", tenMua: "Chưa có giải nội bộ", muaCo: V.muaCo, tran: [] };
  var D = appDocKq_(), nhom = V.mua, g = appGiaiMap_()[nhom];
  var T = g && g.teams[0] && g.teams[1] ? g.teams.slice() : APP_TEAMS.slice();
  var bang = {}; T.forEach(function (t) { bang[t] = { team: t, tr: 0, th: 0, h: 0, b: 0, bt: 0, bb: 0, d: 0, form: [] }; });
  var tranTinh = V.tran.filter(function (t) { return t.kq && t.kq.tinh; }).slice().reverse(), tienTrinh = [];
  tranTinh.forEach(function (t) {
    var a = bang[T[0]], b = bang[T[1]], x = t.kq.b1, y = t.kq.b2;
    tienTrinh.push({ ngay: t.ngayVN, b1: x, b2: y, d1: a.d + (x > y ? 3 : x === y ? 1 : 0), d2: b.d + (y > x ? 3 : x === y ? 1 : 0) });
    a.tr++; b.tr++; a.bt += x; a.bb += y; b.bt += y; b.bb += x;
    if (x > y) { a.th++; b.b++; a.d += 3; a.form.push("T"); b.form.push("B"); }
    else if (x < y) { b.th++; a.b++; b.d += 3; b.form.push("T"); a.form.push("B"); }
    else { a.h++; b.h++; a.d++; b.d++; a.form.push("H"); b.form.push("H"); }
  });
  var team = T.map(function (t) { var o = bang[t]; o.hs = o.bt - o.bb; o.form = o.form.slice(-5); return o; })
    .sort(function (p, q) { return q.d - p.d || q.hs - p.hs || q.bt - p.bt; });
  var ca = {}, hsT = appHsMap_();
  function cn(n) { return ca[n] = ca[n] || { ten: n, nick: appNick_(n), team: appTeam_(appStr_((hsT[n] || {})["Team"])), ban: 0, kt: 0, vang: 0, doo: 0, coMat: 0 }; }
  tranTinh.forEach(function (t) {
    (D.sk[t.ma] || []).forEach(function (e) {
      if (e.loai === "BAN" && e.ten) cn(e.ten).ban++;
      if (e.loai === "BAN" && e.kienTao) cn(e.kienTao).kt++;
      if (e.loai === "VANG" && e.ten) cn(e.ten).vang++;
      if (e.loai === "DO" && e.ten) cn(e.ten).doo++;
    });
  });
  var chot = appDsTran_().filter(function (t) { return t.trangThai === "Đã chốt" && t.noiBo && appKhoaNhom_(t) === nhom; }), maChot = {};
  chot.forEach(function (t) { maChot[t.ma] = true; });
  appDoc_("DD").forEach(function (r) {
    if (maChot[appStr_(r["Mã trận"])] && appStr_(r["Check-in"], "yyyy-MM-dd HH:mm:ss")) cn(appStr_(r["Họ và tên"])).coMat++;
  });
  var all = Object.keys(ca).map(function (n) { return ca[n]; });
  var top = function (key, n) { return all.filter(function (x) { return x[key] > 0; }).sort(function (p, q) { return q[key] - p[key] || p.nick.localeCompare(q.nick, "vi"); }).slice(0, n || 10)
    .map(function (x) { return { nick: x.nick, team: x.team, so: x[key], ban: x.ban, kt: x.kt }; }); };
  var the = all.filter(function (x) { return x.vang || x.doo; }).sort(function (p, q) { return (q.doo * 3 + q.vang) - (p.doo * 3 + p.vang); }).slice(0, 10)
    .map(function (x) { return { nick: x.nick, team: x.team, vang: x.vang, doo: x.doo }; });
  // đối ngoại
  var dn = { tr: 0, th: 0, h: 0, b: 0, bt: 0, bb: 0, gan: [], ghiBan: [] }, bdn = {};
  appDsTran_().filter(function (t) { return !t.noiBo && t.trangThai !== "Hủy" && D.kq[t.ma]; }).sort(function (a, b) { return a.ngay < b.ngay ? 1 : -1; }).forEach(function (t) {
    var k3 = D.kq[t.ma]; dn.tr++; dn.bt += k3.b1; dn.bb += k3.b2;
    if (k3.b1 > k3.b2) dn.th++; else if (k3.b1 < k3.b2) dn.b++; else dn.h++;
    if (dn.gan.length < 5) dn.gan.push({ ngayVN: appNgayVN_(t.ngay), doiThu: t.doiThu, b1: k3.b1, b2: k3.b2, loai: t.loai, tenGiai: (appGiaiMap_()[t.maGiai] || {}).ten || "" });
    (D.sk[t.ma] || []).forEach(function (e) { if (e.loai === "BAN" && e.ten) bdn[e.ten] = (bdn[e.ten] || 0) + 1; });
  });
  dn.ghiBan = Object.keys(bdn).map(function (n) { return { nick: appNick_(n), so: bdn[n], team: APP_ELP }; }).sort(function (a, b) { return b.so - a.so; }).slice(0, 5);
  return { mua: nhom, tenMua: V.tenMua, muaCo: V.muaCo.filter(function (m) { return m.ma !== "DN"; }), soTran: tranTinh.length, soChot: chot.length, team: team, teams: T, tienTrinh: tienTrinh,
    giai: g ? { ten: g.ten, tu: g.tu, den: g.den, soVong: g.soVong } : null,
    ghiBan: top("ban"), kienTao: top("kt"), the: the,
    chuyenCan: top("coMat").map(function (x) { return { nick: x.nick, team: x.team, so: x.so, tyLe: chot.length ? Math.round(x.so * 100 / chot.length) : 0 }; }),
    doiNgoai: dn };
}




/** Sự kiện trận ngoài: cầu thủ Ocean City ghi bàn/thẻ; phản lưới tính cho đối thủ; thẻ không vào quỹ phạt team. */
var appThemSuKienCu_ = APP_API.themSuKien.run;
APP_API.themSuKien.run = function (req, me) {
  var t = appTranTheoMa_(req.maTran);
  if (t.noiBo) return appThemSuKienCu_(req, me);
  var loai = String(req.loai || ""), ten = String(req.cauThu || "").trim(), hs = appHsMap_();
  if (!APP_SK[loai]) throw appLoi_("Chọn loại sự kiện");
  if (!hs[ten]) throw appLoi_("Chọn cầu thủ");
  if (t.ngay > appFmt_(new Date(), "yyyy-MM-dd")) throw appLoi_("Trận chưa diễn ra");
  var kt = loai === "BAN" ? String(req.kienTao || "").trim() : "";
  if (kt && (!hs[kt] || kt === ten)) throw appLoi_("Người kiến tạo chưa đúng");
  appTabKq_();
  var l = appKhoa_();
  try {
    appThem_("SK", { "Mã": "SK" + appFmt_(new Date(), "yyMMddHHmmss") + Math.floor(10 + Math.random() * 90), "Mã trận": t.ma, "Loại": loai, "Cầu thủ": ten,
      "Team": loai === "PHAN_LUOI" ? (t.doiThu || "Đối thủ") : APP_ELP, "Kiến tạo": kt, "Phút": String(req.phut || "").replace(/[^\d+]/g, "").slice(0, 6),
      "Người ghi": me.ten, "Thời gian": appFmt_(new Date(), "yyyy-MM-dd HH:mm:ss"), "Mã vi phạm": "" });
  } finally { l.releaseLock(); }
  return appKetQuaView_(me, "DN");
};
// kết quả trận ngoài không vào BXH nội bộ; trận nội bộ thuộc giải nào thì vào giải đó
var appLuuKqCu_ = APP_API.luuKetQua.run;
APP_API.luuKetQua.run = function (req, me) {
  var r = appLuuKqCu_(req, me), t = appTranTheoMa_(req.maTran);
  return appKetQuaView_(me, appKhoaNhom_(t));
};
var appXoaSkCu_ = APP_API.xoaSuKien.run;
APP_API.xoaSuKien.run = function (req, me) {
  var sk = appDoc_("SK").filter(function (x) { return appStr_(x["Mã"]) === String(req.ma); })[0];
  var t = sk ? appTranTheoMa_(appStr_(sk["Mã trận"])) : null;
  appXoaSkCu_(req, me);
  return appKetQuaView_(me, t ? appKhoaNhom_(t) : null);
};




// ---------- CN 12h05: danh sách hạn chế / cấm · CN 13h55: đến giờ check-in ----------
var CAU_HC_TIEU_DE = [
  "📋 ĐIỂM DANH \"GHẾ DỰ BỊ\" CHIỀU NAY",
  "🪑 AI ĐANG GIỮ GHẾ CỔ VŨ {D}?",
  "🚦 ĐÈN VÀNG, ĐÈN ĐỎ TRẬN {D}",
  "🍿 HỘI XEM BÓNG MIỄN PHÍ CHIỀU NAY",
  "🕵️ THỦ QUỸ ĐIỂM DANH NHẸ MỘT CHÚT",
  "🧾 BẢN TIN \"SỔ NỢ\" TRƯỚC GIỜ BÓNG LĂN",
  "📢 LOA LOA! DANH SÁCH NGỒI NGOÀI ĐÂY"
];
var CAU_HC_03 = [
  "⚠️ Đội cổ vũ mà xỏ giày vào sân, hay Hội hiệp 2 \"ra sớm\" trước phút 46, là team ăn 0-3 nha. Kiên nhẫn là đức tính đẹp 🧘",
  "⚠️ Hội hiệp 2 ơi, chưa tới phút 46 thì cứ ngồi cắn hướng dương đã. Vào sớm một phút là tặng đối thủ 3 điểm đó 🌻",
  "⚠️ Thắng 5-0 mà có người \"vào nhầm giờ\" thì vẫn thua 0-3 trên app. Đau hơn bị gỡ hòa phút bù giờ 💔",
  "⚠️ Đội trưởng soát đội hình như soát vé tàu Tết nha! Lọt người không vé là team đi 0-3 liền 🎫",
  "⚠️ Trọng tài không cần VAR vì đã có app! Vào sân sai quy định là hệ thống tự nhảy tỉ số 0-3 đó 📲",
  "⚠️ Đội cổ vũ vào sân đá không phải là chiến thuật bất ngờ đâu ae, đó là 0-3 bất ngờ cho team mình 😂",
  "⚠️ Đội cổ vũ: cầm loa, đừng cầm bóng. Hội hiệp 2: đợi phút 46 rồi hẵng tỏa sáng. Sai một ly là team đi 0-3 😆"
];
var CAU_HC_CHOT = [
  "💌 Một cú ting ting qua mã QR trong app là bot gỡ tên ngay, vẫn kịp đá chính chiều nay 😎",
  "💸 Một lần chuyển khoản, cả trận thảnh thơi! Đóng xong bot tự gỡ, khỏi xin xỏ ai 🙏",
  "🥺 Ngồi ngoài nhìn ae ghi bàn ngứa chân lắm đó! Ting ting cái là vào sân liền 😆",
  "⏳ Còn hơn 2 tiếng để \"chuộc\" lại suất đá chính, nhanh tay kẻo lỡ ae ơi!",
  "🎟️ Vé vào sân giá rẻ bất ngờ, thanh toán bằng QR trong app, có hiệu lực ngay lập tức!",
  "🫶 Quỹ khỏe thì đội mới khỏe, ae nhanh tay giúp Thủ quỹ đỡ réo nhé!",
  "🧹 Dọn sổ nợ nhẹ nhàng như dọn bóng trong vòng cấm, quét QR là xong 😁"
];
var CAU_HC_TRONG = [
  ["🎉 GHẾ CỔ VŨ TRỐNG TRƠN!", "Thủ quỹ cười tít mắt, Sao đỏ thất nghiệp hôm nay 😍"],
  ["🏆 SÒNG PHẲNG 100%!", "Cả đội đủ điều kiện ra sân, đỉnh của chóp 👏"],
  ["😇 SỔ NỢ SẠCH BONG!", "Tuần này Thủ quỹ được nghỉ réo, cảm ơn ae nhiều lắm!"],
  ["🥳 DANH SÁCH... KHÔNG CÓ AI!", "Hôm nay ai cũng được đá chính hết nha!"],
  ["🌈 TRỜI QUANG MÂY TẠNH!", "Không ai bị hạn chế, chiều nay chỉ việc đá cho sướng 😆"],
  ["🧼 KHÔNG MỘT VẾT NỢ!", "Ae đúng là tấm gương sáng của làng bóng Ocean Park ✨"],
  ["💯 ĐỘI HÌNH ĐỦ ĐIỀU KIỆN!", "Chỉ còn thiếu mỗi đôi giày và tinh thần thép 💪"]
];
var CAU_CI_TIEU_DE = [
  "👟 XỎ GIÀY THÔI AE ƠI!",
  "📍 CỔNG CHECK-IN SẮP MỞ!",
  "🔔 TING TING, TỚI GIỜ RA SÂN RỒI!",
  "⚽ TRÁI BÓNG ĐANG CHỜ AE ĐÓ!",
  "🚀 5 PHÚT NỮA LÀ CẤT CÁNH!",
  "🏟️ ECOPARK GỌI TÊN AE RỒI!",
  "⏰ CHUÔNG BÁO THỨC CỦA DÂN ĐÁ BÓNG"
];
var CAU_CI_MO = [
  "🔔 5 phút nữa mở cổng check-in, ai còn nằm điều hoà thì bật dậy thôi nào 😆",
  "🏃 Ae đang trên đường thì cứ từ từ, an toàn là trên hết, tới sân vẫn kịp mà!",
  "☕ Uống ngụm nước, xoay cổ chân, 14h00 mở cổng check-in tại sân rồi đó!",
  "😴 Ai đang ngủ trưa thì dậy thôi, giấc mơ ghi bàn đang chờ ngoài sân!",
  "👨‍👩‍👧 Xin phép vợ con xong chưa ae? Còn 5 phút nữa là mở check-in rồi 🤭",
  "🌤️ Trời đẹp thế này mà không ra sân thì phí cả tuổi xuân ae ơi!",
  "🍜 Ăn trưa xong chưa? Tiêu hoá vừa đẹp để chạy đó ae 😁"
];
var CAU_CI_AO = [
  "📸 Mặc nhầm màu là Sao đỏ \"chụp ảnh kỷ niệm\" liền đó nha!",
  "🎨 Mặc đúng màu kẻo đồng đội chuyền nhầm cho đối thủ 😂",
  "👀 Sao đỏ đã lau sạch ống kính, sẵn sàng săn áo sai màu!",
  "🌈 Đá bóng chứ không phải diễn thời trang, mặc đúng màu team nhé!",
  "🦺 Áo đúng màu = 50k còn nguyên trong ví, quá hời!",
  "🔍 Kiểm tra lại tủ đồ trước khi ra khỏi nhà nhé ae!",
  "🤳 Áo sai màu là lên ảnh Sao đỏ, nổi tiếng không mong muốn đó 😆"
];




/** Xoay vòng theo tuần: mỗi tuần một câu khác, đủ 7 câu mới lặp lại. */
function appXoay_(arr, ngay, lech) {
  var tuan = Math.floor(appParse_(ngay + " 12:00:00").getTime() / (7 * 86400000));
  return arr[((tuan + (lech || 0)) % arr.length + arr.length) % arr.length];
}
function appTranHomNay_() {
  var t = appTranHienTai_(), hom = appFmt_(new Date(), "yyyy-MM-dd");
  return t && t.ngay === hom && t.noiBo && t.trangThai !== "Hủy" && t.trangThai !== "Đã chốt" ? t : null;
}
/** Diễn giải lý do hạn chế cho vui. */
function appLyDoVui_(lyDo) {
  return String(lyDo || "").split(" · ").map(function (x) {
    var m;
    if ((m = x.match(/^Nợ quỹ (.+)$/))) return "quỹ " + m[1] + (/,/.test(m[1]) ? " rủ nhau đi phượt" : " còn đi lạc chưa về");
    if ((m = x.match(/^Chưa đóng quỹ (.+)$/))) return "quỹ " + m[1] + " đang trên đường về";
    if ((m = x.match(/^Nợ phạt thẻ team (.+)$/))) return m[1] + " thẻ team";
    if ((m = x.match(/^Nợ phạt (.+)$/))) return "còn hẹn hò " + m[1] + " với Sao đỏ 💘";
    if (/^Sai màu áo$/.test(x)) return "áo sai màu team 🎨";
    return x.toLowerCase();
  }).join(" + ");
}
function appTinHanChe_(t) {
  var ctx = appCtx_(), dd = appDd_(t.ma), hc = appHanChe_(ctx, t.ma, appVpTran_(t.ma)), D = appNgayVN_(t.ngay);
  var cam = [], h46 = [];
  Object.keys(hc).forEach(function (n) {
    if (appStr_((dd[n] || {})["Vote"]) === "NGHI") return;   // đã báo nghỉ thì thôi nhắc
    (hc[n].muc === "CAM" ? cam : h46).push("• " + nick(n, true) + ": " + appLyDoVui_(hc[n].lyDo));
  });
  var tn = APP_THU_NGHIEM ? " · THỬ NGHIỆM" : "";
  if (!cam.length && !h46.length) {
    var tr = appXoay_(CAU_HC_TRONG, t.ngay);
    return tin_(tr[0] + tn, [tr[1],
      "⚽ " + t.bongLan.replace(":", "h") + " tại " + t.san + ", ae mang theo đôi chân dẻo dai và tinh thần thép nhé 💪"]);
  }
  return tin_(appXoay_(CAU_HC_TIEU_DE, t.ngay).replace("{D}", D) + tn, [
    cam.length ? ["📢 Đội cổ vũ chính thức (không được vào sân):"].concat(cam) : "",
    h46.length ? ["⏱️ Hội \"hiệp 2 mới ra sân\" (từ phút 46):"].concat(h46) : "",
    appXoay_(CAU_HC_03, t.ngay, 3),
    appXoay_(CAU_HC_CHOT, t.ngay, 5).replace("{B}", t.bongLan.replace(":", "h")),
    APP_LINK ? "👉 " + APP_LINK : ""]);
}
function appBaoHanChe() {
  appNapTeams_();
  var t = appTranHomNay_(); if (!t) return;
  guiNhomPhu_(appTinHanChe_(t));
}
function appTinCheckin_(t) {
  var dd = appDd_(t.ma), hs = appHsMap_(), dem = appDemTeam_(), tong = 0;
  Object.keys(dd).forEach(function (n) {
    var v = appStr_(dd[n]["Vote"]); if (v !== "DUNG_GIO" && v !== "DI_MUON") return;
    tong++; var tm = appTeam_(appStr_((hs[n] || {})["Team"])); dem[dem[tm] != null ? tm : ""]++;
  });
  var hc = {}; try { hc = appHanChe_(appCtx_(), t.ma, appVpTran_(t.ma)); } catch (x) {}
  var coHc = Object.keys(hc).some(function (n) { return appStr_((dd[n] || {})["Vote"]) !== "NGHI"; });
  var ao = APP_THU_NGHIEM ? CAU_CI_AO.filter(function (x) { return !/50k/.test(x); }) : CAU_CI_AO;
  return tin_(appXoay_(CAU_CI_TIEU_DE, t.ngay) + (APP_THU_NGHIEM ? " · THỬ NGHIỆM" : ""), [
    appXoay_(CAU_CI_MO, t.ngay, 2),
    t.ao1 || t.ao2 ? ["👕 " + APP_TEAMS[0] + ": áo " + (t.ao1 || "?"), "👕 " + APP_TEAMS[1] + ": áo " + (t.ao2 || "?"), appXoay_(ao, t.ngay, 4)] : "",
    tong ? "🙋 " + tong + " ae đã hẹn hò với trái bóng chiều nay" + appChuoiTeam_(dem) : "",
    coHc ? "🚦 Đội trưởng nhớ soát đội hình nha: Đội cổ vũ ngồi ngoài cả trận, Hội hiệp 2 chờ phút 46 mới vào. Sai là thua 0-3 đó 😉" : "",
    ["📲 Tới sân, mở app, bấm \"📍 Check-in ngay\" là xong", "🔋 Điện thoại hết pin? Đã có Ban Cán sự lo!"],
    APP_LINK ? "👉 " + APP_LINK : ""]);
}
function appBaoCheckin() {
  appNapTeams_();
  var t = appTranHomNay_(); if (!t) return;
  guiNhomPhu_(appTinCheckin_(t));
}




// ---------- Xử thua 0-3 (dùng cầu thủ bị cấm / vào sân trước phút 46) ----------
var CAU_XU_THUA = [
  "Thắng trên sân nhưng thua trên app, đau hơn bị gỡ hòa phút bù giờ 💔",
  "Bài học xương máu: Đội trưởng soát quân kỹ hơn soát hóa đơn nhậu nhé 😅",
  "3 điểm bay theo gió, lần sau nhớ đọc kỹ tin nhắn 12h05 nha ae 🍃",
  "VAR của app đã lên tiếng, án đã tuyên thì không kháng cáo được đâu 😆",
  "Công cốc cả buổi chiều chạy hụt hơi chỉ vì một phút bất cẩn, chia buồn cùng team! 😭"
];
APP_API.xuThua = { quyen: "bcs", run: function (req, me) {
  var t = appTranTheoMa_(req.maTran), ben = parseInt(req.ben, 10);
  if (ben !== 1 && ben !== 2) throw appLoi_("Chọn team vi phạm");
  if (t.ngay > appFmt_(new Date(), "yyyy-MM-dd")) throw appLoi_("Trận chưa diễn ra");
  var T = appTeamsTran_(t), vp = T[ben - 1], an = T[2 - ben], lyDo = String(req.lyDo || "").trim().slice(0, 150);
  appLuuKqCu_({ maTran: t.ma, b1: ben === 1 ? 0 : 3, b2: ben === 1 ? 3 : 0,
    ghiChu: "⚖️ Xử thua 0-3: " + vp + " dùng cầu thủ bị hạn chế/cấm" + (lyDo ? " (" + lyDo + ")" : "") }, me);
  try {
    guiNhomPhu_(tin_("⚖️ XỬ THUA 0-3 " + appTenTran_(t).toUpperCase() + TN_(), [
      ["🏳️ " + vp + " 0 – 3 " + an, "📌 Lý do: dùng cầu thủ bị hạn chế/cấm" + (lyDo ? " (" + lyDo + ")" : ""), "✍️ Quyết định: " + nick(me.ten, true)],
      chon_(CAU_XU_THUA, t.ma + vp)]));
  } catch (x) { Logger.log(x); }
  return appKetQuaView_(me, appKhoaNhom_(t));
} };




// ---------- API giải đấu ----------




function appGiaiView_(me) {
  appTabTao_("GD"); appTabTao_("CD"); appTabTao_("DK");
  APP_GIAI_MAP_ = null;
  var m = appGiaiMap_(), hom = appFmt_(new Date(), "yyyy-MM-dd"), dsTran = appDsTran_(), D = appDocKq_(), hs = appHsMap_(), ds = docDanhSach(appSs_());
  var dk = {}; appDoc_("DK").forEach(function (r) { var k2 = appStr_(r["Mã giải"]); (dk[k2] = dk[k2] || []).push(appStr_(r["Họ và tên"])); });
  var chinhThuc = Object.keys(ds.info).filter(function (n) { return /^(active|a)$/i.test(ds.info[n].status); }).length;
  var giai = Object.keys(m).map(function (k2) {
    var g = m[k2], tr = dsTran.filter(function (t) { return t.maGiai === g.ma && t.trangThai !== "Hủy"; }).sort(function (a, b) { return a.ngay < b.ngay ? -1 : 1; });
    var o = { ma: g.ma, ten: g.ten, loai: g.loai, tu: g.tu, den: g.den, soVong: g.soVong, teams: g.teams, ao1: g.ao1, ao2: g.ao2, lePhi: g.lePhi, coc: g.coc, trangThai: g.trangThai, ghiChu: g.ghiChu,
      daDa: tr.filter(function (t) { return t.ngay <= hom; }).length, tongTran: tr.length,
      lich: tr.map(function (t) { var k3 = D.kq[t.ma]; return { ma: t.ma, ngayVN: appNgayVN_(t.ngay), ngay: t.ngay, vong: t.vong, doiThu: t.doiThu, gio: t.bongLan, san: t.san, kq: k3 ? k3.b1 + " – " + k3.b2 : "", trangThai: t.trangThai }; }) };
    if (g.loai === "Nội bộ") {
      o.doiHinh = g.teams.map(function (tm) { return Object.keys(hs).filter(function (n) { return appTeam_(appStr_(hs[n]["Team"])) === tm && !appStr_(hs[n]["Ngày rời"]); }).map(function (n) { return nick(n, true); }).sort(); });
      o.cap = appDoc_("CD").filter(function (r) { return appStr_(r["Mã giải"]) === g.ma; }).map(function (r) {
        return { a: appStr_(r["Cầu thủ A"]), b: appStr_(r["Cầu thủ B"]), aNick: appNick_(appStr_(r["Cầu thủ A"])), bNick: appNick_(appStr_(r["Cầu thủ B"])), aVe: appStr_(r["A về"]), bVe: appStr_(r["B về"]), luc: appStr_(r["Bốc lúc"], "yyyy-MM-dd HH:mm") };
      });
    } else {
      var ds2 = dk[g.ma] || [];
      o.dangKy = { so: ds2.length, tong: chinhThuc, tyLe: chinhThuc ? Math.round(ds2.length * 100 / chinhThuc) : 0, toi: me ? ds2.indexOf(me.ten) !== -1 : false, ten: ds2.map(function (n) { return nick(n, true); }) };
      try { appGiaiNgoaiThem_(o, g, me); } catch (x) { Logger.log(x); o.loiThem = String(x.message || x); }
    }
    return o;
  }).sort(function (a, b) { return a.tu < b.tu ? 1 : -1; });
  var giaoHuu = dsTran.filter(function (t) { return t.loai === "Giao hữu" && t.trangThai !== "Hủy"; }).sort(function (a, b) { return a.ngay < b.ngay ? 1 : -1; }).slice(0, 12)
    .map(function (t) { var k3 = D.kq[t.ma]; return { ma: t.ma, ngayVN: appNgayVN_(t.ngay), ngay: t.ngay, gio: t.bongLan, doiThu: t.doiThu, san: t.san, kq: k3 ? k3.b1 + " – " + k3.b2 : "", sapToi: t.ngay >= hom, ghiChu: t.ghiChu }; });
  var gh = appGiaiHienTai_();
  return { giai: giai, giaoHuu: giaoHuu, hienTai: gh ? gh.ma : "", admin: !!(me && me.admin), teamsMacDinh: APP_TEAMS,
    nguoi: Object.keys(hs).filter(function (n) { return !appStr_(hs[n]["Ngày rời"]) && (!ds.info[n] || !/^left$/i.test(ds.info[n].status)); })
      .map(function (n) { return { ten: n, nick: nick(n, true), viTri: ds.info[n] ? ds.info[n].pos : "", team: appTeam_(appStr_(hs[n]["Team"])) }; })
      .sort(function (a, b) { return a.nick.localeCompare(b.nick, "vi"); }) };
}




APP_API.giaiDau = { run: function (req, me) { return appGiaiView_(me); } };




APP_API.taoGiai = { quyen: "admin", run: function (req, me) {
  appTabTao_("GD");
  var loai = req.loai === "Giải ngoài" ? "Giải ngoài" : "Nội bộ", ten = String(req.tenGiai || "").trim().slice(0, 80), tu = String(req.tuNgay || "");
  if (!ten) throw appLoi_("Nhập tên giải");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tu)) throw appLoi_("Chọn ngày bắt đầu");
  var o = { "Tên giải": ten, "Loại": loai, "Từ ngày": tu, "Trạng thái": "Chuẩn bị", "Ghi chú": String(req.ghiChu || "").slice(0, 300), "Tạo bởi": me.ten };
  var ma = (loai === "Nội bộ" ? "NB" : "GN") + tu.replace(/-/g, "").slice(2), i = 2;
  while (appGiaiMap_()[ma]) ma = ma.replace(/-\d+$/, "") + "-" + (i++);
  o["Mã giải"] = ma;
  if (loai === "Nội bộ") {
    var n = parseInt(req.soVong, 10);
    if (!(n >= 1 && n <= 30)) throw appLoi_("Số vòng từ 1 đến 30 (thường 10–14)");
    var t1 = String(req.team1 || "").trim().slice(0, 40), t2 = String(req.team2 || "").trim().slice(0, 40);
    if (!t1 || !t2 || normalize(t1) === normalize(t2)) throw appLoi_("Đặt tên 2 team khác nhau");
    var den = appFmt_(new Date(appParse_(tu).getTime() + (n - 1) * 7 * 86400000), "yyyy-MM-dd");
    var trung = appGiaiNoiBo_().filter(function (g) { return g.tu <= den && (g.den || g.tu) >= tu; })[0];
    if (trung) throw appLoi_("Trùng thời gian với giải " + trung.ten);
    Object.assign(o, { "Đến ngày": den, "Số vòng": n, "Team 1": t1, "Team 2": t2, "Áo Team 1": String(req.ao1 || "").slice(0, 30), "Áo Team 2": String(req.ao2 || "").slice(0, 30) });
    var l = appKhoa_();
    try {
      appThem_("GD", o); APP_GIAI_MAP_ = null;
      for (var v = 1; v <= n; v++) {
        var ngay = appFmt_(new Date(appParse_(tu).getTime() + (v - 1) * 7 * 86400000), "yyyy-MM-dd");
        var co = appDsTran_().filter(function (t) { return t.ngay === ngay && t.noiBo; })[0];
        if (co) appSua_("TRAN", co.row, { "Mã giải": ma, "Vòng": v, "Áo Team 1": o["Áo Team 1"] || co.ao1, "Áo Team 2": o["Áo Team 2"] || co.ao2 });
        else appTaoTran_(ngay, { maGiai: ma, vong: v, ao1: o["Áo Team 1"], ao2: o["Áo Team 2"] });
      }
    } finally { l.releaseLock(); }
  } else {
    var den2 = String(req.denNgay || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(den2) || den2 < tu) throw appLoi_("Chọn ngày kết thúc");
    Object.assign(o, { "Đến ngày": den2, "Lệ phí": parseInt(String(req.lePhi || "").replace(/\D/g, ""), 10) || "", "Tiền cọc": parseInt(String(req.coc || "").replace(/\D/g, ""), 10) || "" });
    appThem_("GD", o);
  }
  APP_GIAI_MAP_ = null;
  return appGiaiView_(me);
} };




APP_API.suaGiai = { quyen: "admin", run: function (req, me) {
  var g = appGiaiMap_()[req.ma]; if (!g) throw appLoi_("Không thấy giải");
  var o = {};
  if (req.trangThai) { if (["Chuẩn bị", "Đang đá", "Kết thúc", "Hủy"].indexOf(req.trangThai) === -1) throw appLoi_("Trạng thái không hợp lệ"); o["Trạng thái"] = req.trangThai; }
  if (req.tenGiai) o["Tên giải"] = String(req.tenGiai).slice(0, 80);
  if (req.ghiChu != null) o["Ghi chú"] = String(req.ghiChu).slice(0, 300);
  if (g.loai === "Nội bộ" && req.team1 && req.team2) {
    var t1 = String(req.team1).trim(), t2 = String(req.team2).trim(), hs = appHsMap_();
    // đổi tên team: cập nhật luôn cột Team trong HỒ SƠ của người đang ở team cũ
    Object.keys(hs).forEach(function (n) { var cu = appStr_(hs[n]["Team"]); if (normalize(cu) === normalize(g.teams[0]) && t1 !== g.teams[0]) appSua_("HS", hs[n]._row, { "Team": t1 }); if (normalize(cu) === normalize(g.teams[1]) && t2 !== g.teams[1]) appSua_("HS", hs[n]._row, { "Team": t2 }); });
    o["Team 1"] = t1; o["Team 2"] = t2;
  }
  if (req.ao1 != null) o["Áo Team 1"] = String(req.ao1).slice(0, 30);
  if (req.ao2 != null) o["Áo Team 2"] = String(req.ao2).slice(0, 30);
  appSua_("GD", g.row, o);
  if (req.trangThai === "Hủy") appDsTran_().filter(function (t) { return t.maGiai === g.ma && t.trangThai === "Mở" && t.ngay >= appFmt_(new Date(), "yyyy-MM-dd"); })
    .forEach(function (t) { appSua_("TRAN", t.row, { "Trạng thái": "Hủy" }); });
  APP_GIAI_MAP_ = null;
  return appGiaiView_(me);
} };




APP_API.taoTranNgoai = { quyen: "admin", run: function (req, me) {
  var loai = req.loai === "Giải ngoài" ? "Giải ngoài" : "Giao hữu", ngay = String(req.ngay || ""), doi = String(req.doiThu || "").trim().slice(0, 60);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ngay)) throw appLoi_("Chọn ngày thi đấu");
  if (!doi) throw appLoi_("Nhập tên đối thủ");
  var gio = /^\d{1,2}:\d{2}$/.test(String(req.gio || "")) ? ("0" + req.gio).slice(-5) : APP_GIO.bongLan;
  if (loai === "Giải ngoài" && !appGiaiMap_()[req.maGiai]) throw appLoi_("Chọn giải");
  var lat = "", lng = "", td = String(req.toaDo || "").match(/(-?\d+[.,]\d+)\s*[,; ]\s*(-?\d+[.,]\d+)/);
  if (td) { lat = appSo_(td[1]); lng = appSo_(td[2]); }
  var han = appFmt_(new Date(appParse_(ngay + " " + gio + ":00").getTime() - 15 * 60000 - 1000), "HH:mm:ss");
  var l = appKhoa_();
  try { appTaoTran_(ngay, { loai: loai, maGiai: loai === "Giải ngoài" ? req.maGiai : "", doiThu: doi, gio: gio, hanCheckin: han, san: String(req.san || "").slice(0, 80), lat: lat, lng: lng, ghiChu: String(req.ghiChu || "").slice(0, 200) }); }
  finally { l.releaseLock(); }
  return appGiaiView_(me);
} };




APP_API.luuCap = { quyen: "admin", run: function (req, me) {
  var g = appGiaiMap_()[req.maGiai]; if (!g || g.loai !== "Nội bộ") throw appLoi_("Chọn giải nội bộ");
  var cap = Array.isArray(req.cap) ? req.cap : [], hs = appHsMap_(), da = {};
  cap.forEach(function (c) {
    if (!c || !hs[c[0]] || (c[1] && !hs[c[1]])) throw appLoi_("Cặp có tên chưa đúng");
    [c[0], c[1]].filter(String).forEach(function (n) { if (da[n]) throw appLoi_(nick(n, true) + " bị xếp 2 lần"); da[n] = 1; });
  });
  appTabTao_("CD");
  var l = appKhoa_();
  try {
    var sh = appTab_("CD"), rows = appDoc_("CD").filter(function (r) { return appStr_(r["Mã giải"]) === g.ma; }).map(function (r) { return r._row; }).sort(function (a, b) { return b - a; });
    rows.forEach(function (r) { sh.deleteRow(r); });
    cap.forEach(function (c, i) { appThem_("CD", { "Mã giải": g.ma, "Cặp": i + 1, "Cầu thủ A": c[0], "Cầu thủ B": c[1] || "" }); });
  } finally { l.releaseLock(); }
  return appGiaiView_(me);
} };




APP_API.bocTham = { quyen: "admin", run: function (req, me) {
  var g = appGiaiMap_()[req.maGiai]; if (!g || g.loai !== "Nội bộ") throw appLoi_("Chọn giải nội bộ");
  if (g.trangThai === "Kết thúc" || g.trangThai === "Hủy") throw appLoi_("Giải đã " + g.trangThai.toLowerCase());
  var l = appKhoa_();
  try {
    var hs = appHsMap_(), rows = appDoc_("CD").filter(function (r) { return appStr_(r["Mã giải"]) === g.ma; });
    if (!rows.length) throw appLoi_("Chưa có danh sách cặp");
    var dem = [0, 0], luc = appFmt_(new Date(), "yyyy-MM-dd HH:mm:ss"), le = [];
    rows.forEach(function (r) {
      var a = appStr_(r["Cầu thủ A"]), b = appStr_(r["Cầu thủ B"]);
      if (!b) { le.push(r); return; }
      var x = Math.random() < 0.5 ? 0 : 1;
      appSua_("CD", r._row, { "A về": g.teams[x], "B về": g.teams[1 - x], "Bốc lúc": luc, "Người bốc": me.ten });
      appSua_("HS", hs[a]._row, { "Team": g.teams[x] }); appSua_("HS", hs[b]._row, { "Team": g.teams[1 - x] });
      dem[0]++; dem[1]++;
    });
    le.forEach(function (r) {   // người lẻ: về team đang ít người hơn, bằng nhau thì bốc ngẫu nhiên
      var a = appStr_(r["Cầu thủ A"]), x = dem[0] === dem[1] ? (Math.random() < 0.5 ? 0 : 1) : (dem[0] < dem[1] ? 0 : 1);
      appSua_("CD", r._row, { "A về": g.teams[x], "Bốc lúc": luc, "Người bốc": me.ten });
      appSua_("HS", hs[a]._row, { "Team": g.teams[x] }); dem[x]++;
    });
  } finally { l.releaseLock(); }
  try {
    var v = appGiaiView_(me), gg = v.giai.filter(function (x) { return x.ma === g.ma; })[0];
    guiNhomPhu_(tin_("🎲 KẾT QUẢ BỐC THĂM CHIA TEAM · " + g.ten.toUpperCase() + TN_(), [
      ["👕 " + g.teams[0] + (g.ao1 ? " (áo " + g.ao1 + ")" : "") + ": " + gg.doiHinh[0].length + " ae", gg.doiHinh[0].join(", ")],
      ["👕 " + g.teams[1] + (g.ao2 ? " (áo " + g.ao2 + ")" : "") + ": " + gg.doiHinh[1].length + " ae", gg.doiHinh[1].join(", ")],
      "🗓️ " + g.soVong + " vòng · từ " + appNgayVN_(g.tu) + " đến " + appNgayVN_(g.den), chon_(CAU_BOC_THAM, g.ma + luc), APP_LINK ? "👉 Chi tiết: " + APP_LINK : ""]));
    return v;
  } catch (x) { Logger.log(x); return appGiaiView_(me); }
} };




APP_API.dangKyGiai = { run: function (req, me) {
  var g = appGiaiMap_()[req.maGiai]; if (!g || g.loai !== "Giải ngoài") throw appLoi_("Không thấy giải");
  appTabTao_("DK");
  var l = appKhoa_();
  try {
    var r = appDoc_("DK").filter(function (x) { return appStr_(x["Mã giải"]) === g.ma && appStr_(x["Họ và tên"]) === me.ten; })[0];
    if (r) appTab_("DK").deleteRow(r._row);
    else appThem_("DK", { "Mã giải": g.ma, "Họ và tên": me.ten, "Thời gian": appFmt_(new Date(), "yyyy-MM-dd HH:mm:ss") });
  } finally { l.releaseLock(); }
  return appGiaiView_(me);
} };




// ---------- TRÌNH ĐỘ, GỢI Ý CẶP, ĐỘI TRƯỞNG – LOGO TEAM, QUỸ THẺ TEAM ----------




var APP_VI_TRI = ["GK", "DF", "MF", "FW"];
var APP_MUC_MAX = 10;   // thang trình độ 1–10
APP_COT.GD = APP_COT.GD.concat(["Đội trưởng 1", "Đội phó 1", "Đội trưởng 2", "Đội phó 2", "Logo 1", "Logo 2", "Đã chia thẻ"]);
APP_TAB.PT = "PHẠT THẺ TEAM";
APP_COT.PT = ["Mã giải", "Team", "Họ và tên", "Số tiền", "Đã nộp", "Ngày tạo", "Ghi chú"];




/** Danh sách cầu thủ đăng ký giải: đội trưởng, đội phó lên đầu, rồi GK → SV → TV (A–Z theo tên cuối).
 *  Tab PHÍ GIẢI có cột "Đăng ký" đánh dấu (x / có) → chỉ lấy người được đánh dấu. Tối đa GIAI.soSuat người. */
function appDsDangKyGiai_() {
  var ctx = appCtx_(), NHOM = { GK: 0, Stu: 1, TV: 2 }, VT = {};
  var tenCuoi = function (n) { var p = String(n).split(" "); return p[p.length - 1] + " " + p.slice(0, -1).reverse().join(" "); };
  var chon = appChonDangKy_();
  var uuTien = function (n) { return n === GIAI.doiTruong ? 0 : n === GIAI.doiPho ? 1 : 2; };
  var ds = Object.keys(ctx.hs).filter(function (n) { var i = ctx.ds.info[n]; return i && !/^left$/i.test(i.status) && !appStr_(ctx.hs[n]["Ngày rời"]) && (!chon || chon[n]); })
    .map(function (n) { var h = ctx.hs[n], pos = ctx.ds.info[n].pos, vt = appViTri_(h, pos); return { ten: n, pos: pos, h: h, vt: VT[vt] || vt }; })
    .sort(function (a, b) { return (uuTien(a.ten) - uuTien(b.ten)) || ((a.pos in NHOM ? NHOM[a.pos] : 2) - (b.pos in NHOM ? NHOM[b.pos] : 2)) || tenCuoi(a.ten).localeCompare(tenCuoi(b.ten), "vi"); });
  var n = GIAI.soSuat > 0 ? GIAI.soSuat : ds.length;
  return { ds: ds.slice(0, n), boRa: ds.slice(n).map(function (x) { return x.ten; }), coChon: !!chon, soO: GIAI.soSuat > 0 ? GIAI.soSuat : ds.length };
}

/** Cột "Đăng ký" (tab PHÍ GIẢI): tên → 1 cho người được đánh dấu x / có. Không ai đánh dấu → null (lấy tất cả). */
function appChonDangKy_() {
  var sh = appSs_().getSheetByName(GIAI.tab); if (!sh) return null;
  var v = sh.getDataRange().getValues(), h = v[0].map(function (x) { return normalize(x).trim(); }), cT = h.indexOf("ho va ten"), cD = h.indexOf("dang ky");
  if (cT < 0 || cD < 0) return null;
  var m = {}; for (var r = 1; r < v.length; r++) if (/^(x|co|1|v|yes|true)$/.test(normalize(v[r][cD]).trim())) m[String(v[r][cT]).trim()] = 1;
  return Object.keys(m).length ? m : null;
}

// ---------- ĐĂNG KÝ ĐÁ GIẢI (v18): thành viên bấm đăng ký → admin duyệt → "x" ở cột Đăng ký tab PHÍ GIẢI ----------
/** Cột Đăng ký: "x" = đã duyệt (vào danh sách thi đấu, phải đóng phí giải) · "chờ" = chờ admin duyệt · trống = đá nội bộ. */
function appDkGiai_() {
  var sh = appSs_().getSheetByName(GIAI.tab), out = {}; if (!sh) return out;
  var v = sh.getDataRange().getValues(), h = v[0].map(function (x) { return normalize(x).trim(); });
  var c = { ten: h.indexOf("ho va ten"), loai: h.indexOf("type") >= 0 ? h.indexOf("type") : h.indexOf("loai"), phi: h.indexOf("phi giai"), da: h.indexOf("da dong giai"), con: h.indexOf("con thieu"), gc: h.indexOf("ghi chu"), dk: h.indexOf("dang ky") };
  for (var r = 1; r < v.length; r++) {
    var n = String(v[r][c.ten]).trim(); if (!n) continue;
    var d = c.dk < 0 ? "" : normalize(v[r][c.dk]).trim();
    out[n] = { row: r + 1, c: c, tt: /^(x|co|1|v|yes|true)$/.test(d) ? "da" : d === "cho" ? "cho" : "chua", da: c.da < 0 ? 0 : soTien_(v[r][c.da]), gc: c.gc < 0 ? "" : String(v[r][c.gc] || "") };
  }
  return out;
}
function appGhiDkGiai_(ten, tt, ghiChu) {
  var sh = appSs_().getSheetByName(GIAI.tab); if (!sh) throw appLoi_("Không thấy tab " + GIAI.tab);
  var m = appDkGiai_(), x = m[ten], info = docDanhSach(appSs_()).info[ten];
  if (!info) throw appLoi_("Không thấy " + ten + " trong sổ quỹ");
  var phi = tt === "da" ? phiGiai_(info.pos) : 0, loai = info.type;
  if (!x) {
    var hd = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0], row = hd.map(function () { return ""; });
    var dat = function (key, val) { var i = hd.map(function (y) { return normalize(y).trim(); }).indexOf(key); if (i >= 0) row[i] = val; };
    dat("ho va ten", ten); dat("type", loai); dat("loai", loai); dat("phi giai", phi); dat("da dong giai", 0); dat("con thieu", phi); dat("quy dong dan", 0);
    dat("ghi chu", ghiChu || ""); dat("dang ky", tt === "da" ? "x" : tt === "cho" ? "chờ" : "");
    sh.appendRow(row); return;
  }
  var c = x.c, r = x.row;
  if (c.dk >= 0) sh.getRange(r, c.dk + 1).setValue(tt === "da" ? "x" : tt === "cho" ? "chờ" : "");
  if (c.phi >= 0) sh.getRange(r, c.phi + 1).setValue(phi);
  if (c.con >= 0) sh.getRange(r, c.con + 1).setValue(Math.max(0, phi - x.da));
  if (ghiChu && c.gc >= 0) sh.getRange(r, c.gc + 1).setValue((x.gc ? x.gc + " · " : "") + ghiChu);
}
function appBaoNhomDk_(text) { try { guiNhomPhu_(text); } catch (e) { Logger.log(e); } }

/** Thành viên: đăng ký / huỷ đăng ký (khi còn chờ duyệt). */
APP_API.dkGiai = { run: function (req, me) {
  var l = appKhoa_();
  try {
    var x = appDkGiai_()[me.ten], tt = x ? x.tt : "chua";
    if (req.huy) {
      if (tt === "da") throw appLoi_("Bạn đã có tên trong danh sách thi đấu. Muốn rút thì báo admin (liên quan phí giải và áo đấu).");
      if (tt === "cho") appGhiDkGiai_(me.ten, "chua", appFmt_(new Date(), "dd/MM") + " tự huỷ đăng ký");
    } else {
      if (!GIAI.moDangKy) throw appLoi_("Đã khoá đăng ký " + GIAI.ten);
      if (tt !== "chua") throw appLoi_(tt === "da" ? "Bạn đã có tên trong danh sách thi đấu" : "Bạn đã đăng ký, đang chờ admin duyệt");
      appGhiDkGiai_(me.ten, "cho", appFmt_(new Date(), "dd/MM HH:mm") + " đăng ký qua app");
      appBaoNhomDk_(tin_("📝 ĐĂNG KÝ ĐÁ GIẢI", [nick(me.ten, true) + " vừa đăng ký đá " + GIAI.ten + ". Admin vào app duyệt nhé 👀"]));
    }
  } finally { l.releaseLock(); }
  return { vi: appVi_(me.ten, appCtx_()) };
} };

/** Admin: danh sách chờ duyệt + đã duyệt. */
APP_API.dsDkGiai = { quyen: "admin", run: function () {
  var m = appDkGiai_(), ds = docDanhSach(appSs_()), out = { ten: GIAI.ten, mo: GIAI.moDangKy, cho: [], da: [] };
  Object.keys(m).forEach(function (n) {
    if (m[n].tt === "chua") return;
    var inf = ds.info[n] || {}, pos = inf.pos || "", phi = phiGiai_(pos);
    (m[n].tt === "cho" ? out.cho : out.da).push({ ten: n, nick: nick(n, true), loai: (inf.type || "") + (pos === "GK" ? " · GK" : ""), phi: phi, da: m[n].da });
  });
  out.da.sort(function (a, b) { return a.nick.localeCompare(b.nick, "vi"); });
  return out;
} };

/** Admin: duyệt (vào danh sách, phát sinh phí giải) · từ chối (về đá nội bộ) · rút người đã duyệt (phí giải về 0, tiền đã đóng xử lý khi quyết toán). */
APP_API.duyetDkGiai = { quyen: "admin", run: function (req, me) {
  var ten = String(req.ten2 || "").trim(), hd = String(req.hanhDong || "");
  var l = appKhoa_();
  try {
    var x = appDkGiai_()[ten], tt = x ? x.tt : "chua", ngay = appFmt_(new Date(), "dd/MM");
    if (hd === "duyet") {
      if (tt === "da") throw appLoi_(ten + " đã được duyệt");
      appGhiDkGiai_(ten, "da", ngay + " " + me.ten + " duyệt");
      var info = docDanhSach(appSs_()).info[ten] || {};
      appBaoNhomDk_(tin_("✅ DANH SÁCH THI ĐẤU +1", [nick(ten, true) + " đã có tên đá " + GIAI.ten + ".",
        "💳 Phí giải " + k(phiGiai_(info.pos)) + " (đã gồm áo đấu 220k). Nộp qua app: Quỹ › Ví của tôi › QR \"Phí giải\", nội dung TÊN + PHI GIAI."]));
    } else if (hd === "tuchoi") {
      if (tt !== "cho") throw appLoi_(ten + " không ở trạng thái chờ duyệt");
      appGhiDkGiai_(ten, "chua", ngay + " " + me.ten + " không duyệt");
    } else if (hd === "rut") {
      if (tt !== "da") throw appLoi_(ten + " chưa có trong danh sách thi đấu");
      appGhiDkGiai_(ten, "chua", ngay + " rút khỏi giải (" + me.ten + ")" + (x.da ? ", đã đóng " + k(x.da) + " → xử lý khi quyết toán" : ""));
    } else throw appLoi_("Thao tác không hợp lệ");
  } finally { l.releaseLock(); }
  return APP_API.dsDkGiai.run(req, me);
} };

/** PDF A4 dọc (Google Slides): nền trắng ngà, logo góc trái, tiêu đề, đội trưởng/đội phó, 25 ô ảnh (12 + 13).
 *  Cần bật dịch vụ nâng cao "Google Slides API" (Dịch vụ › + › Google Slides API). */
function appPdfDangKy_() {
  // Vẽ bằng 1 lần Slides API batchUpdate (nhanh, không vượt 6 phút); ảnh chèn riêng bằng SlidesApp (1 lệnh/ảnh).
  if (typeof Slides === "undefined") throw appLoi_("Cần bật dịch vụ Google Slides API (Apps Script › Dịch vụ › + › Google Slides API)");
  var C = { xanh: "#0A2E52", ngoc: "#1CA39E", nga: "#F8F8F1", trang: "#FFFFFF", xam: "#EFEDE2", chu2: "#5A625E" }, FONT = "Be Vietnam Pro";
  var L = appDsDangKyGiai_(), ds = L.ds, tg = appFmt_(new Date(), "yyyyMMdd_HHmm");
  var mau; try { mau = DriveApp.getFileById(GIAI.mauA4); } catch (e) { throw appLoi_("Không thấy file mẫu A4 \"OCFC_Mau_A4_DanhSachDangKy\" trên Drive – báo Claude tạo lại"); }
  var id = mau.makeCopy("OCFC_DangKyThiDau_" + tg + " (tạm)").getId();
  var pres = SlidesApp.openById(id), s1 = pres.getSlides()[0], W = pres.getPageWidth(), H = pres.getPageHeight();
  s1.getPageElements().forEach(function (e) { e.remove(); });
  var soO = L.soO, trangs = [s1];
  for (var t = 1; t < 1 + Math.ceil(Math.max(0, soO - GIAI.trang1) / GIAI.moiTrang); t++) trangs.push(pres.appendSlide(SlidesApp.PredefinedLayout.BLANK));
  var pid = trangs.map(function (sl) { return sl.getObjectId(); });

  var M = 34, COT = 4, GAP = 10, CW = (W - 2 * M - (COT - 1) * GAP) / COT, PW = 96, PH = 128, CH = 182;
  function viTri(k) {
    var sau = k >= GIAI.trang1, ti = sau ? 1 + Math.floor((k - GIAI.trang1) / GIAI.moiTrang) : 0, kk = sau ? (k - GIAI.trang1) % GIAI.moiTrang : k;
    var x = M + (kk % COT) * (CW + GAP), y = (sau ? 30 : 146) + Math.floor(kk / COT) * (CH + GAP);
    return { ti: ti, x: x, y: y, px: x + (CW - PW) / 2, py: y + 8 };
  }

  // 1) Ảnh (logo + ảnh cầu thủ 3:4) – chèn thẳng đúng vị trí, mỗi ảnh 1 lệnh
  try { var lb = UrlFetchApp.fetch(APP_LINK.replace(/\/?$/, "/") + "logo-full.png").getBlob(); s1.insertImage(lb, M - 4, 22, 92, 82); } catch (e) {}
  var coAnh = {};
  for (var k = 0; k < soO; k++) {
    var x0 = ds[k], idA = x0 ? appStr_(x0.h["Ảnh đại diện"]) : ""; if (!idA) continue;
    var v = viTri(k);
    try { trangs[v.ti].insertImage(DriveApp.getFileById(idA).getBlob(), v.px, v.py, PW, PH); coAnh[k] = 1; } catch (e) {}
  }
  pres.saveAndClose();

  // 2) Toàn bộ khung, chữ, màu – 1 lần batchUpdate
  var R = [], dem = 0, sau = {};   // sau: trang → các khung nền cần đẩy ra sau ảnh
  function oid() { return "o" + (++dem) + "_" + tg.replace(/\D/g, ""); }
  function mau_(hex) { return { solidFill: { color: { rgbColor: rgb_(hex) } } }; }
  function ep(page, x, y, w, h) { return { pageObjectId: page, size: { width: { magnitude: w, unit: "PT" }, height: { magnitude: h, unit: "PT" } }, transform: { scaleX: 1, scaleY: 1, translateX: x, translateY: y, unit: "PT" } }; }
  function hop(page, kieu, x, y, w, h, nen, vien, day, raSau) {
    var i0 = oid();
    R.push({ createShape: { objectId: i0, shapeType: kieu, elementProperties: ep(page, x, y, w, h) } });
    R.push({ updateShapeProperties: { objectId: i0, fields: "shapeBackgroundFill,outline,contentAlignment", shapeProperties: {
      shapeBackgroundFill: nen ? mau_(nen) : { propertyState: "NOT_RENDERED" },
      outline: vien ? { outlineFill: mau_(vien), weight: { magnitude: day || 1, unit: "PT" } } : { propertyState: "NOT_RENDERED" }, contentAlignment: "MIDDLE" } } });
    if (raSau) (sau[page] = sau[page] || []).push(i0);
    return i0;
  }
  function chu(page, txt, x, y, w, h, size, mauChu, dam, canh, i0) {
    if (!i0) { i0 = oid(); R.push({ createShape: { objectId: i0, shapeType: "TEXT_BOX", elementProperties: ep(page, x, y, w, h) } });
      R.push({ updateShapeProperties: { objectId: i0, fields: "contentAlignment", shapeProperties: { contentAlignment: "MIDDLE" } } }); }
    if (!txt) return i0;
    R.push({ insertText: { objectId: i0, text: txt } });
    R.push({ updateTextStyle: { objectId: i0, textRange: { type: "ALL" }, fields: "fontFamily,fontSize,foregroundColor,bold",
      style: { fontFamily: FONT, fontSize: { magnitude: size, unit: "PT" }, foregroundColor: { opaqueColor: { rgbColor: rgb_(mauChu) } }, bold: !!dam } } });
    R.push({ updateParagraphStyle: { objectId: i0, textRange: { type: "ALL" }, fields: "alignment", style: { alignment: canh || "CENTER" } } });
    return i0;
  }
  pid.forEach(function (p) { R.push({ updatePageProperties: { objectId: p, fields: "pageBackgroundFill.solidFill.color", pageProperties: { pageBackgroundFill: mau_(C.nga) } } }); });
  // đầu trang 1
  var p1 = pid[0];
  chu(p1, "DANH SÁCH ĐĂNG KÝ THI ĐẤU", M + 70, 30, W - 2 * (M + 70), 34, 22, C.xanh, true);
  chu(p1, GIAI.ten.toUpperCase(), M + 70, 64, W - 2 * (M + 70), 18, 11, C.ngoc, true);
  hop(p1, "RECTANGLE", W / 2 - 40, 88, 80, 2.5, C.ngoc, null);
  var dt = "Đội trưởng: " + GIAI.doiTruong + "\nĐội phó: " + GIAI.doiPho, tdp = chu(p1, dt, W / 2, 100, W / 2 - M, 34, 11, C.xanh, false, "END");
  ["Đội trưởng:", "Đội phó:"].forEach(function (kw) { var a = dt.indexOf(kw); R.push({ updateTextStyle: { objectId: tdp, textRange: { type: "FIXED_RANGE", startIndex: a, endIndex: a + kw.length }, fields: "bold", style: { bold: true } } }); });
  // lưới ô
  for (var k2 = 0; k2 < soO; k2++) {
    var q = viTri(k2), pg = pid[q.ti], m = ds[k2];
    hop(pg, "ROUND_RECTANGLE", q.x, q.y, CW, CH, C.trang, C.xanh, 1.25, true);          // nền ô (đẩy ra sau ảnh)
    hop(pg, "RECTANGLE", q.px, q.py, PW, PH, C.xam, null, 0, true);                      // nền khung ảnh
    if (m && !coAnh[k2]) chu(pg, "Chưa có ảnh", q.px, q.py, PW, PH, 8, C.chu2, false);
    hop(pg, "RECTANGLE", q.px, q.py, PW, PH, null, C.xanh, 1.25);                         // viền ảnh xanh biển sâu
    if (!m) continue;
    if (m.ten === GIAI.doiTruong) { var cid = hop(pg, "ELLIPSE", q.px - 7, q.py - 7, 22, 22, C.ngoc, C.trang, 1.5); chu(pg, "C", 0, 0, 0, 0, 10, C.trang, true, "CENTER", cid); }
    var so = appStr_(m.h["Số áo"]), ns = appStr_(m.h["Ngày sinh"]).split("-"), ngay = ns.length === 3 ? ns[2] + "/" + ns[1] + "/" + ns[0] : "";
    chu(pg, (k2 + 1) + ". " + m.ten, q.x + 3, q.py + PH + 3, CW - 6, 16, 8.5, C.xanh, true);
    chu(pg, (so ? "Số áo " + so + " · " : "") + (m.vt || ""), q.x + 3, q.py + PH + 18, CW - 6, 12, 7.5, C.ngoc, true);
    if (ngay) chu(pg, ngay, q.x + 3, q.py + PH + 30, CW - 6, 12, 7.5, C.chu2, false);
  }
  Object.keys(sau).forEach(function (pg2) { R.push({ updatePageElementsZOrder: { pageElementObjectIds: sau[pg2], operation: "SEND_TO_BACK" } }); });   // giữ thứ tự: nền ô dưới, nền ảnh trên
  for (var b = 0; b < R.length; b += 450) Slides.Presentations.batchUpdate({ requests: R.slice(b, b + 450) }, id);

  var src = DriveApp.getFileById(id), pdf = DriveApp.getFolderById(REPORT_FOLDER_ID).createFile(src.getAs("application/pdf")).setName("OCFC_DangKyThiDau_" + tg + ".pdf");
  pdf.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  src.setTrashed(true);
  return { url: "https://drive.google.com/file/d/" + pdf.getId() + "/view", soNguoi: ds.length, boRa: L.boRa,
    thieuAnh: ds.filter(function (x) { return !appStr_(x.h["Ảnh đại diện"]); }).map(function (x) { return nick(x.ten, true); }) };
}
/** Chạy tay 1 lần trong trình soạn thảo để cấp quyền Google Docs và thử tạo PDF danh sách đăng ký. */
function xemThuPdfDangKy() { Logger.log(JSON.stringify(appPdfDangKy_())); }
function appViTri_(h, pos) {
  var v = viTriChuan_((h || {})["Vị trí đá"]); if (v) return v;
  return String(pos || "").toUpperCase() === "GK" ? "GK" : "";
}
function appTrinhDo_(h) { var b = appSo_((h || {})["Trình độ BCS"]), t = appSo_((h || {})["Trình độ tự nhận"]); return { muc: b || t || 0, bcs: b || 0, tuNhan: t || 0 }; }




// giải: thêm đội trưởng, đội phó, logo; nạp lại map khi cột mới
var appGiaiMapGoc_ = appGiaiMap_;
appGiaiMap_ = function () {
  if (APP_GIAI_MAP_) return APP_GIAI_MAP_;
  if (appSs_().getSheetByName(APP_TAB.GD)) appDamBaoCot_("GD");
  var m = appGiaiMapGoc_();
  if (appSs_().getSheetByName(APP_TAB.GD)) appDoc_("GD").forEach(function (r) {
    var g = m[appStr_(r["Mã giải"])]; if (!g) return;
    g.dt = [appStr_(r["Đội trưởng 1"]), appStr_(r["Đội trưởng 2"])]; g.dp = [appStr_(r["Đội phó 1"]), appStr_(r["Đội phó 2"])];
    g.logo = [appStr_(r["Logo 1"]), appStr_(r["Logo 2"])]; g.daChiaThe = appStr_(r["Đã chia thẻ"]);
  });
  return m;
};




function appChuyenCanMap_() {
  var chot = {}; appDsTran_().forEach(function (t) { if (t.trangThai === "Đã chốt" && t.noiBo) chot[t.ma] = 1; });
  var tong = Object.keys(chot).length, co = {};
  appDoc_("DD").forEach(function (r) { if (chot[appStr_(r["Mã trận"])] && appStr_(r["Check-in"], "yyyy-MM-dd HH:mm:ss")) { var n = appStr_(r["Họ và tên"]); co[n] = (co[n] || 0) + 1; } });
  var out = {}; Object.keys(co).forEach(function (n) { out[n] = tong ? Math.round(co[n] * 100 / tong) : 0; });
  return { tyLe: out, tong: tong };
}




/** Gợi ý cặp: cùng vị trí → trình độ gần nhất → chuyên cần gần nhất. Dư mỗi vị trí ghép chéo theo trình độ; cuối cùng còn 1 người là người lẻ. */
function appGoiYCap_() {
  var ds = docDanhSach(appSs_()), hs = appHsMap_(), cc = appChuyenCanMap_(), hom = appFmt_(new Date(), "yyyy-MM-dd");
  var ng = Object.keys(ds.info).filter(function (n) { return /^(active|a)$/i.test(ds.info[n].status) && !appStr_((hs[n] || {})["Ngày rời"]) && !appDangNghi_(hs[n], hom); })
    .map(function (n) { var td = appTrinhDo_(hs[n]); return { ten: n, nick: nick(n, true), viTri: appViTri_(hs[n], ds.info[n].pos) || "Chưa rõ", muc: td.muc, cc: cc.tyLe[n] || 0 }; });
  var sx = function (a, b) { return b.muc - a.muc || b.cc - a.cc || a.nick.localeCompare(b.nick, "vi"); };
  var cap = [], du = [], nhom = {};
  ng.forEach(function (x) { (nhom[x.viTri] = nhom[x.viTri] || []).push(x); });
  APP_VI_TRI.concat(["Chưa rõ"]).forEach(function (vt) {
    var a = (nhom[vt] || []).sort(sx);
    for (var i = 0; i + 1 < a.length; i += 2) cap.push({ a: a[i], b: a[i + 1], cungViTri: true });
    if (a.length % 2) du.push(a[a.length - 1]);
  });
  du.sort(sx);
  for (var j = 0; j + 1 < du.length; j += 2) cap.push({ a: du[j], b: du[j + 1], cungViTri: false });
  var le = du.length % 2 ? du[du.length - 1] : null;
  var f = function (x) { return { ten: x.ten, nick: x.nick, viTri: x.viTri, muc: x.muc, cc: x.cc }; };
  return { cap: cap.map(function (c) { return { a: f(c.a), b: f(c.b), cungViTri: c.cungViTri, lechMuc: Math.abs(c.a.muc - c.b.muc) }; }), le: le ? f(le) : null, soTranCc: cc.tong };
}




/** Quỹ thẻ team của giải: thẻ vàng/đỏ (VI PHẠM, nguồn Kết quả trận) theo team, chia đều cho thành viên team. */
function appQuyThe_(g) {
  var maTran = {}; appDsTran_().forEach(function (t) { if (t.maGiai === g.ma) maTran[t.ma] = 1; });
  var o = {}; g.teams.forEach(function (tm) { o[tm] = { team: tm, vang: 0, doo: 0, tien: 0, thuNghiem: 0 }; });
  appDoc_("VP").forEach(function (r) {
    var ml = appStr_(r["Mã lỗi"]), st = appStr_(r["Trạng thái"]), tm = appTeam_(appStr_(r["Đối tượng"]));
    if (!maTran[appStr_(r["Mã trận"])] || (ml !== "THE_VANG" && ml !== "THE_DO") || st === "Hủy" || !o[tm]) return;
    if (/thu nghiem/.test(normalize(st))) { o[tm].thuNghiem++; return; }
    if (ml === "THE_VANG") o[tm].vang++; else o[tm].doo++;
    o[tm].tien += Number(r["Số tiền"]) || 0;
  });
  var hs = appHsMap_(), ds = docDanhSach(appSs_());
  return g.teams.map(function (tm) {
    var x = o[tm], tv = Object.keys(hs).filter(function (n) { return appTeam_(appStr_(hs[n]["Team"])) === tm && !appStr_(hs[n]["Ngày rời"]) && ds.info[n] && !/^left$/i.test(ds.info[n].status); });
    x.soNguoi = tv.length; x.thanhVien = tv; x.moiNguoi = tv.length && x.tien ? Math.ceil(x.tien / tv.length / 1000) * 1000 : 0;
    return x;
  });
}
function appNoTheDoi_() {
  var out = {}; if (!appSs_().getSheetByName(APP_TAB.PT)) return out;
  appDoc_("PT").forEach(function (r) {
    var n = appStr_(r["Họ và tên"]), con = (Number(r["Số tiền"]) || 0) - (Number(r["Đã nộp"]) || 0);
    if (!n || con <= 0) return;
    var x = out[n] = out[n] || { con: 0, rows: [] };
    x.con += con; x.rows.push({ row: r._row, con: con, daNop: Number(r["Đã nộp"]) || 0 });
  });
  return out;
}
function appLuuLogo_(b64, ten) {
  var data = String(b64).replace(/^data:image\/\w+;base64,/, "");
  if (data.length > 3 * 1024 * 1024) throw appLoi_("Ảnh logo quá lớn");
  var f = appThuMucAnh_().createFile(Utilities.newBlob(Utilities.base64Decode(data), "image/png", ten + ".png"));
  f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);   // logo team hiện công khai trong app
  return "https://drive.google.com/thumbnail?id=" + f.getId() + "&sz=w256";
}




// bổ sung vào màn hình Giải đấu: đội trưởng/đội phó, logo, quỹ thẻ
var appGiaiViewGoc_ = appGiaiView_;
appGiaiView_ = function (me) {
  APP_GIAI_MAP_ = null;
  var v = appGiaiViewGoc_(me), m = appGiaiMap_();
  v.giai.forEach(function (o) {
    var g = m[o.ma]; if (!g || g.loai !== "Nội bộ") return;
    o.dt = g.dt.map(appNick_); o.dp = g.dp.map(appNick_); o.dtTen = g.dt; o.dpTen = g.dp; o.logo = g.logo; o.daChiaThe = g.daChiaThe;
    o.quyThe = appQuyThe_(g).map(function (x) { return { team: x.team, vang: x.vang, doo: x.doo, tien: x.tien, soNguoi: x.soNguoi, moiNguoi: x.moiNguoi, thuNghiem: x.thuNghiem }; });
    o.tvTeam = g.teams.map(function (tm) { var hs = appHsMap_(); return Object.keys(hs).filter(function (n) { return appTeam_(appStr_(hs[n]["Team"])) === tm && !appStr_(hs[n]["Ngày rời"]); }).map(function (n) { return { ten: n, nick: nick(n, true) }; }); });
    o.suaTeam = [0, 1].map(function (i) { return !!(me && (me.admin || g.dt[i] === me.ten || g.dp[i] === me.ten)); });
  });
  v.thuNghiem = APP_THU_NGHIEM;
  return v;
};




APP_API.goiYCap = { quyen: "admin", run: function () { return appGoiYCap_(); } };




APP_API.chamTrinhDo = { quyen: "bcs", run: function (req, me) {
  var ten2 = String(req.ten2 || "").trim(), muc = String(req.muc == null ? "" : req.muc).trim();
  if (muc && !(+muc >= 1 && +muc <= APP_MUC_MAX)) throw appLoi_("Trình độ từ 1 đến " + APP_MUC_MAX);
  var l = appKhoa_();
  try { var h = appHsMap_()[ten2]; if (!h) throw appLoi_("Không thấy " + ten2); appSua_("HS", h._row, { "Trình độ BCS": muc ? +muc : "" }); } finally { l.releaseLock(); }
  return APP_API.dsTrinhDo.run(req, me);
} };
APP_API.dsTrinhDo = { quyen: "bcs", run: function () {
  var ds = docDanhSach(appSs_()), hs = appHsMap_(), cc = appChuyenCanMap_();
  return { max: APP_MUC_MAX, viTri: APP_VI_TRI, ds: Object.keys(hs).filter(function (n) { return !appStr_(hs[n]["Ngày rời"]) && (!ds.info[n] || !/^left$/i.test(ds.info[n].status)); })
    .map(function (n) { var td = appTrinhDo_(hs[n]); return { ten: n, nick: nick(n, true), viTri: appViTri_(hs[n], (ds.info[n] || {}).pos) || "Chưa rõ", tuNhan: td.tuNhan, bcs: td.bcs, cc: cc.tyLe[n] || 0 }; })
    .sort(function (a, b) { return APP_VI_TRI.indexOf(a.viTri) - APP_VI_TRI.indexOf(b.viTri) || a.nick.localeCompare(b.nick, "vi"); }) };
} };




APP_API.ganDoiTruong = { quyen: "admin", run: function (req, me) {
  var g = appGiaiMap_()[req.maGiai]; if (!g || g.loai !== "Nội bộ") throw appLoi_("Chọn giải nội bộ");
  var i = +req.idx; if (i !== 0 && i !== 1) throw appLoi_("Chọn team");
  var hs = appHsMap_(), dt = String(req.dt || "").trim(), dp = String(req.dp || "").trim();
  [dt, dp].forEach(function (n) { if (n && !hs[n]) throw appLoi_("Tên chưa đúng: " + n); });
  if (dt && dp && dt === dp) throw appLoi_("Đội trưởng và đội phó phải là 2 người");
  var o = {}; o["Đội trưởng " + (i + 1)] = dt; o["Đội phó " + (i + 1)] = dp;
  appSua_("GD", g.row, o); APP_GIAI_MAP_ = null;
  return appGiaiView_(me);
} };




APP_API.suaTeam = { run: function (req, me) {
  var g = appGiaiMap_()[req.maGiai]; if (!g || g.loai !== "Nội bộ") throw appLoi_("Chọn giải nội bộ");
  var i = +req.idx; if (i !== 0 && i !== 1) throw appLoi_("Chọn team");
  if (!me.admin && g.dt[i] !== me.ten && g.dp[i] !== me.ten) throw appLoi_("Chỉ đội trưởng, đội phó của team hoặc admin được sửa");
  var o = {};
  if (req.tenTeam != null) {
    var ten = String(req.tenTeam).trim().slice(0, 40);
    if (!ten) throw appLoi_("Nhập tên team");
    if (normalize(ten) === normalize(g.teams[1 - i])) throw appLoi_("Trùng tên team kia");
    if (ten !== g.teams[i]) {
      var hs = appHsMap_();
      Object.keys(hs).forEach(function (n) { if (normalize(appStr_(hs[n]["Team"])) === normalize(g.teams[i])) appSua_("HS", hs[n]._row, { "Team": ten }); });
      appDoc_("VP").forEach(function (r) { if (normalize(appStr_(r["Đối tượng"])) === normalize(g.teams[i])) appSua_("VP", r._row, { "Đối tượng": ten }); });
      if (appSs_().getSheetByName(APP_TAB.SK)) appDoc_("SK").forEach(function (r) { if (normalize(appStr_(r["Team"])) === normalize(g.teams[i])) appSua_("SK", r._row, { "Team": ten }); });
      o["Team " + (i + 1)] = ten;
    }
  }
  if (req.ao != null) o["Áo Team " + (i + 1)] = String(req.ao).slice(0, 30);
  if (req.logo) o["Logo " + (i + 1)] = appLuuLogo_(req.logo, "logo_" + g.ma + "_" + (i + 1));
  appSua_("GD", g.row, o); APP_GIAI_MAP_ = null;
  return appGiaiView_(me);
} };




APP_API.chotQuyThe = { quyen: "admin", run: function (req, me) {
  var g = appGiaiMap_()[req.maGiai]; if (!g || g.loai !== "Nội bộ") throw appLoi_("Chọn giải nội bộ");
  if (APP_THU_NGHIEM) throw appLoi_("Đang giai đoạn thử nghiệm: chưa chia tiền thẻ");
  if (g.daChiaThe) throw appLoi_("Giải này đã chia tiền thẻ lúc " + g.daChiaThe);
  var q = appQuyThe_(g), luc = appFmt_(new Date(), "yyyy-MM-dd HH:mm");
  if (!q.some(function (x) { return x.tien > 0; })) throw appLoi_("Ocean City FC không phạt tiền thẻ (0đ) – không có khoản nào để chia");
  appTabTao_("PT");
  var l = appKhoa_();
  try {
    q.forEach(function (x) { if (!x.moiNguoi) return; x.thanhVien.forEach(function (n) {
      appThem_("PT", { "Mã giải": g.ma, "Team": x.team, "Họ và tên": n, "Số tiền": x.moiNguoi, "Đã nộp": 0, "Ngày tạo": luc,
        "Ghi chú": x.vang + " thẻ vàng, " + x.doo + " thẻ đỏ = " + vnd(x.tien) + " / " + x.soNguoi + " người" }); }); });
    var maTran = {}; appDsTran_().forEach(function (t) { if (t.maGiai === g.ma) maTran[t.ma] = 1; });
    appDoc_("VP").forEach(function (r) { if (maTran[appStr_(r["Mã trận"])] && appStr_(r["Trạng thái"]) === "Team – chia cuối mùa") appSua_("VP", r._row, { "Trạng thái": "Đã chia cuối mùa" }); });
    appSua_("GD", g.row, { "Đã chia thẻ": luc + " · " + me.ten });
  } finally { l.releaseLock(); }
  APP_GIAI_MAP_ = null;
  try {
    guiZaloToi(PropertiesService.getScriptProperties().getProperty("ZALO_CHAT_ID"), tin_("🟨🟥 CHIA TIỀN THẺ TEAM · " + g.ten.toUpperCase(), [
      q.map(function (x) { return "👕 " + x.team + ": " + x.vang + " vàng · " + x.doo + " đỏ = " + k(x.tien) + (x.moiNguoi ? " → " + k(x.moiNguoi) + "/người (" + x.soNguoi + " ae)" : ""); }),
      chon_(CAU_CHIA_THE, g.ma), ["💳 Nộp qua app: Quỹ › Ví của tôi › mã QR \"Phạt thẻ team\"", "🧾 Nội dung CK: TÊN + THE DOI"], APP_LINK ? "👉 " + APP_LINK : ""]));
  } catch (x) { Logger.log(x); }
  return appGiaiView_(me);
} };




// màn hình chính: logo + đội trưởng của giải hiện hành
var appTongQuanGoc_ = APP_API.tongQuan.run;
APP_API.tongQuan.run = function (req, me) {
  var d = appTongQuanGoc_(req, me), g = appGiaiHienTai_();
  d.cauHinh.logos = g ? g.logo : ["", ""];
  d.cauHinh.viTri = APP_VI_TRI; d.cauHinh.mucMax = APP_MUC_MAX;
  d.cauHinh.giaiDk = { ten: GIAI.ten, doiTruong: GIAI.doiTruong, doiPho: GIAI.doiPho, soSuat: GIAI.soSuat, trang1: GIAI.trang1 };
  try { d.cauHinh.soAo = appSoAoDung_().map(function (x) { return { so: x.so, nick: x.nick, ten: x.ten }; }); } catch (e) { d.cauHinh.soAo = []; }
  return d;
};



// ---------- GIẢI NGOÀI (v25): đội tham dự + logo, DS đăng ký thi đấu, lịch, kết quả, BXH, thống kê ----------
APP_TAB.DG = "ĐỘI GIẢI"; APP_TAB.LG = "LỊCH GIẢI"; APP_TAB.SG = "SỰ KIỆN GIẢI";
APP_COT.DG = ["Mã giải", "Tên đội", "Logo", "Bảng", "Ghi chú"];
APP_COT.LG = ["Mã trận", "Mã giải", "Vòng", "Ngày", "Giờ", "Sân", "Đội A", "Đội B", "Bàn A", "Bàn B", "Pen A", "Pen B", "Trạng thái", "Mã trận app", "Ghi chú"];
APP_COT.SG = ["Mã trận", "Mã giải", "Đội", "Cầu thủ", "Loại", "Phút"];
GIAI.maGiai = "GN261205";   // giải ngoài gắn với tab PHÍ GIẢI (DS đăng ký thi đấu lấy cột "Đăng ký" = x)
GIAI.tongTV = 32;           // mẫu số tính % cam kết (thành viên chính thức tính theo Điều 9)
var APP_SK_LOAI = ["Bàn thắng", "Phản lưới", "Kiến tạo", "Thẻ vàng", "Thẻ đỏ", "Xuất sắc"];
function appLaDoiMinh_(ten) { var t = normalize(ten).trim(); return t === normalize(APP_ELP).trim() || t === "ocfc" || t === "ocean city fc"; }
function appLaKnockout_(vong) { return /(^|\s)(ket|hang 3|tranh|play ?off|knock)/.test(normalize(vong)); }
function appDoiGiai_(ma) {
  var ds = appDoc_("DG").filter(function (r) { return appStr_(r["Mã giải"]) === ma && appStr_(r["Tên đội"]); })
    .map(function (r) { return { row: r._row, ten: appStr_(r["Tên đội"]), logo: appStr_(r["Logo"]), bang: appStr_(r["Bảng"]), ghiChu: appStr_(r["Ghi chú"]) }; });
  if (!ds.some(function (d) { return appLaDoiMinh_(d.ten); })) ds.unshift({ row: 0, ten: APP_ELP, logo: "logo.png", bang: "", ghiChu: "" });
  ds.forEach(function (d) { d.minh = appLaDoiMinh_(d.ten); });
  return ds;
}
function appLichGiai_(ma) {
  var sk = {};
  appDoc_("SG").filter(function (r) { return appStr_(r["Mã giải"]) === ma; }).forEach(function (r) {
    var k2 = appStr_(r["Mã trận"]); (sk[k2] = sk[k2] || []).push({ row: r._row, doi: appStr_(r["Đội"]), ct: appStr_(r["Cầu thủ"]), loai: appStr_(r["Loại"]), phut: appStr_(r["Phút"]) });
  });
  return appDoc_("LG").filter(function (r) { return appStr_(r["Mã giải"]) === ma && appStr_(r["Mã trận"]); }).map(function (r) {
    var so = function (x) { var s = appStr_(x); return s === "" ? null : appSo_(s); };
    var t = { row: r._row, ma: appStr_(r["Mã trận"]), vong: appStr_(r["Vòng"]), ngay: appStr_(r["Ngày"]), gio: appStr_(r["Giờ"], "HH:mm"), san: appStr_(r["Sân"]),
      a: appStr_(r["Đội A"]), b: appStr_(r["Đội B"]), ba: so(r["Bàn A"]), bb: so(r["Bàn B"]), pa: so(r["Pen A"]), pb: so(r["Pen B"]),
      tt: appStr_(r["Trạng thái"]) || "Chưa đá", maApp: appStr_(r["Mã trận app"]), ghiChu: appStr_(r["Ghi chú"]) };
    t.ngayVN = t.ngay ? appNgayVN_(t.ngay) : ""; t.xong = t.ba != null && t.bb != null;
    t.sk = (sk[t.ma] || []).map(function (e) { var ten = appLaDoiMinh_(e.doi) ? appNick_(e.ct) || e.ct : e.ct; return { doi: e.doi, ct: e.ct, ten: ten, loai: e.loai, phut: e.phut }; })
      .sort(function (x, y) { return (appSo_(x.phut) || 999) - (appSo_(y.phut) || 999); });
    return t;
  }).sort(function (x, y) { return (x.ngay + x.gio) < (y.ngay + y.gio) ? -1 : 1; });
}
/** BXH vòng bảng: thắng 3, hòa 1, thua 0; xếp theo điểm → hiệu số → bàn thắng → đối đầu bỏ qua. Trận knock-out không tính. */
function appBxhGiai_(doi, lich) {
  var T = {}, bangCua = {};
  var lay = function (ten) { var k2 = normalize(ten).trim(); if (!T[k2]) { var d = doi.filter(function (x) { return normalize(x.ten).trim() === k2; })[0]; T[k2] = { ten: d ? d.ten : ten, logo: d ? d.logo : "", minh: appLaDoiMinh_(ten), bang: d ? d.bang : "", st: 0, t: 0, h: 0, b: 0, bt: 0, bb: 0, d: 0, gan: [] }; } return T[k2]; };
  doi.forEach(function (d) { lay(d.ten); });
  lich.forEach(function (m) {
    if (!m.xong || appLaKnockout_(m.vong)) return;
    var A = lay(m.a), B = lay(m.b);
    [[A, m.ba, m.bb], [B, m.bb, m.ba]].forEach(function (x) {
      var o = x[0]; o.st++; o.bt += x[1]; o.bb += x[2];
      if (x[1] > x[2]) { o.t++; o.d += 3; o.gan.push("T"); } else if (x[1] === x[2]) { o.h++; o.d += 1; o.gan.push("H"); } else { o.b++; o.gan.push("B"); }
    });
    var bg = /bang\s+(\w+)/.exec(normalize(m.vong)); if (bg) { if (!A.bang) A.bang = bg[1].toUpperCase(); if (!B.bang) B.bang = bg[1].toUpperCase(); }
  });
  var nhom = {};
  Object.keys(T).forEach(function (k2) { var o = T[k2]; o.hs = o.bt - o.bb; o.gan = o.gan.slice(-5); (nhom[o.bang] = nhom[o.bang] || []).push(o); });
  return Object.keys(nhom).sort().map(function (bg) {
    return { bang: bg, doi: nhom[bg].sort(function (x, y) { return (y.d - x.d) || (y.hs - x.hs) || (y.bt - x.bt) || x.ten.localeCompare(y.ten, "vi"); }) };
  });
}
function appThongKeGiai_(lich) {
  var xong = lich.filter(function (m) { return m.xong; }), ban = 0, minh = { st: 0, t: 0, h: 0, b: 0, bt: 0, bb: 0, sachLuoi: 0 }, dem = {};
  xong.forEach(function (m) {
    ban += m.ba + m.bb;
    [[m.a, m.ba, m.bb], [m.b, m.bb, m.ba]].forEach(function (x) {
      if (!appLaDoiMinh_(x[0])) return;
      minh.st++; minh.bt += x[1]; minh.bb += x[2]; if (!x[2]) minh.sachLuoi++;
      var kq = x[1] > x[2] ? "t" : x[1] === x[2] ? "h" : "b";
      minh[kq]++;
    });
  });
  lich.forEach(function (m) {
    m.sk.forEach(function (e) {
      if (!e.ct) return;
      var k2 = e.loai + "|" + e.doi + "|" + e.ct;
      (dem[k2] = dem[k2] || { loai: e.loai, doi: e.doi, ten: e.ten, minh: appLaDoiMinh_(e.doi), so: 0 }).so++;
    });
  });
  var top = function (loai, n) { return Object.keys(dem).map(function (k2) { return dem[k2]; }).filter(function (x) { return x.loai === loai; }).sort(function (x, y) { return y.so - x.so || x.ten.localeCompare(y.ten, "vi"); }).slice(0, n || 10); };
  var the = {}; ["Thẻ vàng", "Thẻ đỏ"].forEach(function (l) { top(l, 99).forEach(function (x) { var k2 = x.doi + "|" + x.ten; (the[k2] = the[k2] || { doi: x.doi, ten: x.ten, minh: x.minh, vang: 0, do: 0 })[l === "Thẻ vàng" ? "vang" : "do"] += x.so; }); });
  return { soTran: xong.length, tongTran: lich.length, ban: ban, tb: xong.length ? Math.round(ban * 10 / xong.length) / 10 : 0, minh: minh,
    ghiBan: top("Bàn thắng"), kienTao: top("Kiến tạo"), xuatSac: top("Xuất sắc", 5),
    the: Object.keys(the).map(function (k2) { return the[k2]; }).sort(function (x, y) { return (y.do * 3 + y.vang) - (x.do * 3 + x.vang); }).slice(0, 10) };
}
/** Bổ sung vào view giải ngoài: đội, lịch, BXH, thống kê; giải gắn PHÍ GIẢI → DS đăng ký thi đấu lấy từ cột "Đăng ký". */
function appGiaiNgoaiThem_(o, g, me) {
  ["DG", "LG", "SG"].forEach(function (k2) { appTabTao_(k2); });
  o.doi = appDoiGiai_(g.ma).map(function (d) { return { row: d.row, ten: d.ten, logo: d.logo, bang: d.bang, ghiChu: d.ghiChu, minh: d.minh }; });
  o.lichGiai = appLichGiai_(g.ma);
  o.bxh = appBxhGiai_(o.doi, o.lichGiai);
  o.thongKe = appThongKeGiai_(o.lichGiai);
  o.skLoai = APP_SK_LOAI;
  if (g.ma === GIAI.maGiai) {
    var L = appDsDangKyGiai_().ds, tong = GIAI.tongTV || o.dangKy.tong;
    o.dangKy = { so: L.length, tong: tong, tyLe: tong ? Math.round(L.length * 100 / tong) : 0, toi: me ? L.some(function (x) { return x.ten === me.ten; }) : false, lienKet: true,
      ten: L.map(function (x) { return nick(x.ten, true); }),
      ds: L.map(function (x) { return { ten: x.ten, nick: nick(x.ten, true), so: appStr_(x.h["Số áo"]), vt: x.vt || x.pos, anh: appStr_(x.h["Ảnh đại diện"]), dt: x.ten === GIAI.doiTruong, dp: x.ten === GIAI.doiPho }; }) };
  } else if (o.dangKy) o.dangKy.ds = o.dangKy.ten.map(function (n) { return { nick: n }; });
}




APP_API.luuDoiGiai = { quyen: "admin", run: function (req, me) {
  var g = appGiaiMap_()[req.maGiai]; if (!g || g.loai !== "Giải ngoài") throw appLoi_("Chọn giải ngoài");
  appTabTao_("DG");
  var row = parseInt(req.row, 10) || 0, ten = String(req.ten || "").trim().slice(0, 60);
  var cu = row ? appDoc_("DG").filter(function (r) { return r._row === row && appStr_(r["Mã giải"]) === g.ma; })[0] : null;
  if (row && !cu) throw appLoi_("Không thấy đội");
  var l = appKhoa_();
  try {
    if (req.xoa) { if (cu) appTab_("DG").deleteRow(row); }
    else {
      if (!ten) throw appLoi_("Nhập tên đội");
      var trung = appDoc_("DG").filter(function (r) { return appStr_(r["Mã giải"]) === g.ma && r._row !== row && normalize(appStr_(r["Tên đội"])).trim() === normalize(ten).trim(); })[0];
      if (trung) throw appLoi_("Đội " + ten + " đã có");
      var o = { "Mã giải": g.ma, "Tên đội": ten, "Bảng": String(req.bang || "").trim().toUpperCase().slice(0, 10), "Ghi chú": String(req.ghiChu || "").slice(0, 200) };
      if (req.logo) o["Logo"] = appLuuLogo_(req.logo, "Logo_" + g.ma + "_" + appAscii_(ten).replace(/\s+/g, "_"));
      if (cu) {
        appSua_("DG", row, o);
        if (normalize(appStr_(cu["Tên đội"])).trim() !== normalize(ten).trim()) {   // đổi tên đội → đổi luôn trong lịch, sự kiện
          var cuTen = normalize(appStr_(cu["Tên đội"])).trim();
          appDoc_("LG").forEach(function (r) { if (appStr_(r["Mã giải"]) !== g.ma) return; var s = {}; if (normalize(appStr_(r["Đội A"])).trim() === cuTen) s["Đội A"] = ten; if (normalize(appStr_(r["Đội B"])).trim() === cuTen) s["Đội B"] = ten; if (Object.keys(s).length) appSua_("LG", r._row, s); });
          appDoc_("SG").forEach(function (r) { if (appStr_(r["Mã giải"]) === g.ma && normalize(appStr_(r["Đội"])).trim() === cuTen) appSua_("SG", r._row, { "Đội": ten }); });
        }
      } else appThem_("DG", o);
    }
  } finally { l.releaseLock(); }
  return appGiaiView_(me);
} };




APP_API.luuTranGiai = { quyen: "admin", run: function (req, me) {
  var g = appGiaiMap_()[req.maGiai]; if (!g || g.loai !== "Giải ngoài") throw appLoi_("Chọn giải ngoài");
  appTabTao_("LG");
  var lich = appLichGiai_(g.ma), cu = req.ma ? lich.filter(function (t) { return t.ma === req.ma; })[0] : null;
  if (req.ma && !cu) throw appLoi_("Không thấy trận");
  var l = appKhoa_();
  try {
    if (req.xoa) {
      if (cu) {
        appDoc_("SG").filter(function (r) { return appStr_(r["Mã trận"]) === cu.ma; }).map(function (r) { return r._row; }).sort(function (a, b) { return b - a; }).forEach(function (r) { appTab_("SG").deleteRow(r); });
        appTab_("LG").deleteRow(cu.row);
        if (cu.maApp) { var ta = appDsTran_().filter(function (t) { return t.ma === cu.maApp; })[0]; if (ta && ta.trangThai === "Mở") appSua_("TRAN", ta.row, { "Trạng thái": "Hủy" }); }
      }
    } else {
      var ngay = String(req.ngay || ""), a = String(req.a || "").trim().slice(0, 60), b = String(req.b || "").trim().slice(0, 60);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(ngay)) throw appLoi_("Chọn ngày thi đấu");
      if (!a || !b || normalize(a) === normalize(b)) throw appLoi_("Chọn 2 đội khác nhau");
      var gio = /^\d{1,2}:\d{2}$/.test(String(req.gio || "")) ? ("0" + req.gio).slice(-5) : "";
      var o = { "Mã giải": g.ma, "Vòng": String(req.vong || "").slice(0, 30), "Ngày": ngay, "Giờ": gio, "Sân": String(req.san || "").slice(0, 80), "Đội A": a, "Đội B": b, "Ghi chú": String(req.ghiChu || "").slice(0, 200) };
      if (cu) appSua_("LG", cu.row, o);
      else {
        var n = 1; lich.forEach(function (t) { var x = parseInt(String(t.ma).split("-").pop(), 10); if (x >= n) n = x + 1; });
        o["Mã trận"] = g.ma + "-" + ("0" + n).slice(-2); o["Trạng thái"] = "Chưa đá";
        // trận có Ocean City → tạo luôn trận trong app để ae vote, check-in
        if (appLaDoiMinh_(a) || appLaDoiMinh_(b)) {
          var gio2 = gio || APP_GIO.bongLan, han = appFmt_(new Date(appParse_(ngay + " " + gio2 + ":00").getTime() - 15 * 60000 - 1000), "HH:mm:ss");
          var moi = appTaoTran_(ngay, { loai: "Giải ngoài", maGiai: g.ma, doiThu: appLaDoiMinh_(a) ? b : a, gio: gio2, hanCheckin: han, san: o["Sân"], ghiChu: o["Vòng"] });
          if (moi && moi.ma) o["Mã trận app"] = moi.ma;
        }
        appThem_("LG", o);
      }
    }
  } finally { l.releaseLock(); }
  return appGiaiView_(me);
} };




APP_API.kqTranGiai = { quyen: "admin", run: function (req, me) {
  var g = appGiaiMap_()[req.maGiai]; if (!g || g.loai !== "Giải ngoài") throw appLoi_("Chọn giải ngoài");
  appTabTao_("SG");
  var t = appLichGiai_(g.ma).filter(function (x) { return x.ma === req.ma; })[0]; if (!t) throw appLoi_("Không thấy trận");
  var so = function (v) { var s = String(v == null ? "" : v).trim(); if (s === "") return ""; var n = parseInt(s, 10); if (!(n >= 0 && n <= 99)) throw appLoi_("Tỉ số không hợp lệ"); return n; };
  var ba = so(req.ba), bb = so(req.bb), pa = so(req.pa), pb = so(req.pb);
  if ((ba === "") !== (bb === "")) throw appLoi_("Nhập đủ tỉ số 2 đội");
  var sk = (Array.isArray(req.sk) ? req.sk : []).filter(function (e) { return e && String(e.ct || "").trim(); }).slice(0, 60).map(function (e) {
    var doi = normalize(e.doi) === normalize(t.b) ? t.b : t.a, loai = APP_SK_LOAI.indexOf(e.loai) !== -1 ? e.loai : "Bàn thắng";
    return { "Mã trận": t.ma, "Mã giải": g.ma, "Đội": doi, "Cầu thủ": String(e.ct).trim().slice(0, 60), "Loại": loai, "Phút": String(e.phut || "").replace(/[^\d+]/g, "").slice(0, 6) };
  });
  var l = appKhoa_();
  try {
    appSua_("LG", t.row, { "Bàn A": ba, "Bàn B": bb, "Pen A": pa, "Pen B": pb, "Trạng thái": ba === "" ? "Chưa đá" : "Đã đá" });
    appDoc_("SG").filter(function (r) { return appStr_(r["Mã trận"]) === t.ma; }).map(function (r) { return r._row; }).sort(function (a, b) { return b - a; }).forEach(function (r) { appTab_("SG").deleteRow(r); });
    sk.forEach(function (e) { appThem_("SG", e); });
  } finally { l.releaseLock(); }
  return appGiaiView_(me);
} };
