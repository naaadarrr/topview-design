import React, { useLayoutEffect, useRef, useState } from 'react';
import { Language, translations } from '../../translations';
import './glass-specimens.css';

interface GlassProps {
  language: Language;
}

type GlassMaterial = {
  id: 'banner' | 'card-a' | 'daily';
  plateClass: string;
  name: string;
  spec: string;
  use: string;
};

// lucide chevron-left, as TopviewBanner.tsx imports it (lucide-react 0.468.0, origin/develop b0c5a29).
const ChevronLeftIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const ArrowUpRightIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </svg>
);

const Volume2Icon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M11 5 6 9H2v6h4l5 4z" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
);

const VolumeXIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M11 5 6 9H2v6h4l5 4z" />
    <path d="m22 9-6 6" />
    <path d="m16 9 6 6" />
  </svg>
);

const SectionHeading: React.FC<{ title: string }> = ({ title }) => (
  <h3 className="site-h3 mb-6">
    {title}
  </h3>
);

const FROST_TIERS = ['thin', 'frost', 'thick'] as const;
type FrostTier = (typeof FROST_TIERS)[number];

const TIER_CLASS: Record<FrostTier, string> = {
  thin: 'material-frost-thin',
  frost: 'material-frost',
  thick: 'material-frost-thick',
};

/* Same segment as Controls (home-mode-tabs): one track, a sliding selected pill, 2–5 short options. */
const GlassDegreeTabs: React.FC<{
  value: FrostTier;
  onChange: (value: FrostTier) => void;
  labels: Record<FrostTier, string>;
  ariaLabel: string;
}> = ({ value, onChange, labels, ariaLabel }) => {
  const listRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => {
      const active = list.querySelector<HTMLButtonElement>(`[data-tab-id="${value}"]`);
      if (!active) return;
      const next = { left: active.offsetLeft, width: active.offsetWidth };
      setIndicator((prev) => (prev && prev.left === next.left && prev.width === next.width ? prev : next));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    return () => observer.disconnect();
  }, [value, labels.thin, labels.frost, labels.thick]);

  return (
    <div ref={listRef} className="home-mode-tabs" role="tablist" aria-label={ariaLabel}>
      <span aria-hidden="true" className="home-mode-edge is-soft" />
      {indicator ? (
        <span
          aria-hidden="true"
          className="home-mode-indicator"
          style={{ left: indicator.left, width: indicator.width }}
        >
          <span aria-hidden="true" className="home-mode-edge" />
        </span>
      ) : null}
      {FROST_TIERS.map((id) => (
        <button
          key={id}
          type="button"
          role="tab"
          data-tab-id={id}
          aria-selected={value === id}
          className={`home-mode-tab${value === id ? ' is-active' : ''}`}
          onClick={() => onChange(id)}
        >
          {labels[id]}
        </button>
      ))}
    </div>
  );
};

const Glass: React.FC<GlassProps> = ({ language }) => {
  const t = translations[language].glass;
  const [selectedId, setSelectedId] = useState<GlassMaterial['id'] | null>(null);
  const [tier, setTier] = useState<FrostTier>('frost');
  const tierLabels: Record<FrostTier, string> = {
    thin: t.materialBanner,
    frost: t.materialDaily,
    thick: t.materialCardA,
  };
  const materials: GlassMaterial[] = [
    {
      id: 'banner',
      plateClass: 'material-plate material-frost-thin',
      name: t.materialBanner,
      spec: t.materialBannerSpec,
      use: t.materialBannerUse,
    },
    {
      id: 'daily',
      plateClass: 'material-plate material-frost',
      name: t.materialDaily,
      spec: t.materialDailySpec,
      use: t.materialDailyUse,
    },
    {
      id: 'card-a',
      plateClass: 'material-plate material-frost-thick',
      name: t.materialCardA,
      spec: t.materialCardASpec,
      use: t.materialCardAUse,
    },
  ];
  const selected = materials.find((material) => material.id === selectedId);

  return (
    <div className="glassSpecimens space-y-24" data-light-ready="">
      <section>
        <SectionHeading title={t.materialsTitle} />
        <div className="stage">
          <div className="material-field">
            {materials.map((material) => (
              <button
                key={material.id}
                type="button"
                className={material.id === selectedId ? `${material.plateClass} is-selected` : material.plateClass}
                aria-pressed={material.id === selectedId}
                onClick={() => setSelectedId(material.id)}
              >
                <span className="material-name">{material.name}</span>
                <span className="material-spec">{material.spec}</span>
              </button>
            ))}
          </div>
          <p className="material-use">{selected?.use ?? ''}</p>
        </div>
      </section>

      <section id="glass-banner-arrow">
        <SectionHeading title={t.arrowTitle} />
        <div className="stage">
          <div className="row" style={{ gap: 28, alignItems: 'center' }}>
            <button className="arrow-final material-frost-thin" type="button" aria-label="Previous">
              <ChevronLeftIcon />
            </button>
            <button className="arrow-final material-frost-thin" type="button" aria-label="Next">
              <ChevronRightIcon />
            </button>
          </div>
        </div>
      </section>

      <section>
        <SectionHeading title={t.cardsTitle} />
        <div className="stage">
          <div className="card-degree">
            <GlassDegreeTabs
              value={tier}
              onChange={setTier}
              labels={tierLabels}
              ariaLabel={t.degreeLabel}
            />
            <div className={`card-micro is-plate ${TIER_CLASS[tier]}`}>
              <div className="cap">{tierLabels[tier]}</div>
              <h3>{t.cardHeading}</h3>
              <p>{t.cardBody}</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <SectionHeading title={t.hoverIconsTitle} />
        <div className="stage">
          <div className="row" style={{ gap: 20, alignItems: 'center' }}>
            <span className="module-icon material-frost-thin" aria-hidden="true" style={{ position: 'relative' }}>
              <ArrowUpRightIcon />
            </span>
            <button type="button" className="module-icon material-frost-thin" aria-label={t.soundOn} style={{ position: 'relative' }}>
              <Volume2Icon />
            </button>
            <button type="button" className="module-icon material-frost-thin" aria-label={t.muted} style={{ position: 'relative' }}>
              <VolumeXIcon />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Glass;
