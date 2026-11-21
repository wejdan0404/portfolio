/**
 * Direction helpers (MOTION_GUIDELINES §4). Read on every call: a locale
 * switch swaps the document, so the sign is never cached at module scope.
 */
export const dirSign = (): 1 | -1 =>
  document.documentElement.dir === "rtl" ? -1 : 1;

/** x offset that enters from inline-start (the side the reader starts from). */
export const fromStart = (d: number) => -d * dirSign();

/** x offset that enters from inline-end. */
export const fromEnd = (d: number) => d * dirSign();
