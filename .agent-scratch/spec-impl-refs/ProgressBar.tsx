import { type FC, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { useLocale } from '@/hooks/useLocale';
import { TransModule } from '@/types/locale';
import type {
  PreproductionPhase,
  Episode
} from '@/app/drama-studio/types/microDrama';

export interface ProgressBarProps {
  phase: PreproductionPhase;
  episodes: Episode[];
  onStepClick?: (phase: PreproductionPhase) => void;
}

interface StepDef {
  phase: PreproductionPhase;
  label: string;
}

const PHASE_ORDER: PreproductionPhase[] = [
  'init',
  'parsing',
  'outline',
  'beat_sheet',
  'style',
  'design',
  'test_shot',
  'ready'
];

export const ProgressBar: FC<ProgressBarProps> = ({
  phase,
  episodes,
  onStepClick
}) => {
  const { t, calc, updateFlag } = useLocale(TransModule.DramaStudio);
  const currentIndex = PHASE_ORDER.indexOf(phase);

  const steps: StepDef[] = useMemo(() => {
    const beatSheetDone = episodes.filter((e) => e.status !== 'draft').length;
    const beatSheetTotal = episodes.length;
    const beatLabel =
      beatSheetTotal > 0
        ? calc(
            'components.progressBar.beatSheetProgress',
            TransModule.DramaStudio,
            {
              done: beatSheetDone,
              total: beatSheetTotal
            }
          )
        : t('components.progressBar.beatSheet');

    return [
      { phase: 'parsing', label: t('components.progressBar.parsing') },
      { phase: 'outline', label: t('components.progressBar.outline') },
      { phase: 'beat_sheet', label: beatLabel },
      { phase: 'style', label: t('components.progressBar.style') },
      { phase: 'design', label: t('components.progressBar.design') },
      { phase: 'test_shot', label: t('components.progressBar.testShot') }
    ];
  }, [episodes, updateFlag]);

  const getStatus = (stepPhase: PreproductionPhase) => {
    const stepIndex = PHASE_ORDER.indexOf(stepPhase);
    if (stepIndex < currentIndex) return 'done';
    if (stepIndex === currentIndex) return 'current';
    return 'pending';
  };

  return (
    <div className='flex items-center h-[var(--header-height)] px-5 shrink-0 border-b border-[var(--ai-border)] bg-[var(--ai-bg)] overflow-x-auto'>
      {steps.map((step, i) => {
        const status = getStatus(step.phase);
        return (
          <div
            key={step.phase}
            className='flex items-center cursor-pointer transition-opacity duration-150 hover:opacity-[0.85]'
            onClick={() => onStepClick?.(step.phase)}
          >
            {i > 0 && (
              <div
                className={cn(
                  'w-6 h-px shrink-0',
                  status === 'pending'
                    ? 'bg-[rgba(255,255,255,0.1)]'
                    : 'bg-[rgba(255,255,255,0.3)]'
                )}
              />
            )}
            <div className='flex items-center gap-1.5 px-2.5 py-1 rounded-full whitespace-nowrap transition-all duration-150'>
              <span
                className={cn(
                  'w-2 h-2 rounded-full shrink-0 transition-all duration-150',
                  status === 'done' && 'bg-[rgba(255,255,255,0.85)]',
                  status === 'current' &&
                    'bg-[rgba(255,255,255,0.85)] shadow-[0_0_0_3px_rgba(255,255,255,0.15)]',
                  status === 'pending' &&
                    'bg-transparent border-[1.5px] border-[rgba(255,255,255,0.25)]'
                )}
              />
              <span
                className={cn(
                  'text-xs font-medium leading-none',
                  status === 'done' && 'text-[var(--ai-text-primary)]',
                  status === 'current' && 'text-[var(--ai-text-primary)]',
                  status === 'pending' && 'text-[var(--ai-text-muted)]'
                )}
              >
                {step.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
