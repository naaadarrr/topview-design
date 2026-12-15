import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Language, translations } from '../../translations';
import Controls from './Controls';
import Rules from './Rules';
import Overlays from './Overlays';
import ButtonInventory, { ButtonInstall } from './ButtonInventory';
import ComponentPrompt from './ComponentPrompt';
import Display from './Display';
import Feedback from './Feedback';
import LockRulePage from './LockRulePage';
import lockedSystem from '../../contracts/locked-system.json';
import { COMPONENT_SIDEBAR_ENTRIES, isHiddenSection } from '../../constants';
// Light mode for every component page; loads after the specimen CSS it overrides.
import './light-mode.css';

interface ComponentsPageProps {
  language: Language;
  page: string;
  activeSubId?: string | null;
  onNavigate?: (id: string, subId?: string) => void;
}


const SUB_ALIASES: Record<string, string> = {
  'display-subtool': 'display-tabs',
  'display-home-tabs': 'display-tabs',
  'glass-alert-d': 'glass-alert',
  'overlays-confirm-drama': 'overlays-dialog',
  'overlays-confirm-drama-spec': 'overlays-dialog',
};

const componentStops = COMPONENT_SIDEBAR_ENTRIES.filter((item) => !item.heading && item.section);

const PRODUCT_EXAMPLE_IDS = new Set(['display-product-examples', 'display-hero', 'display-mcp-result']);

const currentStopIndex = (page: string, activeSubId?: string | null): number => {
  if (page === 'components-button') {
    return componentStops.findIndex((item) => item.section === 'components-button' && !item.subId);
  }
  let sub = activeSubId ?? '';
  if (SUB_ALIASES[sub]) sub = SUB_ALIASES[sub];
  if (sub.startsWith('overlays-dialog')) sub = 'overlays-dialog';
  if (sub) {
    const exact = componentStops.findIndex((item) => item.section === page && item.subId === sub);
    if (exact >= 0) return exact;
  }
  return componentStops.findIndex((item) => item.section === page);
};

const PageHeader: React.FC<{ title: string; line?: string }> = ({ title, line }) => (
  <div className="docs-page-head fade-in">
    <h1 className="site-h1">{title}</h1>
    {line ? <p className="docs-page-line text-white">{line}</p> : null}
  </div>
);

const ComponentsPage: React.FC<ComponentsPageProps> = ({ language, page, activeSubId, onNavigate }) => {
  const t = translations[language].components;
  const lockId = activeSubId?.startsWith('components-rules/')
    ? activeSubId.slice('components-rules/'.length)
    : null;
  // Rules and the lock rule pages are hidden while 'components-rules' is in HIDDEN_SECTIONS (constants.tsx).
  const showRules = !isHiddenSection('components-rules');
  const isLockPage = Boolean(
    showRules && page === 'components-rules' && lockId && lockedSystem.locks.some((lock) => lock.id === lockId)
  );

  if (isLockPage && lockId) {
    return (
      <LockRulePage
        language={language}
        lockId={lockId}
        onNavigate={onNavigate}
      />
    );
  }

  const pages: Record<string, { title: string; line?: string; body: React.ReactNode }> = {
    'components-rules': {
      title: t.rules,
      body: <Rules language={language} onNavigate={onNavigate} />,
    },
    'components-controls': {
      title: t.controls,
      line: t.formsLine,
      body: <Controls language={language} />,
    },
    'components-button': {
      title: t.buttons,
      line: translations[language].buttonInventory.pageLine,
      body: <ButtonInventory language={language} />,
    },
    'components-overlays': {
      title: t.overlays,
      line: translations[language].overlays.pageLine,
      body: <Overlays language={language} />,
    },
    'components-display': {
      title: t.display,
      line: translations[language].display.pageLine,
      body: <Display language={language} />,
    },
    'components-feedback': {
      title: t.feedback,
      line: translations[language].feedback.pageLine,
      body: <Feedback language={language} />,
    },
  };

  const current = pages[page] ?? pages['components-controls'];

  const showButtonInstall = page === 'components-button';
  const stopIndex = currentStopIndex(page, activeSubId);
  const showPromptStack = showButtonInstall || (stopIndex >= 0 && page !== 'components-rules');
  const stop = stopIndex >= 0 ? componentStops[stopIndex] : null;
  const productExamples = page === 'components-display' && !!activeSubId && PRODUCT_EXAMPLE_IDS.has(activeSubId);
  const onlyId = productExamples
    ? 'display-product-examples'
    : page === 'components-button'
      ? null
      : stop?.subId ?? null;
  const pageTitle = productExamples
    ? translations[language].display.productExamplesTitle
    : stop?.label ?? current.title;
  const stopKey = stop ? (stop.subId ?? stop.section ?? page) : page;
  const componentLines = t.componentLines as Record<string, string> | undefined;
  const pageLine = productExamples
    ? undefined
    : stop
      ? componentLines?.[stopKey]
      : current.line;
  const previous = stopIndex > 0 ? componentStops[stopIndex - 1] : null;
  const next = stopIndex >= 0 && stopIndex < componentStops.length - 1 ? componentStops[stopIndex + 1] : null;
  const showArrows = Boolean(onNavigate) && stopIndex >= 0 && page !== 'components-rules';

  return (
    <div className={showPromptStack ? 'docs-prompt-page max-w-full text-white pb-40' : 'max-w-full text-white space-y-16 pb-40'}>
      <div className={showPromptStack ? 'button-page-intro' : undefined}>
        <div className="docs-page-toolbar">
          <PageHeader title={pageTitle} line={pageLine} />
          {showArrows ? (
            <div className="component-siblings">
              <button
                type="button"
                className="component-sibling material-frost-thin"
                aria-label={t.prevComponent}
                disabled={!previous}
                onClick={() => previous?.section && onNavigate?.(previous.section, previous.subId)}
              >
                <ChevronLeft size={16} strokeWidth={2} />
              </button>
              <button
                type="button"
                className="component-sibling material-frost-thin"
                aria-label={t.nextComponent}
                disabled={!next}
                onClick={() => next?.section && onNavigate?.(next.section, next.subId)}
              >
                <ChevronRight size={16} strokeWidth={2} />
              </button>
            </div>
          ) : null}
        </div>
        {showButtonInstall ? <ButtonInstall language={language} /> : null}
        {!showButtonInstall && stopIndex >= 0 && page !== 'components-rules' ? (
          <ComponentPrompt language={language} promptKey={stop?.subId ?? page} />
        ) : null}
      </div>
      <div className={onlyId ? "fade-in component-solo" : "fade-in"} data-only={onlyId ?? undefined} data-light-ready="">{current.body}</div>
    </div>
  );
};

export default ComponentsPage;
