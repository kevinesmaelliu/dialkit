import { labelToKey } from './format-label';

export type DialTooltipMap = Record<string, string>;

function cleanLabelText(el: Element | null): string {
  if (!el) return '';
  const clone = el.cloneNode(true) as HTMLElement;
  clone
    .querySelectorAll('.dialkit-shortcut-pill')
    .forEach((node) => node.remove());
  return (clone.textContent || '').replace(/\s+/g, ' ').trim();
}

function folderPathKeys(from: HTMLElement): string[] {
  const keys: string[] = [];
  let node: HTMLElement | null = from.parentElement;
  while (node) {
    if (
      node.classList.contains('dialkit-folder') &&
      !node.classList.contains('dialkit-folder-root')
    ) {
      const title = cleanLabelText(
        node.querySelector(
          ':scope > .dialkit-folder-header .dialkit-folder-title',
        ),
      );
      if (title) keys.unshift(labelToKey(title));
    }
    if (node.classList.contains('dialkit-folder-root')) break;
    node = node.parentElement;
  }
  return keys;
}

function resolvePath(host: HTMLElement, leafLabel: string): string {
  const leaf = labelToKey(leafLabel);
  const folders = folderPathKeys(host);
  return [...folders, leaf].filter(Boolean).join('.');
}

function attachTip(host: HTMLElement, labelEl: Element | null, tip: string) {
  host.classList.add('dialkit-tooltip-host');
  host.setAttribute('data-dialkit-tooltip', tip);
  if (labelEl instanceof HTMLElement) {
    labelEl.setAttribute('title', '');
    labelEl.setAttribute('aria-description', tip);
  }
}

/**
 * Attach tooltips to DialKit controls by rebuilding dial paths from
 * folder titles + control labels (handles duplicate leaf names).
 */
export function applyDialKitTooltips(
  root: ParentNode = document,
  tooltips: DialTooltipMap,
): number {
  const entries = Object.entries(tooltips).filter(([, text]) => Boolean(text));
  if (entries.length === 0) return 0;

  let applied = 0;

  const wrappers = root.querySelectorAll<HTMLElement>('.dialkit-slider-wrapper');
  wrappers.forEach((wrapper) => {
    const labelEl = wrapper.querySelector('.dialkit-slider-label');
    const label = cleanLabelText(labelEl);
    if (!label) return;
    const path = resolvePath(wrapper, label);
    const tip = tooltips[path];
    if (!tip) return;
    attachTip(wrapper, labelEl, tip);
    applied += 1;
  });

  const labeled = root.querySelectorAll<HTMLElement>(
    '.dialkit-labeled-control, .dialkit-text-control, .dialkit-color-control, .dialkit-select-row',
  );
  labeled.forEach((row) => {
    const labelEl =
      row.querySelector('.dialkit-labeled-control-label') ||
      row.querySelector('.dialkit-text-label') ||
      row.querySelector('.dialkit-color-label') ||
      row.querySelector('.dialkit-select-label');
    const label = cleanLabelText(labelEl);
    if (!label) return;
    const path = resolvePath(row, label);
    const tip = tooltips[path];
    if (!tip) return;
    attachTip(row, labelEl, tip);
    applied += 1;
  });

  return applied;
}
