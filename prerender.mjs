// Renders the React app to static HTML at build time → instant first paint + full SEO.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const { render, BUSINESS, FAQS } = await import('./dist-ssr/entry-server.js');

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: BUSINESS.name,
    url: BUSINESS.site,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    areaServed: BUSINESS.serviceArea,
    provider: { '@type': 'LocalBusiness', name: BUSINESS.name, telephone: BUSINESS.phone,
      address: { '@type': 'PostalAddress', addressLocality: BUSINESS.city, addressCountry: 'IN' } },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
];

const assets = fs.readdirSync(path.join(dist, 'assets'));
const font = assets.find((f) => f.endsWith('.woff2'));
const css = assets.find((f) => f.endsWith('.css'));

let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

// Inline the CSS (no render-blocking request) and preload the one font file.
const cssText = fs.readFileSync(path.join(dist, 'assets', css), 'utf8');
html = html.replace(/<link rel="stylesheet"[^>]*>/, `<style>${cssText}</style>`);

const hero =
  `<link rel="preload" as="image" href="/images/urbania-800.webp" imagesrcset="/images/urbania-480.webp 480w, /images/urbania-800.webp 800w" imagesizes="(min-width: 1024px) 600px, 100vw" fetchpriority="high">`;
const head =
  hero + (font ? `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin>` : '') +
  `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;

html = html.replace('<!--head-->', head).replace('<!--app-->', render());
fs.writeFileSync(path.join(dist, 'index.html'), html);
fs.rmSync('dist-ssr', { recursive: true, force: true });
console.log(`Prerendered dist/index.html (${(html.length / 1024).toFixed(1)} KB)`);
