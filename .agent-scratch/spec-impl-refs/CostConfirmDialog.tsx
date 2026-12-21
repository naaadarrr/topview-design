import { useEffect, useRef, useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { Coins, ImagePlus, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ImageModelOption } from '../../services/image';
import { switchImageModel } from '../../services/image';
import { trackEvent } from '@/app/drama-studio/_shared/lib/analytics';

interface CostItem {
  entityName: string;
  entityType: string;
  creditsPerImage: number;
}

interface CostConfirmDialogProps {
  items: CostItem[];
  models: ImageModelOption[];
  selectedModelId: string;
  balance: number;
  labels: CostConfirmDialogLabels;
  onConfirm: (modelId: string) => void;
  onCancel: () => void;
}

function CostConfirmDialogInner({
  items,
  models,
  selectedModelId,
  balance,
  labels,
  onConfirm,
  onCancel
}: CostConfirmDialogProps) {
  const confirmRef = useRef<HTMLButtonElement>(null);
  const [modelId, setModelId] = useState(selectedModelId);

  const activeModel = models.find((m) => m.id === modelId) ?? models[0];
  const unitCost = activeModel.creditsPerImage;
  const originUnitCost =
    activeModel.originCreditsPerImage != null &&
    activeModel.originCreditsPerImage > unitCost
      ? activeModel.originCreditsPerImage
      : undefined;
  const totalCost = Math.round(items.length * unitCost * 1e8) / 1e8;
  const originTotalCost =
    originUnitCost == null
      ? undefined
      : Math.round(items.length * originUnitCost * 1e8) / 1e8;
  const canAfford = balance >= totalCost - 0.001;

  const fmt = (n: number) => parseFloat(n.toPrecision(12));

  useEffect(() => {
    confirmRef.current?.focus();
  }, []);

  const handleKey = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    },
    [onCancel]
  );

  return createPortal(
    <>
      <style>{`
        @keyframes igdOverlayIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes igdDialogIn { from { opacity: 0; transform: scale(0.95) translateY(6px) } to { opacity: 1; transform: scale(1) translateY(0) } }
        .igd-model-select option { background: #2a2a2a; color: #ddd }
      `}</style>
      <div
        className='fixed inset-0 z-[9999] flex items-center justify-center bg-[rgba(0,0,0,0.55)] backdrop-blur-[6px]'
        style={{ animation: 'igdOverlayIn 0.18s ease-out' }}
        onMouseDown={onCancel}
        onKeyDown={handleKey}
      >
        <div
          className='w-[400px] max-w-[calc(100vw-48px)] rounded-[14px] bg-[rgba(38,38,38,0.92)] border border-[rgba(255,255,255,0.08)] backdrop-blur-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(255,255,255,0.04)] overflow-hidden'
          style={{
            animation: 'igdDialogIn 0.22s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
          role='alertdialog'
          aria-modal='true'
          aria-label={labels.ariaConfirmCost}
          onMouseDown={(e) => e.stopPropagation()}
        >
          <div className='px-6 pt-6 pb-5 flex flex-col gap-3.5'>
            <div className='flex items-center gap-2.5'>
              <ImagePlus
                size={18}
                className='shrink-0 text-[#6c8cff]'
              />
              <span className='text-[15px] font-semibold text-[rgba(255,255,255,0.92)] leading-[1.4]'>
                {labels.title}
              </span>
            </div>

            <div className='flex flex-col gap-2 px-3.5 py-3 bg-[rgba(0,0,0,0.2)] border border-[rgba(255,255,255,0.04)] rounded-[10px]'>
              <div className='flex items-center justify-between text-[13px]'>
                <span className='text-[rgba(255,255,255,0.5)]'>
                  {labels.model}
                </span>
                <div className='relative inline-flex items-center'>
                  <select
                    className='igd-model-select appearance-none py-1 pl-2.5 pr-6 text-xs font-medium text-[rgba(255,255,255,0.85)] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-[6px] cursor-pointer outline-none font-[inherit] transition-all duration-150 hover:bg-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.18)] focus:border-[rgba(108,140,255,0.4)]'
                    value={modelId}
                    aria-label={labels.ariaSelectModel}
                    onChange={(e) => {
                      setModelId(e.target.value);
                      switchImageModel(e.target.value);
                    }}
                  >
                    {models.map((m) => (
                      <option
                        key={m.id}
                        value={m.id}
                      >
                        {labels.modelOption(m.label, m.creditsPerImage)}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={12}
                    className='absolute right-1.5 pointer-events-none text-[rgba(255,255,255,0.35)]'
                  />
                </div>
              </div>
              <div className='flex items-center justify-between text-[13px]'>
                <span className='text-[rgba(255,255,255,0.5)]'>
                  {labels.quantity}
                </span>
                <span className='text-[rgba(255,255,255,0.85)] font-medium'>
                  {labels.imageCount(items.length)}
                </span>
              </div>
              <div className='h-px bg-[rgba(255,255,255,0.06)] my-0.5' />
              <div className='flex items-center justify-between text-[13px]'>
                <span className='text-[rgba(255,255,255,0.5)]'>
                  {labels.unitPrice}
                </span>
                <span className='text-[rgba(255,255,255,0.85)] font-medium'>
                  {labels.creditsAmount(fmt(unitCost))}
                </span>
              </div>
              <div className='flex items-center justify-between text-[13px] pt-1'>
                <span className='text-[rgba(255,255,255,0.5)]'>
                  {labels.total}
                </span>
                <span className='inline-flex items-center gap-[5px] text-[15px] font-semibold text-[#6c8cff]'>
                  <Coins size={14} />
                  {originTotalCost != null && (
                    <span className='text-xs font-medium text-[rgba(255,255,255,0.35)] line-through'>
                      {labels.creditsAmount(fmt(originTotalCost))}
                    </span>
                  )}
                  {labels.creditsAmount(fmt(totalCost))}
                </span>
              </div>
            </div>

            <div className='flex items-center justify-between text-xs text-[rgba(255,255,255,0.45)]'>
              <span>{labels.currentBalance}</span>
              <span
                className={
                  canAfford
                    ? 'text-[rgba(255,255,255,0.75)] font-medium'
                    : 'text-[#ef4444] font-semibold'
                }
              >
                {labels.creditsAmount(fmt(balance))}
              </span>
            </div>

            {!canAfford && (
              <div className='py-2 px-3 text-xs text-[#f0a030] bg-[rgba(240,160,48,0.08)] border border-[rgba(240,160,48,0.15)] rounded-lg'>
                {labels.insufficientBalance}
              </div>
            )}

            {items.length <= 6 && (
              <div className='flex flex-wrap gap-1.5'>
                {items.map((item, i) => (
                  <span
                    key={i}
                    className='inline-flex py-[3px] px-2.5 text-[11px] font-medium text-[rgba(255,255,255,0.7)] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.04)] rounded-xl'
                  >
                    {item.entityName}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className='flex justify-end gap-2 px-5 pb-4 pt-3'>
            <button
              type='button'
              className='h-8 px-4 rounded-lg text-[13px] font-medium cursor-pointer border-none transition-all duration-150 bg-[rgba(255,255,255,0.06)] text-[rgba(255,255,255,0.65)] hover:bg-[rgba(255,255,255,0.1)] hover:text-[rgba(255,255,255,0.85)]'
              onClick={() => {
                trackEvent('project.batch_generate_cancel_click', {
                  location: 'project.image_cost_confirm_dialog',
                  entity_type: items.map((item) => item.entityType).join('|'),
                  image_count: items.length
                });
                onCancel();
              }}
            >
              {labels.cancel}
            </button>
            <button
              ref={confirmRef}
              type='button'
              className={cn(
                'h-8 px-4 rounded-lg text-[13px] font-medium cursor-pointer border-none transition-all duration-150 inline-flex items-center gap-1.5 bg-[rgba(108,140,255,0.18)] text-[#8cacff]',
                canAfford
                  ? 'hover:bg-[rgba(108,140,255,0.3)] hover:text-[#a0c0ff]'
                  : 'opacity-40 cursor-not-allowed'
              )}
              onClick={() => {
                trackEvent('project.batch_generate_confirm_click', {
                  location: 'project.image_cost_confirm_dialog',
                  entity_type: items.map((item) => item.entityType).join('|'),
                  image_count: items.length,
                  model_id: modelId,
                  unit_cost: fmt(unitCost),
                  total_cost: fmt(totalCost),
                  balance: fmt(balance),
                  can_afford: canAfford
                });
                onConfirm(modelId);
              }}
              disabled={!canAfford}
            >
              <Coins size={13} />
              {labels.confirm(fmt(totalCost))}
            </button>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}

export interface CostConfirmDialogLabels {
  ariaConfirmCost: string;
  title: string;
  model: string;
  quantity: string;
  unitPrice: string;
  total: string;
  currentBalance: string;
  insufficientBalance: string;
  cancel: string;
  ariaSelectModel: string;
  modelOption: (label: string, credits: number) => string;
  imageCount: (count: number) => string;
  confirm: (totalCredits: number) => string;
  creditsAmount: (amount: number) => string;
}

const DEFAULT_COST_CONFIRM_LABELS: CostConfirmDialogLabels = {
  ariaConfirmCost: 'Confirm image generation cost',
  title: 'Confirm Image Generation',
  model: 'Model',
  quantity: 'Quantity',
  unitPrice: 'Unit Price',
  total: 'Total',
  currentBalance: 'Current Balance',
  insufficientBalance: 'Insufficient balance. Please recharge first.',
  cancel: 'Cancel',
  ariaSelectModel: 'Select image generation model',
  modelOption: (label, credits) => `${label} (${credits} credits/image)`,
  imageCount: (count) => `${count} image${count === 1 ? '' : 's'}`,
  confirm: (totalCredits) => `Confirm (${totalCredits} credits)`,
  creditsAmount: (amount) => `${amount} credits`
};

export interface ShowCostConfirmOptions {
  items: CostItem[];
  models: ImageModelOption[];
  selectedModelId: string;
  balance: number;
  labels?: CostConfirmDialogLabels;
}

export interface CostConfirmResult {
  confirmed: boolean;
  modelId: string;
}

export function showCostConfirm(
  options: ShowCostConfirmOptions
): Promise<CostConfirmResult> {
  return new Promise((resolve) => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);

    const cleanup = () => {
      root.unmount();
      container.remove();
    };

    root.render(
      <CostConfirmDialogInner
        {...options}
        labels={options.labels ?? DEFAULT_COST_CONFIRM_LABELS}
        onConfirm={(modelId: string) => {
          cleanup();
          resolve({ confirmed: true, modelId });
        }}
        onCancel={() => {
          cleanup();
          resolve({ confirmed: false, modelId: options.selectedModelId });
        }}
      />
    );
  });
}
