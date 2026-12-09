/**
 * Icon size steps. A const object rather than an `enum` so the library compiles under
 * `erasableSyntaxOnly` (league-web); `Size.MEDIUM` reads the same at every call site.
 */
export const Size = {
  SMALL: "SMALL",
  MEDIUM: "MEDIUM",
  LARGE: "LARGE",
} as const;

export type Size = (typeof Size)[keyof typeof Size];
