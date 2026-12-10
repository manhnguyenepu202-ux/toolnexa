// Loads and indexes all site content once at startup.
const fs = require('fs');
const path = require('path');
const { render, parseFrontmatter } = require('./markdown');

const categories = require('../data/categories');
const tools = require('../data/tools');
const comparisons = require('../data/comparisons');
const bestof = require('../data/bestof');
const firstLooks = require('../data/firstlooks');

// Tools with a file in public/img/logos show it; the rest fall back to initials.
const logoDir = path.join(__dirname, '..', '..', 'public', 'img', 'logos');
const shotDir = path.join(__dirname, '..', '..', 'public', 'img', 'shots');
tools.forEach((t) => {
  t.logo = fs.existsSync(path.join(logoDir, `${t.slug}.png`));
  t.shot = fs.existsSync(path.join(shotDir, `${t.slug}.jpg`)) ? `/img/shots/${t.slug}.jpg` : null;
});

const toolMap = Object.fromEntries(tools.map((t) => [t.slug, t]));
const firstLookMap = Object.fromEntries(firstLooks.map((t) => [t.slug, t]));
const catMap = Object.fromEntries(categories.map((c) => [c.slug, c]));
const subMap = {};
categories.forEach((c) => c.subcategories.forEach((s) => { subMap[s.slug] = { ...s, parent: c.slug }; }));

// Validate references early so broken data fails loudly at boot.
const problems = [];
tools.forEach((t) => {
  if (!catMap[t.category]) problems.push(`${t.slug}: unknown category ${t.category}`);
  if (!subMap[t.sub]) problems.push(`${t.slug}: unknown sub ${t.sub}`);
  (t.alternatives || []).forEach((a) => { if (!toolMap[a]) problems.push(`${t.slug}: unknown alternative ${a}`); });
});
comparisons.forEach((c) => { [c.a, c.b].forEach((s) => { if (!toolMap[s]) problems.push(`compare: unknown ${s}`); }); });
bestof.forEach((b) => b.picks.forEach(([s]) => { if (!toolMap[s]) problems.push(`best ${b.slug}: unknown ${s}`); }));
if (problems.length) throw new Error('Content errors:\n' + problems.join('\n'));

comparisons.forEach((c) => { c.slug = `${c.a}-vs-${c.b}`; c.toolA = toolMap[c.a]; c.toolB = toolMap[c.b]; });
const compareMap = Object.fromEntries(comparisons.map((c) => [c.slug, c]));
const bestMap = Object.fromEntries(bestof.map((b) => [b.slug, b]));

// Long articles for tool and comparison pages:
// content/reviews/<tool-slug>.md, content/compare/<a>-vs-<b>.md and content/best/<best-slug>.md
function splitFaq(body) {
  const lines = body.split('\n');
  const start = lines.findIndex((l) => /^##\s+(faq|frequently asked questions)\b/i.test(l));
  if (start === -1) return { body, faqs: [] };
  let end = lines.findIndex((l, i) => i > start && /^##\s/.test(l));
  if (end === -1) end = lines.length;
  const parts = lines.slice(start + 1, end).join('\n').split(/^###\s+(.+)$/m);
  const faqs = [];
  for (let i = 1; i < parts.length; i += 2) {
    const answer = parts[i + 1].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
    if (answer) faqs.push([parts[i].trim(), answer]);
  }
  if (!faqs.length) return { body, faqs };
  return { body: [...lines.slice(0, start), ...lines.slice(end)].join('\n'), faqs };
}

function loadArticles(folder, targets) {
  const dir = path.join(__dirname, '..', '..', 'content', folder);
  if (!fs.existsSync(dir)) return;
  fs.readdirSync(dir).filter((f) => f.endsWith('.md')).forEach((f) => {
    const slug = f.replace(/\.md$/, '');
    const name = `content/${folder}/${f}`;
    const { data, body } = parseFrontmatter(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!targets[slug]) throw new Error(`${name}: no matching page for "${slug}"`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.updated || '')) throw new Error(`${name}: "updated" must be YYYY-MM-DD`);
    if (!['research', 'hands-on'].includes(data.evidence)) throw new Error(`${name}: "evidence" must be research or hands-on`);
    const { body: main, faqs } = splitFaq(body);
    const { html, toc } = render(main, { idPrefix: 'a-' });
    targets[slug].article = {
      title: data.title, description: data.description, updated: data.updated, evidence: data.evidence,
      readTime: Math.max(1, Math.round(main.split(/\s+/).length / 200)), html, toc, faqs
    };
  });
}
loadArticles('reviews', toolMap);
loadArticles('compare', compareMap);
loadArticles('best', bestMap);

// Blog posts from /content/blog/*.md
const COVER_PALETTE = ['#7C3AED', '#4F46E5', '#0284C7', '#0D9488', '#16A34A', '#CA8A04', '#EA580C', '#E11D48', '#DB2777', '#2563EB'];
const coverFor = (slug) => COVER_PALETTE[[...slug].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7) % COVER_PALETTE.length];
const blogDir = path.join(__dirname, '..', '..', 'content', 'blog');
const posts = fs.readdirSync(blogDir).filter((f) => f.endsWith('.md')).map((f) => {
  const { data, body } = parseFrontmatter(fs.readFileSync(path.join(blogDir, f), 'utf8'));
  const { html, toc } = render(body);
  return {
    slug: f.replace(/\.md$/, ''),
    title: data.title,
    description: data.description,
    date: data.date,
    category: data.category,
    author: data.author || 'ToolKenzon Editorial',
    readTime: Number(data.readTime) || 5,
    cover: data.cover || 'book',
    coverColor: data.color || coverFor(f.replace(/\.md$/, '')),
    image: fs.existsSync(path.join(__dirname, '..', '..', 'public', 'img', 'covers', f.replace(/\.md$/, '.jpg'))) ? `/img/covers/${f.replace(/\.md$/, '.jpg')}` : null,
    type: data.type || (f.endsWith('-first-look.md') ? 'first-look' : 'guide'),
    tools: (data.tools || '').split(',').map((s) => s.trim()).filter((s) => toolMap[s]),
    html,
    toc
  };
}).sort((a, b) => (a.date < b.date ? 1 : -1));
const postMap = Object.fromEntries(posts.map((p) => [p.slug, p]));

// Blog topics: one per category that has posts, plus research and first looks.
const blogTopics = [
  { slug: 'research', name: 'Research', match: (p) => p.type === 'research' },
  ...categories.filter((c) => posts.some((p) => p.category === c.slug))
    .map((c) => ({ slug: c.slug, name: c.name, color: c.color, match: (p) => p.category === c.slug })),
  { slug: 'first-looks', name: 'First Looks', match: (p) => p.type === 'first-look' }
].filter((t) => posts.some(t.match));

const toolsIn = (catSlug) => tools.filter((t) => t.category === catSlug).sort((a, b) => b.score - a.score);
const comparisonsFor = (slug) => comparisons.filter((c) => c.a === slug || c.b === slug);

module.exports = {
  categories, tools, comparisons, bestof, posts, blogTopics, firstLooks,
  toolMap, firstLookMap, catMap, subMap, compareMap, bestMap, postMap,
  toolsIn, comparisonsFor
};
