---
title: Catch-All Email Verification With BounceBan (2026): Costs
description: What a catch-all address is, how BounceBan verifies it, what credits cost in December 2026, and how to test the results on your own list.
date: 2026-12-11
category: email-marketing
author: ToolKenzon Editorial
readTime: 8
tools: bounceban, zerobounce, allegrow
cover: book
---

*Affiliate note: ToolKenzon may earn a commission if you buy through the BounceBan or ZeroBounce links in this article. It costs you nothing extra and it doesn't change what we say.*

**Short answer:** BounceBan is built to judge catch-all addresses that many verifiers mark as risky. A 10,000-credit pack was shown at $34 on the monthly subscription option, about $40 pay-as-you-go. Test it with a small real send before trusting any accuracy claim. We have not run our own benchmark.

![BounceBan official website](/img/shots/bounceban.jpg)

## What is a catch-all address?

A catch-all domain accepts mail sent to any address, whether or not a real mailbox exists. When a verifier asks the server about a name, the answer is "yes" every time, so ordinary tools label the result risky or unknown. B2B lists often contain many of these, and throwing them all away loses real prospects.

## How BounceBan approaches it

The company says it uses its own signals to verify catch-all and gateway-protected addresses without sending any message. Its pages quote accuracy of more than 97% and different coverage figures in different places, from 83% to over 90% of catch-alls. Treat these as claims, not guarantees.

## What it costs

| Monthly volume | Pay-as-you-go | Subscription | Per 1,000 |
|---|---|---|---|
| 10,000 | About $40 | $34 | $3.40 to $4.00 |
| 50,000 | About $175 | $149 | $2.98 to $3.50 |
| 100,000 | About $300 | $255 | $2.55 to $3.00 |
| 1,000,000 | About $1,700 | $1,450 | $1.45 to $1.70 |

[See today's BounceBan prices on the official site](/go/bounceban)

The 10,000 subscription price was checked December 11, 2026; the other figures are from November. The page says the subscription is 15% off, and one credit covers one successful verification. Single checks in free mode cost nothing. The Sync feature for CRMs is a separate subscription.

## Test it before you trust it

1. Take 1,000 addresses across many domains, including your catch-alls.
2. Verify them and keep the results by category.
3. Send a normal, wanted email to the addresses marked deliverable, in small batches.
4. Count hard bounces by category.
5. Stop at once if bounces climb above your usual level.
6. Compare with another verifier on the same 1,000 if the stakes are high.

A bounce rate under about 2% is a common target for cold senders. Watch your own sender reputation, not just the tool's score.

![ZeroBounce, a broader alternative](/img/shots/zerobounce.jpg)

## Benchmarks disagree

In July 2026, ZeroBounce published a test that put BounceBan at 86% accuracy against its own 98%, with consumer mail such as Yahoo the weakest. A test by Allegrow placed BounceBan just behind ZeroBounce. Both companies sell competing products and each method had gaps. The practical lesson: BounceBan is aimed at business catch-alls, and a list heavy in consumer addresses may be better served elsewhere.

## Read the guarantee and legal pages

Purchases are non-refundable. The bounce guarantee is narrow: it covers addresses marked deliverable that hard bounce, sent soon after verification, on a list of a minimum size, claimed within days. Terms and privacy notice date from 2022. If you upload client data, ask for a data processing agreement first.

## Verification is not permission

A valid address does not mean you may email it. US commercial email must follow CAN-SPAM, including honest headers, a postal address and a working opt-out. Other regions, including the EU, UK and Canada, have stricter consent rules. Check them before you send.

[Check BounceBan pricing](/go/bounceban)

## Alternatives

[ZeroBounce](/tools/zerobounce) adds more deliverability tools, [Allegrow](/tools/allegrow) targets B2B outbound and [MillionVerifier](/tools/millionverifier) competes on price. See [BounceBan vs ZeroBounce](/compare/bounceban-vs-zerobounce), our [best email verification tools](/blog/best-email-verification-tools) and the [BounceBan review](/tools/bounceban). For the sending side, use our [email deliverability checklist](/blog/email-deliverability-checklist).

## Cleaning a list in the right order

First remove duplicates, obvious typos and role addresses you do not want. Remove anyone who unsubscribed or complained; they must never return through a verification job. Then verify. Send to deliverable results first, hold risky ones back, and drop undeliverable ones. Verify again if the list sits for a few months, since people change jobs.

## Using the API without double charges

BounceBan's documentation warns that each submission costs a credit. Submit once, store the job ID and poll for the result instead of resubmitting. Log what you sent so a retry in your code does not buy the same answer twice. Some addresses take one to six minutes, so design for waiting.

## A worked cost example

A team of three sales reps sends 2,000 new prospects each a month, 6,000 in total. A 10,000 pack covers one month with room for retries, and unused pay-as-you-go credits do not expire according to the company, so irregular senders should prefer that over a subscription. At 30,000 a month, compare the subscription tiers. If only your catch-alls need checking, you can run a cheaper verifier first and send just the risky results to BounceBan, which lowers the bill; compare the combined cost with running everything once.

## What a healthy sending routine looks like

Warm new mailboxes slowly, authenticate your domain with SPF, DKIM and DMARC, and keep volumes steady. Write relevant messages to people who have a plausible reason to hear from you. Verification removes dead addresses; it cannot make an unwanted email welcome. Watch complaint rates as closely as bounces, because complaints damage reputation faster.

## Questions for your data protection lead

Where is uploaded data processed and stored? How long is it kept, and can you delete it? Are results or addresses used to build profiles or shared? Our reading of the privacy notice found language about profiles of business people, so get a clear written answer before uploading client lists.

## How to read the results

Treat each label as a decision. Deliverable addresses go into your normal sequence. Undeliverable ones are deleted. Risky or unknown ones are held: send to a very small sample only if the contacts are valuable, and stop at the first sign of bounces. Keep the verification date next to each record, so you know how old the answer is. Do not merge results from two tools by taking whichever says yes; that selects the optimistic mistake every time.

## When you do not need it

A newsletter list collected with double opt-in rarely needs catch-all verification, because every subscriber has already clicked a link in an email. Fix your signup form instead: confirm addresses, block obvious typos and remove people who have not engaged for a long time. Paying to verify a healthy opt-in list adds cost without changing much. Catch-all checking matters most for business outreach built from research, where nobody has confirmed the address and a high bounce rate can hurt the domain you rely on.

## Comparing tools fairly

If you test two verifiers, give them the same list on the same day and record both answers before sending anything. Then send to a sample from each disagreement group: addresses one tool calls deliverable and the other does not. That group is where the tools differ, so it tells you more than the thousands they agree on. Keep the sample small to protect your domain, and judge by hard bounces. Compare price per useful answer, meaning an answer you can act on, instead of price per credit. A cheaper tool that leaves half your list unknown may cost more in lost prospects.

## FAQ

### Does BounceBan send emails to check addresses?

No. The company says it verifies without sending messages.

### How much does BounceBan cost per email?

About $0.0034 to $0.004 at 10,000 credits, falling at higher volumes.

### Is catch-all verification accurate?

No method is certain. Vendors' tests disagree, so measure bounces on your own list with a small batch.

### Do credits expire?

BounceBan says pay-as-you-go credits do not expire. Confirm in your account before buying a large pack.

## Sources

Pricing checked December 2026; volume prices from November 2026.

- [BounceBan pricing](https://bounceban.com/pricing)
- [ZeroBounce benchmark](https://www.zerobounce.net/benchmark)
- [Allegrow: BounceBan review](https://www.allegrow.co/knowledge-base/bounceban-vs-allegrow-review)
