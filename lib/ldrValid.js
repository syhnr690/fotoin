// Validasi kiriman foto: tepat 3 gambar JPEG data-URL, dibatasi ukurannya.
const MAKS_PER_FOTO = 1_000_000; // karakter
export function fotoValid(photos) {
  return Array.isArray(photos) && photos.length === 3 &&
    photos.every((p) => typeof p === 'string' && p.startsWith('data:image/jpeg;base64,') && p.length <= MAKS_PER_FOTO);
}
