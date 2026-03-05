import { Metadata } from "next";
import Link from "next/link";
import { ZODIAC_SIGNS } from "@/data/zodiac";
import { Sun } from "lucide-react";

export const metadata: Metadata = {
  title: "Daily Horoscope for All Zodiac Signs | Aistrology",
  description:
    "Read your free daily horoscope for all 12 zodiac signs. Get personalized astrological insights and cosmic guidance for today.",
  keywords: [
    "daily horoscope",
    "today's horoscope",
    "free horoscope",
    "zodiac horoscope",
    ...ZODIAC_SIGNS.map((s) => `${s.name.toLowerCase()} horoscope today`),
  ],
};

export default function DailyHoroscopeIndexPage() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8 md:py-16">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-celestial-gold/10 border border-celestial-gold/20 mb-6">
          <Sun className="h-4 w-4 text-celestial-gold" />
          <span className="text-sm text-celestial-gold font-medium">{today}</span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-gradient-gold mb-4">Daily Horoscope</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Select your zodiac sign to read your personalized daily horoscope and cosmic guidance.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {ZODIAC_SIGNS.map((sign) => (
          <Link
            key={sign.slug}
            href={`/daily-horoscope/${sign.slug}`}
            className="celestial-card rounded-xl p-5 text-center hover-lift transition-all group"
          >
            <div className="text-4xl mb-2">{sign.emoji}</div>
            <div className="font-display font-semibold group-hover:text-celestial-gold transition-colors">
              {sign.name}
            </div>
            <div className="text-xs text-muted-foreground mt-1">{sign.dateRange}</div>
          </Link>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-12 celestial-card rounded-xl p-8">
        <h2 className="font-display text-2xl font-bold text-gradient-gold mb-3">
          Get a Deeper Personalized Reading
        </h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Your daily horoscope is just the beginning. Create your birth chart for AI-powered insights tailored to your
          exact planetary placements.
        </p>
        <Link
          href="/signup"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg gradient-gold text-primary-foreground font-medium hover-glow transition-all"
        >
          Create Your Birth Chart
        </Link>
      </div>
    </div>
  );
}
