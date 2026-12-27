import { OK_ALL, PK_PM01, findPracticeForModule, findProgramModule, findProgramModuleAnyYear } from './programs';
import type { CompetenceDef } from './types';

export interface CompetenceSet {
  pk: CompetenceDef[];
  ok: CompetenceDef[];
  dpk: CompetenceDef[];
  /** Ключ набора: специальность + профессиональный модуль (+ год и практика). */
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
 * Набор ОК/ПК/ДПК для специальности, модуля, года поступления и практики.
 * У каждой практики внутри ПМ может быть собственный набор компетенций.
 * Приоритет: справочник программ по году → пользовательский набор по паре → встроенный.
 * Если год указан, а модуль или практика не найдены, возвращаем пустой набор,
 * чтобы не подставлять компетенции другого года/практики.
 */
function withDpk(practice: { pk: CompetenceDef[]; ok: CompetenceDef[]; dpk: CompetenceDef[] }): { pk: CompetenceDef[]; ok: CompetenceDef[]; dpk: CompetenceDef[] } {
  const seen = new Set<string>();
  const pk: CompetenceDef[] = [];
  for (const c of [...(practice.pk || []), ...(practice.dpk || [])]) {
    const code = String(c.code || '').trim().toLowerCase();
    if (!code || seen.has(code)) continue;
    seen.add(code);
    pk.push(c);
  }
  return { pk, ok: practice.ok || [], dpk: practice.dpk || [] };
}

export function getCompetenceSet(
  specialtyCode: string,
  pmCode: string,
  admissionYear?: number | null,
  practiceName?: string,
  practiceKind?: string,
): CompetenceSet {
  const key = competenceKey(specialtyCode, pmCode);
  const year = admissionYear == null ? null : Number(admissionYear);
  if (year != null && Number.isFinite(year)) {
    const mod = findProgramModule(specialtyCode, year, pmCode);
    if (mod) {
      let practice = findPracticeForModule(mod, practiceName, practiceKind);
      if (!practice && !practiceName && !practiceKind) practice = mod.practices[0] || null;
      if (practice) {
        const set = withDpk(practice);
        return { ...set, key: `${key}|${year}|${practice.name}` };
      }
    }
    const exact = CUSTOM_SETS[key];
    if (exact) return { pk: exact.pk, ok: exact.ok, dpk: [], key };
    return { pk: [], ok: [], dpk: [], key: `${key}|${year}` };
  }
  const anyProgram = findProgramModuleAnyYear(specialtyCode, pmCode);
  if (anyProgram) {
    let practice = findPracticeForModule(anyProgram, practiceName, practiceKind);
    if (!practice && !practiceName && !practiceKind) practice = anyProgram.practices[0] || null;
    if (practice) {
      const set = withDpk(practice);
      return { ...set, key: `${key}|${practice.name}` };
    }
  }
  const exact = CUSTOM_SETS[key] || SETS[key];
  if (exact) return { pk: exact.pk, ok: exact.ok, dpk: [], key };
  return { pk: [], ok: OK_ALL, dpk: [], key };
}

export const COMPETENCE_INDEX: CompetenceDef[] = [...PK_PM01, ...OK_ALL];
