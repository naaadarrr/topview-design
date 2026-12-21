'use client';

import { Loader2, Music, Pause, Play, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLocale } from '@/hooks/useLocale';
import { TransModule } from '@/types/locale';
import { useBoardAudioPreview } from '../../../../BoardAudioPreview/context';
import type { BoardAudioSource } from '../../../../BoardAudioPreview/controller';

export type { BoardAudioSource } from '../../../../BoardAudioPreview/controller';

/** Quick listening for ToolPanel input assets; the Board gallery keeps its own presentation. */
export function BoardAudioPreview({ source }: { source: BoardAudioSource }) {
  const { t } = useLocale([
    TransModule.BoardToolPanel,
    TransModule.BoardTaskAssets,
    TransModule.BoardClipEdit
  ]);
  const { controller, snapshot } = useBoardAudioPreview(source);
  const playing = snapshot.status === 'playing';
  const loading = snapshot.status === 'loading';
  const failed = snapshot.status === 'error';
  const label = failed
    ? t('failed.retry', TransModule.BoardTaskAssets)
    : t(playing || loading ? 'pause' : 'play', TransModule.BoardClipEdit);
  return (
    <div className='board-ui-scope relative flex h-24 min-w-0 items-center justify-center bg-panel-tab-active/50 text-panel-foreground'>
      <button
        type='button'
        data-asset-action
        draggable={false}
        disabled={!source.url}
        aria-label={`${label} ${source.name}`}
        aria-busy={loading}
        aria-pressed={playing || loading}
        title={failed ? `${t('avatar.previewFailed')} · ${label}` : label}
        className={cn(
          'group/preview relative z-10 flex size-10 items-center justify-center rounded-full text-panel-foreground transition-colors group-hover/asset:bg-black/50 focus-visible:bg-black/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-panel-foreground disabled:opacity-40 [@media(hover:none)]:bg-black/50',
          (playing || loading || failed) && 'bg-black/50'
        )}
        onPointerDown={(event) => event.stopPropagation()}
        onMouseDown={(event) => event.stopPropagation()}
        onKeyDown={(event) => event.stopPropagation()}
        onDragStart={(event) => {
          event.preventDefault();
          event.stopPropagation();
        }}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void controller.toggle(source);
        }}
      >
        {loading ? (
          <Loader2 className='size-4 animate-spin motion-reduce:animate-none' />
        ) : failed ? (
          <RefreshCw className='size-4' />
        ) : playing ? (
          <Pause
            className='size-4'
            fill='currentColor'
            strokeWidth={0}
          />
        ) : (
          <>
            <Music
              aria-hidden='true'
              className='pointer-events-none size-8 text-panel-muted-foreground group-hover/asset:hidden group-focus-visible/preview:hidden [@media(hover:none)]:hidden'
            />
            <Play
              aria-hidden='true'
              className='ml-0.5 hidden size-4 group-hover/asset:block group-focus-visible/preview:block [@media(hover:none)]:block'
              fill='currentColor'
              strokeWidth={0}
            />
          </>
        )}
      </button>
      {failed && (
        <span
          role='status'
          className='sr-only'
        >
          {t('avatar.previewFailed')}
        </span>
      )}
    </div>
  );
}
