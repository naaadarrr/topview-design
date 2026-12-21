import React from 'react';
import { TopviewWordmark } from './SiteThemeToggle';

type SiteBrandLockupProps = {
  brandLine: 'topview' | 'juhuo';
  onClick: () => void;
};

const SiteBrandLockup: React.FC<SiteBrandLockupProps> = ({ brandLine, onClick }) => (
  <div
    className="flex items-center justify-self-start cursor-pointer gap-3 min-w-0"
    onClick={onClick}
  >
    {brandLine === 'juhuo' ? (
      <>
        <img src="/juhuo/logo.png" alt="Juhuo" className="h-8 w-8 rounded-lg object-contain" />
        <span className="text-lg font-heading tracking-tight">Juhuo</span>
      </>
    ) : (
      <>
        <TopviewWordmark />
        <span className="site-header-product" aria-label="design system">
          {'design system'.split('').map((ch, i, chars) => (
            <span
              key={i}
              aria-hidden="true"
              style={{
                fontWeight: Math.round(400 + (300 * i) / (chars.length - 1)),
                fontVariationSettings: `'wght' ${Math.round(400 + (300 * i) / (chars.length - 1))}`,
              }}
            >
              {ch === ' ' ? '\u00a0' : ch}
            </span>
          ))}
        </span>
      </>
    )}
  </div>
);

export default SiteBrandLockup;
