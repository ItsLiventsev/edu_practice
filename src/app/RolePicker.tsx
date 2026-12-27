import { StudentIllus, TeacherIllus } from './illus';
import { Icon } from './icons';
import { FaqSection } from './info';
import type { Role } from '../core/types';

export function RolePicker(props: {
  onPick: (role: Role) => void;
  hasFiles: boolean;
  onDemo: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onHelp: () => void;
  onOpenRobots: () => void;
  onOpenAdapt: () => void;
}) {
  return (
    <div class="landing">
      <div class="wrap landing-main">
        <section class="hero">
          <h1>
            Практика собирается <span class="mark">сама</span>
          </h1>
          <p class="hero-lede">
            Введите данные один раз — <strong>задание, дневник, аттестационный лист, характеристика и табель</strong>{' '}
            будут готовы в DOCX и XLSX. Работает в браузере и офлайн, без установки и регистрации.
          </p>
          <ul class="hero-points">
            <li><Icon name="check" size={16} /> 5 документов из одной анкеты</li>
            <li><Icon name="check" size={16} /> ровная вёрстка при любой длине текста</li>
            <li><Icon name="check" size={16} /> один студент или вся группа</li>
          </ul>
        </section>

        <section class="landing-roles" aria-label="Выберите роль">
          <button class="role-card role-card--student" type="button" onClick={() => props.onPick('student')}>
            <div class="role-art">
              <StudentIllus />
            </div>
            <div class="role-copy">
              <span class="role-tag"><i aria-hidden="true" />для себя</span>
              <h2>Студент</h2>
              <p>
                Заполняете анкету на себя — получаете пакет документов: задание, дневник с инструктажем,
                аттестационный лист, характеристику и табель.
              </p>
            </div>
            <span class="role-go">
              Начать как студент
              <Icon name="arrow-right" size={18} />
            </span>
          </button>

          <button class="role-card role-card--teacher" type="button" onClick={() => props.onPick('teacher')}>
            <div class="role-art">
              <TeacherIllus />
            </div>
            <div class="role-copy">
              <span class="role-tag"><i aria-hidden="true" />для потока</span>
              <h2>Преподаватель</h2>
              <p>
                Общие данные потока и список группы — задания, оценки и характеристика на каждого, табель
                по организациям, весь пакет одним архивом.
              </p>
            </div>
            <span class="role-go">
              Начать как преподаватель
              <Icon name="arrow-right" size={18} />
            </span>
          </button>
        </section>

        <FaqSection onPrivacy={props.onPrivacy} onTerms={props.onTerms} onHelp={props.onHelp} />

        <div class="landing-foot">
          {props.hasFiles ? (
            <p class="small muted">Есть сохранённые файлы — они в боковом меню. Выберите роль, чтобы продолжить.</p>
          ) : (
            <p class="small muted">Данные остаются только в вашем браузере: никуда не отправляются.</p>
          )}
          <div class="landing-foot-actions">
            <button class="btn btn--link" type="button" onClick={props.onOpenRobots}>
              Роботы и ИИ
              <Icon name="sparkle" size={16} />
            </button>
            <button class="btn btn--link" type="button" onClick={props.onOpenAdapt}>
              Адаптация под свой колледж
              <Icon name="settings" size={16} />
            </button>
            <button class="btn btn--link" type="button" onClick={props.onDemo}>
              Посмотреть на демо-потоке
              <Icon name="arrow-right" size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
