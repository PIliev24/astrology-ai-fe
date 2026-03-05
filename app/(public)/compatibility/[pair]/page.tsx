import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllCompatibilitySlugs, getCompatibilityBySlug } from "@/data/compatibility";
import { ArrowLeft, Heart, Star, AlertTriangle } from "lucide-react";

type Props = { params: Promise<{ pair: string }> };

export async function generateStaticParams() {
  return getAllCompatibilitySlugs().map((pair) => ({ pair }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pair } = await params;
  const data = getCompatibilityBySlug(pair);

  if (!data) return { title: "Compatibility Not Found" };

  const { sign1, sign2, score } = data;

  return {
    title: `${sign1.name} and ${sign2.name} Compatibility - ${score}/10 Match | Aistrology`,
    description: `How compatible are ${sign1.name} and ${sign2.name}? Discover their ${score}/10 compatibility score, relationship strengths, challenges, and cosmic chemistry.`,
    keywords: [
      `${sign1.name.toLowerCase()} ${sign2.name.toLowerCase()} compatibility`,
      `${sign1.name.toLowerCase()} and ${sign2.name.toLowerCase()}`,
      `${sign2.name.toLowerCase()} and ${sign1.name.toLowerCase()}`,
      "zodiac compatibility",
      "astrology love match",
    ],
    openGraph: {
      title: `${sign1.name} ${sign1.emoji} + ${sign2.name} ${sign2.emoji} — ${score}/10`,
      description: data.summary,
      type: "article",
    },
  };
}

function ScoreDisplay({ score }: { score: number }) {
  const label = score >= 8 ? "Excellent" : score >= 6 ? "Good" : score >= 4 ? "Moderate" : "Challenging";
  const color = score >= 8 ? "text-green-500" : score >= 6 ? "text-celestial-gold" : score >= 4 ? "text-orange-400" : "text-red-400";

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="text-6xl font-display font-bold text-gradient-gold">{score}/10</div>
      <span className={`text-sm font-medium ${color}`}>{label} Match</span>
    </div>
  );
}

export default async function CompatibilityPairPage({ params }: Props) {
  const { pair } = await params;
  const data = getCompatibilityBySlug(pair);

  if (!data) notFound();

  const { sign1, sign2, score, summary, strengths, challenges } = data;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${sign1.name} and ${sign2.name} Compatibility`,
    description: summary,
    author: { "@type": "Organization", name: "Aistrology" },
    publisher: { "@type": "Organization", name: "Aistrology", url: "https://aistrology.eu" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="container max-w-4xl mx-auto px-4 py-8 md:py-16">
        {/* Breadcrumb */}
        <Link
          href="/compatibility"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-celestial-gold transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          All Compatibility Matches
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="text-center">
              <Link href={`/zodiac/${sign1.slug}`} className="hover:opacity-80 transition-opacity">
                <div className="text-5xl mb-1">{sign1.emoji}</div>
                <div className="font-display text-xl font-semibold">{sign1.name}</div>
                <div className="text-xs text-muted-foreground">{sign1.element} · {sign1.quality}</div>
              </Link>
            </div>
            <Heart className="h-8 w-8 text-celestial-gold" />
            <div className="text-center">
              <Link href={`/zodiac/${sign2.slug}`} className="hover:opacity-80 transition-opacity">
                <div className="text-5xl mb-1">{sign2.emoji}</div>
                <div className="font-display text-xl font-semibold">{sign2.name}</div>
                <div className="text-xs text-muted-foreground">{sign2.element} · {sign2.quality}</div>
              </Link>
            </div>
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
            {sign1.name} & {sign2.name} Compatibility
          </h1>

          <ScoreDisplay score={score} />
        </div>

        {/* Summary */}
        <div className="celestial-card rounded-xl p-6 md:p-8 mb-8">
          <h2 className="font-display text-xl font-semibold text-gradient-gold mb-4">Overview</h2>
          <p className="text-foreground/90 leading-relaxed">{summary}</p>
        </div>

        {/* Strengths & Challenges Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="celestial-card rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Star className="h-5 w-5 text-celestial-gold" />
              <h2 className="font-display text-lg font-semibold">Relationship Strengths</h2>
            </div>
            <ul className="space-y-3">
              {strengths.map((strength, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                  <span className="text-celestial-gold mt-0.5">+</span>
                  {strength}
                </li>
              ))}
            </ul>
          </div>

          <div className="celestial-card rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="h-5 w-5 text-orange-400" />
              <h2 className="font-display text-lg font-semibold">Potential Challenges</h2>
            </div>
            <ul className="space-y-3">
              {challenges.map((challenge, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                  <span className="text-orange-400 mt-0.5">!</span>
                  {challenge}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Element Info */}
        <div className="celestial-card rounded-xl p-6 md:p-8 mb-8">
          <h2 className="font-display text-xl font-semibold text-gradient-gold mb-4">
            {sign1.element} Meets {sign2.element}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium mb-1">{sign1.name} ({sign1.element})</h3>
              <p className="text-sm text-muted-foreground">
                Ruled by {sign1.rulingPlanet}. Key traits: {sign1.traits.slice(0, 3).join(", ")}.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-1">{sign2.name} ({sign2.element})</h3>
              <p className="text-sm text-muted-foreground">
                Ruled by {sign2.rulingPlanet}. Key traits: {sign2.traits.slice(0, 3).join(", ")}.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center celestial-card rounded-xl p-8">
          <h2 className="font-display text-2xl font-bold text-gradient-gold mb-3">
            Get Your Personal Compatibility Reading
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Create your birth chart and get a detailed AI-powered compatibility analysis based on your exact planetary
            placements.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg gradient-gold text-primary-foreground font-medium hover-glow transition-all"
          >
            Start Free Reading
          </Link>
        </div>
      </div>
    </>
  );
}
