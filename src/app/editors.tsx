import { useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import type { Characteristic, DiaryItem, Flow, Organization, PracticeKind, Role, ScheduleItem, StudentRecord } from '../core/types';
import { getCompetenceSet } from '../core/competencies';
import { countWorkdays, fmtRange, periodDot } from '../core/dates';
import { diaryFromSchedule, distributeSchedule, emptyDiaryItem, emptyScheduleItem } from '../core/plan';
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
      <div class="table-wrap">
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
                <td>
                  <textarea
                    class="input"
                    rows={1}
                    value={it.work}
                    placeholder="Что делаем на этом этапе"
                    onInput={(e) => patch(it.id, { work: (e.currentTarget as HTMLTextAreaElement).value })}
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
                  <button class="row-del" type="button" aria-label="Удалить пункт" onClick={() => onChange((s) => ({ diary: s.diary.filter((x) => x.id !== it.id) }))}>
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
        {periodOk ? <span class="mini-note">Рабочих дней в периоде: {countWorkdays(flow.periodFrom, flow.periodTo)}.</span> : <span class="mini-note">Укажите период практики, чтобы распределить даты автоматически.</span>}
      </div>
    </>
  );
}

// ── дневник ─────────────────────────────────────────────────────────────────

function DiaryEditor(props: { flow: Flow; items: DiaryItem[]; schedule: ScheduleItem[]; onChange: (updater: (s: StudentRecord) => Partial<StudentRecord>) => void }) {
  const { items, onChange } = props;
  const patch = (id: string, p: Partial<DiaryItem>) => onChange((s) => ({ diary: s.diary.map((it) => (it.id === id ? { ...it, ...p } : it)) }));
  const fromPlan = () => onChange((s) => ({ diary: diaryFromSchedule(s.schedule, s.diary.map((d) => ({ ...d }))) }));
  return (
    <>
      <div class="table-wrap">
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
                <td>
                  <textarea
                    class="input"
                    rows={1}
                    value={it.work}
                    placeholder="Содержание работы"
                    onInput={(e) => patch(it.id, { work: (e.currentTarget as HTMLTextAreaElement).value })}
                  />
                </td>
                <td class="grade">
                  <input class="input" value={it.grade} placeholder="5" aria-label="Оценка" onInput={(e) => patch(it.id, { grade: text(e) })} />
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
        <span class="mini-note">Даты в дневнике можно поправить вручную.</span>
      </div>
    </>
  );
}

// ── оценки ──────────────────────────────────────────────────────────────────

function gradeSelect(value: number | null | undefined, onChange: (v: number | null) => void, label: string) {
  return (
    <select
      class="input input--sm"
      aria-label={label}
      value={value == null ? '' : String(value)}
      onChange={(e) => {
        const v = (e.currentTarget as HTMLSelectElement).value;
        onChange(v === '' ? null : Number(v));
      }}
    >
      <option value="">—</option>
      <option value="5">5</option>
      <option value="4">4</option>
      <option value="3">3</option>
      <option value="2">2</option>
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
  const set = getCompetenceSet(flow.specialtyCode, flow.pmCode);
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
  return (
    <>
      {set.pk.length > 0 ? (
        <div class="grades-table">
          <div class="g-sub">Профессиональные компетенции</div>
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
        <p class="mini-note">Для специальности {flow.specialtyCode} и модуля {flow.pmCode} перечень ПК пока не загружен — заполните оценки ОК, ПК добавим в справочник.</p>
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
        <b>{avg == null ? '—' : (Math.round(avg * 100) / 100).toFixed(2).replace('.', ',').replace(/,00$/, '')}</b>
      </div>
    </>
  );
}

// ── характеристика ──────────────────────────────────────────────────────────

function CharacteristicEditor(props: { flow: Flow; value: Characteristic; onChange: (patch: Partial<Characteristic>) => void }) {
  const { flow, value, onChange } = props;
  const autoDays = countWorkdays(flow.periodFrom, flow.periodTo);
  return (
    <>
      <div class="grid-3">
        <Field label="Выходов на практику" hint={`Авто: ${autoDays} раб. дн.`}>
          <input
            class="input"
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
          <input class="input" type="number" min={0} value={value.missedDays} onInput={(e) => onChange({ missedDays: Math.max(0, Number(text(e)) || 0) })} />
        </Field>
        <Field label="Из них без уважительной причины">
          <input class="input" type="number" min={0} value={value.missedDisrespect} onInput={(e) => onChange({ missedDisrespect: Math.max(0, Number(text(e)) || 0) })} />
        </Field>
        <Field label="Программа практики">
          <select class="input" value={value.programDone ? 'done' : 'not'} onChange={(e) => onChange({ programDone: text(e) === 'done' })}>
            <option value="done">выполнил(а) полностью</option>
            <option value="not">не выполнил(а)</option>
          </select>
        </Field>
        <Field label="Оценка" hint="Например: отлично, хорошо, 5">
          <input class="input" list="grade-opts" value={value.grade} placeholder="отлично" onInput={(e) => onChange({ grade: text(e) })} />
        </Field>
        <Field label="Замечания по трудовой дисциплине">
          <select class="input" value={value.disciplineRemark ? 'has' : 'none'} onChange={(e) => onChange({ disciplineRemark: text(e) === 'has' })}>
            <option value="none">не имеет</option>
            <option value="has">имеет</option>
          </select>
        </Field>
        <Field label="Замечания по технике безопасности">
          <select class="input" value={value.safetyRemark ? 'has' : 'none'} onChange={(e) => onChange({ safetyRemark: text(e) === 'has' })}>
            <option value="none">не имеет</option>
            <option value="has">имеет</option>
          </select>
        </Field>
        <Field label="Поощрения, высказывания" class="span-2" hint="Оставьте пустым, если поощрений нет.">
          <input class="input" value={value.incentives} placeholder="например, благодарность за ответственное отношение" onInput={(e) => onChange({ incentives: text(e) })} />
        </Field>
      </div>
      <Field label="Особые показатели и характеристики" hint="Свободный текст; пустая строка разделяет абзацы." class="field-top">
        <textarea class="input" rows={4} value={value.special} placeholder="Выполняет задания вовремя, ответственный." onInput={(e) => onChange({ special: (e.currentTarget as HTMLTextAreaElement).value })} />
      </Field>
      <datalist id="grade-opts">
        <option value="отлично" />
        <option value="хорошо" />
        <option value="удовлетворительно" />
        <option value="неудовлетворительно" />
        <option value="зачтено" />
        <option value="5 (отлично)" />
        <option value="4 (хорошо)" />
        <option value="3 (удовлетворительно)" />
      </datalist>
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
  const issues = validateFlow(flow).filter((i) => i.level === 'error');
  const fieldErr = (name: string) => issues.find((i) => i.field === name)?.message;
  const org: Organization = flow.organization;
  const patchOrg = (p: Partial<Organization>) => onFlow({ organization: { ...org, ...p } });
  return (
    <>
      <div class="grid-3">
        <Field label="Вид практики">
          <select class="input" value={flow.kind} onChange={(e) => onFlow({ kind: text(e) as PracticeKind })}>
            <option value="учебная">Учебная практика</option>
            <option value="производственная">Производственная практика</option>
            <option value="преддипломная">Производственная практика (преддипломная)</option>
          </select>
        </Field>
        <Field label="Группа" req error={fieldErr('group')}>
          <input class="input" value={flow.group} placeholder="СА292" onInput={(e) => onFlow({ group: text(e) })} />
        </Field>
        <Field label="Курс" error={fieldErr('course')}>
          <input class="input" value={flow.course} placeholder="2" onInput={(e) => onFlow({ course: text(e) })} />
        </Field>
        <Field label="Период: с" req error={fieldErr('periodFrom')}>
          <input class="input" type="date" value={flow.periodFrom} onInput={(e) => onFlow({ periodFrom: text(e) })} />
        </Field>
        <Field label="Период: по" req error={fieldErr('periodTo')}>
          <input class="input" type="date" value={flow.periodTo} onInput={(e) => onFlow({ periodTo: text(e) })} />
        </Field>
        <Field label="Объём часов" error={fieldErr('hours')}>
          <input class="input" type="number" min={0} value={flow.hours} onInput={(e) => onFlow({ hours: Math.max(0, Number(text(e)) || 0) })} />
        </Field>
        <Field label="Код специальности" error={fieldErr('specialty')}>
          <input class="input" value={flow.specialtyCode} placeholder="09.02.06" onInput={(e) => onFlow({ specialtyCode: text(e) })} />
        </Field>
        <Field label="Специальность / профессия" class="span-2" error={fieldErr('specialty')}>
          <input class="input" value={flow.specialtyName} placeholder="Сетевое и системное администрирование" onInput={(e) => onFlow({ specialtyName: text(e) })} />
        </Field>
        <Field label="Код модуля" error={fieldErr('pm')}>
          <input class="input" value={flow.pmCode} placeholder="ПМ.01" onInput={(e) => onFlow({ pmCode: text(e) })} />
        </Field>
        <Field label="Профессиональный модуль" class="span-2" error={fieldErr('pm')}>
          <input class="input" value={flow.pmName} placeholder="Настройка сетевой инфраструктуры" onInput={(e) => onFlow({ pmName: text(e) })} />
        </Field>
        <Field label="Руководитель практики от образовательной организации" class="span-2" error={fieldErr('collegeSupervisor')}>
          <input class="input" value={flow.collegeSupervisor} placeholder="Иванов И. И." onInput={(e) => onFlow({ collegeSupervisor: text(e) })} />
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
            <Field label="Должность" hint="Например: практикант, техник">
              <input class="input" value={org.position} placeholder="практикант" onInput={(e) => patchOrg({ position: text(e) })} />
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
        title="Обучающийся"
        desc="ФИО и место прохождения практики — из этих полей собираются шапки всех документов."
      >
        <div class="grid-2">
          <Field label="ФИО обучающегося" req error={fieldErr('fio')} class="span-2" hint="В именительном падеже: Иванов Иван Иванович. Падежи подставятся сами.">
            <input class="input" value={student.fio} placeholder="Иванов Иван Иванович" onInput={(e) => onChange({ fio: text(e) })} />
          </Field>
          <Field label="Организация" class="span-2" error={fieldErr('orgName')}>
            <input class="input" value={org.name} placeholder="ООО «Ромашка»" onInput={(e) => patchOrg({ name: text(e) })} />
          </Field>
          <Field label="Юридический адрес" class="span-2">
            <input class="input" value={org.address} placeholder="г. Москва, ул. Примерная, д. 1" onInput={(e) => patchOrg({ address: text(e) })} />
          </Field>
          <Field label="Руководитель от организации" error={fieldErr('orgSupervisor')}>
            <input class="input" value={org.supervisor} placeholder="Петров П. П." onInput={(e) => patchOrg({ supervisor: text(e) })} />
          </Field>
          <Field label="Должность" hint="Например: практикант, техник">
            <input class="input" value={org.position} placeholder="практикант" onInput={(e) => patchOrg({ position: text(e) })} />
          </Field>
        </div>
      </SectionCard>

      <SectionCard
        no={no(2)}
        title="Индивидуальное задание"
        desc="Тема, краткое содержание и календарный план. Даты можно распределить по рабочим дням автоматически."
      >
        <div class="grid-2">
          <Field label="Тема индивидуального задания" class="span-2">
            <input class="input" value={student.topic} placeholder="Например: тестирование отказоустойчивости сети" onInput={(e) => onChange({ topic: text(e) })} />
          </Field>
          <Field label="Краткое содержание" class="span-2" hint="2–4 предложения: что рассматривается и что делается.">
            <textarea class="input" rows={3} value={student.summary} placeholder="В отчёте рассматриваются…" onInput={(e) => onChange({ summary: (e.currentTarget as HTMLTextAreaElement).value })} />
          </Field>
        </div>
        <div class="subhead">Календарный план проведения практики</div>
        <ScheduleEditor flow={flow} items={student.schedule} onChange={(schedule) => onChange({ schedule })} />
      </SectionCard>

      <SectionCard
        no={no(3)}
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
        title="Аттестационный лист"
        desc="Оценки профессиональных и общих компетенций от 2 до 5. Средний балл считается автоматически."
      >
        <GradesEditor
          flow={flow}
          student={student}
          onChangePk={(pkGrades) => onChange({ pkGrades })}
          onChangeOk={(okGrades) => onChange({ okGrades })}
        />
        <label class="check-toggle">
          <input type="checkbox" checked={student.onReview} onChange={(e) => onChange({ onReview: (e.currentTarget as HTMLInputElement).checked })} />
          <span>
            <b>Пометить как «на проверку»</b>
            <small>В аттестационном листе и характеристике появится строка «Заполнено студентом — на проверку руководителю практики».</small>
          </span>
        </label>
      </SectionCard>

      <SectionCard
        no={no(5)}
        title="Характеристика"
        desc="Выходы и пропуски, оценка, замечания и особые показатели."
      >
        <CharacteristicEditor flow={flow} value={student.characteristic} onChange={(p) => onChange((s) => ({ characteristic: { ...s.characteristic, ...p } }))} />
      </SectionCard>
    </div>
  );
}

export { periodDot, fmtRange };
