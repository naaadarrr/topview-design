import './skeleton.css';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

export interface SkeletonProps {
  /** While true, the children are laid out unseen and a skeleton is drawn over exactly their space. */
  loading: boolean;
  /** Read to screen readers while loading. */
  label?: string;
  /** The real content. Render sample content while loading so the skeleton takes its shape. */
  children: ReactNode;
  className?: string;
}

interface Bar {
  left: number;
  top: number;
  width: number;
  height: number;
  /** CSS border-radius for a block. Text bars leave it out and use the skeleton radius. */
  radius?: string;
}

/** Leaves drawn as one block: media, controls, and anything marked data-tv-skeleton-block. */
const BLOCK_SELECTOR =
  'img, picture, svg, canvas, video, iframe, input, select, textarea, button, [data-tv-skeleton-block]';

function measure(root: HTMLElement): Bar[] {
  const origin = root.getBoundingClientRect();
  const bars: Bar[] = [];
  const range = document.createRange();

  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!node.textContent?.trim()) return;
      range.selectNodeContents(node);
      const fontSize = node.parentElement ? parseFloat(getComputedStyle(node.parentElement).fontSize) : 0;
      // One rect per line of text, so wrapped text draws one bar per line. The bar is the band between a
      // line's ascender and descender, centered in the line box.
      for (const rect of Array.from(range.getClientRects())) {
        if (rect.width < 1 || rect.height < 1) continue;
        const height = fontSize > 0 ? Math.min(rect.height, Math.round(fontSize * 0.95)) : rect.height;
        bars.push({
          left: rect.left - origin.left,
          top: rect.top - origin.top + (rect.height - height) / 2,
          width: rect.width,
          height,
        });
      }
      return;
    }
    if (!(node instanceof HTMLElement || node instanceof SVGElement)) return;
    if (node.matches(BLOCK_SELECTOR)) {
      const rect = node.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      const radius = getComputedStyle(node).borderRadius;
      bars.push({
        left: rect.left - origin.left,
        top: rect.top - origin.top,
        width: rect.width,
        height: rect.height,
        radius: radius && radius !== '0px' ? radius : undefined,
      });
      return;
    }
    node.childNodes.forEach(walk);
  };

  root.childNodes.forEach(walk);
  return bars;
}

function sameBars(a: Bar[], b: Bar[]) {
  if (a.length !== b.length) return false;
  return a.every((bar, i) => {
    const other = b[i];
    return (
      Math.abs(bar.left - other.left) < 0.5 &&
      Math.abs(bar.top - other.top) < 0.5 &&
      Math.abs(bar.width - other.width) < 0.5 &&
      Math.abs(bar.height - other.height) < 0.5 &&
      bar.radius === other.radius
    );
  });
}

export function Skeleton({ loading, label, children, className }: SkeletonProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [bars, setBars] = useState<Bar[]>([]);
  const [span, setSpan] = useState(0);

  const update = useCallback(() => {
    const root = contentRef.current;
    if (!root) return;
    const next = measure(root);
    setBars((current) => (sameBars(current, next) ? current : next));
    setSpan(Math.round(root.getBoundingClientRect().width));
  }, []);

  // Measured before the first paint, so a skeleton never shows an empty frame.
  useLayoutEffect(() => {
    if (loading) update();
  }, [loading, children, update]);

  // Layout moves (resize, font load, wrapping): draw the bars again.
  useEffect(() => {
    const root = contentRef.current;
    if (!loading || !root) return;
    const observer = new ResizeObserver(update);
    observer.observe(root);
    root.querySelectorAll('*').forEach((el) => observer.observe(el));
    document.fonts?.ready.then(update);
    return () => observer.disconnect();
  }, [loading, children, update]);

  return (
    <div
      className={['tv-skeleton', className].filter(Boolean).join(' ')}
      data-tv-skeleton-state={loading ? 'loading' : 'ready'}
      aria-busy={loading}
    >
      {loading && label ? <span className="tv-skeleton-status">{label}</span> : null}
      <div className="tv-skeleton-content" ref={contentRef} aria-hidden={loading || undefined} inert={loading}>
        {children}
      </div>
      {loading ? (
        <div
          className="tv-skeleton-layer"
          aria-hidden="true"
          style={{ '--tv-skeleton-span': span + 'px' } as CSSProperties}
        >
          {bars.map((bar, index) => (
            <span
              key={index}
              className="tv-skeleton-bar"
              data-tv-skeleton-shape={bar.radius ? 'block' : 'text'}
              style={
                {
                  left: bar.left,
                  top: bar.top,
                  width: bar.width,
                  height: bar.height,
                  borderRadius: bar.radius,
                  '--tv-skeleton-left': bar.left + 'px',
                } as CSSProperties
              }
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
