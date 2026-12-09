/**
 * Icon size steps. A const object rather than an `enum` so the library compiles under
 * `erasableSyntaxOnly` (league-web); `Size.MEDIUM` reads the same at every call site.
 */
export declare const Size: {
    readonly SMALL: "SMALL";
    readonly MEDIUM: "MEDIUM";
    readonly LARGE: "LARGE";
};
export type Size = (typeof Size)[keyof typeof Size];
