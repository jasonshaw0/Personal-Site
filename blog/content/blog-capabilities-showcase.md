---
title: Everything This Blog Can Render
description: A comprehensive test article exercising the blog's typography,
  Markdown, code, mathematics, callouts, images, media, embeds, and article
  metadata.
slug: blog-capabilities-showcase
date: 2026-10-22
tags:
  - Development
  - Design
  - Testing
  - Writing
coverAlt: Jason Shaw's default blog social-preview graphic
coverCaption: The site's existing social-preview artwork, reused here to test
  cover images and captions.
featured: false
toc: true
status: published
---
This is not a normal article. It is a deliberately over-engineered tour of the blog's rendering capabilities: part style guide, part regression fixture, and part excuse to put nearly every supported element on one page.

<span class="text-lead text-sage">A publishing system should make ordinary writing feel effortless and unusually complicated writing feel possible.</span>

If you're reading this on the public site, the build, article route, date, tags, cover image, reading-time estimate, social metadata, and at least some of the publishing pipeline have already done their jobs. The rest of the page tests what happens *inside* the article.

<aside class="callout callout-note">

**About this fixture:** Its intended initial state is **draft**. Nothing here claims to be a real research result. The external audio, video, and embed examples require network access and may be blocked by browsers or content providers. The private admin preview intentionally strips iframe embeds.

</aside>

## Typography and inline formatting

The baseline paragraph uses the regular article typeface and line height. It should remain readable on a phone, a large monitor, and in print. Here's **bold**, *italic*, ***bold italic***, ~~strikethrough~~, <u>underline</u>, and <mark>highlighted text</mark>, all on the same line.

`inline code` should be visually distinct from the surrounding text. A technical sentence might mention `const`, `Array.prototype.map()`, or a file such as `blog/pages/blog/[slug].astro`. Scientific notation can use x<sup>2</sup>, while chemical notation can use H<sub>2</sub>O. The <abbr title="Application Programming Interface">API</abbr> abbreviation should expose its expansion on hover where supported.

This is a literal escaped asterisk: \*. This is a literal backtick: \`. Ordinary Markdown punctuation should not accidentally become formatting.

### Fonts

<span class="font-body">Body sans serif: precise, quiet, and readable.</span>

<span class="font-serif">Serif: useful for a literary interruption or an occasional pull quote.</span>

<span class="font-display">Display: a little more personality without changing the whole article.</span>

<span class="font-mono">Monospace: for technical labels, metadata, and the occasional terminal joke.</span>

### Text sizes

<span class="text-small">Small text is for secondary details, not for hiding important information.</span>

<span class="text-normal">Normal text follows the article's responsive font size.</span>

<span class="text-large">Large text gives an observation a bit more presence.</span>

<span class="text-lead">Lead text can introduce a section without requiring another heading.</span>

### Text colors

<span class="text-sage">Sage · restrained green</span>  
<span class="text-sky">Sky · cool blue</span>  
<span class="text-amber">Amber · warm yellow</span>  
<span class="text-coral">Coral · muted red</span>  
<span class="text-violet">Violet · soft purple</span>  
<span class="text-muted">Muted · quieter supporting text</span>

Styles can be combined: <span class="font-serif text-coral text-large">large coral serif</span> or <span class="font-mono text-sky text-small">small sky-colored monospace</span>.

### Alignment

<p class="align-left">Left aligned: the ordinary starting point.</p>
<p class="align-center">Centered: a brief statement or caption.</p>
<p class="align-right">Right aligned: a signature, perhaps.</p>

## Headings and navigation

This post intentionally has enough level-two and level-three headings to activate the automatic **On this page** table of contents. On a narrow viewport, that navigation should move into the article flow rather than covering the text.

### Level-three heading

A third-level heading should appear as a nested entry in the table of contents.

#### Level-four heading

The fourth level is supported in the body but intentionally not included in the automatically generated table of contents.

##### Level-five heading

Smaller still, though an article that needs too many of these may actually need an editor.

###### Level-six heading

The last native Markdown heading level. Civilization has decided six is enough.

[Jump back to typography](#typography-and-inline-formatting), [browse the writing archive](/blog#archive), or [visit the project repository](https://github.com/jasonshaw0/Personal-Site). A bare URL should also become a link: https://www.jason-shaw.com.

## Quotes, rules, and lists

> Good tools should make the easy things simple and the hard things possible.
>
> A second paragraph inside the same quotation tests spacing and nesting.
>
> > Nested quotations should remain visually understandable.

A horizontal rule separates two thoughts without pretending to be a heading.

---

### Unordered and nested lists

- Software
  - Static rendering
  - Accessible markup
  - Syntax highlighting
- Hardware
  - Mechanical constraints
  - Electrical constraints
- Writing, which occasionally benefits from having fewer lists

### Ordered lists

1. Draft the article.
2. Preview the article.
   1. Check desktop layout.
   2. Check mobile layout.
3. Publish only when you're happy with it.
4. Check the actual deployment, because a successful commit isn't a successful build.

### Task lists

- [x] Draft saved privately
- [x] Basic Markdown represented
- [ ] Verify media playback in a real browser
- [ ] Verify mobile overflow and keyboard navigation
- [ ] Publish only in an intentional test deployment

## Callouts and expandable content

<aside class="callout callout-note">

**Note**

A general-purpose callout can contain **bold text**, *emphasis*, and a [link to the archive](/blog). It should have a subtle border and a quiet background.

</aside>

<aside class="callout callout-tip">

**Tip**

Use callouts sparingly. A little emphasis is useful; forty decorated boxes in a row are not an article.

</aside>

<aside class="callout callout-warning">

**Warning**

Embedded content depends on third parties. A working `<iframe>` in the published page may be absent from the private preview by design, and external media can fail without the Markdown being wrong.

</aside>

<details>
<summary>Expand this section for additional detail</summary>

This content should start collapsed and expand when selected. It can contain ordinary paragraphs, **bold text**, and a list:

- A first detail.
- A second detail.

The `<details>` element should also work by keyboard.

</details>

<details open>
<summary>This second disclosure starts open</summary>

Its `open` attribute demonstrates a different initial state. Collapse it to check the interaction.

</details>

## Code and syntax highlighting

Inline snippets are useful, but fenced code blocks are where a technical blog earns its keep. Published code blocks should show a **language label**, highlighted syntax, horizontal scrolling for long lines, and a **Copy code** button.

### TypeScript

```typescript
interface Article {
  title: string;
  tags: string[];
  published: boolean;
}

const article: Article = {
  title: "Everything This Blog Can Render",
  tags: ["Development", "Design", "Testing"],
  published: false,
};

const summary = `${article.title} (${article.tags.join(", ")})`;
console.log(summary);
```

### Python

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Stepper:
    steps_per_revolution: int = 200
    microsteps: int = 16

    def steps_for_angle(self, degrees: float) -> int:
        return round(self.steps_per_revolution * self.microsteps * degrees / 360)

print(Stepper().steps_for_angle(90))  # 800
```

### Shell

```bash
npm ci
npm run check
npm run test:blog
npm run build
```

### JSON

```json
{
  "status": "draft",
  "toc": true,
  "featured": true,
  "tags": ["Development", "Design", "Testing", "Writing"]
}
```

### Diff

```diff
- const published = true;
+ const published = false;
  console.log("Keep the sample private until reviewed.");
```

### An intentionally long line

```javascript
const thisLineIsLongEnoughToTestHorizontalOverflow = "ABCDEFGHIJKLMNOPQRSTUVWXYZ / 0123456789 / a path with several directories / yet more text / and finally something at the far right";
```

A block without a language should still render and offer a copy control:

```
SOURCE -> MARKDOWN -> STATIC HTML -> READER
```

## Tables and horizontal overflow

| Capability | Example | Expected result |
| :--- | :---: | ---: |
| Typography | Bold, italic, highlights | Styled text |
| Mathematics | Inline and display equations | KaTeX |
| Code | TypeScript and Python | Highlighted blocks |
| Tables | This very table | Readable columns |

The next table is intentionally wider than a phone. On the published site, it should stay inside a horizontally scrollable region instead of stretching the entire layout.

| Test ID | Markdown | HTML | Math | Code | Images | Media | Embeds | Mobile result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A-001 | Pass | Pass | Pass | Pass | Pending | Pending | Pending | Pending |
| A-002 | Inline | Callouts | Fractions | Python | Figures | Video | iframe | Horizontal scroll |

<table>
<caption>A second table with a native HTML caption.</caption>
<thead><tr><th scope="col">Measurement</th><th scope="col">Value</th></tr></thead>
<tbody><tr><td>Article layout</td><td>Responsive</td></tr><tr><td>Table width</td><td>Constrained by a scrolling wrapper</td></tr></tbody>
</table>

## Mathematics and technical notation

Inline mathematics should flow with a sentence: $E = mc^2$, $\theta = \frac{\pi}{2}$, and $\omega = \frac{2\pi}{T}$.

Display mathematics deserves its own line. For a simple integral:

$$
\int_0^1 x^2\,dx = \left[\frac{x^3}{3}\right]_0^1 = \frac{1}{3}
$$

A matrix is a useful test of taller expressions:

$$
\begin{bmatrix}
1 & 0 & 0 \\
0 & \cos\theta & -\sin\theta \\
0 & \sin\theta & \cos\theta
\end{bmatrix}
$$

And a stepper-motor example gives the notation a reason to exist:

$$
\begin{aligned}
N_{\text{steps}} &= \frac{\theta}{360^{\circ}} \, N_{\text{full}}\, \mu \\
&= \frac{90}{360} \cdot 200 \cdot 16 = 800
\end{aligned}
$$

The private preview and the public article should render these with KaTeX. Extremely wide equations should scroll rather than escape the content area.

## Images, figures, and diagrams

An ordinary Markdown image should be responsive, have alternate text, and respect the reading-column width:

![The blog's default sharing graphic, used as an inline image test](/blog-og.png)

The same asset can appear in a semantic figure with a caption:

<figure>
  <img src="/blog-og.png" alt="The site's blog social-preview graphic" loading="lazy" />
  <figcaption>Figure 1. Existing site artwork presented as a captioned image.</figcaption>
</figure>

### Inline vector diagram

<figure>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 150" role="img" aria-label="Three-stage publishing pipeline: Markdown source flows to an Astro build and then to an HTML article">
    <rect x="8" y="25" width="184" height="94" rx="8" fill="#20282a" stroke="#bfd4cd" />
    <rect x="228" y="25" width="184" height="94" rx="8" fill="#20282a" stroke="#9fc8ef" />
    <rect x="448" y="25" width="184" height="94" rx="8" fill="#20282a" stroke="#edd19e" />
    <path d="M192 72 L228 72 M412 72 L448 72" stroke="#a1aba6" stroke-width="3" />
    <text x="100" y="79" fill="#bfd4cd" font-size="17" text-anchor="middle">Markdown</text>
    <text x="320" y="79" fill="#9fc8ef" font-size="17" text-anchor="middle">Astro build</text>
    <text x="540" y="79" fill="#edd19e" font-size="17" text-anchor="middle">HTML article</text>
  </svg>
  <figcaption>Figure 2. Inline SVG does not require a separate image upload.</figcaption>
</figure>

This is a safe, static SVG example. It should not need inline scripts, external resources, or animation to communicate the diagram.

## Audio, video, and third-party embeds

### HTML video

The following video uses a publicly hosted example MP4. Playback depends on the external provider and browser policy.

<figure>
  <video controls preload="metadata" playsinline>
    <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" />
    Your browser does not support HTML video.
  </video>
  <figcaption>Sample video hosted by MDN. Test playback controls, sizing, and mobile responsiveness.</figcaption>
</figure>

### HTML audio

<audio controls src="https://www.w3schools.com/html/horse.mp3">Your browser does not support HTML audio.</audio>

The audio sample is deliberately short. Check that controls appear and work; it is not meant to play automatically.

### Embedded iframe

<iframe title="Public-video embed test" src="https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ" loading="lazy" allowfullscreen></iframe>

**Preview difference:** The private admin preview sanitizes iframes, so the embedded player may not appear there. The public Astro renderer permits the iframe markup, although YouTube and browser policies can still prevent playback. This distinction is intentional, not a failed test.

## Footnotes and references

A short note can cite an explanation without sending every reader away mid-sentence.[^one] A second footnote checks multiple references.[^two]

An article also has plain internal and external links, auto-linked URLs, and heading anchors. They should be navigable with a keyboard and visually identifiable without relying solely on color.

[^one]: This is a footnote rendered from GitHub-Flavored Markdown syntax. It should appear in the footnotes area after the article body.
[^two]: This test post uses existing local artwork and external sample media; those are rendering fixtures, not claims about original research.

## Metadata, discovery, and the publishing lifecycle

Much of a blog's capability is *around* the article rather than within it. These settings are deliberately populated in the YAML frontmatter:

- **Title and description:** used in the article header and social previews.
- **Slug:** intended URL `/blog/blog-capabilities-showcase` once published.
- **Date and updated date:** author-facing publication time plus an update label.
- **Tags:** links back to tag-filtered archive entries and can connect related posts.
- **Cover, alt text, and caption:** displayed before the article body.
- **Featured flag:** shown as a label on the current compact archive card.
- **Table of contents:** enabled and generated from level-two and level-three headings when at least three exist.
- **Status:** `draft`, which should exclude this page from public routes, RSS, sitemap, archive, and related-post lists until deliberately published.

When this article is published intentionally, verify the generated canonical URL, Open Graph and Twitter image metadata, `BlogPosting` structured data, reading-time label, RSS entry, sitemap entry, archive filters, and previous/next article navigation. The related-post block requires another published post with a matching tag. These behaviors cannot be fully demonstrated by the body content alone.

The administration interface separately supports autosaving, full-screen editing, split preview, a reading dialog, image uploads, revision history, publication, unpublishing, and deleting. Those are **workflow tests**, not Markdown constructs. Do not mistake an article rendering correctly for proof that every administrative operation works.

## Final rendering checklist

- [ ] Headings produce a usable table of contents.
- [ ] Inline formatting, font families, sizes, colors, and alignment render.
- [ ] Quotes, ordered lists, nested lists, task lists, and rules look correct.
- [ ] Note, tip, warning, and disclosure blocks behave correctly.
- [ ] Syntax highlighting, labels, long-line scrolling, and copying work.
- [ ] Markdown and HTML tables remain usable on narrow screens.
- [ ] Inline and display mathematics render without clipping.
- [ ] Cover image, image captions, and SVG scale correctly.
- [ ] Audio and video controls work where permitted.
- [ ] Public iframe renders, with the known private-preview difference.
- [ ] Footnotes and links remain navigable.
- [ ] Print styles produce a readable paper/PDF rendering.
- [ ] Private draft is absent from all public outputs before publication.
- [ ] After intentional publication, metadata, RSS, sitemap, archive, pagination, and related articles are correct.

---

<small class="text-muted">End of fixture. This is a formatting stress test, not an announcement or a production article. If everything above looks effortless, the renderer has done something right.</small>