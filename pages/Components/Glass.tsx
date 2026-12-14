import React, { useState } from 'react';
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

const Glass: React.FC<GlassProps> = ({ language }) => {
  const t = translations[language].glass;
  const [selectedId, setSelectedId] = useState<GlassMaterial['id'] | null>(null);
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
          <div className="cards">
            {([
              ['material-frost-thick', t.materialCardA],
              ['material-frost', t.materialDaily],
            ] as const).map(([tier, name]) => (
              <div key={tier} className={'card-micro is-plate ' + tier}>
                <div className="cap">{name}</div>
                <h3>{t.cardHeading}</h3>
                <p>{t.cardBody}</p>
              </div>
            ))}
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
