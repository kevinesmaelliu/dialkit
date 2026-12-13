type DialTooltipMap = Record<string, string>;
/**
 * Attach tooltips to DialKit controls by rebuilding dial paths from
 * folder titles + control labels (handles duplicate leaf names).
 */
declare function applyDialKitTooltips(root: ParentNode | undefined, tooltips: DialTooltipMap): number;

/** Match DialKit's internal formatLabel. */
declare function formatLabel(key: string): string;
/** Reverse DialKit label text back to a camelCase key. */
declare function labelToKey(label: string): string;
/** Last segment of a dial path → DialKit label text. */
declare function pathToLabel(path: string): string;

type UseDialKitTooltipsOptions = {
    /** CSS selector for the DialKit mount (defaults to body). */
    root?: string;
    /** Re-scan interval while folders open/close (ms). 0 = observer only. */
    pollMs?: number;
};
/**
 * Keeps DialKit control tooltips in sync as panels mount and folders expand.
 * Pass a flat map of dial paths → tooltip copy (e.g. `"chaos.blurBase": "..."`).
 */
declare function useDialKitTooltips(tooltips: DialTooltipMap, options?: UseDialKitTooltipsOptions): void;

export { type DialTooltipMap, type UseDialKitTooltipsOptions, applyDialKitTooltips, formatLabel, labelToKey, pathToLabel, useDialKitTooltips };
