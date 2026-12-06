import type { createAppRuntime } from '../runtime/createAppRuntime';

declare global {
  interface Window {
    /** Local demo inspection API retained from v4. */
    __app?: Omit<ReturnType<typeof createAppRuntime>, 'dispose' | 'actions'>;
  }
}
export {};
