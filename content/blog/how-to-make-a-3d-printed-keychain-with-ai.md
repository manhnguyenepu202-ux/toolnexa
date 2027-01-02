---
title: How to Make a 3D Printed Keychain With AI (2027): Model, Keyring Hole and Print
description: Make a 3D printed keychain with AI: turn a photo or prompt into a charm with Tripo, Meshy or Rodin, flatten it, add a keyring hole, size it and export STL.
date: 2027-01-02
category: ai-tools
author: ToolKenzon Editorial
readTime: 9
tools: tripo, meshy, rodin
cover: sparkles
---

*Affiliate note: ToolKenzon may earn a commission if you sign up through the Tripo, Meshy or Rodin links on this page. It doesn't change the price you pay. We haven't tested these tools hands-on. Prices and plan details come from each tool's official pricing page, checked January 2, 2027, so confirm them before you pay.*

**Short answer:** to make a 3D printed keychain with AI, turn a photo or a short prompt into a 3D model with an image-to-3D tool such as **[Tripo](/go/tripo)**, **[Meshy](/go/meshy)** or **[Rodin](/go/rodin)**, then make it printable: give it a **flat back**, a total thickness of about **3 to 5 mm**, a **keyring hole about 4 to 5 mm wide** with at least 2 mm of material around it, and a size of about **40 to 60 mm**. Export **STL** (or 3MF for several colours), slice it lying flat, and print it in PLA or PETG. No printer? An online print service can print the STL for you.

![Tripo official website](/img/shots/tripo.jpg)

A keychain is one of the best first projects for AI 3D: it's small, cheap to print, and a mascot, pet or tiny figure looks far more personal than a flat name tag. AI does the sculpting. You still decide the size, the hole and the thickness, because those decide whether it survives a pocket.

## AI charm or plain name tag?

Pick the method before you open any tool:

| You want | Best method | Why |
|---|---|---|
| Name, initials or a flat logo | Extrude an SVG or text in a free CAD tool such as Tinkercad | Crisp edges, exact size, no AI needed |
| A sculpted charm: pet, mascot, character, food, tiny figure | AI image-to-3D or text-to-3D | Rounded, organic shapes are hard to model by hand |
| A figure with a name under it | AI charm plus a flat text plate joined in CAD | Best of both |

For flat name tags, BuildNReview has a full guide to [personalized keychains with a 3D printer](https://buildnreview.com/en/blog/how-to-make-personalized-keychains-with-a-3d-printer/), including two-colour text. The rest of this guide is about the AI route.

## Step 1: make the 3D model with AI

You can start from a photo or from words.

- **From a photo:** use one clear object on a plain background, in even light, seen from the front. Our [photo to STL guide](/blog/photo-to-stl-3d-print) covers the photo rules in detail.
- **From a prompt:** describe one object, the style and "chunky" proportions, for example *"cute cartoon fox head, chunky rounded shapes, thick ears, simple details, keychain charm"*. Our [text-to-3D prompt guide](/blog/text-to-3d-model-prompts-guide) has more patterns.

Chunky is the key word. Thin ears, whiskers, tails and fingers are what break first on a keychain, so ask for thick, simple shapes from the start.

Generate three or four versions, rotate each one, and keep the one with the clearest silhouette from the front. A keychain is mostly seen from one side, so a strong front view matters more than a perfect back.

## Step 2: choose a tool and plan

All three tools have a free way to try them. What changes on paid plans is privacy, commercial use and the number of tries.

| Tool | Free plan (January 2, 2027) | First paid plan | Good to know for keychains |
|---|---|---|---|
| [Tripo](/go/tripo) | 200 credits a month, about 13 models | Pro $20 a month (3,000 credits, about 200 models) | Paid plans list private models and commercial use |
| [Meshy](/go/meshy) | 100 credits a month; free assets are CC BY 4.0 | Pro $20 a month (1,000 credits); yearly showed $12 a month with a first-year sale | FAQ lists STL and 3MF downloads; yearly plans add a Maker Club bundle of printing perks |
| [Rodin](/go/rodin) | 10 private assets, no unlimited export | Creator $30 a month, or $24 billed yearly (about 60 models) | Creator lists unlimited export and any use |

Tripo's Max plan is $90 a month and Meshy's Premium is $40 a month, but for a handful of keychains the free plans or the first paid tier are plenty. If you plan to **sell** keychains, read our guide to [selling AI 3D prints and the licences](/blog/sell-ai-3d-prints-license) first: free-plan models are public or need attribution on some tools.

![Meshy home page with photo upload box](/img/shots/meshy.jpg)

## Step 3: make it flat and printable

An AI model is a full 3D object. A keychain needs to be a thick, flat-backed charm. Open the model in Blender (free), Tinkercad or your slicer and do four things:

1. **Cut a flat back.** Slice off the back half, or sink the model into a flat base plate. A flat back prints without supports and lies flat on a key ring.
2. **Set the thickness.** Aim for about 3 to 5 mm in total. Under 3 mm, a charm bends or snaps; over 6 mm, it gets heavy and bulky in a pocket.
3. **Thicken thin parts.** Ears, tails, horns and lettering should be at least 1.5 to 2 mm wide. Merge tiny details into bigger shapes.
4. **Check it's watertight.** Holes and loose pieces cause slicer errors. Blender's free 3D Print Toolbox finds them, and Meshy has print repair tools. Our guide to [fixing AI 3D models for printing](/blog/fix-ai-3d-models-for-printing) walks through the common errors.

![Blender 3D Print Toolbox](/img/shots/blender-3d-print-toolbox.jpg)

## Step 4: add the keyring hole

The hole is where most keychains fail, so plan it:

- **Size:** about 4 to 5 mm wide for a standard split ring or jump ring.
- **Wall:** at least 2 mm of solid material between the hole and the edge. 3 mm is safer for heavy keys.
- **Place:** at the top, in the thickest part of the shape, not through a thin ear.
- **Or add a loop:** if the shape has no solid area, join a small ring or tab (about 8 to 10 mm across) to the top in CAD.

Make the hole straight through the flat direction, so it prints as a clean round hole without supports.

## Step 5: set the size

About **40 to 60 mm** on the longest side suits most keychains: big enough to see the details, small enough for a pocket. Name tags can go up to about 70 mm. In your slicer, scale by the longest side in millimetres, then check that the thinnest parts are still at least 1.5 mm after scaling. Small models lose detail fast, so a 30 mm version of a busy figure usually looks like a blob.

## Step 6: export STL or 3MF

- **STL** for a single colour. Every slicer opens it.
- **3MF** if you'll print several colours or want to keep the size and settings together.

Tripo's and Meshy's pages list STL and 3MF export, and Rodin says its STL output is watertight. Whichever you use, open the file in your slicer and look at the preview layer by layer before printing.

## Step 7: slicer tips for a 3D printed keychain

| Setting | Suggestion |
|---|---|
| Orientation | Flat back on the bed, hole vertical |
| Material | PLA for most keychains; PETG for car keys and hot pockets |
| Layer height | 0.12 to 0.16 mm for detailed charms; 0.2 mm for simple shapes |
| Walls | 3 to 4 walls so the ring area is solid |
| Infill | 30 to 100% (small parts are almost all walls anyway) |
| Colours | Pause at a layer to swap filament, or use a multicolour printer with a 3MF |

Print two or three at once: if one fails, you still have a gift. Finish with a split ring or a jump ring and a lobster clasp.

## No 3D printer? Use a print service

You don't need your own printer. Online print services (for example Craftcloud or JLC3DP) let you upload an STL, pick a material and get a quote; many libraries and makerspaces print small parts cheaply too. Prices depend on size, material and shipping, so upload your file for an exact quote. For a full-colour figure rather than a keychain, our [personalized 3D printed Valentine's gift guide](/blog/personalized-3d-printed-valentines-gift-with-ai) shows a full-colour figurine service.

![Rodin official website](/img/shots/rodin.jpg)

## Common problems and fixes

| Problem | Fix |
|---|---|
| Charm snapped at the hole | More material around the hole (2 to 3 mm), PETG, more walls |
| Details look like blobs | Scale up, simplify the prompt, use a 0.12 mm layer height |
| Model won't slice | Repair holes and loose parts, then export again |
| Bottom is bumpy | Cut the back flatter in Blender or your slicer |
| Ears or tail broke off | Regenerate with "chunky, thick" in the prompt or thicken them in CAD |

## FAQ

### Can AI make a 3D printable keychain?

Yes. Tools such as Tripo, Meshy and Rodin turn a photo or a text prompt into a 3D model you can export as STL. You then flatten the back, set a 3 to 5 mm thickness, add a keyring hole and size it before printing.

### What size should a 3D printed keychain be?

About 40 to 60 mm on the longest side and 3 to 5 mm thick works for most charms. Name tags can be a bit longer. Keep thin parts at least 1.5 mm wide after scaling.

### How big should the keyring hole be?

Make it about 4 to 5 mm wide, with at least 2 mm of solid material around it. Put it in the thickest part of the shape, or add a separate loop at the top.

### Which filament is best for keychains?

PLA is easiest and fine for most keychains. PETG is tougher and handles heat better, so it's the safer choice for car keys or keys kept in a hot pocket.

### Can I sell keychains made with AI models?

Check your plan first. Tripo's and Meshy's paid plans list private models and commercial use, and Rodin's Creator plan lists any use. Free-plan models may be public or need attribution, and you can't sell keychains of characters or logos you don't own.

### Do I need my own 3D printer?

No. Upload the STL to an online print service or a local makerspace. You'll pay for material and shipping, so get a quote before you order.

## Sources

Checked January 2, 2027, together with our earlier research on each tool.

- [Tripo pricing](https://www.tripo3d.ai/pricing)
- [Meshy pricing](https://www.meshy.ai/pricing)
- [Rodin by Hyper3D pricing](https://hyper3d.ai/pricing)
- [BuildNReview: how to make personalized keychains with a 3D printer](https://buildnreview.com/en/blog/how-to-make-personalized-keychains-with-a-3d-printer/)
- [Photo to STL on ToolKenzon](/blog/photo-to-stl-3d-print)
