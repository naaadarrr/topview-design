import React, { useEffect, useMemo, useRef } from 'react';
import { COMPONENT_SIDEBAR_ENTRIES, FLAT_JUHUO_NAV_PAGES, FLAT_NAV_PAGES } from '../constants';
import { AGENT_SECTIONS } from '../agent/sections';
import { assembleBrowserInventory } from '../agent/component-inventory';
import registry from '../public/r/registry.json';
import tokensCatalog from '../agent/tokens-catalog.json';
import { Language, translations } from '../translations';
import './sidebar.css';

type BrandLine = 'topview' | 'juhuo';

interface SidebarProps {
  activeId: string;
  activeSubId?: string | null;
  onNavigate: (id: string, subId?: string) => void;
  language: Language;
  brandLine?: BrandLine;
}

const SUB_ALIASES: Record<string, string> = {
  'display-subtool': 'display-tabs',
  'display-home-tabs': 'display-tabs',
  'glass-alert-d': 'glass-alert',
  'overlays-confirm-drama': 'overlays-dialog',
  'overlays-confirm-drama-spec': 'overlays-dialog',
};

const sectionForNav = (subId: string | null | undefined): string | null => {
  if (!subId) return null;
  if (SUB_ALIASES[subId]) return SUB_ALIASES[subId];
  if (subId.startsWith('overlays-dialog')) return 'overlays-dialog';
  return subId;
};

const Sidebar: React.FC<SidebarProps> = ({
  activeId,
  activeSubId,
  onNavigate,
  language,
  brandLine = 'topview',
}) => {
  const t = translations[language].sidebar;
  const c = translations[language].components;
  const navItems = brandLine === 'juhuo' ? FLAT_JUHUO_NAV_PAGES : FLAT_NAV_PAGES;
  const navRef = useRef<HTMLElement>(null);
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
  const registryIds = useMemo(
    () => new Set(inventory.components.filter((item) => item.installable).map((item) => item.id)),
    [inventory.components],
  );

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || nav.clientHeight < 1) return;
    const active = nav.querySelector<HTMLElement>('.nav-page.is-active');
    if (!active) return;
    const navBox = nav.getBoundingClientRect();
    const itemBox = active.getBoundingClientRect();
    const pad = 12;
    let delta = 0;
    if (itemBox.top < navBox.top + pad) delta = itemBox.top - navBox.top - pad;
    else if (itemBox.bottom > navBox.bottom - pad) delta = itemBox.bottom - navBox.bottom + pad;
    if (delta === 0) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    nav.scrollTo({ top: nav.scrollTop + delta, behavior: reduce ? 'auto' : 'smooth' });
  }, [activeId, activeSubId, language, brandLine]);

  const getLabel = (id: string, fallback: string) => {
    switch (id) {
      case 'start': return t.start;
      case 'working-with-ai': return t.workingWithAi;
      case 'logo': return t.logo;
      case 'foundations': return t.foundations;
      case 'components': return t.components;
      case 'colors': return t.colors;
      case 'spacing': return t.spacing;
      case 'radius': return t.radius;
      case 'shadow': return t.shadow;
      case 'typography': return t.typography;
      case 'motion': return t.motion;
      case 'icons': return t.icons;
      case 'glass': return c.glass;
      case 'components-controls': return c.controls;
      case 'components-overlays': return c.overlays;
      case 'components-display': return c.display;
      case 'components-feedback': return c.feedback;
      case 'components-button': return c.buttons;
      case 'components-breadcrumb': return c.breadcrumb;
      case 'components-upload': return c.upload;
      case 'components-empty': return c.empty;
      case 'juhuo-colors': return t.juhuoColors;
      default: return fallback;
    }
  };

  return (
    <nav ref={navRef} data-lenis-prevent className="site-side-nav w-full h-full px-3 pb-6 overflow-y-auto overflow-x-hidden overscroll-contain" aria-label="Pages">
      <div className="nav-rail flex flex-col gap-0.5">
        {navItems.map((item) => {
          if (item.group) {
            return (
              <div key={item.id} className="nav-group flex flex-col">
                <p className="nav-group-label font-sans px-3 py-1 text-[16px] leading-[22px]">
                  <span>{getLabel(item.id, item.label)}</span>
                  <span className="nav-group-count">
                    {item.id === 'foundations'
                      ? inventory.foundationsGroupCount
                      : item.id === 'components'
                        ? inventory.componentCount
                        : (item.children ?? []).filter((page) => !page.heading).length}
                  </span>
                </p>
                {(item.children ?? []).map((page) => {
                  if (page.heading) {
                    return (
                      <p
                        key={page.id}
                        className="nav-category-label font-sans px-3 text-[16px] leading-[22px]"
                      >
                        {page.label}
                      </p>
                    );
                  }
                  const section = page.section ?? page.id;
                  const currentSub = sectionForNav(activeSubId);
                  const isActive = page.subId
                    ? activeId === section && currentSub === page.subId
                    : activeId === section && (page.section ? !activeSubId : true);
                  return (
                    <button
                      key={page.id}
                      type="button"
                      onClick={() => onNavigate(section, page.subId)}
                      data-nav-id={page.id}
                      className={`nav-page font-sans w-full text-left px-3 py-1 text-[24px] leading-[28px] transition-colors ${
                        isActive ? 'is-active' : ''
                      }`}
                    >
                      <span className="nav-page-label">{getLabel(page.id, page.label)}</span>
                      {registryIds.has(page.id) ? <span className="nav-registry-pill">Registry</span> : null}
                    </button>
                  );
                })}
              </div>
            );
          }

          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              data-nav-id={item.id}
              className={`nav-page font-sans w-full text-left px-3 py-1 text-[24px] leading-[28px] transition-colors ${
                isActive ? 'is-active' : ''
              }`}
            >
              {getLabel(item.id, item.label)}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Sidebar;
