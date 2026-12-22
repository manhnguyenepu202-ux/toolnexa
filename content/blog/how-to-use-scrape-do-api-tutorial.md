---
title: How to Use Scrape.do (2026): A Step-by-Step Web Scraping API Tutorial
description: How to use Scrape.do in 2026: get your token, send your first request in cURL, Python or Node.js, add rendering and residential proxies, and keep credits low.
date: 2026-12-22
category: saas
author: ToolKenzon Editorial
readTime: 11
tools: scrape-do, scraperapi
cover: book
---

*Affiliate note: ToolKenzon may earn a commission if you sign up for Scrape.do through links on this page. It doesn't change your price or what we say. We haven't run these examples against a paid Scrape.do account; the code follows Scrape.do's own documentation, and prices and parameters were checked on its official site on December 22, 2026.*

**Short answer:** To use Scrape.do, sign up for the free plan, copy your API token from the dashboard, and send a GET request to `https://api.scrape.do/` with two parameters: `token` and the URL-encoded `url` of the page you want. Scrape.do handles proxies, retries and blocks and returns the page. Add `render=true` for JavaScript pages and `super=true` for residential proxies, but only when the plain request fails, because they cost 5 and 10 credits instead of 1.

This tutorial is for marketers, founders and developers who need data from public web pages, such as prices, listings or search results, without running their own proxy servers. It covers the first request, the parameters that matter, how much each request costs and the mistakes that waste credits. If you only want plan prices, our [Scrape.do pricing guide](/blog/scrape-do-pricing-credit-guide) goes deeper on sizing a plan.

![Scrape.do home page: web scraping API with 1,000 free credits](/img/shots/scrape-do-home.jpg)

## What Scrape.do does

Scrape.do is a web scraping API. Instead of fetching a page from your own server, where it may be blocked, you send the address to Scrape.do. It sends the request through rotating datacenter, residential or mobile proxies, retries on a new IP when a request fails, can open the page in a headless browser, and returns the HTML (or Markdown) to you.

According to its documentation, the main pieces are:

- **Web Scraping API:** one endpoint for any URL, with options for rendering, proxies, country and headers.
- **Proxy Mode:** the same service used as a normal proxy server, useful for tools that already accept a proxy.
- **Async API:** submit many URLs as a job and collect results later or by webhook.
- **Ready-made scrapers:** dedicated endpoints for sites such as Amazon, Google, Walmart and Bing that return structured data.

The pricing page says every plan, including Free, unlocks every feature: datacenter, residential and mobile proxies, JavaScript rendering, browser interaction, geo-targeting in 160+ countries, sticky sessions and unlimited bandwidth. Plans differ in credits, concurrency and support.

## Step 1: Sign up and find your API token

Create a free account on the [Scrape.do website](/go/scrape-do). The free plan includes 1,000 successful credits a month and 5 concurrent requests, and Scrape.do's FAQ says no credit card is needed.

Your token is created automatically when you sign up and shown on the dashboard overview. Treat it like a password:

- Store it in an environment variable, for example `SCRAPEDO_TOKEN`.
- Never paste it into code you commit to GitHub or share in a screenshot.

## Step 2: Send your first request

The documentation's first test calls httpbin, a service that echoes the request back. That is the safest place to start, because you can see exactly what reached the target site.

![Scrape.do documentation Getting Started page with a test request](/img/shots/scrape-do-docs.jpg)

### With cURL

```bash
curl --location --request GET "https://api.scrape.do/?token=$SCRAPEDO_TOKEN&url=https://httpbin.co/anything"
```

### With Python

Python's `requests` library encodes the target URL for you when you pass it in `params`, which avoids the most common beginner error.

```python
import os
import requests

params = {
    "token": os.environ["SCRAPEDO_TOKEN"],
    "url": "https://httpbin.co/anything",
}
resp = requests.get("https://api.scrape.do/", params=params, timeout=90)

print(resp.status_code)
print("Cost:", resp.headers.get("Scrape.do-Request-Cost"))
print("Credits left:", resp.headers.get("Scrape.do-Remaining-Credits"))
print(resp.text[:500])
```

### With Node.js (18 or later)

```javascript
const params = new URLSearchParams({
  token: process.env.SCRAPEDO_TOKEN,
  url: "https://httpbin.co/anything",
});

const res = await fetch(`https://api.scrape.do/?${params}`);
console.log(res.status, res.headers.get("Scrape.do-Request-Cost"));
console.log((await res.text()).slice(0, 500));
```

Save the Node example as an `.mjs` file so top-level `await` works.

**Why the two headers matter:** Scrape.do's request cost page says every successful response carries `Scrape.do-Request-Cost` (credits used by that request) and `Scrape.do-Remaining-Credits` (credits left on your plan). Log both from day one. They are the only reliable way to know what a target really costs you.

## Step 3: Encode the target URL

In API mode, the page you want must be URL-encoded, because its own `?` and `&` characters would otherwise be read as Scrape.do parameters. A product page like `https://example.com/item?id=5&color=red` breaks silently if you paste it into the query string as is.

- In Python, pass it in `params` (as above) or use `urllib.parse.quote(url, safe="")`.
- In JavaScript, use `URLSearchParams` or `encodeURIComponent(url)`.
- In cURL, use `--data-urlencode "url=..."` together with `-G`.

Only HTTP and HTTPS targets are supported. Proxy Mode, covered below, does not need encoding.

## Step 4: Add only the parameters you need

Scrape.do has many options. These are the ones most projects use, with the defaults the documentation lists:

| Parameter | What it does | Default |
|---|---|---|
| `render=true` | Opens the page in a headless browser so JavaScript runs | false |
| `super=true` | Uses residential and mobile proxies instead of datacenter IPs | false |
| `geoCode=us` | Sends the request from a chosen country | none |
| `sessionId=123` | Keeps the same IP across requests (sticky session) | none |
| `waitSelector=.price` | Waits for an element to appear (with rendering) | none |
| `blockResources` | Blocks CSS, images and fonts in the browser | true |
| `output=markdown` | Returns Markdown instead of raw HTML | raw |
| `device=mobile` | Requests the mobile version of a page | desktop |
| `timeout` | Maximum time for the request in milliseconds | 60000 |

`output=markdown` is worth knowing if you feed pages to ChatGPT, Claude or another AI model: Markdown is shorter and cleaner than HTML, so you send fewer tokens.

A request with options in Python looks like this:

```python
params = {
    "token": os.environ["SCRAPEDO_TOKEN"],
    "url": "https://example.com/products",
    "render": "true",
    "waitSelector": ".product-card",
    "geoCode": "us",
}
resp = requests.get("https://api.scrape.do/", params=params, timeout=120)
```

## Step 5: Understand what each request costs

This is the step that saves the most money. Scrape.do charges credits per successful request, and the cost depends on the options you choose and, for some sites, on the domain itself.

![Scrape.do request costs: 1, 5, 10 or 25 credits by request type](/img/shots/scrape-do-request-costs.jpg)

| Request type | Credits |
|---|---|
| Normal request (datacenter proxy) | 1 |
| Datacenter + headless browser (`render=true`) | 5 |
| Residential or mobile (`super=true`) | 10 |
| Residential or mobile + headless browser | 25 |

Some domains carry their own fixed price, because Scrape.do turns on stronger settings for them automatically. On December 22, 2026 the list included Google at 10 credits, G2 at 25, Shein at 50, Shopee at 100 and Sainsbury's at 200, while Amazon pages routed through its Amazon Scraper API cost 1. If you send stricter settings than a domain's default, the higher cost applies.

**What counts as successful:** the documentation bills status codes 2XX, 400, 404 and 410. Timeouts, blocks and other failures are free. A 404 is billed, so remove dead URLs from your list instead of retrying them. If a site returns a 200 with a useless block page, Scrape.do asks you to contact support to set a custom rule.

**Our math:** 20,000 product pages a month at 1 credit each is 20,000 credits, well inside the $29 Hobby plan's 250,000. If the same pages need `super=true` and `render=true`, that becomes 500,000 credits and pushes you to the $99 Pro plan. The same job can cost 25 times more depending on two parameters, which is why you test before you scale.

## Step 6: Use the "cheapest first" pattern

Most beginners turn on every option to be safe. That is the fastest way to burn a plan. Try this order on 20 to 50 sample URLs:

1. Plain request (1 credit). Check whether the data you need is in the returned HTML.
2. If the page is blocked, add `super=true` (10 credits).
3. If the data is loaded by JavaScript and missing from the HTML, add `render=true` (5, or 25 with `super`).
4. Use `waitSelector` rather than long fixed waits when rendering.

Write down which setting each target needs, then hard-code it per site. Our [Scrape.do vs ScraperAPI comparison](/compare/scrape-do-vs-scraperapi) shows why cost per protected page is where these tools differ most.

## Step 7: Parse the page into data

Scrape.do returns the page; turning it into rows is your job. In Python, BeautifulSoup is the usual choice. This example uses a public practice site built for scraping exercises:

```python
from bs4 import BeautifulSoup

params = {"token": os.environ["SCRAPEDO_TOKEN"], "url": "https://quotes.toscrape.com/"}
html = requests.get("https://api.scrape.do/", params=params, timeout=90).text
soup = BeautifulSoup(html, "html.parser")

for q in soup.select(".quote"):
    text = q.select_one(".text").get_text(strip=True)
    author = q.select_one(".author").get_text(strip=True)
    print(author, "|", text[:60])
```

Always check that the fields you expect are present. A 200 response can still be an empty template or a "please verify" page, and you pay for it. If the field is missing on several pages in a row, stop the job and investigate.

## Step 8: Scale up with Proxy Mode or the Async API

**Proxy Mode** lets tools that accept a proxy, such as a crawler framework or a browser automation script, use Scrape.do without code changes. The documentation gives the address `pm.scrape.do` on port `8080`, with your token as the username and parameters (for example `render=false&super=true&geoCode=us`) as the password. Your client must trust Scrape.do's CA certificate, or you have to turn off SSL verification for that connection.

**The Async API** is for big batches. You send a list of URLs to `https://q.scrape.do/api/v1/jobs` with your token in an `X-Token` header, get a job ID back immediately, then collect results by polling or a webhook. It runs in a separate pool worth about 30% of your plan's concurrency, so it doesn't slow down your normal requests. Results are kept for 3 days, so save them before then.

| Plan | API concurrency | Async concurrency |
|---|---|---|
| Free | 5 | 2 |
| Hobby | 10 | 3 |
| Pro | 50 | 15 |
| Business | 100 | 30 |
| Advanced | 200 | 60 |

## Scrape.do pricing in December 2026

![Scrape.do pricing plans: Hobby, Pro, Business and Advanced](/img/shots/scrape-do-pricing.jpg)

| Plan | Monthly price | Successful credits | Concurrent requests |
|---|---|---|---|
| Free | $0 | 1,000 | 5 |
| Hobby | $29 | 250,000 | 10 |
| Pro | $99 | 1,250,000 | 50 |
| Business | $249 | 3,500,000 | 100 |
| Advanced | $699 | 10,000,000 | 200 |
| Enterprise | Custom | Custom | Custom |

*Checked on scrape.do on December 22, 2026. Prices can change.* Business adds premium residential and mobile proxies, dedicated support and team management; Advanced adds custom anti-bot strategies, a custom SLA and a Slack support channel. Yearly billing gives up to 20% off (10 months for the price of 12), but you have to ask for it through chat or support. When credits run out, requests stop until you upgrade or buy more, so there is no surprise overage bill.

[Start free with 1,000 Scrape.do credits](/go/scrape-do)

## Common mistakes and how to fix them

- **Unencoded target URL:** parameters from the target page end up as Scrape.do parameters. Pass the URL through `params` or encode it.
- **Rendering everything:** `render=true` costs five times more. Use it only for pages whose data is loaded by JavaScript.
- **Retrying 404s:** they are billed. Remove dead links from your queue.
- **Ignoring concurrency:** sending more parallel requests than your plan allows gets them rejected. Use a worker pool just under your limit.
- **Token in code:** keep it in an environment variable or a secrets manager.
- **No budget limit:** add a daily credit cap in your own script, read from `Scrape.do-Remaining-Credits`, so a bug can't empty your plan overnight.

## Scrape responsibly

A scraping API is a technical tool, not permission. Check each site's terms and robots rules, prefer an official API or data feed when one exists, avoid collecting personal data without a lawful reason, keep request rates reasonable and don't bypass logins or paywalls. If a business depends on scraped data, ask a lawyer. Our guide on [testing a tool before you pay](/blog/test-ai-tool-before-you-pay) also applies here: use the free credits to confirm the data you need is reachable first.

## Who should use Scrape.do

- **Developers and analysts** who need data from protected sites and want to pay per successful page.
- **Price and stock monitoring** for e-commerce teams that check hundreds or thousands of product pages.
- **AI and automation builders** who need clean page text, especially with `output=markdown`. If you also need brand logos and company data, compare it with [Context.dev](/blog/context-dev-first-look).

It is less useful if the site already offers an official API, or if you only need a few friendly pages a week. You can see our scores and the cons we found in the [Scrape.do review](/tools/scrape-do).

## FAQ

### Is Scrape.do free to use?

Yes, there is a free plan with 1,000 successful credits a month and 5 concurrent requests, and Scrape.do says it needs no credit card. Every feature is included, so you can test rendering and residential proxies before paying. A plain request costs 1 credit, so 1,000 credits go much further on simple pages than on protected ones.

### How do I get my Scrape.do API token?

The token is created automatically when you sign up and appears on your Scrape.do dashboard overview. You pass it as the `token` parameter in API mode, as the `X-Token` header for the Async API, or as the username in Proxy Mode. Store it in an environment variable and never commit it to a code repository.

### Do I need to know how to code to use Scrape.do?

Basic coding helps. You can make your first request with a single cURL command or in Postman, which the documentation links to, but turning pages into usable data usually takes a short Python or JavaScript script. Scrape.do also lists integrations and ready-made scrapers for sites like Amazon and Google, which return structured data.

### When should I use render=true?

Use `render=true` only when the data you need is missing from the plain HTML because the page loads it with JavaScript. Rendering costs 5 credits instead of 1, or 25 with residential proxies. Test a plain request first, check the HTML for your field, and add rendering only for the sites that really need it.

### Does Scrape.do charge for failed requests?

No. Scrape.do charges only for successful responses, and its documentation lists 2XX, 400, 404 and 410 status codes as billed. Timeouts, blocks and errors are free. Because 404 responses are billed, clean dead URLs out of your list, and contact support if a site returns unusable pages with a success code.

## Sources

Checked December 22, 2026.

- [Scrape.do documentation: Getting Started](https://scrape.do/documentation/)
- [Scrape.do documentation: Request Costs](https://scrape.do/documentation/request-costs/)
- [Scrape.do documentation: Proxy Mode](https://scrape.do/documentation/proxy-mode/)
- [Scrape.do documentation: Async API](https://scrape.do/documentation/async-api/)
- [Scrape.do pricing](https://scrape.do/pricing/)
