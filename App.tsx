import React, { Suspense, lazy, useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Splash from './components/Splash';
import Home from './pages/Home';
import { Language } from './translations';
import { ALL_NAV_ITEMS, JUHUO_NAV_ITEMS, NAV_ITEMS, isHiddenSection } from './constants';
import { markdownPath, sectionByPageId } from './agent/sections';
import SiteThemeToggle from './components/SiteThemeToggle';
import SiteSearch from './components/SiteSearch';
import SiteBrandLockup from './components/SiteBrandLockup';
import { loadComponentsPage, loadWorkingWithAi } from './lib/prefetchPages';
import { hasSplashPlayed, markSplashPlayed } from './lib/splashSession';
import { bindDocsScroll, scrollDocsTo, scrollDocsToElement } from './lib/docsScroll';
import { bindScrollReveal } from './lib/scrollReveal';

const Logos = lazy(() => import('./pages/Logos'));
const Start = lazy(() => import('./pages/Start'));
const WorkingWithAi = lazy(loadWorkingWithAi);
const Colors = lazy(() => import('./pages/Colors'));
const JuhuoColors = lazy(() => import('./pages/JuhuoColors'));
const Typography = lazy(() => import('./pages/Typography'));
const Foundations = lazy(() => import('./pages/Foundations'));
const Glass = lazy(() => import('./pages/Glass'));
const Motion = lazy(() => import('./pages/Motion'));
const Icons = lazy(() => import('./pages/Icons'));
const ComponentsPage = lazy(loadComponentsPage);

type ViewState = 'splash' | 'home' | 'content';
type BrandLine = 'topview' | 'juhuo';

const JUHUO_SECTIONS = new Set(['juhuo-colors']);
const PANEL_TRANSITION_MS = 800;

// Foundations is a nav-only group; its members (colors, spacing, radius, typography) stay real sections.
const KNOWN_SECTIONS = new Set(
  [...NAV_ITEMS, ...JUHUO_NAV_ITEMS].flatMap((item) =>
    item.group ? (item.children ?? []).map((child) => child.id) : [item.id]
  )
);

/** Old / group hashes land on the real Color, Spacing, and Radius pages. */
const HASH_ALIASES: Record<string, { section: string; subId: string | null }> = {
  'working-with-ai/ai-topview': { section: 'working-with-ai', subId: null },
  'working-with-ai/ai-llms': { section: 'working-with-ai', subId: null },
  'working-with-ai/ai-mcp': { section: 'working-with-ai', subId: null },
  'working-with-ai/topview': { section: 'working-with-ai', subId: null },
  'working-with-ai/llms': { section: 'working-with-ai', subId: null },
  'working-with-ai/mcp': { section: 'working-with-ai', subId: null },
  color: { section: 'colors', subId: null },
  foundations: { section: 'colors', subId: null },
  'foundations/colors': { section: 'colors', subId: null },
  'foundations/spacing': { section: 'spacing', subId: null },
  'foundations/radius': { section: 'radius', subId: null },
  'foundations/shadow': { section: 'shadow', subId: null },
  'foundations/foundations-spacing': { section: 'spacing', subId: null },
  'foundations/foundations-radius': { section: 'radius', subId: null },
  'foundations/foundations-shadow': { section: 'shadow', subId: null },
  // Hover moved into Overlays > Hover card (mem640).
  'components/components-hover': { section: 'components-display', subId: 'display-card' },
  'components-overlays/overlays-hover-card': { section: 'components-display', subId: 'display-card' },
  'components/overlays-hover-card': { section: 'components-display', subId: 'display-card' },
  'overlays-hover-card': { section: 'components-display', subId: 'display-card' },
  'components/components-menu': { section: 'components-overlays', subId: 'overlays-menu' },
  'components/overlays-menu': { section: 'components-overlays', subId: 'overlays-menu' },
  // Submenu merged into Dropdown menu.
  'components-overlays/overlays-submenu': { section: 'components-overlays', subId: 'overlays-menu' },
  'components/overlays-submenu': { section: 'components-overlays', subId: 'overlays-menu' },
  'overlays-submenu': { section: 'components-overlays', subId: 'overlays-menu' },
  'components/components-glass': { section: 'glass', subId: null },
  'components/glass-banner-arrow': { section: 'glass', subId: 'glass-banner-arrow' },
  'components/components-glass/glass-banner-arrow': { section: 'glass', subId: 'glass-banner-arrow' },
  'components/glass-tooltip': { section: 'glass', subId: null },
  'components/components-glass/glass-tooltip': { section: 'glass', subId: null },
  'components/glass-purple-white': { section: 'glass', subId: null },
  'components/components-glass/glass-purple-white': { section: 'glass', subId: null },
  // Breadcrumb / Upload / Empty folded into Display, Forms, Feedback.
  'components-breadcrumb': { section: 'components-display', subId: 'display-breadcrumb' },
  'components/components-breadcrumb': { section: 'components-display', subId: 'display-breadcrumb' },
  'components-upload': { section: 'components-controls', subId: 'controls-upload' },
  'components/components-upload': { section: 'components-controls', subId: 'controls-upload' },
  'components-empty': { section: 'components-feedback', subId: 'feedback-empty' },
  // Short prompt merged into Toast as a content variant.
  'components-feedback/feedback-short': { section: 'components-feedback', subId: 'glass-alert' },
  // Select with search is a variant on the Select page.
  'components-controls/controls-search-select': { section: 'components-controls', subId: 'controls-select' },
  'components/components-empty': { section: 'components-feedback', subId: 'feedback-empty' },
};

type HashTarget = { section: string; subId: string | null; canonical?: string };

const COMPONENT_PAGE_IDS = new Set([
  'components-rules',
  'components-controls',
  'components-button',
  'components-overlays',
  'components-display',
  'components-feedback',
]);

const firstVisibleComponentPage = (): string =>
  NAV_ITEMS.find((item) => item.id === 'components')?.children?.[0]?.id ?? 'components-controls';

/**
 * Old hashes addressed one long Components page (`#components/components-controls`).
 * Each former section is now its own page, so these land on that page.
 */
const legacyComponentsHash = (raw: string): HashTarget => {
  const first = firstVisibleComponentPage();
  const rest = raw === 'components' ? '' : raw.slice('components/'.length);
  if (!rest) return { section: first, subId: null, canonical: first };

  const [page, ...more] = rest.split('/');
  const extra = more.length ? more.join('/') : null;
  if (!page || !COMPONENT_PAGE_IDS.has(page) || isHiddenSection(page) || (extra && isHiddenSection(`${page}/${extra}`))) {
    return { section: first, subId: null, canonical: first };
  }
  if (page === 'components-rules') {
    const subId = extra ? `components-rules/${extra}` : null;
    return {
      section: page,
      subId,
      canonical: subId ? `${page}/${subId}` : page,
    };
  }
  return {
    section: page,
    subId: extra,
    canonical: extra ? `${page}/${extra}` : page,
  };
};

/**
 * Sections in HIDDEN_SECTIONS (constants.tsx) never render. A hidden top-level section
 * A hidden top-level section opens Logo. A hidden page inside a nav
 * group (e.g. #components-rules) opens that group's first visible page.
 */
const resolveHiddenTarget = (section: string, subId: string | null): HashTarget | 'catalog' | null => {
  if (isHiddenSection(section)) {
    const group = ALL_NAV_ITEMS.find(
      (item) => item.group && item.children?.some((child) => child.id === section)
    );
    const first = group
      ? NAV_ITEMS.find((item) => item.id === group.id)?.children?.[0]?.id ?? null
      : null;
    if (first) return { section: first, subId: null, canonical: first };
    return 'catalog';
  }
  if (!subId || !isHiddenSection(subId)) return null;
  const first = NAV_ITEMS.find((item) => item.id === section)?.children?.[0]?.id ?? null;
  return { section, subId: first, canonical: first ? `${section}/${first}` : section };
};

const CHAPTER_FIRST_COMPONENT: Record<string, string> = {
  'components-controls': 'controls-field',
  'components-overlays': 'overlays-popover',
  'components-display': 'display-badge',
  'components-feedback': 'glass-alert',
};

const readLocationHash = (): HashTarget | 'catalog' | null => {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return null;
  const alias = HASH_ALIASES[raw];
  if (alias) {
    return { ...alias, canonical: alias.subId ? `${alias.section}/${alias.subId}` : alias.section };
  }
  if (raw === 'components' || raw.startsWith('components/')) return legacyComponentsHash(raw);
  const [section, ...rest] = raw.split('/');
  const subId = rest.length ? rest.join('/') : null;
  const hidden = section ? resolveHiddenTarget(section, subId) : null;
  if (hidden) return hidden;
  if (!section || !KNOWN_SECTIONS.has(section)) return null;
  // A chapter hash with no component opens that chapter's first directory page,
  // so the left highlight matches the component shown on the right.
  if (!subId) {
    const first = CHAPTER_FIRST_COMPONENT[section];
    if (first) return { section, subId: first, canonical: `${section}/${first}` };
  }
  return { section, subId };
};

const isContentHash = (parsed: HashTarget | 'catalog' | null): parsed is HashTarget =>
  Boolean(parsed && parsed !== 'catalog');

const clearHashToHome = (mode: 'push' | 'replace') => {
  const url = `${window.location.pathname}${window.location.search}` || '/';
  if (mode === 'push') history.pushState(null, '', url);
  else history.replaceState(null, '', url);
};

const bootHash = (): HashTarget | 'catalog' | null =>
  typeof window === 'undefined' ? null : readLocationHash();

const initialView = (): ViewState => {
  if (isContentHash(bootHash())) return 'content';
  if (hasSplashPlayed()) return 'home';
  return 'splash';
};

const PageFallback = () => <div className="site-page-fallback" aria-hidden="true" />;

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(initialView);
  const [isSplashExiting, setIsSplashExiting] = useState(false);
  const boot = bootHash();
  const [activeSection, setActiveSection] = useState(isContentHash(boot) ? boot.section : 'logo');
  const [activeSubId, setActiveSubId] = useState<string | null>(isContentHash(boot) ? boot.subId : null);
  const [brandLine, setBrandLine] = useState<BrandLine>(
    isContentHash(boot) && JUHUO_SECTIONS.has(boot.section) ? 'juhuo' : 'topview'
  );
  const language: Language = 'en';
  const mainRef = React.useRef<HTMLElement>(null);
  const viewRef = React.useRef<ViewState>(view);
  viewRef.current = view;

  const showHomeView = useCallback(() => {
    setActiveSection('logo');
    setActiveSubId(null);
    setBrandLine('topview');
    setView('home');
    setIsSplashExiting(false);
  }, []);

  useEffect(() => {
    const applyLocation = () => {
      const parsed = readLocationHash();
      if (!parsed || parsed === 'catalog') {
        if (parsed === 'catalog' || window.location.hash) {
          clearHashToHome('replace');
        }
        if (viewRef.current !== 'splash') showHomeView();
        return;
      }
      if (parsed.canonical && window.location.hash !== `#${parsed.canonical}`) {
        history.replaceState(null, '', `#${parsed.canonical}`);
      }
      setActiveSection(parsed.section);
      setActiveSubId(parsed.subId);
      setBrandLine(JUHUO_SECTIONS.has(parsed.section) ? 'juhuo' : 'topview');
      setView('content');
      setIsSplashExiting(false);
    };

    if (isContentHash(readLocationHash())) {
      markSplashPlayed();
    } else if (viewRef.current === 'splash') {
      markSplashPlayed();
    }

    applyLocation();
    window.addEventListener('hashchange', applyLocation);
    window.addEventListener('popstate', applyLocation);
    return () => {
      window.removeEventListener('hashchange', applyLocation);
      window.removeEventListener('popstate', applyLocation);
    };
  }, [showHomeView]);

  useEffect(() => {
    const existing = document.head.querySelector('link[rel="alternate"][data-agent-md]');
    if (view !== 'content') {
      let link = existing as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'alternate';
        link.type = 'text/markdown';
        link.setAttribute('data-agent-md', 'true');
        document.head.appendChild(link);
      }
      link.href = '/design.md';
      return;
    }
    const section = sectionByPageId(activeSection);
    if (!section) {
      existing?.remove();
      return;
    }
    const href = markdownPath(section.id);
    let link = existing as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'alternate';
      link.type = 'text/markdown';
      link.setAttribute('data-agent-md', 'true');
      document.head.appendChild(link);
    }
    link.href = href;
  }, [activeSection, view]);

  useEffect(() => {
    if (view !== 'content' || !mainRef.current) return;
    const stopScroll = bindDocsScroll(mainRef.current);
    const stopReveal = bindScrollReveal(mainRef.current);
    return () => {
      stopReveal();
      stopScroll();
    };
  }, [view]);

  useEffect(() => {
    if (!mainRef.current || activeSubId) return;
    scrollDocsTo(0, true);
  }, [activeSection, view, activeSubId]);

  useEffect(() => {
    if (!mainRef.current || !activeSubId?.includes('/')) return;
    scrollDocsTo(0, true);
  }, [activeSection, activeSubId, view]);

  useEffect(() => {
    if (view !== 'content' || !activeSubId || !mainRef.current) return;
    if (activeSubId.includes('/')) return;
    // Each component is its own page now, so keep the title and the arrows in view.
    if (activeSection.startsWith('components-')) {
      scrollDocsTo(0, true);
      return;
    }
    let frame = 0;
    let observer: MutationObserver | null = null;
    const run = () => {
      const target = mainRef.current?.querySelector<HTMLElement>(`#${CSS.escape(activeSubId)}`);
      if (!target) return false;
      scrollDocsToElement(target);
      return true;
    };
    frame = requestAnimationFrame(() => {
      if (run() || !mainRef.current) return;
      observer = new MutationObserver(() => {
        if (run()) observer?.disconnect();
      });
      observer.observe(mainRef.current, { childList: true, subtree: true });
    });
    const timeout = window.setTimeout(() => observer?.disconnect(), 4000);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.clearTimeout(timeout);
    };
  }, [activeSection, activeSubId, view]);

  const handleSplashComplete = useCallback(() => {
    const parsed = readLocationHash();
    if (isContentHash(parsed)) {
      setActiveSection(parsed.section);
      setActiveSubId(parsed.subId);
      setBrandLine(JUHUO_SECTIONS.has(parsed.section) ? 'juhuo' : 'topview');
      setView('content');
    } else {
      if (window.location.hash) clearHashToHome('replace');
      showHomeView();
    }
    setIsSplashExiting(true);
    setTimeout(() => {
      setIsSplashExiting(false);
    }, PANEL_TRANSITION_MS);
  }, [showHomeView]);

  const handleNavigate = (targetId: string, targetSubId?: string) => {
    const hidden = resolveHiddenTarget(targetId, targetSubId ?? null);
    if (hidden === 'catalog') {
      goHome();
      return;
    }
    const id = hidden ? hidden.section : targetId;
    const subId = hidden ? hidden.subId ?? undefined : targetSubId;
    setActiveSection(id);
    setActiveSubId(subId ?? null);
    setBrandLine(JUHUO_SECTIONS.has(id) ? 'juhuo' : 'topview');
    window.location.hash = subId ? `${id}/${subId}` : id;
    setView('content');
  };

  const goHome = () => {
    if (window.location.hash || viewRef.current === 'content') {
      clearHashToHome('push');
    }
    showHomeView();
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'start': return <Start language={language} />;
      case 'working-with-ai': return <WorkingWithAi language={language} />;
      case 'logo': return <Logos language={language} />;
      case 'colors': return <Colors language={language} />;
      case 'juhuo-colors': return <JuhuoColors language={language} />;
      case 'spacing': return <Foundations language={language} section="spacing" />;
      case 'radius': return <Foundations language={language} section="radius" />;
      case 'shadow': return <Foundations language={language} section="shadow" />;
      case 'typography': return <Typography language={language} />;
      case 'glass': return <Glass language={language} />;
      case 'motion': return <Motion language={language} />;
      case 'icons': return <Icons language={language} />;
      case 'components-rules':
      case 'components-controls':
      case 'components-button':
      case 'components-overlays':
      case 'components-display':
      case 'components-feedback':
        return (
          <ComponentsPage
            language={language}
            page={activeSection}
            activeSubId={activeSubId}
            onNavigate={handleNavigate}
          />
        );
      default: return <Logos language={language} />;
    }
  };

  const showSplash = view === 'splash' || isSplashExiting;
  const showHome = view === 'home' || view === 'splash' || (isSplashExiting && view !== 'content');
  const showContent = view === 'content';

  return (
    <div className="site-root h-full text-white relative overflow-hidden">
      {/* Splash curtain — slides up to reveal the page */}
      {showSplash && (
        <div
          className={`fixed inset-0 z-[300] w-full h-full transition-transform duration-[800ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
            isSplashExiting ? '-translate-y-full' : 'translate-y-0'
          }`}
        >
          <Splash onComplete={handleSplashComplete} />
        </div>
      )}

      {showHome && <Home language={language} onHome={goHome} onNavigate={handleNavigate} />}

      {/* Content shell — only <main> may scroll */}
      {showContent && (
        <div className="site-shell fixed inset-0 flex flex-col text-white overflow-hidden">
          <div className="site-shell-header shrink-0">
            <header className="site-header h-[80px] w-full flex items-center justify-between gap-3 px-5 md:px-6">
              <div className="flex items-center gap-3 min-w-0">
                <SiteBrandLockup brandLine={brandLine} onClick={goHome} />
              </div>
              <div className="justify-self-end flex items-center gap-3 min-w-0">
                <SiteSearch language={language} onNavigate={handleNavigate} />
                <SiteThemeToggle language={language} />
              </div>
            </header>
          </div>

          <div className="site-shell-body flex-1 min-h-0 w-full overflow-hidden">
            <div className="h-full min-h-0 w-full">
              <div className="site-shell-columns items-stretch h-full min-h-0 overflow-hidden">
              <aside className="hidden lg:block h-full min-h-0 shrink-0 overflow-hidden">
                <div className="site-frame site-sidebar h-full w-full overflow-hidden">
                <Sidebar
                  activeId={activeSection}
                  activeSubId={activeSubId}
                  onNavigate={handleNavigate}
                  language={language}
                  brandLine={brandLine}
                />
                </div>
              </aside>

              <main
                ref={mainRef}
                className="site-frame site-docs min-w-0 min-h-0 h-full overflow-y-auto overflow-x-hidden overscroll-contain"
              >
                <div className="site-docs-inner min-w-0">
                  <div className="w-full min-w-0 max-w-full">
                    <Suspense fallback={<PageFallback />}>
                      {renderContent()}
                    </Suspense>
                  </div>
                </div>
              </main>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
