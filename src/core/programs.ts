import type { CompetenceDef, PracticeKind } from './types';

/** Общие компетенции ОК 01–09. */
export const OK_ALL: CompetenceDef[] = [
  { code: 'ОК 01', label: 'ОК 01.', text: 'Выбирать способы решения задач профессиональной деятельности применительно к различным контекстам' },
  { code: 'ОК 02', label: 'ОК 02.', text: 'Использовать современные средства поиска, анализа и интерпретации информации и информационные технологии для выполнения задач профессиональной деятельности' },
  { code: 'ОК 03', label: 'ОК 03.', text: 'Планировать и реализовывать собственное профессиональное и личностное развитие, предпринимательскую деятельность в профессиональной сфере, использовать знания по правовой и финансовой грамотности в различных жизненных ситуациях' },
  { code: 'ОК 04', label: 'ОК 04.', text: 'Эффективно взаимодействовать и работать в коллективе и команде' },
  { code: 'ОК 05', label: 'ОК 05.', text: 'Осуществлять устную и письменную коммуникацию на государственном языке Российской Федерации с учетом особенностей социального и культурного контекста' },
  { code: 'ОК 06', label: 'ОК 06.', text: 'Проявлять гражданско-патриотическую позицию, демонстрировать осознанное поведение на основе традиционных российских духовно-нравственных ценностей, в том числе с учетом гармонизации межнациональных и межрелигиозных отношений, применять стандарты антикоррупционного поведения' },
  { code: 'ОК 07', label: 'ОК 07.', text: 'Содействовать сохранению окружающей среды, ресурсосбережению, применять знания об изменении климата, принципы бережливого производства, эффективно действовать в чрезвычайных ситуациях' },
  { code: 'ОК 08', label: 'ОК 08.', text: 'Использовать средства физической культуры для сохранения и укрепления здоровья в процессе профессиональной деятельности и поддержания необходимого уровня физической подготовленности' },
  { code: 'ОК 09', label: 'ОК 09.', text: 'Пользоваться профессиональной документацией на государственном и иностранном языках' },
];

const DPK_1_8: CompetenceDef = { code: 'ДПК 1.8', label: 'ДПК 1.8.', text: 'Настройка сетевого оборудования' };

/** ПК и ДПК ПМ.01 «Настройка сетевой инфраструктуры». */
export const PK_PM01: CompetenceDef[] = [
  { code: 'ПК 1.1', label: 'ПК 1.1.', text: 'Документировать состояния инфокоммуникационных систем и их составляющих в процессе наладки и эксплуатации' },
  { code: 'ПК 1.2', label: 'ПК 1.2.', text: 'Поддерживать работоспособность аппаратно-программных средств устройств инфокоммуникационных систем' },
  { code: 'ПК 1.3', label: 'ПК 1.3.', text: 'Устранять неисправности в работе инфокоммуникационных систем' },
  { code: 'ПК 1.4', label: 'ПК 1.4.', text: 'Проводить приемо-сдаточные испытания компьютерных сетей и сетевого оборудования различного уровня и оценку качества сетевой топологии в рамках своей ответственности' },
  { code: 'ПК 1.5', label: 'ПК 1.5.', text: 'Осуществлять резервное копирование и восстановление конфигурации сетевого оборудования информационно-коммуникационных систем' },
  { code: 'ПК 1.6', label: 'ПК 1.6.', text: 'Осуществлять инвентаризацию технических средств сетевой инфраструктуры, контроль оборудования после проведенного ремонта' },
  { code: 'ПК 1.7', label: 'ПК 1.7.', text: 'Осуществлять регламентное обслуживание и замену расходных материалов периферийного, сетевого и серверного оборудования инфокоммуникационных систем' },
];
const DPK_PM01: CompetenceDef[] = [DPK_1_8];

/** ПК и ДПК ПМ.02 «Организация сетевого администрирования операционных систем». */
const PK_PM02: CompetenceDef[] = [
  { code: 'ПК 2.1', label: 'ПК 2.1.', text: 'Принимать меры по устранению сбоев в операционных системах' },
  { code: 'ПК 2.2', label: 'ПК 2.2.', text: 'Администрировать сетевые ресурсы в операционных системах' },
  { code: 'ПК 2.3', label: 'ПК 2.3.', text: 'Осуществлять сбор данных для анализа использования и функционирования программно-технических средств компьютерных сетей' },
  { code: 'ПК 2.4', label: 'ПК 2.4.', text: 'Осуществлять проведение обновления программного обеспечения операционных систем и прикладного программного обеспечения' },
  { code: 'ПК 2.5', label: 'ПК 2.5.', text: 'Осуществлять выявление и устранение инцидентов в процессе функционирования операционных систем' },
];
const DPK_PM02: CompetenceDef[] = [
  { code: 'ДПК 2.6', label: 'ДПК 2.6.', text: 'Установка и настройка операционных систем' },
  { code: 'ДПК 2.7', label: 'ДПК 2.7.', text: 'Работа с системами виртуализации' },
  { code: 'ДПК 2.8', label: 'ДПК 2.8.', text: 'Работа с системами контейнеризации и миграции' },
  { code: 'ДПК 2.9', label: 'ДПК 2.9.', text: 'Настройка коммуникационного оборудование' },
  { code: 'ДПК 2.10', label: 'ДПК 2.10.', text: 'Мониторинг производительности' },
];

/** ПК и ДПК ПМ.03 «Эксплуатация объектов сетевой инфраструктуры». */
const PK_PM03: CompetenceDef[] = [
  { code: 'ПК 3.1', label: 'ПК 3.1.', text: 'Осуществлять проектирование сетевой инфраструктуры' },
  { code: 'ПК 3.2', label: 'ПК 3.2.', text: 'Обслуживать сетевые конфигурации программно-аппаратных средств' },
  { code: 'ПК 3.3', label: 'ПК 3.3.', text: 'Осуществлять защиту информации в сети с использованием программно-аппаратных средств' },
  { code: 'ПК 3.4', label: 'ПК 3.4.', text: 'Осуществлять устранение нетипичных неисправностей в работе сетевой инфраструктуры' },
  { code: 'ПК 3.5', label: 'ПК 3.5.', text: 'Модернизировать сетевые устройства информационно-коммуникационных систем' },
];
const DPK_PM03: CompetenceDef[] = [
  { code: 'ДПК 3.6', label: 'ДПК 3.6.', text: 'Работа с системами информационной безопасности' },
  { code: 'ДПК 3.7', label: 'ДПК 3.7.', text: 'Осуществлять поиск, хранение, обработку и анализ информации из различных источников и баз данных, представлять ее в требуемом формате с использованием сетевых технологий' },
  { code: 'ДПК 3.8', label: 'ДПК 3.8.', text: 'Способы применения аппаратных ключей для защиты программных продуктов от нелегального использования и информационных процессов их применения в программном коде' },
];

/** Практика внутри профессионального модуля: собственный набор ОК, ПК и ДПК. */
export interface PracticeDef {
  code?: string;
  /** Название практики (например, «Учебная практика»). */
  name: string;
  kind?: PracticeKind;
  hours?: number;
  ok: CompetenceDef[];
  pk: CompetenceDef[];
  dpk: CompetenceDef[];
}

/** Профессиональный модуль программы конкретного года набора. */
export interface PracticeModuleDef {
  code: string;
  name: string;
  hours?: number;
  practices: PracticeDef[];
}

/** Модули одного года поступления. */
export interface ProgramYearDef {
  year: number;
  modules: PracticeModuleDef[];
}

/** Справочник специальности: годы поступления → ПМ → практики → ОК/ПК/ДПК. */
export interface SpecialtyProgramDef {
  specialtyCode: string;
  specialtyName: string;
  years: ProgramYearDef[];
}

function mod(
  code: string,
  name: string,
  hours: number,
  practices: PracticeDef[],
): PracticeModuleDef {
  return { code, name, hours, practices };
}

function practice(
  code: string,
  name: string,
  kind: PracticeKind,
  hours: number,
  pk: CompetenceDef[],
  ok: CompetenceDef[],
  dpk: CompetenceDef[],
): PracticeDef {
  return { code, name, kind, hours, pk, ok, dpk };
}

const BUILTIN_PROGRAMS: SpecialtyProgramDef[] = [
  {
    specialtyCode: '09.02.06',
    specialtyName: 'Сетевое и системное администрирование',
    years: [
      {
        year: 2025,
        modules: [
          mod('ПМ.01', 'Настройка сетевой инфраструктуры', 504, [
            practice('УП.01.01', 'Учебная практика', 'учебная', 72, PK_PM01, OK_ALL, DPK_PM01),
            practice('ПП.01.01', 'Производственная практика', 'производственная', 288, PK_PM01, OK_ALL, DPK_PM01),
          ]),
          mod('ПМ.02', 'Организация сетевого администрирования операционных систем', 952, [
            practice('УП.02.02', 'Учебная практика', 'учебная', 180, PK_PM02, OK_ALL, DPK_PM02),
            practice('ПП.02.02', 'Производственная практика', 'производственная', 504, PK_PM02, OK_ALL, DPK_PM02),
          ]),
          mod('ПМ.03', 'Эксплуатация объектов сетевой инфраструктуры', 600, [
            practice('УП.03.03', 'Учебная практика', 'учебная', 180, PK_PM03, OK_ALL, DPK_PM03),
            practice('ПП.03.03', 'Производственная практика', 'производственная', 288, PK_PM03, OK_ALL, DPK_PM03),
          ]),
        ],
      },
      {
        year: 2024,
        modules: [
          mod('ПМ.01', 'Настройка сетевой инфраструктуры', 518, [
            practice('УП.01', 'Учебная практика', 'учебная', 36, PK_PM01, OK_ALL, DPK_PM01),
            practice('ПП.01', 'Производственная практика', 'производственная', 324, PK_PM01, OK_ALL, DPK_PM01),
          ]),
          mod('ПМ.02', 'Организация сетевого администрирования операционных систем', 942, [
            practice('УП.02', 'Учебная практика', 'учебная', 144, PK_PM02, OK_ALL, DPK_PM02),
            practice('ПП.02', 'Производственная практика', 'производственная', 576, PK_PM02, OK_ALL, DPK_PM02),
          ]),
          mod('ПМ.03', 'Эксплуатация объектов сетевой инфраструктуры', 620, [
            practice('УП.03', 'Учебная практика', 'учебная', 108, PK_PM03, OK_ALL, DPK_PM03),
            practice('ПП.03', 'Производственная практика', 'производственная', 324, PK_PM03, OK_ALL, DPK_PM03),
          ]),
        ],
      },
    ],
  },
];

let CUSTOM_PROGRAMS: SpecialtyProgramDef[] = [];

function cleanText(v: unknown): string {
  return String(v ?? '').trim();
}

export function normalizePmCode(pmCode: string): string {
  let pm = cleanText(pmCode).toUpperCase().replace(/\s+/g, ' ').replace(/^ПМ\.?/, 'ПМ.');
  pm = pm.replace(/^ПМ\.(\d)$/, 'ПМ.0$1');
  return pm;
}

function cleanDefs(list: unknown): CompetenceDef[] {
  if (!Array.isArray(list)) return [];
  return list
    .map((x: any) => ({
      code: cleanText(x?.code),
      label: cleanText(x?.label || x?.code),
      text: cleanText(x?.text),
    }))
    .filter((x) => x.code && x.text);
}

function normKind(v: unknown): PracticeKind | undefined {
  return v === 'учебная' || v === 'производственная' || v === 'преддипломная' ? v : undefined;
}

function kindName(kind?: PracticeKind): string {
  if (kind === 'учебная') return 'Учебная практика';
  if (kind === 'преддипломная') return 'Преддипломная практика';
  return 'Производственная практика';
}

function normName(s: string): string {
  return cleanText(s).toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ');
}

/** Практика из JSON. Поля ЦО игнорируются и в модель не попадают. */
function normalizePractice(raw: any, fallbackKind?: PracticeKind): PracticeDef | null {
  if (!raw || typeof raw !== 'object') return null;
  const kind = normKind(raw.kind ?? raw.practiceKind ?? fallbackKind);
  const name = cleanText(raw.name ?? raw.practiceName ?? raw.title) || kindName(kind);
  const ok = cleanDefs(raw.ok ?? raw.OK ?? raw['ОК']);
  const pk = cleanDefs(raw.pk ?? raw.PK ?? raw['ПК']);
  const dpk = cleanDefs(raw.dpk ?? raw.DPK ?? raw['ДПК']);
  if (!name && !ok.length && !pk.length && !dpk.length) return null;
  const p: PracticeDef = { name, ok, pk, dpk };
  const code = cleanText(raw.code ?? raw.index ?? raw.practiceCode);
  if (code) p.code = code;
  if (kind) p.kind = kind;
  const hoursNum = Number(raw.hours);
  if (Number.isFinite(hoursNum) && hoursNum > 0) p.hours = hoursNum;
  return p;
}

function normalizeModule(raw: any): PracticeModuleDef | null {
  if (!raw || typeof raw !== 'object') return null;
  const code = normalizePmCode(cleanText(raw.code ?? raw.pmCode ?? raw.pm)) || cleanText(raw.code ?? raw.pmCode ?? raw.pm).toUpperCase();
  const name = cleanText(raw.name ?? raw.pmName ?? raw.title);
  if (!code && !name) return null;
  const practiceKind = normKind(raw.practiceKind ?? raw.kind);
  const moduleDef: PracticeModuleDef = {
    code: code || name,
    name: name || code,
    practices: [],
  };
  const hoursNum = Number(raw.hours);
  if (Number.isFinite(hoursNum) && hoursNum > 0) moduleDef.hours = hoursNum;

  const practicesRaw = Array.isArray(raw.practices)
    ? raw.practices
    : Array.isArray(raw.practice)
      ? raw.practice
      : [];
  const practices = practicesRaw
    .map((p: any) => normalizePractice(p, practiceKind))
    .filter(Boolean) as PracticeDef[];

  if (practices.length) {
    moduleDef.practices = practices;
  } else {
    // Старый/упрощённый формат: ПК/ОК/ДПК лежат прямо в модуле — делаем одну практику.
    const legacy = normalizePractice(
      {
        code: raw.practiceCode,
        name: raw.practiceName,
        kind: practiceKind || raw.kind,
        hours: raw.practiceHours,
        ok: raw.ok ?? raw.OK ?? raw['ОК'],
        pk: raw.pk ?? raw.PK ?? raw['ПК'],
        dpk: raw.dpk ?? raw.DPK ?? raw['ДПК'],
      },
      practiceKind,
    );
    if (legacy) moduleDef.practices = [legacy];
  }
  return moduleDef;
}

function normalizeYear(raw: any): ProgramYearDef | null {
  if (!raw || typeof raw !== 'object') return null;
  const year = Number(raw.year ?? raw.admissionYear ?? raw.admission_year);
  if (!Number.isInteger(year) || year < 1990 || year > 2100) return null;
  const modsRaw = Array.isArray(raw.modules)
    ? raw.modules
    : Array.isArray(raw.programs)
      ? raw.programs
      : [];
  const modules = modsRaw
    .map(normalizeModule)
    .filter(Boolean) as PracticeModuleDef[];
  return { year, modules };
}

function cloneDefs(list: CompetenceDef[]): CompetenceDef[] {
  return (list || []).map((x) => ({ code: x.code, label: x.label, text: x.text }));
}

function clonePractice(p: PracticeDef): PracticeDef {
  return {
    name: p.name,
    ...(p.code ? { code: p.code } : {}),
    ...(p.kind ? { kind: p.kind } : {}),
    ...(p.hours ? { hours: p.hours } : {}),
    ok: cloneDefs(p.ok),
    pk: cloneDefs(p.pk),
    dpk: cloneDefs(p.dpk),
  };
}

function cloneProgram(p: SpecialtyProgramDef): SpecialtyProgramDef {
  return {
    specialtyCode: p.specialtyCode,
    specialtyName: p.specialtyName,
    years: (p.years || [])
      .slice()
      .sort((a, b) => b.year - a.year)
      .map((y) => ({
        year: y.year,
        modules: (y.modules || []).map((m) => ({
          code: m.code,
          name: m.name,
          ...(m.hours ? { hours: m.hours } : {}),
          practices: (m.practices || []).map(clonePractice),
        })),
      })),
  };
}

/**
 * Принимает JSON-справочник программ (массив специальностей, объект { programs: [...] }
 * или одну специальность) и приводит к каноническому виду.
 * Поддерживаются как модули с practices[], так и старый формат с pk/ok прямо в модуле.
 */
export function normalizePrograms(raw: unknown): SpecialtyProgramDef[] {
  let arr: any[] = [];
  if (Array.isArray(raw)) arr = raw;
  else if (raw && typeof raw === 'object' && Array.isArray((raw as any).programs)) arr = (raw as any).programs;
  else if (raw && typeof raw === 'object' && ((raw as any).specialtyCode || (raw as any).years)) arr = [raw];

  const out: SpecialtyProgramDef[] = [];
  for (const item of arr) {
    if (!item || typeof item !== 'object') continue;
    const specialtyCode = cleanText(item.specialtyCode ?? item.code);
    const specialtyName = cleanText(item.specialtyName ?? item.name ?? item.title);
    if (!specialtyCode && !specialtyName) continue;

    const yearsRaw = Array.isArray(item.years)
      ? item.years
      : item.year != null
        ? [{ year: item.year, modules: item.modules || [] }]
        : [];
    const yearMap = new Map<number, ProgramYearDef>();
    for (const y of yearsRaw) {
      const norm = normalizeYear(y);
      if (!norm) continue;
      const prev = yearMap.get(norm.year);
      if (prev) prev.modules.push(...norm.modules);
      else yearMap.set(norm.year, norm);
    }
    if (!yearMap.size) continue;

    out.push({
      specialtyCode: specialtyCode || specialtyName,
      specialtyName: specialtyName || specialtyCode,
      years: [...yearMap.values()].sort((a, b) => b.year - a.year),
    });
  }
  return out;
}

/** Загружает пользовательский справочник программ (из библиотеки или JSON). */
export function setCustomPrograms(programs: unknown): void {
  CUSTOM_PROGRAMS = normalizePrograms(programs);
}

/** Объединяет два пользовательских справочника: годы одной специальности дополняют друг друга. */
export function mergeProgramCatalogs(base: unknown, incoming: unknown): SpecialtyProgramDef[] {
  const map = new Map<string, SpecialtyProgramDef>();
  for (const p of [...normalizePrograms(base), ...normalizePrograms(incoming)]) {
    const key = specKey(p.specialtyCode, p.specialtyName);
    const cur = map.get(key);
    if (!cur) {
      map.set(key, cloneProgram(p));
      continue;
    }
    const years = new Map<number, ProgramYearDef>();
    for (const y of cur.years) years.set(y.year, y);
    for (const y of p.years) years.set(y.year, y);
    map.set(key, {
      specialtyCode: cur.specialtyCode || p.specialtyCode,
      specialtyName: p.specialtyName || cur.specialtyName,
      years: [...years.values()].sort((a, b) => b.year - a.year),
    });
  }
  return [...map.values()];
}

export function builtinPrograms(): SpecialtyProgramDef[] {
  return BUILTIN_PROGRAMS.map(cloneProgram);
}

export function customPrograms(): SpecialtyProgramDef[] {
  return CUSTOM_PROGRAMS.map(cloneProgram);
}

function specKey(code: string, name = ''): string {
  const c = cleanText(code).toLowerCase().replace(/\s+/g, '');
  if (c) return `code:${c}`;
  return `name:${nameKey(name)}`;
}

function nameKey(name: string): string {
  return String(name || '')
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[^a-zа-я0-9]+/g, '');
}

/** Объединённый справочник: пользовательские данные перекрывают встроенные по году. */
export function allPrograms(): SpecialtyProgramDef[] {
  const map = new Map<string, SpecialtyProgramDef>();
  for (const p of builtinPrograms()) map.set(specKey(p.specialtyCode, p.specialtyName), p);
  for (const p of customPrograms()) {
    const key = specKey(p.specialtyCode, p.specialtyName);
    const base = map.get(key);
    if (!base) {
      map.set(key, p);
      continue;
    }
    const years = new Map<number, ProgramYearDef>();
    for (const y of base.years) years.set(y.year, y);
    for (const y of p.years) years.set(y.year, y);
    map.set(key, {
      specialtyCode: base.specialtyCode || p.specialtyCode,
      specialtyName: p.specialtyName || base.specialtyName,
      years: [...years.values()].sort((a, b) => b.year - a.year),
    });
  }
  return [...map.values()];
}

/** Находит специальность в справочнике по коду или названию. */
export function findSpecialtyProgram(specialtyCode: string, specialtyName = ''): SpecialtyProgramDef | null {
  const list = allPrograms();
  const code = cleanText(specialtyCode).toLowerCase().replace(/\s+/g, '');
  if (code) {
    const byCode = list.find((p) => cleanText(p.specialtyCode).toLowerCase().replace(/\s+/g, '') === code);
    if (byCode) return byCode;
  }
  const n = nameKey(specialtyName);
  if (n.length >= 5) {
    const byName = list.find((p) => {
      const pn = nameKey(p.specialtyName);
      if (!pn) return false;
      return pn === n || pn.includes(n) || n.includes(pn);
    });
    if (byName) return byName;
  }
  return null;
}

/** Годы поступления, доступные для специальности (по убыванию). */
export function getProgramYears(specialtyCode: string, specialtyName = ''): number[] {
  const p = findSpecialtyProgram(specialtyCode, specialtyName);
  if (!p) return [];
  return [...new Set(p.years.map((y) => y.year))].sort((a, b) => b - a);
}

/** Модули выбранного года поступления. */
export function getProgramModules(specialtyCode: string, admissionYear: number | null | undefined, specialtyName = ''): PracticeModuleDef[] {
  if (admissionYear == null || !Number.isFinite(Number(admissionYear))) return [];
  const p = findSpecialtyProgram(specialtyCode, specialtyName);
  if (!p) return [];
  const y = p.years.find((x) => x.year === Number(admissionYear));
  return y ? y.modules : [];
}

/** Модуль по коду внутри выбранного года набора. */
export function findProgramModule(
  specialtyCode: string,
  admissionYear: number | null | undefined,
  pmCode: string,
  specialtyName = '',
): PracticeModuleDef | null {
  const code = normalizePmCode(pmCode);
  if (!code) return null;
  const mods = getProgramModules(specialtyCode, admissionYear, specialtyName);
  return mods.find((m) => normalizePmCode(m.code) === code) || null;
}

/** Модуль по коду в любом году (для старых файлов без года набора). */
export function findProgramModuleAnyYear(specialtyCode: string, pmCode: string, specialtyName = ''): PracticeModuleDef | null {
  const p = findSpecialtyProgram(specialtyCode, specialtyName);
  if (!p) return null;
  const code = normalizePmCode(pmCode);
  if (!code) return null;
  for (const y of p.years) {
    const m = y.modules.find((x) => normalizePmCode(x.code) === code);
    if (m) return m;
  }
  return null;
}

/** Выбирает практику внутри модуля по названию или виду практики. */
export function findPracticeForModule(
  mod: PracticeModuleDef | null | undefined,
  practiceName = '',
  practiceKind = '',
): PracticeDef | null {
  const list = mod?.practices || [];
  if (!list.length) return null;
  const nameKeyV = normName(practiceName);
  if (nameKeyV) {
    const exact = list.find((p) => normName(p.name) === nameKeyV || normName(p.code || '') === nameKeyV || (p.kind && normName(p.kind) === nameKeyV));
    if (exact) return exact;
  }
  const kindKey = normName(practiceKind);
  if (kindKey) {
    const byKind = list.find((p) => p.kind && normName(p.kind) === kindKey);
    if (byKind) return byKind;
    const byName = list.find((p) => normName(p.name).includes(kindKey));
    if (byName) return byName;
  }
  return list.length === 1 ? list[0] : null;
}

/** JSON-справочник для редактирования: пользовательский или встроенный образец. */
export function programEditorSeed(): SpecialtyProgramDef[] {
  return CUSTOM_PROGRAMS.length ? customPrograms() : builtinPrograms();
}

/** Пример структуры для подсказки в редакторе JSON. */
export function programJsonExample(): SpecialtyProgramDef[] {
  return [
    {
      specialtyCode: '09.02.06',
      specialtyName: 'Сетевое и системное администрирование',
      years: [
        {
          year: 2025,
          modules: [
            {
              code: 'ПМ.01',
              name: 'Настройка сетевой инфраструктуры',
              hours: 504,
              practices: [
                {
                  code: 'УП.01.01',
                  name: 'Учебная практика',
                  kind: 'учебная',
                  hours: 72,
                  pk: [{ code: 'ПК 1.1', label: 'ПК 1.1.', text: 'Текст профессиональной компетенции' }],
                  ok: [{ code: 'ОК 01', label: 'ОК 01.', text: 'Текст общей компетенции' }],
                  dpk: [{ code: 'ДПК 1.8', label: 'ДПК 1.8.', text: 'Текст дополнительной профессиональной компетенции' }],
                },
                {
                  code: 'ПП.01.01',
                  name: 'Производственная практика',
                  kind: 'производственная',
                  hours: 288,
                  pk: [{ code: 'ПК 1.1', label: 'ПК 1.1.', text: 'Текст профессиональной компетенции' }],
                  ok: [{ code: 'ОК 01', label: 'ОК 01.', text: 'Текст общей компетенции' }],
                  dpk: [],
                },
              ],
            },
          ],
        },
        {
          year: 2024,
          modules: [
            {
              code: 'ПМ.01',
              name: 'Наименование модуля по программе 2024 года',
              practices: [
                {
                  code: 'УП.01',
                  name: 'Учебная практика',
                  kind: 'учебная',
                  pk: [{ code: 'ПК 1.1', label: 'ПК 1.1.', text: 'Текст профессиональной компетенции' }],
                  ok: [{ code: 'ОК 01', label: 'ОК 01.', text: 'Текст общей компетенции' }],
                  dpk: [],
                },
              ],
            },
          ],
        },
      ],
    },
  ];
}
