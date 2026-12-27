import type { ComponentChildren } from 'preact';
import type { ProjectState, StudentRecord } from '../core/types';
import {
  diaryKindPhrase,
  fmtLong,
  fmtRange,
  kindAccusative,
  kindGenitive,
  periodDot,
  periodLong,
  yearOf,
  monthTitle,
} from '../core/dates';
import { declineFioGenitive, genderOf } from '../core/fio';
import { getCompetenceSet } from '../core/competencies';
import { attendanceInfo, buildTabyelModel } from '../core/xlsx/tabyel';

interface PreviewProps {
  file: ProjectState;
  student: StudentRecord;
}

function DocCollegeHeader() {
  return (
    <div class="doc-college">
      <p>ДЕПАРТАМЕНТ ОБРАЗОВАНИЯ И НАУКИ ГОРОДА МОСКВЫ ГОСУДАРСТВЕННОЕ БЮДЖЕТНОЕ ПРОФЕССИОНАЛЬНОЕ ОБРАЗОВАТЕЛЬНОЕ УЧРЕЖДЕНИЕ ГОРОДА МОСКВЫ</p>
      <p class="doc-college-big">«КОЛЛЕДЖ АВТОМАТИЗАЦИИ И ИНФОРМАЦИОННЫХ</p>
      <p class="doc-college-big">ТЕХНОЛОГИЙ № 20»</p>
    </div>
  );
}

function U(props: { children: ComponentChildren; on?: boolean }) {
  return props.on === false ? <span>{props.children}</span> : <span class="doc-u">{props.children}</span>;
}

function Choice(props: {
  before: string;
  options: { text: string; selected: boolean }[];
}) {
  return (
    <p>
      {props.before}
      {props.options.map((o, i) => (
        <span key={o.text}>
          {i > 0 ? '/' : null}
          <U on={o.selected}>{o.text}</U>
        </span>
      ))}
    </p>
  );
}

function Blank(props: { w?: 'sm' | 'md' | 'lg' }) {
  return <span class={`doc-blank${props.w ? ` doc-blank--${props.w}` : ''}`} />;
}

// ── индивидуальное задание ─────────────────────────────────────────────────

export function AssignmentPreview({ file, student }: PreviewProps) {
  const flow = file.flow;
  const kind = flow.kind;
  const name = student.fio.trim();
  const org = student.organization.name.trim();
  const spec = `${flow.specialtyCode} ${flow.specialtyName}`.trim();
  const pm = `${flow.pmCode} ${flow.pmName}`.trim();
  const plan = student.schedule.filter((s) => s.work.trim() || s.start || s.end);
  const planItems = plan.length ? plan : [{ id: 'empty', work: '', start: '', end: '', days: 1 }];
  const val = (text: string, fallback = '__________________') => (text ? <span class="doc-u">{text}</span> : <span>{fallback}</span>);

  return (
    <div class="doc-sheet">
      <DocCollegeHeader />
      <h1 class="doc-h1">Индивидуальное задание на практику</h1>
      <p class="doc-center doc-mb">
        На <U on={kind === 'учебная'}>учебную</U>/<U on={kind === 'производственная'}>производственную практику</U>/{' '}
        <U on={kind === 'преддипломная'}>производственную практику (преддипломную)</U>
      </p>

      <table class="doc-fields">
        <tbody>
          <tr>
            <td class="doc-num">1.</td>
            <td>
              <div class="doc-fio-line">
                {name ? <span class="doc-u doc-nowrap">{name}</span> : <span class="doc-u">{'_'.repeat(24)}</span>}
                <span class="doc-tail" />
              </div>
              <div class="doc-caption">(ФИО обучающегося)</div>
            </td>
          </tr>
          <tr>
            <td class="doc-num">2.</td>
            <td>Группа {val(flow.group, '__________')} Курс {val(flow.course, '____')}</td>
          </tr>
          <tr>
            <td class="doc-num">3.</td>
            <td>Специальность/профессия {val(spec, '________________________________')}</td>
          </tr>
          <tr>
            <td class="doc-num">4.</td>
            <td>Место прохождения практики (образовательная организация/<br />Организация) {val(org, '________________________________')}</td>
          </tr>
          <tr>
            <td class="doc-num">5.</td>
            <td>
              Вид практики (<U on={kind === 'учебная'}>учебная</U>/ <U on={kind === 'производственная'}>производственная</U>/{' '}
              <U on={kind === 'преддипломная'}>производственная практика (преддипломная)</U>)
            </td>
          </tr>
          <tr>
            <td class="doc-num">6.</td>
            <td>Наименование профессионального модуля {val(pm, '________________________________')}</td>
          </tr>
          <tr>
            <td class="doc-num">7.</td>
            <td>Тема индивидуального задания: {val(student.topic.trim(), '______________________________________')}</td>
          </tr>
          <tr>
            <td class="doc-num">8.</td>
            <td>Краткое содержание: {val(student.summary.trim(), '______________________________________')}</td>
          </tr>
          <tr>
            <td class="doc-num">9.</td>
            <td>Период проведения практики {val(periodDot(flow.periodFrom, flow.periodTo), 'с ____________ по ____________')}</td>
          </tr>
          <tr>
            <td class="doc-num">10.</td>
            <td>Объем часов практики {val(flow.hours ? `${flow.hours} часов` : '', '____ часов')}</td>
          </tr>
          <tr>
            <td class="doc-num">11.</td>
            <td>Календарный план проведения практики</td>
          </tr>
        </tbody>
      </table>

      <table class="doc-table doc-plan">
        <thead>
          <tr>
            <th>№ п/п</th>
            <th>Задание (вид деятельности)</th>
            <th>Календарные сроки</th>
          </tr>
        </thead>
        <tbody>
          {planItems.map((it, i) => (
            <tr key={it.id}>
              <td class="doc-center doc-plan-num">{i + 1}</td>
              <td>{it.work}</td>
              <td class="doc-center">{fmtRange(it.start, it.end)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div class="doc-sign">
        <p>С программой практики ознакомлен:</p>
        <p class="doc-inline-sign">
          Обучающийся <span class="doc-u doc-nowrap">{name || '____________________'}</span> <Blank w="md" />
        </p>
        <p class="doc-captions-row">
          <span>ФИО</span>
          <span>подпись</span>
        </p>
        <p>Дата сдачи отчета по практике <U>{fmtLong(flow.periodTo) || '«____» ______________ 20___ г.'}</U></p>
        <p>Отметка о выполнении: задание <U>выполнено</U> / не выполнено</p>
        <p>Замечания и предложения руководителя практики:</p>
        <p class="doc-rule-line" />
        <p class="doc-rule-line" />
        <p>Руководитель практики от ГБПОУ КАИТ № 20 <span class="doc-u">______________</span> /{flow.collegeSupervisor.trim() || '________________'}/</p>
        <p>Руководитель практики от Организации <span class="doc-u">______________</span> /{student.organization.supervisor.trim() || '________________'}/</p>
      </div>
    </div>
  );
}

// ── дневник практики ───────────────────────────────────────────────────────

export function DiaryPreview({ file, student }: PreviewProps) {
  const flow = file.flow;
  const org = student.organization;
  const orgLine = [org.name, org.address].filter(Boolean).join(', ');
  const phrase = diaryKindPhrase(flow.kind);
  const items = student.diary.filter((d) => d.work.trim() || d.start || d.end);
  const rows = items.length ? items : [{ id: 'empty', work: '', start: '', end: '', grade: '' }];
  const briefingDate = student.briefingDate || flow.periodFrom;
  const declined = declineFioGenitive(student.fio);

  return (
    <>
      <div class="doc-sheet">
        <DocCollegeHeader />
        <h1 class="doc-h1">ДНЕВНИК ПРАКТИКИ</h1>
        <Choice before={phrase.before} options={phrase.options} />
        <p>Профессиональный модуль: {flow.pmCode} {flow.pmName}</p>
        <p>Специальность / профессия: {flow.specialtyCode} {flow.specialtyName}</p>
        <p>Обучающегося {flow.course} курса {flow.group} группы</p>
        <p class="doc-center doc-fio-line doc-fio-line--center">
          <span class="doc-u doc-nowrap">{student.fio.trim() || '________________________________'}</span>
        </p>
        <p class="doc-caption">(ФИО обучающегося)</p>
        <p>Место проведения практики (образовательная организация/ Организация) {orgLine || '________________________________'}</p>
        <p class="doc-caption">(Наименование организации / предприятия, юридический адрес)</p>
        <p>Сроки проведения практики {periodLong(flow.periodFrom, flow.periodTo)}</p>
        <p class="doc-center doc-place">г. Москва</p>
        <p class="doc-center">{yearOf(flow.periodFrom) || yearOf(flow.periodTo) || '____'} г.</p>

        <h2 class="doc-h2 doc-center doc-mt">РАБОТЫ, ВЫПОЛНЯЕМЫЕ ВО ВРЕМЯ ПРАКТИКИ</h2>
        <table class="doc-table">
          <thead>
            <tr>
              <th class="doc-col-num">№ п/п</th>
              <th class="doc-col-date">Дата</th>
              <th>Содержание работы</th>
              <th class="doc-col-date">Оценка работы</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((it, i) => (
              <tr key={it.id}>
                <td class="doc-center">{i + 1}</td>
                <td class="doc-center">{fmtRange(it.start, it.end)}</td>
                <td>{it.work}</td>
                <td class="doc-center">{it.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div class="doc-sign">
          <p>Руководитель практики от ГБПОУ КАИТ № 20 <Blank w="md" />/{flow.collegeSupervisor || '________________'}/</p>
          <p>Руководитель практики от Организации <Blank w="md" />/{org.supervisor || '________________'}/</p>
        </div>
        <p class="doc-note">
          *В качестве приложения к дневнику практики необходимо оформить и предоставить графические, фото-, видеоматериалы,
          наглядные образцы изделий, подтверждающие практический опыт, полученный на практике.
        </p>
      </div>

      <div class="doc-sheet">
        <h2 class="doc-h2 doc-center">ЛИЧНАЯ КАРТОЧКА ИНСТРУКТАЖА ПО БЕЗОПАСНЫМ МЕТОДАМ РАБОТЫ,</h2>
        <h2 class="doc-h2 doc-center doc-mb">ПРОМСАНИТАРИИ И ПРОТИВОПОЖАРНОЙ БЕЗОПАСНОСТИ</h2>
        <p>Инструктаж на рабочем месте <span class="doc-u">{org.name || '________________________________'}</span></p>
        <p class="doc-inline-sign">
          Инструктаж провел <span class="doc-u doc-nowrap">{org.supervisor?.trim() || '____________________'}</span> / <Blank w="md" /> /
        </p>
        <p class="doc-captions-row doc-captions-row--grid">
          <span>(Ф.И.О. представителя от Организации)</span>
          <span>(подпись)</span>
        </p>
        <p>Инструктаж получил и усвоил <span class="doc-u doc-nowrap">{student.fio.trim() || '________________________________'}</span></p>
        <p class="doc-caption">(Ф.И.О. обучающегося)</p>
        <p>Подпись <Blank w="md" /> {fmtLong(briefingDate) || '«___» __________ 20___ г.'}</p>
        <p class="doc-mt">Разрешено допустить к самостоятельной работе обучающегося</p>
        <p class="doc-center doc-fio-line doc-fio-line--center doc-mt-sm">
          <span class="doc-u doc-nowrap">{declined?.trim() || '________________________________'}</span>
        </p>
        <p class="doc-caption">(фамилия, имя, отчество)</p>
        <p class="doc-mt">По профессии/специальности {flow.specialtyCode} {flow.specialtyName}</p>
      </div>
    </>
  );
}

// ── аттестационный лист ─────────────────────────────────────────────────────

export function AttestationPreview({ file, student }: PreviewProps) {
  const flow = file.flow;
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
  const avgText = avg == null ? '' : (Math.round(avg * 100) / 100).toFixed(2).replace('.', ',').replace(/,00$/, '');
  const orgLine = [student.organization.name, student.organization.address].filter(Boolean).join(', ');

  const table = (header: string, items: { code: string; label: string; text: string }[], grades: Record<string, number | null>, withTotal = false) => (
    <table class="doc-table doc-att-table">
      <thead>
        <tr>
          <th>{header}</th>
          <th class="doc-att-score">Уровень освоения (в баллах от 2 до 5)</th>
        </tr>
      </thead>
      <tbody>
        {items.map((c) => (
          <tr key={c.code}>
            <td>{c.label} {c.text}</td>
            <td class="doc-center doc-att-score">{grades[c.code] ?? ''}</td>
          </tr>
        ))}
        {withTotal ? (
          <tr>
            <td class="doc-strong">Итого средний балл:</td>
            <td class="doc-center doc-att-score doc-strong">{avgText}</td>
          </tr>
        ) : null}
      </tbody>
    </table>
  );

  return (
    <div class="doc-sheet">
      <DocCollegeHeader />
      <h1 class="doc-h1 doc-h1--small">
        АТТЕСТАЦИОННЫЙ ЛИСТ ПО ПРАКТИЧЕСКОЙ ПОДГОТОВКЕ В ПРОФИЛЬНОЙ ОРГАНИЗАЦИИ (
        {flow.kind === 'учебная' ? 'УЧЕБНОЙ ПРАКТИКЕ' : flow.kind === 'преддипломная' ? 'ПРЕДДИПЛОМНОЙ ПРАКТИКЕ' : 'ПРОИЗВОДСТВЕННОЙ ПРАКТИКЕ'})
      </h1>
      <p class="doc-u doc-u--plain">{student.fio.trim() || '________________________________'}</p>
      <p>обучающийся по специальности/профессии {flow.specialtyCode} {flow.specialtyName}</p>
      <p>в объеме {flow.hours} час. {periodLong(flow.periodFrom, flow.periodTo)}.</p>
      <p>в организации: {orgLine || '________________________________'}</p>
      <p class="doc-caption">(наименование Предприятия, юридический адрес)</p>
      <div class="doc-mt">{table('Оцениваемые профессиональные компетенции', set.pk, student.pkGrades)}</div>
      <div class="doc-mt">{table('Оцениваемые общие компетенции', set.ok, student.okGrades, true)}</div>
      <div class="doc-sign">
        <p>Руководитель практики от ГБПОУ КАИТ № 20 <Blank w="md" />/{flow.collegeSupervisor || '________________'}/</p>
        <p>Руководитель практики от Организации <Blank w="md" />/{student.organization.supervisor || '________________'}/</p>
      </div>
    </div>
  );
}

// ── характеристика ──────────────────────────────────────────────────────────

export function CharacteristicPreview({ file, student }: PreviewProps) {
  const flow = file.flow;
  const org = student.organization;
  const ch = student.characteristic;
  const female = genderOf(student.fio) === 'f';
  const verb = female ? 'проходила' : 'проходил';
  const doneVerb = female ? 'выполнила' : 'выполнил';
  const notDoneVerb = female ? 'не выполнила' : 'не выполнил';
  const specialLines = (ch.special || '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean);

  return (
    <div class="doc-sheet">
      <DocCollegeHeader />
      <h1 class="doc-h1">ХАРАКТЕРИСТИКА</h1>
      <p class="doc-u doc-u--plain">{student.fio.trim() || '________________________________'}</p>
      <p>
        {verb} {kindAccusative(flow.kind)} практику в {org.name || '________________________________'}, {org.position || 'практикант'}
      </p>
      <p class="doc-caption">(название Организации / подразделения, должность)</p>
      <p class="doc-mt-sm">сроки практики: {periodDot(flow.periodFrom, flow.periodTo)}</p>
      <p>количество выходов на практику {attendanceInfo(flow, student).value} дней.</p>
      <p>пропущено дней {ch.missedDays},</p>
      <p>из них по неуважительной причине {ch.missedDisrespect}</p>
      <Choice
        before="программу практики: "
        options={[
          { text: `${doneVerb} полностью`, selected: ch.programDone },
          { text: notDoneVerb, selected: !ch.programDone },
        ]}
      />
      <p class="doc-caption">(нужное подчеркнуть)</p>
      <p>с оценкой {ch.grade.trim() || '________________'}</p>
      <Choice
        before="замечания по трудовой дисциплине: "
        options={[
          { text: 'ИМЕЕТ', selected: ch.disciplineRemark },
          { text: 'НЕ ИМЕЕТ', selected: !ch.disciplineRemark },
        ]}
      />
      <Choice
        before="замечания по технике безопасности: "
        options={[
          { text: 'ИМЕЕТ', selected: ch.safetyRemark },
          { text: 'НЕ ИМЕЕТ', selected: !ch.safetyRemark },
        ]}
      />
      <p>
        поощрения, высказывания:{' '}
        {ch.incentives.trim() ? (
          <>
            <U>ИМЕЕТ ЗА…</U> {ch.incentives.trim()}, <U on={false}>НЕ ИМЕЕТ</U>
          </>
        ) : (
          <>
            ИМЕЕТ ЗА…, <U>НЕ ИМЕЕТ</U>
          </>
        )}
      </p>
      <p class="doc-mt">Особые показатели и характеристики:</p>
      {specialLines.length ? (
        specialLines.map((line, i) => (
          <p key={i} class="doc-indent">{line}</p>
        ))
      ) : (
        <p class="doc-rule-line" />
      )}
      <div class="doc-sign doc-sign--wide">
        <p>Руководитель {kindGenitive(flow.kind)} практики от Организации</p>
        <p><Blank w="md" /> / {org.supervisor || '________________'}/</p>
        <p>М.П.</p>
      </div>
    </div>
  );
}

// ── табель ──────────────────────────────────────────────────────────────────

export function TabyelPreview({ file, student }: PreviewProps) {
  const flow = file.flow;
  const students = file.role === 'student' ? [student] : file.students;
  const model = buildTabyelModel(flow, students);
  if (!model.sheets.length) {
    return (
      <div class="doc-sheet">
        <p class="doc-center">Укажите период практики (дату начала и окончания) — после этого появится табель.</p>
      </div>
    );
  }
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  return (
    <>
      {model.sheets.map((s) => (
        <div class="doc-sheet doc-sheet--land" key={`${s.orgName}-${s.year}-${s.month}`}>
          <h1 class="doc-h2 doc-center">
            Табель прохождения {flow.kind === 'учебная' ? 'учебной' : 'производственной'} практики обучающимися
          </h1>
          <p class="doc-center doc-strong">{s.orgName}</p>
          <p class="doc-center doc-caption">(Наименование предприятия/организации)</p>
          <p>№ группы {flow.group || '__________'}</p>
          <p>Шифр и наименование специальности/профессии {flow.specialtyCode} {flow.specialtyName}</p>
          <p class="doc-center doc-strong">{monthTitle(s.year, s.month)}</p>
          <p class="doc-center doc-caption">(месяц)</p>
          <div class="doc-scroll-x">
            <table class="doc-table tabyel-doc">
              <thead>
                <tr>
                  <th>№ п/п</th>
                  <th class="tabyel-doc-fio">Фамилия Имя Отчество</th>
                  {days.map((d) => (
                    <th key={d} class="tabyel-doc-day">{d}</th>
                  ))}
                  <th class="tabyel-doc-total">Итого дней</th>
                </tr>
              </thead>
              <tbody>
                {s.students.map((r, i) => (
                  <tr key={r.studentId}>
                    <td class="doc-center">{i + 1}</td>
                    <td class="tabyel-doc-fio">{r.fio || 'Без ФИО'}</td>
                    {r.marks.map((c, di) => {
                      const inMonth = di < s.daysInMonth;
                      return (
                        <td key={c.iso} class={`doc-center tabyel-doc-day${inMonth ? '' : ' is-out'}${c.manual ? ' is-manual' : ''}`}>
                          {inMonth ? c.mark : ''}
                        </td>
                      );
                    })}
                    <td class="doc-center doc-strong">{r.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p class="doc-note doc-note--tabyel">
            Отработанные дни практической подготовки отмечаются символом (X, V, + и пр.), неотработанные дни без уважительной
            причины — символом (-, Н), больничный лист — (БЛ), дни с применением электронного обучения (Э).
          </p>
          <div class="doc-sign">
            <p>Руководитель практики от ГБПОУ КАИТ № 20 <Blank w="md" />/{flow.collegeSupervisor || '________________'}/</p>
            <p>Руководитель практики от Организации <Blank w="md" />/{s.orgSupervisor || '________________'}/</p>
            <p>М.П.</p>
          </div>
        </div>
      ))}
    </>
  );
}
