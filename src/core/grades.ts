import { getCompetenceSet } from './competencies';
import type { Flow, StudentRecord } from './types';

export interface GradeHint {
  avg: number;
  avgText: string;
  word: string;
  short: string;
}

/** Средний балл по оценкам ПК и ОК (только выставленные). */
export function studentAverage(flow: Flow, st: StudentRecord): number | null {
  const set = getCompetenceSet(flow.specialtyCode, flow.pmCode, flow.admissionYear, flow.practiceName, flow.kind);
  const nums: number[] = [];
  for (const c of set.pk) {
    const v = st.pkGrades?.[c.code];
    if (typeof v === 'number' && Number.isFinite(v)) nums.push(v);
  }
  for (const c of set.ok) {
    const v = st.okGrades?.[c.code];
    if (typeof v === 'number' && Number.isFinite(v)) nums.push(v);
  }
  return nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : null;
}

/** Оценка словами и сокращением по среднему баллу. */
export function gradeFromAverage(avg: number): { word: string; short: string } {
  if (avg >= 4.5) return { word: 'отлично', short: '5 (отл.)' };
  if (avg >= 3.5) return { word: 'хорошо', short: '4 (хор.)' };
  if (avg >= 2.5) return { word: 'удовлетворительно', short: '3 (удовл.)' };
  return { word: 'неудовлетворительно', short: '2 (неуд.)' };
}

export function gradeHint(flow: Flow, st: StudentRecord): GradeHint | null {
  const avg = studentAverage(flow, st);
  if (avg == null) return null;
  const g = gradeFromAverage(avg);
  return { avg, avgText: (Math.round(avg * 100) / 100).toFixed(2).replace('.', ',').replace(/,00$/, ''), ...g };
}
