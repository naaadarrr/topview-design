import React, { useState } from 'react';
import { Language, translations } from '../../translations';
import StatusBadgeLab from './StatusBadgeLab';
import './overlays-specimens.css';
import './display-specimens.css';
import './product-specimens.css';

interface DisplayProps {
  language: Language;
}

const LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English' },
  { value: 'pt', label: 'Português' },
  { value: 'es', label: 'Español' },
  { value: 'fr', label: 'Français' },
  { value: 'it', label: 'Italiano' },
  { value: 'de', label: 'Deutsch' },
  { value: 'ru', label: 'Русский' },
  { value: 'vi', label: 'Tiếng Việt' },
  { value: 'ms', label: 'Bahasa Melayu' },
  { value: 'id', label: 'Bahasa Indonesia' },
  { value: 'zh-CN', label: '简体中文' },
  { value: 'zh-TW', label: '繁體中文' },
  { value: 'ar', label: 'العربية' },
  { value: 'ja', label: '日本語' },
  { value: 'ko', label: '한국어' },
  { value: 'tr', label: 'Türkçe' },
  { value: 'th', label: 'ไทย' },
  { value: 'pl', label: 'Polski' },
  { value: 'da', label: 'Dansk' },
  { value: 'nb', label: 'Norsk' },
  { value: 'nl', label: 'Nederlands' },
];

const SectionHeading: React.FC<{ title: string }> = ({ title }) => (
  <h3 className="site-h3 mb-6">
    {title}
  </h3>
);

// Product data strings (origin/develop b0c5a29), shown as-is in both languages.
const SAMPLE_TAGS = ['Chinese & English', 'Best Emotion Cloning', '80+ Languages']; // InstantVoiceClone/config.ts

const SparklesIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    <path d="M20 3v4" />
    <path d="M22 5h-4" />
  </svg>
);

const ImagePlayIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m11 16-5 5" />
    <path d="M11 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6.5" />
    <path d="M15.765 22a.5.5 0 0 1-.765-.424V13.5a.5.5 0 0 1 .765-.424l5.878 3.674a1 1 0 0 1 0 1.65z" />
    <circle cx="9" cy="9" r="2" />
  </svg>
);

const TypeIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 7V4h16v3" />
    <path d="M9 20h6" />
    <path d="M12 4v16" />
  </svg>
);

const FeaturedCaseTabChip: React.FC<{ active: boolean; label: string; onClick: () => void }> = ({
  active,
  label,
  onClick,
}) => (
  <button
    type="button"
    role="tab"
    aria-selected={active}
    className={`home-tab-chip${active ? ' is-active' : ''}`}
    onClick={onClick}
  >
    <span className="home-tab-chip-face">
      {!active ? <span aria-hidden className="home-tab-chip-hover-fill" /> : null}
      <span className="home-tab-chip-label">{label}</span>
    </span>
    <span aria-hidden className="home-tab-chip-edge" />
  </button>
);

const TAB_IDS = ['omni-reference', 'image-to-video', 'text-to-video'] as const;

const TAB_ICONS = {
  'omni-reference': SparklesIcon,
  'image-to-video': ImagePlayIcon,
  'text-to-video': TypeIcon,
} as const;

const SubtoolTabs: React.FC<{ labels: Record<(typeof TAB_IDS)[number], string> }> = ({ labels }) => {
  const [active, setActive] = useState<(typeof TAB_IDS)[number]>('omni-reference');
  return (
    <div className="subtool-wrap">
      <div className="subtool-track">
        {TAB_IDS.map((id) => {
          const isActive = id === active;
          return (
            <button
              key={id}
              type="button"
              data-subtool-tab={id}
              className={`subtool-btn${isActive ? ' is-active' : ''}`}
              onClick={() => setActive(id)}
            >
              {React.createElement(TAB_ICONS[id])}
              <span className="label">{labels[id]}</span>
              <span className="subtool-underline" aria-hidden />
            </button>
          );
        })}
      </div>
    </div>
  );
};

const Display: React.FC<DisplayProps> = ({ language }) => {
  const t = translations[language].display;
  const tabs = [
    { value: 'public', label: t.tabPublic },
    { value: 'favorite', label: t.tabFavorite },
    { value: 'custom', label: t.tabCustom },
  ];
  const [activeTab, setActiveTab] = useState('public');
  const [homeTab, setHomeTab] = useState<'functions' | 'skills'>('functions');
  const [creditsMenuOpen, setCreditsMenuOpen] = useState(true);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [languageChoice, setLanguageChoice] = useState('');

  return (
    <div className="overlaySpecimens displaySpecimens space-y-24">
      <section id="display-badge" className="scroll-mt-8">
        <SectionHeading title={t.statusBadgeTitle} />
        <StatusBadgeLab language={language} />
      </section>

      <section id="display-tag" className="scroll-mt-8">
        <SectionHeading title={t.tagTitle} />
        <div className="stage">
          <div className="model-tags">
            {SAMPLE_TAGS.map((item) => (
              <div key={item} className="model-tag">
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="display-avatar" className="scroll-mt-8">
        <SectionHeading title={t.avatarTitle} />
        <div className="stage">
          <div className="avatar-row">
            <div className="avatar-sizes">
              <div className="avatar-item">
                <span className="avatar is-user is-24" />
                <span className="avatar-size">24</span>
              </div>
              <div className="avatar-item">
                <span className="avatar is-user is-32" />
                <span className="avatar-size">32</span>
              </div>
              <div className="avatar-item">
                <span className="avatar is-user is-40" />
                <span className="avatar-size">40</span>
              </div>
            </div>
            <button type="button" className="dock-row">
              <span className="avatar is-user is-24" />
              <span className="dock-name">{t.dockName}</span>
              <span className="dock-plan">{t.dockPlan}</span>
            </button>
          </div>
        </div>
      </section>

      <section id="display-card" className="scroll-mt-8">
        <SectionHeading title={t.cardTitle} />
        <div className="stage">
          <div className="board-card">
            <div className="board-card-shell">
              <div className="board-card-cover">
                <div className="board-card-cover-inner">
                  <div className="board-card-mosaic">
                    <div className="board-card-cell" />
                    <div className="board-card-mosaic-side">
                      <div className="board-card-cell" />
                      <div className="board-card-cell" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="board-card-meta">
                <h3 className="board-card-title">{t.cardName}</h3>
                <p className="board-card-sub">
                  <strong>0 {t.cardAssets}</strong>
                  <span className="board-card-dot"> · </span>
                  {t.cardToday}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="display-tabs" className="scroll-mt-8">
        <SectionHeading title={t.tabsTitle} />
        <div className="stage">
          <div className="voice-tabs" role="tablist" aria-label={t.tabsTitle}>
            {tabs.map((tab) => (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.value}
                data-state={activeTab === tab.value ? 'active' : 'inactive'}
                className="voice-tab"
                onClick={() => setActiveTab(tab.value)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="display-subtool" className="scroll-mt-8">
        <SectionHeading title={t.subtoolTitle} />
        <div className="stage">
          <SubtoolTabs
            labels={{
              'omni-reference': t.tabOmniReference,
              'image-to-video': t.tabImageToVideo,
              'text-to-video': t.tabTextToVideo,
            }}
          />
        </div>
      </section>

      <section id="display-home-tabs" className="scroll-mt-8">
        <SectionHeading title={t.homeTabsTitle} />
        <div className="stage">
          <div className="home-tab-list" role="tablist" aria-label={t.homeTabsAria}>
            <FeaturedCaseTabChip
              active={homeTab === 'functions'}
              label={t.homeTabFunctions}
              onClick={() => setHomeTab('functions')}
            />
            <FeaturedCaseTabChip
              active={homeTab === 'skills'}
              label={t.homeTabSkills}
              onClick={() => setHomeTab('skills')}
            />
          </div>
        </div>
      </section>

      <section id="display-credits" className="scroll-mt-8">
        <SectionHeading title={t.creditsTitle} />
        <div className="stage credits-stage" style={{ alignItems: 'flex-start', gap: 24, flexWrap: 'wrap' }}>
          <div className="credits-badge" aria-label={t.creditsBadgeAria}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7Z" /></svg>
            <span>12</span>
            <span className="credits-badge-free">{t.creditsFree}</span>
          </div>
          <div className="account-menu-specimen">
            <button
              type="button"
              className="account-avatar"
              aria-label={t.creditsMenuTrigger}
              aria-expanded={creditsMenuOpen}
              aria-controls="display-credits-menu"
              onClick={() => {
                setCreditsMenuOpen((open) => {
                  if (open) setLanguageOpen(false);
                  return !open;
                });
              }}
            >
              T
            </button>
            {creditsMenuOpen ? (
          <div className="credits-card" id="display-credits-menu" role="menu" aria-label={t.creditsCardAria}>
            <button type="button" className="credits-row" role="menuitem">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 2l2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7Z" /></svg>
              <span>{t.creditsLabel}</span>
              <span className="credits-summary">
                <span className="credits-amount-pill">
                  <span className="credits-amount">128</span>
                  <span>{t.creditsLeft}</span>
                </span>
                <span className="account-chevron" aria-hidden="true">›</span>
              </span>
            </button>
            <button
              type="button"
              className="language-row"
              role="menuitem"
              aria-expanded={languageOpen}
              aria-controls="display-language-options"
              onClick={() => setLanguageOpen((open) => !open)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z" /></svg>
              <span>{t.languageLabel}</span>
              <span className="account-chevron" aria-hidden="true">›</span>
            </button>
            {languageOpen ? (
              <div id="display-language-options" className="language-options" role="group" aria-label={t.chooseLanguage}>
                {[{ value: '', label: t.followCodex }, ...LANGUAGE_OPTIONS].map((option) => {
                  const selected = languageChoice === option.value;
                  return (
                    <button
                      key={option.value || 'follow'}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setLanguageChoice(option.value)}
                    >
                      {option.label}
                      {selected ? <span aria-hidden="true">✓</span> : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
            ) : null}
          </div>
        </div>
      </section>

      <section id="display-mcp-result" className="scroll-mt-8">
        <SectionHeading title={t.mcpResultTitle} />
        <div className="stage" style={{ alignItems: 'stretch' }}>
          <div className="mcp-gallery">
            <div className="mcp-batch-head">
              <div className="mcp-brand">
                <img className="mcp-brand-logo" src="/logo/Topview_Logo_New_RGB/SVG/Symbol_Purple.svg" alt="" />
                <h4 className="mcp-batch-title">{t.mcpBatchTitle}</h4>
              </div>
              <p className="mcp-batch-meta">{t.mcpBatchMeta}</p>
              <button type="button" className="mcp-refresh">{t.mcpRefresh}</button>
            </div>
            <div className="mcp-result-grid">
              {[t.mcpCompleted, t.mcpGenerating].map((status) => (
                <article key={status} className="mcp-result-card">
                  <div className="mcp-card-head">
                    <img className="mcp-brand-logo" src="/logo/Topview_Logo_New_RGB/SVG/Symbol_Purple.svg" alt="" />
                    <h3>{t.mcpImageCreation}</h3>
                  </div>
                  <p className="mcp-status">{status}</p>
                  <details className="mcp-prompt">
                    <summary>{t.mcpPrompt}</summary>
                  </details>
                  <p className="mcp-spec">{t.mcpSpec}</p>
                  <div className="mcp-actions">
                    <button type="button" className="mcp-action">
                      <span className="mcp-action-icon" aria-hidden="true">↻</span>
                      <span>{t.mcpRecreate}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="display-plugin-banner" className="scroll-mt-8">
        <SectionHeading title={t.pluginBannerTitle} />
        <div className="stage">
          <div className="plugin-banner">
            <a className="plugin-banner-link" href="#display-plugin-banner">
              <span className="plugin-banner-icons" aria-hidden="true">
                <span className="plugin-banner-icon">AI</span>
                <span className="plugin-banner-icon">C</span>
                <span className="plugin-banner-icon is-mark">T</span>
              </span>
              <span className="plugin-banner-text">{t.pluginBannerOffer}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
            </a>
            <button type="button" className="plugin-banner-dismiss" aria-label={t.pluginBannerDismiss}>×</button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Display;
