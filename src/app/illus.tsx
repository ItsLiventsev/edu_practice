/** Иллюстрации в стиле основного сайта: линейная графика, мягкие заливки, скруглённые углы. */

export function StudentIllus() {
  return (
    <svg class="illus" viewBox="0 0 420 210" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="14" y="16" width="392" height="178" rx="24" class="illus-soft" stroke="none" />
      <path d="M42 180H378" opacity=".3" />

      {/* студент за столом */}
      <g>
        <circle cx="98" cy="70" r="22" class="illus-soft" />
        <path d="M77 62c4-15 34-17 42 0-6-4-14-6-21-6s-15 2-21 6Z" fill="currentColor" stroke="none" opacity=".78" />
        <path d="M60 158v-34c0-18 15-31 38-31s38 13 38 31v34" class="illus-soft" />
        <path d="M98 94v20" opacity=".45" />
        <path d="M122 132c22 2 38 10 52 22" />
        <path d="M34 158h236" stroke-width="3" opacity=".75" />
      </g>

      {/* ноутбук */}
      <g>
        <rect x="168" y="108" width="84" height="54" rx="8" class="illus-soft" />
        <rect x="176" y="116" width="68" height="32" rx="4" />
        <path d="M184 124h30M184 132h44M184 140h22" opacity=".55" />
        <rect x="154" y="162" width="112" height="10" rx="5" fill="currentColor" stroke="none" opacity=".82" />
      </g>

      {/* документы справа */}
      <g class="ill-float">
        <rect x="284" y="40" width="86" height="110" rx="12" class="illus-soft" />
        <rect x="296" y="54" width="34" height="8" rx="4" fill="currentColor" stroke="none" opacity=".65" />
        <path d="M296 76h60M296 90h48M296 104h54M296 118h32" opacity=".55" />
        <circle cx="344" cy="130" r="14" />
        <path d="M337 130l5 5 9-10" stroke-width="2.6" />
      </g>
      <g class="ill-float-2">
        <rect x="250" y="24" width="52" height="68" rx="9" transform="rotate(-8 250 24)" />
        <path d="M264 46l34-5M268 60l27-4M272 74l20-3" opacity=".42" />
      </g>

      {/* искры */}
      <circle cx="398" cy="66" r="4" fill="currentColor" stroke="none" opacity=".32" />
      <path d="M384 26v10M379 31h10" opacity=".5" />
      <path d="M48 50l6 6M54 50l-6 6" opacity=".32" />
    </svg>
  );
}

export function TeacherIllus() {
  return (
    <svg class="illus" viewBox="0 0 420 210" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="14" y="16" width="392" height="178" rx="24" class="illus-soft" stroke="none" />
      <path d="M42 180H378" opacity=".3" />

      {/* преподаватель с указкой */}
      <g>
        <circle cx="88" cy="66" r="21" class="illus-soft" />
        <path d="M67 58c5-15 34-16 42 0-5-3-12-5-21-5s-16 2-21 5Z" fill="currentColor" stroke="none" opacity=".78" />
        <path d="M52 158v-38c0-17 15-29 36-29s36 12 36 29v38" class="illus-soft" />
        <path d="M88 94v22" opacity=".45" />
        <path d="M114 110c18 3 30 12 40 22" />
        <path d="M154 132l26 12" stroke-width="2.8" />
        <path d="M34 158h84" stroke-width="3" opacity=".75" />
      </g>

      {/* доска с документами студентов */}
      <g class="ill-float">
        <rect x="196" y="34" width="188" height="112" rx="14" class="illus-soft" />
        <path d="M214 52h62M214 63h42" opacity=".5" />
        {[0, 1, 2].map((i) => {
          const y = 76 + i * 24;
          return (
            <g key={i}>
              <rect x="212" y={y} width="24" height="17" rx="4" />
              <path d={`M218 ${y + 5}h12M218 ${y + 10}h8`} opacity=".55" />
              <path d={`M246 ${y + 5}h88M246 ${y + 12}h58`} opacity=".5" />
              <circle cx="360" cy={y + 8} r="8" />
              <path d={`M356 ${y + 8}l3 3 5-6`} stroke-width="2.2" />
            </g>
          );
        })}
      </g>

      {/* группа студентов внизу */}
      <g class="ill-float-2">
        <circle cx="276" cy="166" r="9" />
        <path d="M260 186c1-9 7-14 16-14s15 5 16 14" />
        <circle cx="312" cy="166" r="9" />
        <path d="M296 186c1-9 7-14 16-14s15 5 16 14" />
        <circle cx="348" cy="166" r="9" />
        <path d="M332 186c1-9 7-14 16-14s15 5 16 14" />
      </g>

      {/* парящая галочка */}
      <g class="ill-float">
        <circle cx="398" cy="30" r="14" class="illus-soft" />
        <path d="M391 30l5 5 9-10" stroke-width="2.4" />
      </g>
      <path d="M392 92l5 5M397 92l-5 5" opacity=".35" />
      <circle cx="44" cy="34" r="4" fill="currentColor" stroke="none" opacity=".3" />
    </svg>
  );
}
