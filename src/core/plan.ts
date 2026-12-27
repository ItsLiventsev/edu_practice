import { listWorkdays } from './dates';
import { uid } from './types';
import type { DiaryItem, ScheduleItem } from './types';

/** Распределяет целые рабочие дни между пунктами пропорционально весам, каждому не меньше одного. */
export function allocateDays(weights: number[], totalDays: number): number[] {
  const n = weights.length;
  if (!n) return [];
  if (totalDays <= 0) return weights.map(() => 0);
  if (totalDays < n) return weights.map((_, i) => (i < totalDays ? 1 : 0));
  const clean = weights.map((w) => (Number.isFinite(w) && w > 0 ? Math.round(w) : 1));
  const sum = clean.reduce((a, b) => a + b, 0);
  // Если сумма весов совпадает с числом рабочих дней — раскладываем ровно по весам.
  if (sum === totalDays) return clean.map((w) => Math.max(1, w));
  const remaining = totalDays - n;
  const raw = clean.map((w) => (remaining * w) / sum);
  const base = raw.map((x) => Math.floor(x));
  const result = base.map((b) => b + 1);
  let left = remaining - base.reduce((a, b) => a + b, 0);
  const order = raw
    .map((x, i) => ({ i, frac: x - Math.floor(x) }))
    .sort((a, b) => b.frac - a.frac || a.i - b.i);
  let k = 0;
  while (left > 0 && order.length) {
    result[order[k % order.length].i] += 1;
    k++;
    left--;
  }
  return result;
}

/**
 * Автораспределение календарного плана по рабочим дням отрезка [from, to].
 * Даты существующих пунктов перезаписываются; пункты без текста остаются без дат.
 */
export function distributeSchedule(items: ScheduleItem[], from: string, to: string): ScheduleItem[] {
  const workdays = listWorkdays(from, to);
  if (!workdays.length) return items.map((it) => ({ ...it, start: '', end: '' }));
  const activeIdx = items.map((it, i) => (it.work.trim() ? i : -1)).filter((i) => i >= 0);
  if (!activeIdx.length) return items;
  const counts = allocateDays(activeIdx.map((i) => (items[i].days > 0 ? items[i].days : 1)), workdays.length);
  const out = items.map((it) => ({ ...it, start: '', end: '' }));
  let pos = 0;
  activeIdx.forEach((idx, k) => {
    const cnt = counts[k];
    if (cnt <= 0) {
      const last = workdays[workdays.length - 1];
      out[idx] = { ...out[idx], start: last, end: last, days: 1 };
      return;
    }
    const start = workdays[Math.min(pos, workdays.length - 1)];
    const end = workdays[Math.min(pos + cnt - 1, workdays.length - 1)];
    pos += cnt;
    out[idx] = { ...out[idx], start, end, days: cnt };
  });
  return out;
}

/** Собирает дневник из календарного плана задания (оценки сохраняются по позиции). */
export function diaryFromSchedule(schedule: ScheduleItem[], current: DiaryItem[] = []): DiaryItem[] {
  return schedule
    .filter((s) => s.work.trim() || s.start || s.end)
    .map((s, i) => ({
      id: current[i]?.id || uid('d'),
      work: s.work,
      start: s.start,
      end: s.end,
      grade: current[i]?.grade || '',
    }));
}

/** Новый пункт календарного плана. */
export function emptyScheduleItem(): ScheduleItem {
  return { id: uid('s'), work: '', start: '', end: '', days: 1 };
}

/** Новая строка дневника. */
export function emptyDiaryItem(): DiaryItem {
  return { id: uid('d'), work: '', start: '', end: '', grade: '' };
}
