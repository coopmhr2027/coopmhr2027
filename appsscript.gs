function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, message: 'ไม่พบข้อมูลส่งมา' });
    }

    const data = JSON.parse(e.postData.contents);
    const spreadsheet = SPREADSHEET_ID
      ? SpreadsheetApp.openById(SPREADSHEET_ID)
      : SpreadsheetApp.getActiveSpreadsheet();

    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
    }

    const headers = [
      'วันเวลา',
      'คำนำหน้า',
      'ชื่อ-นามสกุล',
      'รหัสพนักงาน',
      'หน่วยงาน',
      'เบอร์โทรศัพท์',
      'คะแนน',
      'สถานะ'
    ];

    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.getRange(1, 1, 1, headers.length)
        .setFontWeight('bold')
        .setBackground('#F97316')
        .setFontColor('#FFFFFF');
      sheet.setFrozenRows(1);
    }

    const datetime = data.datetime ? new Date(data.datetime) : new Date();
    const row = [
      datetime,
      data.prefix || '',
      data.name || '',
      String(data.employeeId || ''),
      data.department || '',
      String(data.phone || ''),
      Number(data.score) || 0,
      data.status || ''
    ];

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    sheet.appendRow(row);
    lock.releaseLock();

    return jsonResponse({ ok: true, message: 'บันทึกข้อมูลเรียบร้อย' });
  } catch (error) {
    return jsonResponse({ ok: false, message: error.toString() });
  }
}

function doGet(e) {
  return jsonResponse({
    ok: true,
    message: 'Google Apps Script Webhook ทำงานอยู่'
  });
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
/**
 * Google Apps Script สำหรับรับผลประเมินจาก index.html
 * ตั้งค่า SPREADSHEET_ID หรือแทนที่ด้วย spreadsheet ของคุณ
 */

const SHEET_NAME = 'ผลประเมิน';
const SPREADSHEET_ID = ''; // ว่างไว้เพื่อบันทึกใน Spreadsheet ที่ผูกกับ Apps Script นี้

