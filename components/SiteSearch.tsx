import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FLAT_NAV_PAGES } from '../constants';
import { Language, translations } from '../translations';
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

const SearchIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const shortcutGlyphs = (shortcut: string) =>
  [...shortcut].map((glyph, index) => (
    <span key={`${glyph}-${index}`} className={'⌘⌥⌃⇧'.includes(glyph) ? 'is-symbol' : undefined}>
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
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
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
          key: page.subId ? `${section}/${page.subId}` : section,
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
      const hay = `${hit.label} ${hit.key} ${hit.section} ${hit.subId ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [catalog, query]);

  useEffect(() => {
    setActive(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const root = rootRef.current;
    if (!root) return;
    const el = root.querySelector<HTMLElement>(`[data-search-index="${active}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [active, open, results]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActive(0);
    inputRef.current?.blur();
  }, []);

  const go = useCallback(
    (hit: SearchHit) => {
      onNavigate(hit.section, hit.subId);
      close();
    },
    [onNavigate, close],
  );

  const focusSearch = useCallback(() => {
    setOpen(true);
    window.requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const metaK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      const slash = event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey;
      if (metaK) {
        event.preventDefault();
        event.stopPropagation();
        focusSearch();
        return;
      }
      if (slash && !isEditableTarget(event.target)) {
        event.preventDefault();
        focusSearch();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [focusSearch]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      const root = rootRef.current;
      if (!root) return;
      if (event.target instanceof Node && !root.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointer);
    return () => document.removeEventListener('mousedown', onPointer);
  }, [open]);

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      if (query) {
        setQuery('');
        return;
      }
      close();
      return;
    }
    if (!open || results.length === 0) return;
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
    if (event.key === 'Enter') {
      event.preventDefault();
      const hit = results[active] ?? results[0];
      if (hit) go(hit);
    }
  };

  const showShortcut = !open && query.length === 0;
  const showPanel = open;
  const foundations = results.filter((hit) => hit.group === 'foundations');
  const componentHits = results.filter((hit) => hit.group === 'components');

  let optionIndex = -1;

  return (
    <div
      ref={rootRef}
      className={`site-search${open ? ' is-open is-expanded' : ''}`}
      data-light-ready=""
    >
      <label className={`search-field${showShortcut ? '' : ' no-shortcut'}`}>
        <SearchIcon />
        <input
          ref={inputRef}
          type="search"
          value={query}
          placeholder={shell.searchPlaceholder}
          aria-label={shell.searchPlaceholder}
          aria-expanded={showPanel}
          aria-controls="site-search-results"
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onInputKeyDown}
        />
        {showShortcut ? (
          <kbd aria-hidden="true">{shortcutGlyphs(shell.searchShortcut)}</kbd>
        ) : null}
      </label>

      {showPanel ? (
        <div id="site-search-results" className="site-search-results" role="listbox" aria-label={shell.searchPlaceholder}>
          {results.length === 0 ? (
            <p className="site-search-empty">{shell.searchEmpty}</p>
          ) : (
            <>
              {foundations.length > 0 ? (
                <div role="group" aria-label={shell.searchFoundations}>
                  <p className="site-search-group">{shell.searchFoundations}</p>
                  {foundations.map((hit) => {
                    optionIndex += 1;
                    const index = optionIndex;
                    return (
                      <button
                        key={hit.key}
                        type="button"
                        role="option"
                        aria-selected={index === active}
                        data-search-index={index}
                        className={`site-search-item${index === active ? ' is-active' : ''}`}
                        onMouseEnter={() => setActive(index)}
                        onClick={() => go(hit)}
                      >
                        <span className="site-search-item-label">{hit.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : null}
              {componentHits.length > 0 ? (
                <div role="group" aria-label={shell.searchComponents}>
                  <p className="site-search-group">{shell.searchComponents}</p>
                  {componentHits.map((hit) => {
                    optionIndex += 1;
                    const index = optionIndex;
                    return (
                      <button
                        key={hit.key}
                        type="button"
                        role="option"
                        aria-selected={index === active}
                        data-search-index={index}
                        className={`site-search-item${index === active ? ' is-active' : ''}`}
                        onMouseEnter={() => setActive(index)}
                        onClick={() => go(hit)}
                      >
                        <span className="site-search-item-label">{hit.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </>
          )}
        </div>
      ) : null}
    </div>
  );
};

export default SiteSearch;
