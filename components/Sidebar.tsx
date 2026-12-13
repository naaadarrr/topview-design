import React from 'react';
import { FLAT_JUHUO_NAV_PAGES, FLAT_NAV_PAGES } from '../constants';
import { Language, translations } from '../translations';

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
    <nav className="site-side-nav w-full h-full px-3 pt-[35px] pb-6 overflow-y-auto overflow-x-hidden overscroll-contain" aria-label="Pages">
      <div className="nav-rail flex flex-col gap-0.5">
        {navItems.map((item) => {
          if (item.group) {
            return (
              <div key={item.id} className="nav-group flex flex-col">
                <p className="nav-group-label font-sans px-3 py-1 text-[16px] leading-[22px]">
                  {getLabel(item.id, item.label)}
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
                      {getLabel(page.id, page.label)}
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
              className={`nav-page font-sans w-full text-left px-3 py-2 text-[24px] leading-[32px] transition-colors ${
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
