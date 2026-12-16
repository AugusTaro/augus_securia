import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const incidentCaseSchema = z.object({
  date: z.string(),
  title: z.string(),
  incidentType: z.string(),
  whatHappened: z.string(),
  cause: z.string(),
  countermeasure: z.string(),
  sourceUrl: z.string().url(),
});

export const incidentSchema = z.object({
  id: z.string(),
  rank: z.number().int().positive(),
  organization: z.string(),
  sector: z.string(),
  catchcopy: z.string(),
  impactSummary: z.string(),
  updatedAt: z.string(),
  cases: z.array(incidentCaseSchema).min(1),
});

export const NEWS_CATEGORIES = [
  '不正アクセス・情報漏洩',
  '大規模障害・インフラ',
  '重大脆弱性・悪用確認',
  '脅威動向・その他',
] as const;

export const newsSchema = z.object({
  title: z.string(),
  pubDate: z.coerce.date(),
  organization: z.string().optional(),
  category: z.enum(NEWS_CATEGORIES),
  sourceUrl: z.string().url(),
});

const domesticIncidents = defineCollection({
  loader: file('src/content/incidents/domestic.json'),
  schema: incidentSchema,
});

const globalIncidents = defineCollection({
  loader: file('src/content/incidents/global.json'),
  schema: incidentSchema,
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: newsSchema,
});

export const collections = {
  domesticIncidents,
  globalIncidents,
  news,
};
