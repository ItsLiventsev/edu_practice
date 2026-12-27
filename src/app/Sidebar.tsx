import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { ProjectState } from '../core/types';
import { fileMeta, fileSearchText, plural, roleLabel, summarizeFile, type Library } from './library';
import { Icon } from './icons';
import { SITE_URL } from './info';

export interface SidebarProps {
  lib: Library;
  activeId: string | null;
  activeFile: ProjectState | null;
  onOpen: (id: string) => void;
  onNewFile: (role: 'student' | 'teacher') => void;
  onRename: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onPin: (id: string) => void;
  onExportFile: (id: string) => void;
  onImportFiles: () => void;
  onOpenLibrary: () => void;
  onToggleSection: (key: 'pinned' | 'recent' | 'files') => void;
  onToggleCollapsed: () => void;
  onToggleTheme: () => void;
  onBackToRoles: () => void;
  onOpenSettings: () => void;
  onOpenHelp: () => void;
  onOpenRobots: () => void;
  onOpenAdapt: () => void;
  onDeleteAll: () => void;
}

type Ctx = { id: string; x: number; y: number } | null;

export function Sidebar(props: SidebarProps) {
  const { lib, activeId } = props;
  const [query, setQuery] = useState('');
  const [menu, setMenu] = useState<Ctx>(null);
  const [newMenu, setNewMenu] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [peek, setPeek] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const compact = lib.ui.sidebarCollapsed;

  const byId = useMemo(() => {
    const m = new Map<string, ProjectState>();
    for (const f of lib.files) m.set(f.flow.id, f);
    return m;
  }, [lib.files]);

  const sortedByTitle = useMemo(
    () => [...lib.files].sort((a, b) => a.flow.title.localeCompare(b.flow.title, 'ru')),
    [lib.files],
  );

  const recentFiles = useMemo(
    () =>
      (lib.ui.recent.map((r) => byId.get(r.id)).filter(Boolean) as ProjectState[])
        // закреплённые уже показаны в разделе «Закреплённые» — не дублируем их
        .filter((f) => !f.pinned),
    [lib.ui.recent, byId],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sortedByTitle;
    return sortedByTitle.filter((f) => fileSearchText(f).includes(q));
  }, [sortedByTitle, query]);

  const pinnedFiles = filtered.filter((f) => f.pinned);
  const otherFiles = filtered.filter((f) => !f.pinned);
  const searching = query.trim().length > 0;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(null);
        setNewMenu(false);
        setMoreOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!moreOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    window.addEventListener('mousedown', onDoc);
    return () => window.removeEventListener('mousedown', onDoc);
  }, [moreOpen]);

  useEffect(() => {
    if (!menu && !newMenu) return;
    const close = () => { setMenu(null); setNewMenu(false); };
    window.addEventListener('click', close);
    window.addEventListener('scroll', close, true);
    return () => {
      window.removeEventListener('click', close);
      window.removeEventListener('scroll', close, true);
    };
  }, [menu, newMenu]);

  const openMenu = (e: Event, id: string) => {
    e.stopPropagation();
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setMenu({ id, x: Math.min(r.left, window.innerWidth - 236), y: Math.min(r.bottom + 6, window.innerHeight - 320) });
    setNewMenu(false);
  };

  const stop = (fn: () => void) => (e: Event) => { e.stopPropagation(); fn(); };

  const openNewMenu = (e: Event) => {
    e.stopPropagation();
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const left = Math.max(8, Math.min(r.left, window.innerWidth - 236));
    const top = Math.min(r.bottom + 6, window.innerHeight - 220);
    setMenu({ id: '__new__', x: left, y: top });
    setNewMenu(true);
  };

  const statusDot = (f: ProjectState) => {
    const st = summarizeFile(f);
    const cls = st.errors > 0 ? 'dot-err' : st.warns > 0 ? 'dot-warn' : 'dot-ok';
    const title = st.errors > 0 ? 'Есть ошибки в обязательных полях' : st.warns > 0 ? 'Есть заметки — можно заполнить' : 'Всё готово';
    return <span class={cls} title={title} aria-label={title} />;
  };

  const fileRow = (f: ProjectState, opts: { showPin?: boolean } = {}) => {
    const isActive = f.flow.id === activeId;
    return (
      <div class={`tnode file-row${isActive ? ' on' : ''}`} key={f.flow.id}>
        <button
          class="tnode-main"
          type="button"
          onClick={() => props.onOpen(f.flow.id)}
          title={`${f.flow.title || 'Без названия'} — ${fileMeta(f)}`}
        >
          <span class={`ti ti--${f.role}`}>
            <Icon name={f.role === 'teacher' ? 'users' : 'doc'} size={16} />
          </span>
          <span class="tt">{f.flow.title || 'Без названия'}</span>
          {statusDot(f)}
          {isActive ? <span class="dot-active" aria-hidden="true" /> : null}
        </button>
        <span class="ta">
          <button
            type="button"
            class="ta-btn"
            aria-label={f.pinned ? 'Открепить' : 'Закрепить'}
            title={f.pinned ? 'Открепить' : 'Закрепить'}
            onClick={stop(() => props.onPin(f.flow.id))}
          >
            <Icon name={f.pinned ? 'pin-off' : 'pin'} size={15} />
          </button>
          <button
            type="button"
            class="ta-btn"
            aria-label="Действия с файлом"
            aria-haspopup="menu"
            aria-expanded={menu?.id === f.flow.id}
            onClick={(e) => openMenu(e, f.flow.id)}
          >
            <Icon name="more" size={15} />
          </button>
        </span>
      </div>
    );
  };

  const section = (
    key: 'pinned' | 'recent' | 'files',
    title: string,
    icon: 'pin' | 'clock' | 'file',
    count: number | null,
    content: any,
    extra?: { label: string; onClick: (e: Event) => void; title: string; icon: 'plus' | 'arrow-right' },
  ) => {
    const open = lib.ui.sections[key];
    return (
      <div class="side-sec" key={key}>
        <div class={`side-label${open ? '' : ' is-shut'}`}>
          <button
            type="button"
            class="sl-name"
            aria-expanded={open}
            onClick={() => props.onToggleSection(key)}
            title={open ? 'Свернуть раздел' : 'Развернуть раздел'}
          >
            <span class="fold"><Icon name="chevron-down" size={12} /></span>
            <Icon name={icon} size={14} />
            <span>{title}</span>
            {count != null ? <span class="sl-count">{count}</span> : null}
          </button>
          {extra ? (
            <span class="sl-a">
              <button type="button" title={extra.title} aria-label={extra.title} onClick={extra.onClick}>
                <Icon name={extra.icon} size={15} />
              </button>
            </span>
          ) : null}
        </div>
        {open ? <div class="side-list">{content}</div> : null}
      </div>
    );
  };

  const menuFile = menu ? byId.get(menu.id) : null;

  return (
    <>
      <div
        class={`side-peek${compact && peek ? ' is-peek' : ''}`}
        onMouseEnter={() => compact && setPeek(true)}
        onMouseLeave={() => setPeek(false)}
      />
      <aside
        class={`sidebar${compact && !peek ? ' is-collapsed' : ''}${compact && peek ? ' is-peek-open' : ''}`}
        aria-label="Боковое меню"
        onMouseLeave={() => compact && setPeek(false)}
      >
        <div class="side-brand-row">
          <a
            class="brand brand--side"
            href="#"
            onClick={(e) => { e.preventDefault(); props.onBackToRoles(); }}
            title="formulyar — к выбору роли"
            aria-label="formulyar — к выбору роли"
          >
            <span class="its" aria-hidden="true">its</span>
            <span>formulyar</span>
          </a>
          <button class="tb-btn side-collapse" type="button" onClick={props.onToggleCollapsed} title="Свернуть меню (Ctrl+\\)" aria-label="Свернуть меню">
            <Icon name="panel" size={18} />
          </button>
        </div>
        <div class="side-head">
          <a class="ws-title" href="#" onClick={(e) => { e.preventDefault(); props.onOpenLibrary(); }} title="Открыть библиотеку файлов">
            <span class="ws-name">Библиотека</span>
          </a>
          <span class="ws-actions">
            <button class="tb-btn" type="button" title="Библиотека" aria-label="Открыть библиотеку" onClick={props.onOpenLibrary}>
              <Icon name="arrow-right" size={16} />
            </button>
            <button
              class="tb-btn"
              type="button"
              title="Новый файл"
              aria-label="Новый файл"
              aria-haspopup="menu"
              aria-expanded={newMenu}
              onClick={openNewMenu}
            >
              <Icon name="plus" size={16} />
            </button>
          </span>
        </div>

        <div class="side-search">
          <Icon name="search" size={15} />
          <input
            ref={searchRef}
            type="search"
            value={query}
            placeholder="Поиск по файлам (Ctrl+K)"
            aria-label="Поиск по файлам"
            onInput={(e) => setQuery((e.currentTarget as HTMLInputElement).value)}
          />
          {query ? (
            <button type="button" class="search-clear" aria-label="Очистить поиск" onClick={() => setQuery('')}>
              <Icon name="x" size={14} />
            </button>
          ) : null}
        </div>

        <div class="side-scroll">
          {lib.files.length === 0 ? (
            <div class="side-empty">
              <p>Файлов пока нет. Создайте первый или выберите роль в правой части.</p>
              <button class="btn btn--soft btn--sm" type="button" onClick={() => props.onNewFile('student')}>
                <Icon name="doc" size={15} /> Документы студента
              </button>
              <button class="btn btn--soft btn--sm" type="button" onClick={() => props.onNewFile('teacher')}>
                <Icon name="users" size={15} /> Поток группы
              </button>
            </div>
          ) : searching ? (
            <div class="side-sec">
              <div class="side-label is-static">
                <span class="sl-name is-plain">Найдено: {filtered.length}</span>
              </div>
              <div class="side-list">
                {filtered.length === 0 ? (
                  <p class="side-empty-line">Ничего не найдено по запросу «{query.trim()}».</p>
                ) : (
                  filtered.map((f) => fileRow(f))
                )}
              </div>
            </div>
          ) : (
            <>
              {pinnedFiles.length > 0
                ? section('pinned', 'Закреплённые', 'pin', null, pinnedFiles.map((f) => fileRow(f)))
                : null}
              {recentFiles.length > 0
                ? section(
                    'recent',
                    'Недавние',
                    'clock',
                    null,
                    <div class="recent-list">
                      {recentFiles.map((f) => (
                        <button
                          type="button"
                          class={`side-btn${f.flow.id === activeId ? ' on' : ''}`}
                          key={`r-${f.flow.id}`}
                          onClick={() => props.onOpen(f.flow.id)}
                        >
                          <span class="si"><Icon name={f.role === 'teacher' ? 'users' : 'doc'} size={15} /></span>
                          <span class="sb-txt">{f.flow.title || 'Без названия'}</span>
                          {statusDot(f)}
                        </button>
                      ))}
                    </div>,
                  )
                : null}
              {otherFiles.length > 0
                ? section(
                    'files',
                    'Файлы',
                    'file',
                    otherFiles.length,
                    otherFiles.map((f) => fileRow(f)),
                    { label: 'Новый', icon: 'plus', title: 'Новый файл', onClick: openNewMenu },
                  )
                : null}
            </>
          )}
        </div>

        <div class="side-foot">
          <button class="side-btn" type="button" onClick={props.onImportFiles} title="Импортировать файл проекта (.json)">
            <span class="si"><Icon name="upload" size={16} /></span>
            <span class="sb-txt">Импорт файла</span>
          </button>
          <button class="side-btn" type="button" onClick={props.onOpenSettings} title="Настройки и резервная копия">
            <span class="si"><Icon name="settings" size={16} /></span>
            <span class="sb-txt">Настройки</span>
          </button>
          <div class={`side-more${moreOpen ? ' is-open' : ''}`} ref={moreRef}>
            {moreOpen ? (
              <div class="side-more-pop" role="menu" aria-label="Дополнительные разделы">
                <div class="menu-top">Дополнительно</div>
                <button class="side-btn" type="button" role="menuitem" onClick={() => { setMoreOpen(false); props.onOpenRobots(); }}>
                  <span class="si"><Icon name="sparkle" size={16} /></span>
                  <span class="sb-txt">Роботы и ИИ</span>
                </button>
                <button class="side-btn" type="button" role="menuitem" onClick={() => { setMoreOpen(false); props.onOpenAdapt(); }}>
                  <span class="si"><Icon name="settings" size={16} /></span>
                  <span class="sb-txt">Адаптация</span>
                </button>
                <button class="side-btn" type="button" role="menuitem" onClick={() => { setMoreOpen(false); props.onOpenHelp(); }}>
                  <span class="si"><Icon name="help" size={16} /></span>
                  <span class="sb-txt">Помощь и FAQ</span>
                </button>
                <a class="side-btn" role="menuitem" href={SITE_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMoreOpen(false)} title="Перейти на основной сайт itsliventsev.github.io">
                  <span class="si"><Icon name="external" size={16} /></span>
                  <span class="sb-txt">Основной сайт</span>
                </a>
                {lib.files.length > 0 ? (
                  <>
                    <hr />
                    <button class="side-btn side-btn--danger" type="button" role="menuitem" onClick={() => { setMoreOpen(false); props.onDeleteAll(); }} title="Удалить все файлы из библиотеки">
                      <span class="si"><Icon name="trash" size={16} /></span>
                      <span class="sb-txt">Удалить всё</span>
                    </button>
                  </>
                ) : null}
              </div>
            ) : null}
            <button
              class="side-btn side-more-toggle"
              type="button"
              aria-haspopup="menu"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((v) => !v)}
              title="Дополнительные разделы"
            >
              <span class="si"><Icon name="more" size={16} /></span>
              <span class="sb-txt">Ещё</span>
              <span class="side-more-arrow" aria-hidden="true"><Icon name="chevron-down" size={14} /></span>
            </button>
          </div>
          <div class="side-foot-row">
            <button class="tb-btn" type="button" onClick={props.onToggleTheme} title={lib.ui.theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'} aria-label="Сменить тему">
              <Icon name={lib.ui.theme === 'dark' ? 'sun' : 'moon'} size={17} />
            </button>
            <button class="tb-btn" type="button" onClick={props.onBackToRoles} title="К выбору роли" aria-label="К выбору роли">
              <Icon name="cap" size={17} />
              <span class="tb-txt">Выбор роли</span>
            </button>
          </div>
        </div>

        {menu && menu.id === '__new__' && newMenu ? (
          <div class="menu side-new-menu" role="menu" style={{ left: `${Math.max(8, Math.min(menu.x, window.innerWidth - 200))}px`, top: `${menu.y}px`, position: 'fixed' }}>
            <div class="menu-top">Новый файл</div>
            <button type="button" role="menuitem" onClick={() => { setNewMenu(false); setMenu(null); props.onNewFile('student'); }}>
              <span class="mi mi--student"><Icon name="doc" size={16} /></span>
              <span><b>Документы студента</b><small>анкета на себя и 5 документов</small></span>
            </button>
            <button type="button" role="menuitem" onClick={() => { setNewMenu(false); setMenu(null); props.onNewFile('teacher'); }}>
              <span class="mi mi--teacher"><Icon name="users" size={16} /></span>
              <span><b>Поток группы</b><small>список студентов, общие данные, пакет</small></span>
            </button>
          </div>
        ) : null}
      </aside>

      {menu && menu.id !== '__new__' && menuFile ? (
        <div
          class="menu ctx-menu"
          role="menu"
          style={{ left: `${menu.x}px`, top: `${menu.y}px`, position: 'fixed' }}
          onClick={(e) => e.stopPropagation()}
        >
          <div class="menu-top">{roleLabel(menuFile.role)} · {fileMeta(menuFile)}</div>
          <button type="button" role="menuitem" onClick={() => { setMenu(null); props.onOpen(menuFile.flow.id); }}>
            <Icon name="arrow-right" size={16} /> Открыть
          </button>
          <button type="button" role="menuitem" onClick={() => { setMenu(null); props.onRename(menuFile.flow.id); }}>
            <Icon name="edit" size={16} /> Переименовать
          </button>
          <button type="button" role="menuitem" onClick={() => { setMenu(null); props.onPin(menuFile.flow.id); }}>
            <Icon name={menuFile.pinned ? 'pin-off' : 'pin'} size={16} /> {menuFile.pinned ? 'Открепить' : 'Закрепить'}
          </button>
          <button type="button" role="menuitem" onClick={() => { setMenu(null); props.onDuplicate(menuFile.flow.id); }}>
            <Icon name="copy" size={16} /> Создать копию
          </button>
          <button type="button" role="menuitem" onClick={() => { setMenu(null); props.onExportFile(menuFile.flow.id); }}>
            <Icon name="download" size={16} /> Скачать проект (.json)
          </button>
          <hr />
          <button type="button" role="menuitem" class="danger" onClick={() => { setMenu(null); props.onDelete(menuFile.flow.id); }}>
            <Icon name="trash" size={16} /> Удалить файл
          </button>
        </div>
      ) : null}
    </>
  );
}

export { plural };
