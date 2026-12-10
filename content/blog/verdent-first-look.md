---
title: Verdent First Look (2026): Parallel AI Coding Agents, Credit Pricing
description: Verdent runs several AI coding agents in parallel inside VS Code, JetBrains or its own app. Here's what the plans include, what testers found, and why we haven't scored it yet.
date: 2026-12-01
category: ai-tools
author: ToolKenzon Editorial
readTime: 6
tools: claude, chatgpt, base44
cover: book
---

*Affiliate note: ToolKenzon may earn a commission if you buy through the Verdent link in this article. It costs you nothing extra and it doesn't change what we say.*

Verdent is an AI coding agent that plans a task, splits it up and runs several agents at once, then shows you the diff to approve. It comes from a team led by TikTok's former head of algorithms, and it posts strong benchmark numbers. Whether it beats the coding agent you already use is harder to say.

![Verdent home page showing the agent task view](/img/shots/verdent.jpg "Screenshot: verdent.ai, captured December 10, 2026.")

## Why this is a first look, not a review

We haven't scored Verdent. We found one detailed hands-on write-up from an independent publication, and it covered an early beta with free model costs. Most other pages are directory listings or the vendor's own blog. We'll publish a full review once there's enough independent evidence for a fair score.

## How we evaluated this

This is research only, without coding sessions of our own. We read Verdent's pricing page and FAQ, The New Stack's hands-on first look, and launch coverage from SiliconANGLE and TechRadar. Everything was checked on December 1, 2026.

## What Verdent is

Verdent works in three places: an extension for VS Code, a plugin for JetBrains IDEs, and a desktop app (originally called Verdent Deck). You describe a task, choose whether it should plan first and how hard it should think, then approve its plan. It works through the steps, shows a summary and a diff, and you commit when you're happy. It supports MCP, and every plan can deploy small apps directly from Verdent.

Verdent publishes a SWE-bench Verified score of 76.1% pass@1 in its own technical report. That's a vendor benchmark, so treat it as a claim rather than an independent result.

## What a tester found

The New Stack tried the desktop app on a real Rails project during the closed beta in 2025. It found the plan-then-execute flow methodical and accurate: Verdent understood the app's models, proposed a sensible three-file change, asked permission and delivered exactly what was asked. The reviewer liked the summaries and the "DiffLens" explanations of why a change was made, and compared the approach to AWS's Kiro. Small gripes: the file view didn't update in real time, task names defaulted to "init", and the desktop app was macOS-only at the time.

## Pricing: what we can confirm

| Plan | Price | Prime mode credits a month | Apps you can deploy |
|---|---|---|---|
| Lite | $5/mo | Buy as needed | 2 |
| Starter | $19/mo | 480 (320 + 160 bonus) | 2 |
| Pro | $59/mo | 1,500 (1,000 + 500 bonus) | 10 |
| Max | $179/mo | 4,500 (3,000 + 1,500 bonus) | 50 |
| Teams | $20/user/mo | 480 per user | 2 |

Pricing checked December 1, 2026.

Credits pay for Prime mode, which uses the premium models; Eco mode covers lighter work with an allowance that grows with each plan. Top-up credits cost about $0.059 each ($20 for 340, up to $200 for 3,400), and Verdent says it charges provider prices without a markup and that purchased top-ups don't expire. Some app-hosting limits are marked as limited-time promotions, so check them before relying on them.

The catch is the same as every credit-based coding agent: we can't tell you how many tasks 480 credits buys, because it depends on the model, the size of the codebase and how much the agent reads. Watch your usage for the first week before choosing a bigger plan.

## Who it might suit

- Developers who want an agent that plans and runs tasks in parallel inside VS Code or JetBrains.
- Small teams that like reviewing an agent's plan and diff before anything is committed.
- Builders who want to deploy a small app from the same tool.

It looks less suited to anyone who wants a fixed monthly cost with no credit maths, or who needs independent proof of quality before switching from an established agent.

## Things to check before paying

1. Start on Lite or Starter and run the same task you'd give your current agent.
2. Note how many credits a typical task uses in Prime mode, and how far Eco mode gets you.
3. Check which models each mode uses on the day you sign up.
4. Read the permissions settings, so the agent can't act outside your project folder.
5. Check whether the app-deployment limits you need are permanent or promotional.

## Our take so far

Verdent's plan-and-approve workflow is the right idea, and the one serious hands-on test we found was positive. The pricing is clear on paper and fair on top-ups. But with little independent evidence beyond a 2025 beta, we'd treat it as a promising tool to trial on a real task, not a proven replacement for your current coding agent.

[Try Verdent](/go/verdent)

## Sources

- [Verdent pricing](https://www.verdent.ai/pricing)
- [The New Stack: First look at Verdent](https://thenewstack.io/first-look-at-verdent-an-autonomous-coding-agent-from-china/)
- [SiliconANGLE: Verdent launches agentic AI coding suite](https://siliconangle.com/2025/09/23/verdent-launches-agentic-ai-coding-suite-orchestrates-multiple-agents/)
- [TechRadar: TikTok's former head of algorithms reveals Verdent](https://www.techradar.com/pro/like-spock-supporting-captain-kirk-tiktoks-former-head-of-algo-reveals-platform-that-can-handle-hordes-of-coding-ai-agents-at-scale)
- [Verdent: SWE-bench Verified technical report](https://verdent.ai/blog/swe-bench-verified-technical-report)
