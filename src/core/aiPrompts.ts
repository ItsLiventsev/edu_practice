import type { Flow, Organization, PracticeKind } from './types';

export type AiScenario = 'template' | 'student' | 'group';

export interface AiPromptContext {
  kind: PracticeKind;
  specialtyCode: string;
  specialtyName: string;
  pmCode: string;
  pmName: string;
  group: string;
  course: string;
  periodFrom: string;
  periodTo: string;
  hours: number;
  collegeSupervisor: string;
  organization: Organization;
  studentCount: number;
  fioList: string[];
  pkCodes: string[];
  okCodes: string[];
  extra?: string;
  onlyFictional?: boolean;
}

export function defaultAiContext(overrides: Partial<AiPromptContext> = {}): AiPromptContext {
  const base: AiPromptContext = {
    kind: 'производственная',
    specialtyCode: '09.02.06',
    specialtyName: 'Сетевое и системное администрирование',
    pmCode: 'ПМ.01',
    pmName: 'Настройка сетевой инфраструктуры',
    group: 'СА292',
    course: '2',
    periodFrom: '2026-12-01',
    periodTo: '2026-12-28',
    hours: 144,
    collegeSupervisor: 'Ливенцев К. А.',
    organization: {
      name: 'АНО «Астра Академия»',
      address: 'г. Москва, Огородный проезд, д. 16/1',
      supervisor: 'Ильин Д. А.',
      position: 'практикант',
    },
    studentCount: 3,
    fioList: [],
    pkCodes: [],
    okCodes: [],
    extra: '',
    onlyFictional: true,
  };
  return {
    ...base,
    ...overrides,
    organization: { ...base.organization, ...(overrides.organization || {}) },
    fioList: Array.isArray(overrides.fioList) ? overrides.fioList.slice() : base.fioList,
    pkCodes: Array.isArray(overrides.pkCodes) ? overrides.pkCodes.slice() : base.pkCodes,
    okCodes: Array.isArray(overrides.okCodes) ? overrides.okCodes.slice() : base.okCodes,
  };
}

export function aiContextFromFlow(flow: Flow, overrides: Partial<AiPromptContext> = {}): AiPromptContext {
  return defaultAiContext({
    kind: flow.kind,
    specialtyCode: flow.specialtyCode,
    specialtyName: flow.specialtyName,
    pmCode: flow.pmCode,
    pmName: flow.pmName,
    group: flow.group,
    course: flow.course,
    periodFrom: flow.periodFrom,
    periodTo: flow.periodTo,
    hours: flow.hours,
    collegeSupervisor: flow.collegeSupervisor,
    organization: { ...flow.organization },
    ...overrides,
  });
}

export function parseFioList(text: string): string[] {
  return String(text || '')
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function pick(value: string | undefined | null, fallback = 'не указано'): string {
  const s = String(value ?? '').trim();
  return s || fallback;
}

function contextBlock(c: AiPromptContext): string {
  const org = c.organization || { name: '', address: '', supervisor: '', position: '' };
  return [
    `Вид практики: ${pick(c.kind)}`,
    `Специальность: ${pick(`${c.specialtyCode || ''} ${c.specialtyName || ''}`.trim())}`,
    `Профессиональный модуль: ${pick(`${c.pmCode || ''} ${c.pmName || ''}`.trim())}`,
    `Группа: ${pick(c.group)} · Курс: ${pick(c.course)}`,
    `Период практики: с ${pick(c.periodFrom)} по ${pick(c.periodTo)}`,
    `Объём практики: ${Number.isFinite(Number(c.hours)) ? Number(c.hours) : 0} часов`,
    `Руководитель от образовательной организации: ${pick(c.collegeSupervisor)}`,
    `Организация (место практики): ${pick(org.name)}; адрес: ${pick(org.address)}; руководитель от организации: ${pick(org.supervisor)}; должность: ${pick(org.position, 'практикант')}`,
  ].join('\n');
}

function competenciesBlock(c: AiPromptContext): string {
  const pk = (c.pkCodes || []).map((s) => String(s || '').trim()).filter(Boolean);
  const ok = (c.okCodes || []).map((s) => String(s || '').trim()).filter(Boolean);
  if (!pk.length && !ok.length) {
    return 'Перечень ПК и ОК не передан — оставь объекты pkGrades и okGrades пустыми ({}).';
  }
  const lines = ['Компетенции для оценок (используй ровно эти коды; баллы — целые числа от 2 до 5):'];
  if (pk.length) lines.push(`ПК: ${pk.join(', ')}`);
  if (ok.length) lines.push(`ОК: ${ok.join(', ')}`);
  return lines.join('\n');
}

function namesBlock(c: AiPromptContext): string {
  if (c.fioList && c.fioList.length) {
    return `Список ФИО студентов (используй именно их по порядку):\n${c.fioList.map((x, i) => `${i + 1}. ${x}`).join('\n')}`;
  }
  return 'Список ФИО не передан — придумай вымышленные ФИО (фамилия, имя, отчество).';
}

function extraBlock(c: AiPromptContext): string {
  const extra = String(c.extra || '').trim();
  return extra ? `\nДополнительные пожелания пользователя: ${extra}` : '';
}

function commonRules(c: AiPromptContext): string {
  const privacy = c.onlyFictional !== false
    ? 'Не используй реальные персональные данные: если ФИО или организация не заданы явно, придумай их. Не выдумывай реквизиты и ссылки на нормативные акты.'
    : 'Не выдумывай реквизиты и ссылки на нормативные акты; опирайся на переданные данные.';
  return [
    'Все даты — строго в формате ГГГГ-ММ-ДД (например, 2026-12-01).',
    'Даты календарного плана и дневника должны быть внутри периода практики и идти по возрастанию; дата окончания не может быть раньше даты начала.',
    'Содержание должно соответствовать специальности и профессиональному модулю; пиши по-русски, грамотно и без канцелярских штампов.',
    privacy,
    'Ответ — только один валидный JSON-объект: без Markdown-разметки, без комментариев, без текста до и после JSON.',
  ].join('\n');
}

const TEMPLATE_SCHEMA = `{
  "version": 1,
  "templates": [
    {
      "name": "Название шаблона (например, СА292 · производственная практика)",
      "kind": "производственная",
      "specialtyCode": "09.02.06",
      "specialtyName": "…",
      "pmCode": "ПМ.01",
      "pmName": "…",
      "course": "2",
      "hours": 144,
      "organization": {
        "name": "…",
        "address": "…",
        "supervisor": "…",
        "position": "практикант"
      },
      "topic": "Тема индивидуального задания",
      "summary": "Краткое содержание: 2–4 предложения",
      "schedule": [
        { "work": "Что делаем на этапе", "start": "ГГГГ-ММ-ДД", "end": "ГГГГ-ММ-ДД", "days": 1 }
      ],
      "special": "Особые показатели и характеристика: 3–6 предложений"
    }
  ]
}`;

const STUDENT_SCHEMA = `{
  "version": 1,
  "app": "formulyar",
  "role": "student",
  "flow": {
    "title": "Название файла (например, Практика · Иванов И. И.)",
    "kind": "производственная",
    "specialtyCode": "09.02.06",
    "specialtyName": "…",
    "pmCode": "ПМ.01",
    "pmName": "…",
    "group": "…",
    "course": "2",
    "periodFrom": "ГГГГ-ММ-ДД",
    "periodTo": "ГГГГ-ММ-ДД",
    "hours": 144,
    "collegeSupervisor": "…",
    "organization": { "name": "…", "address": "…", "supervisor": "…", "position": "практикант" }
  },
  "students": [
    {
      "id": "st-1",
      "fio": "Фамилия Имя Отчество",
      "organization": { "name": "…", "address": "…", "supervisor": "…", "position": "практикант" },
      "topic": "Тема индивидуального задания",
      "summary": "Краткое содержание: 2–4 предложения",
      "schedule": [
        { "work": "Что делаем на этапе", "start": "ГГГГ-ММ-ДД", "end": "ГГГГ-ММ-ДД", "days": 1 }
      ],
      "diary": [
        { "work": "Содержание работы", "start": "ГГГГ-ММ-ДД", "end": "ГГГГ-ММ-ДД", "grade": "5 (отл.)" }
      ],
      "briefingDate": "ГГГГ-ММ-ДД",
      "pkGrades": { "Код ПК": 5 },
      "okGrades": { "Код ОК": 5 },
      "characteristic": {
        "attendDays": null,
        "missedDays": 0,
        "missedDisrespect": 0,
        "programDone": true,
        "grade": "отлично",
        "disciplineRemark": false,
        "safetyRemark": false,
        "incentives": "",
        "special": "Особые показатели и характеристика"
      },
      "tabyelMarks": {}
    }
  ],
  "activeStudentId": "st-1"
}`;

const GROUP_SCHEMA = `{
  "app": "formulyar",
  "version": 1,
  "files": [
    {
      "version": 1,
      "app": "formulyar",
      "role": "teacher",
      "flow": {
        "title": "Название файла потока (например, Поток · СА292)",
        "kind": "производственная",
        "specialtyCode": "09.02.06",
        "specialtyName": "…",
        "pmCode": "ПМ.01",
        "pmName": "…",
        "group": "…",
        "course": "2",
        "periodFrom": "ГГГГ-ММ-ДД",
        "periodTo": "ГГГГ-ММ-ДД",
        "hours": 144,
        "collegeSupervisor": "…",
        "organization": { "name": "…", "address": "…", "supervisor": "…", "position": "практикант" }
      },
      "students": [
        {
          "id": "st-1",
          "fio": "Фамилия Имя Отчество",
          "organization": { "name": "…", "address": "…", "supervisor": "…", "position": "практикант" },
          "topic": "…",
          "summary": "…",
          "schedule": [
            { "work": "…", "start": "ГГГГ-ММ-ДД", "end": "ГГГГ-ММ-ДД", "days": 1 }
          ],
          "diary": [
            { "work": "…", "start": "ГГГГ-ММ-ДД", "end": "ГГГГ-ММ-ДД", "grade": "5 (отл.)" }
          ],
          "briefingDate": "ГГГГ-ММ-ДД",
          "pkGrades": { "Код ПК": 5 },
          "okGrades": { "Код ОК": 5 },
          "characteristic": {
            "attendDays": null,
            "missedDays": 0,
            "missedDisrespect": 0,
            "programDone": true,
            "grade": "отлично",
            "disciplineRemark": false,
            "safetyRemark": false,
            "incentives": "",
            "special": "…"
          },
          "tabyelMarks": {}
        }
      ],
      "activeStudentId": "st-1"
    }
  ]
}`;

export function buildAiPrompt(scenario: AiScenario, inputCtx: AiPromptContext): string {
  const c = defaultAiContext(inputCtx);
  const ctxText = contextBlock(c);
  const rules = commonRules(c);
  const extra = extraBlock(c);

  if (scenario === 'template') {
    return [
      'Ты — помощник по оформлению учебной и производственной практики в колледже.',
      '',
      'Подготовь шаблон практики для приложения formulyar: тему индивидуального задания, краткое содержание, календарный план и особые показатели характеристики.',
      '',
      'Контекст практики:',
      ctxText,
      extra,
      '',
      'Что должно быть в шаблоне:',
      '- name — короткое название шаблона (например, группа и вид практики);',
      '- topic — конкретная тема индивидуального задания, связанная со специальностью и профессиональным модулем (одно предложение);',
      '- summary — краткое содержание задания: 2–4 предложения о том, что рассматривается и что выполняется;',
      '- schedule — 5–7 логически связанных пунктов (инструктаж, основные этапы, итоговое тестирование/оформление и сдача), покрывающих период практики; у каждого пункта work, start, end и days (целое число дней);',
      '- special — особые показатели/характеристика: 3–6 предложений об ответственности, дисциплине и результате;',
      '- organization — наименование, адрес, руководитель и должность из контекста (или правдоподобные вымышленные, если не заданы);',
      '- kind, specialtyCode, specialtyName, pmCode, pmName, course, hours — из контекста.',
      '',
      'Правила:',
      rules,
      '',
      'Формат ответа — только JSON такого вида:',
      TEMPLATE_SCHEMA,
      '',
      'Перед ответом проверь: JSON парсится, все даты в формате ГГГГ-ММ-ДД и внутри периода практики, названия полей совпадают со схемой.',
    ].filter(Boolean).join('\n');
  }

  const comp = competenciesBlock(c);
  const names = namesBlock(c);
  const flowText = `flow (общие данные): title — название файла; kind="${c.kind}"; specialtyCode="${pick(c.specialtyCode)}"; specialtyName="${pick(c.specialtyName)}"; pmCode="${pick(c.pmCode)}"; pmName="${pick(c.pmName)}"; group="${pick(c.group)}"; course="${pick(c.course)}"; periodFrom="${pick(c.periodFrom)}"; periodTo="${pick(c.periodTo)}"; hours=${Number.isFinite(Number(c.hours)) ? Number(c.hours) : 144}; collegeSupervisor="${pick(c.collegeSupervisor)}"; organization — как в контексте.`;

  if (scenario === 'student') {
    return [
      'Ты — помощник по оформлению учебной и производственной практики в колледже.',
      '',
      'Полностью заполни проект одного студента для приложения formulyar: индивидуальное задание, дневник, оценки ПК/ОК, характеристику и табель.',
      '',
      'Контекст практики:',
      ctxText,
      names,
      extra,
      '',
      comp,
      '',
      'Что нужно заполнить у студента:',
      '- fio — ФИО из списка выше (или вымышленное, если список пуст);',
      '- organization — организацию из контекста (или правдоподобную вымышленную);',
      '- topic — тему задания; summary — краткое содержание (2–4 предложения);',
      '- schedule — 5–7 пунктов с датами внутри периода (work, start, end, days);',
      '- diary — 6–12 записей с work, start, end и grade («5 (отл.)», «4 (хор.)», «3 (удовл.)»); записи соответствуют этапам плана;',
      '- briefingDate — дата инструктажа (обычно дата начала практики);',
      '- pkGrades и okGrades — объекты «код компетенции → целое число от 2 до 5» по списку выше;',
      '- characteristic — attendDays: null (посчитается по календарю), missedDays: 0, missedDisrespect: 0, programDone: true/false, grade: «отлично»/«хорошо»/«удовлетворительно», disciplineRemark: true/false, safetyRemark: true/false, incentives — строка (можно пустую), special — 3–6 предложений;',
      '- tabyelMarks — оставь пустым объектом {} (отметки по умолчанию — рабочие дни X).',
      '',
      'Правила:',
      rules,
      '',
      'Формат ответа — только JSON такого вида:',
      STUDENT_SCHEMA,
      '',
      'Перед ответом проверь: JSON парсится; даты внутри периода и по порядку; оценки выставлены числами 2–5 для кодов из списка (или объекты пустые, если список не передан); студентов ровно один.',
    ].filter(Boolean).join('\n');
  }

  const count = Number.isFinite(Number(c.studentCount)) && Number(c.studentCount) > 0 ? Math.round(Number(c.studentCount)) : 1;
  return [
    'Ты — помощник по оформлению учебной и производственной практики в колледже.',
    '',
    `Полностью заполни проект потока группы на ${count} студентов для приложения formulyar: общие данные потока и индивидуальные данные каждого студента.`,
    '',
    'Контекст практики:',
    ctxText,
    `Количество студентов: ${count}`,
    names,
    `Если в списке ФИО меньше ${count} человек или список пуст — дополни список вымышленными ФИО до ${count} студентов.`,
    extra,
    '',
    comp,
    '',
    'Что нужно заполнить:',
    '- flow — общие поля потока: title (например, «Поток · группа»), kind, specialtyCode, specialtyName, pmCode, pmName, group, course, periodFrom, periodTo, hours, collegeSupervisor, organization;',
    `- students — массив ровно из ${count} студентов; у каждого: id ("st-1", "st-2", …), fio, organization, topic, summary, schedule (5–7 пунктов), diary (6–12 записей с оценками), briefingDate, pkGrades, okGrades, characteristic и tabyelMarks: {};`,
    '- темы и содержание заданий должны быть индивидуальными и не повторяться дословно; организации могут быть общими или разными (правдоподобными);',
    '- activeStudentId — id первого студента ("st-1").',
    '',
    'Правила:',
    rules,
    '',
    'Формат ответа — только JSON такого вида:',
    GROUP_SCHEMA,
    '',
    `Перед ответом проверь: JSON парсится; студентов ровно ${count}; у всех заполнены обязательные поля; даты в формате ГГГГ-ММ-ДД и внутри периода; оценки — числа от 2 до 5 по кодам из списка (или пустые объекты, если список не передан).`,
  ].filter(Boolean).join('\n');
}

// ── примеры JSON (для скачивания со страницы «Роботы» и тестов) ─────────────

function exampleFlow(c: AiPromptContext) {
  return {
    title: `Практика · группа ${pick(c.group, 'СА292')}`,
    kind: c.kind,
    specialtyCode: pick(c.specialtyCode, '09.02.06'),
    specialtyName: pick(c.specialtyName, 'Сетевое и системное администрирование'),
    pmCode: pick(c.pmCode, 'ПМ.01'),
    pmName: pick(c.pmName, 'Настройка сетевой инфраструктуры'),
    group: pick(c.group, 'СА292'),
    course: pick(c.course, '2'),
    periodFrom: pick(c.periodFrom, '2026-12-01'),
    periodTo: pick(c.periodTo, '2026-12-28'),
    hours: Number.isFinite(Number(c.hours)) && Number(c.hours) > 0 ? Number(c.hours) : 144,
    collegeSupervisor: pick(c.collegeSupervisor, 'Ливенцев К. А.'),
    organization: {
      name: pick(c.organization?.name, 'АНО «Астра Академия»'),
      address: pick(c.organization?.address, 'г. Москва, Огородный проезд, д. 16/1'),
      supervisor: pick(c.organization?.supervisor, 'Ильин Д. А.'),
      position: pick(c.organization?.position, 'практикант'),
    },
  };
}

function exampleSchedule(f: ReturnType<typeof exampleFlow>) {
  const from = f.periodFrom <= f.periodTo ? f.periodFrom : f.periodTo;
  const to = f.periodFrom <= f.periodTo ? f.periodTo : f.periodFrom;
  return [
    { work: 'Пройти инструктаж по охране труда и технике безопасности. Ознакомиться с заданием.', start: from, end: from, days: 1 },
    { work: 'Выполнить основные этапы практики согласно индивидуальному заданию.', start: from, end: to, days: 4 },
    { work: 'Оформить результаты, подготовить отчёт и сдать пакет документов.', start: to, end: to, days: 1 },
  ];
}

function exampleGrades(c: AiPromptContext) {
  const pk: Record<string, number> = {};
  const ok: Record<string, number> = {};
  for (const code of c.pkCodes || []) if (code) pk[code] = 5;
  for (const code of c.okCodes || []) if (code) ok[code] = 4;
  return { pk, ok };
}

function exampleStudent(c: AiPromptContext, f: ReturnType<typeof exampleFlow>, index: number, fio: string) {
  const schedule = exampleSchedule(f);
  const grades = exampleGrades(c);
  return {
    id: `st-${index + 1}`,
    fio,
    organization: { ...f.organization },
    topic: index === 0 ? 'Настройка и тестирование отказоустойчивой корпоративной сети' : `Разработка и сопровождение сетевой инфраструктуры (вариант ${index + 1})`,
    summary: 'В ходе практики рассматриваются принципы построения и обслуживания сетевой инфраструктуры, выполняются задания по настройке оборудования и оформляются результаты.',
    schedule,
    diary: schedule.map((item, i) => ({ work: item.work, start: item.start, end: item.end, grade: i === 1 ? '4 (хор.)' : '5 (отл.)' })),
    briefingDate: f.periodFrom,
    pkGrades: { ...grades.pk },
    okGrades: { ...grades.ok },
    characteristic: {
      attendDays: null,
      missedDays: 0,
      missedDisrespect: 0,
      programDone: true,
      grade: 'отлично',
      disciplineRemark: false,
      safetyRemark: false,
      incentives: '',
      special: 'Выполняет задания вовремя, ответственно относится к поручениям, аккуратно ведёт документацию и соблюдает требования охраны труда.',
    },
    tabyelMarks: {},
  };
}

const EXAMPLE_NAMES = ['Иванов Иван Иванович', 'Петрова Анна Сергеевна', 'Сидоров Пётр Алексеевич'];

export function exampleTemplateFile(inputCtx: AiPromptContext = defaultAiContext()): { version: number; templates: any[] } {
  const c = defaultAiContext(inputCtx);
  const f = exampleFlow(c);
  const schedule = exampleSchedule(f);
  return {
    version: 1,
    templates: [
      {
        name: `${f.group} · ${f.kind} практика`,
        kind: f.kind,
        specialtyCode: f.specialtyCode,
        specialtyName: f.specialtyName,
        pmCode: f.pmCode,
        pmName: f.pmName,
        course: f.course,
        hours: f.hours,
        organization: { ...f.organization },
        topic: 'Настройка и тестирование отказоустойчивой корпоративной сети',
        summary: 'В ходе практики рассматриваются принципы построения и обслуживания сетевой инфраструктуры, выполняются задания по настройке оборудования и оформляются результаты.',
        schedule,
        special: 'Выполняет задания вовремя, ответственно относится к поручениям, аккуратно ведёт документацию и соблюдает требования охраны труда.',
      },
    ],
  };
}

export function exampleStudentProject(inputCtx: AiPromptContext = defaultAiContext()): Record<string, any> {
  const c = defaultAiContext(inputCtx);
  const f = exampleFlow(c);
  const fio = c.fioList[0] || EXAMPLE_NAMES[0];
  const student = exampleStudent(c, f, 0, fio);
  return {
    version: 1,
    app: 'formulyar',
    role: 'student',
    flow: f,
    students: [student],
    activeStudentId: student.id,
  };
}

export function exampleGroupBackup(inputCtx: AiPromptContext = defaultAiContext()): { app: string; version: number; files: any[] } {
  const c = defaultAiContext(inputCtx);
  const f = exampleFlow(c);
  const requested = Number.isFinite(Number(c.studentCount)) && Number(c.studentCount) > 0 ? Math.round(Number(c.studentCount)) : 2;
  const count = Math.max(1, Math.min(requested, 3));
  const names: string[] = [];
  for (let i = 0; i < count; i++) {
    names.push(c.fioList[i] || EXAMPLE_NAMES[i % EXAMPLE_NAMES.length]);
  }
  const students = names.map((fio, i) => exampleStudent(c, f, i, fio));
  return {
    app: 'formulyar',
    version: 1,
    files: [
      {
        version: 1,
        app: 'formulyar',
        role: 'teacher',
        flow: { ...f, title: `Поток · ${f.group}` },
        students,
        activeStudentId: students[0].id,
      },
    ],
  };
}

export function aiPromptFileName(scenario: AiScenario): string {
  return scenario === 'template'
    ? 'formulyar-prompt-shablon.txt'
    : scenario === 'student'
      ? 'formulyar-prompt-student.txt'
      : 'formulyar-prompt-gruppa.txt';
}
