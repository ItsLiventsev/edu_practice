import { useMemo, useState } from 'preact/hooks';
import type { Organization, PracticeKind, ProjectState } from '../core/types';
import { getCompetenceSet } from '../core/competencies';
import {
  aiContextFromFlow,
  aiPromptFileName,
  buildAiPrompt,
  defaultAiContext,
  exampleGroupBackup,
  exampleStudentProject,
  exampleTemplateFile,
  parseFioList,
  type AiPromptContext,
  type AiScenario,
} from '../core/aiPrompts';
import { Field } from './editors';
import { Icon } from './icons';

export interface RobotsPageProps {
  activeFile: ProjectState | null;
  onBack: () => void;
  onImportProject: () => void;
  onImportTemplates: () => void;
  onToast: (text: string, kind?: 'error') => void;
}

const SCENARIOS: { id: AiScenario; title: string; desc: string }[] = [
  {
    id: 'template',
    title: 'Шаблон практики',
    desc: 'ИИ придумает тему, краткое содержание, календарный план и особые показатели. Импортируйте шаблон и примените к студенту или потоку.',
  },
  {
    id: 'student',
    title: 'Один студент',
    desc: 'ИИ заполнит проект студента целиком: задание, дневник, оценки ПК/ОК и характеристику. После импорта сразу скачивайте документы.',
  },
  {
    id: 'group',
    title: 'Поток группы',
    desc: 'ИИ подготовит общие данные потока и индивидуальные задания, дневники, оценки и характеристики для каждого студента.',
  },
];

const SCHEMA_INFO: Record<AiScenario, { label: string; description: string; file: string }> = {
  template: {
    label: 'Шаблон',
    description: 'Импортируется в панели пакета: «Шаблоны практики → Импорт» (или перетаскиванием JSON в окно).',
    file: 'formulyar-primer-shablon.json',
  },
  student: {
    label: 'Студент',
    description: 'Импортируется как проект: перетащите JSON в окно или нажмите «Импорт файла» в боковом меню.',
    file: 'formulyar-primer-student.json',
  },
  group: {
    label: 'Поток',
    description: 'Импортируется как резервная копия/проект: перетащите JSON в окно и выберите «Добавить файлы» или «Заменить библиотеку».',
    file: 'formulyar-primer-gruppa.json',
  },
};

function downloadText(fileName: string, text: string, mime: string) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* переходим к запасному способу */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

export function RobotsPage(props: RobotsPageProps) {
  const initial = useMemo(() => {
    if (!props.activeFile) return defaultAiContext();
    return aiContextFromFlow(props.activeFile.flow, {
      studentCount: Math.max(props.activeFile.students.length, 1),
      fioList: props.activeFile.students.map((s) => s.fio).filter(Boolean),
    });
  }, []);

  const [scenario, setScenario] = useState<AiScenario>('template');
  const [schemaTab, setSchemaTab] = useState<AiScenario>('template');
  const [form, setForm] = useState<AiPromptContext>(initial);
  const [fioText, setFioText] = useState(initial.fioList.join('\n'));
  const [copiedKey, setCopiedKey] = useState('');

  const update = (patch: Partial<AiPromptContext>) => setForm((f) => ({ ...f, ...patch }));
  const setOrg = (patch: Partial<Organization>) => setForm((f) => ({ ...f, organization: { ...f.organization, ...patch } }));

  const ctx = useMemo<AiPromptContext>(() => {
    const set = getCompetenceSet(form.specialtyCode, form.pmCode, (form as any).admissionYear, (form as any).practiceName);
    return {
      ...form,
      fioList: parseFioList(fioText),
      pkCodes: set.pk.map((c) => c.code),
      okCodes: set.ok.map((c) => c.code),
    };
  }, [form, fioText]);

  const prompt = useMemo(() => buildAiPrompt(scenario, ctx), [scenario, ctx]);
  const example = useMemo(() => {
    if (schemaTab === 'template') return exampleTemplateFile(ctx);
    if (schemaTab === 'student') return exampleStudentProject(ctx);
    return exampleGroupBackup(ctx);
  }, [schemaTab, ctx]);
  const exampleJson = useMemo(() => JSON.stringify(example, null, 2), [example]);

  const applyFromActive = () => {
    if (!props.activeFile) return;
    const next = aiContextFromFlow(props.activeFile.flow, {
      studentCount: Math.max(props.activeFile.students.length, 1),
      fioList: props.activeFile.students.map((s) => s.fio).filter(Boolean),
    });
    setForm(next);
    setFioText(next.fioList.join('\n'));
    props.onToast('Данные подставлены из открытого файла');
  };

  const resetForm = () => {
    const next = defaultAiContext();
    setForm(next);
    setFioText('');
    props.onToast('Параметры сброшены к значениям по умолчанию');
  };

  const handleCopy = async (text: string, label: string, key: string) => {
    const ok = await copyText(text);
    if (!ok) {
      props.onToast('Не удалось скопировать — выделите текст вручную', 'error');
      return;
    }
    setCopiedKey(key);
    props.onToast(label);
    window.setTimeout(() => setCopiedKey(''), 1800);
  };

  const loadExampleJson = () => {
    downloadText(SCHEMA_INFO[schemaTab].file, exampleJson, 'application/json');
    props.onToast('Пример JSON скачан');
  };

  const copyExampleJson = () => handleCopy(exampleJson, 'Пример JSON скопирован', `example-${schemaTab}`);

  const downloadPrompt = () => {
    downloadText(aiPromptFileName(scenario), prompt, 'text/plain;charset=utf-8');
    props.onToast('Промпт скачан в .txt');
  };

  const compCount = ctx.pkCodes.length + ctx.okCodes.length;

  return (
    <div class="ai-page">
      <div class="wrap">
        <div class="ai-head">
          <div>
            <p class="eyebrow">ИИ-помощник</p>
            <h1 class="ai-title">Роботы</h1>
            <p class="ai-lede">
              Готовые промпты для ИИ: он подготовит шаблон практики, проект студента или целый поток, а formulyar
              проверит данные, соберёт документы DOCX/XLSX и упакует их в ZIP.
            </p>
          </div>
          <button class="btn btn--soft btn--sm" type="button" onClick={props.onBack}>
            <Icon name="arrow-left" size={15} /> Назад
          </button>
        </div>

        <div class="ai-steps" aria-label="Как это работает">
          <div class="ai-step"><b>1. Параметры</b>Укажите специальность, модуль, период, группу и организацию — или подставьте их из открытого файла.</div>
          <div class="ai-step"><b>2. Промпт</b>Скопируйте готовый промпт и отправьте его в чат ИИ. При желании приложите файл formulyar.html.</div>
          <div class="ai-step"><b>3. JSON</b>Сохраните ответ ИИ как файл .json. Если модель вернула текст в Markdown — попросите «только JSON без пояснений».</div>
          <div class="ai-step"><b>4. Импорт и выгрузка</b>Перетащите JSON в окно, выберите шаблон или проект, проверьте данные и скачайте документы.</div>
        </div>

        <div class="ai-scenarios" role="group" aria-label="Что должен сделать ИИ">
          {SCENARIOS.map((s) => (
            <button
              type="button"
              key={s.id}
              class={`ai-scenario${scenario === s.id ? ' is-on' : ''}`}
              aria-pressed={scenario === s.id}
              onClick={() => setScenario(s.id)}
            >
              <b>{s.title}</b>
              <small>{s.desc}</small>
            </button>
          ))}
        </div>

        <div class="ai-builder">
          <section class="ai-card">
            <h2>1. Параметры практики</h2>
            <div class="ai-form-grid">
              <Field label="Вид практики">
                <select class="input" value={form.kind} onChange={(e) => update({ kind: (e.currentTarget as HTMLSelectElement).value as PracticeKind })}>
                  <option value="учебная">Учебная</option>
                  <option value="производственная">Производственная</option>
                  <option value="преддипломная">Производственная (преддипломная)</option>
                </select>
              </Field>
              <Field label="Группа">
                <input class="input" value={form.group} placeholder="СА292" onInput={(e) => update({ group: (e.currentTarget as HTMLInputElement).value })} />
              </Field>
              <Field label="Курс">
                <input class="input" value={form.course} placeholder="2" onInput={(e) => update({ course: (e.currentTarget as HTMLInputElement).value })} />
              </Field>
              <Field label="Объём часов">
                <input class="input" type="number" min={0} value={form.hours} onInput={(e) => update({ hours: Math.max(0, Number((e.currentTarget as HTMLInputElement).value) || 0) })} />
              </Field>
              <Field label="Период: с">
                <input class="input" type="date" value={form.periodFrom} onInput={(e) => update({ periodFrom: (e.currentTarget as HTMLInputElement).value })} />
              </Field>
              <Field label="Период: по">
                <input class="input" type="date" value={form.periodTo} onInput={(e) => update({ periodTo: (e.currentTarget as HTMLInputElement).value })} />
              </Field>
              <Field label="Код специальности">
                <input class="input" value={form.specialtyCode} placeholder="09.02.06" onInput={(e) => update({ specialtyCode: (e.currentTarget as HTMLInputElement).value })} />
              </Field>
              <Field label="Специальность">
                <input class="input" value={form.specialtyName} placeholder="Сетевое и системное администрирование" onInput={(e) => update({ specialtyName: (e.currentTarget as HTMLInputElement).value })} />
              </Field>
              <Field label="Код модуля">
                <input class="input" value={form.pmCode} placeholder="ПМ.01" onInput={(e) => update({ pmCode: (e.currentTarget as HTMLInputElement).value })} />
              </Field>
              <Field label="Профессиональный модуль">
                <input class="input" value={form.pmName} placeholder="Настройка сетевой инфраструктуры" onInput={(e) => update({ pmName: (e.currentTarget as HTMLInputElement).value })} />
              </Field>
              <Field label="Руководитель от колледжа" class="span-2">
                <input class="input" value={form.collegeSupervisor} placeholder="Иванов И. И." onInput={(e) => update({ collegeSupervisor: (e.currentTarget as HTMLInputElement).value })} />
              </Field>
              <Field label="Организация" class="span-2">
                <input class="input" value={form.organization.name} placeholder="ООО «Ромашка»" onInput={(e) => setOrg({ name: (e.currentTarget as HTMLInputElement).value })} />
              </Field>
              <Field label="Адрес организации" class="span-2">
                <input class="input" value={form.organization.address} placeholder="г. Москва, ул. Примерная, д. 1" onInput={(e) => setOrg({ address: (e.currentTarget as HTMLInputElement).value })} />
              </Field>
              <Field label="Руководитель от организации">
                <input class="input" value={form.organization.supervisor} placeholder="Петров П. П." onInput={(e) => setOrg({ supervisor: (e.currentTarget as HTMLInputElement).value })} />
              </Field>
              <Field label="Должность">
                <input class="input" value={form.organization.position} placeholder="практикант" onInput={(e) => setOrg({ position: (e.currentTarget as HTMLInputElement).value })} />
              </Field>
              <Field label="Студентов в потоке">
                <input class="input" type="number" min={1} value={form.studentCount} onInput={(e) => update({ studentCount: Math.max(1, Math.round(Number((e.currentTarget as HTMLInputElement).value) || 1)) })} />
              </Field>
              <Field label="Вымышленные данные">
                <select
                  class="input"
                  value={form.onlyFictional === false ? 'no' : 'yes'}
                  aria-label="Только вымышленные ФИО и организации"
                  onChange={(e) => update({ onlyFictional: (e.currentTarget as HTMLSelectElement).value === 'yes' })}
                >
                  <option value="yes">да, придумать ФИО и организации</option>
                  <option value="no">нет, использовать переданные</option>
                </select>
              </Field>
              <Field label="ФИО студентов (по одному в строке; необязательно)" class="span-2">
                <textarea
                  class="input"
                  rows={3}
                  value={fioText}
                  placeholder={'Иванов Иван Иванович\nПетрова Анна Сергеевна'}
                  onInput={(e) => setFioText((e.currentTarget as HTMLTextAreaElement).value)}
                />
              </Field>
              <Field label="Дополнительные пожелания" class="span-2">
                <textarea
                  class="input"
                  rows={2}
                  value={form.extra || ''}
                  placeholder="Например: сделать упор на диагностику сети, 6 пунктов плана, без сложных терминов"
                  onInput={(e) => update({ extra: (e.currentTarget as HTMLTextAreaElement).value })}
                />
              </Field>
            </div>
            <p class="ai-note">
              {compCount
                ? `В промпт подставлен справочник компетенций: ПК — ${ctx.pkCodes.length}, ОК — ${ctx.okCodes.length}.`
                : `Для «${form.specialtyCode} / ${form.pmCode}» справочник компетенций не найден — ИИ получит указание оставить оценки пустыми.`}
            </p>
            <div class="ai-actions">
              <button class="btn btn--soft btn--sm" type="button" disabled={!props.activeFile} onClick={applyFromActive} title={props.activeFile ? 'Заполнить поля из открытого файла' : 'Сначала откройте файл'}>
                <Icon name="refresh" size={15} /> Подставить из открытого файла
              </button>
              <button class="btn btn--link btn--sm" type="button" onClick={resetForm}>Сбросить</button>
            </div>
          </section>

          <section class="ai-card">
            <h2>2. Готовый промпт</h2>
            <p class="ai-note">
              Скопируйте промпт в любой чат ИИ (GigaChat, ChatGPT, Claude, DeepSeek и др.). При желании приложите
              к сообщению файл <b>formulyar.html</b> — ИИ увидит точные поля приложения. Если чат не принимает большой
              файл, промпта достаточно: схема JSON уже внутри.
            </p>
            <textarea
              class="input ai-prompt-box"
              readOnly
              value={prompt}
              spellcheck={false}
              aria-label="Готовый промпт для ИИ"
            />
            <div class="ai-actions">
              <button class="btn btn--accent btn--sm" type="button" onClick={() => handleCopy(prompt, 'Промпт скопирован', 'prompt')}>
                <Icon name={copiedKey === 'prompt' ? 'check' : 'copy'} size={15} /> {copiedKey === 'prompt' ? 'Скопировано' : 'Скопировать промпт'}
              </button>
              <button class="btn btn--soft btn--sm" type="button" onClick={downloadPrompt}>
                <Icon name="download" size={15} /> Скачать .txt
              </button>
            </div>
            <p class="ai-note">
              Символов в промпте: {prompt.length}. Если ИИ вернул ответ в Markdown-блоке, напишите ему: «Ответь только сырым JSON без
              разметки».
            </p>
          </section>
        </div>

        <section class="ai-card">
          <h2>3. Что вернёт ИИ: схема и примеры</h2>
          <p class="ai-note">
            Сохраните ответ ИИ как файл с расширением <b>.json</b>. Поля можно не указывать полностью — приложение
            нормализует пропущенные значения, но структура должна соответствовать выбранному типу.
          </p>
          <div class="ai-tabs" role="tablist" aria-label="Тип JSON">
            {SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={schemaTab === s.id}
                class={`ai-tab${schemaTab === s.id ? ' is-on' : ''}`}
                onClick={() => setSchemaTab(s.id)}
              >
                {SCHEMA_INFO[s.id].label}
              </button>
            ))}
          </div>
          <p class="ai-note">{SCHEMA_INFO[schemaTab].description}</p>
          <pre class="ai-code">{exampleJson}</pre>
          <div class="ai-actions">
            <button class="btn btn--soft btn--sm" type="button" onClick={copyExampleJson}>
              <Icon name={copiedKey === `example-${schemaTab}` ? 'check' : 'copy'} size={15} /> {copiedKey === `example-${schemaTab}` ? 'Скопировано' : 'Скопировать JSON'}
            </button>
            <button class="btn btn--soft btn--sm" type="button" onClick={loadExampleJson}>
              <Icon name="download" size={15} /> Скачать пример JSON
            </button>
          </div>
        </section>

        <section class="ai-card">
          <h2>4. Импорт и выгрузка документов</h2>
          <ul class="ai-checklist">
            <li><Icon name="check" size={15} /> <span><b>Проект студента или поток</b> — перетащите JSON в окно приложения или нажмите «Импорт файла» в боковом меню. Если в библиотеке уже есть файлы, появится выбор «Добавить файлы» / «Заменить библиотеку».</span></li>
            <li><Icon name="check" size={15} /> <span><b>Шаблон практики</b> — в панели пакета откройте «Шаблоны практики → Импорт» и выберите JSON шаблона (или перетащите его в окно).</span></li>
            <li><Icon name="check" size={15} /> <span><b>Справочник компетенций</b> — «Настройки → Справочник компетенций → Редактировать JSON» или перетащите JSON-массив в окно.</span></li>
            <li><Icon name="check" size={15} /> <span>После импорта откройте файл, проверьте ошибки и заметки в шапке и чек-листе, затем скачайте пакет ZIP или отдельные документы DOCX/XLSX.</span></li>
          </ul>
          <div class="ai-actions">
            <button class="btn btn--soft btn--sm" type="button" onClick={props.onImportProject}>
              <Icon name="upload" size={15} /> Импортировать проект/поток (.json)
            </button>
            <button class="btn btn--soft btn--sm" type="button" onClick={props.onImportTemplates}>
              <Icon name="upload" size={15} /> Импортировать шаблоны (.json)
            </button>
          </div>
          <p class="ai-note">
            Если у ИИ не помещается большая группа в один ответ: попросите его сделать шаблон практики и CSV-список
            группы (ФИО; организация; адрес; руководитель; должность), затем импортируйте шаблон и список отдельно.
          </p>
        </section>

        <section class="ai-card ai-card--warn">
          <h2>Приватность и ограничения</h2>
          <ul class="ai-checklist">
            <li><Icon name="alert" size={15} /> <span>Приложение работает офлайн и само в ИИ ничего не отправляет: промпт вы копируете и отправляете в выбранный сервис самостоятельно.</span></li>
            <li><Icon name="alert" size={15} /> <span>Не отправляйте в сторонние сервисы реальные персональные данные студентов без необходимости. По умолчанию промпт просит вымышленные ФИО и организации.</span></li>
            <li><Icon name="alert" size={15} /> <span>ИИ может ошибиться в датах, оценках или формулировках. Приложение предупредит об ошибках дат и обязательных полей, но итог проверяет пользователь.</span></li>
            <li><Icon name="alert" size={15} /> <span>Приложение — помощник в оформлении, а не официальный сервис образовательной организации.</span></li>
          </ul>
        </section>
      </div>
    </div>
  );
}
