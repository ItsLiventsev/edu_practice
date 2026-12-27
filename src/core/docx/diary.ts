import { declineFioGenitive } from '../fio';
import { diaryKindPhrase, fmtLong, fmtRange, periodLong, yearOf } from '../dates';
import type { DocContext } from '../types';
import {
  caption,
  choiceParagraph,
  collegeHeader,
  MARGIN,
  newDocument,
  oneLineFio,
  P,
  row,
  signatureLine,
  table,
  tc,
  tr,
} from './common';

export function buildDiaryDocument(ctx: DocContext) {
  const { flow, student } = ctx;
  const org = student.organization;
  const orgLine = [org.name, org.address].filter(Boolean).join(', ');
  const briefingDate = student.briefingDate || flow.periodFrom;

  const titleChildren = [
    ...collegeHeader(),
    P([tr('ДНЕВНИК ПРАКТИКИ', { size: 28, bold: true })], { align: 'center', before: 220, after: 160 }),
    choiceParagraph('Вид практики: ', diaryKindPhrase(flow.kind).options, { size: 24, before: 80 }),
    P([tr(`Профессиональный модуль: ${flow.pmCode} ${flow.pmName}`, { size: 24 })], { before: 100 }),
    P([tr(`Специальность / профессия: ${flow.specialtyCode} ${flow.specialtyName}`, { size: 24 })], { before: 100 }),
    P([tr(`Обучающегося ${flow.course} курса ${flow.group} группы`, { size: 24 })], { before: 100 }),
    P([tr(student.fio?.trim() ? oneLineFio(student.fio) : '________________________________', { size: 24, underline: true, noWrap: !!student.fio?.trim() })], { align: 'center', before: 140, keepNext: true, keepLines: true }),
    caption('(ФИО обучающегося)'),
    P(
      [tr(`Место проведения практики (образовательная организация/ Организация) ${orgLine || '________________________________'}`, { size: 24 })],
      { before: 160, keepNext: true },
    ),
    caption('(Наименование организации / предприятия, юридический адрес)'),
    P([tr(`Сроки проведения практики ${periodLong(flow.periodFrom, flow.periodTo)}`, { size: 24 })], { before: 140 }),
    P([tr('г. Москва', { size: 28 })], { align: 'center', before: 420 }),
    P([tr(`${yearOf(flow.periodFrom) || yearOf(flow.periodTo) || '____'} г.`, { size: 28 })], { align: 'center', before: 60 }),
  ];

  const cols = [700, 1700, 5660, 1700];
  const workRows = [
    row(
      [
        tc(cols[0], [P([tr('№ п/п', { size: 22, bold: true })], { align: 'center' })], { valign: 'center' }),
        tc(cols[1], [P([tr('Дата', { size: 22, bold: true })], { align: 'center' })], { valign: 'center' }),
        tc(cols[2], [P([tr('Содержание работы', { size: 22, bold: true })], { align: 'center' })], { valign: 'center' }),
        tc(cols[3], [P([tr('Оценка работы', { size: 22, bold: true })], { align: 'center' })], { valign: 'center' }),
      ],
      { header: true, height: 460 },
    ),
  ];
  const items = student.diary.filter((d) => d.work.trim() || d.start || d.end);
  const rowsData = items.length ? items : [{ id: 'empty', work: '', start: '', end: '', grade: '' }];
  rowsData.forEach((item, i) => {
    workRows.push(
      row(
        [
          tc(cols[0], [P([tr(String(i + 1), { size: 22 })], { align: 'center' })]),
          tc(cols[1], [P([tr(fmtRange(item.start, item.end), { size: 22 })], { align: 'center' })]),
          tc(cols[2], [P([tr(item.work || '', { size: 22 })])]),
          tc(cols[3], [P([tr(item.grade || '', { size: 22 })], { align: 'center' })]),
        ],
        { height: 400 },
      ),
    );
  });

  const worksChildren = [
    P([tr('РАБОТЫ, ВЫПОЛНЯЕМЫЕ ВО ВРЕМЯ ПРАКТИКИ', { size: 24, bold: true })], { align: 'center', after: 140 }),
    table(cols, workRows),
    signatureLine('Руководитель практики от ГБПОУ КАИТ № 20', flow.collegeSupervisor, 22, 220),
    signatureLine('Руководитель практики от Организации', org.supervisor, 22, 100),
    P(
      [tr('*В качестве приложения к дневнику практики необходимо оформить и предоставить графические, фото-, видеоматериалы, наглядные образцы изделий, подтверждающие практический опыт, полученный на практике.', { size: 20, italics: true })],
      { before: 180 },
    ),
  ];

  const instructionChildren = [
    P([tr('ЛИЧНАЯ КАРТОЧКА ИНСТРУКТАЖА ПО БЕЗОПАСНЫМ МЕТОДАМ РАБОТЫ,', { size: 26, bold: true })], { align: 'center' }),
    P([tr('ПРОМСАНИТАРИИ И ПРОТИВОПОЖАРНОЙ БЕЗОПАСНОСТИ', { size: 26, bold: true })], { align: 'center', after: 220 }),
    P([tr(`Инструктаж на рабочем месте ${org.name || '________________________________'}`, { size: 24 })], { before: 100, keepNext: true }),
    P(
      [
        tr('Инструктаж провел ', { size: 24 }),
        tr(org.supervisor?.trim() ? oneLineFio(org.supervisor) : '____________________', { size: 24, noWrap: true }),
        tr(' / ', { size: 24, noWrap: true }),
        tr('________________', { size: 24, noWrap: true }),
      ],
      { before: 120, keepNext: true, keepLines: true },
    ),
    caption('(Ф.И.О. представителя от Организации)                    (подпись)'),
    P([tr(`Инструктаж получил и усвоил ${student.fio?.trim() ? oneLineFio(student.fio) : '________________________________'}`, { size: 24, noWrap: !!student.fio?.trim() })], { before: 140, keepNext: true, keepLines: true }),
    caption('(Ф.И.О. обучающегося)'),
    P(
      [
        tr('Подпись ', { size: 24 }),
        tr('________________', { size: 24, noWrap: true }),
        tr(` ${fmtLong(briefingDate)}`, { size: 24 }),
      ],
      { before: 100, keepLines: true },
    ),
    P([tr('Разрешено допустить к самостоятельной работе обучающегося', { size: 24 })], { before: 240, keepNext: true }),
    P([tr(declineFioGenitive(student.fio)?.trim() ? oneLineFio(declineFioGenitive(student.fio)) : '________________________________', { size: 24, underline: true, noWrap: !!student.fio?.trim() })], { align: 'center', before: 100, keepNext: true, keepLines: true }),
    caption('(фамилия, имя, отчество)'),
    P([tr(`По профессии/специальности ${flow.specialtyCode} ${flow.specialtyName}`, { size: 24 })], { before: 180 }),
  ];

  return newDocument(
    [
      { children: titleChildren, margin: MARGIN },
      { children: worksChildren, margin: MARGIN },
      { children: instructionChildren, margin: { ...MARGIN, top: 1300 } },
    ],
    `Дневник практики — ${student.fio}`,
  );
}
