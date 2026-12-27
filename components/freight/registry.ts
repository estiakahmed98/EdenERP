export const freightPages = [
  "freight-jobs",
  "masters",
  "freight-reports",
  "airline-agency",
  "warehouse",
  "trucking",
  "removals",
  "freight-setup",
] as const;
export type FreightSlug = (typeof freightPages)[number];
export const freightHref = (slug: FreightSlug) => `/apps/freight-forwarding/${slug}`;
