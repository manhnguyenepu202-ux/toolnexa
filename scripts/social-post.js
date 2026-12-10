#!/usr/bin/env node
/*
 * Daily social poster: Facebook Page + Instagram via the Meta Graph API.
 * Reads src/data/social-links.js (ToolKenzon) and scripts/social-buildnreview.js (BuildNReview), posts entries dated today (Japan time),
 * and records what it posted in social-posted.json so nothing is posted twice.
 *
 * Accounts come from the SOCIAL_ACCOUNTS environment variable (a GitHub secret), a JSON array:
 *   [{"name":"ToolKenzon","fbPageId":"...","fbToken":"<page token>","igUserId":"..."}]
 * Account names must be ToolKenzon / BuildNReview; each only receives its own site's posts. igUserId is optional (the IG token is the same Page token).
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

const jstDate = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const today = process.env.DATE || jstDate();

const posted = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, 'utf8')) : {};
const DISCLOSURE = 'ToolKenzon may earn a commission if you buy through our links.';
const NOT_TESTED = "We haven't tested it hands-on; this is based on vendor pages and published reviews.";

const captions = (e) => {
  const tags = e.hashtags || '#AItools #SaaS #Reviews';
  const body = e.blurb || e.title;
  const url = `${SITE}${e.path}`;
  return {
    fb: `${body}\n\nOur review: ${url}\n\n${e.notTested === false ? '' : NOT_TESTED + '\n\n'}${DISCLOSURE}\n\n${tags}`,
    ig: `${body}\n\n📖 Link in bio\n\n${e.notTested === false ? '' : NOT_TESTED + '\n\n'}${DISCLOSURE}\n\n${tags}`
  };
};

const bnrCaptions = (e) => {
  if (e.fb && e.ig) return { fb: e.fb, ig: e.ig }; // hand-written captions (e.g. multi-product posts)
  const tags = e.hashtags || '#3Dprinting #3Dprinter #makers';
  const note = "We haven't tested it hands-on; this is based on vendor pages and published reviews.";
  const amazon = e.amazon ? `See it on Amazon: ${e.amazon}\n\n` : '';
  const disclosure = e.amazon ? 'As an Amazon Associate we earn from qualifying purchases.' : 'BuildNReview may earn a commission if you buy through our links.';
  return {
    fb: `${e.blurb}\n\nOur review: ${BNR_SITE}${e.path}?utm_source=facebook&utm_medium=social&utm_campaign=bnr_dec\n\n${amazon}${note}\n\n${disclosure}\n\n${tags}`,
    ig: `${e.blurb}\n\n📖 Review: buildnreview.com (link in bio)\n\n${note}\n\n${disclosure}\n\n${tags}`
  };
};

// Each source posts ONLY to the SOCIAL_ACCOUNTS entry with the same name.
const SOURCES = [
  { account: 'ToolKenzon', site: SITE, links, captions },
  { account: 'BuildNReview', site: BNR_SITE, links: bnrLinks, captions: bnrCaptions }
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

async function checkAccounts() {
  const accounts = JSON.parse(process.env.SOCIAL_ACCOUNTS || '[]');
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
  if (!DRY) await checkAccounts();
  const due = SOURCES.flatMap((src) => src.links.filter((e) => e.date === today).map((e) => ({ src, e })));
  if (!due.length) { console.log(`No entry dated ${today}.`); return; }
  const accounts = DRY && !process.env.SOCIAL_ACCOUNTS
    ? SOURCES.map((s) => ({ name: s.account, fbPageId: 'x', fbToken: 'x', igUserId: 'x' }))
    : JSON.parse(process.env.SOCIAL_ACCOUNTS || '[]');
  let failed = false;
  for (const { src, e } of due) {
    const acc = accounts.find((a) => String(a.name).toLowerCase() === src.account.toLowerCase());
    if (!acc) { failed = true; console.error(`FAILED: no SOCIAL_ACCOUNTS entry named ${src.account}`); continue; }
    const image = /^https:/.test(e.image) ? e.image : `${src.site}${e.image}`;
    const { fb, ig } = src.captions(e);
    for (const [net, fn, text, id] of [['fb', postFacebook, fb, acc.fbPageId], ['ig', postInstagram, ig, acc.igUserId]]) {
      if (!id) continue;
      const key = `${e.date}|${e.path}|${src.account}|${net}`;
      if (posted[key]) { console.log('skip (already posted):', key); continue; }
      if (DRY) { console.log(`--- [DRY] ${key}\nimage: ${image}\n${text}\n`); continue; }
      try { posted[key] = { id: await fn(acc, image, text), at: new Date().toISOString() }; console.log('posted:', key); }
      catch (err) { failed = true; console.error('FAILED:', key, err.message); }
    }
  }
  if (!DRY) fs.writeFileSync(STATE, JSON.stringify(posted, null, 2) + '\n');
  if (failed) process.exit(1);
})();
