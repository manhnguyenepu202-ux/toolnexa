---
title: How to Make a 3D Product Model for AR and Your Website with AI (2026)
description: Turn product photos into a 3D model with AI for augmented reality and web viewers: photo tips, Tripo and Meshy settings, GLB and USDZ export, file size, and how to add AR to a Shopify or WordPress product page.
date: 2026-12-29
category: ai-tools
author: ToolKenzon Editorial
readTime: 9
tools: tripo, meshy
cover: sparkles
---

*Affiliate note: ToolKenzon may earn a commission if you buy through the Tripo or Meshy links in this article. It costs you nothing extra and it doesn't change what we say.*

**Short answer:** photograph the product on a plain background, generate the model from the photo with an AI 3D tool such as [Tripo](/go/tripo) or [Meshy](/go/meshy), choose a **low-poly** setting with good textures, check the real-world scale, then export **GLB** for web viewers and Android and **USDZ** for iPhone and iPad AR. Keep the file small, ideally a few megabytes, so it loads fast on phones. Tripo lists GLB, FBX, OBJ and USD export; Meshy mentions GLB and USDZ export for AR and Apple Vision Pro. We have not tested these tools ourselves; this guide uses each tool's official pages, checked December 29, 2026.

A 3D model that shoppers can spin and place in their room answers questions photos can't: how big is it, how does the back look, will it fit on my desk? Until recently that meant a photogrammetry rig or a 3D artist. AI image-to-3D tools now produce a usable first model from one or a few photos, which makes AR realistic for small shops.

## What you need

- **Clear product photos:** front, plus side and back if the tool accepts several images.
- **The real dimensions:** height, width and depth, to set the scale.
- **An AI 3D tool account:** Tripo or Meshy.
- **Blender (free):** for scale checks and small fixes.
- **A way to display it:** your store's 3D media feature or a web viewer.

## Step 1: Take photos the AI can read

1. Use a plain, light background and soft, even light without hard shadows.
2. Shoot the product straight on, at eye level, filling most of the frame.
3. Avoid reflections: glossy and transparent objects are the hardest for AI.
4. Remove packaging, tags and props.
5. If the tool takes multiple views, add side and back photos from the same distance.

## Step 2: Generate the model

| | Tripo | Meshy |
|---|---|---|
| Input | Image or text | Image or text |
| Mesh options | Quad meshes from 500 to 25,000 polygons for games, animation and VR/AR; up to 5M for detailed renders | Low-poly and detailed options |
| Export | GLB, FBX, OBJ, USD | GLB, FBX, OBJ, USDZ, among others |
| Entry paid plan | Pro, $20/mo billed yearly, 3,000 credits | Pro, $20/mo list price, 1,000 credits |
| Free plan | 200 credits, public models, non-commercial | 100 credits, CC BY 4.0 licence |

Plan details from the official pricing pages on December 29, 2026. Meshy showed holiday discounts on yearly plans that day.

![Tripo official website](/img/shots/tripo.jpg)

Upload the clearest front photo first. Generate a few versions and keep the one with the most accurate shape; textures can be redone, but a wrong silhouette can't. For AR, pick a **low-poly** or quad setting rather than the highest detail, because phones need light files.

## Step 3: Check scale, shape and textures

1. **Import the GLB into Blender** and set the real dimensions. AR viewers place the model at the size in the file, so a mug saved two meters tall will appear two meters tall.
2. **Set the origin at the base** so the product sits on the floor or table, not floating.
3. **Compare against the photo.** Fix obvious errors such as a missing handle by regenerating, not by sculpting.
4. **Check the textures.** Labels and logos often come out blurry. Re-texture in the tool or keep text-heavy products for photos.

## Step 4: Export GLB and USDZ

- **GLB:** the standard for web viewers and Android AR. One file contains the mesh and textures.
- **USDZ:** Apple's format for AR Quick Look on iPhone and iPad.

If your tool gives only GLB, Apple's free Reality Converter app for Mac converts GLB to USDZ. Aim for files of a few megabytes; reduce texture size or polycount if the model is much larger.

![Meshy official website](/img/shots/meshy.jpg)

## Step 5: Add the model to your product page

- **Shopify:** product media accepts 3D models in GLB, and Shopify's viewer handles AR on supported phones. Check Shopify's help center for the current file limits.
- **WordPress and WooCommerce:** use a 3D viewer plugin or Google's free model-viewer web component, which shows a GLB and offers an AR button, with a USDZ file for iOS.
- **Marketplaces:** many have their own 3D rules or don't accept uploads, so check before you build for them.

## Licences for commercial use

A product model on a store page is commercial use. Tripo's free plan makes models public and non-commercial, and Meshy's free plan uses a CC BY 4.0 licence that requires attribution. Use a paid plan for store models, and only upload photos you own the rights to. See [AI product photos](/blog/ai-product-photos-guide) and [how to make a packaging mockup with AI](/blog/how-to-make-a-packaging-mockup-with-ai).

## Common mistakes

- **Wrong scale:** the most common AR problem. Always set real dimensions.
- **Huge files:** a 50 MB model will frustrate mobile shoppers.
- **Shiny or clear products:** glass, chrome and clear plastic rarely generate well. Use photos for those.
- **Blurry labels:** AI textures struggle with small text and logos.
- **Free-plan models on a store:** check the licence before publishing.

Related reading: our full [Meshy review](/tools/meshy) and [Tripo review](/tools/tripo) cover pricing and limits in detail.

## FAQ

### What file format do I need for AR?

GLB for web and Android, USDZ for iPhone and iPad AR Quick Look. Many stores accept GLB and handle the rest.

### Can AI make a 3D model from one photo?

Yes. Tripo and Meshy both generate models from a single image, but extra views from the side and back usually give a more accurate shape.

### How big should an AR model file be?

Smaller is better for phones. Aim for a few megabytes by using a low-poly mesh and moderate texture sizes.

### Can I use a free plan for my store's 3D models?

Check the licence first. Tripo's free plan is non-commercial and Meshy's free plan requires attribution, so a paid plan is safer for store use.
