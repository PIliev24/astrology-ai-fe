import { Metadata } from "next";
import Link from "next/link";
import { ZODIAC_SIGNS } from "@/data/zodiac";
import { Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Zodiac Compatibility Guide - All 144 Sign Combinations | Aistrology",
  description:
    "Discover the compatibility between all zodiac sign pairs. Explore love, friendship, and relationship dynamics for every astrological combination.",
  keywords: [
    "zodiac compatibility",
    "astrology compatibility",
    "sign compatibility",
    "love compatibility",
    "zodiac love match",
    ...ZODIAC_SIGNS.map((s) => `${s.name.toLowerCase()} compatibility`),
  ],
};

export default function CompatibilityIndexPage() {
  return (
    <div className="container max-w-6xl mx-auto px-4 py-8 md:py-16">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-celestial-gold/10 border border-celestial-gold/20 mb-6">
          <Heart className="h-4 w-4 text-celestial-gold" />
          <span className="text-sm text-celestial-gold font-medium">Compatibility Guide</span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-gradient-gold mb-4">
          Zodiac Sign Compatibility
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore the cosmic chemistry between every zodiac sign pair. Select your sign below to see all compatibility
          matches.
        </p>
      </div>

      <div className="grid gap-8">
        {ZODIAC_SIGNS.map((sign) => (
          <div key={sign.slug} className="celestial-card rounded-xl p-6">
            <h2 className="font-display text-2xl font-semibold text-gradient-gold mb-4">
              {sign.emoji} {sign.name} Compatibility
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {ZODIAC_SIGNS.map((other) => (
                <Link
                  key={`${sign.slug}-${other.slug}`}
                  href={`/compatibility/${sign.slug}-${other.slug}`}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-celestial-gold/10 transition-colors text-sm"
                >
                  <span>{other.emoji}</span>
                  <span className="text-foreground">{other.name}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
