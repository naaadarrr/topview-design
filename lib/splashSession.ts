const SPLASH_SESSION_KEY = 'topview-splash-played';

export function hasSplashPlayed(): boolean {
  try {
    return sessionStorage.getItem(SPLASH_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function markSplashPlayed(): void {
  try {
    sessionStorage.setItem(SPLASH_SESSION_KEY, '1');
  } catch {
    // Private mode can block sessionStorage; splash may replay in that case.
  }
}
