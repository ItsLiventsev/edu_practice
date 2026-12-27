import { countWorkdays, kindAccusative, kindGenitive, periodDot } from '../dates';
import { genderOf } from '../fio';
import type { DocContext } from '../types';
import {
  caption,
  choiceParagraph,
  collegeHeader,
  CONTENT_W,
  fitUnderscores,
  newDocument,
  oneLineFio,
  P,
  tr,
} from './common';
import type { TextRun } from 'docx';

export function buildCharacteristicDocument(ctx: DocContext) {
  const { flow, student } = ctx;
  const org = student.organization;
  const ch = student.characteristic;
  const female = genderOf(student.fio) === 'f';
  const verb = female ? 'проходила' : 'проходил';
  const doneVerb = female ? 'выполнила' : 'выполнил';
  const notDoneVerb = female ? 'не выполнила' : 'не выполнил';

  const autoAttend = countWorkdays(flow.periodFrom, flow.periodTo);
  const attend = ch.attendDays != null && Number.isFinite(Number(ch.attendDays)) ? Number(ch.attendDays) : autoAttend;

  const incentiveRuns: TextRun[] = [tr('поощрения, высказывания: ', { size: 24 })];
  if (ch.incentives.trim()) {
    incentiveRuns.push(tr('ИМЕЕТ ЗА…', { size: 24, underline: true }));
    incentiveRuns.push(tr(` ${ch.incentives.trim()}, `, { size: 24 }));
    incentiveRuns.push(tr('НЕ ИМЕЕТ', { size: 24 }));
  } else {
    incentiveRuns.push(tr('ИМЕЕТ ЗА…, ', { size: 24 }));
    incentiveRuns.push(tr('НЕ ИМЕЕТ', { size: 24, underline: true }));
  }

  const specialLines = (ch.special || '')
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean);
  const specialParas = specialLines.length
    ? specialLines.map((line) => P([tr(line, { size: 24 })], { align: 'both', firstLine: 567, before: 60 }))
    : [P([tr(fitUnderscores(CONTENT_W, 24, 78), { size: 24, noWrap: true })], { before: 80, keepLines: true })];

  const children = [
    ...collegeHeader(),
    P([tr('ХАРАКТЕРИСТИКА', { size: 28, bold: true })], { align: 'center', before: 260, after: 160 }),
    P([tr(student.fio?.trim() ? oneLineFio(student.fio) : '________________________________', { size: 24, noWrap: !!student.fio?.trim() })], { before: 80, keepNext: true, keepLines: true }),
    P(
      [tr(`${verb} ${kindAccusative(flow.kind)} практику в ${org.name || '________________________________'}, ${org.position || 'практикант'}`, { size: 24 })],
      { before: 100, keepNext: true },
    ),
    caption('(название Организации / подразделения, должность)'),
    P([tr(`сроки практики: ${periodDot(flow.periodFrom, flow.periodTo)}`, { size: 24 })], { before: 140 }),
    P([tr(`количество выходов на практику ${attend} дней.`, { size: 24 })], { before: 80 }),
    P([tr(`пропущено дней ${ch.missedDays},`, { size: 24 })], { before: 80 }),
    P([tr(`из них по неуважительной причине ${ch.missedDisrespect}`, { size: 24 })], { before: 80 }),
    choiceParagraph('программу практики: ', [
      { text: `${doneVerb} полностью`, selected: ch.programDone },
      { text: notDoneVerb, selected: !ch.programDone },
    ], { size: 24, before: 80 }),
    caption('(нужное подчеркнуть)'),
    P([tr(`с оценкой ${ch.grade.trim() || '________________'}`, { size: 24 })], { before: 80 }),
    choiceParagraph('замечания по трудовой дисциплине: ', [
      { text: 'ИМЕЕТ', selected: ch.disciplineRemark },
      { text: 'НЕ ИМЕЕТ', selected: !ch.disciplineRemark },
    ], { size: 24, before: 60 }),
    choiceParagraph('замечания по технике безопасности: ', [
      { text: 'ИМЕЕТ', selected: ch.safetyRemark },
      { text: 'НЕ ИМЕЕТ', selected: !ch.safetyRemark },
    ], { size: 24, before: 60 }),
    P(incentiveRuns, { before: 60 }),
    P([tr('Особые показатели и характеристики:', { size: 24 })], { before: 160, keepNext: true }),
    ...specialParas,
    P([tr(`Руководитель ${kindGenitive(flow.kind)} практики от Организации`, { size: 24 })], { before: 300, keepNext: true }),
    P(
      [
        tr(fitUnderscores(2200, 24, 16), { size: 24, noWrap: true }),
        tr(' / ', { size: 24, noWrap: true }),
        tr(org.supervisor?.trim() ? oneLineFio(org.supervisor) : '________________', { size: 24, noWrap: true }),
        tr('/', { size: 24, noWrap: true }),
      ],
      { before: 160, keepNext: true, keepLines: true },
    ),
    P([tr('М.П.', { size: 24 })], { before: 140 }),
  ];

  return newDocument([{ children }], `Характеристика — ${student.fio}`);
}
