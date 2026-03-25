// TypeScript global declarations for Capturly tracking
declare global {
  interface Window {
    trq: {
      (...args: any[]): void;
      q?: any[];
    };
    _paq: any[];
  }
}

export {};
