import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const core = await import(pathToFileURL(path.resolve('dist/core.mjs')).href);

const HELP = `formulyar — документы практики из командной строки

Использование:
  node tools/cli.mjs \`\`<команда>\`\` [параметры]

Команды:
  gen      собрать документы по файлу проекта (.json)
  roster   добавить студентов в файл проекта из текста/CSV (ФИО; организация; адрес; руководитель; должность)
  info     показать состав файла и готовность

Параметры gen:
  --project <file.json>   файл проекта (обязательно)
  --out <dir>             куда собрать (обязательно)
  --all                   пакет потока: папки студентов + общий табель
  --student <id|ФИО>      один студент (по умолчанию — активный)
  --doc <kind>            только один документ: assignment, diary, attestation, characteristic
  --tabyel                только табель (XLSX)
  --role <student|teacher>  роль для сборки (по умолчанию — роль файла)

Пример:
  node tools/cli.mjs gen --project flow.json --out out --all
`;

function arg(name, def) {
  const i = process.argv.indexOf(name);
  if (i < 0) return def;
  const v = process.argv[i + 1];
  return v && !v.startsWith('--') ? v : true;
}

function has(name) {
  return process.argv.includes(name);
}

async function main() {
  const cmd = process.argv[2];
  if (!cmd || cmd === '--help' || cmd === '-h') {
    console.log(HELP);
    return;
  }

  if (cmd === 'info') {
    const project = arg('--project');
    const state = core.normalizeProject(JSON.parse(fs.readFileSync(project, 'utf8')));
    const issues = core.validateFlow(state.flow);
    console.log(`Файл: ${state.flow.title} (${state.role})`);
    console.log(`Группа: ${state.flow.group || '—'}, период: ${state.flow.periodFrom || '—'} — ${state.flow.periodTo || '—'}`);
    for (const i of issues) console.log(`${i.level === 'error' ? '✗' : '!'} ${i.message}`);
    for (const st of state.students) {
      const list = core.validateStudent(state.flow, st);
      console.log(`• ${st.fio || 'Без ФИО'}: ${list.filter((i) => i.level === 'error').length} ошибок, ${list.filter((i) => i.level === 'warn').length} заметок`);
    }
    return;
  }

  if (cmd === 'roster') {
    const project = arg('--project');
    const textFile = arg('--file');
    const state = core.normalizeProject(JSON.parse(fs.readFileSync(project, 'utf8')));
    const text = textFile ? fs.readFileSync(textFile, 'utf8') : fs.readFileSync(0, 'utf8');
    const rows = core.parseRoster(text);
    const existing = new Set(state.students.map((s) => (s.fio || '').trim().toLowerCase()));
    let added = 0;
    for (const row of rows) {
      const key = row.fio.trim().toLowerCase();
      if (!key || existing.has(key)) continue;
      existing.add(key);
      const st = core.createStudent(state.flow, row.fio);
      if (row.organization) st.organization = { ...st.organization, ...row.organization };
      state.students.push(st);
      added++;
    }
    state.updatedAt = Date.now();
    fs.writeFileSync(project, JSON.stringify(state, null, 2));
    console.log(`Добавлено студентов: ${added}`);
    return;
  }

  if (cmd === 'gen') {
    const project = arg('--project');
    const outDir = arg('--out');
    if (!project || !outDir) {
      console.error('Нужны --project и --out. См. --help');
      process.exit(1);
    }
    const state = core.normalizeProject(JSON.parse(fs.readFileSync(project, 'utf8')));
    const role = arg('--role') || state.role;
    fs.mkdirSync(outDir, { recursive: true });

    const roleOnly = has('--doc') || has('--tabyel');
    const write = (rel, data) => {
      const file = path.join(outDir, rel);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, data);
      console.log('  +', rel);
    };

    if (has('--all') && !roleOnly) {
      const res = await core.buildFlowPackage({ ...state, role });
      for (const f of res.files) write(f.path, f.data);
      fs.writeFileSync(path.join(outDir, res.fileName), res.data);
      console.log('Архив:', path.join(outDir, res.fileName));
      return;
    }

    const wanted = arg('--student');
    const student =
      typeof wanted === 'string'
        ? state.students.find((s) => s.id === wanted) || state.students.find((s) => s.fio === wanted) || state.students.find((s) => s.fio.includes(wanted))
        : state.students.find((s) => s.id === state.activeStudentId) || state.students[0];
    if (!student) {
      console.error('Студент не найден');
      process.exit(1);
    }

    if (has('--tabyel')) {
      const res = core.buildTabyelWorkbook(state.flow, [student]);
      write(`${core.fioFileStem(student.fio)}_05_Табель_практики.xlsx`, res.data);
      return;
    }

    const doc = arg('--doc');
    if (doc) {
      if (!core.DOC_KINDS.includes(doc)) {
        console.error(`Неизвестный документ «${doc}». Допустимо: ${core.DOC_KINDS.join(', ')}`);
        process.exit(1);
      }
      const def = core.STUDENT_DOC_FILES.find((d) => d.kind === doc);
      const data = await core.generateDocx(doc, { flow: state.flow, student, role });
      write(`${core.fioFileStem(student.fio)}_${def.file}`, data);
      return;
    }

    const res = await core.buildSinglePackage({ ...state, role }, student.id);
    for (const f of res.files) write(f.path, f.data);
    fs.writeFileSync(path.join(outDir, res.fileName), res.data);
    console.log('Архив:', path.join(outDir, res.fileName));
    return;
  }

  console.error(`Неизвестная команда «${cmd}». См. --help`);
  process.exit(1);
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
