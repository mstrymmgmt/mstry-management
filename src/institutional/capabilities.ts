export const divisionSlugs = [
  "private-office",
  "corporate-advisory",
  "capital-and-assets",
  "risk-and-governance",
  "global-intelligence",
  "sports-management"
] as const;
export type DivisionSlug = typeof divisionSlugs[number];
export const isDivision = (value: string): value is DivisionSlug => divisionSlugs.some((slug) => slug === value);
