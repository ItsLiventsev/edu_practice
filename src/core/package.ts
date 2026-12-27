import { strToU8, zipSync } from 'fflate';
import { DOC_TITLES, generateDocx } from './docx';
import { fioFileStem } from './fio';
import type { DocContext, DocKind, Flow, ProjectState, StudentRecord } from './types';
import { safeFolderName, validateFlow, validateStudent } from './validate';
import { buildTabyelWorkbook } from './xlsx/tabyel';

export interface BundleFile {
  path: string;
  data: Uint8Array;
}

export const STUDENT_DOC_FILES: { kind: DocKind; file: string; title: string }[] = [
  { kind: 'assignment', file: '01_Индивидуальное_задание.docx', title: DOC_TITLES.assignment },
  { kind: 'diary', file: '02_Дневник_практики.docx', title: DOC_TITLES.diary },
  { kind: 'attestation', file: '03_Аттестационный_лист.docx', title: DOC_TITLES.attestation },
  { kind: 'characteristic', file: '04_Характеристика.docx', title: DOC_TITLES.characteristic },
];

export const TAYBEL_FILE = '05_Табель_практики.xlsx';

/** Четыре документа студента (без табеля) как плоский список файлов. */
export async function generateStudentDocs(
  flow: Flow,
  student: StudentRecord,
  role: ProjectState['role'],
): Promise<BundleFile[]> {
  const ctx: DocContext = { flow, student, role };
  const out: BundleFile[] = [];
  for (const def of STUDENT_DOC_FILES) {
    const data = await generateDocx(def.kind, ctx);
    out.push({ path: def.file, data });
  }
  return out;
}

export function zipFiles(files: BundleFile[]): Uint8Array {
  const tree: Record<string, Uint8Array> = {};
  for (const f of files) tree[f.path] = f.data;
  return zipSync(tree, { level: 6 });
}

function flowErrors(flow: Flow): string[] {
  return validateFlow(flow).filter((i) => i.level === 'error').map((i) => i.message);
}

function studentErrors(flow: Flow, st: StudentRecord): string[] {
  return validateStudent(flow, st).filter((i) => i.level === 'error').map((i) => i.message);
}

export interface PackageResult {
  data: Uint8Array;
  files: BundleFile[];
  fileName: string;
}

/** Пакет одного студента: папка с четырьмя DOCX и табелем + ZIP. */
export async function buildSinglePackage(state: ProjectState, studentId?: string): Promise<PackageResult> {
  const flow = state.flow;
  const errs = flowErrors(flow);
  if (errs.length) throw new Error(errs.join('; '));
  const student = state.students.find((s) => s.id === (studentId || state.activeStudentId)) || state.students[0];
  if (!student) throw new Error('Не добавлен ни один обучающийся');
  const sErrs = studentErrors(flow, student);
  if (sErrs.length) throw new Error(sErrs.join('; '));

  const folder = fioFileStem(student.fio);
  const flat = await generateStudentDocs(flow, student, state.role);
  const files: BundleFile[] = flat.map((f) => ({ path: `${folder}/${f.path}`, data: f.data }));

  const tabyel = buildTabyelWorkbook(flow, [student]);
  files.push({ path: `${folder}/${TAYBEL_FILE}`, data: tabyel.data });

  const group = safeFolderName(flow.group || 'практика');
  return {
    data: zipFiles(files),
    files,
    fileName: `formulyar-${group}-${folder}.zip`,
  };
}

/** Пакет потока: папка на каждого студента + общий табель по организациям. */
export async function buildFlowPackage(state: ProjectState): Promise<PackageResult> {
  const flow = state.flow;
  const errs = flowErrors(flow);
  if (errs.length) throw new Error(errs.join('; '));
  if (!state.students.length) throw new Error('В списке нет студентов');

  const groupFolder = safeFolderName(flow.group || 'практика');
  const files: BundleFile[] = [];
  const seenFolders = new Map<string, number>();

  for (const student of state.students) {
    const sErrs = studentErrors(flow, student);
    if (sErrs.length) {
      throw new Error(`${student.fio || 'Студент без ФИО'}: ${sErrs.join('; ')}`);
    }
    const base = fioFileStem(student.fio);
    const count = (seenFolders.get(base) || 0) + 1;
    seenFolders.set(base, count);
    const folder = count > 1 ? `${base}-${count}` : base;
    const flat = await generateStudentDocs(flow, student, state.role);
    for (const f of flat) files.push({ path: `${groupFolder}/${folder}/${f.path}`, data: f.data });
  }

  const tabyel = buildTabyelWorkbook(flow, state.students);
  files.push({ path: `_Табели/Табель_практики_${groupFolder}.xlsx`, data: tabyel.data });

  return {
    data: zipFiles(files),
    files,
    fileName: `formulyar-${groupFolder}.zip`,
  };
}

/** Один документ студента для точечного скачивания. */
export async function buildSingleDocFile(
  flow: Flow,
  student: StudentRecord,
  role: ProjectState['role'],
  kind: DocKind,
): Promise<{ fileName: string; data: Uint8Array }> {
  const def = STUDENT_DOC_FILES.find((d) => d.kind === kind)!;
  const data = await generateDocx(kind, { flow, student, role });
  return { fileName: `${fioFileStem(student.fio)}_${def.file}`, data };
}

/** Табель потока отдельным файлом (XLSX). */
export function buildTabyelFile(state: ProjectState): { fileName: string; data: Uint8Array; sheets: ReturnType<typeof buildTabyelWorkbook>['sheets'] } {
  const res = buildTabyelWorkbook(state.flow, state.students);
  const group = safeFolderName(state.flow.group || 'практика');
  return { fileName: `Табель_практики_${group}.xlsx`, data: res.data, sheets: res.sheets };
}

/** JSON-файл проекта для резервной копии и переноса. */
export function projectJson(state: ProjectState): Uint8Array {
  return strToU8(JSON.stringify({ ...state, savedAt: Date.now() }, null, 2));
}
