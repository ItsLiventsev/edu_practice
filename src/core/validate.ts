import { compareIso, parseIso } from './dates';
import { getCompetenceSet } from './competencies';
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

export function validateStudent(flow: Flow, st: StudentRecord): Issue[] {
  const out: Issue[] = [];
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
  else if (plan.some((s) => !s.start || !s.end)) {
    out.push({ level: 'warn', field: 'schedule', message: 'В календарном плане не у всех пунктов заполнены даты' });
  }
  const works = st.diary.filter((d) => d.work.trim());
  if (!works.length) out.push({ level: 'warn', field: 'diary', message: 'Дневник практики пуст' });
  const set = getCompetenceSet(flow.specialtyCode, flow.pmCode);
  const gradeCount = [...set.pk, ...set.ok].filter((c) => {
    const map = set.pk.some((p) => p.code === c.code) ? st.pkGrades : st.okGrades;
    const v = map?.[c.code];
    return typeof v === 'number' && Number.isFinite(v);
  }).length;
  if (!gradeCount) out.push({ level: 'warn', field: 'grades', message: 'Оценки ПК/ОК не выставлены' });
  const att = attendanceInfo(flow, st);
  if (att.mismatch) {
    out.push({ level: 'warn', field: 'attendDays', message: `Количество выходов в характеристике () не совпадает с табелем ()` });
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

export function safeFolderName(s: string): string {
  return (s || '')
    .trim()
    .replace(/[\\/:*?"<>|]/g, ' ')
    .replace(/\s+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '') || 'Без_названия';
}

export { fioFileStem };
