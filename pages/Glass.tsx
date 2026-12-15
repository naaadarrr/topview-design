import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Language, translations } from '../translations';
import GlassSpecimens from './Components/Glass';
import './Components/button-inventory.css';

const GLASS_PROMPT = `Add Topview glass to this project. Read https://raw.githubusercontent.com/naaadarrr/topview-design/main/registry/material.css and the --material-frost-* tokens in index.css. Pick one tier: .material-frost-thin for small controls over images or media, .material-frost for cards (the default), .material-frost-thick for floating panels that must keep text readable. Do not use a tier on a Modal, Dialog, menu, or Popover. Do not invent a new glass.`;
const GlassPrompt: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].buttonInventory;
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(GLASS_PROMPT);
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

const Glass: React.FC<{ language: Language }> = ({ language }) => (
  <div className="docs-prompt-page max-w-full text-white pb-40">
    <section id="glass" className="fade-in scroll-mt-8 button-page-intro">
      <div className="docs-page-head">
        <h1 className="site-h1">{translations[language].components.glass}</h1>
      </div>
      <GlassPrompt language={language} />
    </section>
    <GlassSpecimens language={language} />
  </div>
);

export default Glass;
