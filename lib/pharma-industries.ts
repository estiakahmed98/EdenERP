export const pharmaIndustries = [
  "allopathic-pharmaceuticals",
  "homeopathic-medicine",
  "ayurvedic-medicine",
  "unani-medicine",
  "veterinary-animal-pharma",
] as const;

export type PharmaIndustry = (typeof pharmaIndustries)[number];
export const pharmaIndustryHref = (slug: PharmaIndustry) => `/industries/pharma/${slug}`;
