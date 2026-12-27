import { applyTemplateToStudent, cloneOrganization, cloneSchedule, createProject, createStudent, normalizeProject } from '../core/defaults';
import { distributeSchedule, diaryFromSchedule } from '../core/plan';
import { shortFio } from '../core/fio';
import { getCompetenceSet, normalizeCompetenceSets } from '../core/competencies';
import { normalizePrograms } from '../core/programs';
import { parseRoster } from '../core/roster';
import { uid } from '../core/types';
import type { CompetenceSetDef, PracticeTemplateDef, ProjectState, Role, StudentRecord } from '../core/types';
import type { SpecialtyProgramDef } from '../core/programs';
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
  /** Библиотека шаблонов практик/заданий. */
  templates: PracticeTemplateDef[];
  /** Пользовательский справочник компетенций (JSON-наборы). */
  competenceSets: CompetenceSetDef[];
  /** Пользовательский справочник программ по годам набора (JSON). */
  programs: SpecialtyProgramDef[];
}

export const STORAGE_KEY = 'formulyar.library.v1';
const SNAP_KEY = 'formulyar.snapshots.v1';

function normTemplates(raw: unknown): PracticeTemplateDef[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((t: any) => t && typeof t === 'object' && t.id && t.name)
    .map((t: any) => ({
      id: String(t.id),
      name: String(t.name),
      createdAt: Number(t.createdAt) || Date.now(),
      kind: ['учебная', 'производственная', 'преддипломная'].includes(t.kind) ? t.kind : undefined,
      specialtyCode: String(t.specialtyCode || ''),
      specialtyName: String(t.specialtyName || ''),
      ...(Number.isInteger(Number(t.admissionYear)) && Number(t.admissionYear) >= 1990 && Number(t.admissionYear) <= 2100
        ? { admissionYear: Number(t.admissionYear) }
        : {}),
      pmCode: String(t.pmCode || ''),
      pmName: String(t.pmName || ''),
      course: String(t.course || ''),
      hours: Number.isFinite(Number(t.hours)) ? Number(t.hours) : undefined,
      organization: t.organization ? cloneOrganization(t.organization) : undefined,
      topic: String(t.topic || ''),
      summary: String(t.summary || ''),
      schedule: Array.isArray(t.schedule) ? cloneSchedule(t.schedule, false) : [],
      special: String(t.special || ''),
    }));
}

function normCompetenceSets(raw: unknown): CompetenceSetDef[] {
  return normalizeCompetenceSets(raw).map((s) => ({ specialtyCode: s.specialtyCode, pmCode: s.pmCode, title: s.title, pk: s.pk || [], ok: s.ok || [] }));
}

function normPrograms(raw: unknown): SpecialtyProgramDef[] {
  return normalizePrograms(raw);
}

export function templateFromFile(file: ProjectState, name: string): PracticeTemplateDef {
  const f = file.flow;
  const st = file.students.find((s) => s.id === file.activeStudentId) || file.students[0];
  return {
    id: `tpl-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    name: (name || '').trim() || f.title || 'Шаблон',
    createdAt: Date.now(),
    kind: f.kind,
    specialtyCode: f.specialtyCode,
    specialtyName: f.specialtyName,
    admissionYear: f.admissionYear,
    practiceName: f.practiceName,
    pmCode: f.pmCode,
    pmName: f.pmName,
    course: f.course,
    hours: f.hours,
    organization: cloneOrganization(f.organization),
    topic: f.template.topic || st?.topic || '',
    summary: f.template.summary || st?.summary || '',
    schedule: cloneSchedule(f.template.schedule.length ? f.template.schedule : st?.schedule || []),
    special: f.template.special || st?.characteristic.special || '',
  };
}

/** Применяет шаблон к файлу: поля потока, шаблон и активный студент (дневник и оценки не трогаются). */
export function applyTemplateToFile(file: ProjectState, tpl: PracticeTemplateDef): ProjectState {
  const now = Date.now();
  const flow: ProjectState['flow'] = {
    ...file.flow,
    ...(tpl.kind ? { kind: tpl.kind } : {}),
    specialtyCode: tpl.specialtyCode || file.flow.specialtyCode,
    specialtyName: tpl.specialtyName || file.flow.specialtyName,
    admissionYear: tpl.admissionYear ?? file.flow.admissionYear,
    practiceName: tpl.practiceName ?? file.flow.practiceName,
    pmCode: tpl.pmCode || file.flow.pmCode,
    pmName: tpl.pmName || file.flow.pmName,
    course: tpl.course || file.flow.course,
    hours: tpl.hours ?? file.flow.hours,
    organization: tpl.organization ? cloneOrganization(tpl.organization) : file.flow.organization,
    template: {
      topic: tpl.topic,
      summary: tpl.summary,
      schedule: cloneSchedule(tpl.schedule),
      diary: file.flow.template.diary,
      special: tpl.special,
    },
    updatedAt: now,
  };
  const students = file.students.map((s) =>
    s.id === file.activeStudentId
      ? {
          ...s,
          topic: tpl.topic,
          summary: tpl.summary,
          schedule: cloneSchedule(tpl.schedule),
          ...(tpl.organization ? { organization: cloneOrganization(tpl.organization) } : {}),
          characteristic: { ...s.characteristic, special: tpl.special || s.characteristic.special },
          updatedAt: now,
        }
      : s,
  );
  return { ...file, flow, students, updatedAt: now };
}

export interface FileSnapshot {
  at: number;
  data: ProjectState;
}

export function loadSnapshots(fileId: string | null): FileSnapshot[] {
  if (!fileId) return [];
  try {
    const all = JSON.parse(localStorage.getItem(SNAP_KEY) || '{}');
    return Array.isArray(all[fileId]) ? all[fileId] : [];
  } catch {
    return [];
  }
}

export function saveSnapshot(fileId: string, file: ProjectState, max = 8): FileSnapshot[] {
  try {
    const all = JSON.parse(localStorage.getItem(SNAP_KEY) || '{}');
    const arr: FileSnapshot[] = Array.isArray(all[fileId]) ? all[fileId] : [];
    const json = JSON.stringify(file);
    const last = arr[arr.length - 1];
    if (!last || JSON.stringify(last.data) !== json) {
      arr.push({ at: Date.now(), data: JSON.parse(json) });
      while (arr.length > max) arr.shift();
      all[fileId] = arr;
      localStorage.setItem(SNAP_KEY, JSON.stringify(all));
    }
    return arr;
  } catch {
    return [];
  }
}

export function defaultUI(): LibraryUI {
  return {
    sidebarCollapsed: false,
    sections: { pinned: true, recent: true, files: true },
    recent: [],
    theme: 'light',
  };
}

export function emptyLibrary(): Library {
  return { version: 1, files: [], lastFileId: null, ui: defaultUI(), templates: [], competenceSets: [], programs: [] };
}

export function loadLibrary(): Library {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyLibrary();
    const data = JSON.parse(raw);
    // старый одиночный проект
    if (data && data.flow && Array.isArray(data.students)) {
      const file = normalizeProject(data);
      return { version: 1, files: [file], lastFileId: file.flow.id, ui: defaultUI(), templates: normTemplates(data.templates), competenceSets: normCompetenceSets(data.competenceSets), programs: normPrograms(data.programs) };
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
    return { version: 1, files, lastFileId, ui, templates: normTemplates(data.templates), competenceSets: normCompetenceSets(data.competenceSets), programs: normPrograms(data.programs) };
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

function studentContentParts(s: ProjectState['students'][number]): { label: string; text: string }[] {
  const out: { label: string; text: string }[] = [];
  const push = (label: string, text: string) => {
    const v = (text || '').replace(/\s+/g, ' ').trim();
    if (v) out.push({ label, text: v });
  };
  push('ФИО', s.fio);
  push('Организация', s.organization.name);
  push('Адрес организации', s.organization.address);
  push('Руководитель от организации', s.organization.supervisor);
  push('Должность', s.organization.position);
  push('Тема задания', s.topic);
  push('Краткое содержание', s.summary);
  for (const item of s.schedule) push('Календарный план', item.work);
  for (const item of s.diary) push('Дневник', item.work);
  push('Характеристика', s.characteristic.special);
  push('Поощрения', s.characteristic.incentives);
  push('Оценка в характеристике', s.characteristic.grade);
  return out;
}

export function fileSearchText(file: ProjectState): string {
  const parts: string[] = [
    file.flow.title,
    file.flow.group,
    file.flow.kind,
    file.flow.specialtyCode,
    file.flow.specialtyName,
    file.flow.admissionYear ? `год набора ${file.flow.admissionYear}` : '',
    file.flow.pmCode,
    file.flow.pmName,
    file.flow.collegeSupervisor,
    file.flow.template?.topic || '',
    file.flow.template?.summary || '',
    file.flow.template?.special || '',
    file.role === 'teacher' ? 'поток преподаватель' : 'студент',
  ];
  for (const s of file.students) {
    for (const part of studentContentParts(s)) parts.push(part.text);
  }
  return parts.join(' ').toLowerCase();
}

export interface SearchHit {
  who: string;
  label: string;
  snippet: string;
}

/** Фрагменты содержимого файла (задание, дневник, план, характеристика), где встречается запрос. */
export function fileSearchHits(file: ProjectState, query: string, limit = 3): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const out: SearchHit[] = [];
  const scan = (who: string, parts: { label: string; text: string }[]) => {
    for (const part of parts) {
      const idx = part.text.toLowerCase().indexOf(q);
      if (idx < 0) continue;
      const start = Math.max(0, idx - 30);
      const end = Math.min(part.text.length, idx + q.length + 44);
      const snippet = `${start > 0 ? '…' : ''}${part.text.slice(start, end)}${end < part.text.length ? '…' : ''}`;
      out.push({ who, label: part.label, snippet });
      if (out.length >= limit) return;
    }
  };
  scan(
    'Поток',
    [
      file.flow.template?.topic ? { label: 'Тема задания', text: file.flow.template.topic } : null,
      file.flow.template?.summary ? { label: 'Краткое содержание', text: file.flow.template.summary } : null,
      file.flow.template?.special ? { label: 'Характеристика', text: file.flow.template.special } : null,
    ].filter(Boolean) as { label: string; text: string }[],
  );
  for (const s of file.students) {
    if (out.length >= limit) break;
    scan(s.fio.trim() || 'Без ФИО', studentContentParts(s));
  }
  return out.slice(0, limit);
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
  const set = getCompetenceSet(flow.specialtyCode, flow.pmCode, flow.admissionYear, flow.practiceName, flow.kind);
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
