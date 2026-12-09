import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { LLMS_URL } from '../agent/sections';
import { TOPVIEW_PURPLE_SCALE } from '../constants';
import { Language, translations } from '../translations';
import './Components/button-inventory.css';
import './Components/controls-specimens.css';
import './start.css';

const RULES_PATH = '/agents/topview.md';

const PROPOSAL_PROMPT = `你在用 Topview 的规范。先读 ${LLMS_URL} 。只用里面点名的角色和组件。不新造颜色、尺寸、控件。`;

type CopiedTarget = 'prompt' | 'llms' | null;

const Start: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].overview;
  const copyLabel = translations[language].buttonInventory;
  const [copied, setCopied] = useState<CopiedTarget>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const timer = useRef<number | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointer = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setMenuOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const copyText = async (target: Exclude<CopiedTarget, null>, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(target);
      if (target === 'prompt') setMenuOpen(false);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(null), 1500);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="overview">
      <header className="overview-head">
        <div className="overview-head-row">
          <h1 className="overview-title">{t.title}</h1>
          <div className="overview-actions">
            <button type="button" className="overview-action" onClick={() => copyText('prompt', PROPOSAL_PROMPT)}>
              {copied === 'prompt' ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
              {copied === 'prompt' ? copyLabel.copiedCommand : copyLabel.copyCommand}
            </button>
            <div className="overview-more" ref={menuRef}>
              <button
                type="button"
                className="overview-action overview-action-more"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label={t.more}
                onClick={() => setMenuOpen((open) => !open)}
              >
                …
              </button>
              {menuOpen ? (
                <div className="overview-menu" role="menu">
                  <button type="button" role="menuitem" onClick={() => copyText('llms', LLMS_URL)}>
                    {copied === 'llms' ? copyLabel.copiedCommand : t.copyLlms}
                  </button>
                  <a role="menuitem" href={RULES_PATH} target="_blank" rel="noreferrer">
                    {t.viewMarkdown}
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        </div>
        <p className="overview-line text-white/70">{t.line}</p>
      </header>

      <div className="overview-cards">
        <a className="overview-card" href="#colors">
          <div className="overview-specimen" aria-hidden="true">
            <span className="overview-scale">
              {TOPVIEW_PURPLE_SCALE.map((swatch) => (
                <span key={swatch.hex} style={{ backgroundColor: swatch.hex }} />
              ))}
            </span>
          </div>
          <div className="overview-card-copy">
            <h2 className="site-h3">{t.foundations}</h2>
            <p>{t.foundationsBody}</p>
          </div>
        </a>
        <a className="overview-card" href="#components-controls">
          <div className="overview-specimen buttonInventory controlsSpecimens" aria-hidden="true">
            <span className="overview-controls">
              <span className="product-cta cta-primary">Button</span>
              <span className="login-input">Email</span>
            </span>
          </div>
          <div className="overview-card-copy">
            <h2 className="site-h3">{t.components}</h2>
            <p>{t.componentsBody}</p>
          </div>
        </a>
      </div>
    </div>
  );
};

export default Start;
