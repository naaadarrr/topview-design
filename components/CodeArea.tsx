import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import '../pages/Components/button-inventory.css';
import './code-area.css';

interface CodeAreaProps {
  /** The command or snippet shown in the box and written to the clipboard. */
  code: string;
  copyLabel?: string;
  copiedLabel?: string;
}

/** A single-line command in a rounded code box, with a copy action inside on the right. */
const CodeArea: React.FC<CodeAreaProps> = ({ code, copyLabel = 'Copy', copiedLabel = 'Copied' }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code-area">
      <pre className="code-area-box"><code>{code}</code></pre>
      <button type="button" className="prompt-copy code-area-copy" onClick={copy}>
        <span key={copied ? 'check' : 'copy'} className="copy-mark code-area-copy-icon" aria-hidden="true">
          {copied ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
        </span>
        <span aria-live="polite">{copied ? copiedLabel : copyLabel}</span>
      </button>
    </div>
  );
};

export default CodeArea;
