import { kindGenitive } from './dates';
import {
  emptyCharacteristic,
  emptyOrganization,
  uid,
} from './types';
import { TAYBEL_MARKS } from './types';
import type {
  DiaryItem,
  Flow,
  FlowTemplate,
  Organization,
  PracticeKind,
  ProjectState,
  ScheduleItem,
  StudentRecord,
} from './types';

export function cloneSchedule(items: ScheduleItem[], freshIds = true): ScheduleItem[] {
  return (items || []).map((s) => ({
    id: freshIds ? uid('s') : s.id || uid('s'),
    work: s.work || '',
    start: s.start || '',
    end: s.end || '',
    days: Number.isFinite(Number(s.days)) && Number(s.days) > 0 ? Number(s.days) : 1,
  }));
}

/** Старые сокращения оценок без точки → с точкой («5 (отл)» → «5 (отл.)»). */
export function normalizeGradeLabel(value: string): string {
  return String(value ?? '')
    .replace(/\(отл\)/g, '(отл.)')
    .replace(/\(хор\)/g, '(хор.)')
    .replace(/\(удовл\)/g, '(удовл.)')
    .replace(/\(неуд\)/g, '(неуд.)');
}

export function cloneDiary(items: DiaryItem[], freshIds = true): DiaryItem[] {
  return (items || []).map((d) => ({
    id: freshIds ? uid('d') : d.id || uid('d'),
    work: d.work || '',
    start: d.start || '',
    end: d.end || '',
    grade: normalizeGradeLabel(d.grade || ''),
  }));
}

/** Допустимые отметки в табеле и приведение к каноническому виду. */
export function normalizeTabyelMarks(raw: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [iso, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) continue;
    let s = String(val ?? '').trim().toUpperCase();
    // Пустая строка — осознанно снятая отметка (например, выходной в рабочий день).
    if (!s) { out[iso] = ''; continue; }
    if (s === 'Х') s = 'X';
    if (s === 'H') s = 'Н';
    if (s === 'BL') s = 'БЛ';
    if ((TAYBEL_MARKS as readonly string[]).includes(s)) out[iso] = s;
  }
  return out;
}

export function cloneOrganization(org?: Partial<Organization>): Organization {
  return {
    name: org?.name || '',
    address: org?.address || '',
    supervisor: org?.supervisor || '',
    position: org?.position ?? 'практикант',
  };
}

export function defaultSchedule(kind: PracticeKind = 'производственная'): ScheduleItem[] {
  const ending = `по итогам ${kindGenitive(kind)} практики.`;
  return [
    { id: uid('s'), work: 'Пройти инструктаж по охране труда и технике безопасности. Ознакомиться с техническим заданием.', start: '', end: '', days: 1 },
    { id: uid('s'), work: 'Выполнить задания и изучить материалы модулей 1–2.', start: '', end: '', days: 3 },
    { id: uid('s'), work: 'Выполнить задания и изучить материалы модулей 2–3.', start: '', end: '', days: 5 },
    { id: uid('s'), work: 'Выполнить задания и изучить материалы модулей 3–4.', start: '', end: '', days: 5 },
    { id: uid('s'), work: 'Выполнить задания модуля 5, выполнить итоговое тестирование.', start: '', end: '', days: 5 },
    { id: uid('s'), work: `Подготовить и сдать пакет документов ${ending}`, start: '', end: '', days: 1 },
  ];
}

export function defaultTemplate(kind: PracticeKind = 'производственная'): FlowTemplate {
  return {
    topic: '',
    summary: '',
    schedule: defaultSchedule(kind),
    diary: [],
    special: '',
  };
}

export function createFlow(role: 'student' | 'teacher' = 'student'): Flow {
  return {
    id: uid('flow'),
    title: 'Практика',
    kind: 'производственная',
    specialtyCode: '09.02.06',
    specialtyName: 'Сетевое и системное администрирование',
    admissionYear: 2025,
    pmCode: 'ПМ.01',
    pmName: 'Настройка сетевой инфраструктуры',
    group: '',
    course: '2',
    periodFrom: '',
    periodTo: '',
    hours: 144,
    collegeSupervisor: '',
    organization: cloneOrganization(),
    template: defaultTemplate('производственная'),
    updatedAt: Date.now(),
  };
}

export function createStudent(flow: Flow, fio = ''): StudentRecord {
  return {
    id: uid('st'),
    fio,
    organization: cloneOrganization(flow.organization),
    topic: flow.template.topic || '',
    summary: flow.template.summary || '',
    schedule: cloneSchedule(flow.template.schedule),
    diary: cloneDiary(flow.template.diary),
    briefingDate: flow.periodFrom || '',
    pkGrades: {},
    okGrades: {},
    characteristic: emptyCharacteristic(),
    updatedAt: Date.now(),
  };
}

export function createProject(role: 'student' | 'teacher' = 'student'): ProjectState {
  const flow = createFlow(role);
  const student = createStudent(flow);
  const now = Date.now();
  return {
    version: 1,
    app: 'formulyar',
    role,
    flow,
    students: [student],
    activeStudentId: student.id,
    savedAt: now,
    pinned: false,
    createdAt: now,
    updatedAt: now,
  };
}

export function applyTemplateToStudent(flow: Flow, student: StudentRecord): StudentRecord {
  return {
    ...student,
    topic: flow.template.topic,
    summary: flow.template.summary,
    schedule: cloneSchedule(flow.template.schedule),
    diary: flow.template.diary.length ? cloneDiary(flow.template.diary) : student.diary,
    characteristic: { ...student.characteristic, special: flow.template.special },
    updatedAt: Date.now(),
  };
}

function str(v: unknown, fallback = ''): string {
  return typeof v === 'string' ? v : v == null ? fallback : String(v);
}

function num(v: unknown, fallback: number): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function normalizeStudent(raw: any, flow: Flow): StudentRecord {
  const base = createStudent(flow);
  const s: StudentRecord = {
    id: str(raw?.id) || base.id,
    fio: str(raw?.fio),
    organization: cloneOrganization(raw?.organization || flow.organization),
    topic: str(raw?.topic),
    summary: str(raw?.summary),
    schedule: Array.isArray(raw?.schedule) ? cloneSchedule(raw.schedule, false) : base.schedule,
    diary: Array.isArray(raw?.diary) ? cloneDiary(raw.diary, false) : base.diary,
    briefingDate: str(raw?.briefingDate),
    pkGrades: raw?.pkGrades && typeof raw.pkGrades === 'object' ? { ...raw.pkGrades } : {},
    okGrades: raw?.okGrades && typeof raw.okGrades === 'object' ? { ...raw.okGrades } : {},
    characteristic: { ...emptyCharacteristic(), ...(raw?.characteristic || {}) },
    tabyelMarks: normalizeTabyelMarks(raw?.tabyelMarks),
    updatedAt: num(raw?.updatedAt, Date.now()),
  };
  s.characteristic.grade = normalizeGradeLabel(s.characteristic.grade);
  if (s.characteristic.attendDays != null) {
    const n = Number(s.characteristic.attendDays);
    s.characteristic.attendDays = Number.isFinite(n) ? n : null;
  }
  if (s.schedule.length === 0) s.schedule = base.schedule;
  return s;
}

/** Приводит загруженный проект к актуальной схеме; бросает ошибку, если это не проект formulyar. */
export function normalizeProject(raw: any): ProjectState {
  if (!raw || typeof raw !== 'object' || !raw.flow || !Array.isArray(raw.students)) {
    throw new Error('Это не файл проекта formulyar');
  }
  const baseFlow = createFlow('student');
  const f = raw.flow || {};
  const kind = (['учебная', 'производственная', 'преддипломная'].includes(f.kind) ? f.kind : 'производственная') as PracticeKind;
  const flow: Flow = {
    ...baseFlow,
    id: str(f.id) || baseFlow.id,
    title: str(f.title, 'Практика'),
    kind,
    specialtyCode: str(f.specialtyCode, baseFlow.specialtyCode),
    specialtyName: str(f.specialtyName, baseFlow.specialtyName),
    admissionYear: (() => {
      const y = Number(f.admissionYear);
      return Number.isInteger(y) && y >= 1990 && y <= 2100 ? y : baseFlow.admissionYear;
    })(),
    practiceName: str(f.practiceName),
    pmCode: str(f.pmCode, baseFlow.pmCode),
    pmName: str(f.pmName, baseFlow.pmName),
    group: str(f.group),
    course: str(f.course, '2'),
    periodFrom: str(f.periodFrom),
    periodTo: str(f.periodTo),
    hours: num(f.hours, 144),
    collegeSupervisor: str(f.collegeSupervisor),
    organization: cloneOrganization(f.organization),
    template: {
      topic: str(f.template?.topic),
      summary: str(f.template?.summary),
      schedule: Array.isArray(f.template?.schedule) ? cloneSchedule(f.template.schedule, false) : defaultSchedule(kind),
      diary: Array.isArray(f.template?.diary) ? cloneDiary(f.template.diary, false) : [],
      special: str(f.template?.special),
    },
    updatedAt: num(f.updatedAt, Date.now()),
  };
  let students = raw.students.map((s: any) => normalizeStudent(s, flow));
  if (!students.length) students = [createStudent(flow)];
  const activeStudentId = students.some((s: StudentRecord) => s.id === raw.activeStudentId) ? raw.activeStudentId : students[0].id;
  return {
    version: 1,
    app: 'formulyar',
    role: raw.role === 'teacher' ? 'teacher' : 'student',
    flow,
    students,
    activeStudentId,
    savedAt: num(raw.savedAt, Date.now()),
    pinned: !!raw.pinned,
    createdAt: num(raw.createdAt, num(raw.savedAt, Date.now())),
    updatedAt: num(raw.updatedAt, num(raw.savedAt, Date.now())),
  };
}
