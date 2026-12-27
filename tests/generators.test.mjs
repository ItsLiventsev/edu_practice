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
  st.onReview = false;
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
  assert.ok(diary.includes('Маркина Матвея Игоревича'), 'нет ФИО в родительном падеже в карточке инструктажа');
  const attStudent = docText(await core.generateDocx('attestation', { flow: state.flow, student: st, role: 'student' }));
  assert.ok(attStudent.includes('на проверку руководителю'));
  const attTeacher = docText(await core.generateDocx('attestation', { flow: state.flow, student: st, role: 'teacher' }));
  assert.ok(!attTeacher.includes('на проверку руководителю'));
  const charF = docText(await core.generateDocx('characteristic', { flow: state.flow, student: addSecondStudent(state), role: 'teacher' }));
  assert.ok(charF.includes('проходила'));
  assert.ok(charF.includes('Ашхатоян'));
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
    .replace(/&amp;/g, '&');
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
