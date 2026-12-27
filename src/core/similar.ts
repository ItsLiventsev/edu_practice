/** Нормализация ФИО для сравнения: регистр, ё→е, лишние пробелы и знаки. */
export function normFio(s: string): string {
  return (s || '')
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[^a-zа-я\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

/** Похожие ФИО (возможные опечатки/дубликаты). Возвращает до 3 совпадений из existing. */
export function findSimilarFios(candidate: string, existing: string[], maxDist = 2): string[] {
  const n = normFio(candidate);
  if (!n) return [];
  const out: string[] = [];
  for (const raw of existing) {
    const m = normFio(raw);
    if (!m || m === n) continue;
    const dist = levenshtein(n, m);
    const limit = Math.max(n.length, m.length) >= 12 ? maxDist : maxDist - 1;
    if (dist <= limit && Math.abs(n.length - m.length) <= maxDist) {
      if (!out.includes(raw)) out.push(raw);
      if (out.length >= 3) break;
    }
  }
  return out;
}

export function parseCsvText(text: string, delim = ';'): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cur = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"' && text[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') q = false;
      else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === delim) { row.push(cur); cur = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cur); cur = '';
      if (row.some((x) => x.trim())) rows.push(row.map((x) => x.trim()));
      row = [];
    } else cur += ch;
  }
  row.push(cur);
  if (row.some((x) => x.trim())) rows.push(row.map((x) => x.trim()));
  return rows;
}
