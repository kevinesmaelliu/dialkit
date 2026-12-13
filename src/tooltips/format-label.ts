/** Match DialKit's internal formatLabel. */
export function formatLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase())
    .trim();
}

/** Reverse DialKit label text back to a camelCase key. */
export function labelToKey(label: string): string {
  const parts = label.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  return parts
    .map((part, index) => {
      const lower = part.toLowerCase();
      if (index === 0) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join('');
}

/** Last segment of a dial path → DialKit label text. */
export function pathToLabel(path: string): string {
  const key = path.split('.').pop() ?? path;
  return formatLabel(key);
}
