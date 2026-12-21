import { useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { AlertTriangle } from 'lucide-react';
import {
  destroyImperativeDialogRoot,
  registerImperativeDialog
} from './imperativeDialogHost';

interface ConfirmDialogProps {
  title: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmDialogInner({
  title,
  message,
  confirmText = 'Continue',
  cancelText = 'Cancel',
  onConfirm,
  onCancel
}: ConfirmDialogProps) {
  const confirmRef = useRef<HTMLButtonElement>(null);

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
        @keyframes confirmOverlayIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes confirmDialogIn { from { opacity: 0; transform: scale(0.95) translateY(6px) } to { opacity: 1; transform: scale(1) translateY(0) } }
      `}</style>
      <div
        className='fixed inset-0 z-[9999] flex items-center justify-center bg-[rgba(0,0,0,0.55)] backdrop-blur-[6px]'
        style={{ animation: 'confirmOverlayIn 0.18s ease-out' }}
        onMouseDown={onCancel}
        onKeyDown={handleKey}
      >
        <div
          className='w-[380px] max-w-[calc(100vw-48px)] rounded-[14px] bg-[rgba(38,38,38,0.92)] border border-[rgba(255,255,255,0.08)] backdrop-blur-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(255,255,255,0.04)] overflow-hidden'
          style={{
            animation: 'confirmDialogIn 0.22s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
          role='alertdialog'
          aria-modal='true'
          aria-label={title}
          onMouseDown={(e) => e.stopPropagation()}
        >
          <div className='px-6 pt-6 pb-5 flex flex-col gap-2.5'>
            <div className='flex items-center gap-2.5'>
              <AlertTriangle
                size={18}
                className='shrink-0 text-[#f0a030]'
              />
              <span className='text-[15px] font-semibold text-[rgba(255,255,255,0.92)] leading-[1.4]'>
                {title}
              </span>
            </div>
            {message && (
              <p className='m-0 text-[13px] text-[rgba(255,255,255,0.52)] leading-[1.6] pl-[30px]'>
                {message}
              </p>
            )}
          </div>
          <div className='flex justify-end gap-2 px-5 pb-4 pt-3'>
            <button
              type='button'
              className='h-8 px-4 rounded-lg text-[13px] font-medium cursor-pointer border-none transition-all duration-150 bg-[rgba(255,255,255,0.06)] text-[rgba(255,255,255,0.65)] hover:bg-[rgba(255,255,255,0.1)] hover:text-[rgba(255,255,255,0.85)]'
              onClick={onCancel}
            >
              {cancelText}
            </button>
            <button
              ref={confirmRef}
              type='button'
              className='h-8 px-4 rounded-lg text-[13px] font-medium cursor-pointer border-none transition-all duration-150 bg-[rgba(234,88,64,0.18)] text-[#f07050] hover:bg-[rgba(234,88,64,0.3)] hover:text-[#ff8060]'
              onClick={onConfirm}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}

export interface ShowConfirmOptions {
  title: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
}

export function showConfirm(options: ShowConfirmOptions): Promise<boolean> {
  return new Promise((resolve) => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    let settled = false;

    const settle = (confirmed: boolean) => {
      if (settled) return;
      settled = true;
      unregister();
      destroyImperativeDialogRoot(root, container);
      resolve(confirmed);
    };

    const unregister = registerImperativeDialog(() => settle(false));

    root.render(
      <ConfirmDialogInner
        {...options}
        onConfirm={() => settle(true)}
        onCancel={() => settle(false)}
      />
    );
  });
}
