/**
 * Kho lưu trữ cho trang "Nhập liệu báo cáo NQ 57 – Phòng Văn hóa - Xã hội".
 * Dán toàn bộ file này vào Tiện ích mở rộng → Apps Script của Google Sheet,
 * rồi Triển khai → Ứng dụng web (Thực thi: Tôi; Ai có quyền: Bất kỳ ai).
 *
 * Mỗi lần cán bộ lưu, script cập nhật trang tính "Tháng MM-YYYY" trình bày
 * đủ các bảng phụ lục của kỳ đó. Muốn có file Excel: Tệp → Tải xuống → Microsoft Excel.
 */

// Để trống '' thì ai có link trang đều nhập được, không phải gõ mã.
// Muốn bắt nhập mã, ghi mã vào giữa hai dấu nháy, ví dụ 'vhxh-7Kp2'.
const MA_TRUY_CAP = '';

const TEN_TRANG = 'DuLieu';
const SO_COT = 12;

function trangDuLieu_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(TEN_TRANG);
  if (!sh) {
    sh = ss.insertSheet(TEN_TRANG);
    sh.getRange('A:C').setNumberFormat('@'); // giữ dạng chữ, tránh tự đổi "2026-12" thành ngày
    sh.appendRow(['Khóa', 'Kỳ báo cáo', 'Bảng', 'Dữ liệu (JSON)', 'Cập nhật lúc', 'Bảng trình bày (JSON)', 'Thứ tự']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function traVe_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
const kyHopLe_ = k => /^\d{4}-\d{2}$/.test(String(k || ''));
const bangHopLe_ = t => /^[a-z0-9]{1,12}$/.test(String(t || ''));
const dungMa_ = k => !MA_TRUY_CAP || k === MA_TRUY_CAP;

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!dungMa_(p.key)) return traVe_({ ok: false, error: 'sai_ma' });
  if (p.action === 'ping') return traVe_({ ok: true });
  if (p.action !== 'get' || !kyHopLe_(p.period)) return traVe_({ ok: false, error: 'yeu_cau_sai' });

  const giaTri = trangDuLieu_().getDataRange().getDisplayValues();
  const data = {};
  for (let i = 1; i < giaTri.length; i++) {
    const [khoa, ky, bang, json] = giaTri[i];
    if (ky === p.period && bangHopLe_(bang) && khoa === ky + '_' + bang) {
      try { data[bang] = JSON.parse(json); } catch (err) { /* bỏ qua dòng hỏng */ }
    }
  }
  return traVe_({ ok: true, data: data });
}

function doPost(e) {
  let b;
  try { b = JSON.parse(e.postData.contents); } catch (err) { return traVe_({ ok: false, error: 'yeu_cau_sai' }); }
  if (!b || !dungMa_(b.key)) return traVe_({ ok: false, error: 'sai_ma' });
  if (b.action !== 'save' || !kyHopLe_(b.period) || !bangHopLe_(b.t) || typeof b.d !== 'object' || b.d === null)
    return traVe_({ ok: false, error: 'yeu_cau_sai' });

  const json = JSON.stringify(b.d);
  const luoi = Array.isArray(b.grid) ? JSON.stringify(b.grid) : '';
  if (json.length > 45000 || luoi.length > 45000) return traVe_({ ok: false, error: 'qua_lon' });

  const khoa = b.period + '_' + b.t;
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = trangDuLieu_();
    const hang = [khoa, b.period, b.t, json, new Date(), luoi, Number(b.o) || 0];
    const tim = sh.getRange('A:A').createTextFinder(khoa).matchEntireCell(true).findNext();
    if (tim) sh.getRange(tim.getRow(), 1, 1, hang.length).setValues([hang]);
    else sh.appendRow(hang);
    dungTrangKy_(b.period);
  } finally {
    lock.releaseLock();
  }
  return traVe_({ ok: true });
}

/** Dựng lại trang tính dễ đọc "Tháng MM-YYYY" từ các bảng đã lưu của kỳ. */
function dungTrangKy_(ky) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const giaTri = trangDuLieu_().getDataRange().getDisplayValues();
  const bangs = [];
  for (let i = 1; i < giaTri.length; i++) {
    const r = giaTri[i];
    if (r[1] === ky && r[5]) {
      try { bangs.push({ o: Number(r[6]) || 0, g: JSON.parse(r[5]) }); } catch (err) {}
    }
  }
  bangs.sort((a, b) => a.o - b.o);

  const [nam, thang] = ky.split('-');
  const ten = 'Tháng ' + thang + '-' + nam;
  let sh = ss.getSheetByName(ten);
  if (!sh) {
    sh = ss.insertSheet(ten, 0);
    sh.setColumnWidth(1, 380);
    for (let c = 2; c <= SO_COT; c++) sh.setColumnWidth(c, 150);
  }
  sh.clear();

  const tieuDe = [['BÁO CÁO NGHỊ QUYẾT 57 – PHÒNG VĂN HÓA - XÃ HỘI – THÁNG ' + thang + '/' + nam], ['Cập nhật lúc ' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'HH:mm dd/MM/yyyy')]];
  sh.getRange(1, 1, 2, 1).setValues(tieuDe);
  sh.getRange(1, 1).setFontSize(14).setFontWeight('bold');
  let dong = 4;

  for (const b of bangs) {
    const g = b.g.map(r => (Array.isArray(r) ? r : [r]).slice(0, SO_COT));
    const rong = Math.max(...g.map(r => r.length));
    // Giữ chữ nguyên dạng: tránh Sheet tự đổi "10/2026" thành ngày hoặc chạy công thức "=..."
    const giu = v => (typeof v === 'string' && (/^[\d\s\/.,:+-]+$/.test(v) || /^[=+@-]/.test(v)) ? "'" + v : v);
    const vung = g.map(r => r.map(giu).concat(Array(rong - r.length).fill('')));
    const range = sh.getRange(dong, 1, vung.length, rong);
    range.setValues(vung).setWrap(true).setVerticalAlignment('top');
    sh.getRange(dong, 1, 1, rong).setFontWeight('bold').setFontSize(12);       // tên bảng
    if (vung.length > 1) {
      sh.getRange(dong + 1, 1, 1, rong).setFontWeight('bold').setBackground('#e6f5c8'); // dòng tiêu đề cột
      sh.getRange(dong + 1, 1, vung.length - 1, rong).setBorder(true, true, true, true, true, true);
    }
    dong += vung.length + 2;
  }
  sh.setFrozenRows(2);
}
