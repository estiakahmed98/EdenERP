export const millPages = [
  "intake",
  "lots-trace",
  "ingredients-prices",
  "feeds-formulas",
  "batches",
  "dealers",
  "feed-setup",
] as const;
export type MillSlug = (typeof millPages)[number];
export const millHref = (slug: MillSlug) => `/apps/feed-mill/${slug}`;
