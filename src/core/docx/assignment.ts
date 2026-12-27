import { fmtLong, fmtRange, periodDot } from '../dates';
import type { DocContext } from '../types';
import {
  collegeHeader,
  newDocument,
  P,
  row,
  table,
  tc,
  tr,
} from './common';

/** Поля страницы как в образце индивидуального задания. */
const MARGIN_ASSIGN = { top: 709, right: 221, bottom: 919, left: 1298, header: 0, footer: 652 };

const SIZE_FIELD = 28; // 14 pt
const SIZE_TABLE = 24; // 12 pt
const SIZE_CAPTION = 16; // 8 pt
const SIZE_SIGN = 24; // 12 pt

function underscoresFor(value: string, total = 67, min = 10): string {
  return '_'.repeat(Math.max(min, total - value.trim().length));
}

function blankLine(len = 40): string {
  return '_'.repeat(len);
}

/**
 * Индивидуальное задание — строго по образцу:
 * безрамочная таблица полей 1–11, подписи под ФИО отдельной строкой,
 * значения подчёркнуты, после ФИО — нижнее подчёркивание,
 * таблица календарного плана в рамке и блок подписей.
 */
export function buildAssignmentDocument(ctx: DocContext) {
  const { flow, student } = ctx;
  const fullName = student.fio.trim();
  const orgName = student.organization.name.trim();
  const kind = flow.kind;

  const num = (n: string) => P([tr(n, { size: SIZE_FIELD })], { indentLeft: 200 });

  // ── таблица 1: поля 1–11 (без рамок) ────────────────────────────────────
  const rows = [];

  // 1. ФИО + нижнее подчёркивание (как в образце)
  rows.push(
    row(
      [
        tc(766, [num('1.')]),
        tc(8542, [
          P([
            tr(fullName || blankLine(40), { size: SIZE_FIELD, underline: true }),
            tr(underscoresFor(fullName), { size: SIZE_TABLE }),
          ]),
        ]),
      ],
      { height: 319 },
    ),
  );
  rows.push(
    row(
      [
        tc(766, [P([tr('')])]),
        tc(8542, [P([tr('(ФИО обучающегося)', { size: SIZE_CAPTION })], { align: 'center' })]),
      ],
      { height: 191 },
    ),
  );

  // 2. Группа и курс — значения подчёркнуты
  rows.push(
    row(
      [
        tc(766, [num('2.')]),
        tc(8542, [
          P([
            tr('Группа ', { size: SIZE_FIELD }),
            tr(flow.group.trim() || '__________', { size: SIZE_FIELD, underline: true }),
            tr(' Курс ', { size: SIZE_FIELD }),
            tr(flow.course.trim() || '____', { size: SIZE_FIELD, underline: true }),
            tr(' ', { size: SIZE_FIELD }),
          ]),
        ]),
      ],
      { height: 321 },
    ),
  );

  // 3. Специальность/профессия — значение подчёркнуто
  const specVal = `${flow.specialtyCode} ${flow.specialtyName}`.trim();
  rows.push(
    row(
      [
        tc(766, [num('3.')]),
        tc(8542, [
          P([
            tr('Специальность/профессия ', { size: SIZE_FIELD }),
            tr(specVal || blankLine(50), { size: SIZE_FIELD, underline: true }),
          ]),
        ]),
      ],
      { height: 321 },
    ),
  );

  // 4. Место прохождения практики — два абзаца как в образце
  rows.push(
    row(
      [
        tc(766, [num('4.')]),
        tc(8542, [
          P([tr('Место прохождения практики (образовательная организация/', { size: SIZE_FIELD })]),
          P([
            tr('Организация) ', { size: SIZE_FIELD }),
            tr(orgName || blankLine(45), { size: SIZE_FIELD, underline: true }),
            tr(' ', { size: SIZE_FIELD }),
          ]),
        ]),
      ],
      { height: 643 },
    ),
  );

  // Пустая строка после поля 4 (как в образце)
  rows.push(
    row([tc(766, [P([tr('')])]), tc(8542, [P([tr('')])])], { height: 308 }),
  );

  // 5. Вид практики — подчёркивается выбранный вариант
  rows.push(
    row(
      [
        tc(766, [num('5.')]),
        tc(8542, [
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

  // 6. Профессиональный модуль — значение подчёркнуто
  const pmVal = `${flow.pmCode} ${flow.pmName}`.trim();
  rows.push(
    row(
      [
        tc(766, [num('6.')]),
        tc(8542, [
          P(
            [
              tr('Наименование профессионального модуля ', { size: SIZE_FIELD }),
              tr(pmVal || blankLine(50), { size: SIZE_FIELD, underline: true }),
            ],
            { align: 'both' },
          ),
        ]),
      ],
      { height: 321 },
    ),
  );

  // 7. Тема индивидуального задания — значение подчёркнуто
  rows.push(
    row(
      [
        tc(766, [num('7.')]),
        tc(8542, [
          P(
            [
              tr('Тема индивидуального задания: ', { size: SIZE_FIELD }),
              tr(student.topic.trim() || blankLine(70), { size: SIZE_FIELD, underline: true }),
            ],
            { align: 'both' },
          ),
        ]),
      ],
      { height: 628 },
    ),
  );

  // 8. Краткое содержание — значение подчёркнуто
  rows.push(
    row(
      [
        tc(766, [num('8.')]),
        tc(8542, [
          P(
            [
              tr('Краткое содержание: ', { size: SIZE_FIELD }),
              tr(student.summary.trim() || blankLine(70), { size: SIZE_FIELD, underline: true }),
            ],
            { align: 'both' },
          ),
        ]),
      ],
      { height: 952 },
    ),
  );

  // 9. Период — значение подчёркнуто
  rows.push(
    row(
      [
        tc(766, [num('9.')]),
        tc(8542, [
          P([
            tr('Период проведения практики ', { size: SIZE_FIELD }),
            tr(periodDot(flow.periodFrom, flow.periodTo) || 'с ____________ по ____________', {
              size: SIZE_FIELD,
              underline: true,
            }),
          ]),
        ]),
      ],
      { height: 319 },
    ),
  );

  // 10. Объём часов — значение подчёркнуто
  rows.push(
    row(
      [
        tc(766, [num('10.')]),
        tc(8542, [
          P([
            tr('Объем часов практики ', { size: SIZE_FIELD }),
            tr(`${flow.hours || '____'} часов`, { size: SIZE_FIELD, underline: true }),
          ]),
        ]),
      ],
      { height: 321 },
    ),
  );

  // 11. Календарный план
  rows.push(
    row(
      [
        tc(766, [num('11.')]),
        tc(8542, [P([tr('Календарный план проведения практики', { size: SIZE_FIELD })])]),
      ],
      { height: 316 },
    ),
  );

  const mainTable = table([766, 8542], rows, { borders: false, align: 'left' });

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
  const signChildren = [
    P([tr('С программой практики ознакомлен:', { size: SIZE_SIGN })], {
      before: 200,
      indentLeft: 402,
      keepNext: true,
    }),
    P(
      [
        tr('Обучающийся ', { size: SIZE_SIGN }),
        tr(fullName || '____________________', { size: SIZE_SIGN, underline: true }),
        tr(`  ${'_'.repeat(22)}`, { size: SIZE_SIGN }),
      ],
      { before: 100, indentLeft: 402, keepNext: true },
    ),
    P(
      [
        tr('ФИО', { size: 20 }),
        tr(' '.repeat(46), { size: 20 }),
        tr('подпись', { size: 20 }),
      ],
      { indentLeft: 2300 },
    ),
    P(
      [
        tr('Дата сдачи отчета по практике ', { size: SIZE_SIGN }),
        tr(fmtLong(flow.periodTo) || '«____» ______________ 20___ г.', { size: SIZE_SIGN, underline: true }),
      ],
      { before: 140, indentLeft: 402 },
    ),
    P(
      [
        tr('Отметка о выполнении: задание ', { size: SIZE_SIGN }),
        tr('выполнено', { size: SIZE_SIGN, underline: true }),
        tr(' / не выполнено', { size: SIZE_SIGN }),
      ],
      { before: 100, indentLeft: 402 },
    ),
    P([tr('Замечания и предложения руководителя практики:', { size: SIZE_SIGN })], {
      before: 160,
      indentLeft: 402,
      keepNext: true,
    }),
    P([tr('_'.repeat(94), { size: SIZE_SIGN })], { before: 100, indentLeft: 402 }),
    P([tr('_'.repeat(94), { size: SIZE_SIGN })], { before: 40, indentLeft: 402 }),
    P(
      [
        tr(
          `Руководитель практики от ГБПОУ КАИТ № 20 ________________ /${
            flow.collegeSupervisor.trim() || '________________'
          }/`,
          { size: SIZE_SIGN },
        ),
      ],
      { before: 160, indentLeft: 402 },
    ),
    P(
      [
        tr(
          `Руководитель практики от Организации ________________ /${
            student.organization.supervisor.trim() || '________________'
          }/`,
          { size: SIZE_SIGN },
        ),
      ],
      { before: 80, indentLeft: 402 },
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
