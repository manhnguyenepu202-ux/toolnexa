const site = require('../config');
const { html, raw, esc } = require('../lib/util');
const { icon } = require('../lib/icons');
const { categories, bestof, comparisons } = require('../lib/content');

const NAV = [
  { href: '/tools', label: 'Directory' },
  { href: '/category/ai-tools', label: 'AI Tools' },
  { href: '/category/saas', label: 'SaaS' },
  { href: '/category/email-marketing', label: 'Email Marketing' },
  { href: '/compare', label: 'Compare' },
  { href: '/blog', label: 'Blog' }
];

function logo() {
  return html`<a href="/" class="logo" aria-label="ToolKenzon home">
    <span class="logo-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32" width="32" height="32"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563EB"/><stop offset="1" stop-color="#7C3AED"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#lg)"/><path d="M9 10h14M16 10v13" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="23" cy="22" r="3" fill="#FDBA74"/></svg>
    </span>
    <span class="logo-text">Tool<span>Kenzon</span></span>
  </a>`;
}

function header(current) {
  return html`<header class="site-header" id="top">
  <div class="container header-inner">
    ${logo()}
    <nav class="main-nav" aria-label="Main">
      <ul>${NAV.map((n) => html`<li><a href="${n.href}"${current && current.startsWith(n.href) ? raw(' aria-current="page"') : ''}>${n.label}</a></li>`)}</ul>
    </nav>
    <div class="header-actions">
      <form class="header-search" action="/tools" method="get" role="search">
        <label for="hs" class="sr-only">Search tools</label>
        ${icon('search', 'hs-icon', 18)}
        <input id="hs" name="q" type="search" placeholder="Search tools…" autocomplete="off">
      </form>
      <button class="icon-btn theme-toggle" type="button" aria-label="Toggle dark mode">${icon('moon', 'i-moon')}${icon('sun', 'i-sun')}</button>
      <a class="btn btn-accent btn-sm hide-sm" href="/best/email-marketing-software">Top Picks</a>
      <button class="icon-btn nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav">${icon('menu')}</button>
    </div>
  </div>
  <div class="mobile-nav" id="mobile-nav" hidden>
    <form action="/tools" method="get" role="search" class="mobile-search">
      <label for="ms" class="sr-only">Search tools</label>
      <input id="ms" name="q" type="search" placeholder="Search 30+ tools…">
      <button class="btn btn-primary" type="submit">Search</button>
    </form>
    <ul>${NAV.map((n) => html`<li><a href="${n.href}">${n.label}</a></li>`)}<li><a href="/best">Best Of Lists</a></li></ul>
  </div>
</header>`;
}

function footer() {
  return html`<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        ${logo()}
        <p>${site.description}</p>
        <p class="small muted">ToolKenzon is reader-supported. We may earn a commission when you buy through links on our site, at no extra cost to you. <a href="/affiliate-disclosure">Learn more</a>.</p>
        <ul class="footer-social" aria-label="ToolKenzon on social media">
          <li><a href="https://www.facebook.com/Toolkenzon" target="_blank" rel="noopener me" aria-label="ToolKenzon on Facebook" title="ToolKenzon on Facebook"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a9 9 0 0 1 1.141.195v3.325a9 9 0 0 0-.653-.036 27 27 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.7 1.7 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647"/></svg></a></li>
          <li><a href="https://www.instagram.com/toolkenzon_ai" target="_blank" rel="noopener me" aria-label="ToolKenzon on Instagram" title="ToolKenzon on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.03.084c-1.277.06-2.149.264-2.91.563a5.9 5.9 0 0 0-2.124 1.388 5.9 5.9 0 0 0-1.38 2.127C.321 4.926.12 5.8.064 7.076s-.069 1.688-.063 4.947.021 3.667.083 4.947c.061 1.277.264 2.149.563 2.911.308.789.72 1.457 1.388 2.123a5.9 5.9 0 0 0 2.129 1.38c.763.295 1.636.496 2.913.552 1.278.056 1.689.069 4.947.063s3.668-.021 4.947-.082c1.28-.06 2.147-.265 2.91-.563a5.9 5.9 0 0 0 2.123-1.388 5.9 5.9 0 0 0 1.38-2.129c.295-.763.496-1.636.551-2.912.056-1.28.07-1.69.063-4.948-.006-3.258-.02-3.667-.081-4.947-.06-1.28-.264-2.148-.564-2.911a5.9 5.9 0 0 0-1.387-2.123 5.86 5.86 0 0 0-2.128-1.38C19.074.322 18.202.12 16.924.066 15.647.009 15.236-.006 11.977 0S8.31.021 7.03.084m.14 21.693c-1.17-.05-1.805-.245-2.228-.408a3.7 3.7 0 0 1-1.382-.895 3.7 3.7 0 0 1-.9-1.378c-.165-.423-.363-1.058-.417-2.228-.06-1.264-.072-1.644-.08-4.848-.006-3.204.006-3.583.061-4.848.05-1.169.246-1.805.408-2.228.216-.561.477-.96.895-1.382a3.7 3.7 0 0 1 1.379-.9c.423-.165 1.057-.361 2.227-.417 1.265-.06 1.644-.072 4.848-.08 3.203-.006 3.583.006 4.85.062 1.168.05 1.804.244 2.227.408.56.216.96.475 1.382.895s.681.817.9 1.378c.165.422.362 1.056.417 2.227.06 1.265.074 1.645.08 4.848.005 3.203-.006 3.583-.061 4.848-.051 1.17-.245 1.805-.408 2.23-.216.56-.477.96-.896 1.38a3.7 3.7 0 0 1-1.378.9c-.422.165-1.058.362-2.226.418-1.266.06-1.645.072-4.85.079s-3.582-.006-4.848-.06m9.783-16.192a1.44 1.44 0 1 0 1.437-1.442 1.44 1.44 0 0 0-1.437 1.442M5.839 12.012a6.161 6.161 0 1 0 12.323-.024 6.162 6.162 0 0 0-12.323.024M8 12.008A4 4 0 1 1 12.008 16 4 4 0 0 1 8 12.008"/></svg></a></li>
          <li><a href="https://www.linkedin.com/in/manh-nguyen-van-b747923a9/" target="_blank" rel="noopener me" aria-label="ToolKenzon on LinkedIn" title="ToolKenzon on LinkedIn"><svg viewBox="0 0 448 512" aria-hidden="true" focusable="false"><path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8c0-14.3 5.7-27.9 15.8-38S39.6 0 53.8 0s27.9 5.7 38 15.8 15.8 23.8 15.8 38c0 29.7-24.1 54.3-53.8 54.3M447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z"/></svg></a></li>
        </ul>
      </div>
      ${categories.map((c) => html`<div>
        <h3 class="footer-h">${c.name}</h3>
        <ul>${c.subcategories.map((s) => html`<li><a href="/category/${c.slug}?sub=${s.slug}">${s.name}</a></li>`)}</ul>
      </div>`)}
      <div>
        <h3 class="footer-h">Best Of</h3>
        <ul>${bestof.map((b) => html`<li><a href="/best/${b.slug}">${b.title.replace('Best ', '')}</a></li>`)}</ul>
      </div>
      <div>
        <h3 class="footer-h">Popular Comparisons</h3>
        <ul>${comparisons.slice(0, 6).map((c) => html`<li><a href="/compare/${c.slug}">${c.toolA.name} vs ${c.toolB.name}</a></li>`)}</ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ${site.year} ToolKenzon.com. All rights reserved.</p>
      <ul class="footer-legal">
        <li><a href="/about">About & Methodology</a></li>
        <li><a href="/affiliate-disclosure">Affiliate Disclosure</a></li>
        <li><a href="/privacy">Privacy</a></li>
        <li><a href="/terms">Terms</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </div>
  </div>
</footer>`;
}

/**
 * page({ title, description, path, body, jsonLd, ogType })
 */
function page({ title, description, path = '/', body, jsonLd = [], ogType = 'website', noindex = false }) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} — ${site.tagline}`;
  const desc = description || site.description;
  const canonical = site.url + (path === '/' ? '/' : path.replace(/\/$/, ''));
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url, logo: site.url + '/img/logo.svg' },
    ...jsonLd
  ];
  return '<!DOCTYPE html>' + html`
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="impact-site-verification" value="9166c2b2-73fd-4324-939d-df23baf80a1e">
<meta name="impact-site-verification" value="741f188b-c309-43df-a436-7da8e7b3ab34">
<meta name="fo-verify" content="db65f5d9-0d39-4aa9-a237-64b25a57444b">
<meta name="p:domain_verify" content="d3a462b0cdb735604e4f298cb18c7ca1"/>
<meta name="google-site-verification" content="AXBtusHJtXLxtGUEaf8tqTZNvdnFO9JroGVcmCeZurQ"/>
<title>${fullTitle}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${canonical}">
${noindex ? raw('<meta name="robots" content="noindex">') : ''}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}/img/og.svg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#2563EB">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/css/style.css?v=13">
<script>try{var t=localStorage.getItem('tn-theme');if(t)document.documentElement.dataset.theme=t;}catch(e){}</script>
${raw(ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n'))}
${site.gaId ? raw(`<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(site.gaId)}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${esc(site.gaId)}');</script>`) : ''}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${header(path)}
<main id="main">
${raw(String(body))}
</main>
${footer()}
<script src="/js/app.js?v=1" defer></script>
</body>
</html>`;
}

module.exports = { page };
