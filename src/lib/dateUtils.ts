export function toLocalISO(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDaysLocalISO(days: number, base: Date = new Date()): string {
  const next = new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
  return toLocalISO(next);
}

export function isLocalDateDueOrPast(isoDate?: string | null, todayISO = toLocalISO()): boolean {
  if (!isoDate) return true;
  const normalized = isoDate.length >= 10 ? isoDate.slice(0, 10) : isoDate;
  return normalized <= todayISO;
}
