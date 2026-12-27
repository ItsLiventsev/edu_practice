export interface AuditEntry {
  at: number;
  action: string;
  detail?: string;
}

const KEY = 'formulyar.audit.v1';
const MAX = 300;

export function loadAudit(): AuditEntry[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((e) => e && typeof e.at === 'number' && typeof e.action === 'string')
      .map((e) => ({ at: e.at, action: String(e.action), detail: e.detail ? String(e.detail) : undefined }));
  } catch {
    return [];
  }
}

export function logAudit(action: string, detail = ''): void {
  try {
    const list = loadAudit();
    list.unshift({ at: Date.now(), action, detail: detail || undefined });
    if (list.length > MAX) list.length = MAX;
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* хранилище недоступно — журнал не критичен */
  }
}

export function clearAudit(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
