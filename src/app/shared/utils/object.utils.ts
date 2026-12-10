export function createEnum<T extends Record<string, unknown>>(
  object: T,
): Readonly<{ [K in keyof T]: K }> {
  return Object.freeze(
    Object.fromEntries(Object.keys(object).map(k => [k, k])) as {
      [K in keyof T]: K;
    },
  );
}
