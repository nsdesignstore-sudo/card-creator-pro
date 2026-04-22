export function sanitizeText(input: string, maxLength = 100): string {
  if (!input) return "";
  // Strip HTML tags & control chars
  const stripped = input
    .replace(/<[^>]*>/g, "")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim();
  return stripped.slice(0, maxLength);
}

const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp"];

export async function verifyImageFile(file: File): Promise<{ ok: true; dataUrl: string } | { ok: false; reason: string }> {
  if (!ALLOWED_MIME.includes(file.type)) {
    return { ok: false, reason: "Only JPEG, PNG and WebP images are allowed." };
  }
  if (file.size > 5 * 1024 * 1024) {
    return { ok: false, reason: "Image must be under 5MB." };
  }
  // Magic byte check on first 12 bytes
  const head = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const isJPEG = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
  const isPNG =
    head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
  const isWebP =
    head[0] === 0x52 && head[1] === 0x49 && head[2] === 0x46 && head[3] === 0x46 &&
    head[8] === 0x57 && head[9] === 0x45 && head[10] === 0x42 && head[11] === 0x50;

  if (!isJPEG && !isPNG && !isWebP) {
    return { ok: false, reason: "File contents do not match an allowed image format." };
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = () => reject(new Error("read error"));
    r.readAsDataURL(file);
  });
  return { ok: true, dataUrl };
}
