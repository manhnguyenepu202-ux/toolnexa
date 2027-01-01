---
title: How to Make 3D Printed Miniatures and Figurines with AI (2026)
description: A step-by-step workflow for turning a text prompt or a drawing into a printable tabletop miniature or display figure with Tripo, Meshy or Rodin, with scale, support and credit-cost guidance.
date: 2026-12-23
category: ai-tools
author: ToolKenzon Editorial
readTime: 9
tools: tripo, meshy, rodin
cover: sparkles
---

*Affiliate note: ToolKenzon may earn a commission if you buy through the Tripo, Meshy or Rodin links in this article. It costs you nothing extra and it doesn't change what we say.*

**Short answer:** for tabletop miniatures and small figurines, generate the character in [Tripo](/go/tripo) with texture turned off and its high-detail mode on, export STL or 3MF, scale it to 28–32 mm, and print it on a resin printer at about 0.05 mm layers. Use [Meshy](/go/meshy) instead if you want a built-in printability check and an automatic base, and [Rodin](/go/rodin) if you need cleaner, sharper sculpted shapes for larger display pieces. We have not tested these tools ourselves. This guide is based on each tool's official documentation, pricing pages and published print settings, checked December 2026.

Figurines are where AI 3D generators shine for hobbyists. A character that would take a sculptor a full day in ZBrush can be a printable mesh in a few minutes. The catch is that "printable" and "looks good on screen" are different things. A miniature needs a solid, closed mesh, details that survive at 28 mm, and a base that stands. This guide walks through that path from idea to painted figure.

If you want the broader picture first, read our list of [the best AI tools for 3D printing](/best/ai-3d-models-for-3d-printing).

## What you need before you start

- **An AI 3D generator.** Tripo, Meshy or Rodin. All three have free tiers, so you can try one figure before paying.
- **A slicer.** Lychee or Chitubox for resin, or OrcaSlicer, Bambu Studio or Cura for FDM.
- **A printer.** A resin (MSLA) printer gives far better results for anything under 50 mm. An FDM printer with a 0.2 mm nozzle works for chunkier figures and display pieces over 100 mm. Not sure which kind to buy? Our sister site BuildNReview explains [resin vs FDM 3D printers](https://buildnreview.com/en/blog/resin-vs-fdm-3d-printer/).
- **Optional:** a reference image. A front-facing drawing or render of your character gives more control than text alone.

## Step 1: Pick the right AI tool for figurines

![Tripo official website](/img/shots/tripo.jpg)

| Tool | Best for | Print features | Paid plan from |
| --- | --- | --- | --- |
| Tripo | Characters and creatures, fast drafts | HD model mode, texture off, part segmentation, STL and 3MF export | $20/month (Pro, 3,000 credits) |
| Meshy | Beginners who want checks built in | Print panel with watertight and hole checks, Make Printable, Add Base, multi-color print | $20/month (Pro, 1,000 credits) |
| Rodin | Larger display figures, crisp forms | Clean quad meshes, high-resolution output | About $24/month billed yearly (Creator) |

**Tripo** is our default pick for miniatures. Its high-detail generation produces dense meshes (up to roughly two million triangles), and you can switch texture generation off, which saves credits because the printer ignores color anyway. Its segmentation tool splits a model into parts, which helps if you want to print a weapon or base separately or print in several colors. Read our full [Tripo pricing guide](/blog/tripo-pricing-guide) for credit details.

**Meshy** is the friendliest for a first print. Its print panel flags open holes, non-manifold edges and thin walls, and paid plans add a one-click "Make Printable" repair plus an automatic base. That removes most of the cleanup step. Our [Meshy 3D printing workflow](/blog/meshy-3d-printing-workflow) covers its print tools in depth.

**Rodin** (by Hyper3D) is strongest when the shape matters more than the speed, such as a 150 mm bust or a statue. Its meshes tend to have cleaner surfaces and sharper edges. Its STL exports sometimes need a quick repair pass. See our [Rodin pricing guide](/blog/rodin-hyper3d-pricing-guide).

Still torn? Compare them head to head: [Tripo vs Meshy](/compare/tripo-vs-meshy) and [Tripo vs Rodin](/compare/tripo-vs-rodin).

## Step 2: Write a prompt that prints well

AI generators love thin, floating detail: loose hair strands, capes that flare out, swords held at arm's length. Those look great in a viewer and snap off on a 28 mm print. Write prompts that keep the figure compact.

**A good miniature prompt has four parts:**

1. **Subject:** "a dwarf warrior with a round shield".
2. **Pose:** "standing, weapon held close to the body, feet together".
3. **Style:** "stylized tabletop miniature, chunky proportions, clear readable details".
4. **Print hints:** "solid single piece, no thin floating parts, on a round base".

Example: *"Stylized tabletop miniature of a dwarf warrior, standing pose, axe held close to the chest, round shield on back, chunky heroic proportions, thick details, single solid piece on a round base."*

If you have a drawing, use image-to-3D instead. A clean front view on a plain background gives the most faithful result. For more prompt patterns, see our [text-to-3D prompts guide](/blog/text-to-3d-model-prompts-guide).

## Step 3: Generate with print settings, not render settings

![Meshy official website](/img/shots/meshy.jpg)

- **Turn texture off** (Tripo) or skip texturing (Meshy) unless you plan a full-color print. Texture costs extra credits and does nothing for a single-color resin print.
- **Use the high-detail or HD mode.** Small faces, fingers and armor plates need mesh density.
- **Generate three or four variants** and pick the one with the most compact pose. Generations differ a lot, and a cheaper untextured draft makes this affordable.

**What it costs:** on Tripo, a textured and rigged model runs around 65 credits, while an untextured draft is much cheaper; ten untextured figures fit in roughly 250 credits, so the 3,000-credit Pro plan covers a large warband. Meshy Pro's 1,000 credits cover about 28 textured models, or more untextured ones. The free tiers (Tripo 200 credits, Meshy's free plan) are enough to test your first figure, but free-plan models are for personal, non-commercial use or carry a public license, so check the terms before you sell anything.

## Step 4: Check and repair the mesh

A miniature must be watertight: one closed surface with no holes, no inside-out faces and no walls thinner than your printer can make.

- **In Meshy,** open the print panel and run the printability check. "Make Printable" fixes most issues automatically (it removes texture in the process).
- **In Tripo,** use Smart Mesh or export and repair in your slicer. Most modern slicers fix small holes on import.
- **Minimum wall thickness:** about 0.5 mm for resin and 1.2 mm for FDM. Thin capes, blades and fingers below that will fail.
- **Add a base** at least 3 mm thick if the model doesn't have one. Meshy can add one for you; otherwise merge a simple cylinder in your slicer or in Blender.

Our [guide to fixing AI 3D models for printing](/blog/fix-ai-3d-models-for-printing) covers deeper repairs, such as merging separate shells and closing large gaps.

## Step 5: Scale it correctly

Tabletop games use "28 mm" or "32 mm" scale, which roughly means the height of a human figure from feet to eyes. Scale the model in your slicer so a human-sized character stands about 28–32 mm tall. Large monsters scale up from there.

For display figures, 100–150 mm is a common size. At that size FDM becomes a reasonable choice, and fine detail matters less.

**Tip:** scale before you check wall thickness. A sword that is fine at 150 mm can be 0.3 mm thick at 28 mm.

## Step 6: Slice and print

![Rodin official website](/img/shots/rodin.jpg)

**Resin settings that work for most minis:**

- Layer height: 0.05 mm (0.03 mm if your printer and resin support it).
- Tilt the model 30–45 degrees so no single layer has a large flat area.
- Use light, auto-generated supports, then add a few by hand under chins, hands and weapon tips.
- Hollow only large display pieces, and add drain holes if you do.
- Print time: roughly 1.5–3 hours for a plate of 28 mm figures, depending on height and printer.

**FDM settings for display figures:**

- 0.2 mm nozzle if you have one, 0.08–0.12 mm layers.
- Tree supports at about 45 degrees, touching only where needed.
- Slow outer walls for a smoother surface.
- Print time: about 2–5 hours for a 100 mm figure.

BuildNReview has more on picking hardware in its [3D printer reviews](https://buildnreview.com/en/). For full-color prints, Tripo's segmentation and Meshy's multi-color print export can split the model into parts for a multi-material printer.

## Step 7: Post-process and paint

For resin prints, wash in 90% or stronger isopropyl alcohol (or the cleaner your resin maker recommends) for 2–3 minutes, remove supports while the print is still slightly soft, and then cure under UV for 2–5 minutes. Over-curing makes thin parts brittle.

Then prime in grey or black and paint as usual. AI-generated figures often have softer detail than hand-sculpted ones, so a dark wash and drybrushing help details pop.

If you don't own a printer yet, online print services such as Shapeways, JLCPCB and Craftcloud can print your STL in resin and ship it to you.

## Can you sell AI-generated miniatures?

Often yes, but it depends on the plan. Paid Tripo, Meshy and Rodin plans generally grant commercial rights to what you generate, while free plans are limited or require attribution. Characters based on existing games, films or brands are a separate problem: the AI tool's license doesn't give you rights to someone else's IP. Read our [guide to selling AI 3D prints](/blog/sell-ai-3d-prints-license) before you open a shop.

## Which tool should you pick?

- **For tabletop gamers printing a warband:** [Tripo](/go/tripo). Fast drafts, texture off, and the most credits per dollar for untextured models.
- **For a first-ever print with the least cleanup:** [Meshy](/go/meshy). The printability check and automatic base remove guesswork.
- **For large display busts and statues:** [Rodin](/go/rodin). Cleaner forms that hold up at 150 mm.

[Try Tripo's free credits on the official site](/go/tripo)


**Want a figurine of your dog or cat?** See [how to make a 3D model of your pet with AI](/blog/how-to-make-a-3d-model-of-your-pet-with-ai).

## FAQ

### What is the best AI tool for 3D printed miniatures?

For most hobbyists, Tripo. Its high-detail mode, texture-off option and STL/3MF export fit miniature printing well, and its credits stretch far when you skip texture. Meshy is the easier choice if you want automatic print checks.

### Can AI-generated models be printed without fixing them?

Sometimes, but plan on a check. Generators can leave small holes, thin parts or floating bits. Meshy's print check and most slicers' auto-repair handle the common problems in a minute.

### What scale should a tabletop miniature be?

Most tabletop games use 28 mm or 32 mm scale, meaning a human figure stands about 28–32 mm tall. Scale your model in the slicer before checking wall thickness.

### Resin or FDM for AI miniatures?

Resin, for anything under about 50 mm. It captures faces, fingers and armor detail that FDM can't. FDM works for display figures of 100 mm and up.

### How much does it cost to make one AI miniature?

On a paid plan, a few cents to under a dollar in credits per untextured figure, plus a small amount of resin. The free tiers of Tripo and Meshy are enough to try your first few figures.

### Can I turn my own drawing into a figurine?

Yes. Use image-to-3D in Tripo, Meshy or Rodin. A clean, front-facing drawing on a plain background gives the best result.

## Sources

Pricing checked December 2026.

- [Tripo official site and pricing](/go/tripo)
- [Meshy official site and pricing](/go/meshy)
- [Rodin (Hyper3D) official site](/go/rodin)
- [Resin vs FDM 3D printers, BuildNReview](https://buildnreview.com/en/blog/resin-vs-fdm-3d-printer/)
