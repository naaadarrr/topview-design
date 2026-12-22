import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Language, translations } from '../../translations';
import './controls-specimens.css';
import './button-inventory.css';
import ComponentInstall from './ComponentInstall';

export const BUTTON_PROMPT = `Add a Topview button to this project. Read https://topview-design.vercel.app/md/buttons.md and copy https://raw.githubusercontent.com/naaadarrr/topview-design/main/registry/button.tsx and https://raw.githubusercontent.com/naaadarrr/topview-design/main/registry/button.css. Variants are primary, white, neutral, outline, ghost, danger, and link. All variants use Instrument Sans. An unsized primary is 39px tall. Sized primary heights are 28, 32, 36, 40, and 48. The 28px size uses padding 0 8px (--spacing-03), type 12px / 16px, and weight 500. The other sizes use padding 0 16px and type 16px / 600. Radius is 8px (--radius-02) except link, which uses --radius-01 (6px). Everyday primary actions use the white button: rgba(255, 255, 255, 0.86) with backdrop-filter: blur(12px) in dark mode, and #0A0A0A with #FFFFFF text in light mode. The brand purple fill #731DFB is only for a truly important, core conversion, or highest-priority action. Copy the html.light rules in registry/button.css. Do not invent a new variant, height, or radius.`;

export const ButtonInstall: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].buttonInventory;
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(BUTTON_PROMPT);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" className="prompt-copy" onClick={copy}>
      {copied ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
      {copied ? t.copiedCommand : t.copyCommand}
    </button>
  );
};

interface ButtonInventoryProps {
  language: Language;
}

const VARIANTS = [
  { id: 'cta-primary', className: 'product-cta cta-primary' },
  { id: 'cta-white', className: 'product-cta cta-white' },
  { id: 'neutral-board', className: 'product-button board-type neutral-board' },
  { id: 'outline-board', className: 'cancel-board' },
  { id: 'ghost-board', className: 'product-button board-type ghost-board' },
  { id: 'danger-board', className: 'product-button board-type danger-board' },
  { id: 'auth-link', className: 'product-button auth-link' },
];

const SIZE_ROWS = [
  { labelKey: 'ctrlXSmall' as const, heightClass: 'size-h28', measure: '28 / 8' },
  { labelKey: 'ctrlSmall' as const, heightClass: 'size-h32', measure: '32 / 8' },
  { labelKey: 'ctrlMedium' as const, heightClass: 'size-h36', measure: '36 / 8' },
  { labelKey: 'ctrlLarge' as const, heightClass: 'size-h40', measure: '40 / 8' },
  { labelKey: 'ctrlXLarge' as const, heightClass: 'size-h48', measure: '48 / 8' },
];

const ButtonInventory: React.FC<ButtonInventoryProps> = ({ language }) => {
  const t = translations[language].buttonInventory;

  return (
    <div className="buttonInventory" data-light-ready="">
      <p className="note mb-6 max-w-2xl">{t.usageNote}</p>
      <ComponentInstall language={language} item="button" />
      <div className="stage">
        <div className="controlsSpecimens inv-row">
          {VARIANTS.map((variant) => (
            <span className="inv-slot" key={variant.id} data-variant={variant.id}>
              <button type="button" className={variant.className}>Button</button>
            </span>
          ))}
        </div>
      </div>

      <div className="stage component-module-gap">
        <div className="button-group">
          <button type="button" className="product-button board-type neutral-board">Button</button>
          <button type="button" className="product-cta cta-white">Button</button>
        </div>
      </div>

      <div className="stage size-stage component-module-gap">
        <div className="size-rows">
          {SIZE_ROWS.map((row) => (
            <div className="size-row" key={row.heightClass}>
              <button type="button" className={`product-cta cta-primary ${row.heightClass}`}>
                Button
              </button>
              <div className={`size-dim ${row.heightClass}`}>
                <span className="size-dim-line" aria-hidden="true" />
                <span className="size-dim-label">{row.measure}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="size-table" role="table">
        <div className="size-table-head" role="row">
          <span role="columnheader">{t.controlHeightLabel}</span>
          <span role="columnheader">{t.sizeHeightCol}</span>
        </div>
        {SIZE_ROWS.map((row) => (
          <div className="size-table-row" role="row" key={`table-${row.heightClass}`}>
            <span role="cell">{t[row.labelKey]}</span>
            <span role="cell"><code>{row.measure}</code></span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ButtonInventory;
