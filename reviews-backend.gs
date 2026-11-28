/**
 * Work Area — خادم التقييمات (Google Apps Script)
 * ينسخ هذا الملف كاملاً داخل: Google Sheets › الإضافات (Extensions) › Apps Script
 * ثم ينشر كتطبيق ويب (Web app) بصلاحية: Anyone.
 *
 * كل تقييم جديد يُضاف صفاً في ورقة «التقييمات» ويظهر في الموقع مباشرة.
 * لإخفاء تقييم مزعج أو مسيء: غيّر خانة «منشور» في صفه من «نعم» إلى «لا».
 */

const SHEET_NAME = 'التقييمات';
const HEADERS = ['التاريخ', 'الاسم', 'الخدمة', 'التقييم', 'التعليق', 'منشور'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function clean_(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u001F]/g, ' ').trim().slice(0, max);
}

// استقبال تقييم جديد
function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.website) return json_({ ok: true }); // حقل فخ للبرامج الآلية

    const stars = Math.round(Number(d.stars));
    const name = clean_(d.name, 40) || 'عميل Work Area';
    const service = clean_(d.service, 60);
    const comment = clean_(d.comment, 600);
    if (!(stars >= 1 && stars <= 5)) return json_({ ok: false, error: 'stars' });
    if (comment.length < 3) return json_({ ok: false, error: 'comment' });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      // منع النصوص التي تبدأ بـ = + - @ من أن تُفسَّر صيغاً في الجدول
      const safe = s => /^[=+\-@]/.test(s) ? "'" + s : s;
      sheet_().appendRow([new Date(), safe(name), safe(service), stars, safe(comment), 'نعم']);
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: 'server' });
  }
}

// إرسال التقييمات المنشورة للموقع
function doGet() {
  const rows = sheet_().getDataRange().getValues().slice(1);
  const reviews = rows
    .filter(r => String(r[5]).trim() !== 'لا' && Number(r[3]) >= 1)
    .map(r => ({
      date: r[0] instanceof Date ? r[0].toISOString() : String(r[0]),
      name: String(r[1]).replace(/^'/, ''),
      service: String(r[2]).replace(/^'/, ''),
      stars: Number(r[3]),
      comment: String(r[4]).replace(/^'/, '')
    }))
    .reverse();
  return json_({ ok: true, reviews: reviews });
}
