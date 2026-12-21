import React, { useEffect, useMemo, useRef, useState } from 'react';
import { COMPONENT_SIDEBAR_ENTRIES, FLAT_NAV_PAGES } from '../constants';
import { AGENT_SECTIONS } from '../agent/sections';
import {
  assembleBrowserInventory,
  type ComponentRecord,
} from '../agent/component-inventory';
import registry from '../public/r/registry.json';
import tokensCatalog from '../agent/tokens-catalog.json';
import { Language, translations } from '../translations';
import { scrollDocsToElement } from '../lib/docsScroll';
import '../pages/Components/search-field.css';
import './start.css';

type DirectoryFilter = 'all' | 'registry' | 'specimen' | 'pending';
type SortKey = 'component' | 'group' | 'docs' | 'code' | 'description';
type SortDir = 'asc' | 'desc';

const RING_SIZE = 32;
const RING_STROKE = 3;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const SKILL_PATH = '/.well-known/skills/topview-design-system/SKILL.md';

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));

const KpiRing: React.FC<{ value: number; max: number }> = ({ value, max }) => {
  const [ready, setReady] = useState(false);
  const progress = max <= 0 ? 0 : Math.min(1, Math.max(0, value / max));

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setReady(true);
      return;
    }
    const frame = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const offset = RING_CIRCUMFERENCE * (1 - (ready ? progress : 0));

  return (
    <svg
      className="overview-kpi-ring"
      width={RING_SIZE}
      height={RING_SIZE}
      viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
      aria-hidden="true"
    >
      <circle
        className="overview-kpi-ring-track"
        cx={RING_SIZE / 2}
        cy={RING_SIZE / 2}
        r={RING_RADIUS}
        fill="none"
        strokeWidth={RING_STROKE}
      />
      <circle
        className="overview-kpi-ring-value"
        cx={RING_SIZE / 2}
        cy={RING_SIZE / 2}
        r={RING_RADIUS}
        fill="none"
        strokeWidth={RING_STROKE}
        strokeDasharray={RING_CIRCUMFERENCE}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
      />
    </svg>
  );
};

const Start: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].overview;
  const lines = translations[language].components.componentLines as Record<string, string>;
  const directoryRef = useRef<HTMLElement>(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<DirectoryFilter>('all');
  const [sortKey, setSortKey] = useState<SortKey>('component');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [sorted, setSorted] = useState(false);

  const inventory = useMemo(
    () =>
      assembleBrowserInventory({
        sidebarEntries: COMPONENT_SIDEBAR_ENTRIES,
        registryItems: registry.items,
        tokens: tokensCatalog.tokens,
        agentChapterCount: AGENT_SECTIONS.length,
        navPages: FLAT_NAV_PAGES,
      }),
    [],
  );

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = inventory.components.filter((item) => {
      if (filter === 'registry' && !item.installable) return false;
      if (filter === 'specimen' && item.installable) return false;
      if (filter === 'pending' && item.docsPending === 0) return false;
      if (!q) return true;
      const description = lines[item.descriptionKey] ?? '';
      const hay = `${item.label} ${item.group} ${description} ${item.installable ? 'registry' : 'specimen'}`.toLowerCase();
      return hay.includes(q);
    });

    if (!sorted) return filtered;

    const direction = sortDir === 'asc' ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const descriptionA = lines[a.descriptionKey] ?? '';
      const descriptionB = lines[b.descriptionKey] ?? '';
      let result = 0;
      if (sortKey === 'component') result = a.label.localeCompare(b.label);
      else if (sortKey === 'group') result = a.group.localeCompare(b.group) || a.label.localeCompare(b.label);
      else if (sortKey === 'docs') result = a.docsRecorded - b.docsRecorded || a.label.localeCompare(b.label);
      else if (sortKey === 'code') result = Number(b.installable) - Number(a.installable) || a.label.localeCompare(b.label);
      else result = descriptionA.localeCompare(descriptionB);
      return result * direction;
    });
  }, [filter, inventory.components, lines, query, sortDir, sortKey, sorted]);

  const applyFilter = (next: DirectoryFilter) => {
    setFilter(next);
    const target = directoryRef.current;
    if (target) scrollDocsToElement(target);
  };

  const toggleSort = (key: SortKey) => {
    if (sorted && sortKey === key) {
      setSortDir((dir) => (dir === 'asc' ? 'desc' : 'asc'));
      return;
    }
    setSorted(true);
    setSortKey(key);
    setSortDir('asc');
  };

  const sortState = (key: SortKey) => {
    if (!sorted || sortKey !== key) return 'none';
    return sortDir === 'asc' ? 'ascending' : 'descending';
  };

  return (
    <div className="overview" data-light-ready="">
      <header className="overview-head">
        <h1 className="overview-title">{t.title}</h1>
        <p className="overview-line text-white/70">{t.line}</p>
      </header>

      <div className="overview-kpis">
        <button
          type="button"
          className={`overview-kpi${filter === 'all' ? ' is-active' : ''}`}
          onClick={() => applyFilter('all')}
        >
          <span className="overview-kpi-top">
            <span className="overview-kpi-label">{t.kpiComponents}</span>
            <KpiRing value={inventory.componentCount} max={inventory.componentCount} />
          </span>
          <span className="overview-kpi-value">{inventory.componentCount}</span>
          <span className="overview-kpi-hint">{t.kpiComponentsHint}</span>
        </button>

        <button
          type="button"
          className={`overview-kpi${filter === 'registry' ? ' is-active' : ''}`}
          onClick={() => applyFilter('registry')}
        >
          <span className="overview-kpi-top">
            <span className="overview-kpi-label">{t.kpiInstallable}</span>
            <KpiRing value={inventory.registryCount} max={inventory.componentCount} />
          </span>
          <span className="overview-kpi-value">
            {inventory.registryCount}
            <span className="overview-kpi-sub">/ {inventory.componentCount}</span>
          </span>
          <span className="overview-kpi-hint">{t.kpiInstallableHint}</span>
        </button>

        <button
          type="button"
          className={`overview-kpi${filter === 'pending' ? ' is-active' : ''}`}
          onClick={() => applyFilter('pending')}
        >
          <span className="overview-kpi-top">
            <span className="overview-kpi-label">{t.kpiGuidance}</span>
            <KpiRing value={inventory.guidanceRecorded} max={inventory.guidanceTotal} />
          </span>
          <span className="overview-kpi-value">
            {inventory.guidanceRecorded}
            <span className="overview-kpi-sub">/ {inventory.guidanceTotal}</span>
          </span>
          <span className="overview-kpi-hint">
            {fill(t.kpiGuidanceHint, { pending: inventory.guidancePending })}
          </span>
        </button>
      </div>

      <p className="overview-metrics">
        {fill(t.metricFoundations, { count: inventory.foundationsCount })}
        {' · '}
        {fill(t.metricChapters, { count: inventory.agentChapterCount })}
        {' · '}
        {fill(t.metricTokens, {
          count: inventory.tokens.total,
          locked: inventory.tokens.locked,
          chosen: inventory.tokens.chosen,
        })}
      </p>

      <section ref={directoryRef} className="overview-directory" id="overview-directory">
        <div className="overview-directory-head">
          <h2 className="overview-directory-title">{t.directoryTitle}</h2>
          <label className="search-field no-shortcut overview-directory-search">
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              placeholder={t.directorySearch}
              aria-label={t.directorySearch}
              autoComplete="off"
              spellCheck={false}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>

        <div className="overview-filters" role="tablist" aria-label={t.directoryTitle}>
          {(
            [
              ['all', fill(t.filterAll, { count: inventory.componentCount })],
              ['registry', fill(t.filterRegistry, { count: inventory.registryCount })],
              ['specimen', fill(t.filterSpecimen, { count: inventory.specimenCount })],
              ['pending', t.filterPending],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={filter === id}
              className={`overview-filter${filter === id ? ' is-active' : ''}`}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {rows.length === 0 ? (
          <p className="overview-directory-empty">{t.directoryEmpty}</p>
        ) : (
          <>
            <div className="overview-table-wrap">
              <table className="overview-table">
                <thead>
                  <tr>
                    {(
                      [
                        ['component', t.colComponent],
                        ['group', t.colGroup],
                        ['docs', t.colDocs],
                        ['code', t.colCode],
                        ['description', t.colDescription],
                      ] as const
                    ).map(([key, label]) => (
                      <th key={key} aria-sort={sortState(key)}>
                        <button type="button" className="overview-sort" onClick={() => toggleSort(key)}>
                          {label}
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((item) => (
                    <DirectoryRow
                      key={item.id}
                      item={item}
                      description={lines[item.descriptionKey] ?? ''}
                      t={t}
                    />
                  ))}
                </tbody>
              </table>
            </div>

            <div className="overview-stack">
              {rows.map((item) => (
                <a key={item.id} className="overview-stack-card" href={item.hash}>
                  <span className="overview-stack-top">
                    <span className="overview-stack-name">{item.label}</span>
                    <span className={`overview-code-pill${item.installable ? ' is-registry' : ''}`}>
                      {item.installable ? t.codeRegistry : t.codeSpecimen}
                    </span>
                  </span>
                  <span className="overview-stack-meta">
                    {item.group}
                    {' · '}
                    {item.docsRecorded}/{item.docsTotal}
                  </span>
                  <span className="overview-stack-desc">{lines[item.descriptionKey] ?? ''}</span>
                </a>
              ))}
            </div>
          </>
        )}
      </section>

      <nav className="overview-links" aria-label={t.title}>
        <a href="#logo">{t.brand}</a>
        <a href="#colors">{t.foundations}</a>
        <a href="#components-button">{t.components}</a>
        <a href="#working-with-ai">{t.ai}</a>
        <a href="/llms.txt">{t.openLlms}</a>
        <a href="/design.md">{t.openDesign}</a>
        <a href={SKILL_PATH}>{t.openSkill}</a>
      </nav>
    </div>
  );
};

const DirectoryRow: React.FC<{
  item: ComponentRecord;
  description: string;
  t: (typeof translations)['en']['overview'];
}> = ({ item, description, t }) => (
  <tr
    className="overview-row"
    onClick={() => {
      window.location.hash = item.hash;
    }}
  >
    <td>
      <a
        className="overview-row-link"
        href={item.hash}
        onClick={(event) => event.stopPropagation()}
      >
        {item.label}
      </a>
    </td>
    <td>{item.group}</td>
    <td className="overview-docs">
      {item.docsRecorded}/{item.docsTotal}
    </td>
    <td>
      <span className={`overview-code-pill${item.installable ? ' is-registry' : ''}`}>
        {item.installable ? t.codeRegistry : t.codeSpecimen}
      </span>
    </td>
    <td className="overview-desc">{description}</td>
  </tr>
);

export default Start;
