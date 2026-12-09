/**
 * Laporan Site Visit — sambungan Google Drive
 * Pasang di akaun Google Drive pemilik (Deploy > Web app > Execute as: Me, Access: Anyone).
 * GET  ?name=<folder>  : buat/guna folder klien, pulang link folder (name kosong = ping)
 * POST {folder,filename,b64} : simpan PDF dalam folder klien, pulang link PDF
 * Semua dalam folder induk "Laporan Site Visit", dikongsi "Anyone with the link" (view).
 * URL Web app = rahsia; jangan kongsi.
 */
const ROOT_NAME = 'Laporan Site Visit';

function doGet(e) {
  try {
    const name = String((e && e.parameter && e.parameter.name) || '').trim().slice(0, 150);
    if (!name) return out({ ok: true, ping: true, v: 2 });
    const folder = getFolder_(name);
    return out({ ok: true, url: folder.getUrl(), id: folder.getId(), name: name });
  } catch (err) { return out({ ok: false, error: String(err) }); }
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const folder = getFolder_(String(d.folder || 'Tanpa nama').trim().slice(0, 150));
    const filename = String(d.filename || 'Laporan.pdf').slice(0, 150);
    const old = folder.getFilesByName(filename);
    while (old.hasNext()) old.next().setTrashed(true);
    const file = folder.createFile(Utilities.newBlob(Utilities.base64Decode(d.b64), 'application/pdf', filename));
    try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (err) {}
    return out({ ok: true, url: file.getUrl(), folderUrl: folder.getUrl() });
  } catch (err) { return out({ ok: false, error: String(err) }); }
}

function getFolder_(name) {
  const it = DriveApp.getFoldersByName(ROOT_NAME);
  const root = it.hasNext() ? it.next() : DriveApp.createFolder(ROOT_NAME);
  const found = root.getFoldersByName(name);
  const folder = found.hasNext() ? found.next() : root.createFolder(name);
  try { folder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (err) {}
  return folder;
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
