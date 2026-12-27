import { compareIso, parseIso, todayIso } from './dates';
import { fioFileStem } from './fio';
import { attendanceInfo } from './xlsx/tabyel';
import type { Flow, StudentRecord } from './types';

export interface Issue {
  level: 'error' | 'warn';
  field: string;
  message: string;
}

export function validateFlow(flow: Flow): Issue[] {
  const out: Issue[] = [];
  const from = parseIso(flow.periodFrom);
  const to = parseIso(flow.periodTo);
  if (!from) out.push({ level: 'error', field: 'periodFrom', message: 'Укажите дату начала практики' });
  if (!to) out.push({ level: 'error', field: 'periodTo', message: 'Укажите дату окончания практики' });
  if (from && to && compareIso(flow.periodFrom, flow.periodTo) > 0) {
    out.push({ level: 'error', field: 'periodTo', message: 'Дата окончания раньше даты начала' });
  }
  if (!flow.group.trim()) out.push({ level: 'error', field: 'group', message: 'Укажите группу' });
  if (!flow.specialtyCode.trim() || !flow.specialtyName.trim()) {
    out.push({ level: 'error', field: 'specialty', message: 'Укажите специальность' });
  }
  if (!flow.pmCode.trim() || !flow.pmName.trim()) {
    out.push({ level: 'warn', field: 'pm', message: 'Не указан профессиональный модуль' });
  }
  if (!Number.isFinite(flow.hours) || flow.hours <= 0) {
    out.push({ level: 'warn', field: 'hours', message: 'Укажите объём часов практики' });
  }
  if (!flow.course.trim()) out.push({ level: 'warn', field: 'course', message: 'Укажите курс' });
  if (!flow.collegeSupervisor.trim()) {
    out.push({ level: 'warn', field: 'collegeSupervisor', message: 'Не указан руководитель от колледжа' });
  }
  return out;
}

function outsidePeriod(iso: string, from: string, to: string): boolean {
  return compareIso(iso, from) < 0 || compareIso(iso, to) > 0;
}

export function validateStudent(flow: Flow, st: StudentRecord): Issue[] {
  const out: Issue[] = [];
  const from = parseIso(flow.periodFrom);
  const to = parseIso(flow.periodTo);
  const periodOk = !!(from && to && compareIso(flow.periodFrom, flow.periodTo) <= 0);
  if (!st.fio.trim()) out.push({ level: 'error', field: 'fio', message: 'Укажите ФИО обучающегося' });
  if (!st.organization.name.trim()) {
    out.push({ level: 'warn', field: 'orgName', message: 'Не указана организация' });
  }
  if (!st.organization.supervisor.trim()) {
    out.push({ level: 'warn', field: 'orgSupervisor', message: 'Не указан руководитель от организации' });
  }
  if (!st.topic.trim()) out.push({ level: 'warn', field: 'topic', message: 'Не заполнена тема индивидуального задания' });
  if (!st.summary.trim()) out.push({ level: 'warn', field: 'summary', message: 'Не заполнено краткое содержание задания' });
  const plan = st.schedule.filter((s) => s.work.trim());
  if (!plan.length) out.push({ level: 'warn', field: 'schedule', message: 'Календарный план пуст' });
  else {
    if (plan.some((s) => !s.start || !s.end)) {
      out.push({ level: 'warn', field: 'schedule', message: 'В календарном плане не у всех пунктов заполнены даты' });
    }
    if (plan.some((s) => s.start && s.end && compareIso(s.start, s.end) > 0)) {
      out.push({ level: 'warn', field: 'schedule', message: 'В календарном плане есть пункты, где дата окончания раньше даты начала' });
    }
    if (periodOk && plan.some((s) => (!!s.start && outsidePeriod(s.start, flow.periodFrom, flow.periodTo)) || (!!s.end && outsidePeriod(s.end, flow.periodFrom, flow.periodTo)))) {
      out.push({ level: 'warn', field: 'schedule', message: 'В календарном плане есть даты за пределами периода практики' });
    }
  }
  const works = st.diary.filter((d) => d.work.trim());
  if (!works.length) out.push({ level: 'warn', field: 'diary', message: 'Дневник практики пуст' });
  else {
    if (works.some((d) => !d.start || !d.end)) {
      out.push({ level: 'warn', field: 'diary', message: 'В дневнике не у всех записей заполнены даты' });
    }
    if (works.some((d) => d.start && d.end && compareIso(d.start, d.end) > 0)) {
      out.push({ level: 'warn', field: 'diary', message: 'В дневнике есть записи, где дата окончания раньше даты начала' });
    }
    if (periodOk && works.some((d) => (!!d.start && outsidePeriod(d.start, flow.periodFrom, flow.periodTo)) || (!!d.end && outsidePeriod(d.end, flow.periodFrom, flow.periodTo)))) {
      out.push({ level: 'warn', field: 'diary', message: 'В дневнике есть записи за пределами периода практики' });
    }
  }
  const att = attendanceInfo(flow, st);
  if (att.mismatch) {
    out.push({
      level: 'warn',
      field: 'attendDays',
      message: `Количество выходов в характеристике (${st.characteristic.attendDays}) не совпадает с табелем (${att.tabyel})`,
    });
  }
  if (!st.characteristic.special.trim() && !st.characteristic.incentives.trim()) {
    out.push({ level: 'warn', field: 'special', message: 'Не заполнены особые показатели характеристики' });
  }
  return out;
}

/** Итоговый статус студента: done (нет ошибок и предупреждений), warn (есть предупреждения), err (есть ошибки). */
export function studentStatus(flow: Flow, st: StudentRecord): 'ok' | 'warn' | 'error' {
  const issues = [...validateFlow(flow), ...validateStudent(flow, st)];
  if (issues.some((i) => i.level === 'error')) return 'error';
  if (issues.some((i) => i.level === 'warn')) return 'warn';
  return 'ok';
}

function isoToDay(iso: string): number | null {
  const p = parseIso(iso);
  if (!p) return null;
  return Math.round(Date.UTC(p.y, p.m - 1, p.d) / 86400000);
}

export interface DeadlineInfo {
  /** Дней до конца практики (0 — сегодня, отрицательное — просрочено). null, если дата не задана. */
  daysLeft: number | null;
  /** Срок (дата окончания практики) уже прошёл. */
  overdue: boolean;
}

/** Состояние срока сдачи по дате окончания практики (periodTo). */
export function deadlineInfo(flow: Flow, today: string = todayIso()): DeadlineInfo {
  const a = isoToDay(today);
  const b = isoToDay(flow.periodTo);
  if (a == null || b == null) return { daysLeft: null, overdue: false };
  const daysLeft = b - a;
  return { daysLeft, overdue: daysLeft < 0 };
}

export function safeFolderName(s: string): string {
  return (s || '')
    .trim()
    .replace(/[\\/:*?"<>|]/g, ' ')
    .replace(/\s+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '') || 'Без_названия';
}

export { fioFileStem };
