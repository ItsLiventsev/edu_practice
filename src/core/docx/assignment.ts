import { fmtLong, fmtRange, periodDot } from '../dates';
import type { DocContext } from '../types';
import {
  collegeHeader,
  fitUnderscores,
  NBSP,
  newDocument,
  P,
  row,
  table,
  tc,
  tr,
  textWidthTwips,
  underscoresInRemainder,
  type Align,
} from './common';

/** Поля страницы как в образце индивидуального задания. */
const MARGIN_ASSIGN = { top: 709, right: 221, bottom: 919, left: 1298, header: 0, footer: 652 };

const SIZE_FIELD = 28; // 14 pt
const SIZE_TABLE = 24; // 12 pt
const SIZE_CAPTION = 16; // 8 pt
const SIZE_SIGN = 24; // 12 pt

/** Колонка значения (twips), внутренние отступы ячейки по горизонтали (90+90). */
const VALUE_COL = 8542;
const VALUE_AVAIL = VALUE_COL - 180;
/** Колонка номера (twips). */
const NUM_COL = 766;
/** Ширина страницы под текст (twips): 11910 − 221 − 1298. */
const PAGE_TEXT_W = 11910 - 221 - 1298;

/** Сколько подчёркиваний «_» поставить, чтобы значение не вылезало за строку. */
function underlinesFor(value: string, size: number, available: number): string {
  const text = value.trim();
  if (text) {
    const used = textWidthTwips(text, size);
    return '_'.repeat(Math.max(6, underscoresInRemainder(available, used, size)));
  }
  return fitUnderscores(available, size);
}

function u(text: string, size = SIZE_FIELD) {
  return tr(text.trim(), { size, underline: true });
}

/** «подпись + подчёркнутое значение» одной строкой; длинное значение переносится целыми словами. */
function fieldLine(label: string, value: string, opts: {
  size?: number;
  tail?: boolean;
  available?: number;
  align?: Align;
  before?: number;
  keepNext?: boolean;
  indentLeft?: number;
} = {}) {
  const size = opts.size ?? SIZE_FIELD;
  const avail = opts.available ?? VALUE_AVAIL;
  const shown = value.trim();
  const runs = shown
    ? [tr(label, { size }), u(shown, size)]
    : [tr(label, { size }), tr(underlinesFor('', size, avail * 0.6), { size, underline: true, noWrap: true })];
  return P(runs, { align: opts.align, before: opts.before, keepNext: opts.keepNext, indentLeft: opts.indentLeft });
}

/**
 * Индивидуальное задание — строго по образцу:
 * безрамочная таблица полей 1–11, подписи под ФИО отдельной строкой,
 * значения подчёркнуты, после ФИО — подчёркивание на всю строку,
 * таблица календарного плана в рамке и блок подписей.
 */
export function buildAssignmentDocument(ctx: DocContext) {
  const { flow, student } = ctx;
  const fullName = student.fio.trim().replace(/\s+/g, ' ');
  const orgName = student.organization.name.trim();
  const kind = flow.kind;

  const num = (n: string) => P([tr(n, { size: SIZE_FIELD })], { indentLeft: 200 });

  // ── таблица 1: поля 1–11 (без рамок) ────────────────────────────────────
  const rows = [];

  // 1. ФИО — одной строкой (неразрывные пробелы), подчёркнуто;
  //    нижняя линия под ФИО — отдельной строкой, подогнана под ширину ячейки.
  //    Если ФИО очень длинное, оно переносится только целиком, а линия остаётся сплошной.
  const fioText = fullName || '_'.repeat(15);
  const tailCount = fitUnderscores(VALUE_AVAIL, SIZE_TABLE).length;
  rows.push(
    row(
      [
        tc(NUM_COL, [num('1.')]),
        tc(VALUE_COL, [
          P([tr(fioText, { size: SIZE_FIELD, underline: true, noWrap: true })], { keepNext: true, keepLines: true }),
          P([tr('_'.repeat(tailCount), { size: SIZE_TABLE, noWrap: true })], { keepLines: true }),
        ]),
      ],
      { height: 319 },
    ),
  );
  rows.push(
    row(
      [
        tc(NUM_COL, [P([tr('')])]),
        tc(VALUE_COL, [P([tr('(ФИО обучающегося)', { size: SIZE_CAPTION })], { align: 'center' })]),
      ],
      { height: 191 },
    ),
  );

  // 2. Группа и курс
  rows.push(
    row(
      [
        tc(NUM_COL, [num('2.')]),
        tc(VALUE_COL, [
          P([
            tr('Группа ', { size: SIZE_FIELD }),
            tr(flow.group.trim() || '__________', { size: SIZE_FIELD, underline: true, noWrap: true }),
            tr(' Курс ', { size: SIZE_FIELD }),
            tr(flow.course.trim() || '____', { size: SIZE_FIELD, underline: true, noWrap: true }),
            tr(' ', { size: SIZE_FIELD }),
          ], { keepLines: true }),
        ]),
      ],
      { height: 321 },
    ),
  );

  // 3. Специальность/профессия
  const specVal = `${flow.specialtyCode} ${flow.specialtyName}`.trim();
  rows.push(
    row(
      [
        tc(NUM_COL, [num('3.')]),
        tc(VALUE_COL, [fieldLine('Специальность/профессия ', specVal)]),
      ],
      { height: 321 },
    ),
  );

  // 4. Место прохождения практики — два абзаца как в образце
  rows.push(
    row(
      [
        tc(NUM_COL, [num('4.')]),
        tc(VALUE_COL, [
          P([tr('Место прохождения практики (образовательная организация/', { size: SIZE_FIELD })], { keepNext: true }),
          fieldLine('Организация) ', orgName, { before: 0 }),
        ]),
      ],
      { height: 643 },
    ),
  );

  // Пустая строка после поля 4 (как в образце)
  rows.push(row([tc(NUM_COL, [P([tr('')])]), tc(VALUE_COL, [P([tr('')])])], { height: 308 }));

  // 5. Вид практики — подчёркивается выбранный вариант
  rows.push(
    row(
      [
        tc(NUM_COL, [num('5.')]),
        tc(VALUE_COL, [
          P(
            [
              tr('Вид практики (', { size: SIZE_FIELD }),
              tr('учебная', { size: SIZE_FIELD, underline: kind === 'учебная' }),
              tr('/ ', { size: SIZE_FIELD }),
              tr('производственная', { size: SIZE_FIELD, underline: kind === 'производственная' }),
              tr('/ ', { size: SIZE_FIELD }),
              tr('производственная практика (преддипломная)', { size: SIZE_FIELD, underline: kind === 'преддипломная' }),
            ],
            { align: 'both' },
          ),
        ]),
      ],
      { height: 963 },
    ),
  );

  // 6. Профессиональный модуль
  const pmVal = `${flow.pmCode} ${flow.pmName}`.trim();
  rows.push(
    row(
      [
        tc(NUM_COL, [num('6.')]),
        tc(VALUE_COL, [fieldLine('Наименование профессионального модуля ', pmVal, { align: 'both' })]),
      ],
      { height: 321 },
    ),
  );

  // 7. Тема индивидуального задания
  rows.push(
    row(
      [
        tc(NUM_COL, [num('7.')]),
        tc(VALUE_COL, [fieldLine('Тема индивидуального задания: ', student.topic, { align: 'both' })]),
      ],
      { height: 628 },
    ),
  );

  // 8. Краткое содержание
  rows.push(
    row(
      [
        tc(NUM_COL, [num('8.')]),
        tc(VALUE_COL, [fieldLine('Краткое содержание: ', student.summary, { align: 'both' })]),
      ],
      { height: 952 },
    ),
  );

  // 9. Период
  rows.push(
    row(
      [
        tc(NUM_COL, [num('9.')]),
        tc(VALUE_COL, [fieldLine('Период проведения практики ', periodDot(flow.periodFrom, flow.periodTo))]),
      ],
      { height: 319 },
    ),
  );

  // 10. Объём часов
  rows.push(
    row(
      [
        tc(NUM_COL, [num('10.')]),
        tc(VALUE_COL, [fieldLine('Объем часов практики ', `${flow.hours || '____'} часов`)]),
      ],
      { height: 321 },
    ),
  );

  // 11. Календарный план
  rows.push(
    row(
      [
        tc(NUM_COL, [num('11.')]),
        tc(VALUE_COL, [P([tr('Календарный план проведения практики', { size: SIZE_FIELD })])]),
      ],
      { height: 316 },
    ),
  );

  const mainTable = table([NUM_COL, VALUE_COL], rows, { borders: false, align: 'left' });

  // ── таблица 2: календарный план (в рамке) ───────────────────────────────
  const planCols = [554, 5975, 2552];
  const planRows = [
    row(
      [
        tc(planCols[0], [P([tr('№ п/п', { size: SIZE_TABLE })], { align: 'center' })], { valign: 'center' }),
        tc(planCols[1], [P([tr('Задание (вид деятельности)', { size: SIZE_TABLE })], { align: 'center' })], { valign: 'center' }),
        tc(planCols[2], [P([tr('Календарные сроки', { size: SIZE_TABLE })], { align: 'center' })], { valign: 'center' }),
      ],
      { header: true, height: 1345 },
    ),
  ];
  const schedule = student.schedule.filter((s) => s.work.trim() || s.start || s.end);
  const planItems = schedule.length ? schedule : [{ id: 'empty', work: '', start: '', end: '', days: 1 }];
  planItems.forEach((item, i) => {
    planRows.push(
      row(
        [
          tc(planCols[0], [P([tr(String(i + 1), { size: SIZE_TABLE })], { indentLeft: 107 })]),
          tc(planCols[1], [P([tr(item.work || '', { size: SIZE_TABLE })])]),
          tc(planCols[2], [P([tr(fmtRange(item.start, item.end), { size: SIZE_TABLE })], { align: 'center' })]),
        ],
        { height: 518 },
      ),
    );
  });
  const planTable = table(planCols, planRows, { borders: true, align: 'left', indent: 412 });

  // ── блок подписей ───────────────────────────────────────────────────────
  // Все подчёркивания — неразрывные полосы «_» (noWrap), каждая строка держится целиком.
  const SIGN_W = PAGE_TEXT_W - 402 - 200; // доступная ширина после отступа блока подписей
  const LONG_LINE = fitUnderscores(PAGE_TEXT_W - 402, SIZE_SIGN);

  // Хвост подписи: остаток строки после «Обучающийся Фамилия Имя Отчество».
  const signLabelW = textWidthTwips('Обучающийся ', SIZE_SIGN);
  const fioW = textWidthTwips(fullName || '_'.repeat(20), SIZE_SIGN);
  const signTail = Math.max(8, underscoresInRemainder(SIGN_W - signLabelW - fioW, 0, SIZE_SIGN));

  const fioInline = P(
    [
      tr('Обучающийся ', { size: SIZE_SIGN }),
      tr(fullName || '_'.repeat(20), { size: SIZE_SIGN, underline: true, noWrap: true }),
      tr(' ', { size: SIZE_SIGN }),
      tr('_'.repeat(signTail), { size: SIZE_SIGN, noWrap: true }),
    ],
    { before: 100, indentLeft: 402, keepNext: true, keepLines: true },
  );

  const signChildren = [
    P([tr('С программой практики ознакомлен:', { size: SIZE_SIGN })], { before: 200, indentLeft: 402, keepNext: true }),
    fioInline,
    P([tr('ФИО', { size: 20 }), tr(NBSP.repeat(46), { size: 20 }), tr('подпись', { size: 20 })], { indentLeft: 2300 }),
    P(
      [
        tr('Дата сдачи отчета по практике ', { size: SIZE_SIGN }),
        tr(fmtLong(flow.periodTo) || '«____» ______________ 20___ г.', { size: SIZE_SIGN, underline: true, noWrap: true }),
      ],
      { before: 140, indentLeft: 402, keepLines: true },
    ),
    P(
      [
        tr('Отметка о выполнении: задание ', { size: SIZE_SIGN }),
        tr('выполнено', { size: SIZE_SIGN, underline: true }),
        tr(' / не выполнено', { size: SIZE_SIGN }),
      ],
      { before: 100, indentLeft: 402, keepLines: true },
    ),
    P([tr('Замечания и предложения руководителя практики:', { size: SIZE_SIGN })], { before: 160, indentLeft: 402, keepNext: true }),
    // две линии для замечаний — цельные, не рвутся на следующую строку
    P([tr(LONG_LINE, { size: SIZE_SIGN, noWrap: true })], { before: 100, indentLeft: 402, keepLines: true }),
    P([tr(LONG_LINE, { size: SIZE_SIGN, noWrap: true })], { before: 40, indentLeft: 402, keepLines: true }),
    P(
      [
        tr('Руководитель практики от ГБПОУ КАИТ № 20 ', { size: SIZE_SIGN }),
        tr('______________', { size: SIZE_SIGN, underline: true, noWrap: true }),
        tr(' /', { size: SIZE_SIGN, noWrap: true }),
        tr(flow.collegeSupervisor.trim() || '________________', { size: SIZE_SIGN, noWrap: true }),
        tr('/', { size: SIZE_SIGN, noWrap: true }),
      ],
      { before: 160, indentLeft: 402, keepLines: true },
    ),
    P(
      [
        tr('Руководитель практики от Организации ', { size: SIZE_SIGN }),
        tr('______________', { size: SIZE_SIGN, underline: true, noWrap: true }),
        tr(' /', { size: SIZE_SIGN, noWrap: true }),
        tr(student.organization.supervisor.trim() || '________________', { size: SIZE_SIGN, noWrap: true }),
        tr('/', { size: SIZE_SIGN, noWrap: true }),
      ],
      { before: 80, indentLeft: 402, keepLines: true },
    ),
  ];

  const children = [
    ...collegeHeader(),
    P([tr('Индивидуальное задание на практику', { size: 22 })], { align: 'center', before: 100, after: 20 }),
    P(
      [
        tr('На ', { size: 22 }),
        tr('учебную', { size: 22, underline: kind === 'учебная' }),
        tr('/', { size: 22 }),
        tr('производственную практику', { size: 22, underline: kind === 'производственная' }),
        tr('/', { size: 22 }),
        tr(' ', { size: 22 }),
        tr('производственную практику (преддипломную)', { size: 22, underline: kind === 'преддипломная' }),
      ],
      { align: 'center', after: 120 },
    ),
    mainTable,
    P([tr('')], { before: 80 }),
    planTable,
    ...signChildren,
  ];

  return newDocument([{ children, margin: MARGIN_ASSIGN }], `Индивидуальное задание — ${student.fio}`);
}
