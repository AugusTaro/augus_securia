import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getSortedNews } from '../lib/incidents';
import { withBase } from '../lib/paths';

export async function GET(context: APIContext) {
  const entries = await getSortedNews();
  const baseSite = new URL(
    withBase('/'),
    context.site ?? 'https://augustaro.github.io'
  );

  return rss({
    title: 'Securia | デイリーセキュリティニュース',
    description:
      '一次情報（企業公式発表・JPCERT/CC・IPA・CISA等）をベースにした、実害・影響の大きいセキュリティ事案のデイリーダイジェスト。',
    site: baseSite,
    items: entries.map((entry) => ({
      title: entry.data.title,
      pubDate: entry.data.pubDate,
      description: [
        entry.data.category,
        entry.data.organization ? `対象組織: ${entry.data.organization}` : null,
        `一次情報: ${entry.data.sourceUrl}`,
      ]
        .filter(Boolean)
        .join(' / '),
      link: `news/${entry.id}/`,
      categories: [entry.data.category],
    })),
    customData: '<language>ja</language>',
  });
}
