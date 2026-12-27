import { applyTemplateToStudent, createProject, createStudent, normalizeProject } from '../core/defaults';
import { distributeSchedule, diaryFromSchedule } from '../core/plan';
import { shortFio } from '../core/fio';
import { getCompetenceSet } from '../core/competencies';
import { parseRoster } from '../core/roster';
import { uid } from '../core/types';
import type { ProjectState, Role, StudentRecord } from '../core/types';
import { validateFlow, validateStudent } from '../core/validate';

export interface RecentEntry {
  id: string;
  at: number;
}

export interface LibraryUI {
  sidebarCollapsed: boolean;
  sections: { pinned: boolean; recent: boolean; files: boolean };
  recent: RecentEntry[];
  theme: 'light' | 'dark';
}

export interface Library {
  version: 1;
  files: ProjectState[];
  lastFileId: string | null;
  ui: LibraryUI;
}

const STORAGE_KEY = 'formulyar.library.v1';

export function defaultUI(): LibraryUI {
  return {
    sidebarCollapsed: false,
    sections: { pinned: true, recent: true, files: true },
    recent: [],
    theme: 'light',
  };
}

export function emptyLibrary(): Library {
  return { version: 1, files: [], lastFileId: null, ui: defaultUI() };
}

export function loadLibrary(): Library {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyLibrary();
    const data = JSON.parse(raw);
    // старый одиночный проект
    if (data && data.flow && Array.isArray(data.students)) {
      const file = normalizeProject(data);
      return { version: 1, files: [file], lastFileId: file.flow.id, ui: defaultUI() };
    }
    if (!data || !Array.isArray(data.files)) return emptyLibrary();
    const files: ProjectState[] = [];
    for (const f of data.files) {
      try {
        files.push(normalizeProject(f));
      } catch {
        /* пропускаем битый файл */
      }
    }
    const base = defaultUI();
    const ui: LibraryUI = {
      sidebarCollapsed: !!data.ui?.sidebarCollapsed,
      sections: { ...base.sections, ...(data.ui?.sections || {}) },
      recent: Array.isArray(data.ui?.recent) ? data.ui.recent.filter((r: any) => r && typeof r.id === 'string') : [],
      theme: data.ui?.theme === 'dark' ? 'dark' : 'light',
    };
    const lastFileId = files.some((f) => f.flow.id === data.lastFileId) ? data.lastFileId : null;
    return { version: 1, files, lastFileId, ui };
  } catch {
    return emptyLibrary();
  }
}

export function persistLibrary(lib: Library): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lib));
    return true;
  } catch {
    return false;
  }
}

export function newFile(role: Role): ProjectState {
  const p = createProject(role);
  const now = Date.now();
  p.flow.title = role === 'student' ? 'Моя практика' : 'Поток группы';
  p.flow.updatedAt = now;
  p.createdAt = now;
  p.updatedAt = now;
  p.pinned = false;
  return p;
}

export function plural(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n) % 100;
  const b = a % 10;
  if (a > 10 && a < 20) return `${n} ${many}`;
  if (b > 1 && b < 5) return `${n} ${few}`;
  if (b === 1) return `${n} ${one}`;
  return `${n} ${many}`;
}

export function roleLabel(role: Role): string {
  return role === 'teacher' ? 'Преподаватель' : 'Студент';
}

export function fileKindLabel(file: ProjectState): string {
  return file.role === 'teacher' ? 'Поток' : 'Документы студента';
}

export function fileMeta(file: ProjectState): string {
  const group = file.flow.group.trim() || 'без группы';
  if (file.role === 'teacher') {
    return `${group} · ${plural(file.students.length, 'студент', 'студента', 'студентов')}`;
  }
  const st = file.students.find((s) => s.id === file.activeStudentId) || file.students[0];
  return `${group} · ${st?.fio ? shortFio(st.fio) : 'ФИО не указано'}`;
}

export function fileSearchText(file: ProjectState): string {
  const parts: string[] = [
    file.flow.title,
    file.flow.group,
    file.flow.kind,
    file.flow.pmCode,
    file.flow.pmName,
    file.flow.specialtyName,
    file.role === 'teacher' ? 'поток преподаватель' : 'студент',
  ];
  for (const s of file.students) {
    parts.push(s.fio, s.organization.name, s.organization.supervisor, s.topic);
  }
  return parts.join(' ').toLowerCase();
}

export interface FileSummary {
  errors: number;
  warns: number;
  ok: boolean;
  ready: boolean;
}

export function summarizeFile(file: ProjectState): FileSummary {
  const flowIssues = validateFlow(file.flow);
  let errors = flowIssues.filter((i) => i.level === 'error').length;
  let warns = flowIssues.filter((i) => i.level === 'warn').length;
  const students = file.role === 'student'
    ? file.students.filter((s) => s.id === file.activeStudentId).concat(file.students.filter((s) => s.id !== file.activeStudentId).slice(0, 0))
    : file.students;
  const list = students.length ? students : file.students.slice(0, 1);
  for (const st of list) {
    const issues = validateStudent(file.flow, st);
    errors += issues.filter((i) => i.level === 'error').length;
    warns += issues.filter((i) => i.level === 'warn').length;
  }
  return { errors, warns, ok: errors === 0 && warns === 0, ready: errors === 0 };
}

export function touchRecent(lib: Library, id: string): Library {
  const recent = [{ id, at: Date.now() }, ...lib.ui.recent.filter((r) => r.id !== id)].slice(0, 8);
  return { ...lib, ui: { ...lib.ui, recent } };
}

export function duplicateFile(file: ProjectState): ProjectState {
  const copy: ProjectState = JSON.parse(JSON.stringify(file));
  const now = Date.now();
  copy.flow.id = uid('flow');
  copy.flow.title = `${file.flow.title || 'Файл'} (копия)`;
  copy.flow.updatedAt = now;
  const idMap = new Map<string, string>();
  copy.students = copy.students.map((s) => {
    const nid = uid('st');
    idMap.set(s.id, nid);
    return {
      ...s,
      id: nid,
      schedule: s.schedule.map((x) => ({ ...x, id: uid('s') })),
      diary: s.diary.map((x) => ({ ...x, id: uid('d') })),
      updatedAt: now,
    };
  });
  copy.activeStudentId = idMap.get(file.activeStudentId) || copy.students[0]?.id || '';
  copy.pinned = false;
  copy.createdAt = now;
  copy.updatedAt = now;
  copy.savedAt = now;
  return copy;
}

export function mergeRoster(file: ProjectState, text: string): { file: ProjectState; added: number } {
  const rows = parseRoster(text);
  const existing = new Set(file.students.map((s) => (s.fio || '').trim().toLowerCase()));
  const added: StudentRecord[] = [];
  for (const row of rows) {
    const key = row.fio.trim().toLowerCase();
    if (!key || existing.has(key)) continue;
    existing.add(key);
    const st = createStudent(file.flow, row.fio);
    st.onReview = file.role === 'student';
    if (row.organization) {
      st.organization = { ...st.organization, ...row.organization };
    }
    added.push(st);
  }
  if (!added.length) return { file, added: 0 };
  const students = [...file.students.filter((s) => s.fio.trim() || s.topic || s.diary.length), ...added];
  return {
    file: {
      ...file,
      students,
      activeStudentId: added[0].id,
      updatedAt: Date.now(),
    },
    added: added.length,
  };
}

export function applyTemplateToAll(file: ProjectState): ProjectState {
  return {
    ...file,
    students: file.students.map((s) => applyTemplateToStudent(file.flow, s)),
    updatedAt: Date.now(),
  };
}

/** Демонстрационный поток с заполненными данными — для быстрого знакомства. */
export function demoFile(): ProjectState {
  const file = createProject('teacher');
  const now = Date.now();
  const flow = file.flow;
  flow.title = 'Демо · СА292 · ПМ.01';
  Object.assign(flow, {
    kind: 'производственная',
    group: 'СА292',
    course: '2',
    periodFrom: '2026-12-01',
    periodTo: '2026-12-28',
    hours: 144,
    collegeSupervisor: 'Ливенцев К. А.',
  });
  flow.organization = {
    name: 'АНО "Астра Академия"',
    address: 'г. Москва, Огородный проезд, дом 16/1, строение 5, помещение 203',
    supervisor: 'Ильин Д. А.',
    position: 'практикант',
  };

  const st = file.students[0];
  st.fio = 'Маркин Матвей Игоревич';
  st.organization = { ...flow.organization };
  st.topic = 'Тестирование отказоустойчивости сети (имитировать выход из строя канала связи, наблюдать поведение сети и оформить выводы).';
  st.summary = 'В отчёте рассматриваются основные принципы обеспечения отказоустойчивости компьютерных сетей, анализ поведения сети и разработка рекомендаций по повышению её надёжности.';
  st.schedule = distributeSchedule(st.schedule, flow.periodFrom, flow.periodTo);
  st.diary = diaryFromSchedule(st.schedule, st.diary);
  st.briefingDate = '2026-12-01';
  const set = getCompetenceSet(flow.specialtyCode, flow.pmCode);
  for (const p of set.pk) st.pkGrades[p.code] = 5;
  for (const o of set.ok) st.okGrades[o.code] = 4;
  st.characteristic = {
    ...st.characteristic,
    missedDays: 0,
    missedDisrespect: 0,
    programDone: true,
    grade: 'отлично',
    special: 'Выполняет задания вовремя, ответственный.',
  };
  st.onReview = false;

  const st2 = createStudent(flow, 'Ашхатоян Арина Арамовна');
  st2.organization = {
    name: 'ООО «Марло Групп»',
    address: 'г. Москва, ул. Нежинская, д. 15, к. 3',
    supervisor: 'Пашков Демьян Владимирович',
    position: 'практикант',
  };
  st2.topic = 'Разработка мобильного приложения для управления личными задачами. Разработать программу резервного копирования файлов.';
  st2.summary = 'Разработка мобильного приложения для управления личными задачами и программы резервного копирования файлов.';
  st2.schedule = distributeSchedule(st2.schedule, flow.periodFrom, flow.periodTo);
  st2.diary = diaryFromSchedule(st2.schedule, st2.diary);
  st2.briefingDate = '2026-12-01';
  st2.characteristic = {
    ...st2.characteristic,
    grade: 'отлично',
    special: 'Ответственно подходит к выполнению заданий.',
  };
  st2.onReview = false;

  file.students = [st, st2];
  file.activeStudentId = st.id;
  file.createdAt = now;
  file.updatedAt = now;
  file.pinned = true;
  file.savedAt = now;
  return file;
}

export function updateStudentIn(file: ProjectState, studentId: string, patch: Partial<StudentRecord>): ProjectState {
  return {
    ...file,
    students: file.students.map((s) => (s.id === studentId ? { ...s, ...patch, updatedAt: Date.now() } : s)),
    updatedAt: Date.now(),
  };
}
