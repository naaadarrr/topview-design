import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { ORIGIN } from '../../agent/sections';
import { Language } from '../../translations';
import './component-install.css';

/** Registry items that get an install block. Only Button in this first version. */
const INSTALL_COMMANDS: Record<string, string> = {
  button: 'npx shadcn add ' + ORIGIN + '/r/button.json',
};

const COPY = {
  en: {
    copy: 'Copy install command',
    copied: 'Copied',
  },
  zh: {
    copy: '复制安装命令',
    copied: '已复制',
  },
} as const;

const ComponentInstall: React.FC<{ language: Language; item: string }> = ({ language, item }) => {
  const command = INSTALL_COMMANDS[item];
  const t = COPY[language] ?? COPY.en;
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  if (!command) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="component-install fade-in">
      <div className="component-install-command">
        <code>{command}</code>
        <button
          type="button"
          className="component-install-copy"
          onClick={copy}
          aria-label={copied ? t.copied : t.copy}
          title={copied ? t.copied : t.copy}
        >
          {copied ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
        </button>
      </div>
      <span className="sr-only" aria-live="polite">{copied ? t.copied : ''}</span>
    </div>
  );
};

export default ComponentInstall;
