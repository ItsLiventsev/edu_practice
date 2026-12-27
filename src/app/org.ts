import { setHeaderLines, resetHeaderLines } from '../core/docx/common';

/** Строки шапки документов (до 3). Пустой/неполный список — шаблон образца. */
export interface OrgHeader {
  line1: string;
  line2: string;
  line3: string;
}

const KEY = 'formulyar.org.v1';

export function loadOrgHeader(): OrgHeader {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { line1: '', line2: '', line3: '' };
    const d = JSON.parse(raw);
    return {
      line1: String(d?.line1 || ''),
      line2: String(d?.line2 || ''),
      line3: String(d?.line3 || ''),
    };
  } catch {
    return { line1: '', line2: '', line3: '' };
  }
}

export function saveOrgHeader(h: OrgHeader): void {
  try {
    const clean = {
      line1: String(h.line1 || '').trim(),
      line2: String(h.line2 || '').trim(),
      line3: String(h.line3 || '').trim(),
    };
    if (!clean.line1 && !clean.line2 && !clean.line3) {
      localStorage.removeItem(KEY);
      return;
    }
    localStorage.setItem(KEY, JSON.stringify(clean));
  } catch {
    /* хранилище недоступно — просто не сохраняем */
  }
}

/** Применяет сохранённую организацию к генератору DOCX. */
export function applyOrgHeader(): void {
  const h = loadOrgHeader();
  const lines = [
    h.line1.trim() ? { text: h.line1.trim(), size: 22 } : null,
    h.line2.trim() ? { text: h.line2.trim(), size: 28 } : null,
    h.line3.trim() ? { text: h.line3.trim(), size: 28 } : null,
  ].filter(Boolean) as { text: string; size?: number }[];
  if (lines.length) setHeaderLines(lines);
  else resetHeaderLines();
}

export function resetOrgHeader(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  resetHeaderLines();
}

export function orgConfigJson(h: OrgHeader): string {
  return JSON.stringify(
    {
      app: 'formulyar',
      type: 'organization-header',
      version: 1,
      lines: [
        { role: 'department', text: h.line1.trim() },
        { role: 'college', text: h.line2.trim() },
        { role: 'faculty', text: h.line3.trim() },
      ].filter((x) => x.text),
    },
    null,
    2,
  );
}

export function parseOrgConfigJson(text: string): OrgHeader | null {
  try {
    const d = JSON.parse(text);
    if (d && d.app === 'formulyar' && Array.isArray(d.lines)) {
      const byRole = new Map<string, string>();
      for (const l of d.lines) {
        if (l && typeof l === 'object' && l.role && l.text) byRole.set(String(l.role), String(l.text));
      }
      if (byRole.size) {
        return { line1: byRole.get('department') || '', line2: byRole.get('college') || '', line3: byRole.get('faculty') || '' };
      }
    }
    if (d && typeof d === 'object') {
      const line1 = String(d.line1 || d.department || '');
      const line2 = String(d.line2 || d.college || '');
      const line3 = String(d.line3 || d.faculty || d.faculties || '');
      if (line1 || line2 || line3) return { line1, line2, line3 };
    }
    return null;
  } catch {
    return null;
  }
}
