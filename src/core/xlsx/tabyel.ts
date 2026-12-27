import { compareIso, isWorkday, isoDate, monthsBetween, monthTitle, parseIso } from '../dates';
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

function normOrg(name: string): string {
  return (name || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function groupByOrg(students: StudentRecord[]): { orgName: string; orgKey: string; supervisor: string; students: StudentRecord[] }[] {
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

function makeTabyelSheet(
  flow: Flow,
  orgName: string,
  orgSupervisor: string,
  orgStudents: StudentRecord[],
  year: number,
  month: number,
): XlsxSheet {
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

  const period = monthsBetween(flow.periodFrom, flow.periodTo);
  const singleMonth = period.length === 1;
  const sorted = [...orgStudents].sort((a, b) => a.fio.localeCompare(b.fio, 'ru'));
  let r = 10;
  sorted.forEach((st, i) => {
    const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
    const cells: XlsxRow['cells'] = {
      1: { num: i + 1, style: STYLE.day },
      2: { text: st.fio || 'Без ФИО', style: STYLE.fio },
    };
    let marks = 0;
    for (let d = 1; d <= TAYBEL_DAY_COUNT; d++) {
      const col = TAYBEL_FIRST_DAY_COL + d - 1;
      let text = '';
      if (d <= daysInMonth) {
        const iso = isoDate(year, month, d);
        const inPeriod = compareIso(iso, flow.periodFrom || '0000-01-01') >= 0 && compareIso(iso, flow.periodTo || '9999-12-31') <= 0;
        if (inPeriod && isWorkday(iso)) {
          text = 'X';
          marks++;
        }
      }
      cells[col] = { text, style: STYLE.day };
    }
    const override = st.characteristic.attendDays;
    const total = singleMonth && override != null && Number.isFinite(Number(override)) ? Number(override) : marks;
    cells[TAYBEL_TOTAL_COL] = { num: total, style: STYLE.total };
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

  const shortOrg = orgName.replace(/«|»|"/g, '').trim().slice(0, 18).trim() || 'Организация';
  const sheetName = `${shortOrg} ${monthTitle(year, month).replace(' г.', '')}`;

  return {
    name: sheetName,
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
  const months = monthsBetween(flow.periodFrom, flow.periodTo);
  const groups = groupByOrg(students);
  const sheets: XlsxSheet[] = [];
  const infos: TabyelSheetInfo[] = [];
  for (const m of months) {
    for (const g of groups) {
      const sheet = makeTabyelSheet(flow, g.orgName, g.supervisor, g.students, m.year, m.month);
      sheets.push(sheet);
      infos.push({ sheetName: sheet.name, orgName: g.orgName, year: m.year, month: m.month, studentsCount: g.students.length });
    }
  }
  return { data: buildXlsx(sheets), sheets: infos };
}
