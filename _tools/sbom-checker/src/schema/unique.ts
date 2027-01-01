/**
 * JSON Schema `uniqueItems` for the generated validators.
 *
 * Ajv compares every pair of items unless all of them are scalars, which
 * takes minutes for tens of thousands of components. Here only items that
 * look alike are compared, and the pair found is the one Ajv reports.
 */

/**
 * The last item that repeats an earlier one, and the nearest item it repeats:
 * [i, j] with j < i. `equal` is Ajv's own comparison, which the generated code
 * passes in.
 */
export function duplicateItems(items: readonly unknown[], equal: (a: unknown, b: unknown) => boolean): [number, number] | null {
  if (items.length < 2) return null;
  // Per outline, the last index of each different item that has it: nearly always one.
  const seen = new Map<string, number[]>();
  let pair: [number, number] | null = null;
  for (let i = 0; i < items.length; i++) {
    const key = outline(items[i], 4);
    const alike = seen.get(key);
    if (!alike) {
      seen.set(key, [i]);
      continue;
    }
    const k = alike.findIndex((j) => equal(items[i], items[j]));
    if (k < 0) {
      alike.push(i);
    } else {
      pair = [i, alike[k]!];
      alike[k] = i;
    }
  }
  return pair;
}

/**
 * The same text for equal values, whatever the order of their keys. It stops
 * at `depth`, so that the levels of a deeply nested document are not each
 * written out again for every level above them.
 */
function outline(value: unknown, depth: number): string {
  if (typeof value !== "object" || value === null) return String(value);
  if (depth === 0) return Array.isArray(value) ? `[${value.length}]` : "{}";
  if (Array.isArray(value)) return `[${value.map((item) => outline(item, depth - 1)).join()}]`;
  const object = value as Record<string, unknown>;
  return `{${Object.keys(object).sort().map((key) => `${key}:${outline(object[key], depth - 1)}`).join()}}`;
}
