import { getCompetenceSet } from '../competencies';
import { fmtRange, periodDot } from '../dates';
import { studentAverage } from '../grades';
import type { ProjectState } from '../types';
import { deadlineInfo, studentStatus } from '../validate';
import {
  collegeHeader,
  newDocument,
  P,
  row,
  table,
  tc,
  tr,
} from './common';

function fmtAvg(avg: number | null): string {
  if (avg == null) return '—';
  return (Math.round(avg * 100) / 100).toFixed(2).replace('.', ',').replace(/,00$/, '');
}

function statusLabel(s: 'ok' | 'warn' | 'error'): string {
  return s === 'ok' ? 'готово' : s === 'warn' ? 'заметки' : 'ошибки';
}

const HEAD = ['№', 'ФИО', 'Готовность', 'Задание', 'Дневник', 'Аттестация', 'Характеристика', 'Средний балл', 'Оценка'];
const COLS = [420, 2920, 1120, 760, 760, 900, 1000, 900, 980]; // сумма 9760

/** Сводка по потоку — таблица «студент × документ × готовность × оценки» в DOCX. */
export function buildSummaryDocument(file: ProjectState) {
  const { flow } = file;
  const set = getCompetenceSet(flow.specialtyCode, flow.pmCode, flow.admissionYear, flow.practiceName, flow.kind);
  const allItems = [...set.pk, ...set.ok];

  const rows = file.students.map((st, i) => {
    const status = studentStatus(flow, st);
    const hasAssignment = !!(st.topic.trim() && st.summary.trim() && st.schedule.some((x) => x.work.trim() && x.start && x.end));
    const hasDiary = st.diary.some((d) => d.work.trim());
    const gradedCount = [...set.pk, ...set.ok].filter((c) => {
      const map = set.pk.some((p) => p.code === c.code) ? st.pkGrades : st.okGrades;
      const v = map?.[c.code];
      return typeof v === 'number' && Number.isFinite(v);
    }).length;
    const hasAtt = gradedCount > 0;
    const hasChar = !!(st.characteristic.special.trim() || st.characteristic.grade.trim());
    const avg = studentAverage(flow, st);
    return { st, status, hasAssignment, hasDiary, hasAtt, hasChar, avg, grade: st.characteristic.grade || '—', i };
  });

  const counts = { ok: 0, warn: 0, err: 0 };
  for (const r of rows) {
    if (r.status === 'ok') counts.ok++;
    else if (r.status === 'warn') counts.warn++;
    else counts.err++;
  }

  const cell = (width: number, text: string, o: { bold?: boolean; align?: 'left' | 'center' } = {}) =>
    tc(width, [P([tr(text, { size: 20, bold: o.bold })], { align: o.align || 'center' })], { valign: 'center' });

  const tableRows = [
    row(COLS.map((w, idx) => cell(w, HEAD[idx], { bold: true })), { header: true, height: 420 }),
  ];
  if (rows.length === 0) {
    tableRows.push(row([cell(9760, 'В потоке пока нет обучающихся', { align: 'left' })], { height: 360 }));
  }
  for (const r of rows) {
    tableRows.push(
      row(
        [
          cell(COLS[0], String(r.i + 1)),
          tc(COLS[1], [P([tr(r.st.fio || 'Без ФИО', { size: 20 })])], { valign: 'center' }),
          cell(COLS[2], statusLabel(r.status)),
          cell(COLS[3], r.hasAssignment ? 'да' : '—'),
          cell(COLS[4], r.hasDiary ? 'да' : '—'),
          cell(COLS[5], r.hasAtt ? `да (${allItems.length ? `${graded(r.st, set)} из ${allItems.length}` : 'оценки'})` : '—'),
          cell(COLS[6], r.hasChar ? 'да' : '—'),
          cell(COLS[7], fmtAvg(r.avg)),
          cell(COLS[8], r.grade),
        ],
        { height: 340 },
      ),
    );
  }

  function graded(st: ProjectState['students'][number], comp: typeof set): number {
    let n = 0;
    for (const c of comp.pk) if (typeof st.pkGrades?.[c.code] === 'number' && Number.isFinite(st.pkGrades[c.code] as number)) n++;
    for (const c of comp.ok) if (typeof st.okGrades?.[c.code] === 'number' && Number.isFinite(st.okGrades[c.code] as number)) n++;
    return n;
  }

  const children = [
    ...collegeHeader(),
    P([tr(`СВОДКА ПО ПОТОКУ — ${flow.title || 'без названия'}`, { size: 26, bold: true })], { align: 'center', before: 160, after: 60 }),
    P(
      [
        tr(
          `Группа ${flow.group || '—'} · ${flow.specialtyCode || '—'} ${flow.specialtyName || ''} · ${flow.pmCode || '—'} ${flow.pmName || ''}`.trim(),
          { size: 22 },
        ),
      ],
      { align: 'center', after: 40 },
    ),
    P(
      [
        tr(
          [periodDot(flow.periodFrom, flow.periodTo), fmtRange(flow.periodFrom, flow.periodTo) && ` (${fmtRange(flow.periodFrom, flow.periodTo)})`, ` · руководитель от колледжа: ${flow.collegeSupervisor || '—'}`]
            .filter(Boolean)
            .join('')
            .trim(),
          { size: 22 },
        ),
      ],
      { align: 'center', after: 100 },
    ),
    P(
      [
        tr(
          `Студентов: ${rows.length} · готово: ${counts.ok} · с заметками: ${counts.warn} · с ошибками: ${counts.err}`,
          { size: 22 },
        ),
      ],
      { before: 60, after: 80 },
    ),
    ...(deadlineInfo(flow).overdue
      ? [
          P(
            [
              tr(
                `Срок практики истёк ${Math.abs(deadlineInfo(flow).daysLeft ?? 0)} дн. назад. Не готовы: ${rows.filter((r) => r.status !== 'ok').length} из ${rows.length}.`,
                { size: 22, bold: true },
              ),
            ],
            { align: 'center', after: 80 },
          ),
        ]
      : []),
    table(COLS, tableRows),
    P([tr(`Сформировано: ${new Date().toLocaleDateString('ru-RU')}`, { size: 20 })], { align: 'right', before: 120 }),
  ];

  return newDocument([{ children }], `Сводка по потоку — ${flow.title || ''}`);
}
