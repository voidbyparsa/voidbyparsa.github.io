# Redesign review — 28 November 2026

## Public scope

Home, Gallery, My process, About, Academic, Contact, and 404. The original migration remains in Git history and on local branch `archive/published-framer-migration`. Unlisted pages and the 703 original asset/data files have not been redesigned.

## Baseline reviewed visually

All seven live page types were inspected in the browser, including desktop screenshots and a 390px home view. Five portfolio references were inspected for type, composition, interaction craft, photography presentation, and motion. Sources are listed in `site/DESIGN.md`.

Observed problems included the cropped mobile greeting, permanent Gallery emphasis on other pages, inconsistent navigation labels, oversized empty sections, intrusive letter-by-letter entrances, duplicate photography, a malformed category, repeated generic image names, and academic placeholder copy and links. The academic “E-mail” link led to X, and “scholar” led to generic LinkedIn.

## Implemented

- A semantic static rebuild of the seven pages with shared layout, labels, typography, navigation, and footer.
- The requested opening-screen wording/composition in black, white, and red, with a coordinated entrance/dismissal and session/replay behavior.
- Squircle glass navigation, buttons, mobile menu, and functional contact actions.
- A custom WebGL liquid-photo transition, locally hosted photographs, expanded reel playback, pause/next controls, and a 2D/still fallback.
- Paper-textured horizontal process panels, desktop scroll progression, and native touch/keyboard alternatives.
- Forty unique gallery photographs, corrected categories, filters, native-dialog lightbox, Escape/arrow controls, and touch navigation.
- Clean academic sections with actual email links; the unsupported template employment statement and generic social placeholders are removed.
- A 404 recovery page and optional game with localized keyboard control, pause, restart, and direction buttons.
- Reduced-motion behavior, labelled controls, visible keyboard focus, skip links, image dimensions, and self-hosted dependencies.

## Verified without browser preview

- All new source JavaScript parses.
- The deterministic build generates all seven pages and their shared assets.
- Each redesigned page has one H1 and one main landmark.
- New static asset references and all original asset checksums pass.
- Gallery categories, image dimensions, uniqueness, and local source paths pass.
- Original unlisted page files remain outside the redesign.

## Still requires browser verification

The new site has **not** yet been visually or interactively verified. Starting an unrestricted preview and opening the browser preview were blocked by repeated automatic-approval service failures (HTTP 404 from the approval service). A restricted preview process could start, but its HTTP access was denied (`EACCES`). This is an environment block, not a successful browser test.

Before production publication, verify all seven pages at 360/390, 768, and 1440px; the startup's entrance/dismissal and replay; navigation focus; reel rendering/pause/fallback; gallery filters/lightbox/keyboard/swipes; horizontal process boundaries and controls; copy actions; reduced motion; unknown-route recovery; and game focus/restart. Match the startup animation against the reference where access allows; its timing has not been verified against the live reference.
