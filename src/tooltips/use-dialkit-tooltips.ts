import { useEffect } from 'react';
import { applyDialKitTooltips, type DialTooltipMap } from './apply-tooltips';

export type UseDialKitTooltipsOptions = {
  /** CSS selector for the DialKit mount (defaults to body). */
  root?: string;
  /** Re-scan interval while folders open/close (ms). 0 = observer only. */
  pollMs?: number;
};

/**
 * Keeps DialKit control tooltips in sync as panels mount and folders expand.
 * Pass a flat map of dial paths → tooltip copy (e.g. `"chaos.blurBase": "..."`).
 */
export function useDialKitTooltips(
  tooltips: DialTooltipMap,
  options: UseDialKitTooltipsOptions = {},
): void {
  const { root = 'body', pollMs = 0 } = options;
  const tipKey = JSON.stringify(tooltips);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    const parsed = JSON.parse(tipKey) as DialTooltipMap;

    const run = () => {
      const host = document.querySelector(root) ?? document.body;
      applyDialKitTooltips(host, parsed);
    };

    run();

    const host = document.querySelector(root) ?? document.body;
    const observer = new MutationObserver(() => run());
    observer.observe(host, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-collapsed', 'class'],
    });

    let intervalId: number | undefined;
    if (pollMs > 0) {
      intervalId = window.setInterval(run, pollMs);
    }

    return () => {
      observer.disconnect();
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [tipKey, root, pollMs]);
}
