import React, { useState, useEffect, useRef } from 'react';
import { GlobalCanvasLoadingOverlay } from '../loadingOverlay';
import { prefetchHeroDestinations } from '../lib/prefetchPages';

interface SplashProps {
  onComplete?: () => void;
}

async function waitForHomeFonts() {
  if (typeof document === 'undefined' || !document.fonts) return;
  try {
    await Promise.all([
      document.fonts.load('500 88px "Instrument Sans"'),
      document.fonts.load('500 28px "Instrument Sans"'),
      document.fonts.load('400 16px "Instrument Sans"'),
    ]);
    await document.fonts.ready;
  } catch {
    // Fonts may fail offline; still proceed.
  }
}

const SPLASH_DURATION_MS = 1100;

const Splash: React.FC<SplashProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    let animationFrameId = 0;
    const startTime = performance.now();
    const ready = Promise.all([waitForHomeFonts(), Promise.resolve(prefetchHeroDestinations())]);

    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      setProgress(100);
      onComplete?.();
    };

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const rawProgress = Math.min(1, elapsed / SPLASH_DURATION_MS);
      const eased = 1 - Math.pow(1 - rawProgress, 2.5);
      const currentVal = Math.min(100, Math.floor(eased * 100));

      setProgress(currentVal);

      if (rawProgress < 1) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }

      finish();
    };

    void ready;

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [onComplete]);

  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      <GlobalCanvasLoadingOverlay
        visible={true}
        text={`${progress}%`}
      />
    </div>
  );
};

export default Splash;
