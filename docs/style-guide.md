# Site style guide

This is the single reference for how Blue Leaf Kobo pages should look, link and source imagery. When a new page is built, start here rather than copying whichever existing page looks closest — copying drifts over time, this document shouldn't.

The goal: a future look-and-feel change (a colour, a button style, the header) should require editing as few places as possible. Where the CSS doesn't yet fully deliver that (see [Known duplication](#known-duplication) below), this doc still records the intended single source of truth so new work doesn't add to the problem.

## Page types

Every page belongs to one of five theme scopes. Pick the closest match for a new page rather than inventing a sixth.

| Scope | `<body>` class | Colour tokens | Used by |
| --- | --- | --- | --- |
| Plain | *(none)* | Global `:root` tokens in `styles.css` | Home, Apps hub, Support hub, every per-app Support and Privacy page |
| Product (Touch-Up Mixer) | `product-page` | `--product-*` set defined on `.product-page` | `touch-up-mixer/index.html` only |
| Product (MadeGood) | `madegood-page` | `--product-*` set defined on `.madegood-page` (same variable names as above, different values — the two are independent, not shared) | `madegood/index.html` only |
| Guide / article | `guide-page` (add `manual-page` for a searchable manual) | `--guide-*` set defined on `.guide-page` | Both user guides, the origin story, and the two practical articles |
| BlueprintPlotter | `bp` | Reuses the global `:root` tokens directly; only `--accent` is overridden | Every BlueprintPlotter page (product, guide, support, privacy) |

All four scoped token sets (`:root`, `.product-page`, `.madegood-page`, `.guide-page`) follow the same shape — `--*-bg`, `--*-text`, `--*-muted`, `--*-panel`, `--*-line`, plus one or more accent colours — each with a `@media (prefers-color-scheme: dark)` override block right below the light values. **When adjusting a colour, change it in that one token block; never hardcode a colour in page markup or a one-off rule.**

**For the next new product**, follow the `.bp` pattern: reuse the global tokens and override only `--accent`, rather than defining a fifth parallel `--*-bg/text/muted/panel/line` set. It's the simplest of the five scopes and the one this guide recommends going forward — see [Known duplication](#known-duplication).

## Header — `.site-nav`

Every page’s header menu must begin with the same home link: `a.nav-home`, containing the leaf logo and the text “Blue Leaf Kobo” and pointing at the site root. Every footer navigation must begin with “Home”. On app, guide, support, and privacy pages, the home link is followed by “Apps” and then the page’s own links; on workshop pages and the apps hub, it is followed by “Services”, “Personal projects”, and “Apps”.

Every page starts (inside `<main>`, or as the first child of the hero section — see below) with:

```html
<nav class="site-nav" aria-label="Main navigation">
    <a href="…">Blue Leaf Kobo</a>
    <a href="…">‹product name, or "All apps" if already on that product's page›</a>
    <a href="…">User guide</a>
    <a href="…">Support</a>
    <a href="…">Privacy</a>
</nav>
```

Rules:

- **The workshop and the apps are two separate sites.** The site root, `services/` and `projects/` (a front page plus one page per theme) are the workshop; app, guide, support and privacy pages belong to the apps.
- **Workshop pages share one menu** (`.site-nav.workshop-nav`): Blue Leaf Kobo, Services, Personal projects, Apps, with the current page marked `aria-current="page"`. This overrides the "omit the current section" rule below. Services and Personal projects end with a `.journey-next` link: Services → Personal projects → Apps.
- **On app pages link "Blue Leaf Kobo Apps" first**, pointing at `apps/`. The apps hub footer carries the only link back to the workshop.
- **Omit whichever section the current page belongs to.** A page always shows the *other* three of {product name / All apps, User guide, Support, Privacy} — never five links, never a link to itself. Check any existing page of the same type for the exact set.
- **Style it once, in `styles.css`.** The base `.site-nav` rule (alignment, gap, the first link pushed left via `:first-child { margin-right: auto }`) is shared and unscoped — don't redeclare it per page or per product.
- **Full-bleed photo hero exception:** a page using `.product-hero` (Touch-Up Mixer's dark, edge-to-edge image hero) can't use the plain inline nav — plain text doesn't reliably read against a photo. Use the `.product-hero .site-nav` overlay variant instead: a translucent, blurred dark bar positioned over the top of the hero, with white link text. If a future product adds another full-bleed photo hero, copy this variant rather than the plain one.
- Guide pages may *also* keep a secondary, page-specific nav lower in the hero (e.g. a cross-link to the sibling app's guide) — that's fine, it's additive content, not a replacement for `.site-nav`.

## Footer

Every page ends with:

```html
<footer class="product-footer"> <!-- or plain <footer> on non-product pages -->
    <nav aria-label="Footer navigation">
        <a href="…">Home</a>
        <a href="…">Apps</a>
        <a href="…">‹Product›</a>
        <a href="…">User guide</a>
        <a href="…">Support</a>
        <a href="…">Privacy</a>
    </nav>
    <p>Copyright Blue Leaf Kobo. All rights reserved.</p>
</footer>
```

Unlike the header, the footer nav **does** link to the current page (it's a sitemap, not a "where else can I go" nav) and includes every applicable link, not a reduced set. Copy the footer from the closest existing page of the same type — don't design a new link set per page. Styling lives in the shared `.product-footer` rule, recoloured per scope by `.guide-page .product-footer …` / plain `footer` overrides the same way the token tables above work.

## Buttons and links

| Class | Where it's for | Colour comes from |
| --- | --- | --- |
| `.button-link` | Primary/secondary CTA buttons (pill, bordered) | Base rule is styled for Touch-Up Mixer's dark hero; `.madegood-page .button-link`, `.guide-page .button-link` and `.app-listing-actions .button-link` each recolour it for their own background |
| `.button-link.primary` | The filled/solid variant of the same button | Same per-scope override pattern |
| `.text-link` | A lightweight secondary link (currently guide pages only) | `.guide-page .text-link` |
| `.cta` | BlueprintPlotter's solid button — the `.bp`-scope equivalent of `.button-link.primary` | `--accent` |
| Plain inline text link | Body copy links | Global `a { color: var(--accent) }` — no class needed |

**Adding a page to an existing scope never needs a new button style.** Adding a genuinely new scope (a sixth page type) means adding one small recolour block (`.new-scope .button-link { … }`), not touching `.button-link`'s base rule.

## Analytics and the cookie notice

Never add the Google tag to a page directly. Load `scripts/consent.js` with `defer` in `<head>`: it loads Google Analytics only after the visitor accepts, and adds a "Cookie settings" button to the footer. BlueprintPlotter pages load no analytics and must stay that way (their privacy page says so).

## Background images / hero patterns

| Pattern | Selector | Description | When to use |
| --- | --- | --- | --- |
| Full-bleed photo hero | `.product-hero` | Edge-to-edge real photo, dark gradient overlay, light text bottom-aligned, ~92svh tall | Only where a genuinely striking in-context photo exists (currently Touch-Up Mixer only) |
| Grid hero with artwork | `.madegood-hero` | Plain page background, copy on one side, an icon/illustration on the other | A product with strong icon/illustration art but no single defining photo |
| Card hero | `.bp .hero` | A contained, rounded, coloured card holding a headline and small graphic, sitting on an otherwise plain page | **Recommended default for a new product** — simplest to build, no special photography required |
| No hero | `.guide-hero` / plain `header` | Plain text header, no background image | Every guide, article, support and privacy page. Illustrate the body with inline screenshots (`.guide-figure` / `.manual-figure`), never a hero background photo |

Any new hero photo or illustration is a marketing asset, not a placeholder — source it as described below before it goes into `assets/`.

## Sourcing images: Wakaba Loom

Wakaba Loom is the marketing asset engine of record for this site — it has oversight of source imagery, not this repository or an AI assistant working in it.

- **New hero photos, screenshot composites or illustrations should be located and approved in Wakaba Loom's catalogue before they're added to `assets/`.** Don't substitute a generated or stock placeholder image for a real one that should come from there.
- **Record the provenance next to the asset.** Add or extend a `SOURCES.md` file in the same folder as the image, following the existing example at [`assets/touch-up-mixer/story/SOURCES.md`](../assets/touch-up-mixer/story/SOURCES.md): the file name, where it was found in the Wakaba Loom catalogue (or the original workspace-relative path it indexes), exactly how it was derived (e.g. "frame at 00:45 from `First mix.mov`, extracted with FFmpeg, resized to 900×1600"), and the approval date.
- **An AI assistant working in this repo has no direct access to Wakaba Loom.** When a task needs a new image, ask the user to export it from Wakaba Loom and hand over the file plus its catalogue source, rather than inventing or substituting an image.

## Checklist for a new page

1. Pick the closest existing [page type](#page-types) rather than inventing a new one.
2. Copy that type's `.site-nav` header (reduced link set, current section omitted) and `.product-footer` footer (full link set) from an existing page of the same type.
3. Reuse `.button-link` / `.text-link`; add one small recolour override if this is genuinely a new scope, never new inline colours.
4. If the page needs a hero background image, pick a hero pattern from the table above and source the image through Wakaba Loom, logging it in a `SOURCES.md`.
5. Confirm dark mode: every colour used must come from a CSS variable that already has a `@media (prefers-color-scheme: dark)` override — don't hardcode a hex value in new markup or CSS.

## Known duplication

The four independent token systems (`:root`, `.product-page`, `.madegood-page`, `.guide-page`) and the corresponding per-scope `.button-link`/`.product-footer` overrides work, but they mean an actual "change the whole site's accent colour" edit currently touches four places instead of one. `.bp` shows the leaner alternative: reuse the global tokens, override only `--accent`. Fully consolidating the other three into that pattern is a larger, riskier CSS refactor across many pages and is intentionally out of scope here — see the follow-up ticket for it if this becomes a priority.

Deviate from the shared layout, type and colours only for a real reason: app brand colours on buttons, links and hero panels, and titles centred over photos or video.
