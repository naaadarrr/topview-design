import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Check, Copy, Star, User, Wand2, X } from 'lucide-react';
import { Language, translations } from '../translations';
import './icons.css';
import { SIDEBAR_ICONS, sidebarGlyph, type SidebarIconId } from './sidebarIcons';
import './Components/button-inventory.css';

interface IconsProps {
  language: Language;
}

type IconId = keyof ReturnType<typeof labels>;
type GroupId = keyof ReturnType<typeof groupLabels>;

const labels = (language: Language) => translations[language].icons.items;
const groupLabels = (language: Language) => translations[language].icons.groups;

const GRID_SIZE = 16;
const SIZES = [
  { name: 'xs', px: 14 },
  { name: 'sm', px: 16 },
  { name: 'md', px: 18 },
  { name: 'lg', px: 20 },
  { name: 'xl', px: 24 },
] as const;

const GROUPS: { id: GroupId; items: IconId[] }[] = [
  { id: 'navigation', items: ['search', 'chevronLeft', 'chevronRight', 'chevronDown', 'arrowUpRight', 'close', 'alertClose'] },
  { id: 'actions', items: ['layout', 'filter', 'batch', 'upload', 'check', 'wand'] },
  { id: 'people', items: ['user', 'volume', 'mute', 'star'] },
  { id: 'content', items: ['sparkles', 'imagePlay', 'type', 'calendar'] },
  { id: 'status', items: ['circle', 'radioOn', 'alertInfo', 'alertSuccess', 'alertWarning', 'alertDanger', 'toastSuccess', 'toastError', 'toastInfo', 'toastWarning'] },
  { id: 'empty', items: ['empty'] },
];

const Stroke: React.FC<{
  size: number;
  stroke: number;
  viewBox?: string;
  cap?: boolean;
  children: React.ReactNode;
}> = ({ size, stroke, viewBox = '0 0 24 24', cap = true, children }) => (
  <svg
    width={size}
    height={size}
    viewBox={viewBox}
    fill="none"
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap={cap ? 'round' : undefined}
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const ALERT_PATHS: Record<string, string[]> = {
  info: ['M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z', 'M10 9.2v4.1', 'M10 6.7h.01'],
  success: ['M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z', 'M6.9 10.2l2.2 2.2 4-4.4'],
  warning: ['M10 3.6 17 16H3L10 3.6Z', 'M10 8.4v3.4', 'M10 14h.01'],
  danger: ['M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z', 'M7.6 7.6l4.8 4.8', 'M12.4 7.6l-4.8 4.8'],
};

const AlertGlyph: React.FC<{ tone: string; size: number }> = ({ tone, size }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
    {(ALERT_PATHS[tone] ?? ALERT_PATHS.info).map((d) => (
      <path key={d} d={d} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
    ))}
  </svg>
);

const TOAST_ICONS = {
  success: {
    viewBox: '0 0 20 20',
    circle:
      'M1.66797 9.99935C1.66797 5.39698 5.39893 1.66602 10.0013 1.66602C14.6037 1.66602 18.3346 5.39698 18.3346 9.99935C18.3346 14.6017 14.6037 18.3327 10.0013 18.3327C5.39893 18.3327 1.66797 14.6017 1.66797 9.99935ZM9.16798 13.2612L14.5489 7.88028L13.3704 6.70177L9.16798 10.9042L6.84057 8.57677L5.66206 9.75528L9.16798 13.2612Z',
    mark: 'M9.16608 13.2626L14.547 7.88164L13.3685 6.70312L9.16608 10.9055L6.83867 8.57812L5.66016 9.75664L9.16608 13.2626Z',
    fill: '#00B42A',
    width: 20,
  },
  error: {
    viewBox: '0 0 20 20',
    circle:
      'M1.66797 9.99935C1.66797 5.39698 5.39893 1.66602 10.0013 1.66602C14.6037 1.66602 18.3346 5.39698 18.3346 9.99935C18.3346 14.6017 14.6037 18.3327 10.0013 18.3327C5.39893 18.3327 1.66797 14.6017 1.66797 9.99935ZM6.76312 7.93979L8.82551 10.0022L6.76312 12.0646L7.94163 13.2431L10.004 11.1807L12.0664 13.2431L13.2449 12.0646L11.1825 10.0022L13.2449 7.93979L12.0664 6.76128L10.004 8.82368L7.94163 6.76128L6.76312 7.93979Z',
    mark: 'M6.76172 7.94023L8.82411 10.0026L6.76172 12.065L7.94023 13.2435L10.0026 11.1811L12.065 13.2435L13.2435 12.065L11.1811 10.0026L13.2435 7.94023L12.065 6.76172L10.0026 8.82411L7.94023 6.76172L6.76172 7.94023Z',
    fill: '#F53F3F',
    width: 20,
  },
  info: {
    viewBox: '0 0 20 20',
    circle:
      'M1.66797 10.0001C1.66797 5.39771 5.39893 1.66675 10.0013 1.66675C14.6037 1.66675 18.3346 5.39771 18.3346 10.0001C18.3346 14.6025 14.6037 18.3334 10.0013 18.3334C5.39893 18.3334 1.66797 14.6025 1.66797 10.0001ZM10.8346 7.50008V5.83342H9.16797V7.50008H10.8346ZM9.16797 8.33342V14.1667H10.8346V8.33342H9.16797Z',
    mark: 'M10.8346 7.49992V5.83325H9.16797V7.49992H10.8346ZM9.16797 8.33325V14.1666H10.8346V8.33325H9.16797Z',
    fill: '#165DFF',
    width: 20,
  },
  warning: {
    viewBox: '0 0 21 20',
    circle:
      'M2.16797 10.0003C2.16797 5.39795 5.89893 1.66699 10.5013 1.66699C15.1037 1.66699 18.8346 5.39795 18.8346 10.0003C18.8346 14.6027 15.1037 18.3337 10.5013 18.3337C5.89893 18.3337 2.16797 14.6027 2.16797 10.0003ZM9.66797 12.5003V14.167H11.3346V12.5003H9.66797ZM11.3346 11.667L11.3346 5.83366H9.66797L9.66797 11.667H11.3346Z',
    mark: 'M9.66797 12.4997V14.1663H11.3346V12.4997H9.66797ZM11.3346 11.6663L11.3346 5.83301H9.66797L9.66797 11.6663H11.3346Z',
    fill: '#FF7D00',
    width: 21,
  },
} as const;

const ToastGlyph: React.FC<{ tone: keyof typeof TOAST_ICONS; size: number }> = ({ tone, size }) => {
  const icon = TOAST_ICONS[tone];
  return (
    <svg width={Math.round((icon.width / 20) * size)} height={size} viewBox={icon.viewBox} fill="none" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d={icon.circle} fill={icon.fill} />
      <path fillRule="evenodd" clipRule="evenodd" d={icon.mark} fill="white" />
    </svg>
  );
};

function glyph(id: IconId, size: number): React.ReactNode {
  switch (id) {
    case 'layout':
      return (
        <Stroke size={size} stroke={1.25} viewBox="0 0 16 16" cap={false}>
          <rect x="1.75" y="2.25" width="12.5" height="11.5" rx="1" />
          <path d="M1.75 6.08h12.5M1.75 9.92h12.5M6.5 2.25v3.83M10 6.08v3.84M5.5 9.92v3.83" />
        </Stroke>
      );
    case 'filter':
      return (
        <Stroke size={size} stroke={2}>
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </Stroke>
      );
    case 'batch':
      return (
        <Stroke size={size} stroke={2}>
          <path d="M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5" />
          <path d="m9 11 3 3L22 4" />
        </Stroke>
      );
    case 'upload':
      return (
        <Stroke size={size} stroke={2}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" x2="12" y1="3" y2="15" />
        </Stroke>
      );
    case 'chevronLeft':
      return (
        <Stroke size={size} stroke={2}>
          <path d="m15 18-6-6 6-6" />
        </Stroke>
      );
    case 'chevronRight':
      return (
        <Stroke size={size} stroke={2}>
          <path d="m9 18 6-6-6-6" />
        </Stroke>
      );
    case 'arrowUpRight':
      return (
        <Stroke size={size} stroke={2.2}>
          <path d="M7 7h10v10" />
          <path d="M7 17 17 7" />
        </Stroke>
      );
    case 'volume':
      return (
        <Stroke size={size} stroke={2.2}>
          <path d="M11 5 6 9H2v6h4l5 4z" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </Stroke>
      );
    case 'mute':
      return (
        <Stroke size={size} stroke={2.2}>
          <path d="M11 5 6 9H2v6h4l5 4z" />
          <path d="m22 9-6 6" />
          <path d="m16 9 6 6" />
        </Stroke>
      );
    case 'sparkles':
      return (
        <Stroke size={size} stroke={2}>
          <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
          <path d="M20 3v4" />
          <path d="M22 5h-4" />
        </Stroke>
      );
    case 'imagePlay':
      return (
        <Stroke size={size} stroke={2}>
          <path d="m11 16-5 5" />
          <path d="M11 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6.5" />
          <path d="M15.765 22a.5.5 0 0 1-.765-.424V13.5a.5.5 0 0 1 .765-.424l5.878 3.674a1 1 0 0 1 0 1.65z" />
          <circle cx="9" cy="9" r="2" />
        </Stroke>
      );
    case 'type':
      return (
        <Stroke size={size} stroke={2}>
          <path d="M4 7V4h16v3" />
          <path d="M9 20h6" />
          <path d="M12 4v16" />
        </Stroke>
      );
    case 'search':
      return (
        <Stroke size={size} stroke={2}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </Stroke>
      );
    case 'chevronDown':
      return (
        <Stroke size={size} stroke={2}>
          <path d="m6 9 6 6 6-6" />
        </Stroke>
      );
    case 'check':
      return (
        <Stroke size={size} stroke={2}>
          <path d="M20 6 9 17l-5-5" />
        </Stroke>
      );
    case 'circle':
      return (
        <Stroke size={size} stroke={2}>
          <circle cx="12" cy="12" r="10" />
        </Stroke>
      );
    case 'radioOn':
      return (
        <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true">
          <circle cx="9" cy="9" r="8.5" fill="none" stroke="var(--topview-purple)" strokeWidth="1" />
          <circle cx="9" cy="9" r="6" fill="var(--topview-purple)" />
        </svg>
      );
    case 'close':
      return <X size={size} strokeWidth={1.5} aria-hidden="true" />;
    case 'calendar':
      return <Calendar size={size} aria-hidden="true" />;
    case 'star':
      return <Star size={size} aria-hidden="true" />;
    case 'wand':
      return <Wand2 size={size} aria-hidden="true" />;
    case 'user':
      return <User size={size} aria-hidden="true" />;
    case 'alertInfo':
      return <AlertGlyph tone="info" size={size} />;
    case 'alertSuccess':
      return <AlertGlyph tone="success" size={size} />;
    case 'alertWarning':
      return <AlertGlyph tone="warning" size={size} />;
    case 'alertDanger':
      return <AlertGlyph tone="danger" size={size} />;
    case 'alertClose':
      return (
        <svg viewBox="0 0 12 12" width={size} height={size} aria-hidden="true">
          <path d="M3 3l6 6M9 3L3 9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'toastSuccess':
      return <ToastGlyph tone="success" size={size} />;
    case 'toastError':
      return <ToastGlyph tone="error" size={size} />;
    case 'toastInfo':
      return <ToastGlyph tone="info" size={size} />;
    case 'toastWarning':
      return <ToastGlyph tone="warning" size={size} />;
    case 'empty':
      return <img src="/empty/icon_no_data.svg" width={120} height={120} alt="" />;
  }
}


const ICONS_PROMPT = `Add Topview icons to this project. Read https://raw.githubusercontent.com/naaadarrr/topview-design/main/pages/Icons.tsx. Use only the icons on that page. The grid is 16px. Sizes are xs 14, sm 16, md 18, lg 20, and xl 24. Do not invent new icons.`;

const IconsPrompt: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].buttonInventory;
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ICONS_PROMPT);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" className="prompt-copy" onClick={copy}>
      {copied ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
      {copied ? t.copiedCommand : t.copyCommand}
    </button>
  );
};

const Icons: React.FC<IconsProps> = ({ language }) => {
  const t = translations[language].icons;
  const item = labels(language);
  const groups = groupLabels(language);
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const visible = GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((id) => item[id].name.toLowerCase().includes(needle)),
  })).filter((group) => group.items.length > 0);
  const sidebarVisible = SIDEBAR_ICONS.filter((icon) =>
    (language === 'zh' ? icon.zh : icon.en).toLowerCase().includes(needle),
  );

  return (
    <div className="icon-page max-w-full pb-40 text-white">
      <div className="button-page-intro fade-in">
        <header className="docs-page-head">
          <h1 className="site-h1">{t.title}</h1>
          <p className="docs-page-line text-white">{t.pageLine}</p>
        </header>
        <IconsPrompt language={language} />
      </div>

      <ul className="icon-sizes" aria-label={t.sizesLabel}>
        {SIZES.map((size) => (
          <li key={size.name}>
            {glyph('search', size.px)}
            <span>{size.name}</span>
          </li>
        ))}
      </ul>

      <label className="icon-search">
        {glyph('search', GRID_SIZE)}
        <input
          type="search"
          value={query}
          placeholder={t.searchPlaceholder}
          aria-label={t.searchPlaceholder}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>

      {visible.length === 0 && sidebarVisible.length === 0 ? (
        <p className="icon-miss">{t.noMatches}</p>
      ) : (
        <div className="icon-groups">
          {visible.map((group) => (
            <section className="icon-group" key={group.id}>
              <h2 className="site-h3">{groups[group.id]}</h2>
              <ul className="icon-set">
                {group.items.map((id) => (
                  <li key={id}>
                    <span className={id === 'empty' ? 'icon-glyph is-empty' : 'icon-glyph'}>
                      {glyph(id, GRID_SIZE)}
                    </span>
                    <p className="icon-name">{item[id].name}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {sidebarVisible.length > 0 ? (
            <section className="icon-group" key="sidebar">
              <h2 className="site-h3">{groups.sidebar}</h2>
              <ul className="icon-set">
                {sidebarVisible.map((icon) => (
                  <li key={icon.id}>
                    <span className="icon-glyph">{sidebarGlyph(icon.id as SidebarIconId, GRID_SIZE)}</span>
                    <p className="icon-name">{language === 'zh' ? icon.zh : icon.en}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default Icons;
