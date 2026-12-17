// Browser helpers for reading image files as (optionally downscaled) data URLs.
export const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/svg+xml'];
export const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const MAX_WIDTH = 1000;

const readAsDataURL = (file) => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(r.result);
  r.onerror = () => reject(new Error(`Could not read ${file.name}`));
  r.readAsDataURL(file);
});

// Resolves to a data URL; rejects with a readable message for unsupported/oversized files.
export async function readImageFile(file) {
  if (!IMAGE_TYPES.includes(file.type)) throw new Error(`${file.name}: unsupported type (use PNG, JPG, GIF, WEBP or SVG)`);
  if (file.size > MAX_IMAGE_BYTES) throw new Error(`${file.name}: larger than 2MB`);
  const original = await readAsDataURL(file);
  if (file.type === 'image/svg+xml' || file.type === 'image/gif') return original;
  // Downscale wide images so they fit comfortably in localStorage.
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = original; });
    if (img.width <= MAX_WIDTH) return original;
    const canvas = document.createElement('canvas');
    canvas.width = MAX_WIDTH; canvas.height = Math.round((img.height / img.width) * MAX_WIDTH);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.85);
  } catch { return original; }
}

export function downloadBlob(content, filename, type) {
  const blob = content instanceof Blob ? content : new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
