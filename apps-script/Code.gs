// Google Apps Script Web App API untuk menyimpan strip fotoin. ke Google Drive.
// Deploy: Deploy > New deployment > Web app
// - Execute as: Me (akun pemilik folder Google Drive)
// - Who has access: Anyone
//
// Opsional (keamanan tambahan):
// Di Project Settings > Script Properties, tambahkan:
//   APPS_SCRIPT_SECRET = <string acak yang sama dengan env server APPS_SCRIPT_SECRET>

var PARENT_FOLDER_ID = '1GNuXAFnDuWyoUQGcqNe6aEI_TmCR_BDP';

function jsonRes(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function sha256Hex(teks) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, teks, Utilities.Charset.UTF_8);
  return bytes.map(function (b) {
    var v = (b < 0 ? b + 256 : b).toString(16);
    return v.length === 1 ? '0' + v : v;
  }).join('');
}

function timingEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  var diff = 0;
  for (var i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function hashPin(pin) {
  var salt = Utilities.getUuid().replace(/-/g, '');
  return salt + ':' + sha256Hex(salt + ':' + pin);
}

function verifyPin(pin, stored) {
  if (!stored || stored.indexOf(':') === -1) return false;
  var parts = stored.split(':');
  var salt = parts[0];
  var expected = parts[1];
  return timingEqual(sha256Hex(salt + ':' + pin), expected);
}

function findSubfolder(parent, name) {
  var iter = parent.getFoldersByName(name);
  return iter.hasNext() ? iter.next() : null;
}

function doGet() {
  return jsonRes({ ok: true, service: 'fotoin-drive-api', parentFolderId: PARENT_FOLDER_ID });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonRes({ ok: false, status: 400, pesan: 'Body request kosong' });
    }

    var body = JSON.parse(e.postData.contents);
    var props = PropertiesService.getScriptProperties();
    var expectedSecret = props.getProperty('APPS_SCRIPT_SECRET');
    if (expectedSecret && !timingEqual(String(body.secret || ''), expectedSecret)) {
      return jsonRes({ ok: false, status: 401, pesan: 'Secret Apps Script tidak cocok' });
    }

    var nick = String(body.nickname || '').trim().replace(/\s+/g, ' ').toLowerCase();
    if (!/^[a-z0-9 _-]{3,20}$/.test(nick)) {
      return jsonRes({ ok: false, status: 400, pesan: 'Nickname 3-20 karakter: huruf, angka, spasi, _ atau -' });
    }

    var pin = String(body.pin || '');
    if (!/^\d{4,6}$/.test(pin)) {
      return jsonRes({ ok: false, status: 400, pesan: 'PIN harus 4-6 angka' });
    }

    var b64 = String(body.imageBase64 || '');
    if (!b64) {
      return jsonRes({ ok: false, status: 400, pesan: 'Data gambar kosong' });
    }

    var filename = String(body.filename || ('fotoin-' + Date.now() + '.png')).replace(/[^A-Za-z0-9._-]/g, '');
    if (!filename.endsWith('.png')) filename += '.png';

    lock.waitLock(10000);

    var parent = DriveApp.getFolderById(PARENT_FOLDER_ID);
    var folder = findSubfolder(parent, nick);
    var pinKey = null;

    if (folder) {
      pinKey = 'pin:' + folder.getId();
      var savedPin = props.getProperty(pinKey);
      if (!verifyPin(pin, savedPin)) {
        return jsonRes({ ok: false, status: 403, pesan: 'Nickname sudah dipakai dan PIN tidak cocok' });
      }
    } else {
      folder = parent.createFolder(nick);
      pinKey = 'pin:' + folder.getId();
      props.setProperty(pinKey, hashPin(pin));
    }

    var bytes = Utilities.base64Decode(b64);
    var blob = Utilities.newBlob(bytes, 'image/png', filename);
    var file = folder.createFile(blob);

    return jsonRes({
      ok: true,
      nick: nick,
      namaFile: filename,
      folderId: folder.getId(),
      folderUrl: folder.getUrl(),
      fileId: file.getId(),
      fileUrl: file.getUrl(),
      parentUrl: parent.getUrl()
    });
  } catch (err) {
    return jsonRes({ ok: false, status: 500, pesan: 'Gagal menyimpan di Apps Script', detail: String(err && err.message ? err.message : err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}
