export const MAX_FREE_DOWNLOADS = 10;
const STORAGE_KEY = "nsdesign_downloads_used";

export function getDownloadsUsed(): number {
  if (typeof window === "undefined") return 0;
  return parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10) || 0;
}

export function incrementDownloads(): number {
  const next = getDownloadsUsed() + 1;
  localStorage.setItem(STORAGE_KEY, String(next));
  return next;
}

export function canDownloadFree(): boolean {
  return getDownloadsUsed() < MAX_FREE_DOWNLOADS;
}

export function downloadsRemaining(): number {
  return Math.max(0, MAX_FREE_DOWNLOADS - getDownloadsUsed());
}
