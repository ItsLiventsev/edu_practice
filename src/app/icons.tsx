import type { JSX } from 'preact';

export type IconName =
  | 'menu' | 'panel' | 'search' | 'plus' | 'more' | 'pin' | 'edit' | 'copy' | 'trash'
  | 'download' | 'upload' | 'chevron-down' | 'chevron-right' | 'chevron-left' | 'sun' | 'moon'
  | 'x' | 'check' | 'arrow-right' | 'arrow-left' | 'refresh' | 'settings' | 'cap' | 'users'
  | 'doc' | 'sheet' | 'file' | 'folder' | 'home' | 'clock' | 'alert' | 'sparkle' | 'pin-off'
  | 'help' | 'external' | 'eye' | 'printer';

function paths(name: IconName): JSX.Element {
  switch (name) {
    case 'menu': return <><path d="M4 7h16M4 12h16M4 17h16" /></>;
    case 'panel': return <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M9 4v16" /></>;
    case 'search': return <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.6-3.6" /></>;
    case 'plus': return <path d="M12 5v14M5 12h14" />;
    case 'more': return <><circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none" /></>;
    case 'pin': return <><path d="M9 4h6l-1 6 3 3v1H7v-1l3-3-1-6Z" /><path d="M12 14v6" /></>;
    case 'pin-off': return <><path d="M9 4h6l-1 6 3 3v1H7v-1l3-3-1-6Z" opacity=".35" /><path d="M4 4l16 16" /></>;
    case 'edit': return <><path d="M4 20h4l10-10-4-4L4 16v4Z" /><path d="M13.5 6.5l4 4" /></>;
    case 'copy': return <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></>;
    case 'trash': return <><path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v6M14 11v6" /></>;
    case 'download': return <><path d="M12 4v11M7.5 11.5L12 16l4.5-4.5M5 20h14" /></>;
    case 'upload': return <><path d="M12 20V9M7.5 12.5L12 8l4.5 4.5M5 4h14" /></>;
    case 'chevron-down': return <path d="M6 9l6 6 6-6" />;
    case 'chevron-right': return <path d="M9 6l6 6-6 6" />;
    case 'chevron-left': return <path d="M15 6l-6 6 6 6" />;
    case 'sun': return <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>;
    case 'moon': return <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />;
    case 'x': return <path d="M6 6l12 12M18 6L6 18" />;
    case 'check': return <path d="M5 12.5l4.5 4.5L19 7" />;
    case 'arrow-right': return <path d="M5 12h14M13.5 6.5L19 12l-5.5 5.5" />;
    case 'arrow-left': return <path d="M19 12H5M10.5 6.5L5 12l5.5 5.5" />;
    case 'refresh': return <><path d="M20 12a8 8 0 1 1-2.4-5.7" /><path d="M20 4v5h-5" /></>;
    case 'settings': return <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" /></>;
    case 'cap': return <><path d="M3 9l9-4 9 4-9 4-9-4Z" /><path d="M7 11.5V16c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2v-4.5" /><path d="M21 9.5V15" /></>;
    case 'users': return <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3 2.5-5 6-5s6 2 6 5" /><circle cx="17" cy="9" r="2.5" /><path d="M16 15.2c2.8 0 5 1.6 5 4.3" /></>;
    case 'doc': return <><path d="M7 3h7l4 4v14H7V3Z" /><path d="M14 3v4h4M10 12h6M10 16h6" /></>;
    case 'sheet': return <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 10h16M4 15h16M10 4v16" /></>;
    case 'file': return <><path d="M6 3h8l5 5v13H6V3Z" /><path d="M14 3v5h5" /></>;
    case 'folder': return <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />;
    case 'home': return <><path d="M4 11l8-7 8 7" /><path d="M6 10v10h12V10" /></>;
    case 'clock': return <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>;
    case 'alert': return <><path d="M12 4l9 16H3L12 4Z" /><path d="M12 10v4M12 17h.01" /></>;
    case 'sparkle': return <><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>;
    case 'help': return <><circle cx="12" cy="12" r="9" /><path d="M9.3 9.2a2.8 2.8 0 0 1 5.4 1c0 1.8-2.7 2.2-2.7 4" /><path d="M12 17.2h.01" /></>;
    case 'external': return <><path d="M14 4h6v6" /><path d="M20 4L11 13" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>;
    case 'eye': return <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></>;
    case 'printer': return <><path d="M6 9V3h12v6" /><path d="M6 18H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="7" rx="1" /></>;
    default: return <circle cx="12" cy="12" r="8" />;
  }
}

export function Icon(props: { name: IconName; size?: number; class?: string }) {
  const size = props.size || 20;
  return (
    <svg
      class={props.class || 'icn'}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      {paths(props.name)}
    </svg>
  );
}
