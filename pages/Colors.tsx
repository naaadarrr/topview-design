import React, { useState } from 'react';
import {
  TOPVIEW_GRADIENTS,
  TOPVIEW_PURPLE_SCALE,
  TOPVIEW_SUPPORTING_COLORS,
} from '../constants';
import {
  COLOR_ROLE_PRIMARY,
  GRAY_ROLES,
  type GrayRoleId,
} from '../constants/colorRoles';
import { Language, translations } from '../translations';
import { ColorSwatch } from '../types';

interface ColorsProps {
  language: Language;
}


type ColorCopy = (typeof translations)['en']['colors'];

const GRAY_WHEN_KEY: Record<GrayRoleId, keyof ColorCopy> = {
  background: 'grayWhenBackground',
  surface: 'grayWhenSurface',
  'surface-raised': 'grayWhenSurfaceRaised',
  overlay: 'grayWhenOverlay',
  fill: 'grayWhenFill',
  text: 'grayWhenText',
  'text-secondary': 'grayWhenTextSecondary',
  'text-muted': 'grayWhenTextMuted',
  'border-subtle': 'grayWhenBorderSubtle',
  'border-strong': 'grayWhenBorderStrong',
};

const GRAY_SOURCE_KEY: Record<GrayRoleId, keyof ColorCopy> = {
  background: 'graySourceBackground',
  surface: 'graySourceSurface',
  'surface-raised': 'graySourceSurfaceRaised',
  overlay: 'graySourceOverlay',
  fill: 'graySourceFill',
  text: 'graySourceText',
  'text-secondary': 'graySourceTextSecondary',
  'text-muted': 'graySourceTextMuted',
  'border-subtle': 'graySourceBorderSubtle',
  'border-strong': 'graySourceBorderStrong',
};

const GRAY_ROLE_GRID = 'md:grid-cols-[minmax(168px,0.9fr)_minmax(220px,1.4fr)_minmax(168px,1fr)_minmax(168px,1fr)]';

const Colors: React.FC<ColorsProps> = ({ language }) => {

  const t = translations[language].colors;
  const [copied, setCopied] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const copyToClipboard = (value: string) => {
    navigator.clipboard.writeText(value);
    setCopied(value);
    setTimeout(() => setCopied(null), 2000);
  };

  const primaryColor = {
    name: 'TOPVIEW PURPLE',
    cmyk: '54 / 88 / 0 / 0',
    rgb: '115 / 29 / 251',
    hex: COLOR_ROLE_PRIMARY,
    pms: '—'
  };

  const renderScale = (scale: ColorSwatch[]) => (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-11">
      {scale.map((color) => {
        const isCopied = copied === color.hex;
        return (
          <button
            key={color.name}
            type="button"
            onClick={() => copyToClipboard(color.hex)}
            aria-label={isCopied ? `Copied ${color.name} ${color.hex}` : `Copy ${color.name} ${color.hex}`}
            className="flex flex-col items-stretch bg-transparent p-0 text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white/70"
          >
            <span className="block h-14 rounded-[8px] border border-white/10" style={{ backgroundColor: color.hex }} />
            <span className="mt-1 font-sans text-[12px] leading-[16px] text-white">{color.name}</span>
            <span className="font-sans text-[12px] leading-[16px] tabular-nums text-white/70">{isCopied ? 'Copied' : color.hex}</span>
          </button>
        );
      })}
    </div>
  );

  const colorSections = [
    { id: 'colors-purple', label: t.purple },
    { id: 'colors-supporting', label: t.supporting },
    { id: 'colors-gray', label: t.gray },
    { id: 'colors-gradients', label: t.gradients },
    { id: 'colors-accessibility', label: t.accessibility },
  ];

  return (
    <div className="max-w-full text-white space-y-48 pb-40 overflow-x-hidden">
      <div>
      <div className="flex flex-col md:flex-row justify-between items-start gap-8 w-full">
        <h1 className="site-h1">
          {t.title}
        </h1>
        <p className="max-w-md text-[20px] leading-[26px] font-sans text-white mt-4 md:mt-10 font-normal">
          {t.desc}
        </p>
      </div>
      <nav className="mt-6 flex flex-wrap gap-x-4 gap-y-2 lg:hidden" aria-label={t.title}>
        {colorSections.map((section) => (
          <a
            key={section.id}
            href={`#colors/${section.id}`}
            className="font-sans text-[14px] leading-[20px] text-white/80 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white/70"
          >
            {section.label}
          </a>
        ))}
      </nav>
      </div>

      <section id="colors-purple" className="scroll-mt-8">
        <div className="flex flex-col gap-4 mb-16">
          <h2 className="site-h2">
            {t.purple}
          </h2>
          <p className="max-w-md text-[14px] leading-[20px] font-sans text-white/60 font-normal">
            {t.purpleDesc}
          </p>
        </div>

        <div
          className="group relative w-full aspect-[16/9] md:aspect-[21/9] rounded-[10px] p-4 flex flex-col justify-end overflow-hidden hover:brightness-110 cursor-none"
          style={{ backgroundColor: 'var(--topview-purple)', transition: 'filter 0.7s ease' }}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
          }}
          onClick={() => copyToClipboard(primaryColor.hex)}
        >
          <div
            className="absolute bg-white text-black px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 whitespace-nowrap"
            style={{
              left: mousePos.x,
              top: mousePos.y,
              transform: 'translate(-50%, -50%)',
            }}
          >
            {copied === primaryColor.hex ? 'Copied' : 'Copy hex'}
          </div>

          <div className="flex flex-col items-start gap-12">
            <div className="text-white font-sans text-[10px] leading-loose uppercase tracking-[0.15em] font-medium space-y-1">
              <div className="flex gap-8">
                <span className="w-20 inline-block text-white/50">NAME:</span> <span className="font-bold">{primaryColor.name}</span>
              </div>
              <div className="flex gap-8">
                <span className="w-20 inline-block text-white/50">CMYK:</span> <span className="font-bold">{primaryColor.cmyk}</span>
              </div>
              <div className="flex gap-8">
                <span className="w-20 inline-block text-white/50">RGB:</span> <span className="font-bold">{primaryColor.rgb}</span>
              </div>
              <div className="flex gap-8">
                <span className="w-20 inline-block text-white/50">TOKEN:</span> <span className="font-bold normal-case tracking-normal">--topview-purple</span>
              </div>
              <div className="flex gap-8">
                <span className="w-20 inline-block text-white/50">HEX:</span> <span className="font-bold">{primaryColor.hex}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">{renderScale(TOPVIEW_PURPLE_SCALE)}</div>
      </section>

      <section id="colors-supporting" className="fade-in scroll-mt-8" style={{ animationDelay: '0.1s' }}>
        <div className="flex flex-col gap-4 mb-16">
          <h2 className="site-h2">{t.supporting}</h2>
          <p className="max-w-md text-[14px] leading-[20px] font-sans text-white/60 font-normal">
            {t.supportingDesc}
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8">
          {TOPVIEW_SUPPORTING_COLORS.map((color) => {
            const isCopied = copied === color.hex;
            return (
              <button
                key={color.hex}
                type="button"
                onClick={() => copyToClipboard(color.hex)}
                aria-label={isCopied ? `Copied ${color.hex}` : `Copy ${color.hex}`}
                className="flex w-full flex-col items-stretch bg-transparent p-0 text-left"
              >
                <div
                  className="h-20 rounded-[20px] border border-white/10"
                  style={{ background: color.hex }}
                />
                <div className="mt-2 min-w-0">
                  <div className="font-sans text-[15px] leading-[20px] font-medium text-white">{color.name}</div>
                  <div className="mt-0.5 font-sans text-[13px] leading-[18px] text-white/55">{color.usage}</div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className="font-sans text-[13px] font-medium tabular-nums text-white/80">
                    {color.hex}
                  </span>
                  <span className="shrink-0 text-white" aria-hidden="true">
                    {isCopied ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" />
                        <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                      </svg>
                    )}
                  </span>
                </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>


      <section id="colors-gray" className="fade-in scroll-mt-8" style={{ animationDelay: '0.12s' }}>
        <div className="mb-10">
          <h2 className="site-h2">{t.gray}</h2>
        </div>

        <h3 className="site-h3 mb-2">{t.grayRolesTitle}</h3>
        <p className="mb-6 max-w-xl font-sans text-[13px] leading-[19px] text-white/55">{t.grayDesc}</p>
        <div className={`hidden md:grid ${GRAY_ROLE_GRID} gap-x-6 border-b-2 border-white/70 pb-3 font-sans text-[13px] leading-[18px] font-bold text-white`}>
          <span>{t.grayColRole}</span>
          <span>{t.grayColWhen}</span>
          <span>{t.grayColDark}</span>
          <span>{t.grayColLight}</span>
        </div>
        {GRAY_ROLES.map((role) => {
          const decided = role.status !== 'pending';
          return (
            <div
              key={role.id}
              className={`grid grid-cols-1 gap-1 border-b border-white/10 py-4 md:items-center md:gap-x-6 md:py-3 ${GRAY_ROLE_GRID}`}
            >
              <div className="flex items-baseline gap-2">
                <span className={`font-sans text-[14px] leading-[20px] font-medium ${decided ? 'text-white' : 'text-white/70'}`}>{role.id}</span>
              </div>
              <div>
                <div className="mb-0.5 font-sans text-[12px] leading-[16px] text-white/45 md:hidden">{t.grayColWhen}</div>
                <p className={`font-sans text-[14px] leading-[20px] ${decided ? 'text-white' : 'text-white/60'}`}>{t[GRAY_WHEN_KEY[role.id]]}</p>
              </div>
              <div>
                <div className="mb-0.5 font-sans text-[12px] leading-[16px] text-white/45 md:hidden">{t.grayColDark}</div>
                {role.status === 'pending' ? (
                  <span className="font-sans text-[13px] leading-[18px] text-white/45">{t.layersPending}</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => copyToClipboard(role.dark)}
                    aria-label={copied === role.dark ? `Copied ${role.dark}` : `Copy ${role.dark}`}
                    className="flex items-center gap-2 text-left"
                  >
                    <span
                      className="h-5 w-5 shrink-0 rounded-[4px] border border-white/15"
                      style={{ background: role.dark }}
                    />
                    <span className="font-sans text-[13px] font-medium tabular-nums text-white/80">{role.dark}</span>
                  </button>
                )}
              </div>
              <div>
                <div className="mb-0.5 font-sans text-[12px] leading-[16px] text-white/45 md:hidden">{t.grayColLight}</div>
                {role.light == null ? (
                  <span className="font-sans text-[13px] leading-[18px] text-white/40">{t.layersPending}</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => copyToClipboard(role.light)}
                    aria-label={copied === role.light ? `Copied ${role.light}` : `Copy ${role.light}`}
                    className="flex items-center gap-2 text-left"
                  >
                    <span
                      className="h-5 w-5 shrink-0 rounded-[4px] border border-white/15"
                      style={{ background: role.light }}
                    />
                    <span className="font-sans text-[13px] font-medium tabular-nums text-white/80">{role.light}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}

        <details className="mt-8 max-w-2xl">
          <summary className="cursor-pointer font-sans text-[14px] leading-[20px] text-white/70 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white/50">
            {t.grayEngTitle}
          </summary>
          <div className="mt-4 space-y-3">
            <p className="font-sans text-[13px] leading-[19px] text-white/55">{t.grayEngMount}</p>
            <p className="font-sans text-[13px] leading-[19px] text-white/55">{t.grayEngOverlay}</p>
            <ul className="space-y-2">
              {GRAY_ROLES.map((role) => (
                <li key={role.token} className="grid grid-cols-1 gap-0.5 sm:grid-cols-[minmax(200px,240px)_1fr] sm:gap-x-4">
                  <code className="font-mono text-[12px] leading-[16px] text-white/80">{role.token}</code>
                  <span className="font-sans text-[12px] leading-[16px] text-white/50">
                    {role.dark ?? t.layersPending}
                    {' / '}
                    {role.light ?? t.layersPending}
                    {' '}
                    {t[GRAY_SOURCE_KEY[role.id]]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </details>
      </section>

      <section id="colors-gradients" className="fade-in scroll-mt-8" style={{ animationDelay: '0.15s' }}>
        <div className="flex flex-col gap-4 mb-16">
          <h2 className="site-h2">{t.gradients}</h2>
          <p className="max-w-md text-[14px] leading-[20px] font-sans text-white/60 font-normal">
            {t.gradientsDesc}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TOPVIEW_GRADIENTS.map((gradient) => {
            const isCopied = copied === gradient.css;
            return (
              <button
                key={gradient.name}
                type="button"
                onClick={() => copyToClipboard(gradient.css)}
                aria-label={isCopied ? `Copied ${gradient.name} gradient CSS` : `Copy ${gradient.name} gradient CSS`}
                className="rounded-[16px] bg-transparent p-3.5 text-left border border-white/10 transition-colors hover:border-white/25 flex flex-col justify-between group"
              >
                <div className="w-full">
                  <div
                    className="h-20 rounded-[20px] transition-transform duration-300 group-hover:scale-[1.01]"
                    style={{ background: gradient.css }}
                  />
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="font-sans text-[14px] font-semibold text-white">
                      {gradient.name}
                    </span>
                    <span className="shrink-0 text-white/50 group-hover:text-white transition-colors" aria-hidden="true">
                      {isCopied ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="9" y="9" width="13" height="13" rx="2" />
                          <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                        </svg>
                      )}
                    </span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-white/10 text-[11px] font-sans text-white/50 space-y-1 w-full">
                  <div className="flex justify-between items-center">
                    <span>From / To</span>
                    <span className="font-mono text-white/80">{gradient.from} → {gradient.to}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Type / Angle</span>
                    <span className="font-mono text-white/80">{gradient.type} · {gradient.angle}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Accessibility */}
      <section id="colors-accessibility" className="fade-in scroll-mt-8" style={{ animationDelay: '0.2s' }}>
        <div className="flex flex-col gap-4 mb-16">
          <h2 className="site-h2">{t.accessibility}</h2>
          <p className="max-w-md text-[14px] leading-[20px] font-sans text-white/60 font-normal">
            {t.accessibilityDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-[#731DFB] aspect-square rounded-[10px] flex flex-col items-center justify-center gap-6 relative group overflow-hidden">
                <span className="text-[64px] font-heading font-medium text-white relative z-10 transition-transform duration-700">Text</span>
                <span className="text-[10px] font-sans tracking-widest uppercase text-white/60 relative z-10 font-bold">Pass, AAA (7.08:1)</span>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.1)_0%,_transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </div>
            <div className="bg-[#000000] aspect-square rounded-[10px] border border-white/5 flex flex-col items-center justify-center gap-6 relative group overflow-hidden">
                <span className="text-[64px] font-heading font-medium text-[#9452FF] relative z-10 transition-transform duration-700">Text</span>
                <span className="text-[10px] font-sans tracking-widest uppercase text-white/60 relative z-10 font-bold">Pass, AA (4.91:1)</span>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(94,105,255,0.1)_0%,_transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </div>
            <div className="bg-white aspect-square rounded-[10px] border border-white/5 flex flex-col items-center justify-center gap-6 relative group overflow-hidden">
                <span className="text-[64px] font-heading font-medium text-[#731DFB] relative z-10 transition-transform duration-700">Text</span>
                <span className="text-[10px] font-sans tracking-widest uppercase text-black/40 relative z-10 font-bold">Pass, AA (6.16:1)</span>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(54,67,255,0.05)_0%,_transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </div>
        </div>

        <div className="mt-32">
          <h3 className="site-h3 mb-10">{language === 'zh' ? '暗色背景对比度 (WCAG)' : 'Dark Background Contrast (WCAG)'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { id: '8', ratio: '3.13:1', color: 'var(--topview-blue)', status: 'Fail (Small Text)', name: 'Purple 600' },
              { id: '7', ratio: '4.94:1', color: '#731DFB', status: 'Pass (AA)', name: 'Purple 500' },
              { id: '9', ratio: '4.91:1', color: '#9452FF', status: 'Pass (AA)', name: 'Purple 400' },
              { id: '4', ratio: '8.42:1', color: '#A873FF', status: 'Pass (AAA)', name: 'Purple 300' }
            ].map((item) => {
              const isFail = item.status.includes('Fail');
              const isRecommended = item.id === '4';
              return (
                <div
                  key={item.id}
                  className="bg-black aspect-square rounded-[10px] border border-white/5 flex flex-col items-center justify-center gap-6 relative group overflow-hidden"
                >
                  <div className="relative">
                    <span
                      className="text-[64px] font-heading font-medium transition-all duration-700 relative z-10"
                      style={{ color: item.color }}
                    >
                      Text
                    </span>
                    {isFail && (
                      <div className="absolute top-1/2 left-[-10%] w-[120%] h-[2px] bg-white/20 rotate-[-45deg] z-20 pointer-events-none"></div>
                    )}
                  </div>

                  <div className="flex flex-col items-center gap-1.5 relative z-10">
                    <span className={`text-[10px] font-sans tracking-widest uppercase relative z-10 font-bold ${isFail ? 'text-white/20' : 'text-white/60'}`}>
                      {item.status.toUpperCase()} ({item.ratio})
                    </span>
                    <div className="flex items-center gap-2">
                        <span className="text-[14px] font-heading font-bold text-white tracking-tight whitespace-nowrap">{item.name}</span>
                        <span className="text-[10px] font-mono text-white/50">{item.color}</span>
                    </div>
                  </div>

                  {isRecommended && (
                    <div className="absolute bottom-0 left-0 right-0 bg-[#731DFB] py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center z-20">
                      <span className="text-[10px] font-bold text-white uppercase tracking-widest">{t.bestPractice}</span>
                    </div>
                  )}

                  <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                      style={{ background: `radial-gradient(circle at center, ${item.color}15 0%, transparent 70%)` }}
                  ></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Colors;
