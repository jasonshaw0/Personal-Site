# Adding or updating a project

Projects live in `src/content.ts` in two lists:

- `projects`: every project, newest first. Rendered on `/projects`
  (`blog/pages/projects.astro`).
- `featuredProjects`: the four cards in the homepage's Featured Projects grid.
  Keep it at four so the two-column grid stays even. Don't add more featured
  cards without a design for them.

## 1. Research the project

Read the repository before writing anything. Every claim must be traceable to
the README or code.

```sh
gh repo view jasonshaw0/<repo> --json description,url,homepageUrl,languages,createdAt
gh api repos/jasonshaw0/<repo>/readme -H "Accept: application/vnd.github.raw"
gh api repos/jasonshaw0/<repo>/pages   # a 200 here means a live GitHub Pages site exists
```

Use the product's own name as the title when it has one (the `embedbuilder`
repo is "Component Studio").

## 2. Add it to `projects`

Insert at the top unless told otherwise.

| Field | Rule |
| --- | --- |
| `category` | 2–5 words, usually `<domain> & <kind>` (`Discord & developer tools`). |
| `description` | 2–3 sentences, about 230–270 characters. Sentence 1 says what it is; the rest names concrete techniques. Plain, no hype. Typographic apostrophes (’). Escape backslashes (`\\frac`). |
| `tags` | Exactly 3: primary language, then the most distinctive framework or technique. |
| `links` | Where people use it first (`Try it`, `Play in the browser`, `Chrome Web Store`), then `Source`. All links open in the same tab. |

## 3. Featuring a project (optional)

A featured card replaces one of the current four. Its description is split so
the one-line summary is set in italics: `before` + *`lead`* + `after`
(`A ` + *`Rust library`* + ` for batched range invalidation…`). Keep it to
about 200–260 characters. `meta` is the stack in order, shown as
`Python · build123d · MCP`.

Figures are 384 × 248 (`.project-figure`):

- A screenshot goes in `src/assets/projects/` and gets an entry in `captures`
  in `src/components/ProjectFigure.tsx`. `crop` is a transform of the full
  image (`translate(x%, y%) scale(s)`); the figure shows the crop at rest and
  eases to the uncropped capture on hover. Write a real `figureAlt`.
- A diagram is an inline SVG component like `SpanwatchDiagram`, using the
  token colours through classes (`var()` doesn't work in SVG presentation
  attributes) and IBM Plex Mono at 12 units.

## 4. Technical background

Capability rows in `backgroundAreas` say what Jason can do; `evidence` names
something a visitor can check.

- If the project is evidence for a capability, add its title, as written in
  `projects`, to the matching `evidence` string. Only cite projects that are in
  `projects`.
- Cite each project at most twice across the whole section.
- Other evidence is a technique visible in those projects (`interval trees`) or
  a concrete fact (`15+ at USF`).
- New languages and tools go in a `stack` line, not in `evidence`.
- Add a row only for a capability with evidence that no existing row covers.

## 5. Verify

```sh
npm run check
npm run dev   # open / and /projects
```

Check the homepage at 1440×900, 390×844 and 320×568: titles don't collide,
figures keep their crop, no horizontal scroll, no console errors.
