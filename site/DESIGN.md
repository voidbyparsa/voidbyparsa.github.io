# VOID / glass edition

## Scope

The seven pages in the public header/footer: Home `/`, Gallery `/gallary/`, My process `/personal/`, About `/about/`, Contact `/contact/`, Academic `/academic/`, and 404 `/404/`. Retain the existing gallery URL for incoming links; correct its visible spelling. The shop, scan, standalone work pages, and other unlisted pages remain outside the redesign.

## Visual plan

Palette: paper `#e6e5e0`, ink `#191b1e`, black `#08090b`, red `#bc343a`, muted ink `#62635f`, and white glass edges. Use photography as the principal source of color. The user's later direction adds paper textures and bold full-screen typography, so the editorial pages use light paper while the startup and footer establish the black/white/red identity.

Typography: local Switzer, regular/medium/semibold. Large, tightly set name and page titles; ordinary sentence-case section headings; body text around 18px with 1.65 line height and constrained reading width. Keep the original VOID wordmark.

Layout: an inset floating glass navigation bar, a text-led editorial home, a proper photography contact sheet, horizontal paper chapters for process, a biography with useful practice details, direct contact options, a structured academic profile, and a clear not-found page with an optional small game. Squircle controls use distinct corner radii appropriate to size and layered specular edges, clear RGB edge refraction, and pointer-responsive highlights.

The startup follows the exact wording and four-line composition in the user-supplied reference, adapted to black/white/red. Its entrance and exit are coordinated curtain/type/button sequences. Show once per session, allow Escape dismissal, respect reduced motion, and provide a replay control. The homepage has no photographs or reel, per the latest direction. Photography belongs in the gallery and clickable process chapters.

```
Home:     [ VOID | primary navigation | Contact ]
          [ oversized name + introduction / glass links ]
          [ generous editorial space ]
          [ about statement           | page links ]
          [ contact invitation / shared footer ]
Gallery:  [ clear title / filters in glass dock ]
          [ masonry photography / accessible lightbox ]
Academic: [ name / interests ]
          [ introduction | study details ]
          [ grouped interests / education / credentials ]
```

## Review of the plan

Avoid making every section a rounded card: glass belongs chiefly to navigation, controls, and the portrait frame. Keep editorial content open and image-led. Avoid repetitive fade-up animations: use one coordinated introduction, image-specific scroll movement, and feedback tied to menu, filter, lightbox, copy, and game actions. No autoplay sound, scroll hijacking, long loading sequence, or content that depends on motion to become readable.

## References inspected visually, 28 November 2026

- https://dennissnellenberg.com/ — confident type scale, portrait-led introduction, roomy composition, contact emphasis.
- https://rauno.me/ and https://rauno.me/craft — care in state transitions, compact controls, tactile interaction studies.
- https://lusion.co/ — contained immersive media with a restrained, legible navigation layer.
- https://benjaminhardman.com/ — photography as the lead content; minimal competing chrome.
- https://www.danielspatzek.com/home — distinctive authorship and rhythm. Its intentionally chaotic presentation is a reference for personality, not a layout to reproduce.

No reference artwork, code, or branding is reused. The startup wording is reproduced from the user-supplied screen at the user's explicit request. The photographs and portrait come from the user's existing local asset inventory.

## Baseline issues to resolve

- Mobile home greeting clipped to “parsa”; oversized empty spaces before useful content.
- Gallery permanently highlighted on unrelated pages; inconsistent labels/capitalization and “GALLARY” typo.
- Academic email points to X; “scholar” points to generic LinkedIn; leftover “Currently designing at Linear” template text.
- Academic information pasted into large heading blocks with blank paragraphs and ambiguous grouping.
- One duplicate gallery photograph and a misspelled object category.
- Generic “Photo” image names, unlabelled menu controls, inconsistent focus/keyboard behavior.
- Long letter-by-letter entrances and a strong background competing with readable copy.
- Separate Framer component trees and style systems across pages; hidden editing/instrumentation must not return.

## Quality criteria

All seven pages usable at 360, 390, 768, and 1440px. One meaningful H1 and one main landmark per page. Visible keyboard focus, labelled controls, working menu focus management, native-dialog lightbox with Escape and arrow navigation, functional contact/copy actions, reduced-motion support, no horizontal overflow or broken images. All UI fonts, scripts, and media remain self-hosted. Existing unlisted pages and original asset checksums remain intact.

## Bilingual prismatic revision

The selected treatment is Prismatic lens: a clear centre with RGB displacement concentrated around the curved edges. SVG channel separation refracts the backdrop without a frosted blur. Each glass surface receives a normal map matched to its measured dimensions. Browser support for SVG backdrop filters varies; crisp transparent highlights remain as the fallback. All seven visible pages have Persian counterparts and a paired, draggable language switch in the header and startup. Vazirmatn is self-hosted under OFL.

The build and static checks pass. Native visual review of this revision was blocked by the app automatic approval service returning HTTP 404; no visual confirmation is claimed.
