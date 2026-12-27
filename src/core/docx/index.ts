import type { DocContext, DocKind, ProjectState } from '../types';
import { buildAssignmentDocument } from './assignment';
import { buildAttestationDocument } from './attestation';
import { buildCharacteristicDocument } from './characteristic';
import { packDocument } from './common';
import { buildDiaryDocument } from './diary';
import { buildSummaryDocument } from './summary';

export {
  setHeaderLines,
  getHeaderLines,
  resetHeaderLines,
  type HeaderLine,
} from './common';

export const DOC_KINDS: DocKind[] = ['assignment', 'diary', 'attestation', 'characteristic'];

export const DOC_EXT: Record<DocKind, string> = {
  assignment: 'docx',
  diary: 'docx',
  attestation: 'docx',
  characteristic: 'docx',
};

export const DOC_TITLES: Record<DocKind, string> = {
  assignment: 'Индивидуальное задание',
  diary: 'Дневник практики',
  attestation: 'Аттестационный лист',
  characteristic: 'Характеристика',
};

export function buildDocumentByKind(kind: DocKind, ctx: DocContext) {
  switch (kind) {
    case 'assignment':
      return buildAssignmentDocument(ctx);
    case 'diary':
      return buildDiaryDocument(ctx);
    case 'attestation':
      return buildAttestationDocument(ctx);
    case 'characteristic':
      return buildCharacteristicDocument(ctx);
    default:
      throw new Error(`Неизвестный документ: ${kind}`);
  }
}

export async function generateDocx(kind: DocKind, ctx: DocContext): Promise<Uint8Array> {
  const doc = buildDocumentByKind(kind, ctx);
  return packDocument(doc);
}

/** Сводка по потоку (студент × документ × готовность × оценки) в DOCX. */
export async function generateSummaryDocx(file: ProjectState): Promise<Uint8Array> {
  return packDocument(buildSummaryDocument(file));
}

export { buildSummaryDocument };
