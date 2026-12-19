import { protection, site } from '../config';
export function GET() {
  const lines = ['User-agent: *', 'Allow: /'];
  if (protection.novelNoindex) {
    for (const c of protection.novelCategories) lines.push(`Disallow: /categories/${encodeURIComponent(c)}/`);
  }
  lines.push(`Sitemap: ${site.url}/sitemap-index.xml`);
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain' } });
}
