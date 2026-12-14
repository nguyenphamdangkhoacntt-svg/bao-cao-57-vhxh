/**
 * Kho lưu trữ cho trang "Nhập liệu báo cáo NQ 57 – Phòng Văn hóa - Xã hội".
 * Dán toàn bộ file này vào Tiện ích mở rộng → Apps Script của Google Sheet,
 * đổi MA_TRUY_CAP, rồi Triển khai → Ứng dụng web (Thực thi: Tôi; Ai có quyền: Bất kỳ ai).
 */

// ĐỔI mã này trước khi triển khai, và chỉ đưa cho cán bộ trong phòng.
const MA_TRUY_CAP = 'doi-ma-nay';

const TEN_TRANG = 'DuLieu';

function trang_(ten, tieuDe) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ten);
  if (!sh) {
    sh = ss.insertSheet(ten);
    sh.getRange('A:C').setNumberFormat('@'); // giữ dạng chữ, tránh Sheet tự đổi "2026-12" thành ngày
    sh.appendRow(tieuDe);
    sh.setFrozenRows(1);
  }
  return sh;
}
const trangDuLieu_ = () => trang_(TEN_TRANG, ['Khóa', 'Kỳ báo cáo', 'Bảng', 'Dữ liệu (JSON)', 'Cập nhật lúc']);

function traVe_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
const kyHopLe_ = k => /^\d{4}-\d{2}$/.test(String(k || ''));
const bangHopLe_ = t => /^[a-z0-9]{1,12}$/.test(String(t || ''));

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.key !== MA_TRUY_CAP) return traVe_({ ok: false, error: 'sai_ma' });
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
  if (!b || b.key !== MA_TRUY_CAP) return traVe_({ ok: false, error: 'sai_ma' });
  if (b.action !== 'save' || !kyHopLe_(b.period) || !bangHopLe_(b.t) || typeof b.d !== 'object' || b.d === null)
    return traVe_({ ok: false, error: 'yeu_cau_sai' });

  const json = JSON.stringify(b.d);
  if (json.length > 45000) return traVe_({ ok: false, error: 'qua_lon' });

  const khoa = b.period + '_' + b.t;
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = trangDuLieu_();
    const bayGio = new Date();
    const hang = [khoa, b.period, b.t, json, bayGio];
    const tim = sh.getRange('A:A').createTextFinder(khoa).matchEntireCell(true).findNext();
    if (tim) sh.getRange(tim.getRow(), 1, 1, hang.length).setValues([hang]);
    else sh.appendRow(hang);
  } finally {
    lock.releaseLock();
  }
  return traVe_({ ok: true });
}
