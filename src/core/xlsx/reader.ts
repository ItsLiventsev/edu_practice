import { unzipSync, strFromU8 } from 'fflate';

function decodeXml(s: string): string {
  return s
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function colIndex(letters: string): number {
  let n = 0;
  for (const ch of letters) n = n * 26 + (ch.charCodeAt(0) - 64);
  return Math.max(0, n - 1);
}

/**
 * Минимальный читатель XLSX (первый лист): возвращает строки и колонки как текст.
 * Поддерживает sharedStrings, inlineStr и числовые значения — достаточно для импорта списков.
 */
export function readXlsxRows(data: ArrayBuffer | Uint8Array): string[][] {
  const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
  const zip = unzipSync(bytes);
  const shared: string[] = [];
  const ss = zip['xl/sharedStrings.xml'];
  if (ss) {
    for (const m of strFromU8(ss).matchAll(/<si>([\s\S]*?)<\/si>/g)) {
      const parts = [...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((x) => decodeXml(x[1]));
      shared.push(parts.join(''));
    }
  }
  const sheets = Object.keys(zip).filter((n) => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort();
  if (!sheets.length) return [];
  const xml = strFromU8(zip[sheets[0]]);
  const cells: { r: number; c: number; v: string }[] = [];
  for (const rm of xml.matchAll(/<row[^>]*r="(\d+)"[^>]*>([\s\S]*?)<\/row>/g)) {
    const r = Number(rm[1]);
    for (const cm of rm[2].matchAll(/<c([^>]*)>([\s\S]*?)<\/c>/g)) {
      const attrs = cm[1];
      const body = cm[2];
      const ref = /r="([A-Z]+)(\d+)"/.exec(attrs);
      const c = ref ? colIndex(ref[1]) : 0;
      const t = /t="([^"]+)"/.exec(attrs)?.[1];
      let text = '';
      if (t === 's') {
        const v = /<v>([\s\S]*?)<\/v>/.exec(body)?.[1];
        text = v != null ? shared[Number(v)] ?? '' : '';
      } else if (t === 'inlineStr') {
        text = [...body.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((x) => decodeXml(x[1])).join('');
      } else {
        const v = /<v>([\s\S]*?)<\/v>/.exec(body)?.[1];
        text = v != null ? decodeXml(v) : '';
      }
      if (text.trim()) cells.push({ r, c, v: text.replace(/\u00A0/g, ' ').trim() });
    }
  }
  const maxR = cells.reduce((m, x) => Math.max(m, x.r), 0);
  const out: string[][] = Array.from({ length: maxR }, () => []);
  for (const x of cells) out[x.r - 1][x.c] = x.v;
  return out.map((row) => Array.from(row, (v) => v ?? ''));
}

/** Превращает строки листа в текст формата «ФИО; организация; адрес; руководитель; должность». */
export function rowsToRosterText(rows: string[][]): string {
  const head = /^(фио|ф\.?\s*и\.?\s*о\.?|обучающийся|студент|№|n)$/i;
  return rows
    .map((r) => r.map((x) => String(x ?? '').replace(/;/g, ',').replace(/\s+/g, ' ').trim()))
    .filter((r) => r.some(Boolean))
    .filter((r) => !head.test(r[0] || ''))
    .map((r) => r.filter((_, i) => i < 5).join('; '))
    .join('\n');
}
