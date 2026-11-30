import type Lenis from 'lenis';

declare global {
  interface Window {
    __lenis?: Lenis | null;
    __loaderDone?: boolean;
    __heroStart?: string;
  }
}

export {};
