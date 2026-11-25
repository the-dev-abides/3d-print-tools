/*
 * An in-memory object that replaces localStorage in the tests.
 * It is the only substitute in the tests.
 */
export const createMemoryStorage = (): Storage => {
  const items = new Map<string, string>();

  return {
    clear: (): void => {
      items.clear();
    },
    getItem: (key: string): string | null => items.get(key) ?? null,
    key: (index: number): string | null => [...items.keys()][index] ?? null,
    get length(): number {
      return items.size;
    },
    removeItem: (key: string): void => {
      items.delete(key);
    },
    setItem: (key: string, value: string): void => {
      items.set(key, value);
    },
  };
};
