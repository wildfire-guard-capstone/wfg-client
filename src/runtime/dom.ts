/** Form fields and dynamic content remain controller-owned leaves during the fidelity migration. */
export type AppElement = HTMLElement & {
  value: string;
  disabled: boolean;
  checked: boolean;
  placeholder: string;
  _h?: number;
};

export function query(selector: string): AppElement {
  return document.querySelector<AppElement>(selector);
}

export function queryAll(selector: string): AppElement[] {
  return Array.from(document.querySelectorAll<AppElement>(selector));
}
