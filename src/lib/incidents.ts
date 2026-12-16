import { getCollection, type CollectionEntry } from 'astro:content';

export type IncidentRegion = 'domestic' | 'global';

export type IncidentData = CollectionEntry<'domesticIncidents'>['data'];

export interface IncidentRecord extends IncidentData {
  region: IncidentRegion;
  regionLabel: string;
}

export async function getDomesticIncidents(): Promise<IncidentRecord[]> {
  const entries = await getCollection('domesticIncidents');
  return entries
    .map((entry) => ({
      ...entry.data,
      region: 'domestic' as const,
      regionLabel: '国内 Top 10',
    }))
    .sort((a, b) => a.rank - b.rank);
}

export async function getGlobalIncidents(): Promise<IncidentRecord[]> {
  const entries = await getCollection('globalIncidents');
  return entries
    .map((entry) => ({
      ...entry.data,
      region: 'global' as const,
      regionLabel: 'グローバル Top 5',
    }))
    .sort((a, b) => a.rank - b.rank);
}

export async function getAllIncidents(): Promise<IncidentRecord[]> {
  const [domestic, global] = await Promise.all([
    getDomesticIncidents(),
    getGlobalIncidents(),
  ]);
  return [...domestic, ...global];
}

export async function getSortedNews() {
  const entries = await getCollection('news');
  return entries.sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
  );
}
