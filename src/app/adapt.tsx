import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Icon } from './icons';
import {
  loadOrgHeader,
  saveOrgHeader,
  resetOrgHeader,
  applyOrgHeader,
  orgConfigJson,
  parseOrgConfigJson,
  type OrgHeader,
} from './org';

export interface AdaptPageProps {
  onBack: () => void;
  onToast: (text: string, kind?: 'error') => void;
}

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

function pluralLines(n: number): string {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'строка';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'строки';
  return 'строк';
}

export function AdaptPage(props: AdaptPageProps) {
  const [org, setOrg] = useState<OrgHeader>(() => loadOrgHeader());
  const [copied, setCopied] = useState(false);
  const [imported, setImported] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    saveOrgHeader(org);
    applyOrgHeader();
  }, [org]);

  const summary = useMemo(() => {
    const lines = [org.line1, org.line2, org.line3].filter((l) => l.trim());
    if (!lines.length) {
      return 'Пусто — в документах показывается образец (подставного колледжа вв 20).';
    }
    return `Заполнены строки шапки: ${lines.length} ${pluralLines(lines.length)}.`;
  }, [org]);

  const patch = (field: keyof OrgHeader, value: string) => {
    setOrg((o) => ({ ...o, [field]: value }));
  };

  const copyConfig = async () => {
    const ok = await copyText(orgConfigJson(org));
    if (ok) {
      setCopied(true);
      props.onToast('Конфигурация скопирована');
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      props.onToast('Не удалось скопировать в буфер обмена', 'error');
    }
  };

  const downloadConfig = () => {
    downloadText('formulyar-org.json', orgConfigJson(org), 'application/json');
    props.onToast('Конфигурация скачана');
  };

  const resetSample = () => {
    resetOrgHeader();
    setOrg({ line1: '', line2: '', line3: '' });
    applyOrgHeader();
    props.onToast('Установлен шаблон образца');
  };

  const importFile = async (e: Event) => {
    const files = (e.currentTarget as HTMLInputElement).files;
    if (!files?.length) return;
    const text = await files[0].text();
    const parsed = parseOrgConfigJson(text);
    if (!parsed) {
      props.onToast('Не удалось разобрать конфигурацию в JSON', 'error');
      return;
    }
    setOrg(parsed);
    setImported(files[0].name);
    props.onToast('Конфигурация загружена');
  };

  return (
    <div class="ai-page">
      <div class="wrap wrap--wide">
        <div class="ai-head">
          <div>
            <p class="eyebrow">Адаптация организации</p>
            <h1 class="ai-title">Адаптация под свой колледж</h1>
            <p class="ai-lede">
              formulyar не знает о вашей организации. Заполните здесь строки шапки — они появятся
              во всех DOCX-документах (задание, дневник, аттестационный лист, характеристика).
              Сохраните конфигурацию в JSON и передавайте её другим колледжам.
            </p>
          </div>
          <button class="btn btn--soft btn--sm" type="button" onClick={props.onBack}>
            <Icon name="arrow-left" size={15} /> Назад
          </button>
        </div>

        <div class="ai-card">
          <h2>1. Шапка организации</h2>
          <p class="ai-note">
            Эти строки идут в DOCX-шаблонах. Если все поля пустые — используется образец
            колледжа, который задан в приложении по умолчанию.
          </p>
          <div class="ai-form-grid">
            <label class="field">
              <span>Строка 1 — название / отделение</span>
              <input
                class="input"
                type="text"
                maxLength={180}
                value={org.line1}
                placeholder="Например: отделение экономики"
                onInput={(e) => patch('line1', (e.currentTarget as HTMLInputElement).value)}
              />
            </label>
            <label class="field">
              <span>Строка 2 — наименование колледжа</span>
              <input
                class="input"
                type="text"
                maxLength={120}
                value={org.line2}
                placeholder="Например: Колледж автономной организации"
                onInput={(e) => patch('line2', (e.currentTarget as HTMLInputElement).value)}
              />
            </label>
            <label class="field">
              <span>Строка 3 — факультеты / отделения</span>
              <input
                class="input"
                type="text"
                maxLength={120}
                value={org.line3}
                placeholder="Например: факультеты № 20"
                onInput={(e) => patch('line3', (e.currentTarget as HTMLInputElement).value)}
              />
            </label>
          </div>
          <div class="org-preview" aria-label="Предпросмотр шапки">
            <div class="org-preview__line is-small">{org.line1.trim() || 'Название колледжа'}</div>
            <div class="org-preview__line">{org.line2.trim() || 'Колледж автономной организации'}</div>
            <div class="org-preview__line">{org.line3.trim() || 'Факультеты № 20'}</div>
          </div>
          <div class="ai-actions">
            <button class="btn btn--soft btn--sm" type="button" onClick={copyConfig}>
              <Icon name="copy" size={15} /> {copied ? 'Скопировано' : 'Скопировать конфиг'}
            </button>
            <button class="btn btn--soft btn--sm" type="button" onClick={downloadConfig}>
              <Icon name="download" size={15} /> Скачать конфиг (.json)
            </button>
            <button class="btn btn--soft btn--sm" type="button" onClick={() => fileRef.current?.click()}>
              <Icon name="upload" size={15} /> Импортировать конфиг
            </button>
            <button class="btn btn--soft btn--sm" type="button" onClick={resetSample}>
              <Icon name="refresh" size={15} /> Сбросить к образцу
            </button>
          </div>
          <small class="ai-note">{summary}{imported ? ` · Импортировано: ${imported}` : ''}</small>
          <input ref={fileRef} type="file" accept=".json,application/json" style={{ display: 'none' }} onChange={importFile} />
        </div>

        <div class="ai-card">
          <h2>2. Что ещё можно настроить</h2>
          <ul class="ai-checklist">
            <li><Icon name="check" size={15} /><span><b>Шапка организации</b> — строки 1–3, идущие в DOCX.</span></li>
            <li><Icon name="check" size={15} /><span><b>Компетенции</b> — ПК и ОК, по которым составляется задание: своё JSON-файлом в <code>src/core/competencies.ts</code>.</span></li>
            <li><Icon name="check" size={15} /><span><b>Шаблоны практики</b> — сохраняйте шаблоны через «Шаблоны практики» и передавайте их в JSON другим колледжам (тот же формат, что и импорт шаблона).</span></li>
            <li><Icon name="check" size={15} /><span><b>Язык и оформление</b> — внешний вид страницы и CSS-классы: <code>src/styles/</code>.</span></li>
            <li><Icon name="check" size={15} /><span><b>Структура документов</b> — свои шаблоны заданий, дневников и характеристик: <code>src/core/docx/</code>.</span></li>
          </ul>
        </div>

        <div class="ai-card">
          <h2>3. Как подрабатывать под свой колледж</h2>
          <p class="ai-note" style="margin-top:0">
            formulyar — открытый инструмент. Для своей организации форкните репозиторий
            <a href="https://github.com/ItsLiventsev/edu_practice" target="_blank" rel="noreferrer"> ItsLiventsev/edu_practice</a>,
            внесите изменения и опубликуйте свой сайт через <i>Settings → Pages</i>.
          </p>
          <ol class="ai-steps">
            <li class="ai-step"><b>Открыть репозиторий</b><span>Скиньте форк <code>ItsLiventsev/edu_practice</code>.</span></li>
            <li class="ai-step"><b>Изменить шапку и цвет</b><span><code>src/core/docx/common.ts</code> (шапка) и <code>src/index.html</code> (заголовок/favicon).</span></li>
            <li class="ai-step"><b>Добавить шаблоны</b><span>Новые шаблоны в <code>src/core/docx/</code>, экспорт через <code>src/core/docx/index.ts</code>.</span></li>
            <li class="ai-step"><b>Добавить компетенции</b><span>Свои ПК/ОК в <code>src/core/competencies.ts</code> или как JSON-файл.</span></li>
            <li class="ai-step"><b>Проверить</b><span><code>npm test</code> — тесты ядра.</span></li>
            <li class="ai-step"><b>Опубликовать</b><span><i>Settings → Pages → GitHub Actions</i> в репозитории.</span></li>
          </ol>
          <p class="ai-note">
            Не нравится какой-то документ? Откройте issue с комментарием к форку или предложите правку через pull request.
            Формат конфигурации шапки — <code>organization-header</code> с полями
            <code>department</code> / <code>college</code> / <code>faculty</code>: один JSON-файл —
            весь набор шапки, его можно пересылать между колледжами.
          </p>
        </div>
      </div>
    </div>
  );
}
