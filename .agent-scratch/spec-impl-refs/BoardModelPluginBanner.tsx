'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, X } from 'lucide-react';
import { AiFillOpenAI } from 'react-icons/ai';
import { SiClaude } from 'react-icons/si';
import { TOPVIEW_CODEX_PLUGIN_URL } from '@/constants/codexPlugin';
import { useLocale } from '@/hooks/useLocale';
import { TransModule } from '@/types/locale';
import {
  PANEL_PLUGIN_PROMO_SURFACE_CLASS,
  PANEL_PLUGIN_PROMO_LINK_CLASS,
  PANEL_PLUGIN_PROMO_ICON_CLASS,
  PANEL_PLUGIN_PROMO_CLAUDE_ICON_CLASS,
  PANEL_PLUGIN_PROMO_DISMISS_CLASS
} from '../../constants/panelOverlay';

const DISMISSED_KEYS = {
  'Topview T1': 'board-model-plugin-banner-dismissed-v1-topview-t1',
  'GPT Image 2.5': 'board-model-plugin-banner-dismissed-v1-gpt-image-2.5'
} as const;
type PromoModel = keyof typeof DISMISSED_KEYS;
const dismissedInSession = new Set<PromoModel>();

/** Plugin promo for Topview T1 and GPT Image 2.5. Each model keeps its own dismissal. */
export function BoardModelPluginBanner({ modelId }: { modelId?: string }) {
  const isGptImage25 = /^gpt-image-2\.5(?:-|$)/.test(modelId ?? '');
  const isTopviewT1 = /^topview-t1(?:-|$)/.test(modelId ?? '');
  // useLocale 只在首次渲染锁定 namespace，模型切换后不能改入参，所以两个模块分别订阅。
  const videoLocale = useLocale(TransModule.BoardAIVideo);
  const imageLocale = useLocale(TransModule.BoardAIImage);
  const { t } = isGptImage25 ? imageLocale : videoLocale;
  const [dismissedModels, setDismissedModels] = useState<Record<
    PromoModel,
    boolean
  > | null>(null);

  useEffect(() => {
    const syncVisibility = () => {
      const isDismissed = (model: PromoModel) => {
        if (dismissedInSession.has(model)) return true;
        try {
          return localStorage.getItem(DISMISSED_KEYS[model]) === '1';
        } catch {
          return false;
        }
      };
      setDismissedModels({
        'Topview T1': isDismissed('Topview T1'),
        'GPT Image 2.5': isDismissed('GPT Image 2.5')
      });
    };
    syncVisibility();
    window.addEventListener('storage', syncVisibility);
    return () => window.removeEventListener('storage', syncVisibility);
  }, []);

  const model: PromoModel | null = isTopviewT1
    ? 'Topview T1'
    : isGptImage25
      ? 'GPT Image 2.5'
      : null;
  if (!model || !dismissedModels || dismissedModels[model]) return null;

  const dismiss = () => {
    dismissedInSession.add(model);
    setDismissedModels((previous) =>
      previous ? { ...previous, [model]: true } : previous
    );
    try {
      localStorage.setItem(DISMISSED_KEYS[model], '1');
    } catch {
      // Storage can be blocked; keep the banner dismissed for this session.
    }
  };

  return (
    <div className={PANEL_PLUGIN_PROMO_SURFACE_CLASS}>
      <a
        href={TOPVIEW_CODEX_PLUGIN_URL}
        target='_blank'
        rel='noopener noreferrer'
        className={PANEL_PLUGIN_PROMO_LINK_CLASS}
      >
        <span className='flex shrink-0 items-center gap-1'>
          <span className={PANEL_PLUGIN_PROMO_ICON_CLASS}>
            <AiFillOpenAI
              aria-hidden='true'
              className='size-3.5 transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110'
            />
          </span>
          <span className={PANEL_PLUGIN_PROMO_CLAUDE_ICON_CLASS}>
            <SiClaude
              aria-hidden='true'
              className='size-3 transition-transform duration-200 group-hover:rotate-6 group-hover:scale-110'
            />
          </span>
          <span className='flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white'>
            <Image
              src='/images/sidebar/hermes.webp'
              alt=''
              width={153}
              height={155}
              aria-hidden
              className='size-4 object-contain transition-transform duration-200 group-hover:rotate-6 group-hover:scale-110'
            />
          </span>
        </span>
        <span className='min-w-0 truncate'>
          {isGptImage25
            ? imageLocale.calc(
                'modelPluginPromo.offer',
                TransModule.BoardAIImage,
                { model: 'GPT Image 2.5' }
              )
            : videoLocale.t('modelPluginPromo.offer', TransModule.BoardAIVideo)}
        </span>
        <ArrowUpRight
          aria-hidden='true'
          className='size-3.5 shrink-0'
        />
      </a>
      <button
        type='button'
        onClick={dismiss}
        aria-label={t('modelPluginPromo.dismiss')}
        className={PANEL_PLUGIN_PROMO_DISMISS_CLASS}
      >
        <X
          aria-hidden='true'
          className='size-3.5'
        />
      </button>
    </div>
  );
}
