---
title: How to Clean an Email List in 7 Steps (2026): Bounces, Catch-alls and Inactive Subscribers
description: How to clean an email list: remove hard bounces, verify addresses, handle catch-all and role emails, re-engage inactive subscribers, and how often to clean, with ZeroBounce and BounceBan.
date: 2026-12-23
category: email-marketing
author: ToolKenzon Editorial
readTime: 9
tools: zerobounce, bounceban, millionverifier
cover: mail
---

*Affiliate note: ToolKenzon may earn a commission if you buy through the ZeroBounce or BounceBan links in this article. It costs you nothing extra and it doesn't change what we say.*

**Short answer:** To clean an email list, **export it, remove hard bounces and unsubscribes, run it through an email verifier, delete invalid addresses, decide what to do with catch-all and risky results, then re-engage or remove inactive subscribers**. Clean a marketing list every few months, and always before importing an old list or sending a large campaign. For mixed consumer and business lists, [ZeroBounce](/tools/zerobounce) is the steadier all-rounder, from $99 a month or pay-as-you-go. For B2B lists full of catch-all addresses, [BounceBan](/tools/bounceban) costs $34 per 10,000 credits. We have not tested these tools ourselves.

## Why cleaning matters

Sending to addresses that don't exist raises your bounce rate, and mailbox providers read high bounce and complaint rates as a sign of a careless or spammy sender. That can push your mail into spam folders for everyone, including the subscribers who want it. A clean list also costs less, because most email platforms charge by contact. Our [email deliverability checklist](/blog/email-deliverability-checklist) covers the other settings that matter.

## Step 1: export and back up the list

Export your full list from your email platform as a CSV, including engagement columns such as last open, last click and signup date. Keep an untouched copy before you delete anything.

## Step 2: remove what your platform already knows is bad

- **Hard bounces** from past sends.
- **Unsubscribes and spam complaints.** Never re-add them.
- **Obvious junk:** test addresses, typos like "gmial.com", duplicates.

## Step 3: run an email verifier

A verifier checks whether each address can receive mail without sending a message. Upload the CSV and you get each address back with a result such as valid, invalid, catch-all, unknown, disposable or role-based.

![ZeroBounce home page](/img/shots/zerobounce.jpg)

## Step 4: act on each result

| Result | What it means | What to do |
|---|---|---|
| Valid | Mailbox exists | Keep |
| Invalid | Mailbox doesn't exist | Delete |
| Disposable | Temporary address | Delete for marketing |
| Role-based (info@, sales@) | Shared inbox | Keep only if they opted in; send carefully |
| Catch-all | Domain accepts all mail, so the mailbox can't be confirmed | Use a catch-all verifier or send small batches |
| Unknown | Server didn't answer | Re-check later or treat as risky |
| Spam trap / abuse (where flagged) | Risky addresses | Delete |

## Step 5: deal with catch-all addresses

Catch-all domains are common in business email. A standard verifier can only say "catch-all", which leaves a big part of a B2B list in doubt. Two options:

- **Use a verifier that resolves catch-alls.** BounceBan focuses on catch-all and gateway-protected addresses and gives a verdict on almost every one. Our [BounceBan catch-all guide](/blog/bounceban-catch-all-verification-guide) explains how.
- **Send in small batches** to catch-all addresses and watch bounces before sending the rest.

## Step 6: re-engage inactive subscribers

Valid isn't the same as interested. People who haven't opened or clicked in 6 to 12 months drag engagement down. Send them a short re-engagement series, for example two or three emails asking if they still want to hear from you. Keep anyone who clicks; remove or suppress the rest. Note that some email apps load images automatically, so clicks are a more reliable sign than opens.

## Step 7: keep it clean

- Use double opt-in or real-time verification on signup forms.
- Remove hard bounces after every send (most platforms do it automatically).
- Re-verify the whole list every 3 to 6 months, and before any big send to an older list.
- Never buy lists.

## Verifiers compared

| | ZeroBounce | BounceBan | MillionVerifier |
|---|---|---|---|
| Starts at | $99/mo, or pay-as-you-go | $34 per 10k credits | $89 per 50k credits |
| Strength | Broad deliverability toolkit, unknown results free | Catch-all verdicts, credits don't expire | Lowest price per million |
| Weakness | Higher cost per check | Weaker on consumer domains in a rival benchmark | Accuracy complaints |
| Best for | Mixed consumer and business lists | B2B outbound and agencies | Very large budget cleans |

### ZeroBounce

[ZeroBounce](/tools/zerobounce) adds email finding, activity data, warm-up, inbox placement tests and monitoring to verification. It costs more per check than specialists, and billing surprises lead its one-star reviews, so check pricing before you buy credits.

[Try ZeroBounce](/go/zerobounce)

![BounceBan home page](/img/shots/bounceban.jpg)

### BounceBan

[BounceBan](/tools/bounceban) verifies without sending mail and is strong on catch-all business addresses. It is verification only, with no warm-up or monitoring, and purchases are non-refundable. See [BounceBan vs ZeroBounce](/compare/bounceban-vs-zerobounce).

[Try BounceBan](/go/bounceban)

### MillionVerifier

[MillionVerifier](/tools/millionverifier) is the budget option for very large lists, with credits that never expire. User complaints centre on accuracy. Our [best email verification tools](/blog/best-email-verification-tools) roundup compares all four we reviewed.

## Signs your list needs cleaning now

- Your bounce rate on the last campaign was noticeably higher than usual.
- Open and click rates have dropped steadily for several sends.
- You're about to send to a list that hasn't been mailed in six months or more.
- You imported contacts from an event, an old tool or a partner.
- Your email platform warned you about bounces or complaints.

## Worked example: cleaning a 10,000-contact list

These numbers are an illustration, not results from a real list. Say a store has 10,000 contacts and hasn't cleaned in a year:

1. The platform already shows 150 hard bounces and 300 unsubscribes. Remove them: 9,550 left.
2. Duplicates and obvious typos: 50 removed. 9,500 left.
3. The verifier marks 400 invalid and 100 disposable. Delete them: 9,000 left.
4. 900 come back as catch-all. The store runs them through a catch-all verifier, which marks 600 as deliverable and 300 as risky. The risky ones are moved to a separate segment and sent to later in small batches.
5. 2,000 contacts haven't clicked in 12 months. A three-email re-engagement series brings back 300; the other 1,700 are suppressed.

Result: about 7,000 active, verified contacts, a lower platform bill and a list that mailbox providers are more likely to trust.

## Cleaning a B2B list vs a consumer list

B2B lists have more catch-all domains, role addresses and people changing jobs, so they decay faster and need catch-all handling. Consumer lists have more typos, disposable addresses and big free mail providers. Choose your verifier for the kind of list you have: a catch-all specialist for B2B, an all-round tool for mixed or consumer lists.

## FAQ

**How often should I clean my email list?** Every 3 to 6 months for an active list, and always before sending to an old or imported list.

**What is a good bounce rate?** Aim to keep it well under 2%. Higher rates suggest the list needs cleaning.

**Should I delete catch-all emails?** Not automatically. Verify them with a catch-all verifier or send to them in small batches and remove those that bounce.

**Can I clean my list for free?** You can remove bounces, unsubscribes and inactive contacts yourself. Most verifiers offer free single checks or small trial credits, but bulk cleaning is paid.
