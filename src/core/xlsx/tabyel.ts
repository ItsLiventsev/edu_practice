import { compareIso, countWorkdays, isWorkday, isoDate, monthsBetween, monthTitle, parseIso } from '../dates';
import type { Flow, StudentRecord } from '../types';
import { buildXlsx, colName, STYLE, type XlsxRow, type XlsxSheet } from './writer';

export const TAYBEL_DAY_COUNT = 31;
export const TAYBEL_FIRST_DAY_COL = 3; // C
export const TAYBEL_TOTAL_COL = TAYBEL_FIRST_DAY_COL + TAYBEL_DAY_COUNT; // 34 = AH
const LAST_COL = colName(TAYBEL_TOTAL_COL); // AH

export interface TabyelSheetInfo {
  sheetName: string;
  orgName: string;
  year: number;
  month: number;
  studentsCount: number;
}

export interface TabyelResult {
  data: Uint8Array;
  sheets: TabyelSheetInfo[];
}

export interface TabyelCellInfo {
  iso: string;
  /** Отметка: «X», «V», «+», «-», «Н», «БЛ», «Э» или пусто. */
  mark: string;
  /** Отметка выставлена вручную. */
  manual: boolean;
  /** День входит в период практики. */
  inPeriod: boolean;
  /** Рабочий день по календарю. */
  workday: boolean;
}

export interface TabyelStudentRow {
  studentId: string;
  fio: string;
  marks: TabyelCellInfo[];
  /** Отработано дней (отметки X, V, +). */
  worked: number;
  /** Итог для колонки «Итого дней». */
  total: number;
}

export interface TabyelSheetModel {
  sheetName: string;
  orgName: string;
  orgSupervisor: string;
  year: number;
  month: number;
  daysInMonth: number;
  students: TabyelStudentRow[];
  /** Какие ручные отметки есть в листе (для легенды/подсказки). */
  manualMarks: string[];
}

export interface TabyelModel {
  flow: Flow;
  sheets: TabyelSheetModel[];
}

/** Отметки табеля и их расшифровка (как в примечании к бланку). */
export const TABYEL_MARK_LABELS: { mark: string; label: string }[] = [
  { mark: 'X', label: 'Отработано — X' },
  { mark: 'V', label: 'Отработано — V' },
  { mark: '+', label: 'Отработано — +' },
  { mark: '-', label: 'Не отработано без уважительной причины — -' },
  { mark: 'Н', label: 'Не отработано без уважительной причины — Н' },
  { mark: 'БЛ', label: 'Больничный лист — БЛ' },
  { mark: 'Э', label: 'Электронное обучение — Э' },
];

const WORKED_MARKS = new Set(['X', 'V', '+']);

export function isWorkedMark(mark: string): boolean {
  return WORKED_MARKS.has(String(mark || '').trim().toUpperCase());
}

function normOrg(name: string): string {
  return (name || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

export function groupByOrg(students: StudentRecord[]): { orgName: string; orgKey: string; supervisor: string; students: StudentRecord[] }[] {
  const map = new Map<string, { orgName: string; orgKey: string; supervisor: string; students: StudentRecord[] }>();
  for (const st of students) {
    const name = (st.organization.name || '').trim();
    const key = normOrg(name) || '__empty__';
    if (!map.has(key)) {
      map.set(key, {
        orgName: name || 'Организация не указана',
        orgKey: key,
        supervisor: (st.organization.supervisor || '').trim(),
        students: [],
      });
    }
    const g = map.get(key)!;
    if (!g.supervisor && st.organization.supervisor) g.supervisor = st.organization.supervisor.trim();
    g.students.push(st);
  }
  return [...map.values()].sort((a, b) => a.orgName.localeCompare(b.orgName, 'ru'));
}

/** Отметка студента на дату: ручная, иначе «X» для рабочего дня в периоде. */
export function tabyelMarkFor(st: StudentRecord, flow: Flow, iso: string): { mark: string; manual: boolean } {
  const marks = st.tabyelMarks || {};
  if (Object.prototype.hasOwnProperty.call(marks, iso)) return { mark: marks[iso] || '', manual: true };
  const inPeriod = compareIso(iso, flow.periodFrom || '0000-01-01') >= 0 && compareIso(iso, flow.periodTo || '9999-12-31') <= 0;
  return { mark: inPeriod && isWorkday(iso) ? 'X' : '', manual: false };
}

/** Все дни месяца с отметками одного студента (для редактора и табеля). */
export function tabyelStudentRow(st: StudentRecord, flow: Flow, year: number, month: number): TabyelStudentRow {
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const marks: TabyelCellInfo[] = [];
  let worked = 0;
  for (let d = 1; d <= TAYBEL_DAY_COUNT; d++) {
    const iso = isoDate(year, month, d);
    const inMonth = d <= daysInMonth;
    const inPeriod =
      inMonth &&
      compareIso(iso, flow.periodFrom || '0000-01-01') >= 0 &&
      compareIso(iso, flow.periodTo || '9999-12-31') <= 0;
    const workday = inMonth && isWorkday(iso);
    const m = inMonth ? tabyelMarkFor(st, flow, iso) : { mark: '', manual: false };
    if (isWorkedMark(m.mark)) worked++;
    marks.push({ iso, mark: m.mark, manual: m.manual, inPeriod, workday });
  }
  return { studentId: st.id, fio: st.fio, marks, worked, total: worked };
}

/** Итог по строке: при ручных отметках — по ним, иначе можно опереться на «Выходов на практику». */
export function tabyelRowTotal(row: TabyelStudentRow, singleMonth: boolean, attendDays: number | null | undefined): number {
  const hasManual = row.marks.some((m) => m.manual);
  const n = attendDays == null ? null : Number(attendDays);
  if (!hasManual && singleMonth && n != null && Number.isFinite(n)) return n;
  return row.worked;
}

/** Модель табеля: те же листы и отметки, что попадут в XLSX. */
export function buildTabyelModel(flow: Flow, students: StudentRecord[]): TabyelModel {
  const months = monthsBetween(flow.periodFrom, flow.periodTo);
  const singleMonth = months.length === 1;
  const groups = groupByOrg(students);
  const sheets: TabyelSheetModel[] = [];
  for (const m of months) {
    for (const g of groups) {
      const sorted = [...g.students].sort((a, b) => a.fio.localeCompare(b.fio, 'ru'));
      const rows = sorted.map((st) => {
        const row = tabyelStudentRow(st, flow, m.year, m.month);
        row.total = tabyelRowTotal(row, singleMonth, st.characteristic.attendDays);
        return row;
      });
      const manual = new Set<string>();
      for (const r of rows) for (const c of r.marks) if (c.manual && c.mark) manual.add(c.mark);
      const shortOrg = g.orgName.replace(/«|»|"/g, '').trim().slice(0, 18).trim() || 'Организация';
      sheets.push({
        sheetName: `${shortOrg} ${monthTitle(m.year, m.month).replace(' г.', '')}`,
        orgName: g.orgName,
        orgSupervisor: g.supervisor,
        year: m.year,
        month: m.month,
        daysInMonth: new Date(Date.UTC(m.year, m.month, 0)).getUTCDate(),
        students: rows,
        manualMarks: [...manual],
      });
    }
  }
  return { flow, sheets };
}

function makeTabyelSheet(flow: Flow, s: TabyelSheetModel): XlsxSheet {
  const { orgName, orgSupervisor, year, month } = s;
  const rows: XlsxRow[] = [];
  const push = (r: number, ht: number | undefined, cells: XlsxRow['cells']) => {
    rows[r - 1] = { ht, cells };
  };
  const merged = (text: string, style: number, r: number, ht?: number) =>
    push(r, ht, { 1: { text, style } });

  merged(`Табель прохождения производственной практики обучающимися`.replace('производственной', flow.kind === 'учебная' ? 'учебной' : 'производственной'), STYLE.title, 1, 30);
  merged(orgName, STYLE.org, 2, 24);
  merged('(Наименование предприятия/организации)', STYLE.caption, 3);
  merged(`№ группы ${flow.group || '__________'}`, STYLE.meta, 4);
  merged(`Шифр и наименование специальности/профессии ${flow.specialtyCode} ${flow.specialtyName}`, STYLE.meta, 5);
  merged(monthTitle(year, month), STYLE.center, 6);
  merged('(месяц)', STYLE.caption, 7);

  // строка 8 — маленький отступ
  push(8, 6, {});

  const headerCells: XlsxRow['cells'] = {
    1: { text: '№ п/п', style: STYLE.header },
    2: { text: 'Фамилия Имя Отчество', style: STYLE.header },
  };
  for (let d = 1; d <= TAYBEL_DAY_COUNT; d++) {
    headerCells[TAYBEL_FIRST_DAY_COL + d - 1] = { text: String(d), style: STYLE.header };
  }
  headerCells[TAYBEL_TOTAL_COL] = { text: 'Итого дней', style: STYLE.header };
  push(9, 34, headerCells);

  let r = 10;
  s.students.forEach((row, i) => {
    const cells: XlsxRow['cells'] = {
      1: { num: i + 1, style: STYLE.day },
      2: { text: row.fio || 'Без ФИО', style: STYLE.fio },
    };
    for (let d = 1; d <= TAYBEL_DAY_COUNT; d++) {
      const col = TAYBEL_FIRST_DAY_COL + d - 1;
      cells[col] = { text: row.marks[d - 1]?.mark || '', style: STYLE.day };
    }
    cells[TAYBEL_TOTAL_COL] = { num: row.total, style: STYLE.total };
    push(r, 22, cells);
    r++;
  });

  // пустая строка
  r += 1;
  merged('', STYLE.default, r, 6);
  r++;

  merged(
    'Отработанные дни практической подготовки отмечаются символом (X, V, + и пр.), неотработанные дни без уважительной причины — символом (-, Н), больничный лист — (БЛ), дни с применением электронного обучения (Э).',
    STYLE.note,
    r,
    34,
  );
  r += 2;
  merged(`Руководитель практики от ГБПОУ КАИТ № 20 ______________/ ${flow.collegeSupervisor || '________________'}/`, STYLE.sign, r, 20);
  r++;
  merged(`Руководитель практики от Организации ______________/ ${orgSupervisor || '________________'}/`, STYLE.sign, r, 20);
  r++;
  merged('М.П.', STYLE.sign, r, 18);
  const lastRow = r;

  const merges: string[] = [];
  for (let i = 1; i <= 7; i++) merges.push(`A${i}:${LAST_COL}${i}`);
  merges.push(`A${r - 4}:${LAST_COL}${r - 4}`); // примечание
  merges.push(`A${r - 2}:${LAST_COL}${r - 2}`); // подпись КАИТ
  merges.push(`A${r - 1}:${LAST_COL}${r - 1}`); // подпись организации

  const cols: XlsxSheet['cols'] = [
    { min: 1, max: 1, width: 4.5 },
    { min: 2, max: 2, width: 30 },
    { min: 3, max: TAYBEL_TOTAL_COL - 1, width: 2.9 },
    { min: TAYBEL_TOTAL_COL, max: TAYBEL_TOTAL_COL, width: 9 },
  ];

  return {
    name: s.sheetName,
    landscape: true,
    cols,
    rows,
    merges,
    printArea: `A1:${LAST_COL}${lastRow}`,
  };
}

/**
 * Собирает книгу «Табель прохождения практики»: по листу на каждую организацию
 * и каждый месяц периода практики. Студенты одного листа — все из переданного списка.
 */
export function buildTabyelWorkbook(flow: Flow, students: StudentRecord[]): TabyelResult {
  const from = parseIso(flow.periodFrom);
  const to = parseIso(flow.periodTo);
  if (!from || !to || compareIso(flow.periodFrom, flow.periodTo) > 0) {
    throw new Error('Для табеля укажите период практики: дату начала и дату окончания');
  }
  if (!students.length) throw new Error('В пакете нет студентов для табеля');
  const model = buildTabyelModel(flow, students);
  const sheets = model.sheets.map((s) => makeTabyelSheet(flow, s));
  const infos: TabyelSheetInfo[] = model.sheets.map((s) => ({
    sheetName: s.sheetName,
    orgName: s.orgName,
    year: s.year,
    month: s.month,
    studentsCount: s.students.length,
  }));
  return { data: buildXlsx(sheets), sheets: infos };
}

export interface AttendanceInfo {
  calendar: number;
  tabyel: number;
  hasManual: boolean;
  value: number;
  source: 'tabyel' | 'manual' | 'calendar';
  mismatch: boolean;
}

/** «Выходов на практику»: при ручных отметках табеля берётся итог табеля, иначе — ручное значение или календарь. */
export function attendanceInfo(flow: Flow, st: StudentRecord): AttendanceInfo {
  const months = monthsBetween(flow.periodFrom, flow.periodTo);
  let worked = 0;
  for (const m of months) worked += tabyelStudentRow(st, flow, m.year, m.month).worked;
  const calendar = countWorkdays(flow.periodFrom, flow.periodTo);
  const hasManual = Object.keys(st.tabyelMarks || {}).length > 0;
  const raw = st.characteristic?.attendDays;
  const manualNum = raw == null || !Number.isFinite(Number(raw)) ? null : Number(raw);
  if (hasManual) return { calendar, tabyel: worked, hasManual, value: worked, source: 'tabyel', mismatch: manualNum != null && manualNum !== worked };
  if (manualNum != null) return { calendar, tabyel: worked, hasManual, value: manualNum, source: 'manual', mismatch: false };
  return { calendar, tabyel: worked, hasManual, value: calendar, source: 'calendar', mismatch: false };
}