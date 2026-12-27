import test from 'node:test';
import assert from 'node:assert/strict';
import { unzipSync, strFromU8 } from 'fflate';
import * as core from '../dist/core.mjs';

function makeState() {
  const state = core.createProject('teacher');
  const flow = state.flow;
  Object.assign(flow, {
    group: 'СА292',
    course: '2',
    periodFrom: '2026-12-01',
    periodTo: '2026-12-28',
    hours: 144,
    collegeSupervisor: 'Ливенцев К. А.',
  });
  flow.organization = {
    name: 'АНО "Астра Академия"',
    address: 'г. Москва, Огородный проезд, дом 16/1, строение 5, помещение 203',
    supervisor: 'Ильин Д. А.',
    position: 'практикант',
  };
  const st = state.students[0];
  st.fio = 'Маркин Матвей Игоревич';
  st.organization = { ...flow.organization };
  st.topic = 'Тестирование отказоустойчивости сети (имитировать выход из строя канала связи, наблюдать поведение сети и оформить выводы).';
  st.summary = 'В отчёте рассматриваются основные принципы обеспечения отказоустойчивости компьютерных сетей, анализ поведения сети и разработка рекомендаций по повышению её надёжности.';
  st.schedule = core.distributeSchedule(st.schedule, flow.periodFrom, flow.periodTo);
  st.diary = core.diaryFromSchedule(st.schedule, st.diary);
  st.briefingDate = '2026-12-01';
  const set = core.getCompetenceSet(flow.specialtyCode, flow.pmCode);
  for (const p of set.pk) st.pkGrades[p.code] = 5;
  for (const o of set.ok) st.okGrades[o.code] = 4;
  st.characteristic = {
    ...st.characteristic,
    attendDays: null,
    missedDays: 0,
    missedDisrespect: 0,
    programDone: true,
    grade: 'отлично',
    disciplineRemark: false,
    safetyRemark: false,
    incentives: '',
    special: 'Выполняет задания вовремя, ответственный.',
  };
  return state;
}

function addSecondStudent(state) {
  const flow = state.flow;
  const st = core.createStudent(flow, 'Ашхатоян Арина Арамовна');
  st.organization = {
    name: 'ООО «Марло Групп»',
    address: 'г. Москва, ул. Нежинская, д. 15, к. 3',
    supervisor: 'Пашков Демьян Владимирович',
    position: 'практикант',
  };
  st.topic = 'Резервное копирование';
  st.summary = 'Настройка резервного копирования.';
  st.schedule = core.distributeSchedule(st.schedule, flow.periodFrom, flow.periodTo);
  st.diary = core.diaryFromSchedule(st.schedule, st.diary);
  state.students.push(st);
  return st;
}

function docText(bytes) {
  const zip = unzipSync(bytes);
  return strFromU8(zip['word/document.xml']);
}

test('ФИО: склонение, род, имя файла', () => {
  assert.equal(core.declineFioGenitive('Маркин Матвей Игоревич'), 'Маркина Матвея Игоревича');
  assert.equal(core.declineFioGenitive('Иванов Иван Иванович'), 'Иванова Ивана Ивановича');
  assert.equal(core.declineFioGenitive('Иванова Мария Петровна'), 'Ивановой Марии Петровны');
  assert.equal(core.declineFioGenitive('Ашхатоян Арина Арамовна'), 'Ашхатоян Арины Арамовны');
  assert.equal(core.genderOf('Маркин Матвей Игоревич'), 'm');
  assert.equal(core.genderOf('Ашхатоян Арина Арамовна'), 'f');
  assert.equal(core.fioFileStem('Иванов Иван Иванович'), 'Иванов_И_И');
});

test('Рабочие дни и автораспределение плана', () => {
  assert.equal(core.countWorkdays('2026-12-01', '2026-12-28'), 20);
  const items = [
    { id: '1', work: 'Инструктаж', start: '', end: '', days: 1 },
    { id: '2', work: 'Работа', start: '', end: '', days: 3 },
    { id: '3', work: 'Сдача', start: '', end: '', days: 1 },
  ];
  const res = core.distributeSchedule(items, '2026-12-01', '2026-12-28');
  assert.equal(res[0].start, '2026-12-01');
  assert.equal(res[2].end, '2026-12-28');
  // точное совпадение суммы весов с числом рабочих дней даёт веса без масштабирования
  const exact = core.distributeSchedule(
    [1, 3, 5, 5, 5, 1].map((days, i) => ({ id: String(i), work: `Пункт ${i + 1}`, start: '', end: '', days })),
    '2026-12-01',
    '2026-12-28',
  );
  assert.equal(exact[0].end, '2026-12-01');
  assert.equal(exact[1].start, '2026-12-02');
  assert.equal(exact[1].end, '2026-12-04');
  assert.equal(exact[5].start, '2026-12-28');
  assert.equal(exact[5].end, '2026-12-28');
  // все назначенные дни — рабочие
  for (const it of res) {
    for (const d of [it.start, it.end]) assert.equal(core.isWorkday(d), true, d);
  }
  const total = res.reduce((acc, it) => acc + core.countWorkdays(it.start, it.end), 0);
  assert.equal(total, 20);
  // даты не пересекаются и идут по порядку
  assert.ok(core.compareIso(res[0].end, res[1].start) < 0);
  assert.ok(core.compareIso(res[1].end, res[2].start) < 0);
});

test('Форматы дат', () => {
  assert.equal(core.fmtDot('2026-12-01'), '01.12.2026');
  assert.equal(core.fmtLong('2026-12-28'), '«28» декабря 2026 г.');
  assert.equal(core.periodDot('2026-12-01', '2026-12-28'), 'с 01.12.2026 г. по 28.12.2026 г.');
  assert.equal(core.fmtRange('2026-12-01', '2026-12-04'), '01.12.2026 – 04.12.2026');
  assert.equal(core.fmtRange('2026-12-01', '2026-12-01'), '01.12.2026');
});

test('Импорт списка: двоеточия, нумерация, CSV', () => {
  const rows = core.parseRoster('1. Иванов Иван Иванович:\n2) Петров Пётр Петрович\n\nИванов Иван Иванович\nСидорова Анна Сергеевна; ООО «Ромашка»; г. Москва; Иванов И. И.');
  assert.equal(rows.length, 3);
  assert.equal(rows[0].fio, 'Иванов Иван Иванович');
  assert.equal(rows[1].fio, 'Петров Пётр Петрович');
  assert.equal(rows[2].organization.name, 'ООО «Ромашка»');
  assert.equal(rows[2].organization.supervisor, 'Иванов И. И.');
});

test('DOCX: четыре документа собираются, без пустых значений и жёстких высот', async () => {
  const state = makeState();
  const st = state.students[0];
  for (const role of ['student', 'teacher']) {
    for (const kind of ['assignment', 'diary', 'attestation', 'characteristic']) {
      const bytes = await core.generateDocx(kind, { flow: state.flow, student: st, role });
      assert.ok(bytes.length > 5000, `${kind} слишком мал`);
      const zip = unzipSync(bytes);
      assert.ok(zip['word/document.xml'], `${kind}: нет document.xml`);
      const xml = strFromU8(zip['word/document.xml']);
      assert.ok(xml.includes('Маркин'), `${kind}: нет ФИО`);
      assert.ok(!/undefined|NaN/.test(xml), `${kind}: есть undefined/NaN`);
      assert.ok(!xml.includes('{{'), `${kind}: остались плейсхолдеры`);
      if (kind !== 'characteristic') {
        assert.ok(/<w:tbl>/.test(xml), `${kind}: нет таблиц`);
        assert.ok(/w:cantSplit|w:cantSplit="true"/.test(xml), `${kind}: нет cantSplit`);
        assert.ok(xml.includes('w:tblHeader'), `${kind}: нет повтора заголовка`);
      }
      assert.ok(!/w:hRule="exact"/.test(xml), `${kind}: есть жёсткая высота строки`);
      assert.ok(xml.includes('Times New Roman') || xml.includes('w:rFonts'), `${kind}: нет Times New Roman`);
    }
  }
  const diary = docText(await core.generateDocx('diary', { flow: state.flow, student: st, role: 'student' }));
  assert.ok(diary.includes('01.12.2026'));
  assert.ok(diary.replace(/\u00A0/g, ' ').includes('Маркина Матвея Игоревича'), 'нет ФИО в родительном падеже в карточке инструктажа');
  const attStudent = docText(await core.generateDocx('attestation', { flow: state.flow, student: st, role: 'student' }));
  assert.ok(!attStudent.includes('на проверку'), 'сноски «на проверку» быть не должно');
  const charStudent = docText(await core.generateDocx('characteristic', { flow: state.flow, student: st, role: 'student' }));
  assert.ok(!charStudent.includes('на проверку'), 'в характеристике сноски «на проверку» быть не должно');
  const charF = docText(await core.generateDocx('characteristic', { flow: state.flow, student: addSecondStudent(state), role: 'teacher' }));
  assert.ok(charF.includes('проходила'));
  assert.ok(charF.includes('Ашхатоян'));
});

test('Оценки: сокращения с точкой и нормализация старых файлов', () => {
  assert.equal(core.normalizeGradeLabel('5 (отл)'), '5 (отл.)');
  assert.equal(core.normalizeGradeLabel('4 (хор)'), '4 (хор.)');
  assert.equal(core.normalizeGradeLabel('3 (удовл)'), '3 (удовл.)');
  assert.equal(core.normalizeGradeLabel('2 (неуд)'), '2 (неуд.)');
  assert.equal(core.normalizeGradeLabel('5 (отл.)'), '5 (отл.)');
  assert.equal(core.normalizeGradeLabel('отлично'), 'отлично');
  const state = makeState();
  state.students[0].diary = [{ id: 'd1', work: 'Работа', start: '2026-12-01', end: '2026-12-01', grade: '5 (отл)' }];
  state.students[0].characteristic.grade = '4 (хор)';
  const round = core.normalizeProject(JSON.parse(JSON.stringify(state)));
  assert.equal(round.students[0].diary[0].grade, '5 (отл.)');
  assert.equal(round.students[0].characteristic.grade, '4 (хор.)');
});

test('DOCX: стресс-случай — длинное ФИО, 40 строк дневника, длинные поля', async () => {
  const state = makeState();
  const st = state.students[0];
  st.fio = 'Константинопольский-Преображенский Александр Александрович';
  st.topic = 'Очень длинная тема индивидуального задания, которая проверяет перенос строк в таблице задания и не должна ломать вёрстку. '.repeat(4).trim();
  st.summary = 'Краткое содержание с длинным текстом. '.repeat(20).trim();
  st.organization.name = 'Очень длинное наименование организации с кавычками «Пример» и обособленным подразделением в городе Москве';
  st.organization.address = 'г. Москва, ул. Очень длинная улица, дом 123, корпус 4, строение 5, помещение 678, этаж 9';
  st.diary = Array.from({ length: 40 }, (_, i) => ({
    id: `d${i}`,
    work: `Работа номер ${i + 1}: настройка оборудования, проверка и документирование результатов.`,
    start: '2026-12-01',
    end: '2026-12-02',
    grade: i % 2 ? '5' : '',
  }));
  st.characteristic.special = 'Длинный текст характеристики.\n'.repeat(12).trim();
  for (const kind of ['assignment', 'diary', 'attestation', 'characteristic']) {
    const bytes = await core.generateDocx(kind, { flow: state.flow, student: st, role: 'student' });
    const xml = docText(bytes);
    assert.ok(xml.includes('Константинопольский-Преображенский'), `${kind}: ФИО потеряно`);
    assert.ok(!/undefined|NaN/.test(xml), `${kind}: мусор в тексте`);
    assert.ok(!/w:hRule="exact"/.test(xml), `${kind}: жёсткая высота`);
  }
});

test('Индивидуальное задание: формат по образцу (подчёркивания, подписи, таблицы)', async () => {
  const state = makeState();
  const st = state.students[0];
  const xml = docText(await core.generateDocx('assignment', { flow: state.flow, student: st, role: 'teacher' }));
  const plain = xml
    .replace(/<[^>]+>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\u00A0/g, ' ');
  // подчёркнутые значения
  assert.ok(/<w:u w:val="single"\/>/.test(xml), 'нет подчёркиваний значений');
  // ФИО подчёркнуто и после него — нижнее подчёркивание
  const fi = xml.indexOf('Маркин');
  assert.ok(fi > -1);
  const frag = xml.slice(fi, fi + 600);
  assert.ok(/<w:u w:val="single"\/>/.test(xml.slice(Math.max(0, fi - 250), fi + 100)), 'ФИО не подчёркнуто');
  assert.ok(/_{10,}/.test(frag), 'нет нижнего подчёркивания после ФИО');
  // подпись под ФИО — отдельной строкой/ячейкой
  assert.ok(plain.includes('(ФИО обучающегося)'));
  assert.ok(plain.includes('Группа СА292 Курс 2'));
  assert.ok(plain.includes('Специальность/профессия 09.02.06 Сетевое и системное администрирование'));
  assert.ok(plain.includes('Вид практики (учебная/ производственная/ производственная практика (преддипломная)'));
  assert.ok(plain.includes('Наименование профессионального модуля ПМ.01 Настройка сетевой инфраструктуры'));
  assert.ok(plain.includes('Организация) '));
  assert.ok(plain.includes('АНО "Астра Академия"'));
  assert.ok(plain.includes('Период проведения практики с 01.12.2026 г. по 28.12.2026 г.'));
  assert.ok(plain.includes('Объем часов практики 144 часов'));
  assert.ok(plain.includes('С программой практики ознакомлен:'));
  assert.ok(plain.includes('Обучающийся Маркин Матвей Игоревич'));
  assert.ok(plain.includes('ФИО') && plain.includes('подпись'));
  assert.ok(plain.includes('Руководитель практики от ГБПОУ КАИТ № 20'));
  // порядок полей: 4 → 5 → … → 11
  assert.ok(plain.indexOf('Организация)') < plain.indexOf('Вид практики (учебная/'));
  // таблица полей без рамок, таблица плана — в рамке
  assert.ok(/<w:tbl>/.test(xml));
});

test('DOCX: ФИО не рвётся и подчёркивания не ломаются', async () => {
  const state = makeState();
  const st = state.students[0];
  st.fio = 'Горошков Денис Борисович';
  const xml = docText(await core.generateDocx('assignment', { flow: state.flow, student: st, role: 'student' }));
  // внутри ФИО пробелы неразрывные
  assert.ok(xml.includes('Горошков\u00A0Денис\u00A0Борисович'), 'ФИО должно быть на неразрывных пробелах');
  // в блоке замечаний — одна неразрывная линия, а не несколько строк подряд
  assert.ok(!/_{60,}\s*<\/w:t>[\s\S]{0,200}_{4,5}<\/w:t>/.test(xml), 'линия подчёркивания не должна разрываться');
  // в карточке инструктажа ФИО и подписи держатся одной строкой
  const diary = docText(await core.generateDocx('diary', { flow: state.flow, student: st, role: 'student' }));
  assert.ok(diary.includes('Горошков\u00A0Денис\u00A0Борисович'), 'ФИО в дневнике должно быть неразрывным');
  assert.ok(!diary.includes('на проверку'));
});

test('XLSX: табель по организациям и месяцам', () => {
  const state = makeState();
  addSecondStudent(state);
  const res = core.buildTabyelWorkbook(state.flow, state.students);
  const zip = unzipSync(res.data);
  assert.ok(zip['xl/workbook.xml']);
  assert.ok(zip['xl/styles.xml']);
  const wb = strFromU8(zip['xl/workbook.xml']);
  assert.equal((wb.match(/<sheet /g) || []).length, 2, 'должно быть два листа — по организации');
  assert.ok(wb.includes('Астра Академия'));
  const s1 = strFromU8(zip['xl/worksheets/sheet1.xml']);
  assert.ok(s1.includes('Табель прохождения производственной практики обучающимися'));
  assert.ok(s1.includes('Фамилия Имя Отчество'));
  assert.ok(s1.includes('>X<'), 'нет отметок X');
  assert.ok(s1.includes('<mergeCell '), 'нет объединённых ячеек');
  assert.ok(strFromU8(zip['xl/styles.xml']).includes('Times New Roman'));

  // период на два месяца → 2 организации × 2 месяца = 4 листа
  state.flow.periodTo = '2027-01-15';
  const res2 = core.buildTabyelWorkbook(state.flow, state.students);
  const wb2 = strFromU8(unzipSync(res2.data)['xl/workbook.xml']);
  assert.equal((wb2.match(/<sheet /g) || []).length, 4);
});

test('Табель: редактируемые отметки (X, Н, БЛ, Э) и итог', () => {
  const state = makeState();
  addSecondStudent(state);
  const st = state.students[0];
  const before = core.tabyelStudentRow(st, state.flow, 2026, 12);
  const work = before.marks.filter((m) => m.mark === 'X');
  assert.ok(work.length > 4, 'по умолчанию рабочие дни отмечены X');
  const sick = work[1].iso;
  const absent = work[2].iso;
  const remote = work[3].iso;
  st.tabyelMarks = { [sick]: 'БЛ', [absent]: 'Н', [remote]: 'Э', [work[0].iso]: '' };
  const row = core.tabyelStudentRow(st, state.flow, 2026, 12);
  const byIso = Object.fromEntries(row.marks.map((m) => [m.iso, m]));
  assert.equal(byIso[sick].mark, 'БЛ');
  assert.equal(byIso[sick].manual, true);
  assert.equal(byIso[absent].mark, 'Н');
  assert.equal(byIso[remote].mark, 'Э');
  assert.equal(byIso[work[0].iso].mark, '', 'ручное снятие отметки сохраняется');
  assert.equal(row.worked, before.worked - 4, 'отработанных дней стало меньше на 4');
  assert.equal(core.tabyelRowTotal(row, true, null), row.worked);

  const res = core.buildTabyelWorkbook(state.flow, state.students);
  const s1 = strFromU8(unzipSync(res.data)['xl/worksheets/sheet1.xml']);
  assert.ok(s1.includes('>БЛ<'), 'БЛ должен попасть в XLSX');
  assert.ok(s1.includes('>Н<'), 'Н должен попасть в XLSX');
  assert.ok(s1.includes('>Э<'), 'Э должен попасть в XLSX');

  // модель табеля для предпросмотра
  const model = core.buildTabyelModel(state.flow, state.students);
  assert.equal(model.sheets.length, 2);
  const mine = model.sheets.find((s) => s.orgName.includes('Астра'));
  assert.ok(mine);
  assert.ok(mine.manualMarks.includes('БЛ'));

  // нормализация старых/ручных значений
  assert.deepEqual(core.normalizeTabyelMarks({ '2026-12-01': 'x', '2026-12-02': 'бл', '2026-12-03': '', bad: 'X' }), {
    '2026-12-01': 'X',
    '2026-12-02': 'БЛ',
    '2026-12-03': '',
  });
});

test('ZIP-пакеты: один студент и весь поток', async () => {
  const state = makeState();
  addSecondStudent(state);
  const single = await core.buildSinglePackage(state, state.students[0].id);
  const singleZip = unzipSync(single.data);
  assert.equal(Object.keys(singleZip).length, 5);
  assert.ok(singleZip['Маркин_М_И/01_Индивидуальное_задание.docx']);
  assert.ok(singleZip['Маркин_М_И/05_Табель_практики.xlsx']);
  assert.ok(single.fileName.endsWith('.zip'));

  const full = await core.buildFlowPackage(state);
  const flowZip = unzipSync(full.data);
  assert.equal(Object.keys(flowZip).length, 9);
  assert.ok(flowZip['СА292/Маркин_М_И/03_Аттестационный_лист.docx']);
  assert.ok(flowZip['СА292/Ашхатоян_А_А/02_Дневник_практики.docx']);
  assert.ok(flowZip['_Табели/Табель_практики_СА292.xlsx']);
});

test('Нормализация проекта переживает экспорт/импорт', () => {
  const state = makeState();
  const round = core.normalizeProject(JSON.parse(JSON.stringify(state)));
  assert.equal(round.flow.group, 'СА292');
  assert.equal(round.students[0].fio, 'Маркин Матвей Игоревич');
  assert.equal(round.students[0].schedule.length, state.students[0].schedule.length);
  assert.throws(() => core.normalizeProject({ hello: 1 }));
});

test('Синхронизация табеля и характеристики, оценка по среднему', async () => {
  const state = makeState();
  const st = state.students[0];
  const base = core.attendanceInfo(state.flow, st);
  assert.equal(base.source, 'calendar');
  assert.equal(base.value, core.countWorkdays(state.flow.periodFrom, state.flow.periodTo));
  const work = core.tabyelStudentRow(st, state.flow, 2026, 12).marks.filter((m) => m.mark === 'X');
  st.tabyelMarks = { [work[0].iso]: 'БЛ' };
  const att = core.attendanceInfo(state.flow, st);
  assert.equal(att.hasManual, true);
  assert.equal(att.source, 'tabyel');
  assert.equal(att.value, base.calendar - 1);
  assert.equal(att.mismatch, false);
  st.characteristic.attendDays = 999;
  assert.equal(core.attendanceInfo(state.flow, st).mismatch, true);
  assert.ok(core.validateStudent(state.flow, st).some((i) => i.field === 'attendDays'), 'нет предупреждения о расхождении');
  const charXml = docText(await core.generateDocx('characteristic', { flow: state.flow, student: st, role: 'teacher' }));
  assert.ok(charXml.includes(`количество выходов на практику ${base.calendar - 1} дней`), 'в DOCX должен попасть итог табеля');
  // оценка по среднему
  const gh = core.gradeHint(state.flow, st);
  assert.ok(gh && gh.avg > 0);
  assert.equal(core.gradeFromAverage(4.6).word, 'отлично');
  assert.equal(core.gradeFromAverage(3.6).word, 'хорошо');
  assert.equal(core.gradeFromAverage(2.6).short, '3 (удовл.)');
  assert.equal(core.gradeFromAverage(2.1).word, 'неудовлетворительно');
});

test('Похожие ФИО и чтение XLSX', () => {
  const similar = core.findSimilarFios('Маркин Матвей Игоревичь', ['Маркин Матвей Игоревич', 'Ашхатоян Арина Арамовна']);
  assert.deepEqual(similar, ['Маркин Матвей Игоревич']);
  assert.deepEqual(core.findSimilarFios('Сидорова Анна Сергеевна', ['Маркин Матвей Игоревич']), []);
  const state = makeState();
  const res = core.buildTabyelWorkbook(state.flow, state.students);
  const rows = core.readXlsxRows(res.data);
  assert.ok(rows.some((r) => r.includes('Фамилия Имя Отчество')), 'XLSX-ридер должен видеть строки листа');
  assert.ok(rows.some((r) => r.some((c) => c.includes('Маркин'))), 'XLSX-ридер должен видеть ФИО');
});

test('Валидация: сообщение о расхождении выходов и проверка дат плана/дневника', () => {
  const state = makeState();
  const st = state.students[0];
  // корректные даты — предупреждений о датах быть не должно
  let issues = core.validateStudent(state.flow, st);
  assert.equal(issues.some((i) => i.message.includes('за пределами периода') || i.message.includes('раньше даты начала')), false);

  // расхождение выходов: в сообщении должны быть оба числа, а не пустые скобки
  const work = core.tabyelStudentRow(st, state.flow, 2026, 12).marks.filter((m) => m.mark === 'X');
  st.tabyelMarks = { [work[0].iso]: 'БЛ' };
  st.characteristic.attendDays = 999;
  const att = core.attendanceInfo(state.flow, st);
  issues = core.validateStudent(state.flow, st);
  const mismatch = issues.find((i) => i.field === 'attendDays');
  assert.ok(mismatch, 'должно быть предупреждение о расхождении');
  assert.ok(mismatch.message.includes('(999)'), mismatch.message);
  assert.ok(mismatch.message.includes(`(${att.tabyel})`), mismatch.message);
  assert.ok(!mismatch.message.includes('()'), mismatch.message);

  // календарный план: дата вне периода и окончание раньше начала
  st.schedule = [{ id: 's1', work: 'Работа', start: '2026-11-30', end: '2026-12-02', days: 1 }];
  issues = core.validateStudent(state.flow, st);
  assert.ok(issues.some((i) => i.field === 'schedule' && i.message.includes('за пределами периода')));
  st.schedule = [{ id: 's1', work: 'Работа', start: '2026-12-10', end: '2026-12-05', days: 1 }];
  issues = core.validateStudent(state.flow, st);
  assert.ok(issues.some((i) => i.field === 'schedule' && i.message.includes('раньше даты начала')));

  // дневник: порядок дат, границы периода, отсутствие дат
  st.diary = [{ id: 'd1', work: 'Работа', start: '2026-12-20', end: '2026-12-10', grade: '' }];
  issues = core.validateStudent(state.flow, st);
  assert.ok(issues.some((i) => i.field === 'diary' && i.message.includes('раньше даты начала')));
  st.diary = [{ id: 'd1', work: 'Работа', start: '2027-01-10', end: '2027-01-11', grade: '' }];
  issues = core.validateStudent(state.flow, st);
  assert.ok(issues.some((i) => i.field === 'diary' && i.message.includes('за пределами периода')));
  st.diary = [{ id: 'd1', work: 'Работа', start: '', end: '', grade: '' }];
  issues = core.validateStudent(state.flow, st);
  assert.ok(issues.some((i) => i.field === 'diary' && i.message.includes('не у всех записей заполнены даты')));
});

test('Импорт табеля из XLSX: разбор листов и восстановление отметок', () => {
  const state = makeState();
  const st2 = addSecondStudent(state);
  const st = state.students[0];
  const work = core.tabyelStudentRow(st, state.flow, 2026, 12).marks.filter((m) => m.mark === 'X');
  st.tabyelMarks = { [work[0].iso]: 'БЛ', [work[1].iso]: 'Н', [work[2].iso]: 'Э', [work[3].iso]: '' };
  const work2 = core.tabyelStudentRow(st2, state.flow, 2026, 12).marks.filter((m) => m.mark === 'X');
  st2.tabyelMarks = { [work2[0].iso]: 'V' };

  const res = core.buildTabyelWorkbook(state.flow, state.students);
  const sheets = core.readXlsxSheets(res.data);
  assert.equal(sheets.length, 2, 'по листу на организацию');
  const parsed = sheets.map((rows) => core.parseTabyelRows(rows));
  assert.ok(parsed.every(Boolean), 'все листы должны разбираться');
  assert.ok(parsed.every((s) => s.year === 2026 && s.month === 12));

  // новый проект с теми же ФИО, но без отметок
  const fresh = makeState();
  const fresh2 = addSecondStudent(fresh);
  fresh.students[0].fio = st.fio;
  fresh2.fio = st2.fio;
  const apply = core.applyImportedTabyel(fresh.flow, fresh.students, parsed);
  assert.equal(apply.matchedStudents, 2);
  assert.equal(apply.unmatched.length, 0);
  const byId = Object.fromEntries(apply.updates.map((u) => [u.studentId, u.marks]));
  const m1 = byId[fresh.students[0].id];
  assert.equal(m1[work[0].iso], 'БЛ');
  assert.equal(m1[work[1].iso], 'Н');
  assert.equal(m1[work[2].iso], 'Э');
  assert.equal(m1[work[3].iso], '', 'снятая вручную отметка сохраняется');
  assert.equal(Object.prototype.hasOwnProperty.call(m1, work[4].iso), false, 'рабочий день без правок не становится ручной отметкой');
  const m2 = byId[fresh2.id];
  assert.equal(m2[work2[0].iso], 'V');

  // один студент в файле и один в проекте — сопоставляется даже при отличающемся ФИО
  const single = makeState();
  single.students[0].fio = 'Другой Студент Иванович';
  const markinSheet = parsed.find((s) => s.students.some((r) => r.fio.includes('Маркин')));
  assert.ok(markinSheet);
  const singleRes = core.applyImportedTabyel(single.flow, single.students, [markinSheet]);
  assert.equal(singleRes.matchedStudents, 1);

  // несколько студентов с другими ФИО — совпадений нет
  const multi = makeState();
  addSecondStudent(multi);
  multi.students[0].fio = 'Неизвестный Один';
  multi.students[1].fio = 'Неизвестный Два';
  const noMatch = core.applyImportedTabyel(multi.flow, multi.students, parsed);
  assert.equal(noMatch.matchedStudents, 0);
  assert.equal(noMatch.unmatched.length, 2);

  // в чужом файле без шапки табеля разбор возвращает null
  assert.equal(core.parseTabyelRows([['Просто', 'таблица']]), null);
});

test('Промпты для ИИ и примеры JSON (страница «Роботы»)', () => {
  const ctx = core.defaultAiContext({
    group: 'СА292',
    specialtyCode: '09.02.06',
    pmCode: 'ПМ.01',
    periodFrom: '2026-12-01',
    periodTo: '2026-12-28',
    studentCount: 4,
    fioList: ['Иванов Иван Иванович', 'Петрова Анна Сергеевна'],
    pkCodes: ['ПК 1.1', 'ПК 1.2'],
    okCodes: ['ОК 01'],
    extra: 'Сделать упор на диагностику сети',
    onlyFictional: true,
  });

  const tPrompt = core.buildAiPrompt('template', ctx);
  assert.ok(tPrompt.includes('СА292'));
  assert.ok(tPrompt.includes('"templates"'));
  assert.ok(tPrompt.includes('2026-12-01'));
  assert.ok(tPrompt.includes('Сделать упор на диагностику сети'));
  assert.ok(tPrompt.includes('только один валидный JSON'));

  const sPrompt = core.buildAiPrompt('student', ctx);
  assert.ok(sPrompt.includes('Иванов Иван Иванович'));
  assert.ok(sPrompt.includes('ПК 1.1'));
  assert.ok(sPrompt.includes('ОК 01'));
  assert.ok(sPrompt.includes('"students"'));
  assert.ok(sPrompt.includes('"diary"'));

  const gPrompt = core.buildAiPrompt('group', ctx);
  assert.ok(gPrompt.includes('на 4 студентов'));
  assert.ok(gPrompt.includes('Петрова Анна Сергеевна'));
  assert.ok(gPrompt.includes('"files"'));
  assert.ok(gPrompt.includes('"pkGrades"'));

  // пример шаблона
  const tpl = core.exampleTemplateFile(ctx);
  assert.equal(tpl.templates.length, 1);
  assert.ok(tpl.templates[0].topic);
  assert.ok(tpl.templates[0].schedule.length >= 3);
  assert.equal(tpl.templates[0].organization.name, ctx.organization.name);
  for (const item of tpl.templates[0].schedule) {
    assert.ok(item.start >= '2026-12-01' && item.end <= '2026-12-28' && item.start <= item.end);
  }

  // пример проекта студента проходит нормализацию и валидацию без ошибок
  const student = core.exampleStudentProject(ctx);
  const normStudent = core.normalizeProject(JSON.parse(JSON.stringify(student)));
  assert.equal(normStudent.role, 'student');
  assert.equal(normStudent.students.length, 1);
  assert.equal(normStudent.students[0].fio, 'Иванов Иван Иванович');
  assert.equal(normStudent.students[0].pkGrades['ПК 1.1'], 5);
  assert.equal(normStudent.students[0].okGrades['ОК 01'], 4);
  const issues = [...core.validateFlow(normStudent.flow), ...core.validateStudent(normStudent.flow, normStudent.students[0])];
  assert.equal(issues.filter((i) => i.level === 'error').length, 0, JSON.stringify(issues));

  // пример потока: один файл-поток, несколько студентов
  const group = core.exampleGroupBackup(ctx);
  assert.equal(group.files.length, 1);
  const normGroup = core.normalizeProject(JSON.parse(JSON.stringify(group.files[0])));
  assert.equal(normGroup.role, 'teacher');
  assert.equal(normGroup.students.length, 3);
  assert.equal(normGroup.students[1].fio, 'Петрова Анна Сергеевна');
  assert.ok(normGroup.students.every((st) => st.fio && st.topic && st.diary.length));

  assert.deepEqual(core.parseFioList(' Иванов Иван Иванович\n\nПетрова Анна Сергеевна '), [
    'Иванов Иван Иванович',
    'Петрова Анна Сергеевна',
  ]);
});

test('Шапка организации: setHeaderLines/resetHeaderLines roundtrip', () => {
  const before = core.getHeaderLines();
  assert.ok(before.length >= 1);
  core.setHeaderLines([{ text: 'Тестовый отдел', size: 22 }, { text: 'Тестовый колледж', size: 28 }]);
  const custom = core.getHeaderLines();
  assert.equal(custom.length, 2);
  assert.equal(custom[0].text, 'Тестовый отдел');
  assert.equal(custom[1].text, 'Тестовый колледж');
  core.setHeaderLines([{ text: '' }, { text: '   ' }]);
  const reverted = core.getHeaderLines();
  assert.equal(reverted.length, before.length, 'Пустые строки должны откатить шапку к образцу');
  core.setHeaderLines([{ text: 'Другой отдел' }, { text: 'Другой колледж' }, { text: 'Лишняя' }, { text: 'Ещё одна' }]);
  const three = core.getHeaderLines();
  assert.equal(three.length, 3, 'Не более трёх строк');
  assert.deepEqual(three.map(l => l.text), ['Другой отдел', 'Другой колледж', 'Лишняя']);
  core.resetHeaderLines();
  assert.equal(core.getHeaderLines().length, before.length);
});
