export interface FioParts {
  surname: string;
  name: string;
  patronymic: string;
}

const MALE_NAME_EXCEPTIONS: Record<string, string> = {
  'павел': 'Павла',
  'лев': 'Льва',
  'пётр': 'Петра',
  'петр': 'Петра',
};

const MALE_NAMES_ENDING_IN_A: string[] = ['никита', 'илья', 'данила', 'данило', 'кузьма', 'фома', 'савва', 'лука', 'аким', 'микита', 'гаврила'];

/** Убирает нумерацию («1.», «1)», «1:»), лишние пробелы и завершающие двоеточия/точки с запятой. */
export function cleanFio(raw: string): string {
  let s = (raw || '').replace(/\u00a0/g, ' ').trim();
  s = s.replace(/^\s*\d+\s*[.):]\s*/, '');
  s = s.replace(/[:;]\s*$/, '').trim();
  s = s.replace(/[._]+\s*$/g, '').trim();
  s = s.replace(/\s+/g, ' ');
  // «Фамилия И.О.» → «Фамилия И. О.»
  s = s.replace(/([А-ЯЁA-Z])\.(?=[А-ЯЁA-Z]\.)/g, '$1. ');
  return s;
}

export function splitFio(raw: string): FioParts {
  const fio = cleanFio(raw);
  const tokens = fio.split(' ').filter(Boolean);
  if (tokens.length === 0) return { surname: '', name: '', patronymic: '' };
  if (tokens.length === 1) return { surname: tokens[0], name: '', patronymic: '' };
  return {
    surname: tokens[0],
    name: tokens[1],
    patronymic: tokens.slice(2).join(' '),
  };
}

export function genderOf(raw: string): 'm' | 'f' {
  const { name, patronymic } = splitFio(raw);
  const p = patronymic.toLowerCase();
  if (p.endsWith('ич')) return 'm';
  if (p.endsWith('на')) return 'f';
  const n = name.toLowerCase();
  if (!n) return 'm';
  if (MALE_NAMES_ENDING_IN_A.includes(n)) return 'm';
  if (/[ая]$/.test(n)) return 'f';
  return 'm';
}

function declineSurname(surname: string, gender: 'm' | 'f'): string {
  const s = surname.trim();
  if (!s) return s;
  const l = s.toLowerCase();
  if (/(ых|их)$/.test(l)) return s; // Черных, Долгих — не склоняются
  if (/(аго|яго|ово|ево|ёво|ко|енко|о|е|ё|у|ю|э|и)$/.test(l)) return s; // Глушко, Шевченко, Дюма, Гёте…
  if (gender === 'f') {
    if (/(ова|ева|ёва|ина|ына)$/.test(l)) return s.slice(0, -1) + 'ой';
    if (/ая$/.test(l)) return s.slice(0, -2) + 'ой';
    if (/яя$/.test(l)) return s.slice(0, -2) + 'ей';
    if (/а$/.test(l)) return s.slice(0, -1) + 'ы';
    if (/я$/.test(l)) return s.slice(0, -1) + 'и';
    return s; // женские фамилии на согласную и -ь не склоняются
  }
  if (/ий$/.test(l)) return s.slice(0, -2) + 'ия';
  if (/ой$/.test(l)) return s.slice(0, -2) + 'ого';
  if (/ый$/.test(l)) return s.slice(0, -2) + 'ого';
  if (/й$/.test(l)) return s.slice(0, -1) + 'я';
  if (/ь$/.test(l)) return s.slice(0, -1) + 'я';
  if (/а$/.test(l)) return s.slice(0, -1) + 'ы';
  if (/я$/.test(l)) return s.slice(0, -1) + 'и';
  return s + 'а';
}

function declineName(name: string, gender: 'm' | 'f'): string {
  const s = name.trim();
  if (!s) return s;
  const l = s.toLowerCase();
  if (/\.$/.test(s) || /^[А-ЯЁA-Z]\.?$/.test(s)) return s; // инициалы не склоняем
  if (gender === 'm') {
    if (MALE_NAME_EXCEPTIONS[l]) return MALE_NAME_EXCEPTIONS[l];
    if (/ий$/.test(l)) return s.slice(0, -2) + 'ия';
    if (/ей$/.test(l)) return s.slice(0, -2) + 'ея';
    if (/ай$/.test(l)) return s.slice(0, -2) + 'ая';
    if (/ой$/.test(l)) return s.slice(0, -2) + 'оя';
    if (/й$/.test(l)) return s.slice(0, -1) + 'я';
    if (/ь$/.test(l)) return s.slice(0, -1) + 'я';
    if (/а$/.test(l)) return s.slice(0, -1) + 'ы';
    if (/я$/.test(l)) return s.slice(0, -1) + 'и';
    return s + 'а';
  }
  if (/ия$/.test(l)) return s.slice(0, -1) + 'и';
  if (/я$/.test(l)) return s.slice(0, -1) + 'и';
  if (/а$/.test(l)) return s.slice(0, -1) + 'ы';
  if (/ь$/.test(l)) return s.slice(0, -1) + 'и';
  return s;
}

function declinePatronymic(patronymic: string, gender: 'm' | 'f'): string {
  const s = patronymic.trim();
  if (!s) return s;
  if (gender === 'm') return s.endsWith('а') ? s : s + 'а';
  if (/а$/.test(s)) return s.slice(0, -1) + 'ы';
  if (/я$/.test(s)) return s.slice(0, -1) + 'и';
  return s;
}

/** Родительный падеж ФИО: «Маркин Матвей Игоревич» → «Маркина Матвея Игоревича». */
export function declineFioGenitive(fio: string): string {
  const { surname, name, patronymic } = splitFio(fio);
  if (!surname) return '';
  const g = genderOf(fio);
  return [declineSurname(surname, g), declineName(name, g), declinePatronymic(patronymic, g)].filter(Boolean).join(' ');
}

/** Безопасное имя папки/файла из ФИО: «Иванов Иван Иванович» → «Иванов_И_И». */
export function fioFileStem(fio: string): string {
  const { surname, name, patronymic } = splitFio(fio);
  const parts = [surname];
  if (name) parts.push(name[0].toUpperCase());
  if (patronymic) parts.push(patronymic[0].toUpperCase());
  const stem = parts.join('_').replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, '_').replace(/_+/g, '_').replace(/_$/, '');
  return stem || 'Без_ФИО';
}

/** Сокращённое ФИО для списков: «Иванов И. И.». */
export function shortFio(fio: string): string {
  const { surname, name, patronymic } = splitFio(fio);
  if (!surname) return 'Без ФИО';
  const parts = [surname];
  if (name) parts.push(name[0].toUpperCase() + '.');
  if (patronymic) parts.push(patronymic[0].toUpperCase() + '.');
  return parts.join(' ');
}

/** tolerant splitting for roster lines: «Иванов Иван Иванович» or «Иванов И. И.». */
export function looksLikeFio(line: string): boolean {
  const clean = cleanFio(line);
  if (!clean) return false;
  if (!/[А-Яа-яЁёA-Za-z]/.test(clean)) return false;
  return clean.split(' ').length >= 2;
}
