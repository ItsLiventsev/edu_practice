import { assignmentKindPhrase, fmtLong, fmtRange, periodDot } from '../dates';
import type { DocContext } from '../types';
import {
  caption,
  choiceParagraph,
  collegeHeader,
  newDocument,
  P,
  row,
  signatureLine,
  table,
  tc,
  tr,
} from './common';

export function buildAssignmentDocument(ctx: DocContext) {
  const { flow, student } = ctx;
  const orgLine = [student.organization.name, student.organization.address].filter(Boolean).join(', ');

  const rows = [];
  const field = (
    no: string,
    content: string | ReturnType<typeof tr>[],
    cap?: string,
    minHeight = 360,
  ) => {
    const cellChildren = [P(Array.isArray(content) ? content : [tr(content, { size: 24 })], { align: 'left' })];
    if (cap) cellChildren.push(caption(cap));
    return row(
      [
        tc(700, [P([tr(no, { size: 24 })], { align: 'center' })], { valign: 'center' }),
        tc(9060, cellChildren),
      ],
      { height: cap ? Math.max(minHeight, 480) : minHeight },
    );
  };

  rows.push(field('1.', [tr(student.fio || '', { size: 24 })], '(ФИО обучающегося)', 500));
  rows.push(field('2.', `Группа ${flow.group || '__________'} Курс ${flow.course || '____'}`));
  rows.push(field('3.', `Специальность/профессия ${flow.specialtyCode} ${flow.specialtyName}`));
  rows.push(
    field(
      '4.',
      `Место прохождения практики (образовательная организация/ Организация) ${orgLine || '________________________________'}`,
      '(Наименование организации, юридический адрес)',
    ),
  );
  const kindPhrase = assignmentKindPhrase(flow.kind);
  rows.push(
    row(
      [
        tc(700, [P([tr('5.', { size: 24 })], { align: 'center' })], { valign: 'center' }),
        tc(9060, [
          choiceParagraph('Вид практики: ', kindPhrase.options, { size: 24 }),
        ]),
      ],
      { height: 420 },
    ),
  );
  rows.push(field('6.', `Наименование профессионального модуля ${flow.pmCode} ${flow.pmName}`));
  rows.push(field('7.', `Тема индивидуального задания: ${student.topic || ''}`));
  rows.push(field('8.', `Краткое содержание: ${student.summary || ''}`));
  rows.push(field('9.', `Период проведения практики ${periodDot(flow.periodFrom, flow.periodTo) || 'с ____________ по ____________'}`));
  rows.push(field('10.', `Объем часов практики ${flow.hours || '____'} часов`));
  rows.push(field('11.', 'Календарный план проведения практики'));

  const planCols = [700, 6460, 2600];
  const planRows = [
    row(
      [
        tc(planCols[0], [P([tr('№ п/п', { size: 22, bold: true })], { align: 'center' })], { valign: 'center' }),
        tc(planCols[1], [P([tr('Задание (вид деятельности)', { size: 22, bold: true })], { align: 'center' })], { valign: 'center' }),
        tc(planCols[2], [P([tr('Календарные сроки', { size: 22, bold: true })], { align: 'center' })], { valign: 'center' }),
      ],
      { header: true, height: 440 },
    ),
  ];
  const schedule = student.schedule.filter((s) => s.work.trim() || s.start || s.end);
  const planItems = schedule.length ? schedule : [{ id: 'empty', work: '', start: '', end: '', days: 1 }];
  planItems.forEach((item, i) => {
    planRows.push(
      row(
        [
          tc(planCols[0], [P([tr(String(i + 1), { size: 22 })], { align: 'center' })]),
          tc(planCols[1], [P([tr(item.work || '', { size: 22 })])]),
          tc(planCols[2], [P([tr(fmtRange(item.start, item.end), { size: 22 })], { align: 'center' })]),
        ],
        { height: 380 },
      ),
    );
  });

  const children = [
    ...collegeHeader(),
    P([tr('Индивидуальное задание на практику', { size: 28 })], { align: 'center', before: 100, after: 60 }),
    choiceParagraph('На ', [
      { text: 'учебную', selected: flow.kind === 'учебная' },
      { text: 'производственную', selected: flow.kind === 'производственная' },
      { text: 'производственную практику (преддипломную)', selected: flow.kind === 'преддипломная' },
    ], { align: 'center', after: 120 }),
    table([700, 9060], rows),
    P([tr('')], { before: 120 }),
    table(planCols, planRows),
    P([tr('С программой практики ознакомлен:', { size: 24 })], { before: 240, keepNext: true }),
    P([tr('Обучающийся ____________________ / ____________________', { size: 24 })], { before: 120, keepNext: true }),
    caption('(ФИО, подпись)'),
    P([tr(`Дата сдачи отчета по практике ${fmtLong(flow.periodTo)}`, { size: 24 })], { before: 140 }),
    P([tr('Отметка о выполнении: задание выполнено / не выполнено', { size: 24 })], { before: 100 }),
    P([tr('Замечания и предложения руководителя практики:', { size: 24 })], { before: 160, keepNext: true }),
    P([tr('________________________________________________________________________________', { size: 24 })], { before: 140 }),
    signatureLine('Руководитель практики от ГБПОУ КАИТ № 20', flow.collegeSupervisor),
    signatureLine('Руководитель практики от Организации', student.organization.supervisor),
  ];

  return newDocument([{ children }], `Индивидуальное задание — ${student.fio}`);
}
