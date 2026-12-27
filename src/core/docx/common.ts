import {
  Document,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
} from 'docx';

export const FONT = 'Times New Roman';
export const PAGE = { width: 11910, height: 16840 }; // A4, twips
export const MARGIN = { top: 1000, right: 850, bottom: 900, left: 1300, header: 0, footer: 652 };
export const CONTENT_W = PAGE.width - MARGIN.left - MARGIN.right; // 9760

export type Align = 'left' | 'center' | 'right' | 'both';

/** Неразрывный пробел. */
export const NBSP = '\u00A0';

/** ФИО одной неразрывной строкой: слова не разрываются переносом. */
export function oneLineFio(fio: string): string {
  return (fio || '').trim().replace(/\s+/g, ' ').replace(/ /g, NBSP);
}

export interface RunOpts {
  bold?: boolean;
  italics?: boolean;
  underline?: boolean;
  size?: number; // half-points: 24 = 12 pt
  /** Запрещает переносы: пробелы становятся неразрывными. */
  noWrap?: boolean;
}

export interface ParaOpts {
  align?: Align;
  before?: number;
  after?: number;
  keepNext?: boolean;
  keepLines?: boolean;
  indentLeft?: number;
  indentRight?: number;
  firstLine?: number;
  hanging?: number;
  pageBreakBefore?: boolean;
  tabStops?: { type: 'left' | 'right' | 'center'; position: number }[];
}

// ── ширина текста Times New Roman (twips) ──────────────────────────────────
// Word не сообщает ширину строки, поэтому считаем по таблице ширин TNR.
// Оценка консервативная (чуть шире реальной), чтобы строки и подчёркивания
// гарантированно помещались и не переносились.

const CYR_EM: Record<string, number> = {
  а: 0.44, б: 0.5, в: 0.48, г: 0.42, д: 0.5, е: 0.44, ё: 0.44, ж: 0.72, з: 0.44,
  и: 0.5, й: 0.5, к: 0.46, л: 0.5, м: 0.68, н: 0.5, о: 0.5, п: 0.5, р: 0.48,
  с: 0.44, т: 0.42, у: 0.5, ф: 0.58, х: 0.5, ц: 0.44, ч: 0.46, ш: 0.72, щ: 0.74,
  ъ: 0.5, ы: 0.56, ь: 0.42, э: 0.5, ю: 0.68, я: 0.46,
};

function charEm(ch: string): number {
  if (ch === ' ' || ch === NBSP) return 0.25;
  if (ch === '_') return 0.5;
  if (ch === '—') return 1;
  if (ch === '–') return 0.5;
  if (/[0-9]/.test(ch)) return 0.5;
  const low = ch.toLowerCase();
  const cyr = CYR_EM[low];
  if (cyr != null) return ch === low ? cyr : cyr * 1.22;
  if (/[a-z]/.test(low)) return ch === low ? 0.5 : 0.66;
  if (ch === '!' || ch === '?') return 0.33;
  if ('.,:;|'.includes(ch)) return 0.25;
  if ('()«»"`'.includes(ch)) return 0.4;
  if (ch === '-') return 0.33;
  return 0.5;
}

/** Приблизительная ширина строки (twips) для Times New Roman размера sizeHpt (полукегли). */
export function textWidthTwips(text: string, sizeHpt = 24): number {
  let em = 0;
  for (const ch of String(text ?? '')) em += charEm(ch);
  return Math.round(em * (sizeHpt / 2) * 20);
}

/** Ширина одного подчёркивания «_» (twips). */
export function underscoreWidthTwips(sizeHpt = 24): number {
  return (sizeHpt / 2) * 20 * 0.5;
}

/**
 * Подбирает строку из подчёркиваний, помещающуюся в widthTwips с запасом.
 * ideal — желаемое число (например, по образцу); если не влезает — уменьшает.
 */
export function fitUnderscores(widthTwips: number, sizeHpt = 24, ideal?: number): string {
  const safe = Math.max(0, widthTwips * 0.95 - 40);
  const can = Math.max(0, Math.floor(safe / underscoreWidthTwips(sizeHpt)));
  const n = ideal != null ? Math.min(ideal, can) : can;
  return '_'.repeat(Math.max(0, n));
}

/** Сколько подчёркиваний влезает в остаток строки после текста (с запасом). */
export function underscoresInRemainder(availableTwips: number, usedTwips: number, sizeHpt = 24): number {
  const room = Math.max(0, (availableTwips - usedTwips) * 0.95 - 40);
  return Math.floor(room / underscoreWidthTwips(sizeHpt));
}

/** Текстовый прогон с явным шрифтом Times New Roman. */
export function tr(text: string, o: RunOpts = {}): TextRun {
  const raw = String(text ?? '');
  const value = o.noWrap ? raw.replace(/\s+/g, NBSP) : raw;
  return new TextRun({
    text: value,
    font: FONT,
    size: o.size ?? 24,
    bold: !!o.bold,
    italics: !!o.italics,
    underline: o.underline ? { type: 'single' } : undefined,
  });
}

/** Абзац: строка или массив прогонов. */
export function P(content: string | TextRun | (string | TextRun)[], o: ParaOpts = {}): Paragraph {
  const items = Array.isArray(content) ? content : [content];
  const children = items.map((x) => (typeof x === 'string' ? tr(x) : x));
  if (!children.length) children.push(tr(''));
  return new Paragraph({
    children,
    alignment: o.align || 'left',
    spacing: { before: o.before ?? 0, after: o.after ?? 0 },
    keepNext: o.keepNext,
    keepLines: o.keepLines,
    indent: {
      left: o.indentLeft,
      right: o.indentRight,
      firstLine: o.firstLine,
      hanging: o.hanging,
    },
    pageBreakBefore: o.pageBreakBefore,
    tabStops: o.tabStops?.map((t) => ({ type: t.type, position: t.position })),
  });
}

/** Подпись под полем: мелкий центрированный текст. */
export function caption(text: string, size = 18): Paragraph {
  return P([tr(text, { size })], { align: 'center', before: 0, after: 40 });
}

/** Подпись под полем, выровненная по центру поля, начинающегося с startTwips. */
export function captionUnder(text: string, startTwips: number, fieldWidthTwips: number, size = 18): Paragraph {
  const left = Math.max(0, startTwips + fieldWidthTwips / 2 - textWidthTwips(text, size) / 2);
  return P([tr(text, { size })], { indentLeft: Math.round(left), before: 0, after: 40 });
}

/** Строка с подчёркнутыми полями: «подпись ____ /ФИО/»; ничего не переносится. */
export function fillField(widthTwips: number, size = 24, underline = true): string {
  const n = Math.max(2, Math.floor((widthTwips * 0.97) / underscoreWidthTwips(size)));
  return NBSP.repeat(n);
}

/** Шапка образовательной организации — как в образцах: три абзаца. */
export interface HeaderLine {
  text: string;
  size?: number; // половина пункта; 28 = 14 pt
}

const DEFAULT_HEADER: HeaderLine[] = [
  { text: 'ДЕПАРТАМЕНТ ОБРАЗОВАНИЯ И НАУКИ ГОРОДА МОСКВЫ ГОСУДАРСТВЕННОЕ БЮДЖЕТНОЕ ПРОФЕССИОНАЛЬНОЕ ОБРАЗОВАТЕЛЬНОЕ УЧРЕЖДЕНИЕ ГОРОДА МОСКВЫ', size: 22 },
  { text: '«КОЛЛЕДЖ АВТОМАТИЗАЦИИ И ИНФОРМАЦИОННЫХ', size: 28 },
  { text: 'ТЕХНОЛОГИЙ № 20»', size: 28 },
];

let headerOverride: HeaderLine[] | null = null;

/** Устанавливает пользовательскую шапку организации (до 3 строк). Пустой список — стандартный макет. */
export function setHeaderLines(lines: HeaderLine[] | null): void {
  const clean = Array.isArray(lines)
    ? lines
        .map((l) => ({ text: String(l?.text || '').trim(), size: l?.size }))
        .filter((l) => l.text)
        .slice(0, 3)
    : [];
  headerOverride = clean.length ? clean : null;
}

/** Текущие строки шапки организации (по умолчанию — макет образца). */
export function getHeaderLines(): HeaderLine[] {
  return (headerOverride || DEFAULT_HEADER).map((l) => ({ ...l }));
}

/** Сбрасывает пользовательскую шапку в макет образца. */
export function resetHeaderLines(): void {
  headerOverride = null;
}

export function collegeHeader(): Paragraph[] {
  const lines = getHeaderLines();
  return lines.map((l, i) =>
    P([tr(l.text, { size: l.size ?? 28 })], { align: 'center', after: i === lines.length - 1 ? 60 : 0 }),
  );
}

// ── таблицы ─────────────────────────────────────────────────────────────────

const LINE = { style: 'single' as const, size: 4, color: '000000' };
const NONE = { style: 'none' as const, size: 0, color: 'FFFFFF' };

export const TABLE_BORDERS = {
  top: LINE,
  bottom: LINE,
  left: LINE,
  right: LINE,
  insideHorizontal: LINE,
  insideVertical: LINE,
};

export const NO_BORDERS = {
  top: NONE,
  bottom: NONE,
  left: NONE,
  right: NONE,
  insideHorizontal: NONE,
  insideVertical: NONE,
};

export function tc(
  width: number,
  paras: (Paragraph | string)[],
  o: {
    valign?: 'top' | 'center';
    align?: Align;
    margins?: { top?: number; bottom?: number; left?: number; right?: number };
  } = {},
): TableCell {
  const children = paras.map((p) =>
    typeof p === 'string' ? P([tr(p)], { align: o.align || 'left' }) : p,
  );
  if (!children.length) children.push(P([tr('')]));
  return new TableCell({
    width: { size: width, type: 'dxa' },
    children,
    verticalAlign: o.valign === 'center' ? 'center' : 'top',
    margins: {
      top: o.margins?.top ?? 60,
      bottom: o.margins?.bottom ?? 60,
      left: o.margins?.left ?? 90,
      right: o.margins?.right ?? 90,
    },
  });
}

export function row(
  cells: TableCell[],
  o: { header?: boolean; height?: number; keepNext?: boolean } = {},
): TableRow {
  return new TableRow({
    children: cells,
    cantSplit: true,
    tableHeader: !!o.header,
    keepNext: o.keepNext,
    height: { value: o.height ?? 360, rule: 'atLeast' },
  });
}

export function table(
  cols: number[],
  rows: TableRow[],
  o: { borders?: boolean; align?: Align; indent?: number } = {},
): Table {
  const width = cols.reduce((a, b) => a + b, 0);
  return new Table({
    rows,
    columnWidths: cols,
    width: { size: width, type: 'dxa' },
    layout: 'fixed',
    alignment: o.align || 'center',
    ...(o.indent ? { indent: { size: o.indent, type: 'dxa' } } : {}),
    borders: o.borders === false ? NO_BORDERS : TABLE_BORDERS,
    margins: { top: 40, bottom: 40, left: 80, right: 80 },
  });
}

// ── сборка документа ────────────────────────────────────────────────────────

export interface SectionSpec {
  children: (Paragraph | Table)[];
  margin?: typeof MARGIN;
}

export function newDocument(sections: SectionSpec[], title = 'Документ практики'): Document {
  return new Document({
    creator: 'formulyar',
    title,
    description: 'Сформировано в formulyar (itsformulyar)',
    styles: {
      default: {
        document: {
          run: { font: FONT, size: 22 },
          paragraph: { spacing: { after: 0, line: 240 } },
        },
      },
    },
    sections: sections.map((s, i) => ({
      properties: {
        ...(i > 0 ? { type: 'nextPage' } : {}),
        page: {
          size: { width: PAGE.width, height: PAGE.height },
          margin: s.margin || MARGIN,
        },
      },
      children: s.children,
    })),
  });
}

/** Упаковывает документ в Uint8Array (в браузере — через Blob, в Node — через Buffer). */
export async function packDocument(doc: Document): Promise<Uint8Array> {
  const anyPacker = Packer as any;
  const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';
  if (isBrowser && typeof anyPacker.toBlob === 'function') {
    const blob: Blob = await anyPacker.toBlob(doc);
    return new Uint8Array(await blob.arrayBuffer());
  }
  const buf = await Packer.toBuffer(doc);
  return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength).slice();
}

/**
 * Строка подписи: «Руководитель … ______ /Иванов И. И./».
 * Подчёркивание одной неразрывной полосой, имя — одной строкой.
 */
export function signatureLine(label: string, name: string, size = 24, before = 160, available = CONTENT_W): Paragraph {
  const shown = (name || '').trim() ? oneLineFio(name) : '';
  const nameRendered = shown || '_'.repeat(Math.max(8, Math.floor(available * 0.2 / underscoreWidthTwips(size))));
  const fixedW = textWidthTwips(`${label} `, size) + textWidthTwips(`/${nameRendered}/`, size) + 120;
  const blanks = fitUnderscores(available - Math.min(fixedW, available - 1), size, 16) || '_'.repeat(6);
  const runs: TextRun[] = [
    tr(`${label} `, { size }),
    tr(blanks, { size, noWrap: true }),
    tr('/', { size, noWrap: true }),
    tr(nameRendered, { size, noWrap: true }),
    tr('/', { size, noWrap: true }),
  ];
  return P(runs, { before, keepLines: true });
}

/** Подчёркнутый выбранный вариант в строке с разделителями «/». */
export function choiceParagraph(
  before: string,
  options: { text: string; selected: boolean }[],
  o: ParaOpts & { size?: number; separator?: string } = {},
): Paragraph {
  const runs: TextRun[] = [tr(before, { size: o.size ?? 24 })];
  options.forEach((opt, i) => {
    if (i > 0) runs.push(tr('/', { size: o.size ?? 24 }));
    runs.push(tr(opt.text, { size: o.size ?? 24, underline: opt.selected }));
  });
  return P(runs, o);
}
