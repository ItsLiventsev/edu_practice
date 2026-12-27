import { getCompetenceSet } from '../competencies';
import { kindForTitle, periodLong } from '../dates';
import type { DocContext } from '../types';
import {
  caption,
  collegeHeader,
  newDocument,
  oneLineFio,
  P,
  row,
  signatureLine,
  table,
  tc,
  tr,
} from './common';

function gradeValue(map: Record<string, number | null>, code: string): number | null {
  const v = map?.[code];
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}

export function averageGrade(student: DocContext['student'], ctx: DocContext): number | null {
  const set = getCompetenceSet(ctx.flow.specialtyCode, ctx.flow.pmCode, ctx.flow.admissionYear, ctx.flow.practiceName, ctx.flow.kind);
  const nums: number[] = [];
  for (const c of set.pk) {
    const v = gradeValue(student.pkGrades, c.code);
    if (v != null) nums.push(v);
  }
  for (const c of set.ok) {
    const v = gradeValue(student.okGrades, c.code);
    if (v != null) nums.push(v);
  }
  if (!nums.length) return null;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

export function formatAverage(avg: number | null): string {
  if (avg == null) return '';
  const fixed = (Math.round(avg * 100) / 100).toFixed(2);
  return fixed.replace('.', ',').replace(/,00$/, '');
}

export function buildAttestationDocument(ctx: DocContext) {
  const { flow, student } = ctx;
  const orgLine = [student.organization.name, student.organization.address].filter(Boolean).join(', ');
  const set = getCompetenceSet(flow.specialtyCode, flow.pmCode, flow.admissionYear, flow.practiceName, flow.kind);
  const cols = [7700, 2060];

  const makeTable = (
    header: string,
    items: { code: string; label: string; text: string }[],
    grades: Record<string, number | null>,
    withTotal = false,
  ) => {
    const rows = [
      row(
        [
          tc(cols[0], [P([tr(header, { size: 22, bold: true })], { align: 'center' })], { valign: 'center' }),
          tc(cols[1], [P([tr('Уровень освоения (в баллах от 2 до 5)', { size: 22, bold: true })], { align: 'center' })], { valign: 'center' }),
        ],
        { header: true, height: 520 },
      ),
    ];
    const list = items.length ? items : [{ code: '', label: '', text: '—' }];
    list.forEach((c) => {
      const g = c.code ? gradeValue(grades, c.code) : null;
      rows.push(
        row(
          [
            tc(cols[0], [P([tr(`${c.label} ${c.text}`.trim(), { size: 22 })])]),
            tc(cols[1], [P([tr(g != null ? String(g) : '', { size: 22 })], { align: 'center' })], { valign: 'center' }),
          ],
          { height: 360 },
        ),
      );
    });
    if (withTotal) {
      const avg = averageGrade(student, ctx);
      rows.push(
        row(
          [
            tc(cols[0], [P([tr('Итого средний балл:', { size: 22, bold: true })])]),
            tc(cols[1], [P([tr(formatAverage(avg), { size: 22, bold: true })], { align: 'center' })], { valign: 'center' }),
          ],
          { height: 380 },
        ),
      );
    }
    return table(cols, rows);
  };

  const children = [
    ...collegeHeader(),
    P(
      [tr(`АТТЕСТАЦИОННЫЙ ЛИСТ ПО ПРАКТИЧЕСКОЙ ПОДГОТОВКЕ В ПРОФИЛЬНОЙ ОРГАНИЗАЦИИ (${kindForTitle(flow.kind)})`, { size: 24, bold: true })],
      { align: 'center', before: 140, after: 140 },
    ),
    P([tr(student.fio?.trim() ? oneLineFio(student.fio) : '________________________________', { size: 24, noWrap: !!student.fio?.trim() })], { before: 80, keepLines: true }),
    P([tr(`обучающийся по специальности/профессии ${flow.specialtyCode} ${flow.specialtyName}`, { size: 24 })], { before: 60 }),
    P(
      [tr(`в объеме ${flow.hours} час. ${periodLong(flow.periodFrom, flow.periodTo)}`, { size: 24 })],
      { before: 60 },
    ),
    P([tr(`в организации: ${orgLine || '________________________________'}`, { size: 24 })], { before: 60, keepNext: true }),
    caption('(наименование Предприятия, юридический адрес)'),
    P([tr('')], { before: 80 }),
    makeTable('Оцениваемые профессиональные компетенции (ПК и ДПК)', set.pk, student.pkGrades),
    P([tr('')], { before: 120 }),
    makeTable('Оцениваемые общие компетенции', set.ok, student.okGrades, true),
    signatureLine('Руководитель практики от ГБПОУ КАИТ № 20', flow.collegeSupervisor, 24, 240),
    signatureLine('Руководитель практики от Организации', student.organization.supervisor),
  ];

  return newDocument([{ children }], `Аттестационный лист — ${student.fio}`);
}
