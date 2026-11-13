---
title: Everything This Blog Can Render
description: A visual tour of typography, code, mathematics, callouts, images,
  diagrams, audio, and video—all in one place.
slug: blog-capabilities-showcase
date: 2026-10-22
updated: 2026-11-13
tags:
  - Development
  - Design
  - Writing
coverAlt: Jason Shaw's blog artwork in graphite and sage
coverCaption: Graphite, sage, and a little room for an idea.
featured: false
toc: true
status: published
---
An exploration of everything a page can hold: quiet typography, expressive color, precise equations, detailed diagrams, and a small window onto the first steps on the Moon.

<span class="text-lead text-sage">Good presentation gives every idea the space and shape it needs.</span>

This showcase moves from the smallest details—an emphasized word or a superscript—to full-width tables, interactive disclosures, and moving images. Use **On this page** to explore a section, or scroll through the whole collection.

<aside class="callout callout-note">

**Take a closer look:** Expand a disclosure, copy a code sample, scroll a wide table, or play a clip. The examples invite a little interaction.

</aside>

## Typography and inline formatting

The baseline paragraph pairs a clear typeface with generous line spacing. Here's **bold**, *italic*, ***bold italic***, ~~strikethrough~~, <u>underline</u>, and <mark>highlighted text</mark>, all on the same line.

`inline code` stands apart from the surrounding text. A technical sentence might mention `const`, `Array.prototype.map()`, or a file such as `telemetry.json`. Scientific notation can use x<sup>2</sup>, while chemical notation can use H<sub>2</sub>O. The <abbr title="Application Programming Interface">API</abbr> abbreviation reveals its expansion on hover where supported.

Punctuation can take center stage, too: an asterisk \*, a backtick \`, an ampersand &, and an em dash —.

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

The **On this page** table of contents offers a quick path between sections. On a narrow screen, it sits above the text for easy access.

### Level-three heading

A third-level heading marks a smaller section within a larger idea.

#### Level-four heading

The fourth level is supported in the body but intentionally not included in the automatically generated table of contents.

##### Level-five heading

Smaller still: a quiet label for the finer details.

###### Level-six heading

The smallest heading in the hierarchy. Six levels leave plenty of room for detail.

[Jump back to typography](#typography-and-inline-formatting), [browse the writing archive](/blog#archive), or [explore NASA's Apollo 11 collection](https://www.nasa.gov/mission/apollo-11/). A full address can be a link, too: https://www.jason-shaw.com.

## Quotes, rules, and lists

> Good tools should make the easy things simple and the hard things possible.
>
> A second paragraph gives a quotation room to develop its thought.
>
> > A quotation within a quotation adds another layer of emphasis.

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

1. Choose a clear night.
2. Find a comfortable observing spot.
   1. Look for an open view of the sky.
   2. Let your eyes adjust to the darkness.
3. Locate the Moon and its brightest features.
4. Take a moment to appreciate the distance.

### Task lists

<ul class="contains-task-list">
  <li class="task-list-item"><label><input type="checkbox" checked disabled /> Binoculars packed</label></li>
  <li class="task-list-item"><label><input type="checkbox" checked disabled /> Star chart ready</label></li>
  <li class="task-list-item"><label><input type="checkbox" disabled /> Find the Sea of Tranquility</label></li>
  <li class="task-list-item"><label><input type="checkbox" disabled /> Sketch the lunar terminator</label></li>
  <li class="task-list-item"><label><input type="checkbox" disabled /> Spot a passing satellite</label></li>
</ul>

## Callouts and expandable content

<aside class="callout callout-note">

**Note**

A subtle border and quiet background set this note apart, with room for **bold text**, *emphasis*, and a [link to the archive](/blog).

</aside>

<aside class="callout callout-tip">

**Tip**

Use callouts sparingly. A little emphasis is useful; forty decorated boxes in a row are not an article.

</aside>

<aside class="callout callout-warning">

**Warning**

Bright screens can make faint stars harder to see. Lower your screen brightness and give your eyes time to adjust before looking up.

</aside>

<details>
<summary>Expand this section for additional detail</summary>

An expandable section keeps extra detail close at hand, with room for paragraphs, **bold text**, and a list:

- A first detail.
- A second detail.

You can also focus the disclosure heading with Tab and toggle it with Enter or Space.

</details>

<details open>
<summary>This second disclosure starts open</summary>

Some details deserve to be visible at first glance. Collapse this section to tuck them away.

</details>

## Code and syntax highlighting

Code blocks combine a **language label**, highlighted syntax, horizontal scrolling for long lines, and a **Copy code** button. The examples below show how different languages look side by side.

### TypeScript

```typescript
interface Mission {
  name: string;
  crew: string[];
  destination: string;
}

const mission: Mission = {
  name: "Apollo 11",
  crew: ["Neil Armstrong", "Buzz Aldrin", "Michael Collins"],
  destination: "Moon",
};

const summary = `${mission.name}: ${mission.crew.join(", ")}`;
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

print(Stepper().steps_for_angle(90))
```

### Shell

```bash
mkdir -p observations
printf 'Moon: clear skies\n' > observations/tonight.txt
cat observations/tonight.txt
```

### JSON

```json
{
  "mission": "Apollo 11",
  "year": 1969,
  "destination": "Moon",
  "crew": ["Armstrong", "Aldrin", "Collins"]
}
```

### Diff

```diff
- const distance = 384400;
+ const distanceKm = 384400;
  console.log("Average Earth–Moon distance");
```

### An intentionally long line

```javascript
const observationLog = "Clear skies / a bright lunar crescent / long shadows along the terminator / a satellite crossing overhead / one last look before the clouds roll in";
```

A plain-text block gives a simple sequence its own space:

```
EARTH -> TRANSIT -> MOON
```

## Tables and horizontal overflow

| Capability | Example | Expected result |
| :--- | :---: | ---: |
| Typography | Bold, italic, highlights | Styled text |
| Mathematics | Inline and display equations | Typeset notation |
| Code | TypeScript and Python | Highlighted blocks |
| Tables | This very table | Readable columns |

The next table is intentionally wider than a phone. Scroll sideways to explore its columns without losing your place on the page.

| Collection | Typography | Callouts | Math | Code | Images | Media | Embeds | Navigation |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Essentials | Emphasis | Notes | Equations | TypeScript | Artwork | Audio | Apollo 11 | Section links |
| Details | Color | Tips | Fractions | Python | Figures | Video | YouTube | Horizontal scroll |

<table>
<caption>A compact table with a caption and column headings.</caption>
<thead><tr><th scope="col">Measurement</th><th scope="col">Value</th></tr></thead>
<tbody><tr><td>Article layout</td><td>Responsive</td></tr><tr><td>Table width</td><td>Constrained by a scrolling wrapper</td></tr></tbody>
</table>

## Mathematics and technical notation

Inline mathematics flows with a sentence: $E = mc^2$, $\theta = \frac{\pi}{2}$, and $\omega = \frac{2\pi}{T}$.

Display mathematics deserves its own line. For a simple integral:

$$
\int_0^1 x^2\,dx = \left[\frac{x^3}{3}\right]_0^1 = \frac{1}{3}
$$

A rotation matrix brings several rows of notation together:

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

Fractions, matrices, and aligned equations give technical ideas room to breathe. Wide expressions stay within a horizontally scrollable area.

## Images, figures, and diagrams

A simple image follows the width of the reading column:

![Jason Shaw's blog artwork in graphite and sage](/blog-og.png)

The same asset can appear in a semantic figure with a caption:

<figure>
  <img src="/blog-og.png" alt="Jason Shaw's blog artwork in graphite and sage" loading="lazy" />
  <figcaption>Figure 1. Existing site artwork presented as a captioned image.</figcaption>
</figure>

### Inline vector diagram

<figure>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 150" role="img" aria-label="A journey from Earth, through lunar orbit, to the Moon's surface">
    <rect x="8" y="25" width="184" height="94" rx="8" fill="#20282a" stroke="#bfd4cd" />
    <rect x="228" y="25" width="184" height="94" rx="8" fill="#20282a" stroke="#9fc8ef" />
    <rect x="448" y="25" width="184" height="94" rx="8" fill="#20282a" stroke="#edd19e" />
    <path d="M192 72 L228 72 M412 72 L448 72" stroke="#a1aba6" stroke-width="3" />
    <text x="100" y="79" fill="#bfd4cd" font-size="17" text-anchor="middle">Earth</text>
    <text x="320" y="79" fill="#9fc8ef" font-size="17" text-anchor="middle">Lunar orbit</text>
    <text x="540" y="79" fill="#edd19e" font-size="17" text-anchor="middle">Moon's surface</text>
  </svg>
  <figcaption>Figure 2. Three stages of a journey, illustrated with crisp vector shapes and color.</figcaption>
</figure>

Vector lines and labels stay sharp as the diagram scales from a phone to a wide display.

## Audio, video, and third-party embeds

### HTML video

The following video uses a publicly hosted example MP4. Playback depends on the external provider and browser policy.

<figure>
  <video controls preload="metadata" playsinline>
    <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" />
    Your browser does not support HTML video.
  </video>
  <figcaption>A quiet moment in the garden. Sample footage hosted by MDN.</figcaption>
</figure>

### HTML audio

<audio controls src="https://www.w3schools.com/html/horse.mp3">Your browser does not support HTML audio.</audio>

An unmistakable sound in a compact player: a horse's whinny. Press play to listen.

### Embedded iframe

<figure>
  <iframe title="Apollo 11: Neil Armstrong's first steps on the Moon — NASA restored footage" src="https://www.youtube-nocookie.com/embed/S9HdPi9Ikhk?start=180&end=270" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
  <figcaption>Neil Armstrong's first steps on the Moon, July 1969. A short excerpt from NASA's restored Apollo 11 moonwalk footage.</figcaption>
</figure>

[Watch the full restored moonwalk on YouTube](https://www.youtube.com/watch?v=S9HdPi9Ikhk&t=180s).

## Footnotes and references

A short note can add context without sending every reader away mid-sentence.[^one] A second reference leaves room for a longer detour.[^two]

Section links, full addresses, and external references connect a page to the world around it. Their underlines make them recognizable alongside the surrounding text.

[^one]: Footnotes collect supporting details at the end of the page. The return arrow takes you back to the sentence you were reading.
[^two]: NASA's [restored Apollo 11 moonwalk](https://plus.nasa.gov/video/restored-apollo-11-moonwalk/) offers a longer look at the astronauts' time on the lunar surface.

## The whole picture

Small details add up: the rhythm of a paragraph, the alignment of an equation, a caption beneath an image, and a moving glimpse of another world. Together, they give a page enough range for a brief observation or a much deeper exploration.

Return to the [typography examples](#typography-and-inline-formatting), revisit the [Apollo 11 clip](#embedded-iframe), or explore [more writing](/blog).

---

<small class="text-muted">A page of possibilities, down to the smallest detail.</small>
