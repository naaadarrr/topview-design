import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FLAT_NAV_PAGES } from '../constants';
import { Language, translations } from '../translations';
import '../registry/dropdown-menu.css';
import '../pages/Components/light-mode.css';
import '../pages/Components/menu-specimens.css';
import './site-search.css';
import '../pages/Components/search-field.css';

type SiteSearchProps = {
  language: Language;
  onNavigate: (id: string, subId?: string) => void;
};

type SearchHit = {
  key: string;
  label: string;
  group: 'foundations' | 'components';
  section: string;
  subId?: string;
};

const EXIT_MS = 160;

const SearchIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const ClearIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const shortcutGlyphs = (shortcut: string) =>
  [...shortcut].map((glyph, index) => (
    <span key={glyph + '-' + index} className={'⌘⌥⌃⇧'.includes(glyph) ? 'is-symbol' : undefined}>
      {glyph}
    </span>
  ));

const isEditableTarget = (target: EventTarget | null) => {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
};

const SiteSearch: React.FC<SiteSearchProps> = ({ language, onNavigate }) => {
  const t = translations[language];
  const shell = t.shell;
  const sidebar = t.sidebar;
  const components = t.components;
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const exitTimer = useRef<number | null>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [active, setActive] = useState(0);

  const labelFor = useCallback(
    (id: string, fallback: string) => {
      switch (id) {
        case 'colors':
          return sidebar.colors;
        case 'spacing':
          return sidebar.spacing;
        case 'radius':
          return sidebar.radius;
        case 'shadow':
          return sidebar.shadow;
        case 'typography':
          return sidebar.typography;
        case 'motion':
          return sidebar.motion;
        case 'icons':
          return sidebar.icons;
        case 'glass':
          return components.glass;
        case 'components-controls':
          return components.controls;
        case 'components-overlays':
          return components.overlays;
        case 'components-display':
          return components.display;
        case 'components-feedback':
          return components.feedback;
        case 'components-button':
        case 'nav-components-button':
          return components.buttons;
        default:
          return fallback;
      }
    },
    [sidebar, components],
  );

  const catalog = useMemo(() => {
    const hits: SearchHit[] = [];
    for (const item of FLAT_NAV_PAGES) {
      if (!item.group) continue;
      const group = item.id === 'foundations' ? 'foundations' : item.id === 'components' ? 'components' : null;
      if (!group) continue;
      for (const page of item.children ?? []) {
        if (page.heading) continue;
        const section = page.section ?? page.id;
        const label = labelFor(page.id, page.label);
        hits.push({
          key: page.subId ? section + '/' + page.subId : section,
          label,
          group,
          section,
          subId: page.subId,
        });
      }
    }
    return hits;
  }, [labelFor]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog;
    return catalog.filter((hit) => {
      const hay = (hit.label + ' ' + hit.key + ' ' + hit.section + ' ' + (hit.subId ?? '')).toLowerCase();
      return hay.includes(q);
    });
  }, [catalog, query]);

  useEffect(() => {
    setActive(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const el = dialog.querySelector<HTMLElement>('[data-search-index="' + active + '"]');
    el?.scrollIntoView({ block: 'nearest' });
  }, [active, open, results]);

  useEffect(() => () => {
    if (exitTimer.current) window.clearTimeout(exitTimer.current);
  }, []);

  const openSearch = useCallback(() => {
    if (exitTimer.current) {
      window.clearTimeout(exitTimer.current);
      exitTimer.current = null;
    }
    setClosing(false);
    setOpen(true);
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    setClosing(true);
    setQuery('');
    setActive(0);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (exitTimer.current) window.clearTimeout(exitTimer.current);
    exitTimer.current = window.setTimeout(() => {
      setClosing(false);
      exitTimer.current = null;
    }, reduce ? 0 : EXIT_MS);
    if (restoreFocus) window.requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }, []);

  const go = useCallback(
    (hit: SearchHit) => {
      onNavigate(hit.section, hit.subId);
      close();
    },
    [onNavigate, close],
  );

  // Focus the dialog input as soon as the overlay is mounted.
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const metaK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      const slash = event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey;
      if (metaK) {
        event.preventDefault();
        event.stopPropagation();
        if (open) {
          inputRef.current?.focus({ preventScroll: true });
        } else {
          openSearch();
        }
        return;
      }
      if (slash && !isEditableTarget(event.target)) {
        event.preventDefault();
        if (!open) openSearch();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open, openSearch]);

  // Lock page scroll behind the overlay.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const onDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      if (query) {
        setQuery('');
        return;
      }
      close();
      return;
    }
    if (event.key === 'Tab') {
      // Keep focus inside the dialog.
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = [...dialog.querySelectorAll<HTMLElement>('input, button:not([tabindex="-1"])')];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }
    if (results.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((i) => (i + 1) % results.length);
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => (i - 1 + results.length) % results.length);
      return;
    }
    if (event.key === 'Enter' && event.target === inputRef.current) {
      event.preventDefault();
      const hit = results[active] ?? results[0];
      if (hit) go(hit);
    }
  };

  const mounted = open || closing;
  const isClosing = closing && !open;
  const foundations = results.filter((hit) => hit.group === 'foundations');
  const componentHits = results.filter((hit) => hit.group === 'components');
  const activeId = results.length > 0 ? 'site-search-option-' + active : undefined;

  let optionIndex = -1;

  const renderHit = (hit: SearchHit) => {
    optionIndex += 1;
    const index = optionIndex;
    return (
      <button
        key={hit.key}
        id={'site-search-option-' + index}
        type="button"
        role="option"
        tabIndex={-1}
        aria-selected={index === active}
        data-search-index={index}
        className={'tv-menu-item' + (index === active ? ' is-selected' : '')}
        onMouseMove={() => setActive(index)}
        onClick={() => go(hit)}
      >
        <span className="tv-menu-label site-search-item-label">{hit.label}</span>
      </button>
    );
  };

  return (
    <div className="site-search" data-light-ready="">
      <button
        ref={triggerRef}
        type="button"
        className="search-field site-search-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={shell.searchPlaceholder}
        onClick={openSearch}
      >
        <SearchIcon />
        <span className="site-search-trigger-label">{shell.searchPlaceholder}</span>
        <kbd aria-hidden="true">{shortcutGlyphs(shell.searchShortcut)}</kbd>
      </button>

      {mounted
        ? createPortal(
            <div
              className={'site-search-overlay menuSpecimens' + (isClosing ? ' is-closing' : '')}
              data-light-ready=""
              aria-hidden={isClosing ? true : undefined}
            >
              <div className="site-search-backdrop" onMouseDown={() => open && close()} />
              <div
                ref={dialogRef}
                className="tv-menu-panel site-search-dialog"
                role="dialog"
                aria-modal="true"
                aria-label={shell.searchPlaceholder}
                onKeyDown={onDialogKeyDown}
              >
                <span className="tv-menu-edge" aria-hidden="true" />
                <div className="site-search-input-wrap">
                <label className="search-field site-search-input">
                  <SearchIcon />
                  <input
                    ref={inputRef}
                    type="search"
                    role="combobox"
                    value={query}
                    placeholder={shell.searchPlaceholder}
                    aria-label={shell.searchPlaceholder}
                    aria-expanded="true"
                    aria-controls="site-search-results"
                    aria-autocomplete="list"
                    aria-activedescendant={activeId}
                    autoComplete="off"
                    spellCheck={false}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                  {query ? (
                    <button
                      type="button"
                      className="site-search-clear"
                      aria-label={language === 'zh' ? '清除' : 'Clear'}
                      onClick={() => {
                        setQuery('');
                        inputRef.current?.focus({ preventScroll: true });
                      }}
                    >
                      <ClearIcon />
                    </button>
                  ) : null}
                  <kbd className="site-search-esc" aria-hidden="true">Esc</kbd>
                </label>
                </div>

                <div id="site-search-results" className="tv-menu-body site-search-results" role="listbox" aria-label={shell.searchPlaceholder}>
                  {results.length === 0 ? (
                    <p className="site-search-empty">{shell.searchEmpty}</p>
                  ) : (
                    <>
                      {foundations.length > 0 ? (
                        <div role="group" aria-label={shell.searchFoundations}>
                          <p className="tv-menu-heading">{shell.searchFoundations}</p>
                          {foundations.map(renderHit)}
                        </div>
                      ) : null}
                      {componentHits.length > 0 ? (
                        <div role="group" aria-label={shell.searchComponents}>
                          <p className="tv-menu-heading">{shell.searchComponents}</p>
                          {componentHits.map(renderHit)}
                        </div>
                      ) : null}
                    </>
                  )}
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
};

export default SiteSearch;
