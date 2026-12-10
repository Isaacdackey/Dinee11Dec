// Compression côté navigateur avant l'envoi : redimensionne (côté max 2400 px)
// et ré-encode en JPEG qualité 0.85 -> visuellement identique, 3 à 10x plus léger.
const MAX_SIDE = 2400;
const QUALITY = 0.85;
const SKIP_BELOW = 700 * 1024; // en dessous de 700 Ko, on laisse tel quel

export async function compressImage(file) {
  // GIF (animation) et RAW (.arw) : non convertibles dans le navigateur
  if (/\.(gif|arw)$/i.test(file.name) || file.size < SKIP_BELOW) return file;
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff'; // PNG transparents -> fond blanc
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(bmp, 0, 0, w, h);
    bmp.close?.();
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', QUALITY));
    if (!blob || blob.size >= file.size) return file; // jamais plus lourd que l'original
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' });
  } catch {
    return file; // format non décodable (ex. HEIC hors Safari) : envoi tel quel
  }
}

export const formatSize = (b) => b >= 1048576 ? `${(b / 1048576).toFixed(1)} Mo` : `${Math.round(b / 1024)} Ko`;
