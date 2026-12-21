'use client';

import { Sparkle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { calculateCreditWithDynamicPrecision } from '@/app/board/[id]/components/ToolPanel/utils/credit';
import type { ReactNode } from 'react';
import { useLocale } from '@/hooks/useLocale';
import { TransModule } from '@/types/locale';

interface CreditBadgeProps {
  cost: string | number;
  suffix?: ReactNode;
  className?: string;
  /** 是否显示免费配额 */
  showFreeQuota?: boolean;
  /** 免费配额数量 */
  freeQuota?: number;
}

/**
 * 积分显示组件
 */
export function CreditBadge({
  cost,
  suffix,
  className,
  showFreeQuota = false,
  freeQuota = 0
}: CreditBadgeProps) {
  const { calc } = useLocale(TransModule.BoardToolPanel);

  return (
    <span
      className={cn(
        'flex items-center gap-1 border-l border-white/30 pl-2',
        className
      )}
    >
      <Sparkle className='h-3.5 w-3.5 fill-current' />
      <span>{cost}</span>
      {showFreeQuota && freeQuota > 0 && (
        <span className='text-xs text-green-400'>
          (
          {calc('generateButton.freeQuotaLabel', TransModule.BoardToolPanel, {
            count: String(freeQuota)
          })}
          )
        </span>
      )}
      {suffix}
    </span>
  );
}

/**
 * 格式化积分显示：最多2位小数，去除末尾的0
 */
export function formatCredits(
  credits: number,
  unitCredit?: number,
  decimalPlaces?: number
): string {
  if (unitCredit !== undefined) {
    return calculateCreditWithDynamicPrecision({
      totalCredit: credits,
      unitCredit,
      ...(decimalPlaces !== undefined && { decimalPlaces })
    }).toString();
  }

  const fixed = credits.toFixed(2);
  return parseFloat(fixed).toString();
}
