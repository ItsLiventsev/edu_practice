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

export interface RunOpts {
  bold?: boolean;
  italics?: boolean;
  underline?: boolean;
  size?: number; // half-points: 24 = 12 pt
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

/** Текстовый прогон с явным шрифтом Times New Roman. */
export function tr(text: string, o: RunOpts = {}): TextRun {
  return new TextRun({
    text: text ?? '',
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

/** Шапка образовательной организации — как в образцах: три абзаца. */
export function collegeHeader(): Paragraph[] {
  return [
    P(
      [tr('ДЕПАРТАМЕНТ ОБРАЗОВАНИЯ И НАУКИ ГОРОДА МОСКВЫ ГОСУДАРСТВЕННОЕ БЮДЖЕТНОЕ ПРОФЕССИОНАЛЬНОЕ ОБРАЗОВАТЕЛЬНОЕ УЧРЕЖДЕНИЕ ГОРОДА МОСКВЫ', { size: 22 })],
      { align: 'center', indentLeft: 762, indentRight: 988 },
    ),
    P([tr('«КОЛЛЕДЖ АВТОМАТИЗАЦИИ И ИНФОРМАЦИОННЫХ', { size: 28 })], { align: 'center' }),
    P([tr('ТЕХНОЛОГИЙ № 20»', { size: 28 })], { align: 'center', after: 60 }),
  ];
}

// ── таблицы ─────────────────────────────────────────────────────────────────

const LINE = { style: 'single', size: 4, color: '000000' };
const NONE = { style: 'none', size: 0, color: 'FFFFFF' };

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
  o: { valign?: 'top' | 'center'; align?: Align } = {},
): TableCell {
  const children = paras.map((p) =>
    typeof p === 'string' ? P([tr(p)], { align: o.align || 'left' }) : p,
  );
  if (!children.length) children.push(P([tr('')]));
  return new TableCell({
    width: { size: width, type: 'dxa' },
    children,
    verticalAlign: o.valign === 'center' ? 'center' : 'top',
    margins: { top: 60, bottom: 60, left: 90, right: 90 },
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

/** Строка подписи: «Руководитель … ________ /Иванов И. И./». */
export function signatureLine(label: string, name: string, size = 24, before = 160): Paragraph {
  const shown = (name || '').trim() || '____________________';
  return P([tr(`${label} ________________ /${shown}/`, { size })], { before, keepLines: true });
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

/** Пометка «на проверку» для студенческих черновиков. */
export function reviewNote(text = 'Заполнено студентом — на проверку руководителю практики.'): Paragraph {
  return P([tr(text, { size: 18, italics: true })], { before: 200 });
}
