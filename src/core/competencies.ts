import type { CompetenceDef } from './types';

const PK_PM01: CompetenceDef[] = [
  { code: 'ПК 1.1', label: 'ПК 1.1.', text: 'Документировать состояния инфокоммуникационных систем и их составляющих в процессе наладки и эксплуатации' },
  { code: 'ПК 1.2', label: 'ПК 1.2.', text: 'Поддерживать работоспособность аппаратно-программных средств устройств инфокоммуникационных систем' },
  { code: 'ПК 1.3', label: 'ПК 1.3.', text: 'Устранять неисправности в работе инфокоммуникационных систем' },
  { code: 'ПК 1.4', label: 'ПК 1.4.', text: 'Проводить приемо-сдаточные испытания компьютерных сетей и сетевого оборудования различного уровня и оценку качества сетевой топологии в рамках своей ответственности' },
  { code: 'ПК 1.5', label: 'ПК 1.5.', text: 'Осуществлять резервное копирование и восстановление конфигурации сетевого оборудования информационно-коммуникационных систем' },
  { code: 'ПК 1.6', label: 'ПК 1.6.', text: 'Осуществлять инвентаризацию технических средств сетевой инфраструктуры, контроль оборудования после проведенного ремонта' },
  { code: 'ПК 1.7', label: 'ПК 1.7.', text: 'Осуществлять регламентное обслуживание и замену расходных материалов периферийного, сетевого и серверного оборудования инфокоммуникационных систем' },
];

const OK_ALL: CompetenceDef[] = [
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

export interface CompetenceSet {
  pk: CompetenceDef[];
  ok: CompetenceDef[];
  /** Ключ набора: специальность + профессиональный модуль. */
  key: string;
}

export interface CompetenceSetInput {
  specialtyCode: string;
  pmCode: string;
  title?: string;
  pk?: CompetenceDef[];
  ok?: CompetenceDef[];
}

const SETS: Record<string, { pk: CompetenceDef[]; ok: CompetenceDef[] }> = {
  '09.02.06|ПМ.01': { pk: PK_PM01, ok: OK_ALL },
};

let CUSTOM_SETS: Record<string, { pk: CompetenceDef[]; ok: CompetenceDef[] }> = {};

/** Единый ключ набора: «специальность|ПМ.NN». */
export function competenceKey(specialtyCode: string, pmCode: string): string {
  const spec = String(specialtyCode || '').trim();
  let pm = String(pmCode || '').trim().toUpperCase().replace(/\s+/g, ' ').replace(/^ПМ\.?/, 'ПМ.');
  pm = pm.replace(/^ПМ\.(\d)$/, 'ПМ.0$1');
  return `${spec}|${pm}`;
}

function cleanDefs(list: unknown): CompetenceDef[] {
  if (!Array.isArray(list)) return [];
  return list
    .map((x: any) => ({
      code: String(x?.code || '').trim(),
      label: String(x?.label || x?.code || '').trim(),
      text: String(x?.text || '').trim(),
    }))
    .filter((x) => x.code && x.text);
}

/** Загружает пользовательские наборы ПК/ОК (из библиотеки или JSON). */
export function setCustomCompetenceSets(sets: unknown): void {
  const next: Record<string, { pk: CompetenceDef[]; ok: CompetenceDef[] }> = {};
  if (Array.isArray(sets)) {
    for (const s of sets as CompetenceSetInput[]) {
      const spec = String(s?.specialtyCode || '').trim();
      const pm = String(s?.pmCode || '').trim();
      if (!spec && !pm) continue;
      const pk = cleanDefs(s?.pk);
      const ok = cleanDefs(s?.ok);
      if (!pk.length && !ok.length) continue;
      next[competenceKey(spec, pm)] = { pk, ok };
    }
  }
  CUSTOM_SETS = next;
}

export function normalizeCompetenceSets(sets: unknown): CompetenceSetInput[] {
  const out: CompetenceSetInput[] = [];
  if (!Array.isArray(sets)) return out;
  for (const s of sets as CompetenceSetInput[]) {
    const specialtyCode = String(s?.specialtyCode || '').trim();
    const pmCode = String(s?.pmCode || '').trim();
    const pk = cleanDefs(s?.pk);
    const ok = cleanDefs(s?.ok);
    if ((!specialtyCode && !pmCode) || (!pk.length && !ok.length)) continue;
    out.push({ specialtyCode, pmCode, title: s?.title ? String(s.title) : undefined, pk, ok });
  }
  return out;
}

/** Встроенные наборы (для экспорта/редактирования). */
export function builtinCompetenceSets(): CompetenceSetInput[] {
  return [{ specialtyCode: '09.02.06', pmCode: 'ПМ.01', title: 'Сетевое и системное администрирование', pk: PK_PM01, ok: OK_ALL }];
}

/** Все наборы: пользовательские перекрывают встроенные с тем же ключом. */
export function allCompetenceSets(): CompetenceSetInput[] {
  const map = new Map<string, CompetenceSetInput>();
  for (const s of builtinCompetenceSets()) map.set(competenceKey(s.specialtyCode, s.pmCode), s);
  for (const [k, v] of Object.entries(CUSTOM_SETS)) {
    const [spec, pm] = k.split('|');
    map.set(k, { specialtyCode: spec, pmCode: pm, pk: v.pk, ok: v.ok });
  }
  return [...map.values()];
}

/**
 * Набор ПК/ОК для специальности и модуля: сначала пользовательские наборы,
 * затем встроенные; для остальных пар — общие ОК 01–09 и пустой список ПК.
 */
export function getCompetenceSet(specialtyCode: string, pmCode: string): CompetenceSet {
  const key = competenceKey(specialtyCode, pmCode);
  const exact = CUSTOM_SETS[key] || SETS[key];
  if (exact) return { pk: exact.pk, ok: exact.ok, key };
  return { pk: [], ok: OK_ALL, key };
}

export const COMPETENCE_INDEX: CompetenceDef[] = [...PK_PM01, ...OK_ALL];
