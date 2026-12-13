/**
 * Google Apps Script for KRAY DIGITAL (Outage Changes + Air Threats Daily History)
 * 1. Create a Google Sheet -> Extensions -> Apps Script
 * 2. Paste this code and replace SECRET_TOKEN with your own secret string
 * 3. Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone
 * 4. Copy the Web App URL into SHEETS_WEBHOOK_URL and token into SHEETS_SECRET
 */

const SECRET_TOKEN = 'kray_sheets_9f4a2c8e7b1d';

function getOrCreateSheet(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
  }
  return sheet;
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function normDateCell(val) {
  if (!val) return '';
  if (val instanceof Date || Object.prototype.toString.call(val) === '[object Date]' || typeof val.getFullYear === 'function') {
    return Utilities.formatDate(new Date(val.getTime()), 'Europe/Kyiv', 'yyyy-MM-dd');
  }
  const s = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const d = new Date(s);
  if (!isNaN(d.getTime())) {
    return Utilities.formatDate(d, 'Europe/Kyiv', 'yyyy-MM-dd');
  }
  return s;
}

function doGet(e) {
  const params = (e && e.parameter) || {};
  if (params.token !== SECRET_TOKEN) return jsonOut({ success: false, error: 'Unauthorized' });

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const type = params.type || 'threats';

  if (type === 'outage') {
    const sheet = getOrCreateSheet(ss, 'outage_changes', ['date', 'count', 'sig', 'lastChangeAt', 'updatedAt']);
    const rows = sheet.getDataRange().getValues();
    const targetDate = params.date || '';
    for (let i = rows.length - 1; i >= 1; i--) {
      if (normDateCell(rows[i][0]) === targetDate) {
        return jsonOut({
          success: true,
          date: normDateCell(rows[i][0]),
          count: Number(rows[i][1]) || 0,
          sig: String(rows[i][2] || ''),
          lastChangeAt: String(rows[i][3] || ''),
          updatedAt: String(rows[i][4] || rows[i][3] || ''),
        });
      }
    }
    return jsonOut({ success: true, date: targetDate, count: 0, sig: '', lastChangeAt: '' });
  }

  const sheet = getOrCreateSheet(ss, 'threats_daily', ['date', 'total', 'shotDown', 'countsJson', 'hourlyJson', 'updatedAt']);
  const rows = sheet.getDataRange().getValues();
  if (params.action === 'dates') {
    const dates = [];
    for (let i = 1; i < rows.length; i++) {
      const d = normDateCell(rows[i][0]);
      if (d) dates.push(d);
    }
    return jsonOut({ success: true, dates: dates.sort().reverse() });
  }

  if (params.from && params.to) {
    const fromD = String(params.from).trim();
    const toD = String(params.to).trim();
    const matched = [];
    for (let i = 1; i < rows.length; i++) {
      const d = normDateCell(rows[i][0]);
      if (d && d >= fromD && d <= toD) {
        matched.push({
          date: d,
          total: Number(rows[i][1]) || 0,
          shotDown: Number(rows[i][2]) || 0,
          counts: JSON.parse(String(rows[i][3] || '{}')),
          hourly: JSON.parse(String(rows[i][4] || '{}')),
        });
      }
    }
    matched.sort((a, b) => a.date.localeCompare(b.date));
    return jsonOut({ success: true, rows: matched });
  }

  const targetDate = params.date || '';
  for (let i = rows.length - 1; i >= 1; i--) {
    if (normDateCell(rows[i][0]) === targetDate) {
      return jsonOut({
        success: true,
        data: {
          date: normDateCell(rows[i][0]),
          total: Number(rows[i][1]) || 0,
          shotDown: Number(rows[i][2]) || 0,
          counts: JSON.parse(String(rows[i][3] || '{}')),
          hourly: JSON.parse(String(rows[i][4] || '{}')),
        },
      });
    }
  }
  return jsonOut({ success: true, data: null });
}

function doPost(e) {
  let body = {};
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch {
    return jsonOut({ success: false, error: 'Invalid JSON' });
  }
  if (body.token !== SECRET_TOKEN) return jsonOut({ success: false, error: 'Unauthorized' });

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const type = body.type || 'threats';
  const nowIso = new Date().toISOString();

  if (type === 'outage') {
    const sheet = getOrCreateSheet(ss, 'outage_changes', ['date', 'count', 'sig', 'lastChangeAt', 'updatedAt']);
    const rows = sheet.getDataRange().getValues();
    const dateStr = String(body.date || '');
    const lastChg = String(body.lastChangeAt || '');
    for (let i = 1; i < rows.length; i++) {
      if (normDateCell(rows[i][0]) === dateStr) {
        sheet.getRange(i + 1, 2, 1, 4).setValues([[Number(body.count) || 0, String(body.sig || ''), lastChg, nowIso]]);
        return jsonOut({ success: true, updated: true });
      }
    }
    sheet.appendRow([dateStr, Number(body.count) || 0, String(body.sig || ''), lastChg, nowIso]);
    return jsonOut({ success: true, inserted: true });
  }

  const sheet = getOrCreateSheet(ss, 'threats_daily', ['date', 'total', 'shotDown', 'countsJson', 'hourlyJson', 'updatedAt']);
  const rows = sheet.getDataRange().getValues();
  const dateStr = String(body.date || '');
  const payload = [
    dateStr,
    Number(body.total) || 0,
    Number(body.shotDown) || 0,
    JSON.stringify(body.counts || {}),
    JSON.stringify(body.hourly || {}),
    nowIso,
  ];
  for (let i = 1; i < rows.length; i++) {
    if (normDateCell(rows[i][0]) === dateStr) {
      sheet.getRange(i + 1, 1, 1, 6).setValues([payload]);
      return jsonOut({ success: true, updated: true });
    }
  }
  sheet.appendRow(payload);
  return jsonOut({ success: true, inserted: true });
}
