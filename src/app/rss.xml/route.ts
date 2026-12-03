import { siteConfig } from '@/lib/config';
import { RECRUITMENTS, SITE_CHECKED_AT, formatDate, formatTime, istMs } from '@/lib/recruitments';

// Built once at `next build` into out/rss.xml. One item per recruitment, newest change first.
export const dynamic = 'force-static';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
  const items = RECRUITMENTS.map((r) => {
    const latest = r.changes.reduce((a, c) => (c.date > a.date ? c : a), r.changes[0]);
    const link = r.pageUrl ? `${siteConfig.url}${r.pageUrl}` : r.noticeUrl;
    const last = `${formatDate(r.end)}${r.endTime ? `, ${formatTime(r.endTime)} IST` : ''}`;
    const extended = r.extendedFrom ? ` Extended from ${formatDate(r.extendedFrom)}.` : '';
    const description = `Last date to apply: ${last}.${extended} Advt. ${r.advtNo}${
      r.vacancies ? `, ${r.vacancies} posts` : ''
    }. ${latest.text} Official notice: ${r.noticeUrl}`;
    return {
      sortKey: latest.date,
      xml: `    <item>
      <title>${esc(`${r.orgShort} ${r.post}: last date ${formatDate(r.end)}`)}</title>
      <link>${esc(link)}</link>
      <guid isPermaLink="false">${esc(`${r.id}@${latest.date}`)}</guid>
      <pubDate>${new Date(istMs(`${latest.date}T09:00`)).toUTCString()}</pubDate>
      <description>${esc(description)}</description>
    </item>`,
    };
  }).sort((a, b) => b.sortKey.localeCompare(a.sortKey));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(siteConfig.name)}</title>
    <link>${siteConfig.url}/</link>
    <description>New and changed last dates for Indian government recruitments. Each date is checked against the official notice.</description>
    <language>en-in</language>
    <lastBuildDate>${new Date(istMs(SITE_CHECKED_AT)).toUTCString()}</lastBuildDate>
    <atom:link href="${siteConfig.url}/rss.xml" rel="self" type="application/rss+xml" />
${items.map((i) => i.xml).join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
