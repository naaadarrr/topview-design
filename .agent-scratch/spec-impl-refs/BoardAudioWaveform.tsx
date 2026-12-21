'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AudioLines, Loader2 } from 'lucide-react';
import { loadPeaks } from './loadPeaks';
import { cn } from '@/lib/utils';
import {
  isBoardMediaDragging,
  subscribeBoardAssetDragSettle
} from '../../../../BoardWorkspace/components/Gallery/components/TaskAssets/helpers/boardAssetDrag';

/** Shared Board-only audio envelope for previews and time-range selection.
 * Keeps decoding/cache shared across Gallery and ToolPanel; not a site-wide player.
 */
export function BoardAudioWaveform({
  src,
  progress = 0,
  selection,
  className = ''
}: {
  src?: string | null;
  progress?: number;
  selection?: { start: number; end: number };
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const clipId = useId().replace(/:/g, '');
  const [result, setResult] = useState<{
    src: string;
    peaks: number[] | null;
  } | null>(null);
  useEffect(() => {
    if (!src) return;
    let disposed = false;
    let started = false;
    let dragSettled = false;
    let pending: { src: string; peaks: number[] | null } | null = null;
    const publish = (next: { src: string; peaks: number[] | null }) => {
      if (disposed) return;
      if (!dragSettled && isBoardMediaDragging()) {
        pending = next;
        return;
      }
      setResult(next);
    };
    const begin = () => {
      if (disposed || started) return;
      started = true;
      observer.disconnect();
      loadPeaks(src).then(
        (peaks) => publish({ src, peaks }),
        () => publish({ src, peaks: null })
      );
    };
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      if (isBoardMediaDragging()) return;
      begin();
    });
    if (rootRef.current) observer.observe(rootRef.current);
    const unsub = subscribeBoardAssetDragSettle(() => {
      if (disposed) return;
      dragSettled = true;
      if (pending) {
        setResult(pending);
        pending = null;
      }
      if (started) return;
      const el = rootRef.current;
      if (!el) return;
      const bounds = el
        .closest('.board-gallery-scroller')
        ?.getBoundingClientRect();
      const rect = el.getBoundingClientRect();
      const top = bounds?.top ?? 0;
      const bottom = bounds?.bottom ?? window.innerHeight;
      if (rect.width <= 0 || rect.bottom <= top || rect.top >= bottom) return;
      begin();
    });
    return () => {
      disposed = true;
      observer.disconnect();
      unsub();
    };
  }, [src]);
  const current = result?.src === src ? result : null;
  const peaks = current?.peaks;
  const bars = useMemo(
    () =>
      peaks?.map((peak, index) => (
        <rect
          key={index}
          x={index * 4}
          y={80 - Math.max(1, peak * 76)}
          width={2}
          height={Math.max(2, peak * 152)}
          rx={1}
        />
      )),
    [peaks]
  );
  const highlightStart = Math.max(0, Math.min(1, selection?.start ?? 0));
  const highlightEnd = Math.max(
    highlightStart,
    Math.min(1, selection?.end ?? progress)
  );
  return (
    <div
      ref={rootRef}
      aria-hidden='true'
      className={cn('relative flex items-center justify-center', className)}
    >
      {peaks?.length ? (
        <svg
          viewBox='0 0 960 160'
          preserveAspectRatio='none'
          className='h-full w-full'
          data-waveform='decoded'
        >
          <defs>
            <clipPath id={clipId}>
              <rect
                x={highlightStart * 960}
                width={(highlightEnd - highlightStart) * 960}
                height={160}
              />
            </clipPath>
          </defs>
          <g
            className='text-white/25'
            fill='currentColor'
          >
            {bars}
          </g>
          <g
            clipPath={`url(#${clipId})`}
            className='text-slider-range'
            fill='currentColor'
          >
            {bars}
          </g>
        </svg>
      ) : current || !src ? (
        <AudioLines className='size-6 text-white/25' />
      ) : (
        <Loader2 className='size-5 animate-spin text-white/25 motion-reduce:animate-none' />
      )}
    </div>
  );
}
