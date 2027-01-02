// IndexNow: tells Bing and other participating engines which pages are new or changed.
// Runs once after each deploy, on the first visit to the live domain (so local copies never submit).
// Google does not take part in IndexNow; it reads /sitemap.xml.
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const site = require('../config');
const { ROUTES } = require('../routes');

const KEY = '16f10ac38a13b879b0044a9219978ffd';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
// Kept outside the app folder so a redeploy does not forget what was already sent.
const STATE = path.join(os.homedir(), '.toolkenzon-indexnow.json');
let started = false;
let status = {};

// Only the parts a search engine cares about, so menus and assets don't count as a change.
function signature(html) {
  const title = (html.match(/<title>[\s\S]*?<\/title>/i) || [''])[0];
  const desc = (html.match(/<meta name="description"[^>]*>/i) || [''])[0];
  const main = (html.match(/<main[\s\S]*<\/main>/i) || [''])[0];
  const text = main.replace(/<(script|style|form)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  return crypto.createHash('sha1').update(title + desc + text).digest('hex');
}

function changedPages(known) {
  const out = [];
  for (const [p, render] of Object.entries(ROUTES)) {
    const url = `${site.url}${p}`;
    const sig = signature(render());
    if (known[url] !== sig) out.push({ url, sig });
  }
  return out;
}

async function submitChanged() {
  let known = {};
  try { known = JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch { /* first run */ }
  const changed = changedPages(known);
  status = { at: new Date().toISOString(), total: Object.keys(ROUTES).length, changed: changed.length };
  if (!changed.length) return;
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: site.domain, key: KEY, keyLocation: `${site.url}/${KEY}.txt`, urlList: changed.map((c) => c.url) }),
    signal: AbortSignal.timeout(30000)
  });
  status.http = res.status;
  // 200 = received, 202 = received, key check pending. Anything else is retried after the next deploy.
  if (res.status === 200 || res.status === 202) {
    changed.forEach((c) => { known[c.url] = c.sig; });
    try { fs.writeFileSync(STATE, JSON.stringify(known)); } catch (e) { status.saveError = e.code; }
  }
  return res.status;
}

// A new key can be refused (403) until the engine has fetched the key file, so try again later.
const RETRY_MINUTES = [5, 20, 60];

function run(attempt = 0) {
  submitChanged()
    .then((http) => {
      if (http >= 400 && attempt < RETRY_MINUTES.length) setTimeout(() => run(attempt + 1), RETRY_MINUTES[attempt] * 60000).unref();
    })
    .catch((e) => { status = { at: new Date().toISOString(), error: e.message }; });
}

function onVisit(host) {
  if (started || host !== site.domain) return;
  started = true;
  setTimeout(run, 10000).unref();
}

module.exports = { KEY, onVisit, changedPages, lastStatus: () => status };
