import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { ORIGIN } from '../../agent/sections';
import { Language } from '../../translations';
import './component-install.css';

const TOKENS_URL = ORIGIN + '/tokens/tokens.css';

type InstallEntry = {
  command: string;
  usage: string;
};

/** Registry items that get an install block. Only Button in this first version. */
const INSTALL: Record<string, InstallEntry> = {
  button: {
    command: 'npx shadcn add ' + ORIGIN + '/r/button.json',
    usage: [
      'import { Button } from "@/components/ui/button"',
      '',
      '<Button variant="white">Button</Button>',
      '<Button size="xs">Button</Button>',
    ].join('\n'),
  },
};

const COPY = {
  en: {
    label: 'Install component',
    copy: 'Copy install command',
    copied: 'Copied',
    tokensBefore: 'Your project needs the spec token file ',
    tokensLink: 'tokens.css',
    tokensAfter: '.',
  },
  zh: {
    label: '安装组件',
    copy: '复制安装命令',
    copied: '已复制',
    tokensBefore: '你的项目需要规范的 token 文件 ',
    tokensLink: 'tokens.css',
    tokensAfter: '。',
  },
} as const;

const ComponentInstall: React.FC<{ language: Language; item: string }> = ({ language, item }) => {
  const entry = INSTALL[item];
  const t = COPY[language] ?? COPY.en;
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  if (!entry) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(entry.command);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="component-install fade-in" aria-label={t.label}>
      <p className="component-install-label">{t.label}</p>
      <div className="component-install-command">
        <code>{entry.command}</code>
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
      <pre className="component-install-usage"><code>{entry.usage}</code></pre>
      <p className="component-install-note">
        {t.tokensBefore}
        <a href={TOKENS_URL} target="_blank" rel="noreferrer">{t.tokensLink}</a>
        {t.tokensAfter}
      </p>
      <span className="sr-only" aria-live="polite">{copied ? t.copied : ''}</span>
    </section>
  );
};

export default ComponentInstall;
