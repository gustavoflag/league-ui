/** Joins class names, skipping empty ones. */
export const cx = (...classNames: Array<string | false | null | undefined>) =>
  classNames.filter(Boolean).join(" ");
