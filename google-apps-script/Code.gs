/**
 * Arihant Taxi Service — booking form → Google Sheet
 * Setup: Sheet → Extensions → Apps Script → paste this → Deploy → New deployment
 *        → Web app · Execute as: Me · Who has access: Anyone → copy the /exec URL.
 */
const SHEET_NAME = 'Leads';
const FIELDS = ['name', 'phone', 'pickup', 'drop', 'date', 'vehicle', 'message', 'page'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Received (IST)', 'Name', 'Phone', 'Pickup', 'Drop', 'Travel date', 'Vehicle', 'Message', 'Page']);
      sheet.setFrozenRows(1);
    }
    const p = e.parameter || {};
    const clean = (v) => String(v || '').slice(0, 500).replace(/^[=+\-@]/, "'$&"); // block formula injection
    const time = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd-MM-yyyy HH:mm:ss');
    sheet.appendRow([time, ...FIELDS.map((f) => clean(p[f]))]);

    // Optional: email alert for every lead
    // MailApp.sendEmail('infoarihanttaxiservice@gmail.com', 'New taxi enquiry: ' + p.name, JSON.stringify(p, null, 2));

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
