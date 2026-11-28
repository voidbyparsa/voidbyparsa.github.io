# Preserved visual system

Source: https://void.framer.photos/ — English published version captured 28 November 2026. Source HTML identifies Framer build `79ba633`, published 25 November 2026. All 34 English sitemap entries are included, including the shop, three project detail pages, scan page, and custom 404.

## Layout and typography

The original generated styles are authoritative; this migration does not approximate them with a new design system. The homepage uses a black background, white Actor typography, fine horizontal rules, a monochrome portrait, and an animated red background. At the inspected 1440 × 900 desktop viewport, the homepage H1 uses Actor at 60px; its measured box is x=120, y=92, width=1167, height=84. Headings and image boxes, computed fonts, and colors matched the original at that viewport.

The retained layout breakpoints are 1440px, 1024px, and 810px. Below 810px the header uses the original hamburger menu with its animated overlay. Mobile was inspected at 390 × 844, including menu opening and navigation to About. Original mobile text, cropping, spacing, and layout differences are preserved.

## Components and motion

Retained published modules supply the animated canvas background, grain, character-level text animation, page appearance/transition effects, hover states, responsive navigation, gallery filters, and gallery lightbox. Motion has not been reimplemented or retimed. The homepage appearance data preserves its original 1-second tween and spring configuration.

The homepage sequence is navigation, greeting, about introduction and portrait, craft/study links, freelance contact callout, and footer navigation. The gallery keeps its five categories: All, object, Urban, macro, and nature. The local nature filter returned 19 images; clicking a photo opened the original lightbox with its image counter.

## Assets and hosting

`asset-manifest.json` records all 703 captured assets, including their original URL and local path. Binary image and font bytes are preserved. Text modules retain their original code with asset/domain references rewritten for self-hosting. Responsive image query variants are stored separately; original full-size images referenced by components are also local.

Pages use the original generated CSS and module graph rather than an iframe. GitHub Pages folder URLs are normalized to the original route convention before hydration so relative links behave correctly. Persian pages and the Persian locale option are omitted.

## Verification limits

Measured desktop layout agreement and the retained source code support fidelity; screenshot pixels can differ between captures because animated backgrounds, grain, browser rendering, and animation phase vary. This is a compiled published-site migration; editable Framer authoring components are not available. Contact links were inspected without sending messages; no purchase was made.

The five original English CMS binary files are also hosted locally. A small compatibility module resolves their image URLs locally, and the three compiled CMS readers adapt range-query reads to static files. These hosting adapters leave animation and visual component code unchanged.
