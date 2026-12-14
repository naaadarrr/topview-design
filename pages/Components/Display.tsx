import React, { useState } from 'react';
import { Language, translations } from '../../translations';
import StatusBadgeLab from './StatusBadgeLab';
import Breadcrumb from './Breadcrumb';
import Hover from './Hover';
import './overlays-specimens.css';
import './display-specimens.css';
import './product-specimens.css';

interface DisplayProps {
  language: Language;
}

const SectionHeading: React.FC<{ title: string; note?: string }> = ({ title, note }) => (
  <>
    <h3 className={note ? 'site-h3 mb-2' : 'site-h3 mb-6'}>{title}</h3>
    {note ? (
      <p className="mb-6 max-w-xl font-sans text-[14px] leading-[20px] text-white/60">{note}</p>
    ) : null}
  </>
);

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

const TAB_IDS = ['preview', 'code', 'usage'] as const;

const TAB_ICONS = {
  preview: SparklesIcon,
  code: TypeIcon,
  usage: ImagePlayIcon,
} as const;

const SubtoolTabs: React.FC<{ labels: Record<(typeof TAB_IDS)[number], string> }> = ({ labels }) => {
  const [active, setActive] = useState<(typeof TAB_IDS)[number]>('preview');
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
    { value: 'all', label: t.tabAll },
    { value: 'shared', label: t.tabShared },
    { value: 'private', label: t.tabPrivate },
  ];
  const sampleTags = [t.tagSample1, t.tagSample2, t.tagSample3];
  const [activeTab, setActiveTab] = useState('all');
  const [homeTab, setHomeTab] = useState<'functions' | 'skills'>('functions');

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
            {sampleTags.map((item) => (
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
        <div className="component-module-gap">
          <div className="stage">
            <div className="avatar-group" role="group" aria-label={t.avatarGroupAria}>
              {[0, 1, 2].map((tone) => (
                <span key={tone} className={`avatar is-user is-32 avatar-group-item tone-${tone}`} />
              ))}
              <span className="avatar-group-more" aria-label={t.avatarGroupMoreAria}>+3</span>
            </div>
          </div>
        </div>
      </section>

      <section id="display-card" className="scroll-mt-8">
        <SectionHeading title={t.cardTitle} />
        <div className="stage">
          <div className="board-card">
            <div className="board-card-shell material-frost material-rim-own">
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
        <div className="component-module-gap">
          <Hover language={language} />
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

        <div id="display-subtool" className="component-module-gap scroll-mt-8">
          <div className="stage">
            <SubtoolTabs
              labels={{
                preview: t.tabPreview,
                code: t.tabCode,
                usage: t.tabUsage,
              }}
            />
          </div>
        </div>

        <div id="display-home-tabs" className="component-module-gap scroll-mt-8">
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
        </div>
      </section>

      <section id="display-breadcrumb" className="scroll-mt-8">
        <SectionHeading title={translations[language].breadcrumb.title} />
        <Breadcrumb language={language} />
      </section>

      <section id="display-product-examples" className="scroll-mt-8 space-y-16">
        <h2 className="site-h2">{t.productExamplesTitle}</h2>

        <div id="display-hero" className="scroll-mt-8">
          <SectionHeading title={t.heroTitle} />
          <div className="stage" style={{ alignItems: 'stretch' }}>
            <div className="hero-cards">
              {[
                { title: t.heroBoard, sub: t.heroBoardSub },
                { title: t.heroDrama, sub: t.heroDramaSub },
                { title: t.heroMotion, sub: t.heroMotionSub, cta: t.heroMotionCta },
              ].map((card) => (
                <button key={card.title} type="button" className="hero-card">
                  <span className="hero-card-copy">
                    <svg className="hero-card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M12 2l2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7Z" />
                    </svg>
                    <span className="hero-card-title">{card.title}</span>
                    <span className="hero-card-subtitle">{card.sub}</span>
                  </span>
                  <span className="hero-card-art" aria-hidden="true"><span className="hero-card-art-grid" /></span>
                  {'cta' in card && card.cta ? (
                    <span className="hero-card-cta">
                      {card.cta}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div id="display-mcp-result" className="scroll-mt-8">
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
        </div>
      </section>
    </div>
  )
};

export default Display;
