import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllZodiacSlugs, getZodiacBySlug } from "@/data/zodiac";
import { ArrowLeft, Sun, Sparkles } from "lucide-react";

type Props = { params: Promise<{ sign: string }> };

export async function generateStaticParams() {
  return getAllZodiacSlugs().map((sign) => ({ sign }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sign: slug } = await params;
  const sign = getZodiacBySlug(slug);

  if (!sign) return { title: "Horoscope Not Found" };

  return {
    title: `${sign.name} Daily Horoscope Today - Free ${sign.name} Horoscope | Aistrology`,
    description: `Read your free daily ${sign.name} horoscope for today. Get astrological insights about love, career, health, and finances for ${sign.name} (${sign.dateRange}).`,
    keywords: [
      `${sign.name.toLowerCase()} daily horoscope`,
      `${sign.name.toLowerCase()} horoscope today`,
      `${sign.name.toLowerCase()} today`,
      `free ${sign.name.toLowerCase()} horoscope`,
      "daily horoscope",
    ],
    openGraph: {
      title: `${sign.emoji} ${sign.name} Daily Horoscope`,
      description: `Today's horoscope for ${sign.name}. Discover what the stars have in store.`,
      type: "article",
    },
  };
}

export const revalidate = 3600; // ISR: revalidate every hour

export default async function DailyHoroscopePage({ params }: Props) {
  const { sign: slug } = await params;
  const sign = getZodiacBySlug(slug);

  if (!sign) notFound();

  const today = new Date();
  const dateStr = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${sign.name} Daily Horoscope - ${dateStr}`,
    description: `Daily horoscope for ${sign.name} (${sign.dateRange})`,
    datePublished: today.toISOString().split("T")[0],
    dateModified: today.toISOString().split("T")[0],
    author: { "@type": "Organization", name: "Aistrology" },
    publisher: { "@type": "Organization", name: "Aistrology", url: "https://aistrology.eu" },
  };

  // Generate a deterministic daily message based on date + sign
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  const signIndex = getAllZodiacSlugs().indexOf(slug);
  const messages = [
    `Today brings ${sign.element.toLowerCase()} energy to your doorstep, ${sign.name}. Your ruling planet ${sign.rulingPlanet} encourages you to embrace your ${sign.traits[0].toLowerCase()} nature and step into your power.`,
    `The cosmic alignment today supports your ${sign.quality.toLowerCase()} nature. Focus on ${sign.strengths[0].toLowerCase()} and ${sign.strengths[1]?.toLowerCase() || "growth"} to make the most of today's celestial energy.`,
    `${sign.rulingPlanet}'s influence is strong today, bringing opportunities for ${sign.name} to shine. Watch for tendencies toward ${sign.weaknesses[0]?.toLowerCase() || "overextending"} and practice balance.`,
  ];
  const msgIndex = (seed + signIndex) % messages.length;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="container max-w-3xl mx-auto px-4 py-8 md:py-16">
        {/* Breadcrumb */}
        <Link
          href="/daily-horoscope"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-celestial-gold transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          All Daily Horoscopes
        </Link>

        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-6xl mb-4">{sign.emoji}</div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-gradient-gold mb-2">
            {sign.name} Daily Horoscope
          </h1>
          <div className="inline-flex items-center gap-2 text-muted-foreground">
            <Sun className="h-4 w-4" />
            <span>{dateStr}</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">{sign.dateRange}</p>
        </div>

        {/* Today's Reading */}
        <div className="celestial-card rounded-xl p-6 md:p-8 mb-8">
          <h2 className="font-display text-xl font-semibold text-gradient-gold mb-4">Today&apos;s Reading</h2>
          <p className="text-foreground/90 leading-relaxed text-lg">{messages[msgIndex]}</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="celestial-card rounded-xl p-4 text-center">
            <div className="text-xs text-muted-foreground mb-1">Lucky Number</div>
            <div className="font-display text-2xl font-bold text-celestial-gold">
              {sign.luckyNumbers[(seed + signIndex) % sign.luckyNumbers.length]}
            </div>
          </div>
          <div className="celestial-card rounded-xl p-4 text-center">
            <div className="text-xs text-muted-foreground mb-1">Lucky Color</div>
            <div className="font-display text-lg font-bold">
              {sign.luckyColors[(seed + signIndex) % sign.luckyColors.length]}
            </div>
          </div>
          <div className="celestial-card rounded-xl p-4 text-center">
            <div className="text-xs text-muted-foreground mb-1">Element</div>
            <div className="font-display text-lg font-bold">{sign.element}</div>
          </div>
        </div>

        {/* Sign Overview */}
        <div className="celestial-card rounded-xl p-6 md:p-8 mb-8">
          <h2 className="font-display text-xl font-semibold text-gradient-gold mb-4">About {sign.name}</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">{sign.description}</p>
          <div className="flex flex-wrap gap-2">
            {sign.traits.map((trait) => (
              <span
                key={trait}
                className="px-3 py-1 rounded-full bg-celestial-gold/10 text-celestial-gold text-xs font-medium"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center celestial-card rounded-xl p-8">
          <Sparkles className="h-8 w-8 text-celestial-gold mx-auto mb-3" />
          <h2 className="font-display text-2xl font-bold text-gradient-gold mb-3">Want a Deeper Reading?</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Get a personalized AI-powered astrology reading based on your exact birth chart. Discover what the cosmos
            has planned specifically for you.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg gradient-gold text-primary-foreground font-medium hover-glow transition-all"
          >
            Get Your Free Reading
          </Link>
        </div>

        {/* Sign Navigation */}
        <div className="mt-8 flex items-center justify-between text-sm">
          {(() => {
            const allSlugs = getAllZodiacSlugs();
            const idx = allSlugs.indexOf(slug);
            const prev = allSlugs[(idx - 1 + allSlugs.length) % allSlugs.length];
            const next = allSlugs[(idx + 1) % allSlugs.length];
            return (
              <>
                <Link href={`/daily-horoscope/${prev}`} className="text-muted-foreground hover:text-celestial-gold transition-colors">
                  &larr; {prev.charAt(0).toUpperCase() + prev.slice(1)}
                </Link>
                <Link href={`/daily-horoscope/${next}`} className="text-muted-foreground hover:text-celestial-gold transition-colors">
                  {next.charAt(0).toUpperCase() + next.slice(1)} &rarr;
                </Link>
              </>
            );
          })()}
        </div>
      </div>
    </>
  );
}
