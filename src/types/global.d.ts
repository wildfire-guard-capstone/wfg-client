import type { createAppRuntime } from '../runtime/createAppRuntime';

declare global {
  interface Window {
    /** 브라우저 개발 도구에서 화면 상태를 살피는 진입점. */
    __app?: Omit<ReturnType<typeof createAppRuntime>, 'dispose' | 'actions'>;
  }
}
export {};
