/**
 * Laporan Site Visit — sambungan Google Drive
 * Pasang di akaun Google Drive pemilik (Deploy > Web app > Execute as: Me, Access: Anyone).
 * Buat folder klien di bawah folder "Laporan Site Visit", set "Anyone with the link can view",
 * dan pulangkan link folder kepada app. URL Web app = rahsia; jangan kongsi.
 */
const ROOT_NAME = 'Laporan Site Visit';

function doGet(e) {
  try {
    const name = String((e && e.parameter && e.parameter.name) || '').trim().slice(0, 150);
    if (!name) return out({ ok: true, ping: true });
    const root = getRoot_();
    const found = root.getFoldersByName(name);
    const folder = found.hasNext() ? found.next() : root.createFolder(name);
    try { folder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (err) {}
    return out({ ok: true, url: folder.getUrl(), id: folder.getId(), name: name });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function getRoot_() {
  const it = DriveApp.getFoldersByName(ROOT_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(ROOT_NAME);
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
