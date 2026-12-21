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
import './start.css';

type DirectoryFilter = 'all' | 'registry' | 'pending';

const RING_SIZE = 30;
const RING_STROKE = 3;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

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
  const listRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<DirectoryFilter>('all');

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
    return inventory.components.filter((item) => {
      if (filter === 'registry') return item.installable;
      if (filter === 'pending') return item.docsPending > 0;
      return true;
    });
  }, [filter, inventory.components]);

  const applyFilter = (next: DirectoryFilter) => {
    setFilter((current) => (next !== 'all' && current === next ? 'all' : next));
    const target = listRef.current;
    if (target) scrollDocsToElement(target);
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
          aria-pressed={filter === 'all'}
          onClick={() => applyFilter('all')}
        >
          <span className="overview-kpi-top">
            <span className="overview-kpi-value">{inventory.componentCount}</span>
            <KpiRing value={inventory.componentCount} max={inventory.componentCount} />
          </span>
          <span className="overview-kpi-copy">
            <span className="overview-kpi-label">{t.kpiComponents}</span>
            <span className="overview-kpi-hint">{t.kpiComponentsHint}</span>
          </span>
        </button>

        <button
          type="button"
          className={`overview-kpi${filter === 'registry' ? ' is-active' : ''}`}
          aria-pressed={filter === 'registry'}
          onClick={() => applyFilter('registry')}
        >
          <span className="overview-kpi-top">
            <span className="overview-kpi-value">{inventory.registryCount}</span>
            <KpiRing value={inventory.registryCount} max={inventory.componentCount} />
          </span>
          <span className="overview-kpi-copy">
            <span className="overview-kpi-label">{t.kpiRegistry}</span>
            <span className="overview-kpi-hint">{t.kpiRegistryHint}</span>
          </span>
        </button>

        <button
          type="button"
          className={`overview-kpi${filter === 'pending' ? ' is-active' : ''}`}
          aria-pressed={filter === 'pending'}
          onClick={() => applyFilter('pending')}
        >
          <span className="overview-kpi-top">
            <span className="overview-kpi-value">{inventory.guidanceRecorded}</span>
            <KpiRing value={inventory.guidanceRecorded} max={inventory.guidanceTotal} />
          </span>
          <span className="overview-kpi-copy">
            <span className="overview-kpi-label">{t.kpiGuidance}</span>
            <span className="overview-kpi-hint">
              {fill(t.kpiGuidanceHint, { count: inventory.componentCount })}
            </span>
          </span>
        </button>
      </div>

      <section ref={listRef} className="overview-list" id="overview-list">
        <table className="overview-table">
          <thead>
            <tr>
              <th>{t.colComponent}</th>
              <th>{t.colStatus}</th>
              <th>{t.colDescription}</th>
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
      </section>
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
    <td>
      <span className={`overview-status-pill${item.installable ? ' is-registry' : ''}`}>
        {item.installable ? t.statusRegistry : t.statusSpecimen}
      </span>
    </td>
    <td className="overview-desc">{description}</td>
  </tr>
);

export default Start;
