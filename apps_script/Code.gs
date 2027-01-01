const SHEET_NAME = 'Playlist Backups';

function jsonResponse(payload, callback) {
  const json = JSON.stringify(payload);

  if (callback && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(callback)) {
    return ContentService
      .createTextOutput(`${callback}(${json});`)
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  return ContentService
    .createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}

function getBackupSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Updated At', 'App', 'Version', 'Song Count', 'Playlist JSON']);
  }

  return sheet;
}

function doGet(request) {
  try {
    const sheet = getBackupSheet();
    const lastRow = sheet.getLastRow();
    const callback = request && request.parameter && request.parameter.callback;

    if (lastRow < 2) {
      return jsonResponse({ ok: true, backup: null }, callback);
    }

    const values = sheet.getRange(lastRow, 1, 1, 5).getValues()[0];
    const backup = JSON.parse(values[4] || 'null');

    return jsonResponse({
      ok: true,
      backup,
      metadata: {
        updatedAt: values[0],
        app: values[1],
        version: values[2],
        songCount: values[3]
      }
    }, callback);
  } catch (error) {
    const callback = request && request.parameter && request.parameter.callback;
    return jsonResponse({ ok: false, error: error.message }, callback);
  }
}

function doPost(request) {
  try {
    const body = JSON.parse(request.postData.contents);

    if (!body || body.action !== 'save' || !body.backup) {
      return jsonResponse({ ok: false, error: 'Invalid request.' });
    }

    const backup = body.backup;
    const songs = Array.isArray(backup.songs) ? backup.songs : [];
    const sheet = getBackupSheet();
    const updatedAt = new Date().toISOString();

    sheet.appendRow([
      updatedAt,
      'Favourite Playlist',
      Number(backup.version) || 1,
      songs.length,
      JSON.stringify(backup)
    ]);

    return jsonResponse({
      ok: true,
      updatedAt,
      songCount: songs.length
    });
  } catch (error) {
    return jsonResponse({ ok: false, error: error.message });
  }
}
