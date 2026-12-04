import { defineConfig } from 'vitepress';
import { siteName, domain, faq } from './theme/site-data.js';
const title = 'Litbuy Spreadsheet with QC 2027 — Order Help & Finds';
const description = 'Explore Litbuy finds and handle order questions with QC, size, missing-item and tracking guides. Use a case desk and message templates, not guesses.';
const pathFor = relative => relative === 'index.md' ? '/' : '/' + relative.replace(/(?:\/index)?\.md$/, '').replace(/\/$/, '');
export default defineConfig({
  title, titleTemplate: false, description, lang: 'en-US', cleanUrls: true,
  srcExclude: ['README.md', 'plan.md', 'TODO.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['link', { rel: 'preload', href: '/fonts/inter-400.ttf', as: 'font', type: 'font/ttf', crossorigin: '' }],
    ['meta', { name: 'theme-color', content: '#101D35' }],
    ['meta', { name: 'keywords', content: 'Litbuy Spreadsheet with QC, Litbuy order issues, warehouse QC guide, Litbuy tracking, shopping agent help' }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { property: 'og:image', content: domain + '/favicon.png' }],
    ['meta', { property: 'og:image:alt', content: siteName + ' independent case-guide symbol' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:image', content: domain + '/favicon.png' }],
  ],
  transformHead({ pageData, title: pageTitle, description: pageDescription }) {
    if (pageData.isNotFound || pageData.relativePath === '404.md') return [['meta', { name: 'robots', content: 'noindex, follow' }]];
    const path = pathFor(pageData.relativePath), url = domain + path;
    const desc = pageData.frontmatter.description || pageDescription || description;
    const head = [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:type', content: ['/', '/about', '/privacy-policy'].includes(path) ? 'website' : 'article' }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: desc }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: desc }],
    ];
    const schema = path === '/' ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) } : { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: siteName, item: domain + '/' }, { '@type': 'ListItem', position: 2, name: pageData.title, item: url }] };
    head.push(['script', { type: 'application/ld+json' }, JSON.stringify(schema).replace(/</g, '\\u003c')]);
    return head;
  },
  sitemap: { hostname: domain },
  vite: { server: { host: '0.0.0.0', port: 3000, strictPort: true, allowedHosts: true } },
  markdown: { anchor: { placement: 'after' } },
});
