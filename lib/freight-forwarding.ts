export const freightForwardingSectors = [
  "rmg-textiles",
  "agro-frozen-food",
  "pharmaceuticals-healthcare",
  "leather-footwear",
  "infrastructure-heavy-machinery",
  "electronics-auto-fmcg",
  "ecommerce-cross-border",
  "chemicals-dangerous-goods",
] as const;

export type FreightForwardingSector = (typeof freightForwardingSectors)[number];
export const freightForwardingHref = (slug: FreightForwardingSector) =>
  `/industries/freight-forwarding/${slug}`;
