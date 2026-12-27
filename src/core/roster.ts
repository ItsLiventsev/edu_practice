import { cleanFio, looksLikeFio } from './fio';
import type { Organization } from './types';

export interface RosterRow {
  fio: string;
  organization?: Partial<Organization>;
}

/**
 * Разбирает список студентов из CSV/TSV или вставленного текста.
 * Строка: «ФИО» либо «ФИО; Организация; Адрес; Руководитель от организации; Должность».
 * Допустимы разделители «;», «|», табуляция; нумерация «1.» и двоеточие в конце строки
 * отбрасываются. Заголовочная строка «ФИО; …» пропускается.
 */
export function parseRoster(text: string): RosterRow[] {
  const rows: RosterRow[] = [];
  const seen = new Set<string>();
  const lines = (text || '').replace(/\r\n?/g, '\n').split('\n');
  for (const rawLine of lines) {
    const line = rawLine.replace(/\u00a0/g, ' ').trim();
    if (!line) continue;
    let parts: string[];
    if (line.includes('\t')) parts = line.split('\t');
    else if (line.includes(';')) parts = line.split(';');
    else if (line.includes('|')) parts = line.split('|');
    else parts = [line];
    parts = parts.map((p) => p.trim());
    const fio = cleanFio(parts[0] || '');
    if (!fio) continue;
    const low = fio.toLowerCase();
    if (/^(фио|ф\.?\s*и\.?\s*о\.?|обучающийся|студент|№|n)$/i.test(low)) continue;
    if (!looksLikeFio(fio)) continue;
    if (seen.has(low)) continue;
    seen.add(low);
    const row: RosterRow = { fio };
    const org: Partial<Organization> = {};
    if (parts[1]) org.name = parts[1];
    if (parts[2]) org.address = parts[2];
    if (parts[3]) org.supervisor = parts[3];
    if (parts[4]) org.position = parts[4];
    if (Object.keys(org).length) row.organization = org;
    rows.push(row);
  }
  return rows;
}

/** Простой разбор CSV (первая строка — заголовки или без неё) в массив строк. */
export function parseCsvLoose(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;
  const src = (text || '').replace(/^\uFEFF/, '');
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') { cell += '"'; i++; }
        else inQuotes = false;
      } else cell += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === ',' || ch === ';') { row.push(cell.trim()); cell = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++;
      row.push(cell.trim()); cell = '';
      if (row.some((c) => c !== '')) rows.push(row);
      row = [];
    } else cell += ch;
  }
  row.push(cell.trim());
  if (row.some((c) => c !== '')) rows.push(row);
  return rows;
}
