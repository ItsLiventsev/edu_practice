import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import type { CompetenceSetDef, DocKind, PracticeTemplateDef, ProjectState, Role, StudentRecord } from '../core/types';
import {
  buildFlowPackage,
  buildSingleDocFile,
  buildSinglePackage,
  buildTabyelFile,
  projectJson,
  STUDENT_DOC_FILES,
} from '../core/package';
import { buildTabyelWorkbook } from '../core/xlsx/tabyel';
import { createStudent, normalizeProject } from '../core/defaults';
import { builtinCompetenceSets, getCompetenceSet, normalizeCompetenceSets, setCustomCompetenceSets } from '../core/competencies';
import { mergeProgramCatalogs, normalizePrograms, setCustomPrograms } from '../core/programs';
import { parseRoster } from '../core/roster';
import { findSimilarFios } from '../core/similar';
import { readXlsxRows, rowsToRosterText } from '../core/xlsx/reader';
import { studentAverage } from '../core/grades';
import { deadlineInfo, studentStatus, validateFlow, validateStudent } from '../core/validate';
import { clearAudit, loadAudit, logAudit, type AuditEntry } from './audit';
import {
  applyTemplateToAll,
  applyTemplateToFile,
  demoFile,
  duplicateFile,
  fileMeta,
  fileSearchText,
  fileSearchHits,
  fileKindLabel,
  loadLibrary,
  loadSnapshots,
  mergeRoster,
  newFile,
  persistLibrary,
  plural,
  roleLabel,
  saveSnapshot,
  STORAGE_KEY,
  summarizeFile,
  templateFromFile,
  touchRecent,
  updateStudentIn,
  type Library,
  type LibraryUI,
} from './library';
import { Icon, type IconName } from './icons';
import { RolePicker } from './RolePicker';
import { Sidebar } from './Sidebar';
import { RobotsPage } from './robots';
import { AdaptPage } from './adapt';
import { applyOrgHeader } from './org';
import { Field, FlowEditor, GRADE_OPTIONS, SectionCard, StudentEditor } from './editors';
import { APP_VERSION, ChangelogContent, HelpContent, PrivacyContent, TermsContent } from './info';
import { CompetencesContent, ProgramsContent, SummaryContent, TemplateSaveContent, TemplatesBox } from './extra';
import { AssignmentPreview, AttestationPreview, CharacteristicPreview, DiaryPreview, TabyelPreview } from './Previews';
import { DOC_TITLES } from '../core/docx';

function downloadBytes(fileName: string, data: Uint8Array, mime: string) {
  const parts: BlobPart[] = [data as unknown as BlobPart];
  const blob = new Blob(parts, { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function safeName(s: string): string {
  return (s || 'файл').replace(/[\\/:*?"<>|]/g, ' ').trim().replace(/\s+/g, '_') || 'файл';
}

function readFileText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result || ''));
    r.onerror = () => reject(r.error || new Error('Не удалось прочитать файл'));
    r.readAsText(file, 'utf-8');
  });
}

type ModalState =
  | { kind: 'rename'; fileId: string }
  | { kind: 'delete-file'; fileId: string }
  | { kind: 'confirm'; title: string; text: string; actionLabel: string; run: () => void }
  | { kind: 'roster-import'; initialText?: string }
  | { kind: 'delete-student'; studentId: string }
  | { kind: 'search' }
  | { kind: 'settings' }
  | { kind: 'help' }
  | { kind: 'privacy' }
  | { kind: 'terms' }
  | { kind: 'preview'; doc: DocKind }
  | { kind: 'tabyel' }
  | { kind: 'validation'; errors: { field: string; message: string }[]; total: number; run: () => void }
  | { kind: 'library-check' }
  | { kind: 'audit' }
  | { kind: 'bulk-edit' }
  | { kind: 'external-change' }
  | { kind: 'template-save' }
  | { kind: 'competences' }
  | { kind: 'programs' }
  | { kind: 'summary' }
  | { kind: 'changelog' }
  | { kind: 'storage-error' }
  | { kind: 'import-choice'; incoming: ProjectState[] }
  | null;

interface ToastState {
  text: string;
  kind?: 'error';
  key: number;
}

export function App() {
  const [library, setLibrary] = useState<Library>(() => loadLibrary());
  const [lastBackup, setLastBackup] = useState<string | null>(() => {
    try { return localStorage.getItem('formulyar.lastBackup.v1'); } catch { return null; }
  });
  const [activeId, setActiveId] = useState<string | null>(null);
  const [view, setView] = useState<'work' | 'robots' | 'adapt'>('work');
  const [toast, setToast] = useState<ToastState | null>(null);
  const [modal, setModal] = useState<ModalState>(null);
  const [status, setStatus] = useState<'saved' | 'saving' | 'error'>('saved');
  const [busy, setBusy] = useState<string | null>(null);
  const [mobileNav, setMobileNav] = useState(false);
  const [topMenu, setTopMenu] = useState(false);
  const [rosterQuery, setRosterQuery] = useState('');
  const [dragging, setDragging] = useState(false);
  const dragDepthRef = useRef(0);
  const storageWarnedRef = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const tplInputRef = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<number | null>(null);
  const topMenuRef = useRef<HTMLDivElement>(null);
  const initialLibraryRef = useRef<Library>(library);
  const libRef = useRef<Library>(library);
  libRef.current = library;
  const prevLibRef = useRef<Library>(library);
  const undoStack = useRef<Library[]>([]);
  const redoStack = useRef<Library[]>([]);
  const skipHistoryRef = useRef(false);
  const dirtyRef = useRef(false);
  const conflictLibRef = useRef<Library | null>(null);
  const [histTick, setHistTick] = useState(0);
  const [snapshots, setSnapshots] = useState<{ at: number }[]>([]);

  // пользовательские справочники компетенций и программ доступны генераторам синхронно
  setCustomCompetenceSets(library.competenceSets || []);
  setCustomPrograms(library.programs || []);

  const theme = library.ui.theme;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('formulyar.theme', theme);
  }, [theme]);

  // организация, заданная в настройках, применяется к генераторам DOCX сразу после загрузки
  useEffect(() => {
    applyOrgHeader();
  }, []);

  // автосохранение библиотеки (первое состояние — только что загруженное, его не перезаписываем)
  useEffect(() => {
    if (library === initialLibraryRef.current) return;
    setStatus('saving');
    const t = window.setTimeout(() => {
      // пока не выбран вариант при конфликте вкладок, не перезаписываем данные другой вкладки
      if (conflictLibRef.current) return;
      const ok = persistLibrary(library);
      setStatus(ok ? 'saved' : 'error');
      if (ok) {
        dirtyRef.current = false;
        storageWarnedRef.current = false;
      } else {
        showToast('Не удалось сохранить: хранилище браузера переполнено. Скачайте резервную копию в «Настройках».', 'error');
        if (!storageWarnedRef.current) {
          storageWarnedRef.current = true;
          setModal((m) => (m ? m : { kind: 'storage-error' }));
        }
      }
    }, 240);
    return () => window.clearTimeout(t);
  }, [library]);

  // история изменений для Undo/Redo
  useEffect(() => {
    if (skipHistoryRef.current) {
      skipHistoryRef.current = false;
      prevLibRef.current = library;
      return;
    }
    if (prevLibRef.current !== library) {
      undoStack.current.push(prevLibRef.current);
      if (undoStack.current.length > 30) undoStack.current.shift();
      redoStack.current = [];
      prevLibRef.current = library;
      dirtyRef.current = true;
      setHistTick((v) => v + 1);
    }
  }, [library]);

  const showToast = (text: string, kind?: 'error') => {
    setToast({ text, kind, key: Date.now() });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), kind === 'error' ? 5200 : 3000);
  };

  const keepMyVersion = () => {
    conflictLibRef.current = null;
    setModal(null);
    const ok = persistLibrary(libRef.current);
    setStatus(ok ? 'saved' : 'error');
    if (ok) dirtyRef.current = false;
  };

  const applyUndo = () => {
    const prev = undoStack.current.pop();
    if (!prev) return;
    redoStack.current.push(libRef.current);
    skipHistoryRef.current = true;
    setLibrary(prev);
    setHistTick((v) => v + 1);
    showToast('Действие отменено');
  };
  const applyRedo = () => {
    const next = redoStack.current.pop();
    if (!next) return;
    undoStack.current.push(libRef.current);
    skipHistoryRef.current = true;
    setLibrary(next);
    setHistTick((v) => v + 1);
    showToast('Действие повторено');
  };

  // Ctrl+Z / Ctrl+Y (вне полей ввода — там работает родная отмена)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const t = e.target as HTMLElement | null;
      const tag = t?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t?.isContentEditable) return;
      const k = e.key.toLowerCase();
      if (k === 'z' && !e.shiftKey) { e.preventDefault(); undoStack.current.length && applyUndo(); }
      else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); redoStack.current.length && applyRedo(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // предупреждение при закрытии, если есть несохранённые правки
  useEffect(() => {
    const onBefore = (e: BeforeUnloadEvent) => {
      if (dirtyRef.current) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', onBefore);
    return () => window.removeEventListener('beforeunload', onBefore);
  }, []);

  // изменения из другой вкладки
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      const incoming = loadLibrary();
      if (dirtyRef.current) {
        conflictLibRef.current = incoming;
        setModal({ kind: 'external-change' });
        return;
      }
      skipHistoryRef.current = true;
      prevLibRef.current = incoming;
      setLibrary(incoming);
      setToast({ text: 'Библиотека обновлена из другой вкладки', key: Date.now() });
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);


  const activeFile: ProjectState | null = activeId
    ? library.files.find((f) => f.flow.id === activeId) || null
    : null;
  const activeStudent: StudentRecord | null = activeFile
    ? activeFile.students.find((s) => s.id === activeFile.activeStudentId) || activeFile.students[0] || null
    : null;
  // автоснапшоты активного файла
  useEffect(() => {
    setSnapshots(loadSnapshots(activeId));
  }, [activeId]);

  useEffect(() => {
    if (!activeFile) return;
    const t = window.setTimeout(() => {
      const list = saveSnapshot(activeFile.flow.id, activeFile);
      setSnapshots(list.map((x) => ({ at: x.at })));
    }, 1200);
    return () => window.clearTimeout(t);
  }, [activeFile]);


  const mutateFile = (id: string, updater: (f: ProjectState) => ProjectState) => {
    setLibrary((prev) => ({
      ...prev,
      files: prev.files.map((f) => (f.flow.id === id ? { ...updater(f), updatedAt: Date.now(), savedAt: Date.now() } : f)),
    }));
  };

  const updateActive = (updater: (f: ProjectState) => ProjectState) => {
    if (!activeId) return;
    mutateFile(activeId, updater);
  };

  const openFile = (id: string) => {
    setView('work');
    setActiveId(id);
    setLibrary((prev) => ({ ...touchRecent(prev, id), lastFileId: id }));
    setMobileNav(false);
    setRosterQuery('');
    window.requestAnimationFrame(() => {
      document.getElementById('scroller')?.scrollTo({ top: 0 });
    });
  };

  const openRobots = () => {
    setModal(null);
    setView('robots');
    setMobileNav(false);
    setTopMenu(false);
    window.requestAnimationFrame(() => {
      document.getElementById('scroller')?.scrollTo({ top: 0 });
    });
  };

  const openAdapt = () => {
    setModal(null);
    setView('adapt');
    setMobileNav(false);
    setTopMenu(false);
    window.requestAnimationFrame(() => {
      document.getElementById('scroller')?.scrollTo({ top: 0 });
    });
  };

  const goHome = () => {
    setView('work');
    setActiveId(null);
    setMobileNav(false);
    setTopMenu(false);
  };

  const handleCreate = (role: Role) => {
    const f = newFile(role);
    setLibrary((prev) => ({
      ...prev,
      files: [...prev.files, f],
      lastFileId: f.flow.id,
      ui: { ...prev.ui, recent: [{ id: f.flow.id, at: Date.now() }, ...prev.ui.recent].slice(0, 8) },
    }));
    setView('work');
    setActiveId(f.flow.id);
    setMobileNav(false);
    showToast(role === 'student' ? 'Создан файл студента' : 'Создан поток группы');
    logAudit('Создан файл', role === 'student' ? 'Студент' : 'Поток группы');
  };

  /* Deep-link из лендинга: /edu_practice/?role=student|teacher сразу создаёт
     нужный файл и убирает параметр из адреса, чтобы перезагрузка не плодила дубли. */
  const roleLinkDone = useRef(false);
  useEffect(() => {
    if (roleLinkDone.current) return;
    roleLinkDone.current = true;
    if (activeId) return;
    let role: Role | null = null;
    try {
      const param = new URLSearchParams(window.location.search).get('role');
      if (param === 'student' || param === 'teacher') role = param;
    } catch { /* старый браузер или file:// */ }
    if (!role) return;
    handleCreate(role);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('role');
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch { /* ignore */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDemo = () => {
    const f = demoFile();
    setLibrary((prev) => ({
      ...prev,
      files: [...prev.files, f],
      lastFileId: f.flow.id,
      ui: { ...prev.ui, recent: [{ id: f.flow.id, at: Date.now() }, ...prev.ui.recent].slice(0, 8) },
    }));
    setView('work');
    setActiveId(f.flow.id);
    showToast('Демо-поток добавлен и открыт');
    logAudit('Добавлен демо-поток', f.flow.title);
  };

  const toggleTheme = () => {
    setLibrary((prev) => ({ ...prev, ui: { ...prev.ui, theme: prev.ui.theme === 'dark' ? 'light' : 'dark' } }));
  };

  const handlePin = (id: string) => {
    setLibrary((prev) => ({
      ...prev,
      files: prev.files.map((f) => (f.flow.id === id ? { ...f, pinned: !f.pinned, updatedAt: Date.now() } : f)),
    }));
    const f = library.files.find((x) => x.flow.id === id);
    if (f) showToast(f.pinned ? 'Файл откреплён' : 'Файл закреплён');
  };

  const handleDuplicate = (id: string) => {
    const src = library.files.find((f) => f.flow.id === id);
    if (!src) return;
    const copy = duplicateFile(src);
    setLibrary((prev) => ({ ...prev, files: [...prev.files, copy] }));
    showToast('Создана копия файла');
    logAudit('Создана копия файла', src.flow.title);
  };

  const handleExportFile = (id: string) => {
    const src = library.files.find((f) => f.flow.id === id);
    if (!src) return;
    downloadBytes(`${safeName(src.flow.title)}.json`, projectJson(src), 'application/json');
    showToast('Файл проекта сохранён');
    logAudit('Экспорт файла проекта', src.flow.title);
  };

  const deleteAllFiles = () => {
    const deletedCount = library.files.length;
    const next: Library = {
      ...library,
      files: [],
      lastFileId: null,
      ui: { ...library.ui, recent: [] },
    };
    setLibrary(next);
    const ok = persistLibrary(next); // сохраняем сразу, не дожидаясь отложенной записи
    setStatus(ok ? 'saved' : 'error');
    setActiveId(null);
    setTopMenu(false);
    setMobileNav(false);
    setModal(null);
    showToast('Все файлы удалены');
    logAudit('Удалены все файлы', `Файлов: ${deletedCount}`);
  };

  const confirmDeleteFile = () => {
    if (!modal || modal.kind !== 'delete-file') return;
    const id = modal.fileId;
    const removedTitle = library.files.find((f) => f.flow.id === id)?.flow.title || '';
    setLibrary((prev) => ({
      ...prev,
      files: prev.files.filter((f) => f.flow.id !== id),
      lastFileId: prev.lastFileId === id ? null : prev.lastFileId,
      ui: { ...prev.ui, recent: prev.ui.recent.filter((r) => r.id !== id) },
    }));
    if (activeId === id) setActiveId(null);
    setModal(null);
    showToast('Файл удалён');
    logAudit('Файл удалён', removedTitle);
  };

  const collectProjectFiles = async (files: FileList | File[]): Promise<ProjectState[]> => {
    const out: ProjectState[] = [];
    for (const file of Array.from(files)) {
      try {
        const raw = JSON.parse(await readFileText(file));
        const items: any[] = raw && Array.isArray(raw.files) ? raw.files : [raw];
        for (const item of items) {
          try {
            out.push(normalizeProject(item));
          } catch {
            /* пропускаем битый элемент */
          }
        }
      } catch {
        showToast(`Не удалось прочитать ${file.name}: это не файл проекта formulyar`, 'error');
      }
    }
    return out;
  };

  const commitImport = (rawIncoming: ProjectState[], mode: 'add' | 'replace') => {
    if (!rawIncoming.length) return;
    if (mode === 'replace') {
      const next: Library = {
        ...library,
        files: rawIncoming,
        lastFileId: rawIncoming[0].flow.id,
        ui: { ...library.ui, recent: [{ id: rawIncoming[0].flow.id, at: Date.now() }] },
      };
      setLibrary(next);
      setView('work');
      setActiveId(rawIncoming[0].flow.id);
      setMobileNav(false);
      showToast(`Библиотека заменена: файлов — ${rawIncoming.length}`);
      return;
    }
    const existingIds = new Set(library.files.map((f) => f.flow.id));
    const imported: ProjectState[] = [];
    for (const p of rawIncoming) {
      if (existingIds.has(p.flow.id) || imported.some((f) => f.flow.id === p.flow.id)) {
        const cp = duplicateFile(p);
        cp.flow.title = p.flow.title;
        cp.flow.kind = p.flow.kind;
        imported.push(cp);
      } else {
        imported.push(p);
      }
    }
    setLibrary((prev) => {
      let next: Library = { ...prev, files: [...prev.files, ...imported], lastFileId: imported[0].flow.id };
      next = touchRecent(next, imported[0].flow.id);
      return next;
    });
    setView('work');
    setActiveId(imported[0].flow.id);
    showToast(imported.length === 1 ? `Файл «${imported[0].flow.title}» открыт` : `Импортировано файлов: ${imported.length}`);
  };

  const handleImportFiles = async (files: FileList | File[]) => {
    const raw = await collectProjectFiles(files);
    if (!raw.length) {
      showToast('Подходящих файлов проекта не найдено', 'error');
      return;
    }
    if (!library.files.length) {
      commitImport(raw, 'add');
      return;
    }
    setModal({ kind: 'import-choice', incoming: raw });
  };

  const toggleSection = (key: keyof LibraryUI['sections']) => {
    setLibrary((prev) => ({
      ...prev,
      ui: { ...prev.ui, sections: { ...prev.ui.sections, [key]: !prev.ui.sections[key] } },
    }));
  };

  const handleSidebarToggle = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 920px)').matches) {
      setMobileNav((v) => !v);
      return;
    }
    setLibrary((prev) => ({ ...prev, ui: { ...prev.ui, sidebarCollapsed: !prev.ui.sidebarCollapsed } }));
  };

  const setActiveStudent = (studentId: string) => {
    if (!activeId) return;
    setLibrary((prev) => ({
      ...prev,
      files: prev.files.map((f) => (f.flow.id === activeId ? { ...f, activeStudentId: studentId } : f)),
    }));
  };

  // глобальные клавиши
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      const key = e.key.toLowerCase();
      if (mod && !e.shiftKey && key === 'k') {
        e.preventDefault();
        setModal({ kind: 'search' });
      } else if (mod && !e.shiftKey && key === 's') {
        e.preventDefault();
        if (activeFile) downloadProjectJson();
        else downloadBackup();
      } else if (mod && !e.shiftKey && key === 'p') {
        e.preventDefault();
        if (modal && (modal.kind === 'preview' || modal.kind === 'tabyel' || modal.kind === 'summary')) {
          window.print();
        } else if (activeFile && activeStudent) {
          setModal({ kind: 'preview', doc: 'assignment' });
        }
      } else if (mod && e.key === '\\') {
        e.preventDefault();
        handleSidebarToggle();
      } else if (mod && e.shiftKey && key === 'l') {
        e.preventDefault();
        toggleTheme();
      } else if (e.key === 'Escape') {
        setModal((m) => (m ? null : m));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeFile, activeStudent, modal]);

  useEffect(() => {
    if (!topMenu) return;
    const close = (e: Event) => {
      if (topMenuRef.current && !topMenuRef.current.contains(e.target as Node)) setTopMenu(false);
    };
    window.addEventListener('mousedown', close);
    window.addEventListener('keydown', close as any);
    return () => {
      window.removeEventListener('mousedown', close);
      window.removeEventListener('keydown', close as any);
    };
  }, [topMenu]);

  const runDownload = async (key: string, fn: () => Promise<{ fileName: string; data: Uint8Array }> | { fileName: string; data: Uint8Array }, mime: string, doneText?: string) => {
    if (busy) return;
    setBusy(key);
    try {
      const res = await fn();
      downloadBytes(res.fileName, res.data, mime);
      showToast(doneText || `Файл «${res.fileName}» готов`);
      logAudit('Скачан файл', res.fileName);
    } catch (e) {
      showToast((e as Error)?.message || 'Не удалось собрать файл', 'error');
    } finally {
      setBusy(null);
    }
  };

  const downloadPackageRaw = () => {
    if (!activeFile || !activeStudent) return;
    if (activeFile.role === 'teacher') {
      runDownload('package', () => buildFlowPackage(activeFile), 'application/zip', 'Пакет группы собран и скачан');
    } else {
      runDownload('package', () => buildSinglePackage(activeFile, activeStudent.id), 'application/zip', 'Пакет документов собран и скачан');
    }
  };

  const downloadDocRaw = (kind: DocKind) => {
    if (!activeFile || !activeStudent) return;
    runDownload(`doc-${kind}`, async () => buildSingleDocFile(activeFile.flow, activeStudent, activeFile.role, kind), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  };

  const downloadTabyelRaw = () => {
    if (!activeFile || !activeStudent) return;
    if (activeFile.role === 'teacher') {
      runDownload('tabyel', () => {
        const res = buildTabyelFile(activeFile);
        return { fileName: res.fileName, data: res.data };
      }, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Табель потока скачан');
    } else {
      runDownload('tabyel', () => {
        const res = buildTabyelWorkbook(activeFile.flow, [activeStudent]);
        return { fileName: '05_Табель_практики.xlsx', data: res.data };
      }, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Табель скачан');
    }
  };

  const downloadProjectJson = () => {
    if (!activeFile) return;
    downloadBytes(`${safeName(activeFile.flow.title)}.json`, projectJson(activeFile), 'application/json');
    showToast('Файл проекта сохранён');
    logAudit('Сохранён проект JSON', activeFile.flow.title);
  };

  const downloadBackup = () => {
    const payload = { app: 'formulyar', version: 1, exportedAt: new Date().toISOString(), files: library.files };
    const bytes = new TextEncoder().encode(JSON.stringify(payload, null, 2));
    downloadBytes('formulyar-backup.json', bytes, 'application/json');
    try { localStorage.setItem('formulyar.lastBackup.v1', new Date().toISOString()); setLastBackup(new Date().toISOString()); } catch { /* ignore */ }
    showToast('Резервная копия всех файлов скачана');
    logAudit('Скачана резервная копия', `Файлов: ${library.files.length}`);
  };

  const downloadApp = async () => {
    try {
      const res = await fetch(window.location.href, { cache: 'no-cache' });
      const html = await res.text();
      if (!html) throw new Error('Пустой ответ');
      const bytes = new TextEncoder().encode(html);
      downloadBytes('formulyar.html', bytes, 'text/html;charset=utf-8');
      showToast('Приложение скачано: formulyar.html — тот же офлайн-файл, можно открывать без интернета');
      logAudit('Скачано приложение', 'formulyar.html');
    } catch {
      showToast('Не удалось получить HTML — откройте приложение по http(s), либо скачайте formulyar.html из репозитория вручную', 'error');
    }
  };

  const onTheme = () => {
    setLibrary((prev) => ({ ...prev, ui: { ...prev.ui, theme: prev.ui.theme === 'dark' ? 'light' : 'dark' } }));
  };

  const goToSection = (id: string) => {
    const sc = document.getElementById('scroller');
    const el = document.getElementById(id);
    if (!el) return;
    if (sc) {
      const top = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 16;
      sc.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
    } else el.scrollIntoView({ block: 'start' });
    window.setTimeout(() => el.querySelector<HTMLElement>('input, select, textarea')?.focus({ preventScroll: true }), 60);
  };
  const sectionForField = (field: string): string => {
    if (['fio', 'orgName', 'orgSupervisor', 'orgAddress'].includes(field)) return 'sec-person';
    if (['topic', 'summary', 'schedule'].includes(field)) return 'sec-assignment';
    if (field === 'diary') return 'sec-diary';
    if (field === 'grades') return 'sec-attestation';
    if (['attendDays', 'special', 'incentives', 'missedDays', 'missedDisrespect', 'grade', 'programDone', 'disciplineRemark', 'safetyRemark'].includes(field)) {
      return 'sec-characteristic';
    }
    return 'sec-practice';
  };
  // Прокрутка к конкретному полю по его data-vfield и фокус (с раскрытием свёрнутого раздела).
  const focusField = (field: string) => {
    const target = field ? document.querySelector<HTMLElement>(`[data-vfield="${field}"]`) : null;
    if (!target) {
      goToSection(sectionForField(field));
      return;
    }
    const card = target.closest('.sec-card');
    const toggle = card?.querySelector<HTMLButtonElement>('.sec-toggle');
    if (toggle && toggle.getAttribute('aria-expanded') === 'false') toggle.click();
    window.setTimeout(() => {
      const sc = document.getElementById('scroller');
      if (sc) {
        const top = target.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 96;
        sc.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      } else {
        target.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
      const input = target.matches('input, select, textarea')
        ? target
        : target.querySelector<HTMLElement>('input, select, textarea');
      input?.focus({ preventScroll: true });
      target.classList.add('field-flash');
      window.setTimeout(() => target.classList.remove('field-flash'), 1600);
    }, 80);
  };
  const guardDownload = (run: () => void, scope: 'active' | 'flow' = 'active') => {
    if (!activeFile) return;
    const targets = scope === 'flow' && activeFile.role === 'teacher' ? activeFile.students : activeStudent ? [activeStudent] : [];
    const issues = [...validateFlow(activeFile.flow), ...targets.flatMap((st) => validateStudent(activeFile.flow, st))].filter((i) => i.level === 'error');
    if (!issues.length) { run(); return; }
    setModal({ kind: 'validation', errors: issues.slice(0, 8), total: issues.length, run });
  };
  const downloadPackage = () => guardDownload(downloadPackageRaw, activeFile?.role === 'teacher' ? 'flow' : 'active');
  const downloadDoc = (kind: DocKind) => guardDownload(() => downloadDocRaw(kind));
  const downloadTabyel = () => guardDownload(downloadTabyelRaw, activeFile?.role === 'teacher' ? 'flow' : 'active');

  const saveTemplate = (name: string) => {
    if (!activeFile) return;
    const tpl = templateFromFile(activeFile, name);
    setLibrary((prev) => ({ ...prev, templates: [...(prev.templates || []), tpl] }));
    setModal(null);
    showToast(`Шаблон «${tpl.name}» сохранён`);
  };
  const applyTemplateById = (id: string) => {
    if (!activeFile) return;
    const tpl = (library.templates || []).find((t) => t.id === id);
    if (!tpl) return;
    mutateFile(activeFile.flow.id, (f) => applyTemplateToFile(f, tpl));
    showToast(`Шаблон «${tpl.name}» применён`);
  };
  const deleteTemplate = (id: string) => {
    const tpl = (library.templates || []).find((t) => t.id === id);
    if (!tpl) return;
    setModal({ kind: 'confirm', title: 'Удалить шаблон?', text: `Шаблон «${tpl.name}» будет удалён из библиотеки. Файлы и документы не изменятся.`, actionLabel: 'Удалить шаблон', run: () => { setLibrary((prev) => ({ ...prev, templates: (prev.templates || []).filter((t) => t.id !== id) })); showToast('Шаблон удалён'); } });
  };
  const exportTemplates = () => {
    const data = new TextEncoder().encode(JSON.stringify({ version: 1, templates: library.templates || [] }, null, 2));
    downloadBytes('formulyar-shablony.json', data, 'application/json');
    showToast('Шаблоны экспортированы в JSON');
  };
  const handleImportTemplates = async (files: FileList | File[]) => {
    try {
      const incoming: PracticeTemplateDef[] = [];
      for (const f of Array.from(files)) {
        const data = JSON.parse(await readFileText(f));
        const arr = Array.isArray(data) ? data : Array.isArray(data?.templates) ? data.templates : data?.id && data?.name ? [data] : [];
        for (const t of arr) {
          if (!t || typeof t !== 'object' || !t.name) continue;
          incoming.push({
            ...t,
            id: `tpl-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
            createdAt: Date.now(),
            schedule: Array.isArray(t.schedule) ? t.schedule : [],
            topic: String(t.topic || ''),
            summary: String(t.summary || ''),
            special: String(t.special || ''),
          });
        }
      }
      if (!incoming.length) { showToast('В файле не найдено шаблонов', 'error'); return; }
      setLibrary((prev) => ({ ...prev, templates: [...(prev.templates || []), ...incoming] }));
      showToast(`Импортировано шаблонов: ${incoming.length}`);
    } catch {
      showToast('Не удалось прочитать файл шаблонов', 'error');
    }
  };

  // перетаскивание файлов в окно: JSON проекта/шаблонов/справочника и XLSX/CSV со списком студентов
  const handleDroppedFiles = async (files: File[]) => {
    const jsonFiles: File[] = [];
    const rosterFiles: File[] = [];
    for (const f of files) {
      const n = f.name.toLowerCase();
      if (n.endsWith('.json')) jsonFiles.push(f);
      else if (n.endsWith('.xlsx') || n.endsWith('.csv') || n.endsWith('.tsv') || n.endsWith('.txt')) rosterFiles.push(f);
      else showToast(`Файл «${f.name}» не поддерживается`, 'error');
    }
    if (rosterFiles.length) {
      if (!activeFile || activeFile.role !== 'teacher') {
        showToast('Список студентов можно импортировать в файл потока (роль «Преподаватель») — откройте его и повторите', 'error');
      } else {
        try {
          let text = '';
          for (const f of rosterFiles) {
            if (f.name.toLowerCase().endsWith('.xlsx')) {
              const rows = readXlsxRows(new Uint8Array(await f.arrayBuffer()));
              text += (text ? '\n' : '') + rowsToRosterText(rows);
            } else {
              text += (text ? '\n' : '') + await readFileText(f);
            }
          }
          if (text.trim()) setModal({ kind: 'roster-import', initialText: text });
          else showToast('В перетащенных файлах не найден список студентов', 'error');
        } catch {
          showToast('Не удалось прочитать файл списка студентов', 'error');
        }
      }
    }
    for (const f of jsonFiles) {
      try {
        const raw = JSON.parse(await readFileText(f));
        if (raw && ((raw.flow && Array.isArray(raw.students)) || Array.isArray(raw.files))) {
          await handleImportFiles([f]);
        } else if (raw && (Array.isArray(raw.templates) || (raw.id && raw.name))) {
          await handleImportTemplates([f]);
        } else if (
          (Array.isArray(raw) && raw.some((x: any) => x && Array.isArray(x.years))) ||
          (raw && typeof raw === 'object' && Array.isArray(raw.programs))
        ) {
          const programs = normalizePrograms(raw);
          if (!programs.length) throw new Error('пустой справочник программ');
          setLibrary((prev) => ({ ...prev, programs: mergeProgramCatalogs(prev.programs || [], programs) }));
          showToast(`Справочник программ обновлён: специальностей — ${programs.length}`);
        } else if (Array.isArray(raw) && raw.some((x: any) => x && (x.specialtyCode || x.pk || x.ok))) {
          const sets = normalizeCompetenceSets(raw);
          if (!sets.length) throw new Error('пустой справочник');
          setLibrary((prev) => {
            const map = new Map<string, CompetenceSetDef>();
            for (const s of [...(prev.competenceSets || []), ...sets]) {
              const key = `${s.specialtyCode.trim().toLowerCase()}|${s.pmCode.trim().toLowerCase()}`;
              map.set(key, { specialtyCode: s.specialtyCode, pmCode: s.pmCode, title: s.title, pk: s.pk || [], ok: s.ok || [] });
            }
            return { ...prev, competenceSets: [...map.values()] };
          });
          showToast(`Справочник компетенций обновлён: наборов — ${sets.length}`);
        } else {
          showToast(`Файл «${f.name}» не распознан как проект, шаблоны или справочник`, 'error');
        }
      } catch {
        showToast(`Не удалось прочитать ${f.name}`, 'error');
      }
    }
  };

  useEffect(() => {
    const hasFiles = (e: DragEvent) => !!e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files');
    const onEnter = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      dragDepthRef.current++;
      setDragging(true);
    };
    const onOver = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    };
    const onLeave = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
      if (!dragDepthRef.current) setDragging(false);
    };
    const onDrop = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      dragDepthRef.current = 0;
      setDragging(false);
      const files = e.dataTransfer?.files;
      if (files && files.length) handleDroppedFiles(Array.from(files));
    };
    window.addEventListener('dragenter', onEnter);
    window.addEventListener('dragover', onOver);
    window.addEventListener('dragleave', onLeave);
    window.addEventListener('drop', onDrop);
    return () => {
      window.removeEventListener('dragenter', onEnter);
      window.removeEventListener('dragover', onOver);
      window.removeEventListener('dragleave', onLeave);
      window.removeEventListener('drop', onDrop);
    };
  }, [activeFile, library]);

  const restoreSnapshot = (index: number) => {
    if (!activeFile) return;
    const list = loadSnapshots(activeFile.flow.id);
    const snap = list[index];
    if (!snap) return;
    setModal({
      kind: 'confirm',
      title: 'Восстановить версию?',
      text: `Файл «${activeFile.flow.title}» будет заменён версией от ${new Date(snap.at).toLocaleString('ru-RU')}. Текущие данные сохранятся в истории версий.`,
      actionLabel: 'Восстановить',
      run: () => {
        saveSnapshot(activeFile.flow.id, activeFile);
        mutateFile(activeFile.flow.id, () => ({ ...snap.data, updatedAt: Date.now() }));
        setSnapshots(loadSnapshots(activeFile.flow.id).map((x) => ({ at: x.at })));
        showToast('Версия восстановлена');
        logAudit('Восстановлена версия', activeFile.flow.title);
      },
    });
  };
  const applyBulkGradesAll = (grade: number | null) => {
    if (!activeFile) return;
    updateActive((f) => ({
      ...f,
      students: f.students.map((st) => {
        const set = getCompetenceSet(f.flow.specialtyCode, f.flow.pmCode, f.flow.admissionYear, f.flow.practiceName, f.flow.kind);
        const pkGrades = { ...st.pkGrades };
        const okGrades = { ...st.okGrades };
        for (const c of set.pk) pkGrades[c.code] = grade;
        for (const c of set.ok) okGrades[c.code] = grade;
        return { ...st, pkGrades, okGrades, updatedAt: Date.now() };
      }),
      updatedAt: Date.now(),
    }));
    showToast(grade == null ? 'Оценки сняты у всех студентов' : `Оценка ${grade} проставлена всем студентам`);
    logAudit('Оценки всем студентам', grade == null ? `Без оценки · ${activeFile.flow.title}` : `Оценка ${grade} · ${activeFile.flow.title}`);
  };

  const applyBulkEdit = (org: StudentRecord['organization'], onlyEmpty: boolean) => {
    if (!activeFile) return;
    const pick = (v: string, old: string) => (v ? (onlyEmpty && old.trim() ? old : v) : old);
    let changed = 0;
    const students = activeFile.students.map((st) => {
      const cur = st.organization;
      const next = {
        name: pick(org.name, cur.name),
        address: pick(org.address, cur.address),
        supervisor: pick(org.supervisor, cur.supervisor),
        position: pick(org.position, cur.position),
      };
      const diff = next.name !== cur.name || next.address !== cur.address || next.supervisor !== cur.supervisor || next.position !== cur.position;
      if (diff) changed++;
      return { ...st, organization: next, updatedAt: diff ? Date.now() : st.updatedAt };
    });
    updateActive((f) => ({ ...f, students, updatedAt: Date.now() }));
    setModal(null);
    showToast(changed ? `Массовая правка применена: обновлено студентов — ${changed}` : 'Изменений нет');
    if (changed) logAudit('Массовая правка потока', `${activeFile.flow.title} · студентов: ${changed}`);
  };

  const askDeleteAll = () => {
    if (library.files.length === 0) return;
    setModal({
      kind: 'confirm',
      title: 'Удалить все файлы?',
      text: `Будут удалены все файлы библиотеки (${plural(library.files.length, 'файл', 'файла', 'файлов')}) вместе с данными студентов и практик. Скачанные ранее документы останутся на компьютере. Действие нельзя отменить.`,
      actionLabel: 'Удалить все файлы',
      run: deleteAllFiles,
    });
  };

  const sidebar = (
    <Sidebar
      lib={library}
      activeId={activeId}
      activeFile={activeFile}
      onOpen={openFile}
      onNewFile={handleCreate}
      onRename={(id) => setModal({ kind: 'rename', fileId: id })}
      onDuplicate={handleDuplicate}
      onDelete={(id) => setModal({ kind: 'delete-file', fileId: id })}
      onPin={handlePin}
      onExportFile={handleExportFile}
      onImportFiles={() => fileInputRef.current?.click()}
      onOpenLibrary={() => setModal({ kind: 'search' })}
      onToggleSection={toggleSection}
      onToggleCollapsed={handleSidebarToggle}
      onToggleTheme={toggleTheme}
      onBackToRoles={goHome}
      onOpenSettings={() => setModal({ kind: 'settings' })}
      onOpenHelp={() => setModal({ kind: 'help' })}
      onOpenRobots={openRobots}
      onOpenAdapt={openAdapt}
      onDeleteAll={askDeleteAll}
    />
  );

  const collapsed = library.ui.sidebarCollapsed;

  return (
    <div class={`app-shell${collapsed ? ' side-hidden' : ''}${mobileNav ? ' nav-open' : ''}`}>
      {sidebar}
      {mobileNav ? <div class="nav-backdrop" onClick={() => setMobileNav(false)} /> : null}

      <div class="app-main">
        <header class="topbar">
          <div class="top-left">
            <button class="tb-btn topbar-menu-btn" type="button" onClick={handleSidebarToggle} aria-label="Открыть меню" title="Меню (Ctrl+\\)">
              <Icon name="panel" size={18} />
            </button>
            <a
              class="brand topbar-brand"
              href="#"
              onClick={(e) => { e.preventDefault(); goHome(); }}
              aria-label="formulyar — к выбору роли"
            >
              <span class="its" aria-hidden="true">its</span>
              <span>formulyar</span>
            </a>
            <nav class="crumbs" aria-label="Путь">
              <button class="crumb" type="button" onClick={goHome}>Файлы</button>
              <span class="sep" aria-hidden="true">/</span>
              {view === 'adapt' ? (
                <span class="crumb crumb--current">Адаптация</span>
              ) : view === 'robots' ? (
                <span class="crumb crumb--current">Роботы</span>
              ) : activeFile ? (
                <span class="crumb crumb--current" title={activeFile.flow.title}>{activeFile.flow.title || 'Без названия'}</span>
              ) : (
                <span class="crumb crumb--current">Выбор роли</span>
              )}
            </nav>
          </div>

          <div class="top-right">
            {activeFile ? (
              <div class="role-switch" role="group" aria-label="Роль">
                <button
                  type="button"
                  aria-pressed={activeFile.role === 'student'}
                  onClick={() => updateActive((f) => ({ ...f, role: 'student' }))}
                  title="Режим студента"
                  aria-label="Режим студента"
                >
                  <Icon name="cap" size={14} />
                  <span class="rs-txt">Студент</span>
                </button>
                <button
                  type="button"
                  aria-pressed={activeFile.role === 'teacher'}
                  onClick={() => updateActive((f) => ({ ...f, role: 'teacher' }))}
                  title="Режим преподавателя"
                  aria-label="Режим преподавателя"
                >
                  <Icon name="users" size={14} />
                  <span class="rs-txt">Преподаватель</span>
                </button>
              </div>
            ) : null}

            <span class={`status status--${status}`} title="Все изменения сохраняются в этом браузере">
              <span class="dot" aria-hidden="true" />
              <span>{status === 'saving' ? 'Сохранение…' : status === 'error' ? 'Не сохранено' : 'Сохранено'}</span>
            </span>

            <button class="tb-btn" type="button" onClick={() => setModal({ kind: 'help' })} aria-label="Помощь и FAQ" title="Помощь и FAQ">
              <Icon name="help" size={18} />
            </button>
            <button class="tb-btn" type="button" onClick={() => setModal({ kind: 'search' })} aria-label="Поиск" title="Поиск (Ctrl+K)">
              <Icon name="search" size={18} />
            </button>
            <button class="tb-btn" type="button" onClick={toggleTheme} aria-label="Сменить тему" title="Тема (Ctrl+Shift+L)">
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
            </button>

            {activeFile ? (
              <div class="menu-wrap" ref={topMenuRef}>
                <button
                  class="tb-btn"
                  type="button"
                  aria-label="Действия с файлом"
                  aria-haspopup="menu"
                  aria-expanded={topMenu}
                  onClick={() => setTopMenu((v) => !v)}
                  title="Действия с файлом"
                >
                  <Icon name="more" size={18} />
                </button>
                {topMenu ? (
                  <div class="menu ctx-menu top-menu" role="menu">
                    <div class="menu-top">{fileKindLabel(activeFile)} · {fileMeta(activeFile)}</div>
                    <button type="button" role="menuitem" onClick={() => { setTopMenu(false); setModal({ kind: 'rename', fileId: activeFile.flow.id }); }}>
                      <Icon name="edit" size={16} /> Переименовать
                    </button>
                    <button type="button" role="menuitem" onClick={() => { setTopMenu(false); handlePin(activeFile.flow.id); }}>
                      <Icon name={activeFile.pinned ? 'pin-off' : 'pin'} size={16} /> {activeFile.pinned ? 'Открепить' : 'Закрепить'}
                    </button>
                    <button type="button" role="menuitem" onClick={() => { setTopMenu(false); handleDuplicate(activeFile.flow.id); }}>
                      <Icon name="copy" size={16} /> Создать копию
                    </button>
                    <button type="button" role="menuitem" onClick={() => { setTopMenu(false); downloadProjectJson(); }}>
                      <Icon name="download" size={16} /> Скачать проект (.json)
                    </button>
                    <hr />
                    <button type="button" role="menuitem" class="danger" onClick={() => { setTopMenu(false); setModal({ kind: 'delete-file', fileId: activeFile.flow.id }); }}>
                      <Icon name="trash" size={16} /> Удалить файл
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </header>

        <main class="scroller" id="scroller">
          {view === 'adapt' ? (
            <AdaptPage
              onBack={() => setView('work')}
              onToast={showToast}
            />
          ) : view === 'robots' ? (
            <RobotsPage
              activeFile={activeFile}
              onBack={() => setView('work')}
              onImportProject={() => fileInputRef.current?.click()}
              onImportTemplates={() => tplInputRef.current?.click()}
              onToast={showToast}
            />
          ) : activeFile && activeStudent ? (
            <FilePage
              file={activeFile}
              student={activeStudent}
              busy={busy}
              rosterQuery={rosterQuery}
              setRosterQuery={setRosterQuery}
              updateActive={updateActive}
              setActiveStudent={setActiveStudent}
              onDownloadPackage={downloadPackage}
              onDownloadDoc={downloadDoc}
              onDownloadTabyel={downloadTabyel}
              onDownloadJson={downloadProjectJson}
              onImportRoster={() => setModal({ kind: 'roster-import' })}
              onDeleteStudent={(id) => setModal({ kind: 'delete-student', studentId: id })}
              onConfirm={(title, text, actionLabel, run) => setModal({ kind: 'confirm', title, text, actionLabel, run })}
              onToast={showToast}
              onRename={() => setModal({ kind: 'rename', fileId: activeFile.flow.id })}
              onPreviewDoc={(doc) => setModal({ kind: 'preview', doc })}
              onOpenTabyel={() => setModal({ kind: 'tabyel' })}
              templates={library.templates || []}
              onSaveTemplate={() => setModal({ kind: 'template-save' })}
              onApplyTemplate={applyTemplateById}
              onDeleteTemplate={deleteTemplate}
              onExportTemplates={exportTemplates}
              onImportTemplates={() => tplInputRef.current?.click()}
              onOpenSummary={() => setModal({ kind: 'summary' })}
              onOpenBulkEdit={() => setModal({ kind: 'bulk-edit' })}
            />
          ) : (
            <RolePicker
              onPick={handleCreate}
              hasFiles={library.files.length > 0}
              onDemo={handleDemo}
              onPrivacy={() => setModal({ kind: 'privacy' })}
              onTerms={() => setModal({ kind: 'terms' })}
              onHelp={() => setModal({ kind: 'help' })}
              onOpenRobots={openRobots}
              onOpenAdapt={openAdapt}
            />
          )}
        </main>

        {view !== 'robots' && view !== 'adapt' && activeFile && activeStudent ? (
          <div class="mobile-actions" role="group" aria-label="Быстрые действия">
            <button class="btn btn--accent" type="button" onClick={downloadPackage} disabled={!!busy}>
              <Icon name="download" size={17} />
              {busy === 'package' ? 'Собираю…' : 'Скачать пакет (ZIP)'}
            </button>
            <button class="btn btn--soft" type="button" onClick={downloadTabyel} disabled={!!busy}>
              <Icon name="sheet" size={17} />
              {busy === 'tabyel' ? 'Собираю…' : 'Табель'}
            </button>
          </div>
        ) : null}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => {
          const files = (e.currentTarget as HTMLInputElement).files;
          if (files && files.length) handleImportFiles(files);
          (e.currentTarget as HTMLInputElement).value = '';
        }}
      />

      <input
        ref={tplInputRef}
        type="file"
        accept=".json,application/json"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => {
          const files = (e.currentTarget as HTMLInputElement).files;
          if (files && files.length) handleImportTemplates(files);
          (e.currentTarget as HTMLInputElement).value = '';
        }}
      />

      {modal?.kind === 'rename' ? (
        <RenameModal
          file={library.files.find((f) => f.flow.id === modal.fileId)!}
          onClose={() => setModal(null)}
          onSave={(title) => {
            const id = modal.fileId;
            mutateFile(id, (f) => ({ ...f, flow: { ...f.flow, title, updatedAt: Date.now() } }));
            setModal(null);
            showToast('Файл переименован');
          }}
        />
      ) : null}

      {modal?.kind === 'delete-file' ? (
        <ConfirmModal
          title="Удалить файл?"
          text={`Файл «${library.files.find((f) => f.flow.id === modal.fileId)?.flow.title || 'Без названия'}» будет удалён из библиотеки. Документы, которые вы уже скачали, останутся на компьютере.`}
          actionLabel="Удалить файл"
          onCancel={() => setModal(null)}
          onConfirm={confirmDeleteFile}
        />
      ) : null}

      {modal?.kind === 'delete-student' ? (
        <ConfirmModal
          title="Удалить студента из потока?"
          text="Все введённые данные этого студента (задание, дневник, оценки, характеристика) будут удалены из файла."
          actionLabel="Удалить студента"
          onCancel={() => setModal(null)}
          onConfirm={() => {
            const sid = modal.studentId;
            updateActive((f) => {
              const rest = f.students.filter((s) => s.id !== sid);
              const students = rest.length ? rest : [createStudent(f.flow)];
              return { ...f, students, activeStudentId: f.activeStudentId === sid ? students[0].id : f.activeStudentId };
            });
            setModal(null);
            showToast('Студент удалён из потока');
          }}
        />
      ) : null}

      {modal?.kind === 'confirm' ? (
        <ConfirmModal
          title={modal.title}
          text={modal.text}
          actionLabel={modal.actionLabel}
          onCancel={() => setModal(null)}
          onConfirm={() => { const run = modal.run; setModal(null); run(); }}
        />
      ) : null}

      {modal?.kind === 'roster-import' && activeFile ? (
        <RosterImportModal
          existingFios={activeFile.students.map((s) => s.fio).filter(Boolean)}
          initialText={modal.initialText}
          onClose={() => setModal(null)}
          onImport={(text) => {
            const res = mergeRoster(activeFile, text);
            if (res.added === 0) {
              showToast('Новые студенты не найдены: проверьте формат строк', 'error');
              return;
            }
            updateActive(() => res.file);
            setModal(null);
            setRosterQuery('');
            showToast(`Добавлено студентов: ${res.added}`);
            window.setTimeout(() => document.getElementById('student-editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
          }}
        />
      ) : null}

      {modal?.kind === 'search' ? (
        <SearchModal lib={library} onOpen={openFile} onClose={() => setModal(null)} />
      ) : null}

      {modal?.kind === 'library-check' ? (
        <LibraryCheckModal lib={library} onOpen={openFile} onClose={() => setModal(null)} />
      ) : null}

      {modal?.kind === 'audit' ? <AuditModal onClose={() => setModal(null)} /> : null}

      {modal?.kind === 'bulk-edit' && activeFile ? (
        <BulkEditModal file={activeFile} onApply={applyBulkEdit} onClose={() => setModal(null)} />
      ) : null}

      {modal?.kind === 'settings' ? (
        <SettingsModal
          library={library}
          lastBackup={lastBackup}
          onClose={() => setModal(null)}
          onTheme={onTheme}
          onBackup={downloadBackup}
          onDownloadApp={downloadApp}
          onImport={() => { setModal(null); fileInputRef.current?.click(); }}
          onDeleteAll={askDeleteAll}
          activeFile={activeFile}
          snapshots={snapshots}
          onRestoreSnapshot={restoreSnapshot}
          onCompetences={() => setModal({ kind: 'competences' })}
          onPrograms={() => setModal({ kind: 'programs' })}
          onChangelog={() => setModal({ kind: 'changelog' })}
          onLibraryCheck={() => setModal({ kind: 'library-check' })}
          onAudit={() => setModal({ kind: 'audit' })}
        />
      ) : null}

      {modal?.kind === 'help' ? (
        <Modal title="Помощь и FAQ" onClose={() => setModal(null)} wide>
          <HelpContent
            onPrivacy={() => setModal({ kind: 'privacy' })}
            onTerms={() => setModal({ kind: 'terms' })}
          />
          <div class="modal-actions">
            <button class="btn btn--soft" type="button" onClick={openRobots}>Роботы и ИИ</button>
            <button class="btn btn--accent" type="button" onClick={() => setModal(null)}>Понятно</button>
          </div>
        </Modal>
      ) : null}

      {modal?.kind === 'privacy' ? (
        <Modal title="Политика конфиденциальности" onClose={() => setModal(null)} wide>
          <PrivacyContent />
          <div class="modal-actions">
            <button class="btn btn--ghost" type="button" onClick={() => setModal({ kind: 'help' })}>К помощи</button>
            <button class="btn btn--accent" type="button" onClick={() => setModal(null)}>Закрыть</button>
          </div>
        </Modal>
      ) : null}

      {modal?.kind === 'terms' ? (
        <Modal title="Условия использования" onClose={() => setModal(null)} wide>
          <TermsContent />
          <div class="modal-actions">
            <button class="btn btn--ghost" type="button" onClick={() => setModal({ kind: 'help' })}>К помощи</button>
            <button class="btn btn--accent" type="button" onClick={() => setModal(null)}>Закрыть</button>
          </div>
        </Modal>
      ) : null}

      {modal?.kind === 'preview' && activeFile && activeStudent ? (
        <Modal title={`Предпросмотр: ${DOC_TITLES[modal.doc]}`} onClose={() => setModal(null)} xl>
          <div class="preview-bar">
            <span class="preview-note">Предпросмотр перед скачиванием. В файле Word будет та же вёрстка и шрифты.</span>
            <div class="preview-actions">
              <button class="btn btn--soft btn--sm" type="button" onClick={() => window.print()}>
                <Icon name="printer" size={15} /> Печать
              </button>
              <button
                class="btn btn--accent btn--sm"
                type="button"
                onClick={() => downloadDoc(modal.doc)}
                disabled={!!busy}
              >
                <Icon name="download" size={15} />
                {busy === `doc-${modal.doc}` ? 'Скачиваю…' : 'Скачать DOCX'}
              </button>
            </div>
          </div>
          <div class="preview-scroll">
            {modal.doc === 'assignment' ? <AssignmentPreview file={activeFile} student={activeStudent} /> : null}
            {modal.doc === 'diary' ? <DiaryPreview file={activeFile} student={activeStudent} /> : null}
            {modal.doc === 'attestation' ? <AttestationPreview file={activeFile} student={activeStudent} /> : null}
            {modal.doc === 'characteristic' ? <CharacteristicPreview file={activeFile} student={activeStudent} /> : null}
          </div>
        </Modal>
      ) : null}

      {modal?.kind === 'tabyel' && activeFile && activeStudent ? (
        <Modal title="Табель прохождения практики — предпросмотр" onClose={() => setModal(null)} xl>
          <div class="preview-bar">
            <span class="preview-note">Листы по организациям и месяцам — как в файле XLSX.</span>
            <div class="preview-actions">
              <button class="btn btn--soft btn--sm" type="button" onClick={() => window.print()}>
                <Icon name="printer" size={15} /> Печать
              </button>
              <button class="btn btn--accent btn--sm" type="button" onClick={downloadTabyel} disabled={!!busy}>
                <Icon name="download" size={15} />
                {busy === 'tabyel' ? 'Собираю…' : 'Скачать XLSX'}
              </button>
            </div>
          </div>
          <div class="preview-scroll">
            <TabyelPreview file={activeFile} student={activeStudent} />
          </div>
        </Modal>
      ) : null}

      {modal?.kind === 'validation' ? (
        <Modal title="Есть ошибки в данных" onClose={() => setModal(null)}>
          <div class="modal-body">
            <p class="modal-text">
              Найдено ошибок: <b>{modal.total}</b>. Если скачать сейчас, документы могут получиться неполными. Нажмите на ошибку, чтобы перейти к нужному полю.
            </p>
            <ul class="validation-list">
              {modal.errors.map((e, i) => (
                <li key={i}>
                  <button
                    type="button"
                    class="validation-item"
                    title="Перейти к полю"
                    onClick={() => { const f = e.field; setModal(null); window.setTimeout(() => focusField(f), 70); }}
                  >
                    {e.message}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div class="modal-actions">
            <button class="btn btn--ghost" type="button" onClick={() => setModal(null)}>Отмена</button>
            <button class="btn btn--soft" type="button" onClick={() => { const f = modal.errors[0]?.field || ''; setModal(null); window.setTimeout(() => focusField(f), 70); }}>К первому полю</button>
            <button class="btn btn--accent" type="button" onClick={() => { const run = modal.run; setModal(null); run(); }}>Скачать всё равно</button>
          </div>
        </Modal>
      ) : null}

      {modal?.kind === 'import-choice' ? (
        <Modal title="Импортировать файлы проекта?" onClose={() => setModal(null)}>
          <div class="modal-body">
            <p class="modal-text">
              В библиотеке уже есть файлы ({plural(library.files.length, 'файл', 'файла', 'файлов')}). В выбранных файлах — {plural(modal.incoming.length, 'файл', 'файла', 'файлов')} проекта.
              Добавить их к текущим (совпадающие получат пометку «копия») или заменить библиотеку? Настройки, шаблоны и справочник компетенций сохранятся.
            </p>
          </div>
          <div class="modal-actions">
            <button class="btn btn--ghost" type="button" onClick={() => setModal(null)}>Отмена</button>
            <button class="btn btn--soft" type="button" onClick={() => { const inc = modal.incoming; setModal(null); commitImport(inc, 'add'); }}>Добавить файлы</button>
            <button class="btn btn--danger" type="button" onClick={() => { const inc = modal.incoming; setModal(null); commitImport(inc, 'replace'); }}>Заменить библиотеку</button>
          </div>
        </Modal>
      ) : null}

      {modal?.kind === 'storage-error' ? (
        <Modal title="Не удалось сохранить изменения" onClose={() => setModal(null)}>
          <div class="modal-body">
            <p class="modal-text">
              Хранилище браузера переполнено, поэтому последние правки пока не записаны. Скачайте резервную копию и удалите лишние файлы или старые автоснапшоты в «Настройках».
            </p>
          </div>
          <div class="modal-actions">
            <button class="btn btn--ghost" type="button" onClick={() => setModal(null)}>Позже</button>
            <button class="btn btn--accent" type="button" onClick={() => { downloadBackup(); setModal(null); }}>Скачать копию</button>
          </div>
        </Modal>
      ) : null}

      {modal?.kind === 'external-change' ? (
        <Modal title="Файлы изменены в другой вкладке" onClose={keepMyVersion}>
          <div class="modal-body">
            <p class="modal-text">
              В другой вкладке этого браузера библиотека уже обновилась. Загрузить новые данные (ваши последние правки в этой вкладке будут потеряны) или оставить текущие?
            </p>
          </div>
          <div class="modal-actions">
            <button class="btn btn--ghost" type="button" onClick={keepMyVersion}>Оставить мои</button>
            <button class="btn btn--accent" type="button" onClick={() => {
              const inc = conflictLibRef.current;
              conflictLibRef.current = null;
              if (inc) {
                skipHistoryRef.current = true;
                prevLibRef.current = inc;
                setLibrary(inc);
                dirtyRef.current = false;
                showToast('Загружены изменения из другой вкладки');
              }
              setModal(null);
            }}>Загрузить из другой вкладки</button>
          </div>
        </Modal>
      ) : null}

      {modal?.kind === 'template-save' && activeFile ? (
        <Modal title="Сохранить шаблон практики" onClose={() => setModal(null)}>
          <TemplateSaveContent file={activeFile} onSave={saveTemplate} onClose={() => setModal(null)} />
        </Modal>
      ) : null}

      {modal?.kind === 'competences' ? (
        <Modal title="Справочник компетенций (JSON)" onClose={() => setModal(null)} wide>
          <CompetencesContent
            sets={library.competenceSets || []}
            onSave={(sets) => { setLibrary((prev) => ({ ...prev, competenceSets: sets })); setModal(null); showToast('Справочник компетенций сохранён'); }}
            onClose={() => setModal(null)}
          />
        </Modal>
      ) : null}

      {modal?.kind === 'programs' ? (
        <Modal title="Программы по годам набора (JSON)" onClose={() => setModal(null)} wide>
          <ProgramsContent
            programs={library.programs || []}
            onSave={(programs) => { setLibrary((prev) => ({ ...prev, programs })); setModal(null); showToast('Справочник программ сохранён'); }}
            onClose={() => setModal(null)}
          />
        </Modal>
      ) : null}

      {modal?.kind === 'summary' && activeFile ? (
        <Modal title="Сводка по потоку" onClose={() => setModal(null)} xl>
          <SummaryContent file={activeFile} onBulkGrades={applyBulkGradesAll} onToast={showToast} />
        </Modal>
      ) : null}

      {modal?.kind === 'changelog' ? (
        <Modal title={`Что нового — версия ${APP_VERSION}`} onClose={() => setModal(null)} wide>
          <ChangelogContent />
          <div class="modal-actions">
            <button class="btn btn--accent" type="button" onClick={() => setModal(null)}>Понятно</button>
          </div>
        </Modal>
      ) : null}

      {dragging ? (
        <div class="drop-overlay" aria-hidden="true">
          <div class="drop-overlay-card">
            <Icon name="upload" size={28} />
            <b>Отпустите файлы</b>
            <span>JSON проекта или резервной копии, XLSX/CSV со списком студентов, шаблоны и справочник компетенций</span>
          </div>
        </div>
      ) : null}

      {toast ? (
        <div class={`toast${toast.kind === 'error' ? ' toast--error' : ''}`} key={toast.key} role="status" aria-live="polite">
          {toast.text}
        </div>
      ) : null}
    </div>
  );
}

// ── страница файла ──────────────────────────────────────────────────────────

function FilePage(props: {
  file: ProjectState;
  student: StudentRecord;
  busy: string | null;
  rosterQuery: string;
  setRosterQuery: (v: string) => void;
  updateActive: (updater: (f: ProjectState) => ProjectState) => void;
  setActiveStudent: (id: string) => void;
  onDownloadPackage: () => void;
  onDownloadDoc: (kind: DocKind) => void;
  onDownloadTabyel: () => void;
  onDownloadJson: () => void;
  onImportRoster: () => void;
  onDeleteStudent: (id: string) => void;
  onConfirm: (title: string, text: string, actionLabel: string, run: () => void) => void;
  onToast: (text: string, kind?: 'error') => void;
  onRename: () => void;
  onPreviewDoc: (kind: DocKind) => void;
  onOpenTabyel: () => void;
  templates: PracticeTemplateDef[];
  onSaveTemplate: () => void;
  onApplyTemplate: (id: string) => void;
  onDeleteTemplate: (id: string) => void;
  onExportTemplates: () => void;
  onImportTemplates: () => void;
  onOpenSummary: () => void;
  onOpenBulkEdit: () => void;
}) {
  const { file, student, updateActive, setActiveStudent, onToast } = props;
  const flow = file.flow;
  const isTeacher = file.role === 'teacher';
  const [studentMenu, setStudentMenu] = useState(false);

  const patchFlow = (patch: Partial<ProjectState['flow']>) => {
    updateActive((f) => ({ ...f, flow: { ...f.flow, ...patch, updatedAt: Date.now() } }));
  };
  const patchStudent = (patch: Partial<StudentRecord> | ((s: StudentRecord) => Partial<StudentRecord>)) => {
    updateActive((f) => {
      const cur = f.students.find((s) => s.id === student.id) || student;
      const resolved = typeof patch === 'function' ? patch(cur) : patch;
      return updateStudentIn(f, student.id, resolved);
    });
  };
  const patchOrgToAll = () => {
    updateActive((f) => ({
      ...f,
      students: f.students.map((s) => ({ ...s, organization: { ...f.flow.organization }, updatedAt: Date.now() })),
    }));
  };
  const addStudent = () => {
    const st = createStudent(flow);
    updateActive((f) => ({ ...f, students: [...f.students, st], activeStudentId: st.id }));
    onToast('Студент добавлен');
    window.setTimeout(() => document.getElementById('student-editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };
  const applyTemplateAll = () => {
    props.onConfirm(
      'Применить шаблон ко всем студентам?',
      'Тема, краткое содержание, календарный план и особые показатели из шаблона потока заменят индивидуальные данные всех студентов. Дневник и оценки останутся.',
      'Применить ко всем',
      () => {
        updateActive((f) => applyTemplateToAll(f));
        onToast('Шаблон применён ко всем студентам');
      },
    );
  };

  const filteredStudents = useMemo(() => {
    const q = props.rosterQuery.trim().toLowerCase();
    if (!q) return file.students;
    return file.students.filter((s) => `${s.fio} ${s.organization.name}`.toLowerCase().includes(q));
  }, [file.students, props.rosterQuery]);

  const idx = file.students.findIndex((s) => s.id === student.id);
  const prevStudent = idx > 0 ? file.students[idx - 1] : null;
  const nextStudent = idx >= 0 && idx < file.students.length - 1 ? file.students[idx + 1] : null;

  const summary = summarizeFile(file);
  const dl = deadlineInfo(flow);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    const scroller = document.getElementById('scroller');
    if (!el) return;
    if (scroller) {
      const top = el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - 16;
      scroller.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  const navItems: [string, string][] = isTeacher
    ? [
        ['sec-practice', 'Практика'],
        ['sec-roster', 'Студенты'],
        ['sec-person', 'Обучающийся'],
        ['sec-assignment', 'Задание'],
        ['sec-diary', 'Дневник'],
        ['sec-tabyel', 'Табель'],
        ['sec-attestation', 'Аттестация'],
        ['sec-characteristic', 'Характеристика'],
      ]
    : [
        ['sec-practice', 'Практика'],
        ['sec-person', 'Обучающийся'],
        ['sec-assignment', 'Задание'],
        ['sec-diary', 'Дневник'],
        ['sec-tabyel', 'Табель'],
        ['sec-attestation', 'Аттестация'],
        ['sec-characteristic', 'Характеристика'],
      ];

  return (
    <div class="file-page" key={file.flow.id}>
      <div class="page-inner">
        <div class="page-head">
          <div class={`page-icon page-icon--${file.role}`}>
            <Icon name={isTeacher ? 'users' : 'doc'} size={26} />
          </div>
          <div class="page-title-wrap">
            <input
              class="page-title"
              value={flow.title}
              placeholder="Название файла"
              aria-label="Название файла"
              onInput={(e) => patchFlow({ title: (e.currentTarget as HTMLInputElement).value })}
            />
            <p class="page-meta">
              {isTeacher ? 'Поток' : 'Документы студента'} · {flow.group || 'без группы'} · {roleLabel(file.role).toLowerCase()} ·{' '}
              {isTeacher ? plural(file.students.length, 'студент', 'студента', 'студентов') : student.fio || 'ФИО не указано'}
            </p>
          </div>
          <div class="page-head-actions">
            <button class="btn btn--soft btn--sm" type="button" onClick={props.onRename}>
              <Icon name="edit" size={15} /> Переименовать
            </button>
            <span class={`badge ${summary.errors ? 'badge--clay' : summary.warns ? 'badge--ochre' : 'badge--olive'}`}>
              <i aria-hidden="true" />{summary.errors ? 'есть ошибки' : summary.warns ? 'есть заметки' : 'всё готово'}
            </span>
            {dl.overdue ? (
              <span class="badge badge--clay">
                <i aria-hidden="true" />срок истёк {Math.abs(dl.daysLeft ?? 0)} дн. назад
              </span>
            ) : null}
          </div>
        </div>

        <nav class="page-nav" aria-label="Разделы файла">
          {navItems.map(([id, label]) => (
            <button class="page-nav-chip" type="button" key={id} onClick={() => scrollToSection(id)}>
              {label}
            </button>
          ))}
        </nav>

        <div class="layout">
          <div class="main-col">
            {isTeacher ? (
              <>
                <SectionCard no="01" id="sec-practice" title="Практика и поток" desc="Общие поля для всех студентов группы: вид практики, специальность, модуль, сроки и руководитель.">
                  <FlowEditor flow={flow} onFlow={patchFlow} orgDefaults onApplyOrgToAll={patchOrgToAll} />
                </SectionCard>

                <SectionCard
                  no="02"
                  id="sec-roster"
                  title="Студенты потока"
                  desc="Добавляйте вручную, вставляйте список из Excel или CSV. Выберите студента, чтобы заполнить его документы."
                  actions={
                    <button class="btn btn--soft btn--sm" type="button" onClick={props.onImportRoster}>
                      <Icon name="upload" size={15} /> Импортировать список
                    </button>
                  }
                >
                  <div class="roster-tools">
                    <div class="roster-search">
                      <Icon name="search" size={15} />
                      <input
                        type="search"
                        value={props.rosterQuery}
                        placeholder="Найти студента"
                        aria-label="Найти студента"
                        onInput={(e) => props.setRosterQuery((e.currentTarget as HTMLInputElement).value)}
                      />
                    </div>
                    <button class="btn btn--accent btn--sm" type="button" onClick={addStudent}>
                      <Icon name="plus" size={15} /> Добавить студента
                    </button>
                    <button class="btn btn--soft btn--sm" type="button" onClick={applyTemplateAll} title="Заменить задание у всех студентов шаблоном потока">
                      <Icon name="refresh" size={15} /> Шаблон задания — всем
                    </button>
                    <button class="btn btn--soft btn--sm" type="button" onClick={props.onOpenBulkEdit} title="Изменить организацию у всех студентов сразу">
                      <Icon name="edit" size={15} /> Массовая правка потока
                    </button>
                    <span class="mini-note" style={{ marginLeft: 'auto' }}>
                      {plural(file.students.length, 'студент', 'студента', 'студентов')}
                    </span>
                  </div>

                  <div class="roster roster-scroll">
                    {filteredStudents.length === 0 ? (
                      <div class="roster-empty">
                        {file.students.length === 0 ? 'Список пуст — добавьте первого студента.' : 'По запросу никого не найдено.'}
                      </div>
                    ) : (
                      filteredStudents.map((st, i) => {
                        const sum = summarizeFile({ ...file, role: 'student', students: [st], activeStudentId: st.id, flow: { ...flow } });
                        const isActive = st.id === student.id;
                        return (
                          <div class={`roster-row${isActive ? ' is-active' : ''}`} key={st.id}>
                            <button
                              class="roster-main"
                              type="button"
                              onClick={() => {
                                setActiveStudent(st.id);
                                window.setTimeout(() => scrollToSection('student-editor'), 70);
                              }}
                              title="Открыть документы студента"
                            >
                              <span class="roster-num">{i + 1}</span>
                              <span class="roster-copy">
                                <span class="r-fio">{st.fio || 'ФИО не указано'}</span>
                                <span class="r-meta">{st.organization.name || 'организация не указана'}</span>
                              </span>
                              <span class={`badge r-state ${sum.errors ? 'badge--clay' : sum.warns ? 'badge--ochre' : 'badge--olive'}`}>
                                <i aria-hidden="true" />{sum.errors ? 'ошибка' : sum.warns ? 'заметка' : 'готово'}
                              </span>
                            </button>
                            <button
                              class="row-del roster-del"
                              type="button"
                              aria-label="Удалить студента"
                              title="Удалить студента из потока"
                              onClick={(e) => { e.stopPropagation(); props.onDeleteStudent(st.id); }}
                            >
                              <Icon name="trash" size={15} />
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>
                </SectionCard>

                <div class="student-bar" id="student-editor">
                  <span class="student-bar-label">Обучающийся</span>
                  <button class="icon-btn icon-btn--sm" type="button" disabled={!prevStudent} onClick={() => prevStudent && setActiveStudent(prevStudent.id)} aria-label="Предыдущий студент" title="Предыдущий студент">
                    <Icon name="chevron-left" size={17} />
                  </button>
                  <div class="student-select-wrap">
                    <button class="student-select" type="button" onClick={() => setStudentMenu((v) => !v)} aria-haspopup="listbox" aria-expanded={studentMenu}>
                      <span>{student.fio || 'ФИО не указано'}</span>
                      <Icon name="chevron-down" size={15} />
                    </button>
                    {studentMenu ? (
                      <>
                        <div class="student-menu-back" onClick={() => setStudentMenu(false)} />
                        <div class="menu student-menu" role="listbox">
                          <div class="menu-top">Студенты потока</div>
                          {file.students.map((st) => (
                            <button
                              type="button"
                              role="option"
                              aria-selected={st.id === student.id}
                              key={st.id}
                              class={st.id === student.id ? 'is-on' : ''}
                              onClick={() => { setActiveStudent(st.id); setStudentMenu(false); }}
                            >
                              <span class="mi"><Icon name="doc" size={15} /></span>
                              <span><b>{st.fio || 'ФИО не указано'}</b><small>{st.organization.name || 'организация не указана'}</small></span>
                            </button>
                          ))}
                        </div>
                      </>
                    ) : null}
                  </div>
                  <button class="icon-btn icon-btn--sm" type="button" disabled={!nextStudent} onClick={() => nextStudent && setActiveStudent(nextStudent.id)} aria-label="Следующий студент" title="Следующий студент">
                    <Icon name="chevron-right" size={17} />
                  </button>
                  <span class="student-bar-count">{idx + 1} из {file.students.length}</span>
                </div>

                <StudentEditor
                  flow={flow}
                  student={student}
                  role={file.role}
                  onChange={patchStudent}
                  offset={2}
                  allStudents={file.students}
                  onStudentsChange={(upd) => updateActive((f) => ({ ...f, students: upd(f.students), updatedAt: Date.now() }))}
                  onToast={props.onToast}
                />
              </>
            ) : (
              <>
                <SectionCard no="01" id="sec-practice" title="Практика" desc="Вид практики, специальность, модуль и сроки — общие поля для всех документов.">
                  <FlowEditor flow={flow} onFlow={patchFlow} />
                </SectionCard>
                <StudentEditor
                  flow={flow}
                  student={student}
                  role={file.role}
                  onChange={patchStudent}
                  offset={1}
                  allStudents={file.students}
                  onStudentsChange={(upd) => updateActive((f) => ({ ...f, students: upd(f.students), updatedAt: Date.now() }))}
                  onToast={props.onToast}
                />
              </>
            )}
          </div>

          <PackagePanel
            file={file}
            student={student}
            busy={props.busy}
            onDownloadPackage={props.onDownloadPackage}
            onDownloadDoc={props.onDownloadDoc}
            onDownloadTabyel={props.onDownloadTabyel}
            onDownloadJson={props.onDownloadJson}
            onPreviewDoc={props.onPreviewDoc}
            onOpenTabyel={props.onOpenTabyel}
            templates={props.templates}
            onSaveTemplate={props.onSaveTemplate}
            onApplyTemplate={props.onApplyTemplate}
            onDeleteTemplate={props.onDeleteTemplate}
            onExportTemplates={props.onExportTemplates}
            onImportTemplates={props.onImportTemplates}
            onOpenSummary={props.onOpenSummary}
          />
        </div>
      </div>
    </div>
  );
}

// ── правая панель: пакет документов ─────────────────────────────────────────

function checkState(ok: boolean, warn = false): 'ok' | 'warn' | 'todo' {
  return ok ? 'ok' : warn ? 'warn' : 'todo';
}

function PackagePanel(props: {
  file: ProjectState;
  student: StudentRecord;
  busy: string | null;
  onDownloadPackage: () => void;
  onDownloadDoc: (kind: DocKind) => void;
  onDownloadTabyel: () => void;
  onDownloadJson: () => void;
  onPreviewDoc: (kind: DocKind) => void;
  onOpenTabyel: () => void;
  templates: PracticeTemplateDef[];
  onSaveTemplate: () => void;
  onApplyTemplate: (id: string) => void;
  onDeleteTemplate: (id: string) => void;
  onExportTemplates: () => void;
  onImportTemplates: () => void;
  onOpenSummary: () => void;
}) {
  const { file, student, busy } = props;
  const flow = file.flow;
  const isTeacher = file.role === 'teacher';
  const set = getCompetenceSet(flow.specialtyCode, flow.pmCode, flow.admissionYear, flow.practiceName, flow.kind);
  const allItems = [...set.pk, ...set.ok];
  let graded = 0;
  for (const c of set.pk) if (typeof student.pkGrades[c.code] === 'number') graded++;
  for (const c of set.ok) if (typeof student.okGrades[c.code] === 'number') graded++;

  const flowOk = !!flow.group.trim() && !!flow.periodFrom && !!flow.periodTo && flow.periodFrom <= flow.periodTo && !!flow.specialtyCode.trim() && flow.hours > 0;
  const personOk = !!student.fio.trim() && !!student.organization.name.trim();
  const planItems = student.schedule.filter((s) => s.work.trim());
  const planOk = !!student.topic.trim() && !!student.summary.trim() && planItems.length > 0 && planItems.every((s) => s.start && s.end);
  const planWarn = (!!student.topic.trim() || !!student.summary.trim() || planItems.length > 0) && !planOk;
  const diaryOk = student.diary.some((d) => d.work.trim());
  const gradesState = checkState(graded === allItems.length && allItems.length > 0, graded > 0);
  const charOk = !!(student.characteristic.special.trim() || student.characteristic.grade.trim());

  const items: { state: 'ok' | 'warn' | 'todo'; label: string; hint?: string }[] = [
    { state: checkState(flowOk, !!(flow.group || flow.periodFrom || flow.specialtyCode)), label: 'Практика заполнена', hint: flowOk ? undefined : 'нужны группа, специальность, период и часы' },
    { state: checkState(personOk, !!(student.fio || student.organization.name)), label: 'Обучающийся и организация', hint: personOk ? undefined : 'ФИО и название организации' },
    { state: checkState(planOk, planWarn), label: 'Индивидуальное задание', hint: planOk ? undefined : 'тема, краткое содержание и даты плана' },
    { state: checkState(diaryOk), label: 'Дневник практики', hint: diaryOk ? undefined : 'соберите из задания или добавьте строки' },
    { state: gradesState, label: allItems.length ? `Оценки ПК и ОК (${graded} из ${allItems.length})` : 'Оценки ПК и ОК', hint: !allItems.length ? 'справочник для этой специальности/модуля пока не загружен' : gradesState === 'ok' ? undefined : 'можно заполнить позже' },
    { state: checkState(charOk, !!student.characteristic.special.trim()), label: 'Характеристика', hint: charOk ? undefined : 'оценка и особые показатели' },
  ];

  let teachersReady = 0;
  let teachersWarn = 0;
  let teachersErr = 0;
  if (isTeacher) {
    for (const st of file.students) {
      const s = summarizeFile({ ...file, role: 'student', students: [st], activeStudentId: st.id });
      if (s.errors) teachersErr++;
      else if (s.warns) teachersWarn++;
      else teachersReady++;
    }
  }

  return (
    <aside class="side-col">
      <div class="panel panel-pad package-panel">
        <div class="package-head">
          <p class="eyebrow">Пакет документов</p>
          <h2 class="side-title">{isTeacher ? 'Поток и активный студент' : 'Готово к скачиванию'}</h2>
          <p class="side-sub">
            {isTeacher
              ? 'Соберите весь пакет группы одним архивом или отдельные документы активного студента.'
              : 'Документы собираются из введённых данных. Обновили данные — пересоберите пакет.'}
          </p>
        </div>

        {isTeacher ? (
          <div class="flow-stats">
            <div class="flow-stat"><b>{file.students.length}</b><span>студентов</span></div>
            <div class="flow-stat flow-stat--ok"><b>{teachersReady}</b><span>готово</span></div>
            <div class="flow-stat flow-stat--warn"><b>{teachersWarn}</b><span>с заметками</span></div>
            <div class="flow-stat flow-stat--err"><b>{teachersErr}</b><span>с ошибками</span></div>
          </div>
        ) : null}

        <div class="checklist" aria-label="Готовность данных">
          {items.map((it) => (
            <div class={`check-item ${it.state === 'ok' ? 'is-ok' : it.state === 'warn' ? 'is-warn' : ''}`} key={it.label}>
              <span class="dot" aria-hidden="true">{it.state === 'ok' ? <Icon name="check" size={11} /> : it.state === 'warn' ? '!' : ''}</span>
              <span class="check-label">{it.label}{it.hint ? <small>{it.hint}</small> : null}</span>
            </div>
          ))}
        </div>

        <div class="side-actions">
          <button class="btn btn--accent" type="button" onClick={props.onDownloadPackage} disabled={!!busy}>
            <Icon name="download" size={17} />
            {busy === 'package' ? 'Собираю пакет…' : isTeacher ? 'Скачать пакет группы (ZIP)' : 'Собрать и скачать пакет (ZIP)'}
          </button>
          <div class="side-actions-pair">
            <button class="btn btn--soft" type="button" onClick={props.onDownloadTabyel} disabled={!!busy} title="Скачать табель в Excel (XLSX)">
              <Icon name="sheet" size={16} />
              {busy === 'tabyel' ? 'Собираю…' : 'Скачать XLSX'}
            </button>
            <button class="btn btn--soft" type="button" onClick={props.onOpenTabyel} title="Открыть табель для просмотра">
              <Icon name="eye" size={16} /> Открыть табель
            </button>
          </div>
        </div>
        {isTeacher ? (
          <button class="btn btn--soft btn--sm summary-open" type="button" onClick={props.onOpenSummary}>
            <Icon name="doc" size={15} /> Сводка по потоку
          </button>
        ) : null}
        <TemplatesBox
          templates={props.templates || []}
          activeName={file.flow.title}
          onApply={props.onApplyTemplate}
          onSave={props.onSaveTemplate}
          onDelete={props.onDeleteTemplate}
          onExport={props.onExportTemplates}
          onImport={props.onImportTemplates}
        />

        <div class="divider" />
        <p class="side-docs-title">Отдельные документы {isTeacher ? 'активного студента' : ''}</p>
        <div class="side-doc-list">
          {STUDENT_DOC_FILES.map((def) => (
            <div class="doc-row" key={def.kind}>
              <button
                class="doc-line"
                type="button"
                onClick={() => props.onDownloadDoc(def.kind)}
                disabled={!!busy}
                title={`Скачать: ${def.title}`}
              >
                <Icon name="doc" size={16} />
                <span>{def.title}</span>
                <span class="doc-ext">{busy === `doc-${def.kind}` ? '…' : 'DOCX'}</span>
              </button>
              <button
                class="doc-view"
                type="button"
                onClick={() => props.onPreviewDoc(def.kind)}
                title={`Предпросмотр: ${def.title}`}
                aria-label={`Предпросмотр: ${def.title}`}
              >
                <Icon name="eye" size={16} />
              </button>
            </div>
          ))}
        </div>

        <button class="btn btn--link package-json" type="button" onClick={props.onDownloadJson}>
          <Icon name="download" size={15} /> Скачать проект (.json)
        </button>
        <p class="side-footnote">Повторная сборка заменяет скачанный файл новой версией из актуальных данных.</p>
      </div>
    </aside>
  );
}

// ── модальные окна ──────────────────────────────────────────────────────────

function Modal(props: { title: string; onClose: () => void; children: ComponentChildren; wide?: boolean; xl?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(props.onClose);
  closeRef.current = props.onClose;
  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    const root = rootRef.current;
    const getFocusable = () => {
      if (!root) return [] as HTMLElement[];
      return Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);
    };
    const focusTimer = window.setTimeout(() => {
      if (!root) return;
      if (root.contains(document.activeElement)) return;
      const list = getFocusable();
      (list[0] || root).focus({ preventScroll: true });
    }, 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        closeRef.current();
        return;
      }
      if (e.key !== 'Tab' || !root) return;
      const list = getFocusable();
      if (!list.length) {
        e.preventDefault();
        root.focus();
        return;
      }
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey) {
        if (active === first || !root.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !root.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey, true);
      if (back && back.isConnected && typeof back.focus === 'function') {
        window.setTimeout(() => {
          if (back.isConnected) back.focus({ preventScroll: true });
        }, 0);
      }
    };
  }, []);
  return (
    <div
      class="modal-back"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) props.onClose();
      }}
    >
      <div
        ref={rootRef}
        tabIndex={-1}
        class={`modal${props.wide ? ' modal--wide' : ''}${props.xl ? ' modal--xl' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={props.title}
      >
        <div class="modal-head">
          <h3>{props.title}</h3>
          <button class="icon-btn modal-x" type="button" aria-label="Закрыть" onClick={props.onClose}>
            <Icon name="x" size={18} />
          </button>
        </div>
        {props.children}
      </div>
    </div>
  );
}

function RenameModal(props: { file: ProjectState; onSave: (title: string) => void; onClose: () => void }) {
  const [value, setValue] = useState(props.file.flow.title || '');
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    ref.current?.focus();
    ref.current?.select();
  }, []);
  const save = () => {
    const v = value.trim() || 'Без названия';
    props.onSave(v);
  };
  return (
    <Modal title="Переименовать файл" onClose={props.onClose}>
      <div class="modal-body">
        <Field label="Название файла">
          <input
            ref={ref}
            class="input"
            value={value}
            placeholder="Например: СА292 · производственная практика"
            onInput={(e) => setValue((e.currentTarget as HTMLInputElement).value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') save();
            }}
          />
        </Field>
      </div>
      <div class="modal-actions">
        <button class="btn btn--ghost" type="button" onClick={props.onClose}>Отмена</button>
        <button class="btn btn--accent" type="button" onClick={save}>Сохранить</button>
      </div>
    </Modal>
  );
}

function ConfirmModal(props: { title: string; text: string; actionLabel: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <Modal title={props.title} onClose={props.onCancel}>
      <p class="modal-text">{props.text}</p>
      <div class="modal-actions">
        <button class="btn btn--ghost" type="button" onClick={props.onCancel}>Отмена</button>
        <button class="btn btn--danger" type="button" onClick={props.onConfirm}>{props.actionLabel}</button>
      </div>
    </Modal>
  );
}

function RosterImportModal(props: { existingFios: string[]; onImport: (text: string) => void; onClose: () => void; initialText?: string }) {
  const [value, setValue] = useState(props.initialText || '');
  const [error, setError] = useState('');
  const ref = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  useEffect(() => {
    if (props.initialText != null) setValue(props.initialText);
  }, [props.initialText]);
  const parsed = parseRoster(value);
  const similar: { fio: string; like: string }[] = [];
  for (const row of parsed) {
    for (const like of findSimilarFios(row.fio, props.existingFios)) {
      if (!similar.some((x) => x.fio === row.fio && x.like === like)) similar.push({ fio: row.fio, like });
    }
  }
  const run = () => {
    if (!parsed.length) {
      setError('Не найдено ни одной строки с ФИО. Пример: Иванов Иван Иванович');
      return;
    }
    props.onImport(value);
  };
  return (
    <Modal title="Импортировать список студентов" onClose={props.onClose} wide>
      <p class="modal-text">
        Загрузите файл CSV/TXT/XLSX или вставьте строки из Excel. Достаточно ФИО; в той же строке через <code>;</code> или табуляцию можно
        указать организацию, адрес, руководителя от организации и должность. Нумерация («1.») и двоеточие в конце строки
        отбрасываются.
      </p>
      <div class="import-format">
        <span>Иванов Иван Иванович; ООО «Ромашка»; г. Москва, ул. Примерная, д. 1; Петров П. П.; практикант</span>
      </div>
      <textarea
        ref={ref}
        class="input import-area"
        rows={10}
        value={value}
        placeholder={'Иванов Иван Иванович\nПетров Пётр Петрович:\nСидорова Анна Сергеевна; ООО «Ромашка»; г. Москва; Иванов И. И.'}
        onInput={(e) => {
          setValue((e.currentTarget as HTMLTextAreaElement).value);
          setError('');
        }}
      />
      {error ? <p class="field-error">{error}</p> : null}
      {similar.length ? (
        <div class="import-warn">
          <b>Похожие ФИО уже есть в библиотеке — проверьте, не опечатка ли это:</b>
          <ul>{similar.slice(0, 6).map((s, i) => <li key={i}>«{s.fio}» ≈ «{s.like}»</li>)}</ul>
          <small>Точные дубликаты при импорте пропускаются, похожие будут добавлены отдельными строками.</small>
        </div>
      ) : null}
      <div class="import-meta">
        <span>Найдено строк: <b>{parsed.length}</b></span>
        <label class="btn btn--link import-file-btn">
          <Icon name="upload" size={15} /> Выбрать CSV/TXT/XLSX-файл
          <input
            ref={fileRef}
            type="file"
            accept=".csv,.txt,.tsv,.xlsx,text/csv,text/plain,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            style={{ display: 'none' }}
            onChange={async (e) => {
              const f = (e.currentTarget as HTMLInputElement).files?.[0];
              if (!f) return;
              try {
                if (f.name.toLowerCase().endsWith('.xlsx')) {
                  const rows = readXlsxRows(new Uint8Array(await f.arrayBuffer()));
                  setValue(rowsToRosterText(rows));
                } else {
                  setValue(await readFileText(f));
                }
                setError('');
              } catch {
                setError('Не удалось прочитать файл или лист XLSX пуст');
              }
            }}
          />
        </label>
      </div>
      <div class="modal-actions">
        <button class="btn btn--ghost" type="button" onClick={props.onClose}>Отмена</button>
        <button class="btn btn--accent" type="button" onClick={run}>Добавить студентов</button>
      </div>
    </Modal>
  );
}

function SearchModal(props: { lib: Library; onOpen: (id: string) => void; onClose: () => void }) {
  const [q, setQ] = useState('');
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  const results = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return [...props.lib.files]
      .filter((f) => !qq || fileSearchText(f).includes(qq))
      .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || (b.updatedAt || 0) - (a.updatedAt || 0));
  }, [q, props.lib.files]);
  const go = (id: string) => {
    props.onOpen(id);
    props.onClose();
  };
  return (
    <Modal title="Поиск по файлам" onClose={props.onClose} wide>
      <div class="search-field">
        <Icon name="search" size={18} />
        <input
          ref={ref}
          value={q}
          placeholder="Название, ФИО, организация, текст задания и дневника…"
          aria-label="Поиск по файлам"
          onInput={(e) => setQ((e.currentTarget as HTMLInputElement).value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && results[0]) go(results[0].flow.id);
          }}
        />
      </div>
      <div class="search-results">
        {results.length === 0 ? (
          <p class="search-empty">Ничего не найдено. Попробуйте фамилию, группу или название файла.</p>
        ) : (
          results.slice(0, 14).map((f) => {
            const st = summarizeFile(f);
            const hits = q.trim().length >= 2 ? fileSearchHits(f, q) : [];
            return (
              <button type="button" class="search-row" key={f.flow.id} onClick={() => go(f.flow.id)}>
                <span class={`ti ti--${f.role}`}><Icon name={f.role === 'teacher' ? 'users' : 'doc'} size={16} /></span>
                <span class="search-copy">
                  <b>{f.flow.title || 'Без названия'}</b>
                  <small>{fileMeta(f)} · {fileKindLabel(f)}</small>
                  {hits.map((h, i) => (
                    <span class="search-hit" key={i}>
                      <b>{h.who}</b> · {h.label}: {h.snippet}
                    </span>
                  ))}
                </span>
                {st.errors > 0 ? <span class="dot-err" /> : null}
                {f.pinned ? <Icon name="pin" size={14} /> : null}
                <Icon name="arrow-right" size={15} />
              </button>
            );
          })
        )}
      </div>
      <div class="search-foot">
        <span><kbd>Enter</kbd> открыть первый результат</span>
        <span><kbd>Esc</kbd> закрыть</span>
      </div>
    </Modal>
  );
}

function LibraryCheckModal(props: { lib: Library; onOpen: (id: string) => void; onClose: () => void }) {
  const report = useMemo(() => {
    return props.lib.files
      .map((f) => {
        const flowIssues = validateFlow(f.flow).map((i) => ({ ...i, who: '' }));
        const studentIssues = f.students.flatMap((st) => {
          const who = st.fio.trim() || 'Без ФИО';
          return validateStudent(f.flow, st).map((i) => ({ ...i, who }));
        });
        const issues = [...flowIssues, ...studentIssues];
        const errors = issues.filter((i) => i.level === 'error').length;
        const warns = issues.filter((i) => i.level === 'warn').length;
        return { file: f, issues, errors, warns };
      })
      .sort((a, b) => b.errors - a.errors || b.warns - a.warns || (a.file.flow.title || '').localeCompare(b.file.flow.title || '', 'ru'));
  }, [props.lib.files]);

  const withIssues = report.filter((r) => r.errors + r.warns > 0);
  const cleanCount = report.length - withIssues.length;
  const totalErrors = report.reduce((s, r) => s + r.errors, 0);
  const totalWarns = report.reduce((s, r) => s + r.warns, 0);

  return (
    <Modal title="Проверка библиотеки" onClose={props.onClose} wide>
      {report.length === 0 ? (
        <p class="modal-text">В библиотеке пока нет файлов — проверять нечего.</p>
      ) : (
        <>
          <p class="modal-text">
            Проверено файлов: <b>{report.length}</b>. Ошибок: <b>{totalErrors}</b>, предупреждений: <b>{totalWarns}</b>.
            {withIssues.length === 0
              ? ' Всё в порядке — замечаний нет.'
              : ` Файлов с замечаниями: ${withIssues.length}, без замечаний: ${cleanCount}.`}
          </p>
          {withIssues.length === 0 ? (
            <p class="search-empty">Ошибок и предупреждений не найдено. Можно переходить к выгрузке документов.</p>
          ) : (
            <div class="search-results libcheck-list">
              {withIssues.map((r) => (
                <div class="libcheck-card" key={r.file.flow.id}>
                  <div class="libcheck-head">
                    <span class={`ti ti--${r.file.role}`}>
                      <Icon name={r.file.role === 'teacher' ? 'users' : 'doc'} size={16} />
                    </span>
                    <span class="search-copy">
                      <b>{r.file.flow.title || 'Без названия'}</b>
                      <small>{fileMeta(r.file)} · {fileKindLabel(r.file)}</small>
                    </span>
                    <span class="libcheck-counts">
                      {r.errors > 0 ? <span class="badge badge--clay"><i />Ошибок: {r.errors}</span> : null}
                      {r.warns > 0 ? <span class="badge badge--ochre"><i />Предупр.: {r.warns}</span> : null}
                    </span>
                    <button
                      class="btn btn--soft btn--sm"
                      type="button"
                      onClick={() => {
                        props.onOpen(r.file.flow.id);
                        props.onClose();
                      }}
                    >
                      Открыть
                    </button>
                  </div>
                  <ul class="validation-list libcheck-issues">
                    {r.issues.slice(0, 12).map((i, idx) => (
                      <li key={idx}>
                        {i.who ? <b>{i.who}: </b> : null}
                        {i.message}
                      </li>
                    ))}
                    {r.issues.length > 12 ? <li>…и ещё {r.issues.length - 12}</li> : null}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </>
      )}
      <div class="modal-actions">
        <button class="btn btn--accent" type="button" onClick={props.onClose}>Понятно</button>
      </div>
    </Modal>
  );
}

function AuditModal(props: { onClose: () => void }) {
  const [entries, setEntries] = useState<AuditEntry[]>(() => loadAudit());
  const clear = () => {
    clearAudit();
    setEntries([]);
  };
  return (
    <Modal title="Журнал действий" onClose={props.onClose} wide>
      <p class="modal-text">Последние действия в приложении (хранится только в этом браузере, до 300 записей).</p>
      {entries.length === 0 ? (
        <p class="search-empty">Журнал пока пуст — действия ещё не записывались.</p>
      ) : (
        <div class="audit-list">
          {entries.map((e, i) => (
            <div class="audit-row" key={`${e.at}-${i}`}>
              <span class="audit-time">{new Date(e.at).toLocaleString('ru-RU')}</span>
              <span class="audit-body">
                <b>{e.action}</b>
                {e.detail ? <small>{e.detail}</small> : null}
              </span>
            </div>
          ))}
        </div>
      )}
      <div class="modal-actions">
        <button class="btn btn--ghost" type="button" onClick={clear} disabled={!entries.length}>Очистить журнал</button>
        <button class="btn btn--accent" type="button" onClick={props.onClose}>Понятно</button>
      </div>
    </Modal>
  );
}

function BulkEditModal(props: {
  file: ProjectState;
  onApply: (org: StudentRecord['organization'], onlyEmpty: boolean) => void;
  onClose: () => void;
}) {
  const org = props.file.flow.organization;
  const [name, setName] = useState(org.name || '');
  const [address, setAddress] = useState(org.address || '');
  const [supervisor, setSupervisor] = useState(org.supervisor || '');
  const [position, setPosition] = useState(org.position || '');
  const [onlyEmpty, setOnlyEmpty] = useState(false);
  return (
    <Modal title="Массовая правка потока" onClose={props.onClose}>
      <p class="modal-text">
        Значения из формы будут применены ко всем студентам потока ({plural(props.file.students.length, 'студент', 'студента', 'студентов')}).
        Пустые поля формы ничего не меняют.
      </p>
      <div class="modal-body">
        <Field label="Название организации">
          <input class="input" value={name} onInput={(e) => setName((e.currentTarget as HTMLInputElement).value)} placeholder="Например: ООО «Ромашка»" />
        </Field>
        <Field label="Адрес организации">
          <input class="input" value={address} onInput={(e) => setAddress((e.currentTarget as HTMLInputElement).value)} placeholder="г. Москва, ул. Примерная, д. 1" />
        </Field>
        <Field label="Руководитель от организации">
          <input class="input" value={supervisor} onInput={(e) => setSupervisor((e.currentTarget as HTMLInputElement).value)} placeholder="Иванов И. И." />
        </Field>
        <Field label="Должность">
          <input class="input" value={position} onInput={(e) => setPosition((e.currentTarget as HTMLInputElement).value)} placeholder="практикант" />
        </Field>
        <label class="bulk-check">
          <input type="checkbox" checked={onlyEmpty} onChange={(e) => setOnlyEmpty((e.currentTarget as HTMLInputElement).checked)} />
          Заполнять только пустые поля (заполненные не трогать)
        </label>
      </div>
      <div class="modal-actions">
        <button class="btn btn--ghost" type="button" onClick={props.onClose}>Отмена</button>
        <button
          class="btn btn--accent"
          type="button"
          onClick={() => props.onApply({ name: name.trim(), address: address.trim(), supervisor: supervisor.trim(), position: position.trim() }, onlyEmpty)}
        >
          Применить ко всем
        </button>
      </div>
    </Modal>
  );
}

function SettingsModal(props: {
  library: Library;
  lastBackup: string | null;
  onClose: () => void;
  onTheme: () => void;
  onBackup: () => void;
  onDownloadApp: () => void;
  onImport: () => void;
  onDeleteAll: () => void;
  activeFile: ProjectState | null;
  snapshots: { at: number }[];
  onRestoreSnapshot: (i: number) => void;
  onCompetences: () => void;
  onPrograms: () => void;
  onChangelog: () => void;
  onLibraryCheck: () => void;
  onAudit: () => void;
}) {
  const count = props.library.files.length;
  const backupTime = props.lastBackup ? new Date(props.lastBackup).getTime() : NaN;
  const backupAgeDays = Number.isFinite(backupTime) ? Math.floor((Date.now() - backupTime) / 86400000) : null;
  const backupStale = count > 0 && (backupAgeDays === null || backupAgeDays >= 7);
  return (
    <Modal title="Настройки" onClose={props.onClose}>
      <div class="settings-list">
        <div class="settings-row">
          <div>
            <b>Тема</b>
            <small>Сейчас: {props.library.ui.theme === 'dark' ? 'тёмная' : 'светлая'}. Переключается и кнопкой в шапке.</small>
          </div>
          <button class="btn btn--soft btn--sm" type="button" onClick={props.onTheme}>
            <Icon name={props.library.ui.theme === 'dark' ? 'sun' : 'moon'} size={15} /> Сменить
          </button>
        </div>
        <div class="settings-row">
          <div>
            <b>Файлы и резервная копия</b>
            <small>В библиотеке {plural(props.library.files.length, 'файл', 'файла', 'файлов')}. Всё хранится в этом браузере — сделайте копию, чтобы перенести на другой компьютер.</small>
            {backupAgeDays !== null ? (
              <small class={backupStale ? 'backup-warn' : 'backup-ok'}>
                {backupStale
                  ? `Последняя копия: ${new Date(props.lastBackup!).toLocaleDateString('ru-RU')} — рекомендуем сделать новую`
                  : `Последняя копия: ${new Date(props.lastBackup!).toLocaleDateString('ru-RU')}`}
              </small>
            ) : (
              <small class="backup-warn">Резервную копию ещё не делали — сделайте её перед важными изменениями</small>
            )}
          </div>
          <div class="settings-actions">
            <button class="btn btn--soft btn--sm" type="button" onClick={props.onBackup}>
              <Icon name="download" size={15} /> Скачать копию
            </button>
            <button class="btn btn--soft btn--sm" type="button" onClick={props.onDownloadApp}>
              <Icon name="download" size={15} /> Скачать приложение
            </button>
            <button class="btn btn--soft btn--sm" type="button" onClick={props.onImport}>
              <Icon name="upload" size={15} /> Импорт
            </button>
          </div>
        </div>
        <div class="settings-row">
          <div>
            <b>Программы по годам набора</b>
            <small>ПМ, практики и наборы ОК/ПК/ДПК (ДПК в одном списке с ПК) по годам поступления (JSON). Для 09.02.06 «Сетевое и системное администрирование» заданы 2024 и 2025 годы.</small>
          </div>
          <div class="settings-actions">
            <button class="btn btn--soft btn--sm" type="button" onClick={props.onPrograms}>Редактировать JSON</button>
          </div>
        </div>
        <div class="settings-row">
          <div>
            <b>Справочник компетенций</b>
            <small>Пользовательские наборы ПК и ОК по специальностям и модулям (JSON). Встроенный набор 09.02.06 / ПМ.01 можно взять за основу.</small>
          </div>
          <div class="settings-actions">
            <button class="btn btn--soft btn--sm" type="button" onClick={props.onCompetences}>Редактировать JSON</button>
          </div>
        </div>
        <div class="settings-row">
          <div>
            <b>Проверка библиотеки</b>
            <small>Собрать ошибки и предупреждения по всем файлам сразу: незаполненные поля, даты, табель, план, дневник.</small>
          </div>
          <div class="settings-actions">
            <button class="btn btn--soft btn--sm" type="button" onClick={props.onLibraryCheck}>
              <Icon name="alert" size={15} /> Проверить
            </button>
          </div>
        </div>
        <div class="settings-row">
          <div>
            <b>Журнал действий</b>
            <small>Последние действия: создание, удаление, импорт и скачивание файлов, правки. Хранится только в этом браузере.</small>
          </div>
          <div class="settings-actions">
            <button class="btn btn--soft btn--sm" type="button" onClick={props.onAudit}>
              <Icon name="clock" size={15} /> Открыть журнал
            </button>
          </div>
        </div>
        <div class="settings-row">
          <div>
            <b>История версий (автоснапшоты)</b>
            <small>{props.activeFile ? `Файл «${props.activeFile.flow.title}»: до 8 последних версий.` : 'Откройте файл, чтобы увидеть его автоснапшоты.'}</small>
            {props.activeFile && props.snapshots.length ? (
              <div class="snap-list">
                {props.snapshots.slice().reverse().map((s, i) => {
                  const idx = props.snapshots.length - 1 - i;
                  return (
                    <div class="snap-row" key={`${s.at}-${idx}`}>
                      <span>{new Date(s.at).toLocaleString('ru-RU')}</span>
                      <button class="btn btn--soft btn--sm" type="button" onClick={() => { props.onClose(); props.onRestoreSnapshot(idx); }}>Восстановить</button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <small>Снимков пока нет — они появятся после правок открытого файла.</small>
            )}
          </div>
        </div>
        <div class="settings-row settings-row--danger">
          <div>
            <b>Удалить все файлы</b>
            <small>
              {count
                ? `Будут удалены все файлы библиотеки (${plural(count, 'файл', 'файла', 'файлов')}) вместе с данными студентов и практик. Скачанные документы останутся на компьютере.`
                : 'Файлов пока нет — удалять нечего.'}
            </small>
          </div>
          <div class="settings-actions">
            <button class="btn btn--danger btn--sm" type="button" onClick={props.onDeleteAll} disabled={count === 0}>
              <Icon name="trash" size={15} /> Удалить всё
            </button>
          </div>
        </div>
        <div class="settings-row settings-row--plain">
          <div>
            <b>formulyar {APP_VERSION}</b>
            <small>Один HTML-файл, работает офлайн. Документы собираются в DOCX и XLSX на вашем устройстве; данные никуда не отправляются. Приложение вдохновлено offidia (MIT).</small>
          </div>
          <div class="settings-actions">
            <button class="btn btn--soft btn--sm" type="button" onClick={props.onChangelog}>Что нового</button>
          </div>
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn btn--accent" type="button" onClick={props.onClose}>Готово</button>
      </div>
    </Modal>
  );
}
