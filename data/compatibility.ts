/**
 * Compatibility pair data for programmatic SEO pages.
 * Generates all 78 unique zodiac sign pairs (144 permutations via slugs).
 */

import { ZODIAC_SIGNS, type ZodiacSign } from "./zodiac";

export interface CompatibilityPair {
  slug: string; // e.g. "aries-leo"
  sign1: ZodiacSign;
  sign2: ZodiacSign;
  score: number; // 1-10 compatibility rating
  summary: string;
  strengths: string[];
  challenges: string[];
}

// Element compatibility matrix (higher = more compatible)
const ELEMENT_COMPAT: Record<string, Record<string, number>> = {
  Fire: { Fire: 8, Earth: 5, Air: 9, Water: 4 },
  Earth: { Fire: 5, Earth: 8, Air: 4, Water: 9 },
  Air: { Fire: 9, Earth: 4, Air: 7, Water: 5 },
  Water: { Fire: 4, Earth: 9, Air: 5, Water: 8 },
};

// Quality compatibility
const QUALITY_COMPAT: Record<string, Record<string, number>> = {
  Cardinal: { Cardinal: 6, Fixed: 7, Mutable: 8 },
  Fixed: { Cardinal: 7, Fixed: 5, Mutable: 7 },
  Mutable: { Cardinal: 8, Fixed: 7, Mutable: 6 },
};

function computeScore(s1: ZodiacSign, s2: ZodiacSign): number {
  const elementScore = ELEMENT_COMPAT[s1.element][s2.element];
  const qualityScore = QUALITY_COMPAT[s1.quality][s2.quality];
  const isListed = s1.compatibility.includes(s2.name) || s2.compatibility.includes(s1.name) ? 1 : 0;
  // Weighted average: element 50%, quality 25%, listed 25%
  const raw = elementScore * 0.5 + qualityScore * 0.25 + (isListed ? 10 : 3) * 0.25;
  return Math.round(Math.min(10, Math.max(1, raw)));
}

function generateSummary(s1: ZodiacSign, s2: ZodiacSign, score: number): string {
  const high = score >= 8;
  const mid = score >= 5;
  if (s1.slug === s2.slug) {
    return `When two ${s1.name} natives come together, the result is an intense mirror of shared ${s1.element.toLowerCase()} energy. Both understand each other's drive and motivations on a deep level, though they must learn to balance their similar ${s1.quality.toLowerCase()} natures.`;
  }
  if (high) {
    return `${s1.name} and ${s2.name} form a naturally harmonious pair. The ${s1.element.toLowerCase()} energy of ${s1.name} blends beautifully with ${s2.name}'s ${s2.element.toLowerCase()} nature, creating a dynamic and supportive connection. Their ${s1.quality.toLowerCase()} and ${s2.quality.toLowerCase()} qualities complement each other well.`;
  }
  if (mid) {
    return `${s1.name} and ${s2.name} have a complex but rewarding connection. While ${s1.element} and ${s2.element} energies require conscious balance, both signs bring unique strengths to the relationship. With mutual respect, this pairing can grow into something meaningful.`;
  }
  return `${s1.name} and ${s2.name} face a challenging but potentially transformative connection. The tension between ${s1.element.toLowerCase()} and ${s2.element.toLowerCase()} energies pushes both partners to grow. Success requires patience, open communication, and a willingness to appreciate differences.`;
}

function generateStrengths(s1: ZodiacSign, s2: ZodiacSign): string[] {
  const strengths: string[] = [];
  if (s1.element === s2.element) {
    strengths.push(`Shared ${s1.element.toLowerCase()} element creates natural understanding`);
  }
  if (ELEMENT_COMPAT[s1.element][s2.element] >= 8) {
    strengths.push(`${s1.element} and ${s2.element} energies complement each other`);
  }
  strengths.push(`${s1.name} brings ${s1.strengths[0].toLowerCase()} to the partnership`);
  strengths.push(`${s2.name} contributes ${s2.strengths[0].toLowerCase()} and ${s2.strengths[1]?.toLowerCase() || "depth"}`);
  if (s1.quality !== s2.quality) {
    strengths.push(`Different qualities (${s1.quality}/${s2.quality}) create balance`);
  }
  return strengths.slice(0, 4);
}

function generateChallenges(s1: ZodiacSign, s2: ZodiacSign): string[] {
  const challenges: string[] = [];
  if (ELEMENT_COMPAT[s1.element][s2.element] <= 5) {
    challenges.push(`${s1.element} and ${s2.element} elements can clash without awareness`);
  }
  if (s1.quality === s2.quality && s1.quality === "Fixed") {
    challenges.push("Both being Fixed signs may lead to stubbornness");
  }
  if (s1.weaknesses[0]) {
    challenges.push(`${s1.name}'s tendency toward ${s1.weaknesses[0].toLowerCase()}`);
  }
  if (s2.weaknesses[0]) {
    challenges.push(`${s2.name}'s tendency toward ${s2.weaknesses[0].toLowerCase()}`);
  }
  return challenges.slice(0, 4);
}

/**
 * Generate all 144 compatibility pair slugs (both directions).
 */
export function getAllCompatibilitySlugs(): string[] {
  const slugs: string[] = [];
  for (const s1 of ZODIAC_SIGNS) {
    for (const s2 of ZODIAC_SIGNS) {
      slugs.push(`${s1.slug}-${s2.slug}`);
    }
  }
  return slugs;
}

/**
 * Get compatibility data for a pair slug like "aries-leo".
 */
export function getCompatibilityBySlug(slug: string): CompatibilityPair | undefined {
  const parts = slug.split("-");
  if (parts.length !== 2) return undefined;

  const sign1 = ZODIAC_SIGNS.find((s) => s.slug === parts[0]);
  const sign2 = ZODIAC_SIGNS.find((s) => s.slug === parts[1]);

  if (!sign1 || !sign2) return undefined;

  const score = computeScore(sign1, sign2);

  return {
    slug,
    sign1,
    sign2,
    score,
    summary: generateSummary(sign1, sign2, score),
    strengths: generateStrengths(sign1, sign2),
    challenges: generateChallenges(sign1, sign2),
  };
}
