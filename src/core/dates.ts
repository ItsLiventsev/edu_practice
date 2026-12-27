import type { PracticeKind } from './types';

export const MONTHS_GEN = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

export const MONTHS_NOM = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

const pad2 = (n: number) => String(n).padStart(2, '0');

export interface Ymd {
  y: number;
  m: number; // 1..12
  d: number;
}

export function parseIso(iso: string): Ymd | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((iso || '').trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  return { y, m: mo, d };
}

export function toIso(dt: Date): string {
  return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
}

export function isoFromYmd({ y, m, d }: Ymd): string {
  return `${y}-${pad2(m)}-${pad2(d)}`;
}

export function isoDate(y: number, m: number, d: number): string {
  return `${y}-${pad2(m)}-${pad2(d)}`;
}

export function addDays(iso: string, days: number): string {
  const p = parseIso(iso);
  if (!p) return '';
  const dt = new Date(Date.UTC(p.y, p.m - 1, p.d + days));
  return toIso(dt);
}

export function compareIso(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function fmtDot(iso: string): string {
  const p = parseIso(iso);
  return p ? `${pad2(p.d)}.${pad2(p.m)}.${p.y}` : '';
}

/** «01.12.2026» или «01.12.2026 – 04.12.2026». */
export function fmtRange(from: string, to: string): string {
  const a = fmtDot(from);
  const b = fmtDot(to);
  if (a && b && a !== b) return `${a} – ${b}`;
  return a || b || '';
}

/** ««01» декабря 2026 г.» */
export function fmtLong(iso: string): string {
  const p = parseIso(iso);
  if (!p) return '';
  return `«${pad2(p.d)}» ${MONTHS_GEN[p.m - 1]} ${p.y} г.`;
}

/** «с 01.12.2026 г. по 28.12.2026 г.» */
export function periodDot(from: string, to: string): string {
  if (!fmtDot(from) && !fmtDot(to)) return '';
  return `с ${fmtDot(from) || '—'} г. по ${fmtDot(to) || '—'} г.`;
}

/** «с «01» декабря 2026 г. по «28» декабря 2026 г.» */
export function periodLong(from: string, to: string): string {
  if (!fmtLong(from) && !fmtLong(to)) return '';
  return `с ${fmtLong(from) || '—'} по ${fmtLong(to) || '—'}`;
}

/** «декабрь 2026 г.» */
export function monthLabel(year: number, month: number): string {
  return `${MONTHS_GEN[month - 1]} ${year} г.`;
}

/** «Декабрь 2026 г.» */
export function monthTitle(year: number, month: number): string {
  return `${MONTHS_NOM[month - 1]} ${year} г.`;
}

export function yearOf(iso: string): string {
  const p = parseIso(iso);
  return p ? String(p.y) : '';
}

// ── рабочие дни ─────────────────────────────────────────────────────────────

// Фиксированные нерабочие праздничные дни РФ (без переносов, которые
// устанавливаются постановлением Правительства на конкретный год).
const HOLIDAYS_MM_DD = new Set([
  '01-01', '01-02', '01-03', '01-04', '01-05', '01-06', '01-07', '01-08',
  '02-23', '03-08', '05-01', '05-09', '06-12', '11-04',
]);

export function isWorkday(iso: string): boolean {
  const p = parseIso(iso);
  if (!p) return false;
  const dt = new Date(Date.UTC(p.y, p.m - 1, p.d));
  const dow = dt.getUTCDay();
  if (dow === 0 || dow === 6) return false;
  return !HOLIDAYS_MM_DD.has(`${pad2(p.m)}-${pad2(p.d)}`);
}

/** Все рабочие дни (пн–пт, кроме фиксированных праздников) в отрезке включительно. */
export function listWorkdays(from: string, to: string): string[] {
  const a = parseIso(from);
  const b = parseIso(to);
  if (!a || !b) return [];
  let cur = Date.UTC(a.y, a.m - 1, a.d);
  const end = Date.UTC(b.y, b.m - 1, b.d);
  if (cur > end) return [];
  const out: string[] = [];
  let guard = 0;
  while (cur <= end && guard < 5000) {
    const iso = toIso(new Date(cur));
    if (isWorkday(iso)) out.push(iso);
    cur += 86400000;
    guard++;
  }
  return out;
}

export function countWorkdays(from: string, to: string): number {
  return listWorkdays(from, to).length;
}

/** Рабочие дни конкретного месяца, попадающие в отрезок практики. */
export function workdaysInMonth(from: string, to: string, year: number, month: number): string[] {
  const first = isoDate(year, month, 1);
  const lastDate = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const last = isoDate(year, month, lastDate);
  const a = compareIso(from, first) > 0 ? from : first;
  const b = compareIso(to, last) < 0 ? to : last;
  return listWorkdays(a, b);
}

/** Месяцы (год, месяц), которые покрывает отрезок практики. */
export function monthsBetween(from: string, to: string): { year: number; month: number }[] {
  const a = parseIso(from);
  const b = parseIso(to);
  if (!a || !b || compareIso(from, to) > 0) return [];
  const out: { year: number; month: number }[] = [];
  let y = a.y;
  let m = a.m;
  let guard = 0;
  while ((y < b.y || (y === b.y && m <= b.m)) && guard < 48) {
    out.push({ year: y, month: m });
    m++;
    if (m > 12) { m = 1; y++; }
    guard++;
  }
  return out;
}

// ── фразы о виде практики ───────────────────────────────────────────────────

export interface WordChoice {
  text: string;
  selected: boolean;
}

/** Строка подзаголовка задания: какие слова подчеркнуть для выбранного вида. */
export function assignmentKindPhrase(kind: PracticeKind): { before: string; options: WordChoice[]; after: string } {
  const options: WordChoice[] = [
    { text: 'учебную', selected: kind === 'учебная' },
    { text: 'производственную', selected: kind === 'производственная' },
    { text: 'производственную практику (преддипломную)', selected: kind === 'преддипломная' },
  ];
  return { before: 'На ', options, after: '' };
}

/** Строка «Вид практики: …» для дневника. */
export function diaryKindPhrase(kind: PracticeKind): { before: string; options: WordChoice[]; after: string } {
  const options: WordChoice[] = [
    { text: 'учебная', selected: kind === 'учебная' },
    { text: 'производственная практика', selected: kind === 'производственная' },
    { text: 'производственная практика (преддипломная)', selected: kind === 'преддипломная' },
  ];
  return { before: 'Вид практики: ', options, after: '' };
}

export function kindAccusative(kind: PracticeKind): string {
  if (kind === 'учебная') return 'учебную';
  if (kind === 'преддипломная') return 'производственную';
  return 'производственную';
}

export function kindGenitive(kind: PracticeKind): string {
  if (kind === 'учебная') return 'учебной';
  return 'производственной';
}

export function kindForTitle(kind: PracticeKind): string {
  if (kind === 'учебная') return 'УЧЕБНОЙ ПРАКТИКЕ';
  if (kind === 'преддипломная') return 'ПРЕДДИПЛОМНОЙ ПРАКТИКЕ';
  return 'ПРОИЗВОДСТВЕННОЙ ПРАКТИКЕ';
}

export function tabyelKind(kind: PracticeKind): string {
  return kind === 'учебная' ? 'учебной практики' : 'производственной практики';
}

/** Сегодня в локальном времени как ISO. */
export function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

/** Выходной (сб/вс). */
export function isWeekend(iso: string): boolean {
  const p = parseIso(iso);
  if (!p) return false;
  const dow = new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay();
  return dow === 0 || dow === 6;
}

/** Праздничный день РФ (фиксированный перечень). */
export function isHoliday(iso: string): boolean {
  const p = parseIso(iso);
  return !!p && HOLIDAYS_MM_DD.has(`${pad2(p.m)}-${pad2(p.d)}`);
}

const WD_SHORT = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
const WD_LONG = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];

export function weekdayShort(iso: string): string {
  const p = parseIso(iso);
  return p ? WD_SHORT[new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay()] : '';
}

export function weekdayLong(iso: string): string {
  const p = parseIso(iso);
  return p ? WD_LONG[new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay()] : '';
}
