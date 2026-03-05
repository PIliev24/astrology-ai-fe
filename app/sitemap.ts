import { MetadataRoute } from "next";
import { getAllZodiacSlugs } from "@/data/zodiac";
import { getAllCompatibilitySlugs } from "@/data/compatibility";
import { getAllPlanetSlugs } from "@/data/planets";
import { getAllHouseSlugs } from "@/data/houses";

const BASE_URL = "https://aistrology.eu";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/guide`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/signup`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/login`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  // Zodiac sign pages
  const zodiacIndex: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/zodiac`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
  const zodiacPages: MetadataRoute.Sitemap = getAllZodiacSlugs().map((slug) => ({
    url: `${BASE_URL}/zodiac/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Planet pages
  const planetIndex: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/planets`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
  const planetPages: MetadataRoute.Sitemap = getAllPlanetSlugs().map((slug) => ({
    url: `${BASE_URL}/planets/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // House pages
  const houseIndex: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/houses`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
  const housePages: MetadataRoute.Sitemap = getAllHouseSlugs().map((slug) => ({
    url: `${BASE_URL}/houses/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Compatibility pages
  const compatIndex: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/compatibility`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
  ];
  const compatPages: MetadataRoute.Sitemap = getAllCompatibilitySlugs().map((slug) => ({
    url: `${BASE_URL}/compatibility/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  // Daily horoscope pages
  const horoscopeIndex: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/daily-horoscope`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
  ];
  const horoscopePages: MetadataRoute.Sitemap = getAllZodiacSlugs().map((slug) => ({
    url: `${BASE_URL}/daily-horoscope/${slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...zodiacIndex,
    ...zodiacPages,
    ...planetIndex,
    ...planetPages,
    ...houseIndex,
    ...housePages,
    ...compatIndex,
    ...compatPages,
    ...horoscopeIndex,
    ...horoscopePages,
  ];
}
