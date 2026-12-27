import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import { TAYBEL_MARKS } from '../core/types';
import type { Characteristic, DiaryItem, Flow, Organization, PracticeKind, Role, ScheduleItem, StudentRecord } from '../core/types';
import { getCompetenceSet } from '../core/competencies';
import { allPrograms, findPracticeForModule, findProgramModule, findSpecialtyProgram, getProgramModules, normalizePmCode } from '../core/programs';
import { countWorkdays, fmtRange, isHoliday, isWeekend, monthTitle, monthsBetween, periodDot, weekdayLong, weekdayShort } from '../core/dates';
import { gradeHint } from '../core/grades';
import { diaryFromSchedule, distributeSchedule, emptyDiaryItem, emptyScheduleItem } from '../core/plan';
import { applyImportedTabyel, attendanceInfo, parseTabyelRows, tabyelRowTotal, tabyelStudentRow, type TabyelImportSheet } from '../core/xlsx/tabyel';
import { readXlsxSheets } from '../core/xlsx/reader';
import { validateFlow, validateStudent } from '../core/validate';
import { Icon } from './icons';

export function SectionCard(props: {
  no: string;
  title: string;
  desc?: string;
  actions?: ComponentChildren;
  defaultOpen?: boolean;
  id?: string;
  children: ComponentChildren;
}) {
  const [open, setOpen] = useState(props.defaultOpen !== false);
  return (
    <section class="panel panel-pad sec-card" id={props.id}>
      <div class="sec-head">
        <button type="button" class="sec-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span class="step-no">{props.no}</span>
          <span class="sec-title-wrap">
            <span class="sec-title">{props.title}</span>
            {props.desc ? <span class="sec-desc">{props.desc}</span> : null}
          </span>
          <span class="sec-chev"><Icon name="chevron-down" size={16} /></span>
        </button>
        {props.actions ? <div class="sec-actions" onClick={(e) => e.stopPropagation()}>{props.actions}</div> : null}
      </div>
      <div class={`sec-fold${open ? '' : ' is-closed'}`}>
        <div class="sec-inner">
          <div class="sec-body">{props.children}</div>
        </div>
      </div>
    </section>
  );
}

export function Field(props: {
  label: string;
  hint?: string;
  error?: string;
  req?: boolean;
  class?: string;
  children: ComponentChildren;
}) {
  return (
    <div class={`field${props.class ? ' ' + props.class : ''}`}>
      <label>
        {props.label}
        {props.req ? <span class="req"> *</span> : null}
      </label>
      {props.children}
      {props.hint ? <span class="hint">{props.hint}</span> : null}
      {props.error ? <span class="field-error">{props.error}</span> : null}
    </div>
  );
}

const text = (e: Event) => (e.currentTarget as HTMLInputElement).value;

export const GRADE_OPTIONS: { value: number; label: string }[] = [
  { value: 5, label: '5 (отл.)' },
  { value: 4, label: '4 (хор.)' },
  { value: 3, label: '3 (удовл.)' },
  { value: 2, label: '2 (неуд.)' },
];

const CHAR_GRADE_OPTIONS = [
  '5 (отл.)',
  '4 (хор.)',
  '3 (удовл.)',
  '2 (неуд.)',
  'отлично',
  'хорошо',
  'удовлетворительно',
  'неудовлетворительно',
  'зачтено',
];

/** Приводит старые сокращения без точки («5 (отл)») к новому виду, чтобы старые файлы не ломали список. */
function normGradeLabel(v: string): string {
  return v
    .replace(/\(отл\)/g, '(отл.)')
    .replace(/\(хор\)/g, '(хор.)')
    .replace(/\(удовл\)/g, '(удовл.)')
    .replace(/\(неуд\)/g, '(неуд.)');
}

function gradeWord(avg: number): string {
  if (avg >= 4.5) return 'отл.';
  if (avg >= 3.5) return 'хор.';
  if (avg >= 2.5) return 'удовл.';
  return 'неуд.';
}

/** Современные браузеры умеют сами подгонять высоту textarea под содержимое (CSS field-sizing). */
const NATIVE_AUTOSIZE =
  typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('field-sizing', 'content');

/** Текстовое поле, которое растёт под всё содержимое: без обрезки и без полосы прокрутки. */
function AutoTextarea(props: {
  value: string;
  onInput: (v: string) => void;
  placeholder?: string;
  ariaLabel?: string;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const lastWidth = useRef(0);

  const resize = () => {
    if (NATIVE_AUTOSIZE) return; // справляется CSS: высота следует за содержимым и шириной
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    const full = el.scrollHeight;
    const border = el.offsetHeight - el.clientHeight; // рамка при box-sizing: border-box
    el.style.height = `${Math.max(full + border + 1, 42)}px`;
    el.style.overflowY = 'hidden';
  };

  useEffect(() => {
    resize();
  }, [props.value]);

  useEffect(() => {
    if (NATIVE_AUTOSIZE) return;
    const el = ref.current;
    if (!el) return;
    resize();
    lastWidth.current = el.clientWidth;

    // При смене ширины (сворачивание меню, смена раскладки, окно) текст переносится
    // на другое число строк — пересчитываем высоту, чтобы ничего не обрезалось.
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        const cur = ref.current;
        if (!cur) return;
        if (cur.clientWidth !== lastWidth.current) {
          lastWidth.current = cur.clientWidth;
          resize();
        }
      });
      ro.observe(el);
    }
    const onWinResize = () => resize();
    window.addEventListener('resize', onWinResize);
    const fonts = (document as any).fonts;
    if (fonts?.ready?.then) fonts.ready.then(() => resize());

    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', onWinResize);
    };
  }, []);

  return (
    <textarea
      ref={ref}
      class="input auto-grow"
      rows={1}
      value={props.value}
      placeholder={props.placeholder}
      aria-label={props.ariaLabel}
      onInput={(e) => {
        props.onInput((e.currentTarget as HTMLTextAreaElement).value);
        resize();
      }}
    />
  );
}

// ── календарный план ────────────────────────────────────────────────────────

function ScheduleEditor(props: { flow: Flow; items: ScheduleItem[]; onChange: (items: ScheduleItem[]) => void }) {
  const { flow, items, onChange } = props;
  const periodOk = !!(flow.periodFrom && flow.periodTo && flow.periodFrom <= flow.periodTo);
  const patch = (id: string, p: Partial<ScheduleItem>) => onChange(items.map((it) => (it.id === id ? { ...it, ...p } : it)));
  const onFill = () => {
    if (!periodOk) return;
    onChange(distributeSchedule(items, flow.periodFrom, flow.periodTo));
  };
  return (
    <>
      <div class="table-wrap" data-vfield="schedule">
        <table class="ed">
          <thead>
            <tr>
              <th>№</th>
              <th>Задание (вид деятельности)</th>
              <th>Календарные сроки</th>
              <th title="Сколько рабочих дней занимает пункт при автораспределении">Дней</th>
              <th aria-label="Удалить" />
            </tr>
          </thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={it.id}>
                <td class="num">{i + 1}</td>
                <td class="work">
                  <AutoTextarea
                    value={it.work}
                    placeholder="Что делаем на этом этапе"
                    ariaLabel={`Пункт ${i + 1}: задание`}
                    onInput={(v) => patch(it.id, { work: v })}
                  />
                </td>
                <td class="date">
                  <div class="date-short">
                    <input class="input" type="date" value={it.start} aria-label="Начало" onInput={(e) => patch(it.id, { start: text(e) })} />
                    <input class="input" type="date" value={it.end} aria-label="Окончание" onInput={(e) => patch(it.id, { end: text(e) })} />
                  </div>
                </td>
                <td class="days">
                  <input
                    class="input"
                    type="number"
                    min={1}
                    value={it.days}
                    aria-label="Рабочих дней"
                    onInput={(e) => patch(it.id, { days: Math.max(1, Number((e.currentTarget as HTMLInputElement).value) || 1) })}
                  />
                </td>
                <td class="act">
                  <button class="row-del" type="button" aria-label="Удалить пункт" onClick={() => onChange(items.filter((x) => x.id !== it.id))}>
                    <Icon name="trash" size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {items.length === 0 ? (
              <tr>
                <td colspan={5} class="ed-empty">Пунктов пока нет — добавьте первый.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <div class="table-actions">
        <button class="btn btn--soft btn--sm" type="button" onClick={onFill} disabled={!periodOk} title={periodOk ? 'Распределить пункты по рабочим дням периода' : 'Сначала укажите период практики'}>
          <Icon name="sparkle" size={15} /> Распределить по рабочим дням
        </button>
        <button class="btn btn--soft btn--sm" type="button" onClick={() => onChange([...items, emptyScheduleItem()])}>
          <Icon name="plus" size={15} /> Добавить пункт
        </button>
      </div>
      <p class="table-hint">
        {periodOk
          ? `Рабочих дней в периоде: ${countWorkdays(flow.periodFrom, flow.periodTo)}. Даты и количество дней можно поправить вручную.`
          : 'Укажите период практики, чтобы распределить даты по рабочим дням автоматически.'}
      </p>
    </>
  );
}

// ── дневник ─────────────────────────────────────────────────────────────────

function DiaryEditor(props: { flow: Flow; items: DiaryItem[]; schedule: ScheduleItem[]; onChange: (updater: (s: StudentRecord) => Partial<StudentRecord>) => void }) {
  const { items, onChange } = props;
  const patch = (id: string, p: Partial<DiaryItem>) => onChange((s) => ({ diary: s.diary.map((it) => (it.id === id ? { ...it, ...p } : it)) }));
  const fromPlan = () => onChange((s) => ({ diary: diaryFromSchedule(s.schedule, s.diary.map((d) => ({ ...d }))) }));
  const [bulk, setBulk] = useState<string>(GRADE_OPTIONS[0].label);
  const [bulkDone, setBulkDone] = useState(false);
  const applyBulk = () => {
    if (items.length === 0) return;
    const grade = bulk.trim();
    onChange((s) => ({ diary: s.diary.map((it) => ({ ...it, grade })) }));
    setBulkDone(true);
    window.setTimeout(() => setBulkDone(false), 1600);
  };
  return (
    <>
      {items.length > 0 ? (
        <div class="bulk-grade">
          <span class="bulk-label">Оценка для всех записей</span>
          <select
            class="bulk-select"
            value={bulk}
            aria-label="Оценка для всех записей дневника"
            onChange={(e) => setBulk(text(e))}
          >
            <option value=" ">{' '}</option>
            {GRADE_OPTIONS.map((g) => (
              <option value={g.label} key={g.label}>{g.label}</option>
            ))}
          </select>
          <button class="btn btn--soft btn--sm" type="button" onClick={applyBulk}>
            <Icon name={bulkDone ? 'check' : 'copy'} size={15} /> {bulkDone ? 'Проставлено' : 'Проставить всем'}
          </button>
          <span class="bulk-hint">Скопирует выбранную оценку во все {items.length} записей дневника</span>
        </div>
      ) : null}
      <div class="table-wrap" data-vfield="diary">
        <table class="ed">
          <thead>
            <tr>
              <th>№</th>
              <th>Дата</th>
              <th>Содержание работы</th>
              <th>Оценка</th>
              <th aria-label="Удалить" />
            </tr>
          </thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={it.id}>
                <td class="num">{i + 1}</td>
                <td class="date">
                  <div class="date-short">
                    <input class="input" type="date" value={it.start} aria-label="Дата начала" onInput={(e) => patch(it.id, { start: text(e) })} />
                    <input class="input" type="date" value={it.end} aria-label="Дата окончания" onInput={(e) => patch(it.id, { end: text(e) })} />
                  </div>
                </td>
                <td class="work">
                  <AutoTextarea
                    value={it.work}
                    placeholder="Содержание работы"
                    ariaLabel={`Запись ${i + 1}: содержание работы`}
                    onInput={(v) => patch(it.id, { work: v })}
                  />
                </td>
                <td class="grade">
                  <select
                    class="input"
                    value={normGradeLabel(it.grade) || ' '}
                    aria-label={`Оценка работы ${i + 1}`}
                    onChange={(e) => patch(it.id, { grade: text(e).trim() })}
                  >
                    <option value=" ">{' '}</option>
                    {GRADE_OPTIONS.map((g) => (
                      <option value={g.label} key={g.label}>{g.label}</option>
                    ))}
                    {it.grade && !GRADE_OPTIONS.some((g) => g.label === normGradeLabel(it.grade)) && !normGradeLabel(it.grade).startsWith('отлично') && !normGradeLabel(it.grade).startsWith('хорошо') && !normGradeLabel(it.grade).startsWith('удовлетвор') && !normGradeLabel(it.grade).startsWith('неудовлетвор') ? <option value={it.grade}>{it.grade}</option> : null}
                    {it.grade && /^(отлично|хорошо|удовлетворительно|неудовлетворительно|зачтено)$/.test(it.grade) ? <option value={it.grade}>{it.grade}</option> : null}
                  </select>
                </td>
                <td class="act">
                  <button class="row-del" type="button" aria-label="Удалить запись" onClick={() => onChange((s) => ({ diary: s.diary.filter((x) => x.id !== it.id) }))}>
                    <Icon name="trash" size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {items.length === 0 ? (
              <tr>
                <td colspan={5} class="ed-empty">Записей пока нет — соберите дневник из задания или добавьте вручную.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <div class="table-actions">
        <button class="btn btn--soft btn--sm" type="button" onClick={fromPlan} title="Перенести пункты календарного плана в дневник">
          <Icon name="sparkle" size={15} /> Собрать из задания
        </button>
        <button class="btn btn--soft btn--sm" type="button" onClick={() => onChange((s) => ({ diary: [...s.diary, emptyDiaryItem()] }))}>
          <Icon name="plus" size={15} /> Добавить строку
        </button>
      </div>
      <p class="table-hint">Даты в дневнике можно поправить вручную, а оценку выбрать из списка или проставить сразу всем записям.</p>
    </>
  );
}

// ── табель практики ─────────────────────────────────────────────────────────

function TabyelEditor(props: {
  flow: Flow;
  student: StudentRecord;
  students?: StudentRecord[];
  onChange: (patch: Partial<StudentRecord>) => void;
  onStudents?: (updater: (students: StudentRecord[]) => StudentRecord[]) => void;
  onToast?: (text: string, kind?: 'error') => void;
}) {
  const { flow, student, students, onChange, onStudents, onToast } = props;
  const months = useMemo(() => monthsBetween(flow.periodFrom, flow.periodTo), [flow.periodFrom, flow.periodTo]);
  const [sel, setSel] = useState(0);
  const [massDay, setMassDay] = useState('');
  const [copyTo, setCopyTo] = useState('');
  const [importBusy, setImportBusy] = useState(false);
  const xlsxInputRef = useRef<HTMLInputElement>(null);
  const idx = Math.min(sel, Math.max(0, months.length - 1));
  const month = months[idx];

  if (!month) {
    return (
      <p class="table-hint tabyel-empty">
        Укажите период практики в разделе «Практика» — после этого появится табель по дням.
      </p>
    );
  }

  const marks = student.tabyelMarks || {};
  const row = tabyelStudentRow(student, flow, month.year, month.month);
  const singleMonth = months.length === 1;
  const total = tabyelRowTotal(row, singleMonth, student.characteristic.attendDays);
  const manualCount = row.marks.filter((c) => c.manual).length;
  const daysInMonth = new Date(Date.UTC(month.year, month.month, 0)).getUTCDate();
  const monthMarks = row.marks.slice(0, daysInMonth);
  const periodDays = row.marks.filter((c) => c.inPeriod);
  const massIso = massDay && periodDays.some((c) => c.iso === massDay) ? massDay : periodDays[0]?.iso || '';
  const others = (students || []).filter((s) => s.id !== student.id);

  const weeks: typeof monthMarks[] = [];
  let curWeek: typeof monthMarks = [];
  monthMarks.forEach((c) => {
    const d = Number(c.iso.slice(8));
    const dow = new Date(Date.UTC(month.year, month.month - 1, d)).getUTCDay();
    if ((dow + 6) % 7 === 0 && curWeek.length) {
      weeks.push(curWeek);
      curWeek = [];
    }
    curWeek.push(c);
  });
  if (curWeek.length) weeks.push(curWeek);

  const dayTitle = (iso: string) =>
    `${Number(iso.slice(8))} ${monthTitle(month.year, month.month)} — ${weekdayLong(iso)}${isHoliday(iso) ? ', праздничный день' : isWeekend(iso) ? ', выходной' : ''}`;

  const setMark = (iso: string, value: string) => {
    const next = { ...marks };
    const cell = row.marks.find((m) => m.iso === iso);
    const def = cell && cell.inPeriod && cell.workday ? 'X' : '';
    if (value === def) delete next[iso];
    else next[iso] = value;
    onChange({ tabyelMarks: next });
  };
  const resetMonth = () => {
    const next = { ...marks };
    for (const c of row.marks) delete next[c.iso];
    onChange({ tabyelMarks: next });
  };
  const emptyMonth = () => {
    const next = { ...marks };
    for (const c of row.marks) {
      if (!c.inPeriod) continue;
      if (c.workday) next[c.iso] = '';
      else delete next[c.iso];
    }
    onChange({ tabyelMarks: next });
  };
  const applyAll = (mk: string) => {
    if (!onStudents || !massIso) return;
    const cell = row.marks.find((c) => c.iso === massIso);
    if (!cell || !cell.inPeriod) return;
    const def = cell.workday ? 'X' : '';
    onStudents((list) =>
      list.map((s) => {
        const next = { ...(s.tabyelMarks || {}) };
        if (mk === def) delete next[massIso];
        else next[massIso] = mk;
        return { ...s, tabyelMarks: next, updatedAt: Date.now() };
      }),
    );
    onToast?.(`Отметка «${mk}» выставлена всем студентам (${dayTitle(massIso).split(' — ')[0]})`);
  };
  const copyToStudent = () => {
    if (!onStudents || !copyTo) return;
    const src = { ...marks };
    onStudents((list) => list.map((s) => (s.id === copyTo ? { ...s, tabyelMarks: { ...src }, updatedAt: Date.now() } : s)));
    onToast?.('Табель скопирован выбранному студенту');
    setCopyTo('');
  };
  const importTabyelXlsx = async (file: File) => {
    try {
      setImportBusy(true);
      const rawSheets = readXlsxSheets(new Uint8Array(await file.arrayBuffer()));
      const parsed = rawSheets.map((rows) => parseTabyelRows(rows)).filter(Boolean) as TabyelImportSheet[];
      if (!parsed.length) {
        onToast?.('В файле не найден табель: нужен лист с шапкой «Фамилия Имя Отчество» и колонками дней 1–31', 'error');
        return;
      }
      const targets = students && students.length ? students : [student];
      const res = applyImportedTabyel(flow, targets, parsed);
      if (!res.matchedStudents) {
        onToast?.(
          res.unmatched.length
            ? `Не найдено совпадений по ФИО: ${res.unmatched.slice(0, 3).join(', ')}`
            : 'В файле не найдено строк студентов',
          'error',
        );
        return;
      }
      if (onStudents && targets.length > 1) {
        const map = new Map(res.updates.map((u) => [u.studentId, u.marks]));
        onStudents((list) => list.map((s) => (map.has(s.id) ? { ...s, tabyelMarks: { ...map.get(s.id)! }, updatedAt: Date.now() } : s)));
      } else {
        const upd = res.updates.find((u) => u.studentId === student.id) || res.updates[0];
        if (upd) onChange({ tabyelMarks: { ...upd.marks } });
      }
      const tail = res.unmatched.length ? `; не найдены: ${res.unmatched.length}` : '';
      onToast?.(`Табель импортирован: студентов — ${res.matchedStudents}, изменено дней — ${res.changedDays}${tail}`);
    } catch {
      onToast?.('Не удалось прочитать XLSX-файл табеля', 'error');
    } finally {
      setImportBusy(false);
    }
  };

  const markOptions = TAYBEL_MARKS.map((mk) => (
    <option value={mk} key={mk}>{mk}</option>
  ));

  return (
    <>
      <div class="tabyel-top">
        {months.length > 1 ? (
          <div class="tabyel-months" role="group" aria-label="Месяц табеля">
            {months.map((m, i) => (
              <button
                type="button"
                class={`month-chip${i === idx ? ' is-on' : ''}`}
                key={`${m.year}-${m.month}`}
                onClick={() => setSel(i)}
              >
                {monthTitle(m.year, m.month)}
              </button>
            ))}
          </div>
        ) : (
          <span class="tabyel-month">{monthTitle(month.year, month.month)}</span>
        )}
        <span class="tabyel-total">Итого дней: <b>{total}</b></span>
      </div>

      {onStudents && students && students.length > 1 ? (
        <div class="tabyel-mass">
          <div class="tabyel-mass-group">
            <span class="bulk-label">Всем студентам за день</span>
            <select
              class="bulk-select tabyel-mass-day"
              value={massIso}
              aria-label="День для массовой отметки"
              onChange={(e) => setMassDay(text(e))}
            >
              {periodDays.map((c) => (
                <option value={c.iso} key={c.iso}>
                  {Number(c.iso.slice(8))} — {weekdayShort(c.iso)}
                </option>
              ))}
            </select>
            {['БЛ', 'Э', 'Н', 'X'].map((mk) => (
              <button class="btn btn--soft btn--sm" type="button" key={mk} title={`Отметить всех студентов: ${mk}`} onClick={() => applyAll(mk)}>
                {mk}
              </button>
            ))}
          </div>
          <div class="tabyel-mass-group">
            <span class="bulk-label">Скопировать табель</span>
            <select
              class="bulk-select tabyel-mass-day"
              value={copyTo}
              aria-label="Кому скопировать табель"
              onChange={(e) => setCopyTo(text(e))}
            >
              <option value="">— студент —</option>
              {others.map((s) => (
                <option value={s.id} key={s.id}>{s.fio || 'Без ФИО'}</option>
              ))}
            </select>
            <button class="btn btn--soft btn--sm" type="button" disabled={!copyTo} onClick={copyToStudent}>
              <Icon name="copy" size={14} /> Скопировать
            </button>
          </div>
        </div>
      ) : null}

      <div class="table-wrap tabyel-wrap">
        <table class="ed tabyel-table">
          <thead>
            <tr>
              <th class="tabyel-th tabyel-th--num">День</th>
              {row.marks.map((c) => {
                const day = Number(c.iso.slice(8));
                const valid = day <= daysInMonth;
                const cls = !valid || !c.inPeriod ? ' is-out' : isHoliday(c.iso) ? ' is-hol' : isWeekend(c.iso) ? ' is-wk' : '';
                return (
                  <th class={`tabyel-th${cls}`} key={c.iso} title={valid ? dayTitle(c.iso) : ''}>
                    <span class="tabyel-daynum">{day}</span>
                    <small class="tabyel-wd">{valid ? weekdayShort(c.iso) : ''}</small>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="tabyel-td tabyel-td--num">Отметка</td>
              {row.marks.map((c) => {
                const day = Number(c.iso.slice(8));
                const valid = day <= daysInMonth;
                const cellCls = valid && c.inPeriod && isHoliday(c.iso) ? ' is-hol' : valid && isWeekend(c.iso) ? ' is-wk' : '';
                return (
                  <td class={`tabyel-td${!valid || !c.inPeriod ? ' is-out' : ''}${cellCls}`} key={c.iso}>
                    <select
                      class="tabyel-sel"
                      data-mark={c.mark || 'empty'}
                      value={c.mark}
                      disabled={!c.inPeriod}
                      aria-label={`${day} ${monthTitle(month.year, month.month)}`}
                      onChange={(e) => setMark(c.iso, text(e))}
                    >
                      <option value="">—</option>
                      {markOptions}
                    </select>
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>

      <div class="tabyel-weeks" aria-label="Табель по неделям">
        {weeks.map((w, wi) => (
          <div class="tabyel-week" key={wi}>
            <div class="tabyel-week-title">Неделя {wi + 1}</div>
            {w.map((c) => {
              const day = Number(c.iso.slice(8));
              return (
                <div
                  class={`tabyel-week-row${c.inPeriod ? '' : ' is-out'}${isWeekend(c.iso) ? ' is-wk' : ''}${isHoliday(c.iso) ? ' is-hol' : ''}`}
                  key={c.iso}
                >
                  <span class="tabyel-week-day">
                    <b>{day}</b> {weekdayShort(c.iso)}
                    {isHoliday(c.iso) ? ' · праздник' : isWeekend(c.iso) ? ' · выходной' : ''}
                  </span>
                  <select
                    class="tabyel-sel"
                    data-mark={c.mark || 'empty'}
                    value={c.mark}
                    disabled={!c.inPeriod}
                    aria-label={`${day} ${monthTitle(month.year, month.month)} (по неделям)`}
                    onChange={(e) => setMark(c.iso, text(e))}
                  >
                    <option value="">—</option>
                    {markOptions}
                  </select>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <input
        ref={xlsxInputRef}
        type="file"
        accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        style={{ display: 'none' }}
        onChange={(e) => {
          const f = (e.currentTarget as HTMLInputElement).files?.[0];
          if (f) importTabyelXlsx(f);
          (e.currentTarget as HTMLInputElement).value = '';
        }}
      />
      <div class="table-actions">
        <button class="btn btn--soft btn--sm" type="button" onClick={resetMonth} title="Вернуть автоматические отметки X по рабочим дням">
          <Icon name="refresh" size={15} /> Как в календаре
        </button>
        <button class="btn btn--soft btn--sm" type="button" onClick={emptyMonth} title="Снять все отметки за выбранный месяц">
          <Icon name="x" size={15} /> Очистить месяц
        </button>
        <button
          class="btn btn--soft btn--sm"
          type="button"
          disabled={importBusy}
          onClick={() => xlsxInputRef.current?.click()}
          title="Загрузить отметки из выгруженного XLSX табеля (по ФИО и дням месяца)"
        >
          <Icon name="upload" size={15} /> {importBusy ? 'Импорт…' : 'Импорт из XLSX'}
        </button>
        <span class="mini-note tabyel-manual">
          {manualCount ? `Ручных отметок: ${manualCount}` : 'Пока по календарю: рабочие дни — X'}
        </span>
      </div>
      <p class="table-hint">
        Отработанные дни практической подготовки отмечаются символом (X, V, + и пр.), неотработанные дни без уважительной причины — символом (-, Н),
        больничный лист — (БЛ), дни с применением электронного обучения (Э). Итог считается по отметкам X, V, +.
      </p>
    </>
  );
}

// ── оценки ──────────────────────────────────────────────────────────────────

function gradeSelect(value: number | null | undefined, onChange: (v: number | null) => void, label: string) {
  return (
    <select
      class="input input--sm"
      aria-label={label}
      value={value == null ? ' ' : String(value)}
      onChange={(e) => {
        const v = (e.currentTarget as HTMLSelectElement).value;
        onChange(v.trim() === '' ? null : Number(v));
      }}
    >
      <option value=" ">{' '}</option>
      {GRADE_OPTIONS.map((g) => (
        <option value={String(g.value)} key={g.value}>{g.label}</option>
      ))}
    </select>
  );
}

export function GradesEditor(props: {
  flow: Flow;
  student: StudentRecord;
  onChangePk: (m: Record<string, number | null>) => void;
  onChangeOk: (m: Record<string, number | null>) => void;
}) {
  const { flow, student, onChangePk, onChangeOk } = props;
  const set = getCompetenceSet(flow.specialtyCode, flow.pmCode, flow.admissionYear, flow.practiceName, flow.kind);
  const nums: number[] = [];
  for (const c of set.pk) {
    const v = student.pkGrades[c.code];
    if (typeof v === 'number' && Number.isFinite(v)) nums.push(v);
  }
  for (const c of set.ok) {
    const v = student.okGrades[c.code];
    if (typeof v === 'number' && Number.isFinite(v)) nums.push(v);
  }
  const avg = nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : null;
  const [bulk, setBulk] = useState<number | null>(5);
  const [bulkDone, setBulkDone] = useState(false);
  const applyBulk = () => {
    const pkMap: Record<string, number | null> = {};
    for (const c of set.pk) pkMap[c.code] = bulk;
    const okMap: Record<string, number | null> = {};
    for (const c of set.ok) okMap[c.code] = bulk;
    onChangePk(pkMap);
    onChangeOk(okMap);
    setBulkDone(true);
    window.setTimeout(() => setBulkDone(false), 1600);
  };
  return (
    <div data-vfield="grades">
      {flow.admissionYear ? (
        <p class="mini-note" style={{ marginBottom: '10px' }}>
          Программа практики: <b>{flow.admissionYear} год набора</b> · {flow.pmCode} {flow.pmName}
        </p>
      ) : null}
      <div class="bulk-grade">
        <span class="bulk-label">Оценка для всех компетенций</span>
        <select
          class="bulk-select"
          value={bulk == null ? ' ' : String(bulk)}
          aria-label="Оценка для всех компетенций"
          onChange={(e) => {
            const v = text(e);
            setBulk(v.trim() === '' ? null : Number(v));
          }}
        >
          <option value=" "> </option>
          {GRADE_OPTIONS.map((g) => (
            <option value={g.value} key={g.value}>{g.label}</option>
          ))}
        </select>
        <button class="btn btn--soft btn--sm" type="button" onClick={applyBulk}>
          <Icon name={bulkDone ? 'check' : 'copy'} size={15} /> {bulkDone ? 'Проставлено' : 'Проставить всем'}
        </button>
        <span class="bulk-hint">Скопирует выбранную оценку во все ПК и ОК</span>
      </div>
      {set.pk.length > 0 ? (
        <div class="grades-table">
          <div class="g-sub">Профессиональные компетенции (ПК и ДПК)</div>
          <div class="g-row g-row--head">
            <span>Компетенция</span>
            <span>Балл</span>
          </div>
          {set.pk.map((c) => (
            <div class="g-row" key={c.code}>
              <span class="g-text"><b>{c.label}</b> {c.text}</span>
              {gradeSelect(student.pkGrades[c.code], (v) => onChangePk({ ...student.pkGrades, [c.code]: v }), `${c.code}: оценка`)}
            </div>
          ))}
        </div>
      ) : (
        <p class="mini-note">
          {flow.admissionYear
            ? `Для ${flow.admissionYear} года набора модуль «${flow.pmCode} ${flow.pmName}» не найден в справочнике программ — выберите год поступления и модуль в форме потока или загрузите JSON рабочей программы.`
            : `Для специальности ${flow.specialtyCode} и модуля ${flow.pmCode} перечень ПК пока не загружен — выберите год поступления и модуль в форме потока или заполните оценки ОК.`}
        </p>
      )}

      <div class="grades-table" style={{ marginTop: '14px' }}>
        <div class="g-sub">Общие компетенции</div>
        <div class="g-row g-row--head">
          <span>Компетенция</span>
          <span>Балл</span>
        </div>
        {set.ok.map((c) => (
          <div class="g-row" key={c.code}>
            <span class="g-text"><b>{c.label}</b> {c.text}</span>
            {gradeSelect(student.okGrades[c.code], (v) => onChangeOk({ ...student.okGrades, [c.code]: v }), `${c.code}: оценка`)}
          </div>
        ))}
      </div>

      <div class="avg-line">
        <span>Средний балл по {nums.length ? `${nums.length} оценкам` : 'выставленным оценкам'}</span>
        <b>
          {avg == null ? '—' : (Math.round(avg * 100) / 100).toFixed(2).replace('.', ',').replace(/,00$/, '')}
          {avg != null ? <em>{gradeWord(avg)}</em> : null}
        </b>
      </div>
    </div>
  );
}

// ── характеристика ──────────────────────────────────────────────────────────

function CharacteristicEditor(props: { flow: Flow; student: StudentRecord; value: Characteristic; onChange: (patch: Partial<Characteristic>) => void }) {
  const { flow, student, value, onChange } = props;
  const att = attendanceInfo(flow, student);
  const autoDays = att.hasManual ? att.tabyel : att.calendar;
  const gh = gradeHint(flow, student);
  return (
    <>
      <div class="grid-3">
        <Field label="Выходов на практику" hint={att.hasManual ? `По табелю: ${att.tabyel} дн.` : `Авто: ${autoDays} раб. дн.`}>
          <input
            class="input"
            data-vfield="attendDays"
            type="number"
            min={0}
            placeholder={String(autoDays)}
            value={value.attendDays ?? ''}
            onInput={(e) => {
              const raw = (e.currentTarget as HTMLInputElement).value;
              onChange({ attendDays: raw === '' ? null : Math.max(0, Number(raw)) });
            }}
          />
        </Field>
        <Field label="Пропущено дней">
          <input class="input" data-vfield="missedDays" type="number" min={0} value={value.missedDays} onInput={(e) => onChange({ missedDays: Math.max(0, Number(text(e)) || 0) })} />
        </Field>
        <Field label="Без уважительной причины" hint="Из числа пропущенных дней.">
          <input class="input" data-vfield="missedDisrespect" type="number" min={0} value={value.missedDisrespect} onInput={(e) => onChange({ missedDisrespect: Math.max(0, Number(text(e)) || 0) })} />
        </Field>
      </div>
      {att.mismatch ? (
        <div class="sync-warn" role="status">
          <Icon name="alert" size={16} />
          <span>
            В характеристике указано <b>{value.attendDays}</b> дн., по табелю — <b>{att.tabyel}</b> дн. При ручных отметках в документе используется итог табеля.
          </span>
          <button class="btn btn--soft btn--sm" type="button" onClick={() => onChange({ attendDays: att.tabyel })}>
            <Icon name="refresh" size={14} /> Пересчитать по табелю
          </button>
        </div>
      ) : att.hasManual ? (
        <p class="mini-note tabyel-sync-note">Итог берётся из табеля: <b>{att.tabyel} дн.</b>{value.attendDays != null ? ' — значение в поле совпадает.' : ''}</p>
      ) : null}
      <div class="grid-2">
        <Field label="Программа практики">
          <select class="input" data-vfield="programDone" value={value.programDone ? 'done' : 'not'} onChange={(e) => onChange({ programDone: text(e) === 'done' })}>
            <option value="done">выполнил(а) полностью</option>
            <option value="not">не выполнил(а)</option>
          </select>
        </Field>
        <Field label="Оценка">
          <select class="input" data-vfield="grade" value={value.grade || ' '} onChange={(e) => onChange({ grade: text(e).trim() })}>
            <option value=" ">{' '}</option>
            {CHAR_GRADE_OPTIONS.map((g) => (
              <option value={g} key={g}>{g}</option>
            ))}
            {value.grade && !CHAR_GRADE_OPTIONS.includes(value.grade) ? <option value={value.grade}>{value.grade}</option> : null}
          </select>
        </Field>
        <Field label="Замечания по трудовой дисциплине">
          <select class="input" data-vfield="disciplineRemark" value={value.disciplineRemark ? 'has' : 'none'} onChange={(e) => onChange({ disciplineRemark: text(e) === 'has' })}>
            <option value="none">не имеет</option>
            <option value="has">имеет</option>
          </select>
        </Field>
        <Field label="Замечания по технике безопасности">
          <select class="input" data-vfield="safetyRemark" value={value.safetyRemark ? 'has' : 'none'} onChange={(e) => onChange({ safetyRemark: text(e) === 'has' })}>
            <option value="none">не имеет</option>
            <option value="has">имеет</option>
          </select>
        </Field>
        <Field label="Поощрения, высказывания" class="span-2">
          <input class="input" data-vfield="incentives" value={value.incentives} placeholder="например, благодарность за ответственное отношение" onInput={(e) => onChange({ incentives: text(e) })} />
        </Field>
      </div>
      {gh ? (
        <div class="grade-avg" role="note">
          <span>
            <Icon name="sparkle" size={15} /> Средний балл по аттестационному листу: <b>{gh.avgText}</b> → {gh.word} ({gh.short})
          </span>
          <button
            class="btn btn--soft btn--sm"
            type="button"
            disabled={value.grade === gh.word}
            onClick={() => onChange({ grade: gh.word })}
          >
            <Icon name={value.grade === gh.word ? 'check' : 'copy'} size={14} /> {value.grade === gh.word ? 'Уже выбрано' : 'Подставить оценку'}
          </button>
        </div>
      ) : null}
      <Field label="Особые показатели и характеристики" hint="Свободный текст; пустая строка разделяет абзацы." class="field-top">
        <textarea class="input" data-vfield="special" rows={4} value={value.special} placeholder="Выполняет задания вовремя, ответственный." onInput={(e) => onChange({ special: (e.currentTarget as HTMLTextAreaElement).value })} />
      </Field>
    </>
  );
}

// ── поля практики (общие для потока) ────────────────────────────────────────

export function FlowEditor(props: {
  flow: Flow;
  onFlow: (patch: Partial<Flow>) => void;
  onApplyOrgToAll?: () => void;
  orgDefaults?: boolean;
}) {
  const { flow, onFlow } = props;
  const [manual, setManual] = useState(false);
  const issues = validateFlow(flow).filter((i) => i.level === 'error');
  const fieldErr = (name: string) => issues.find((i) => i.field === name)?.message;
  const org: Organization = flow.organization;
  const patchOrg = (p: Partial<Organization>) => onFlow({ organization: { ...org, ...p } });
  const programs = allPrograms();
  const program = findSpecialtyProgram(flow.specialtyCode, flow.specialtyName);
  const programYears = program ? [...new Set(program.years.map((y) => y.year))].sort((a, b) => b - a) : [];
  const yearOptions = flow.admissionYear && !programYears.includes(flow.admissionYear) ? [flow.admissionYear, ...programYears] : programYears;
  const yearModules = program && flow.admissionYear != null ? getProgramModules(flow.specialtyCode, flow.admissionYear, flow.specialtyName) : [];
  const selectedModule = program && flow.admissionYear != null
    ? findProgramModule(flow.specialtyCode, flow.admissionYear, flow.pmCode, flow.specialtyName)
    : null;
  const practices = selectedModule?.practices || [];
  const selectedPractice = findPracticeForModule(selectedModule, flow.practiceName, flow.kind);
  const pkTotal = selectedPractice ? [...(selectedPractice.pk || []), ...(selectedPractice.dpk || [])].length : 0;
  const okTotal = selectedPractice ? (selectedPractice.ok || []).length : 0;
  const chooseYear = (raw: string) => {
    const y = raw ? Number(raw) : undefined;
    if (!y || !program) {
      onFlow({ admissionYear: y || undefined });
      return;
    }
    const mods = getProgramModules(flow.specialtyCode, y, flow.specialtyName);
    const m = mods.find((x) => normalizePmCode(x.code) === normalizePmCode(flow.pmCode)) || mods[0];
    if (!m) {
      onFlow({ admissionYear: y });
      return;
    }
    const p = findPracticeForModule(m, flow.practiceName, flow.kind) || m.practices[0];
    onFlow({
      admissionYear: y,
      pmCode: m.code,
      pmName: m.name,
      ...(p ? { practiceName: p.name, ...(p.kind ? { kind: p.kind } : {}), ...(p.hours ? { hours: p.hours } : {}) } : {}),
    });
  };
  const chooseModule = (code: string) => {
    const m = yearModules.find((x) => normalizePmCode(x.code) === normalizePmCode(code));
    if (!m) return;
    const p = findPracticeForModule(m, flow.practiceName, flow.kind) || m.practices[0];
    onFlow({
      pmCode: m.code,
      pmName: m.name,
      ...(p ? { practiceName: p.name, ...(p.kind ? { kind: p.kind } : {}), ...(p.hours ? { hours: p.hours } : {}) } : {}),
    });
  };
  const choosePractice = (name: string) => {
    const p = practices.find((x) => x.name === name);
    if (!p) return;
    onFlow({
      practiceName: p.name,
      ...(p.kind ? { kind: p.kind } : {}),
      ...(p.hours ? { hours: p.hours } : {}),
    });
  };
  const chooseKind = (kind: PracticeKind) => {
    const p = practices.find((x) => x.kind === kind) || (practices.length === 1 ? practices[0] : null);
    onFlow({
      kind,
      ...(p ? { practiceName: p.name, ...(p.hours ? { hours: p.hours } : {}) } : { practiceName: '' }),
    });
  };
  const chooseProgram = (code: string) => {
    const p = programs.find((x) => x.specialtyCode === code || x.specialtyName === code);
    if (!p) return;
    const years = [...new Set(p.years.map((y) => y.year))].sort((a, b) => b - a);
    const y = years[0];
    if (!y) return;
    const mods = getProgramModules(p.specialtyCode, y, p.specialtyName);
    const m = mods[0];
    const pr = m?.practices[0];
    onFlow({
      specialtyCode: p.specialtyCode,
      specialtyName: p.specialtyName,
      admissionYear: y,
      pmCode: m?.code || '',
      pmName: m?.name || '',
      practiceName: pr?.name || '',
      ...(pr?.kind ? { kind: pr.kind } : {}),
      ...(pr?.hours ? { hours: pr.hours } : {}),
    });
  };
  return (
    <>
      <div class="grid-3">
        <Field label="Вид практики" class="span-2">
          <select class="input" value={flow.kind} onChange={(e) => chooseKind(text(e) as PracticeKind)}>
            <option value="учебная">Учебная практика</option>
            <option value="производственная">Производственная практика</option>
            <option value="преддипломная">Производственная практика (преддипломная)</option>
          </select>
        </Field>
        <Field label="Группа" req error={fieldErr('group')}>
          <input class="input" data-vfield="group" value={flow.group} placeholder="СА292" onInput={(e) => onFlow({ group: text(e) })} />
        </Field>
        <Field label="Курс" error={fieldErr('course')}>
          <input class="input" data-vfield="course" value={flow.course} placeholder="2" onInput={(e) => onFlow({ course: text(e) })} />
        </Field>
        <Field label="Период: с" req error={fieldErr('periodFrom')}>
          <input class="input" data-vfield="periodFrom" type="date" value={flow.periodFrom} onInput={(e) => onFlow({ periodFrom: text(e) })} />
        </Field>
        <Field label="Период: по" req error={fieldErr('periodTo')}>
          <input class="input" data-vfield="periodTo" type="date" value={flow.periodTo} onInput={(e) => onFlow({ periodTo: text(e) })} />
        </Field>
        <Field label="Объём часов" error={fieldErr('hours')}>
          <input class="input" data-vfield="hours" type="number" min={0} value={flow.hours} onInput={(e) => onFlow({ hours: Math.max(0, Number(text(e)) || 0) })} />
        </Field>

        {!manual ? (
          <>
            <Field
              label="Специальность / профессия"
              class="span-3"
              error={fieldErr('specialty')}
              hint="Готовая выборка: специальность → год поступления → ПМ → практика. ОК, ПК и ДПК подставятся в аттестационный лист автоматически."
            >
              <select
                class="input"
                data-vfield="specialty"
                value={program?.specialtyCode || ''}
                onChange={(e) => chooseProgram(text(e))}
              >
                {!program ? <option value="">— выберите специальность из справочника —</option> : null}
                {programs.map((p) => (
                  <option value={p.specialtyCode}>{p.specialtyCode} · {p.specialtyName}</option>
                ))}
              </select>
            </Field>
            {program ? (
              <>
                <Field label="Год поступления" error={fieldErr('admissionYear')}>
                  <select class="input" data-vfield="admissionYear" value={flow.admissionYear != null ? String(flow.admissionYear) : ''} onChange={(e) => chooseYear(text(e))}>
                    {flow.admissionYear == null ? <option value="">— выберите год —</option> : null}
                    {yearOptions.map((y) => (
                      <option value={String(y)}>{y} год набора</option>
                    ))}
                  </select>
                </Field>
                <Field
                  label="Профессиональный модуль"
                  class="span-2"
                  error={fieldErr('pm')}
                  hint={yearModules.length ? undefined : `Для ${flow.admissionYear ?? '—'} года набора модули не заданы — загрузите JSON в «Настройки → Программы по годам набора».`}
                >
                  <select
                    class="input"
                    data-vfield="pm"
                    value={selectedModule?.code || flow.pmCode || ''}
                    disabled={!yearModules.length}
                    onChange={(e) => chooseModule(text(e))}
                  >
                    {!yearModules.length ? (
                      <option value="">Нет модулей для года набора</option>
                    ) : !selectedModule ? (
                      <option value="">— выберите модуль —</option>
                    ) : null}
                    {yearModules.map((m) => (
                      <option value={m.code}>{m.code} · {m.name}{m.hours ? ` (${m.hours} ч)` : ''}</option>
                    ))}
                  </select>
                </Field>
                {practices.length ? (
                  <Field
                    label="Практика модуля"
                    class="span-3"
                    hint={selectedPractice ? `ОК: ${okTotal} · ПК и ДПК: ${pkTotal}` : 'Выберите практику — набор ОК/ПК/ДПК подставится в аттестационный лист.'}
                  >
                    <select
                      class="input"
                      data-vfield="practiceName"
                      value={selectedPractice?.name || flow.practiceName || ''}
                      onChange={(e) => choosePractice(text(e))}
                    >
                      {!selectedPractice && !flow.practiceName ? <option value="">— выберите практику —</option> : null}
                      {selectedPractice?.name && !practices.some((p) => p.name === selectedPractice.name) ? <option value={selectedPractice.name}>{selectedPractice.name}</option> : null}
                      {practices.map((p) => (
                        <option value={p.name}>{p.code ? `${p.code} · ` : ''}{p.name}{p.hours ? ` (${p.hours} ч)` : ''}</option>
                      ))}
                    </select>
                  </Field>
                ) : null}
                {selectedModule && !selectedPractice ? (
                  <p class="mini-note span-3">В модуле {selectedModule.code} {selectedModule.name} не найдено ни одной практики с набором компетенций — проверьте JSON программы.</p>
                ) : null}
              </>
            ) : (
              <p class="mini-note span-3">
                Выберите специальность из справочника выше или нажмите «Прописать вручную».
              </p>
            )}
          </>
        ) : (
          <>
            <Field label="Код специальности" error={fieldErr('specialty')}>
              <input class="input" data-vfield="specialty" value={flow.specialtyCode} placeholder="09.02.06" onInput={(e) => onFlow({ specialtyCode: text(e) })} />
            </Field>
            <Field label="Код модуля" error={fieldErr('pm')}>
              <input class="input" data-vfield="pm" value={flow.pmCode} placeholder="ПМ.01" onInput={(e) => onFlow({ pmCode: text(e) })} />
            </Field>
            <Field label="Специальность / профессия" class="span-3" error={fieldErr('specialty')}>
              <input class="input" data-vfield="specialtyName" value={flow.specialtyName} placeholder="Сетевое и системное администрирование" onInput={(e) => onFlow({ specialtyName: text(e) })} />
            </Field>
            <Field label="Профессиональный модуль" class="span-3" error={fieldErr('pm')}>
              <input class="input" data-vfield="pmName" value={flow.pmName} placeholder="Настройка сетевой инфраструктуры" onInput={(e) => onFlow({ pmName: text(e) })} />
            </Field>
          </>
        )}

        <div class="table-actions span-3" style={{ marginTop: '-4px' }}>
          <button class="btn btn--soft btn--sm" type="button" onClick={() => setManual(!manual)}>
            <Icon name="refresh" size={15} /> {manual ? 'Выбрать из справочника' : 'Прописать вручную'}
          </button>
          {!manual && program ? (
            <span class="bulk-hint">Заготовки уже в полях: выберите год, ПМ и практику из списков.</span>
          ) : null}
        </div>

        <Field label="Руководитель практики от образовательной организации" class="span-3" error={fieldErr('collegeSupervisor')}>
          <input class="input" data-vfield="collegeSupervisor" value={flow.collegeSupervisor} placeholder="Иванов И. И." onInput={(e) => onFlow({ collegeSupervisor: text(e) })} />
        </Field>
      </div>

      {props.orgDefaults ? (
        <>
          <div class="subhead">Организация по умолчанию</div>
          <p class="mini-note" style={{ marginBottom: '10px' }}>
            Подставляется новым студентам. Для каждого студента организацию можно изменить отдельно.
          </p>
          <div class="grid-2">
            <Field label="Наименование организации" class="span-2">
              <input class="input" value={org.name} placeholder="ООО «Ромашка»" onInput={(e) => patchOrg({ name: text(e) })} />
            </Field>
            <Field label="Юридический адрес" class="span-2">
              <input class="input" value={org.address} placeholder="г. Москва, ул. Примерная, д. 1" onInput={(e) => patchOrg({ address: text(e) })} />
            </Field>
            <Field label="Руководитель от организации">
              <input class="input" value={org.supervisor} placeholder="Петров П. П." onInput={(e) => patchOrg({ supervisor: text(e) })} />
            </Field>
            <Field label="Должность">
              <input class="input" value={org.position} placeholder="практикант, техник" onInput={(e) => patchOrg({ position: text(e) })} />
            </Field>
          </div>
          {props.onApplyOrgToAll ? (
            <div class="table-actions">
              <button class="btn btn--soft btn--sm" type="button" onClick={props.onApplyOrgToAll}>
                <Icon name="refresh" size={15} /> Применить организацию ко всем студентам
              </button>
            </div>
          ) : null}
        </>
      ) : null}
    </>
  );
}

// ── редактор студента ───────────────────────────────────────────────────────

export type StudentPatch = Partial<StudentRecord> | ((s: StudentRecord) => Partial<StudentRecord>);

export function StudentEditor(props: {
  flow: Flow;
  student: StudentRecord;
  role: Role;
  onChange: (patch: StudentPatch) => void;
  /** С какого номера начинать нумерацию карточек (по умолчанию 01). */
  offset?: number;
  allStudents?: StudentRecord[];
  onStudentsChange?: (updater: (students: StudentRecord[]) => StudentRecord[]) => void;
  onToast?: (text: string, kind?: 'error') => void;
}) {
  const { flow, student, onChange } = props;
  const issues = validateStudent(flow, student).filter((i) => i.level === 'error');
  const fieldErr = (name: string) => issues.find((i) => i.field === name)?.message;
  const org = student.organization;
  const patchOrg = (p: Partial<Organization>) => onChange((s) => ({ organization: { ...s.organization, ...p } }));
  const no = (n: number) => String(n + (props.offset || 0)).padStart(2, '0');

  return (
    <div class="student-editor">
      <SectionCard
        no={no(1)}
        id="sec-person"
        title="Обучающийся"
        desc="ФИО и место прохождения практики — из этих полей собираются шапки всех документов."
      >
        <div class="grid-2">
          <Field label="ФИО обучающегося" req error={fieldErr('fio')} class="span-2" hint="В именительном падеже: Иванов Иван Иванович. Падежи подставятся сами.">
            <input class="input" data-vfield="fio" value={student.fio} placeholder="Иванов Иван Иванович" onInput={(e) => onChange({ fio: text(e) })} />
          </Field>
          <Field label="Организация" class="span-2" error={fieldErr('orgName')}>
            <input class="input" data-vfield="orgName" value={org.name} placeholder="ООО «Ромашка»" onInput={(e) => patchOrg({ name: text(e) })} />
          </Field>
          <Field label="Юридический адрес" class="span-2">
            <input class="input" data-vfield="orgAddress" value={org.address} placeholder="г. Москва, ул. Примерная, д. 1" onInput={(e) => patchOrg({ address: text(e) })} />
          </Field>
          <Field label="Руководитель от организации" error={fieldErr('orgSupervisor')}>
            <input class="input" data-vfield="orgSupervisor" value={org.supervisor} placeholder="Петров П. П." onInput={(e) => patchOrg({ supervisor: text(e) })} />
          </Field>
          <Field label="Должность">
            <input class="input" value={org.position} placeholder="практикант, техник" onInput={(e) => patchOrg({ position: text(e) })} />
          </Field>
        </div>
      </SectionCard>

      <SectionCard
        no={no(2)}
        id="sec-assignment"
        title="Индивидуальное задание"
        desc="Тема, краткое содержание и календарный план. Даты можно распределить по рабочим дням автоматически."
      >
        <div class="grid-2">
          <Field label="Тема индивидуального задания" class="span-2">
            <input class="input" data-vfield="topic" value={student.topic} placeholder="Например: тестирование отказоустойчивости сети" onInput={(e) => onChange({ topic: text(e) })} />
          </Field>
          <Field label="Краткое содержание" class="span-2" hint="2–4 предложения: что рассматривается и что делается.">
            <textarea class="input" data-vfield="summary" rows={3} value={student.summary} placeholder="В отчёте рассматриваются…" onInput={(e) => onChange({ summary: (e.currentTarget as HTMLTextAreaElement).value })} />
          </Field>
        </div>
        <div class="subhead">Календарный план проведения практики</div>
        <ScheduleEditor flow={flow} items={student.schedule} onChange={(schedule) => onChange({ schedule })} />
      </SectionCard>

      <SectionCard
        no={no(3)}
        id="sec-diary"
        title="Дневник практики"
        desc="Работы по датам и оценка. Кнопка «Собрать из задания» переносит пункты календарного плана."
      >
        <DiaryEditor flow={flow} items={student.diary} schedule={student.schedule} onChange={onChange} />
        <div class="grid-2" style={{ marginTop: '14px' }}>
          <Field label="Дата инструктажа" hint={flow.periodFrom ? `По умолчанию — начало практики (${flow.periodFrom.split('-').reverse().join('.')}).` : 'По умолчанию — дата начала практики.'}>
            <input class="input" type="date" value={student.briefingDate || flow.periodFrom} onInput={(e) => onChange({ briefingDate: text(e) })} />
          </Field>
        </div>
      </SectionCard>

      <SectionCard
        no={no(4)}
        id="sec-tabyel"
        title="Табель практики"
        desc="Отметки по дням месяца: X, V, + — отработано; -, Н — пропуск; БЛ — больничный; Э — электронное обучение."
      >
        <TabyelEditor
          flow={flow}
          student={student}
          students={props.allStudents}
          onStudents={props.onStudentsChange}
          onToast={props.onToast}
          onChange={onChange}
        />
      </SectionCard>

      <SectionCard
        no={no(5)}
        id="sec-attestation"
        title="Аттестационный лист"
        desc="Оценки профессиональных (ПК и ДПК) и общих компетенций от 2 до 5. Перечень подгружается по выбранному году набора, модулю и практике; средний балл считается автоматически."
      >
        <GradesEditor
          flow={flow}
          student={student}
          onChangePk={(pkGrades) => onChange({ pkGrades })}
          onChangeOk={(okGrades) => onChange({ okGrades })}
        />
      </SectionCard>

      <SectionCard
        no={no(6)}
        id="sec-characteristic"
        title="Характеристика"
        desc="Выходы и пропуски, оценка, замечания и особые показатели."
      >
        <CharacteristicEditor flow={flow} student={student} value={student.characteristic} onChange={(p) => onChange((s) => ({ characteristic: { ...s.characteristic, ...p } }))} />
      </SectionCard>
    </div>
  );
}

export { periodDot, fmtRange };
