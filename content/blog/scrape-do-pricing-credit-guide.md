---
title: Scrape.do Pricing (2026): What Each Request Costs
description: Scrape.do pricing in December 2026: Free to Advanced plans, credit multipliers for rendering and residential proxies, and how to size a plan.
date: 2026-12-11
category: saas
author: ToolKenzon Editorial
readTime: 8
tools: scrape-do, scraperapi
cover: book
---

*Affiliate note: ToolKenzon may earn a commission if you buy through the Scrape.do links in this article. It costs you nothing extra and it doesn't change what we say.*

**Short answer:** Scrape.do starts free with 1,000 successful credits a month, then $29 for 250,000, $99 for 1,250,000 and $249 for 3,500,000. A simple page costs 1 credit; protected pages can cost 25 or more. Size your plan from a free test. We have not benchmarked it ourselves.

![Scrape.do official website](/img/shots/scrape-do.jpg)

## Scrape.do plans in December 2026

| Plan | Monthly | Successful credits | Concurrent requests | Cost per 1,000 credits |
|---|---|---|---|---|
| Free | $0 | 1,000 | 5 | $0 |
| Hobby | $29 | 250,000 | 10 | About $0.11 |
| Pro | $99 | 1,250,000 | 50 | About $0.08 |
| Business | $249 | 3,500,000 | 100 | About $0.07 |
| Advanced | $699 | 10,000,000 | 200 | About $0.06 |

[See today's Scrape.do prices on the official site](/go/scrape-do)

Checked December 11, 2026. The page says every plan includes all features and charges only for successful responses. It also listed premium residential and mobile proxies under Business, so ask if you need those on a lower tier.

## Credit multipliers decide everything

| Request type | Credits |
|---|---|
| Datacenter proxy, plain HTML | 1 |
| JavaScript rendering | 5 |
| Residential or mobile proxy | 10 |
| Residential or mobile plus rendering | 25 |

Many popular sites have their own fixed price in the documentation: we noted Google at 10, G2 at 25 and some retail and travel sites at 75 to 200. Look up your target before you estimate.

## Size a plan in four steps

1. Run 50 real URLs on the free plan.
2. Read the cost reported on each response.
3. Average it and multiply by monthly pages.
4. Add 20% headroom, because there is no pay-as-you-go overage.

| Job | Credits a month | Plan |
|---|---|---|
| 100,000 simple pages | 100,000 | Hobby |
| 100,000 search pages at 10 | 1,000,000 | Pro |
| 100,000 protected pages at 25 | 2,500,000 | Business |

## A cheap request strategy

Try the plain request first and upgrade only when it fails: add residential proxies, then rendering. Cache pages you already fetched. Request only the pages that changed. Stop retrying a URL that returns 404; some error statuses are billed.

![ScraperAPI, a larger rival](/img/shots/scraperapi.jpg)

## Billing rules to know

- Cancelling removes remaining credits, according to user reports. Use them first.
- There is no overage: requests stop at your limit.
- Refunds are narrow, mainly within three days.
- Yearly billing has been offered as two months free, arranged through support.
- Terms and privacy policy date from 2022 and give no street address.

## Scrape responsibly

A scraping API does not give permission. Check each site's terms and robots rules, prefer official APIs, avoid personal data unless you have a lawful basis, keep request rates reasonable and do not bypass logins or paywalls. Ask a lawyer for commercial projects that depend on scraped data.

[Check Scrape.do pricing](/go/scrape-do)

## Alternatives

[ScraperAPI](/tools/scraperapi) is the better-known rival; see [Scrape.do vs ScraperAPI](/compare/scrape-do-vs-scraperapi). Our scoring is in the [Scrape.do review](/tools/scrape-do).

## What to log from day one

For every request record the URL, status, credits used, time taken and whether the returned page contained the data you wanted. A 200 response can still be a block page or an empty template, and you pay for it. Validate a few fields, such as a title and a price, and alert when the share of invalid pages rises. This is how you notice a site change before your data goes stale.

## Handling concurrency

Your plan limits parallel requests. Use a queue with a fixed number of workers just under the limit, with a pause and a longer delay after errors. Respect the target: a slower job that finishes is better than a fast one that gets blocked and burns credits on retries. The asynchronous option can help for large batches.

## A budget example

A price monitor checks 2,000 products on three shops daily, about 180,000 pages a month. If all are simple, Hobby covers it. If one shop needs rendering at 5 credits, the total becomes 60,000 times 5 plus 120,000, or 420,000 credits, which needs Pro at $99. Checking that shop every other day instead cuts it to 270,000, still just over Hobby. Frequency is often the cheapest lever, so ask how fresh the data really has to be.

## Build or buy

Running your own proxies and headless browsers looks cheaper until you count maintenance. Blocks change, browsers need memory and someone has to be on call. A managed API is usually worth it for small teams. If you fetch only a few friendly pages with an official feed or API available, you need neither.

## Storing and sharing data

Keep raw pages only as long as needed. Strip personal information you did not need to collect. Document where each dataset came from and when. If you sell or publish results, check rights to the content itself: facts may be usable where descriptions and photos are not.

## A first integration in an afternoon

Sign up for the free plan and store the token in an environment variable, never in code you commit. Send one request to a page you own or one that permits automated access, and print the status and credit cost. Add rendering only if the data is missing from the plain HTML. Parse two or three fields and save them to a file with the time of capture. Then schedule the job and add an alert for failures. This small version tells you more about cost and reliability than any comparison table.

## Handling errors sensibly

Separate errors that are worth retrying from those that are not. Timeouts and temporary blocks may succeed later with a delay. A missing page will not. Put a hard cap on retries per URL, because a bug that retries forever can empty a plan overnight. Keep a daily credit budget in your own code and stop the job when it is reached, then investigate before raising it.

## When to upgrade

Move up when you hit your concurrency limit and jobs finish too late, or when you run short of credits two months in a row. A single busy week is not a reason. Before upgrading, check whether caching or checking less often would solve it for free.

## Questions for support before you pay

What happens to unused credits at renewal and at cancellation? Which statuses are billed? What is the fixed cost of your target domains? Can premium proxies be used on your tier? Save the answers with your account notes.

## Watching your spend

Credit use drifts. A site adds a check, your script starts rendering every page, or a new target carries a fixed price. Log the credit cost returned with each response and add it up daily by target. Set a simple alert when the daily total is far above normal, and another when the remaining balance falls below a week of use. Review the most expensive target once a month and ask whether an official feed or API now exists, whether you need every page, and whether rendering is still required. Small changes there usually save more than switching providers.

## FAQ

### Is Scrape.do free?

There is a free plan with 1,000 successful credits a month and 5 concurrent requests.

### How much does one request cost?

From 1 credit for a plain datacenter request to 25 for residential with rendering, with higher fixed prices for some sites.

### Do failed requests cost credits?

The company charges for successful responses. Its documentation lists some error statuses as billed, so check the current rules.

### What happens when credits run out?

Requests stop until you upgrade or the plan renews. Set an alert on your remaining balance.

## Sources

Pricing checked December 2026.

- [Scrape.do pricing](https://scrape.do/pricing/)
- [Trustpilot: Scrape.do](https://www.trustpilot.com/review/scrape.do)
