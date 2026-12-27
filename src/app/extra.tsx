import { useRef, useState } from 'preact/hooks';
import type { CompetenceSetDef, PracticeTemplateDef, ProjectState } from '../core/types';
import { builtinCompetenceSets, getCompetenceSet, normalizeCompetenceSets } from '../core/competencies';
import { normalizePrograms, programEditorSeed, programJsonExample } from '../core/programs';
import type { SpecialtyProgramDef } from '../core/programs';
import { studentAverage } from '../core/grades';
import { deadlineInfo, studentStatus } from '../core/validate';
import { generateSummaryDocx } from '../core/docx';
import { Icon } from './icons';
import { Field, GRADE_OPTIONS } from './editors';

function downloadText(name: string, text: string, mime: string) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function downloadBytes(name: string, data: Uint8Array, mime: string) {
  const blob = new Blob([data as unknown as BlobPart], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function readTextFile(f: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result || ''));
    r.onerror = () => reject(r.error);
    r.readAsText(f, 'utf-8');
  });
}

const safeFileName = (s: string) => (s || 'файл').replace(/[\\/:*?"<>|]/g, ' ').trim().replace(/\s+/g, '_') || 'файл';

// ── редактор справочника компетенций ───────────────────────────────────────

export function CompetencesContent(props: {
  sets: CompetenceSetDef[];
  onSave: (sets: CompetenceSetDef[]) => void;
  onClose: () => void;
}) {
  const example = [
    {
      specialtyCode: '09.02.06',
      pmCode: 'ПМ.02',
      title: 'Пример набора',
      pk: [{ code: 'ПК 2.1', label: 'ПК 2.1.', text: 'Текст профессиональной компетенции' }],
      ok: [{ code: 'ОК 01', label: 'ОК 01.', text: 'Текст общей компетенции' }],
    },
  ];
  const [text, setText] = useState(() => JSON.stringify(props.sets && props.sets.length ? props.sets : [], null, 2));
  const [error, setError] = useState('');
  const save = () => {
    try {
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed)) throw new Error('Ожидается массив наборов');
      const normalized = normalizeCompetenceSets(parsed);
      if (!normalized.length) throw new Error('Не найдено ни одного набора с ПК или ОК');
      if (normalized.some((s) => !String(s.specialtyCode || '').trim() || !String(s.pmCode || '').trim())) {
        throw new Error('У каждого набора должны быть specialtyCode и pmCode');
      }
      props.onSave(normalized.map((s) => ({ specialtyCode: s.specialtyCode, pmCode: s.pmCode, title: s.title, pk: s.pk || [], ok: s.ok || [] })));
    } catch (e) {
      setError(String((e as Error)?.message || e));
    }
  };
  return (
    <>
      <p class="modal-text">
        Пользовательские наборы ПК и ОК для специальностей и модулей. Набор с той же парой «специальность + ПМ» заменяет встроенный.
        Поля: specialtyCode, pmCode, title, pk[] и ok[] (code, label, text).
      </p>
      <textarea
        class="input import-area"
        rows={14}
        spellcheck={false}
        value={text}
        aria-label="JSON справочника компетенций"
        onInput={(e) => { setText((e.currentTarget as HTMLTextAreaElement).value); setError(''); }}
      />
      {error ? <p class="field-error">{error}</p> : null}
      <div class="import-meta">
        <div class="settings-actions">
          <button class="btn btn--soft btn--sm" type="button" onClick={() => { setText(JSON.stringify(example, null, 2)); setError(''); }}>Вставить пример</button>
          <button class="btn btn--soft btn--sm" type="button" onClick={() => { setText(JSON.stringify(builtinCompetenceSets(), null, 2)); setError(''); }}>Встроенный набор</button>
          <button class="btn btn--soft btn--sm" type="button" onClick={() => downloadText('formulyar-kompetencii.json', text, 'application/json')}>Скачать JSON</button>
          <label class="btn btn--soft btn--sm import-file-btn">
            <Icon name="upload" size={14} /> Импорт файла
            <input
              type="file"
              accept=".json,application/json"
              style={{ display: 'none' }}
              onChange={async (e) => {
                const f = (e.currentTarget as HTMLInputElement).files?.[0];
                if (!f) return;
                try { setText(await readTextFile(f)); setError(''); } catch { setError('Не удалось прочитать файл'); }
              }}
            />
          </label>
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn btn--ghost" type="button" onClick={props.onClose}>Отмена</button>
        <button class="btn btn--accent" type="button" onClick={save}>Сохранить</button>
      </div>
    </>
  );
}

// ── редактор справочника программ по годам набора ──────────────────────────

export function ProgramsContent(props: {
  programs: SpecialtyProgramDef[];
  onSave: (programs: SpecialtyProgramDef[]) => void;
  onClose: () => void;
}) {
  const initial = props.programs && props.programs.length ? props.programs : programEditorSeed();
  const [text, setText] = useState(() => JSON.stringify(initial, null, 2));
  const [error, setError] = useState('');
  const save = () => {
    try {
      const parsed = JSON.parse(text);
      const normalized = normalizePrograms(parsed);
      if (!normalized.length) throw new Error('Не найдено ни одной специальности с годами набора (years)');
      if (normalized.some((p) => !p.specialtyCode.trim() || !p.specialtyName.trim())) {
        throw new Error('У каждой специальности должны быть specialtyCode и specialtyName');
      }
      props.onSave(normalized);
    } catch (e) {
      setError(String((e as Error)?.message || e));
    }
  };
  return (
    <>
      <p class="modal-text">
        Справочник рабочих программ по специальностям и годам набора: <code>years[].year</code> →{' '}
        <code>modules[]</code> (ПМ: <code>code</code>, <code>name</code>, <code>hours</code>) →{' '}
        <code>practices[]</code> (у каждой практики свой набор <code>pk[]</code>, <code>ok[]</code>, <code>dpk[]</code>;
        ДПК отображаются в одном списке с ПК). Разные годы могут иметь разные названия модулей и разные наборы
        компетенций — в форме выбирается год, затем ПМ и практика, и блок «Аттестационный лист» подгружает нужный
        перечень. Поля ЦО не используются и при импорте игнорируются. Импортированные данные заменяют соответствующий
        год встроенного справочника.
      </p>
      <textarea
        class="input import-area"
        rows={16}
        spellcheck={false}
        value={text}
        aria-label="JSON справочника программ по годам набора"
        onInput={(e) => { setText((e.currentTarget as HTMLTextAreaElement).value); setError(''); }}
      />
      {error ? <p class="field-error">{error}</p> : null}
      <div class="import-meta">
        <div class="settings-actions">
          <button class="btn btn--soft btn--sm" type="button" onClick={() => { setText(JSON.stringify(programJsonExample(), null, 2)); setError(''); }}>Вставить пример</button>
          <button class="btn btn--soft btn--sm" type="button" onClick={() => { setText(JSON.stringify(programEditorSeed(), null, 2)); setError(''); }}>Встроенный справочник</button>
          <button class="btn btn--soft btn--sm" type="button" onClick={() => downloadText('formulyar-programmy.json', text, 'application/json')}>Скачать JSON</button>
          <label class="btn btn--soft btn--sm import-file-btn">
            <Icon name="upload" size={14} /> Импорт файла
            <input
              type="file"
              accept=".json,application/json"
              style={{ display: 'none' }}
              onChange={async (e) => {
                const f = (e.currentTarget as HTMLInputElement).files?.[0];
                if (!f) return;
                try { setText(await readTextFile(f)); setError(''); } catch { setError('Не удалось прочитать файл'); }
              }}
            />
          </label>
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn btn--ghost" type="button" onClick={props.onClose}>Отмена</button>
        <button class="btn btn--accent" type="button" onClick={save}>Сохранить</button>
      </div>
    </>
  );
}

// ── сохранение шаблона ─────────────────────────────────────────────────────

export function TemplateSaveContent(props: { file: ProjectState; onSave: (name: string) => void; onClose: () => void }) {
  const [name, setName] = useState('');
  const ref = useRef<HTMLInputElement>(null);
  const defaultName = `${props.file.flow.pmCode || 'ПМ'} · ${props.file.flow.pmName || props.file.flow.title}`;
  return (
    <>
      <div class="modal-body">
        <p class="modal-text">
          В шаблон попадут тема и содержание задания, календарный план, особые показатели, организация и общие поля практики.
          Дневник, оценки и список студентов не сохраняются.
        </p>
        <Field label="Название шаблона">
          <input
            ref={ref}
            class="input"
            value={name}
            placeholder={defaultName}
            onInput={(e) => setName((e.currentTarget as HTMLInputElement).value)}
            onKeyDown={(e) => { if (e.key === 'Enter') props.onSave(name || defaultName); }}
          />
        </Field>
      </div>
      <div class="modal-actions">
        <button class="btn btn--ghost" type="button" onClick={props.onClose}>Отмена</button>
        <button class="btn btn--accent" type="button" onClick={() => props.onSave(name || defaultName)}>Сохранить шаблон</button>
      </div>
    </>
  );
}

// ── сводка по потоку ────────────────────────────────────────────────────────

export function SummaryContent(props: {
  file: ProjectState;
  onBulkGrades: (grade: number | null) => void;
  onToast: (text: string, kind?: 'error') => void;
}) {
  const { file } = props;
  const set = getCompetenceSet(file.flow.specialtyCode, file.flow.pmCode, file.flow.admissionYear, file.flow.practiceName, file.flow.kind);
  const [bulk, setBulk] = useState<number | null>(5);
  const [docxBusy, setDocxBusy] = useState(false);
  const deadline = deadlineInfo(file.flow);
  const rows = file.students.map((st) => {
    const status = studentStatus(file.flow, st);
    const hasAssignment = !!(st.topic.trim() && st.summary.trim() && st.schedule.some((x) => x.work.trim() && x.start && x.end));
    const hasDiary = st.diary.some((d) => d.work.trim());
    const gradeCount = [...set.pk, ...set.ok].filter((c) => {
      const map = set.pk.some((p) => p.code === c.code) ? st.pkGrades : st.okGrades;
      const v = map?.[c.code];
      return typeof v === 'number' && Number.isFinite(v);
    }).length;
    const avg = studentAverage(file.flow, st);
    const overdue = deadline.daysLeft != null && deadline.daysLeft < 0 && status !== 'ok' ? -deadline.daysLeft : 0;
    return {
      st,
      status,
      hasAssignment,
      hasDiary,
      hasAtt: gradeCount > 0,
      hasChar: !!(st.characteristic.special.trim() || st.characteristic.grade.trim()),
      avg,
      grade: st.characteristic.grade || '',
      overdue,
    };
  });
  const deadlineCell = (r: (typeof rows)[number]): string => {
    if (deadline.daysLeft == null) return '—';
    if (deadline.overdue) return r.status === 'ok' ? 'сдано' : `просрочено ${r.overdue} дн.`;
    if (deadline.daysLeft === 0) return 'сегодня';
    return `осталось ${deadline.daysLeft} дн.`;
  };
  const docx = async () => {
    if (docxBusy) return;
    setDocxBusy(true);
    try {
      const data = await generateSummaryDocx(file);
      downloadBytes(
        `svodka-${safeFileName(file.flow.group || file.flow.title)}.docx`,
        data,
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      );
      props.onToast('Сводка скачана в DOCX');
    } catch {
      props.onToast('Не удалось собрать DOCX сводки', 'error');
    } finally {
      setDocxBusy(false);
    }
  };
  const avgText = (avg: number | null) => (avg == null ? '—' : (Math.round(avg * 100) / 100).toFixed(2).replace('.', ',').replace(/,00$/, ''));
  const csv = () => {
    const head = ['№', 'ФИО', 'Группа', 'Готовность', 'Срок', 'Задание', 'Дневник', 'Аттестация', 'Характеристика', 'Средний балл', 'Оценка в характеристике'];
    const lines = [head.join(';')];
    rows.forEach((r, i) => {
      const cells = [i + 1, r.st.fio, file.flow.group, r.status === 'ok' ? 'готово' : r.status === 'warn' ? 'есть заметки' : 'есть ошибки', deadlineCell(r), r.hasAssignment ? 'да' : 'нет', r.hasDiary ? 'да' : 'нет', r.hasAtt ? 'да' : 'нет', r.hasChar ? 'да' : 'нет', avgText(r.avg), r.grade];
      lines.push(cells.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(';'));
    });
    downloadText(`svodka-${safeFileName(file.flow.group || file.flow.title)}.csv`, '\uFEFF' + lines.join('\r\n'), 'text/csv;charset=utf-8');
    props.onToast('Сводка скачана в CSV');
  };
  const mark = (ok: boolean) => <span class={ok ? 'sum-ok' : 'sum-no'}>{ok ? '✓' : '—'}</span>;
  const statusTxt = (s: string) => (s === 'ok' ? 'готово' : s === 'warn' ? 'заметки' : 'ошибки');
  const overdueCount = rows.filter((r) => r.overdue > 0).length;
  return (
    <>
      <div class="preview-bar">
        <span class="preview-note">Таблица «студент × документ × готовность × оценки». Проверьте данные перед печатью или выгрузкой.</span>
        <div class="preview-actions">
          <button class="btn btn--soft btn--sm" type="button" onClick={docx} disabled={docxBusy}>
            <Icon name="download" size={15} /> {docxBusy ? 'Собираю…' : 'DOCX'}
          </button>
          <button class="btn btn--soft btn--sm" type="button" onClick={csv}><Icon name="download" size={15} /> CSV</button>
          <button class="btn btn--soft btn--sm" type="button" onClick={() => window.print()}><Icon name="printer" size={15} /> Печать</button>
        </div>
      </div>
      {deadline.overdue ? (
        <div class="summary-deadline">
          <Icon name="alert" size={16} />
          <span>
            Срок практики истёк {deadline.daysLeft != null ? Math.abs(deadline.daysLeft) : 0} дн. назад.
            {overdueCount > 0 ? ` Не сдали/не готовы: ${overdueCount} из ${rows.length}.` : ' Все студенты готовы.'}
          </span>
        </div>
      ) : null}
      <div class="summary-bulk">
        <span class="bulk-label">Оценка ПК и ОК всем студентам</span>
        <select
          class="bulk-select"
          value={bulk == null ? ' ' : String(bulk)}
          aria-label="Оценка всем студентам"
          onChange={(e) => {
            const v = (e.currentTarget as HTMLSelectElement).value;
            setBulk(v.trim() === '' ? null : Number(v));
          }}
        >
          <option value=" ">{' '}</option>
          {GRADE_OPTIONS.map((g) => <option value={g.value} key={g.value}>{g.label}</option>)}
        </select>
        <button class="btn btn--soft btn--sm" type="button" onClick={() => props.onBulkGrades(bulk)}>
          <Icon name="copy" size={15} /> Проставить всем студентам
        </button>
      </div>
      <div class="preview-scroll">
        <div class="doc-sheet doc-sheet--land summary-sheet">
          <h1 class="doc-h2 doc-center">Сводка по потоку — {file.flow.title}</h1>
          <p class="doc-center">Группа {file.flow.group || '—'} · {file.flow.specialtyCode} {file.flow.specialtyName} · {file.flow.pmCode} {file.flow.pmName}</p>
          <div class="doc-scroll-x">
            <table class="doc-table summary-table">
              <thead>
                <tr>
                  <th>№</th><th class="fio">ФИО</th><th>Готовность</th><th>Срок</th><th>Задание</th><th>Дневник</th>
                  <th>Аттестация</th><th>Характеристика</th><th>Средний балл</th><th>Оценка</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.st.id}>
                    <td class="doc-center">{i + 1}</td>
                    <td>{r.st.fio || 'Без ФИО'}</td>
                    <td class="doc-center"><span class={`sum-status sum-status--${r.status === 'ok' ? 'ok' : r.status === 'warn' ? 'warn' : 'err'}`}>{statusTxt(r.status)}</span></td>
                    <td class="doc-center"><span class={r.overdue > 0 ? 'sum-status sum-status--err' : undefined}>{deadlineCell(r)}</span></td>
                    <td class="doc-center">{mark(r.hasAssignment)}</td>
                    <td class="doc-center">{mark(r.hasDiary)}</td>
                    <td class="doc-center">{mark(r.hasAtt)}</td>
                    <td class="doc-center">{mark(r.hasChar)}</td>
                    <td class="doc-center">{avgText(r.avg)}</td>
                    <td class="doc-center">{r.grade || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

// ── шаблоны практики в панели пакета ────────────────────────────────────────

export function TemplatesBox(props: {
  templates: PracticeTemplateDef[];
  activeName: string;
  onApply: (id: string) => void;
  onSave: () => void;
  onDelete: (id: string) => void;
  onExport: () => void;
  onImport: () => void;
}) {
  const [sel, setSel] = useState('');
  const list = props.templates || [];
  const current = sel && list.some((t) => t.id === sel) ? sel : list[0]?.id || '';
  return (
    <div class="tpl-box">
      <p class="side-docs-title">Шаблоны практики</p>
      {list.length ? (
        <div class="tpl-row">
          <select
            class="input input--sm"
            value={current}
            aria-label="Шаблон практики"
            onChange={(e) => setSel((e.currentTarget as HTMLSelectElement).value)}
          >
            {list.map((t) => <option value={t.id} key={t.id}>{t.name}</option>)}
          </select>
          <button class="btn btn--soft btn--sm" type="button" onClick={() => current && props.onApply(current)} title="Применить шаблон к практике и активному студенту">
            Применить
          </button>
        </div>
      ) : (
        <p class="mini-note">
          Шаблонов пока нет. Сохраните тему, план, особые показатели и организацию, чтобы применять их в новых файлах.
        </p>
      )}
      <div class="tpl-actions">
        <button class="btn btn--link btn--sm" type="button" onClick={props.onSave}><Icon name="plus" size={14} /> Сохранить шаблон</button>
        <button class="btn btn--link btn--sm" type="button" onClick={props.onExport}><Icon name="download" size={14} /> Экспорт</button>
        <button class="btn btn--link btn--sm" type="button" onClick={props.onImport}><Icon name="upload" size={14} /> Импорт</button>
        {list.length ? (
          <button class="btn btn--link btn--sm tpl-del" type="button" onClick={() => current && props.onDelete(current)}>
            <Icon name="trash" size={14} /> Удалить
          </button>
        ) : null}
      </div>
    </div>
  );
}
