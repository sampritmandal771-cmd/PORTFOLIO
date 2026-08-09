// ================================================
//  PORTFOLIO CONTACT FORM — GOOGLE APPS SCRIPT
//  Paste this ENTIRE file into your Apps Script editor.
//  Works with any sheet tab name — uses first sheet.
// ================================================

// ── Helper: get sheet (first sheet, any tab name) ──
function getSheet() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheets()[0];   // always uses the first tab

  // Add header row if the sheet is completely empty
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Name", "Email", "Phone", "Message"]);
  }

  return sheet;
}

// ── POST: save a new form submission ────────────
function doPost(e) {
  try {
    const sheet = getSheet();
    const p     = e.parameter;

    sheet.appendRow([
      p.timestamp || new Date().toLocaleString("en-IN"),
      p.name      || "",
      p.email     || "",
      p.phone     || "",
      p.message   || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ── GET: return all rows as JSONP or plain JSON ──
function doGet(e) {
  try {
    const sheet = getSheet();
    const rows  = sheet.getDataRange().getValues();

    // Skip header row (index 0)
    const responses = rows.slice(1).map(function(row) {
      return {
        timestamp : row[0] ? String(row[0]) : "",
        name      : row[1] ? String(row[1]) : "",
        email     : row[2] ? String(row[2]) : "",
        phone     : row[3] ? String(row[3]) : "",
        message   : row[4] ? String(row[4]) : ""
      };
    });

    const json     = JSON.stringify(responses);
    const callback = e && e.parameter && e.parameter.callback;

    // JSONP — wrap in callback function so browser <script> tag can read it
    if (callback) {
      return ContentService
        .createTextOutput(callback + "(" + json + ")")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }

    return ContentService
      .createTextOutput(json)
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    const callback = e && e.parameter && e.parameter.callback;
    if (callback) {
      return ContentService
        .createTextOutput(callback + "(" + JSON.stringify([]) + ")")
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService
      .createTextOutput("[]")
      .setMimeType(ContentService.MimeType.JSON);
  }
}
