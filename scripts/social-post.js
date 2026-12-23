#!/usr/bin/env node
/*
 * Daily social poster: Facebook Page + Instagram via the Meta Graph API.
 * Reads src/data/social-links.js (ToolKenzon) and scripts/social-buildnreview.js (BuildNReview), posts entries dated today (Japan time),
 * and records what it posted in social-posted.json so nothing is posted twice.
 *
 * Accounts come from the SOCIAL_ACCOUNTS environment variable (a GitHub secret), a JSON array:
 *   [{"name":"ToolKenzon","fbPageId":"...","fbToken":"<page token>","igUserId":"..."}]
 * Account names must be ToolKenzon / BuildNReview; each only receives its own site's posts.
 * KenzonReview uses its own secret, KENZONREVIEW_PAGE_TOKEN (the Page token only). igUserId is optional (the IG token is the same Page token).
 *
 * Threads (BuildNReview only) uses its own long-lived token in THREADS_TOKEN_BUILDNREVIEW (valid 60 days). No token, no Threads post.
 *
 * Usage:  node scripts/social-post.js            post today's entry
 *         DRY_RUN=1 node scripts/social-post.js  print what would be posted, send nothing
 *         DATE=2026-12-07 node ...               override the date (testing)
 */
const fs = require('fs');
const path = require('path');

const SITE = process.env.SITE_URL || 'https://toolkenzon.com';
const API = 'https://graph.facebook.com/v21.0';
const STATE = path.join(__dirname, '..', 'social-posted.json');
const DRY = !!process.env.DRY_RUN;
const links = require('../src/data/social-links.js');
const bnrLinks = require('./social-buildnreview.js');
const BNR_SITE = 'https://buildnreview.com';
const kzLinks = require('./social-kenzonreview.js');
const KZ_SITE = 'https://kenzonreview.com';
// KenzonReview has its own secret holding only the Page token; its Page id is fixed and the IG id is looked up.
const KZ_PAGE_ID = '1564927446698160';
const kzToken = (process.env.KENZONREVIEW_PAGE_TOKEN || '').trim();
const THREADS_API = 'https://graph.threads.net/v1.0';
const THREADS_LIMIT = 500;
const threadsTokens = { BuildNReview: (process.env.THREADS_TOKEN_BUILDNREVIEW || '').trim() };

const jstDate = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const today = process.env.DATE || jstDate();

const posted = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, 'utf8')) : {};
const DISCLOSURE = 'ToolKenzon may earn a commission if you buy through our links.';
const NOT_TESTED = "We haven't tested it hands-on; this is based on vendor pages and published reviews.";

// Affiliate links go in the Facebook text (Instagram links are not clickable, so IG keeps "link in bio").
const line = (label, url) => `👉 ${label} (affiliate link): ${url}`;
// At most two buy links, placed right after the hook so they show before "See more".
const shopBlock = (e, amazonLink) => {
  const lines = (e.shop || []).slice(0, amazonLink ? 1 : 2).map(([n, u]) => line(n, u));
  if (amazonLink) lines.push(`👉 See it on Amazon (affiliate link #ad): ${amazonLink}`);
  return lines.length ? `${lines.join('\n')}\n\n` : '';
};

const captions = (e) => {
  const tags = e.hashtags || '#AItools #SaaS #Reviews';
  const body = e.blurb || e.title;
  const url = `${SITE}${e.path}`;
  return {
    fb: `${body}\n\n${shopBlock(e)}Our review: ${url}\n\n${e.notTested === false ? '' : NOT_TESTED + '\n\n'}${DISCLOSURE}\n\n${tags}`,
    ig: `${body}\n\n📖 Link in bio\n\n${e.notTested === false ? '' : NOT_TESTED + '\n\n'}${DISCLOSURE}\n\n${tags}`
  };
};

// Threads: 500 characters, our review link only (Amazon tracking IDs are per platform), blurb cut at a sentence end.
const bnrThreads = (e) => {
  if (e.th) return e.th;
  if (!e.blurb) return '';
  const tail = `\n\n${BNR_SITE}${e.path}?utm_source=threads&utm_medium=social\n\nWe haven't tested it hands-on. We may earn a commission from links on our site.`;
  let text = '';
  for (const s of e.blurb.split(/(?<=[.!?])\s+/)) {
    const next = text ? `${text} ${s}` : s;
    if (next.length + tail.length > THREADS_LIMIT) break;
    text = next;
  }
  return text ? text + tail : '';
};

const bnrCaptions = (e) => {
  const th = bnrThreads(e);
  if (e.fb && e.ig) return { fb: e.fb, ig: e.ig, th }; // hand-written captions (e.g. multi-product posts)
  const tags = e.hashtags || '#3Dprinting #3Dprinter #makers';
  const note = "We haven't tested it hands-on; this is based on vendor pages and published reviews.";
  const amazonLink = e.amazonUrl || e.amazon;
  const disclosure = amazonLink ? 'As an Amazon Associate I earn from qualifying purchases.' : 'BuildNReview may earn a commission if you buy through our links.';
  return {
    th,
    fb: `${e.blurb}\n\n${shopBlock(e, amazonLink)}Our review: ${BNR_SITE}${e.path}?utm_source=facebook&utm_medium=social&utm_campaign=bnr_dec\n\n${note}\n\n${disclosure}\n\n${tags}`,
    ig: `${e.blurb}\n\n📖 Review: buildnreview.com (link in bio)\n\n${note}\n\n${e.shop && e.shop.length ? 'BuildNReview may earn a commission if you buy through our links.' : disclosure}\n\n${tags}`
  };
};

const kzCaptions = (e) => {
  const note = 'The guide may contain affiliate links: we may earn a commission at no extra cost to you.';
  return {
    fb: `${e.blurb}\n\n${shopBlock(e)}Our guide: ${KZ_SITE}${e.path}?utm_source=facebook&utm_medium=social\n\n${note}\n\n${e.hashtags}`,
    ig: `${e.blurb}\n\nOur guide: link in bio\n\n${note}\n\n${e.hashtags}`
  };
};

async function loadAccounts() {
  const accounts = JSON.parse(process.env.SOCIAL_ACCOUNTS || '[]').filter((a) => a.name !== 'KenzonReview');
  if (kzToken) {
    const acc = { name: 'KenzonReview', fbPageId: KZ_PAGE_ID, fbToken: kzToken };
    try {
      const j = await (await fetch(`${API}/${KZ_PAGE_ID}?fields=access_token,instagram_business_account&access_token=${kzToken}`)).json();
      if (j.error) console.log('KenzonReview token problem:', j.error.message);
      if (j.access_token) acc.fbToken = j.access_token;
      if (j.instagram_business_account) acc.igUserId = j.instagram_business_account.id;
    } catch (err) { console.log('KenzonReview lookup failed:', err.message); }
    accounts.push(acc);
  }
  return accounts;
}

// Each source posts ONLY to the SOCIAL_ACCOUNTS entry with the same name.
const SOURCES = [
  { account: 'ToolKenzon', site: SITE, links, captions },
  { account: 'BuildNReview', site: BNR_SITE, links: bnrLinks, captions: bnrCaptions },
  // Stays silent until its token is added, so it never fails the other sites' run.
  { account: 'KenzonReview', site: KZ_SITE, links: kzLinks, captions: kzCaptions, optional: !kzToken }
];

async function call(url, params) {
  const r = await fetch(url, { method: 'POST', body: new URLSearchParams(params) });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(`${url.replace(API, '')}: ${JSON.stringify(j.error || j)}`);
  return j;
}

// Posting to a Page needs a PAGE access token. If SOCIAL_ACCOUNTS holds a user token, Graph returns the Page's own
// token for /{pageId}?fields=access_token; if that is unavailable we fall back to the stored token.
async function pageToken(acc) {
  try {
    const j = await (await fetch(`${API}/${acc.fbPageId}?fields=access_token&access_token=${acc.fbToken}`)).json();
    if (j.access_token) return j.access_token;
  } catch (err) { /* fall back below */ }
  return acc.fbToken;
}

async function postFacebook(acc, image, caption) {
  const token = await pageToken(acc);
  const j = await call(`${API}/${acc.fbPageId}/photos`, { url: image, caption, published: 'true', access_token: token });
  return j.post_id || j.id;
}

async function postInstagram(acc, image, caption) {
  const c = await call(`${API}/${acc.igUserId}/media`, { image_url: image, caption, access_token: acc.fbToken });
  for (let i = 0; i < 10; i++) { // wait for the container to finish processing
    const s = await (await fetch(`${API}/${c.id}?fields=status_code&access_token=${acc.fbToken}`)).json();
    if (s.status_code === 'FINISHED') break;
    if (s.status_code === 'ERROR') throw new Error('IG container error ' + JSON.stringify(s));
    await new Promise((r) => setTimeout(r, 3000));
  }
  const p = await call(`${API}/${acc.igUserId}/media_publish`, { creation_id: c.id, access_token: acc.fbToken });
  return p.id;
}

async function postThreads(token, image, text) {
  const get = async (path) => (await fetch(`${THREADS_API}/${path}&access_token=${token}`)).json();
  const me = await get('me?fields=id');
  if (!me.id) throw new Error('Threads token rejected (expired?): ' + JSON.stringify(me.error || me));
  const c = await call(`${THREADS_API}/${me.id}/threads`, { media_type: 'IMAGE', image_url: image, text, access_token: token });
  let status;
  for (let i = 0; i < 20 && status !== 'FINISHED'; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    const s = await get(`${c.id}?fields=status,error_message`);
    status = s.status;
    if (status === 'ERROR') throw new Error('Threads container error ' + JSON.stringify(s));
  }
  const p = await call(`${THREADS_API}/${me.id}/threads_publish`, { creation_id: c.id, access_token: token });
  return p.id;
}

async function checkThreads() {
  for (const [name, token] of Object.entries(threadsTokens)) {
    if (!token) { console.log(`check ${name}: Threads off (no token)`); continue; }
    try {
      const j = await (await fetch(`${THREADS_API}/me?fields=username&access_token=${token}`)).json();
      console.log(`check ${name}: Threads ${j.username ? 'OK (@' + j.username + ')' : 'FAIL ' + (j.error && j.error.message)}`);
    } catch (err) { console.log(`check ${name}: Threads error ${err.message}`); }
  }
}

async function checkAccounts() {
  const accounts = await loadAccounts();
  if (!accounts.length) { console.log('SOCIAL_ACCOUNTS not set (check skipped)'); return; }
  for (const acc of accounts) {
    try {
      const fb = await (await fetch(`${API}/${acc.fbPageId}?fields=name&access_token=${acc.fbToken}`)).json();
      const ig = acc.igUserId ? await (await fetch(`${API}/${acc.igUserId}?fields=username&access_token=${acc.fbToken}`)).json() : {};
      console.log(`check ${acc.name}: FB ${fb.name ? 'OK (' + fb.name + ')' : 'FAIL ' + (fb.error && fb.error.message)}; IG ${ig.username ? 'OK (@' + ig.username + ')' : acc.igUserId ? 'FAIL ' + (ig.error && ig.error.message) : 'n/a'}`);
    } catch (err) { console.log(`check ${acc.name}: error ${err.message}`); }
  }
}

(async () => {
  if (!DRY) { await checkAccounts(); await checkThreads(); }
  const due = SOURCES.flatMap((src) => src.links.filter((e) => e.date === today).map((e) => ({ src, e })));
  if (!due.length) { console.log(`No entry dated ${today}.`); return; }
  const accounts = DRY && !process.env.SOCIAL_ACCOUNTS
    ? SOURCES.map((s) => ({ name: s.account, fbPageId: 'x', fbToken: 'x', igUserId: 'x' }))
    : await loadAccounts();
  let failed = false;
  for (const { src, e } of due) {
    const acc = accounts.find((a) => String(a.name).toLowerCase() === src.account.toLowerCase());
    if (!acc && src.optional && !DRY) { console.log(`${src.account}: no token yet, skipped`); continue; }
    if (!acc) { failed = true; console.error(`FAILED: no SOCIAL_ACCOUNTS entry named ${src.account}`); continue; }
    const image = /^https:/.test(e.image) ? e.image : `${src.site}${e.image}`;
    const { fb, ig, th } = src.captions(e);
    const nets = [['fb', postFacebook, fb, acc.fbPageId && acc], ['ig', postInstagram, ig, acc.igUserId && acc]];
    const token = threadsTokens[src.account];
    if (th && (token || DRY)) nets.push(['th', postThreads, th, token || 'x']);
    for (const [net, fn, text, auth] of nets) {
      if (!auth) continue;
      const key = `${e.date}|${e.path}|${src.account}|${net}`;
      if (posted[key]) { console.log('skip (already posted):', key); continue; }
      if (DRY) { console.log(`--- [DRY] ${key}\nimage: ${image}\n${text}\n`); continue; }
      try { posted[key] = { id: await fn(auth, image, text), at: new Date().toISOString() }; console.log('posted:', key); }
      catch (err) { failed = true; console.error('FAILED:', key, err.message); }
    }
  }
  if (!DRY) fs.writeFileSync(STATE, JSON.stringify(posted, null, 2) + '\n');
  if (failed) process.exit(1);
})();
