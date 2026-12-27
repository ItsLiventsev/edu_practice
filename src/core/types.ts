export type Role = 'student' | 'teacher';
export type PracticeKind = 'учебная' | 'производственная' | 'преддипломная';

export interface Organization {
  name: string;
  address: string;
  supervisor: string;
  position: string;
}

export interface ScheduleItem {
  id: string;
  work: string;
  start: string; // YYYY-MM-DD
  end: string;   // YYYY-MM-DD
  days: number;  // сколько рабочих дней занимает пункт при автораспределении
}

export interface DiaryItem {
  id: string;
  work: string;
  start: string;
  end: string;
  grade: string;
}

export interface CompetenceDef {
  code: string;
  label: string;
  text: string;
}

export interface Characteristic {
  attendDays: number | null;
  missedDays: number;
  missedDisrespect: number;
  programDone: boolean;
  grade: string;
  disciplineRemark: boolean;
  safetyRemark: boolean;
  incentives: string;
  special: string;
}

/** Отметки в табеле прохождения практики (как в примечании к бланку). */
export const TAYBEL_MARKS = ['X', 'V', '+', '-', 'Н', 'БЛ', 'Э'] as const;
export type TabyelMark = (typeof TAYBEL_MARKS)[number];

export interface StudentRecord {
  id: string;
  fio: string;
  organization: Organization;
  topic: string;
  summary: string;
  schedule: ScheduleItem[];
  diary: DiaryItem[];
  briefingDate: string;
  pkGrades: Record<string, number | null>;
  okGrades: Record<string, number | null>;
  characteristic: Characteristic;
  /** Ручные отметки табеля: ISO-дата → символ (X, Н, БЛ, Э …). */
  tabyelMarks?: Record<string, string>;
  updatedAt: number;
}

export interface FlowTemplate {
  topic: string;
  summary: string;
  schedule: ScheduleItem[];
  diary: DiaryItem[];
  special: string;
}

export interface Flow {
  id: string;
  title: string;
  kind: PracticeKind;
  specialtyCode: string;
  specialtyName: string;
  /** Год поступления для справочника программ специальности (например, 2024, 2025). */
  admissionYear?: number;
  /** Выбранная практика внутри профессионального модуля (у каждой свой набор ОК/ПК/ДПК). */
  practiceName?: string;
  pmCode: string;
  pmName: string;
  group: string;
  course: string;
  periodFrom: string;
  periodTo: string;
  hours: number;
  collegeSupervisor: string;
  organization: Organization;
  template: FlowTemplate;
  updatedAt: number;
}

export interface ProjectState {
  version: 1;
  app: 'formulyar';
  role: Role;
  flow: Flow;
  students: StudentRecord[];
  activeStudentId: string;
  savedAt: number;
  /** Закреплён ли файл в боковом меню. */
  pinned?: boolean;
  createdAt?: number;
  updatedAt?: number;
}

export type DocKind = 'assignment' | 'diary' | 'attestation' | 'characteristic';

export interface DocContext {
  flow: Flow;
  student: StudentRecord;
  /** Роль, под которой собирается документ. */
  role: Role;
}

export const PRACTICE_KINDS: PracticeKind[] = ['учебная', 'производственная', 'преддипломная'];

export const KIND_LABEL: Record<PracticeKind, string> = {
  'учебная': 'учебная',
  'производственная': 'производственная',
  'преддипломная': 'производственная (преддипломная)',
};

export function uid(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function emptyOrganization(): Organization {
  return { name: '', address: '', supervisor: '', position: 'практикант' };
}

export function emptyCharacteristic(): Characteristic {
  return {
    attendDays: null,
    missedDays: 0,
    missedDisrespect: 0,
    programDone: true,
    grade: '',
    disciplineRemark: false,
    safetyRemark: false,
    incentives: '',
    special: '',
  };
}

/** Набор компетенций для специальности и профмодуля (редактируемый справочник). */
export interface CompetenceSetDef {
  specialtyCode: string;
  pmCode: string;
  title?: string;
  pk: CompetenceDef[];
  ok: CompetenceDef[];
}

/** Шаблон практики/задания для библиотеки шаблонов. */
export interface PracticeTemplateDef {
  id: string;
  name: string;
  createdAt: number;
  kind?: PracticeKind;
  specialtyCode?: string;
  specialtyName?: string;
  admissionYear?: number;
  practiceName?: string;
  pmCode?: string;
  pmName?: string;
  course?: string;
  hours?: number;
  organization?: Organization;
  topic: string;
  summary: string;
  schedule: ScheduleItem[];
  special: string;
}
