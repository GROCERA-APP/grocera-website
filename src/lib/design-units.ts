/**
 * Converts Figma design px to a scalable length. Used inside an
 * OpportunityCards image area, which defines `--u` (1 Figma px for a
 * 334 x 280 frame).
 */
export const u = (n: number) => `calc(var(--u) * ${n})`;
