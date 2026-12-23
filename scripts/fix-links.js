/* Adds affiliate links to Facebook posts already published by social-post.js.
 * MODE=preview (default) only prints; MODE=apply edits. LIMIT = max posts to edit in one run.
 * Only the link lines are inserted after the first paragraph; the rest of the published text is kept. */
const posted = require('../social-posted.json');
const map = require('./fix-links-map.json');

const API = 'https://graph.facebook.com/v23.0';
const APPLY = process.env.MODE === 'apply';
const LIMIT = Number(process.env.LIMIT || 1);
const HAS_LINK = /\/go\/|link\.amazon|amzn\.to|affiliate link|awin1\.com|sjv\.io|pxf\.io/i;
const accounts = JSON.parse(process.env.SOCIAL_ACCOUNTS || '[]');

const get = async (path) => (await fetch(`${API}/${path}`)).json();
async function pageToken(acc) {
  const j = await get(`${acc.fbPageId}?fields=access_token&access_token=${acc.fbToken}`);
  return j.access_token || acc.fbToken;
}

(async () => {
  let done = 0, failed = 0;
  const feeds = {};
  for (const [key, links] of Object.entries(map)) {
    if (done >= LIMIT) break;
    const [, , name] = key.split('|');
    const acc = accounts.find((a) => a.name === name);
    if (!acc || !posted[key]) { console.log('no account or post:', key); continue; }
    const token = await pageToken(acc);
    let id = String(posted[key].id);
    if (id === 'manual') {
      // Older posts were recorded without an id: find them on the Page by the page path in the text.
      const path = key.split('|')[1];
      const list = feeds[name] || (feeds[name] = (await get(`${acc.fbPageId}/published_posts?fields=id,message&limit=100&access_token=${token}`)).data || []);
      const hit = list.find((p) => p.message && new RegExp(`${path.replace(/\/$/, '')}(?![a-z0-9-])`).test(p.message));
      if (!hit) { console.log('not found on the Page:', key); continue; }
      id = hit.id;
    }
    if (!id.includes('_')) id = `${acc.fbPageId}_${id}`;
    const cur = await get(`${id}?fields=message&access_token=${token}`);
    if (cur.error || !cur.message) { failed++; console.log('cannot read:', key, cur.error && cur.error.message); continue; }
    if (HAS_LINK.test(cur.message)) { console.log('already has a link:', key); continue; }
    const lines = links.shop.map(([n, u]) => `👉 ${n} (affiliate link): ${u}`);
    if (links.amazon) lines.push(`👉 See it on Amazon (affiliate link #ad): ${links.amazon}`);
    const [first, ...rest] = cur.message.split('\n\n');
    let message = [first, lines.join('\n'), ...rest].join('\n\n');
    if (links.amazon && !/Amazon Associate/i.test(message)) message += '\n\nAs an Amazon Associate I earn from qualifying purchases.';
    else if (!/commission|Amazon Associate/i.test(message)) message += `\n\n${name} may earn a commission if you buy through our links.`;
    console.log(`--- ${key} (${id})\n${message}\n`);
    done++;
    if (!APPLY) continue;
    const r = await (await fetch(`${API}/${id}`, { method: 'POST', body: new URLSearchParams({ message, access_token: token }) })).json();
    if (r.error) { failed++; console.log('FAILED:', key, r.error.message); continue; }
    console.log('edited:', key);
    if (done < LIMIT) await new Promise((res) => setTimeout(res, 90000));
  }
  console.log(`${APPLY ? 'edited' : 'previewed'} ${done}, failed ${failed}`);
  if (failed) process.exit(1);
})();
