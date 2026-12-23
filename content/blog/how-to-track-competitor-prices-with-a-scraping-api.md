---
title: How to Track Competitor Prices with a Scraping API: Scrape.do Step by Step (2026)
description: A practical guide to building a competitor price tracker with a scraping API, covering what to track, legal and ethical checks, a Python example with Scrape.do, parsing prices, storing history, alerts, scheduling and credit costs.
date: 2026-12-23
category: saas
author: ToolKenzon Editorial
readTime: 11
tools: scrape-do, scraperapi
cover: book
---

*Affiliate note: ToolKenzon may earn a commission if you buy through the Scrape.do links in this article. It costs you nothing extra and it doesn't change what we say.*

**Short answer:** to track competitor prices with a scraping API, list the product pages you want to watch, check that collecting the data is allowed, then send each URL through a scraping API such as [Scrape.do](/go/scrape-do), parse the price from the returned HTML, save it with a timestamp and alert yourself when it changes. Run the job on a schedule (daily is enough for most shops) and only switch on JavaScript rendering or residential proxies for the pages that need them, because they cost more credits. At our last check, Scrape.do's free plan gave 1,000 credits a month and its paid plans started at $29 for 250,000. We have not tested these tools ourselves. This guide is based on each tool's official documentation and pricing pages, checked December 2026.

Knowing when a competitor drops a price, runs a sale or goes out of stock helps you price smarter, time your own promotions and spot trends early. Checking dozens of pages by hand every morning does not scale. A small script with a scraping API can do it for a few dollars a month. This guide builds that tracker step by step, with a working Python example, and explains how to keep costs and risks under control.

## What you need before you start

- **A list of product URLs** you want to track, ideally in a spreadsheet with your own matching product.
- **A Scrape.do account** (the free plan is enough to test) and its API token.
- **Python 3** with the `requests` and `beautifulsoup4` packages, or another language you prefer.
- **Somewhere to store results:** a CSV file is fine to start; a database later.
- **A schedule:** a cron job, a cloud function or a scheduled task.

![Scrape.do official website](/img/shots/scrape-do-home.jpg)

## Step 1: Decide what to track

More data is not always better. For each product, decide which fields you need:

| Field | Why it matters |
| --- | --- |
| Price | The main number you compare |
| Sale or list price | Shows whether a discount is running |
| Stock status | Out-of-stock competitors are an opportunity |
| Shipping cost | Changes the real price the buyer pays |
| Time of capture | Lets you build a price history |

Start with 20 to 50 products that matter most. You can add more once the tracker is reliable.

## Step 2: Check what is allowed

Before collecting anything, read the site's terms of use and robots.txt, and only collect publicly visible information such as prices. Do not log in to scrape, do not collect personal data, and keep your request rate low so you do not put load on the site. Laws differ between countries; if price data is central to your business, get legal advice. Some marketplaces and shops offer official APIs or product feeds, which are always the better option when available.

## Step 3: Test one page

Send a single request to see what comes back. Scrape.do takes your token and the target URL as parameters:

```python
import os, requests

params = {
    "token": os.environ["SCRAPEDO_TOKEN"],
    "url": "https://example.com/product/123",
}
resp = requests.get("https://api.scrape.do/", params=params, timeout=90)
print(resp.status_code, len(resp.text))
```

Open the returned HTML and search for the price. If it is there, the plain request works and costs 1 credit. If the price is missing because the page builds it with JavaScript, add `render=true`. If the request is blocked, try `super=true` for residential proxies. Both cost more credits, so use them only where needed. Our [Scrape.do API tutorial](/blog/how-to-use-scrape-do-api-tutorial) explains every parameter.

![Scrape.do documentation](/img/shots/scrape-do-docs.jpg)

## Step 4: Parse the price

Find a stable selector for the price. Many shops include structured data (JSON-LD) with the price, which is more reliable than the visible text:

```python
import json
from bs4 import BeautifulSoup

def extract_price(html):
    soup = BeautifulSoup(html, "html.parser")
    for tag in soup.find_all("script", type="application/ld+json"):
        try:
            data = json.loads(tag.string or "")
        except ValueError:
            continue
        items = data if isinstance(data, list) else [data]
        for item in items:
            offers = item.get("offers") if isinstance(item, dict) else None
            if isinstance(offers, list):
                offers = offers[0]
            if isinstance(offers, dict) and "price" in offers:
                return float(offers["price"]), offers.get("availability", "")
    return None, ""
```

If the page has no structured data, fall back to a CSS selector for the price element, and clean the text (remove currency symbols and thousands separators) before converting to a number.

## Step 5: Save a price history

Append each result to a CSV with the date, URL, price and availability:

```python
import csv, datetime

def save(rows, path="prices.csv"):
    with open(path, "a", newline="") as f:
        w = csv.writer(f)
        for r in rows:
            w.writerow([datetime.datetime.utcnow().isoformat(), *r])
```

After a few weeks you will have a history you can chart in a spreadsheet: when competitors discount, how deep and for how long.

## Step 6: Alert on changes

Compare each new price with the last saved price for the same URL. If it drops by more than a set amount, say 5 percent, or the product goes out of stock, send yourself an email or a chat message. Keep alerts few and meaningful; an alert for every one-cent change will soon be ignored.

## Step 7: Schedule the job

Run the script once a day with cron, a cloud scheduler or your hosting platform's task runner. Stagger requests with a short pause between them and handle errors with a retry that waits longer each time. Keep the number of parallel requests below your plan's concurrency limit.

## Step 8: Validate the data

A 200 response can still be a block page or an empty template. Check that each parsed price is a number in a sensible range, and track the share of failed or empty results per site. If it rises suddenly, the site has probably changed its layout and your selector needs updating.

![Scrape.do pricing page](/img/shots/scrape-do-pricing.jpg)

## Turning price data into decisions

A price history is only useful if it changes what you do. Start with a simple weekly review: list the products where a competitor is now cheaper than you, the products where you are much cheaper than everyone else, and any product that went out of stock at a competitor. The first group tells you where you may be losing sales. The second shows where you may be leaving margin on the table. The third is a short window where you can often hold your price, because shoppers have fewer places to buy.

Keep a note of what you changed and when, so you can see later whether a price move helped. Avoid matching every drop the moment it happens. Many shops run short promotions, and chasing each one can start a price war that hurts everyone's margin. A rule such as "review only if a competitor stays lower for three days" keeps you calm and saves credits, because you can check less often.

## How much will it cost?

At our last check, Scrape.do listed:

| Plan | Monthly price | Successful credits |
| --- | --- | --- |
| Free | $0 | 1,000 |
| Hobby | $29 | 250,000 |
| Pro | $99 | 1,250,000 |
| Business | $249 | 3,500,000 |

A simple page costs 1 credit; rendering and residential proxies cost more, and heavily protected sites can cost 25 credits or more per request. Scrape.do only charges successful requests, according to its pricing page.

**Example:** 500 products checked once a day is about 15,000 requests a month. At 1 credit each, that fits inside the $29 Hobby plan with plenty of room. If one shop needs rendering at 5 credits, those pages cost five times as much, so check that shop less often if you can. Our [Scrape.do pricing and credit guide](/blog/scrape-do-pricing-credit-guide) has more examples.

![Scrape.do request costs](/img/shots/scrape-do-request-costs.jpg)

## Scrape.do or ScraperAPI?

[ScraperAPI](/go/scraperapi) is another popular scraping API with a similar request model and structured data endpoints for some large sites. Both work for price tracking. Compare their free trials on your actual target pages, because success rates and credit costs differ from site to site.

## Common problems and fixes

| Problem | Fix |
| --- | --- |
| Price missing from HTML | Use `render=true` or read the JSON-LD data |
| Requests blocked | Slow down, try `super=true`, check the site allows it |
| Wrong price (for example, a related product) | Use a more specific selector or structured data |
| Prices in the wrong currency | Use the `geoCode` parameter or the site's region setting |
| Credits running out | Check less often, drop low-value products, avoid render where not needed |

## Which tool should you pick?

- **For a low-cost tracker with simple credit pricing:** [Scrape.do](/go/scrape-do).
- **For comparing success rates on hard sites:** test [ScraperAPI](/go/scraperapi) alongside it.

[Try Scrape.do's free plan on the official site](/go/scrape-do)

## FAQ

### Is it legal to scrape competitor prices?

Collecting publicly visible prices is common, but it depends on the site's terms and your country's laws. Do not log in, collect personal data or overload sites, and get legal advice if unsure.

### How often should I check competitor prices?

Daily is enough for most shops. Check more often only during big sales, because each check costs credits.

### Do I need JavaScript rendering?

Only if the price is not in the page's HTML. Test a plain request first, because rendering costs more credits.

### What is the cheapest way to start?

Use Scrape.do's free plan with 1,000 credits a month to test a handful of products, then move to a paid plan when the tracker works.

### Can I track prices without coding?

Some no-code tools offer price monitoring, but a scraping API with a short script gives more control and usually costs less at scale.

### How many products should I track at first?

Start with your top 20 to 50 products by revenue and two or three main competitors. That is enough to learn how the sites behave and what your credit use looks like before you scale up.

## Sources

Pricing checked December 2026.

- [Scrape.do official site, documentation and pricing](/go/scrape-do)
- [ScraperAPI official site](/go/scraperapi)
