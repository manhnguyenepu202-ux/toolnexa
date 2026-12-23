---
title: How to Write Text-to-3D Prompts That Work (2026 Guide for Tripo, Meshy and Rodin)
description: How to write text-to-3D prompts: the structure that works, 12 example prompts, when to use an image instead, and how Tripo, Meshy and Rodin differ on price and output.
date: 2026-12-23
category: ai-tools
author: ToolKenzon Editorial
readTime: 9
tools: tripo, meshy, rodin
cover: sparkles
---

*Affiliate note: ToolKenzon may earn a commission if you buy through the Tripo, Meshy or Rodin links in this article. It costs you nothing extra and it doesn't change what we say.*

**Short answer:** A good text-to-3D prompt names **one object**, then its **shape**, **material**, **style** and **pose or view**, in that order, and leaves out backgrounds, scenes and camera words. Keep it under about 30 words. If you already have a picture of what you want, image-to-3D usually beats text. [Tripo](/tools/tripo) and [Meshy](/tools/meshy) both start at $20 a month with free plans; [Rodin](/tools/rodin) starts at $24 a month billed yearly and aims at cleaner, production-style meshes. We have not tested these tools ourselves; this guide is built from their documentation, plans and user reviews.

## Why text-to-3D prompts differ from image prompts

An image generator only has to make one flat picture look right. A 3D generator has to invent the back, the underside and the thickness of an object you only described. That changes what helps:

- **Scenes confuse it.** "A dragon on a castle at sunset" asks for three objects and lighting. You want one dragon.
- **Lighting and camera words do little.** "Cinematic, 85mm, bokeh" describe a photo, not a model.
- **Shape words matter more.** "Chunky", "slim", "round base", "flat back" tell the model how to fill in the parts it can't see.

## The prompt structure that works

Use this order:

1. **Object:** what it is. "A ceramic coffee mug"
2. **Shape:** proportions and key parts. "wide and short, thick handle, rounded rim"
3. **Material and colour:** "glossy white glaze with a blue stripe"
4. **Style:** "realistic", "low-poly", "stylized cartoon", "hand-painted game asset"
5. **Pose or view (for characters):** "standing, T-pose" or "A-pose, arms slightly away from body"

Full prompt: *A ceramic coffee mug, wide and short, thick handle, rounded rim, glossy white glaze with a blue stripe, realistic.*

![Tripo home page](/img/shots/tripo.jpg)

## 12 example prompts by use

| Use | Prompt |
|---|---|
| 3D print figurine | A sitting cat figurine, round body, tail wrapped around paws, smooth surfaces, solid base, stylized |
| Tabletop miniature | A dwarf warrior, stout, braided beard, holding an axe, standing on a round base, detailed fantasy miniature |
| Game prop | A wooden treasure chest, iron corners, closed lid, hand-painted game asset, low-poly |
| Product mock-up | A minimalist table lamp, cone shade, thin brass stem, round marble base, realistic |
| Character for rigging | A cartoon robot, boxy head, round eyes, short legs, T-pose, stylized |
| Food | A glazed doughnut with pink icing and sprinkles, realistic |
| Furniture | A mid-century armchair, wooden legs, mustard fabric seat, realistic |
| Vehicle | A small cartoon delivery van, rounded edges, big wheels, stylized |
| Plant | A succulent in a small terracotta pot, realistic |
| Jewellery concept | A chunky ring with a square gemstone, polished silver, realistic |
| Architecture piece | A small stone well with a wooden roof, medieval, game asset |
| Keychain | A flat star shape with a small loop at the top, 5 mm thick, simple |

## Tips that save credits

- **Generate a few drafts, keep one.** Most tools charge for each generation or for downloads. Rodin lets you preview results and spend credits on the models you keep.
- **Change one thing at a time.** If the handle is wrong, change only the handle words.
- **Use "T-pose" or "A-pose" for anything you plan to animate.** It makes rigging easier.
- **Ask for a base for printing.** "Standing on a round base" helps figurines stand and print.
- **Avoid thin floating parts** like loose strands of hair or separate swords for prints; ask for them "attached" or "held close to the body".

## When to use an image instead

Text works for common objects. Image-to-3D works better when:

- You need a specific design, logo shape or product you already sketched or photographed.
- The object is unusual, and the words keep giving you something generic.
- You want a character to match existing concept art.

Our guide to [turning a photo into a 3D print](/blog/photo-to-stl-3d-print) covers that route step by step.

## Tripo vs Meshy vs Rodin for prompt-based models

| | Tripo | Meshy | Rodin |
|---|---|---|---|
| Starts at | $20/mo | $20/mo | $24/mo (annual) |
| Free plan | Yes, public and non-commercial | Yes, very limited downloads | Yes |
| Known for | Speed and credits per dollar | Print tools and slicer integrations | Quad-mesh topology and 4K PBR textures |
| Watch out for | Characters need cleanup; billing complaints | Fewer credits per dollar; billing complaints | Higher price; non-refundable payments |
| Best for | Many quick props and prototypes | 3D printing hobbyists | Game and production assets |

### Tripo

[Tripo](/tools/tripo) turns text and images into models with texturing, retopology, segmentation and auto-rigging. It is fast and gives more credits per dollar than Meshy, and credits come back on failed jobs. Characters usually need cleanup for animation. Read our [Tripo pricing guide](/blog/tripo-pricing-guide) before you pick a plan.

[Try Tripo](/go/tripo)

![Meshy home page](/img/shots/meshy.jpg)

### Meshy

[Meshy](/tools/meshy) generates and textures models from text or images, with print repair tools and slicer integrations, which makes it the easiest of the three for 3D printing. Free-plan downloads are very limited. Our [Meshy 3D printing workflow](/blog/meshy-3d-printing-workflow) shows the steps.

[Try Meshy](/go/meshy)

### Rodin

[Rodin](/tools/rodin), from Hyper3D, produces native quad meshes and detailed PBR textures and has plugins for Blender, Unity and Unreal. It costs more and payments are non-refundable, so start on the free plan. See our [Rodin pricing guide](/blog/rodin-hyper3d-pricing-guide).

[Try Rodin](/go/rodin)

## After you generate: fix before you print

AI meshes often have holes, thin walls or non-manifold edges. Before printing, repair the mesh, check wall thickness and scale it to real size. Our guide to [fixing AI 3D models for printing](/blog/fix-ai-3d-models-for-printing) walks through it, and [selling AI 3D prints](/blog/sell-ai-3d-prints-license) explains the licence questions to check first.

## Common prompt mistakes and fixes

| Problem in the model | Likely prompt cause | Fix |
|---|---|---|
| Two objects fused together | Prompt names a scene or several items | Describe one object only |
| Generic, boring shape | Too few shape words | Add proportions: "tall and narrow", "oversized head" |
| Melted or blobby details | Asking for tiny details at small scale | Ask for "chunky", "simplified" or "bold" features |
| Character in an awkward pose | No pose given | Add "T-pose" or "A-pose, arms away from body" |
| Wrong style | Mixed style words | Pick one style: realistic, stylized, low-poly or cartoon |
| Thin parts break when printed | Floating or very thin elements | Ask for parts "attached", "thick" or "close to the body" |

## Style words that change the result

Style words have a big effect on the mesh, not just the texture:

- **Low-poly:** fewer, flatter faces. Good for games and simple prints.
- **Stylized or cartoon:** exaggerated proportions and smooth shapes; usually prints more reliably than realistic.
- **Realistic:** more surface detail and texture; heavier files.
- **Hand-painted game asset:** painted-looking textures on simple shapes.
- **Miniature:** small-scale detail on a base, aimed at tabletop figures.

For printing, stylized prompts often give cleaner results, because small realistic details are the first to fail at small scale.

## A simple workflow for a batch of models

1. Write one base prompt with the structure above.
2. Generate three or four drafts and pick the best shape.
3. Change one detail per round, such as colour, pose or accessory.
4. Download only the version you'll use, to save credits.
5. Repair, scale and test print one before generating the rest of the set.

## FAQ

**What is the best prompt length for text-to-3D?** Short and specific, usually 10 to 30 words, focused on one object's shape, material and style.

**Should I describe the background or lighting?** No. 3D generators make one object; scene and camera words rarely help and can confuse the shape.

**Which is better for 3D printing, Tripo or Meshy?** Meshy has print repair tools and slicer integrations, which make printing easier. Tripo is faster and cheaper per model. Either may need mesh repair.

**Can I sell 3D prints made from AI models?** It depends on your plan's licence. Free plans are often non-commercial; check each tool's terms before selling.
