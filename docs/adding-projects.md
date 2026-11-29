# Adding a project to the Work carousel

A project card has two parts: a data entry in `src/content.ts` and a cover
illustration in `src/components/TechnicalArt.tsx` styled in
`src/project-scenes.css`. Nothing else needs editing; the carousel, counter,
and link icon are derived from the data.

## 1. Research the project

Read the repository before writing anything. Every claim on the card must be
traceable to the README or code.

```sh
gh repo view jasonshaw0/<repo> --json description,url,homepageUrl,languages,createdAt
gh api repos/jasonshaw0/<repo>/readme -H "Accept: application/vnd.github.raw"
gh api repos/jasonshaw0/<repo>/contents/package.json -H "Accept: application/vnd.github.raw"   # or Cargo.toml, pyproject.toml
gh api repos/jasonshaw0/<repo>/pages   # a 200 here means a live GitHub Pages site exists
```

Use the product's own name as the title when it has one (the
`embedbuilder` repo is "Component Studio"), otherwise the repo name as written.

## 2. Add the entry to `src/content.ts`

1. Add the visual key to the `Project['visual']` union. Use the lowercase
   title with no separators (`componentstudio`).
2. Insert the entry in the `projects` array. Order is newest first: put new
   projects at the top unless told otherwise.
3. Renumber every `id` so the list runs `'01'`, `'02'`, … with no gaps.

```ts
{ id: '01', category: 'Rust library & data structures', title: 'spanwatch', description: '…', visual: 'spanwatch', tags: ['Rust', 'Interval trees', 'Benchmarks'], href: 'https://github.com/jasonshaw0/spanwatch', linkLabel: 'GitHub source' },
```

| Field | Rule |
| --- | --- |
| `category` | 2–5 words, usually `<domain> & <kind>` (`Discord & developer tools`). Shown as the scene caption and above the title. |
| `title` | Product name. |
| `description` | 2–3 sentences, about 230–270 characters. Sentence 1 says what it is. The rest names concrete techniques or features. Plain, specific, no hype. First person only for personal context ("I’m building this while learning Rust"). Use typographic apostrophes (’). Escape backslashes (`\\frac`). |
| `tags` | Exactly 3: primary language, then the most distinctive framework, library, or technique. |
| `href` / `linkLabel` | Link to where people use it: `'Live app'` for a hosted app, `'Chrome Web Store'` for a store listing, otherwise the repo with `'GitHub source'`. The icon follows the host automatically (GitHub, Chrome Web Store, or a globe). |

## 3. Add the cover illustration

Covers are original SVG/CSS drawings, never screenshots. Copy the template
below into `ProjectArt` in `TechnicalArt.tsx`, above the existing variants.
It uses the shared `split-*` layout, which already handles desktop, mobile,
and short-viewport sizes.

```tsx
{variant === 'yourkey' && <div className="split-visual">
  <svg className="split-figure" viewBox="0 0 300 280" fill="none">
    {/* One object that shows what the project does, drawn in a 300×280 box. */}
  </svg>
  <div className="split-caption">
    <span className="visual-kicker">TITLE / WHAT IT IS</span>
    <strong>Short.<br/>Short.<br/>Short.</strong>
    <div className="split-methods"><span>Technique one</span><span>Technique two</span></div>
  </div>
</div>}
```

Figure guidelines:

- Draw the thing the project acts on: the rendered formula and its source
  (textype), the message being built (Component Studio), spans on a number
  line (spanwatch), a chess board (Crustacean).
- Use `currentColor` for linework (it resolves to the scene accent), dark
  fills around `#1d2226`, and one or two light highlights near `#dfe3e0`.
- Set fonts on SVG text with `className="svg-mono"`. A `fontFamily="var(--mono)"`
  attribute does not work, because presentation attributes ignore `var()`.
  Keep SVG text at 5.5–9 units and check that it fits; monospace characters
  are about 0.6 × font size wide.
- Caption headline: two or three lines of at most about 14 characters each
  ("Compose. / Preview. / Export."). Longer lines wrap at desktop widths.
- Caption methods: two items, each under about 26 characters.

Then add a scene accent in `src/project-scenes.css` next to the others. Pick
a muted pastel distinct from neighbouring slides:

```css
.project-scene[data-visual='yourkey'] { --scene-accent: #bcc3e0; }
```

Optional motion goes in the same file. Keep it subtle, and reuse
`dimension-breathe` or `caret-blink` where possible. Animations pause
automatically on unselected slides and under `prefers-reduced-motion`.

## 4. Verify

```sh
npx tsc --noEmit
node node_modules/vite/bin/vite.js --host 127.0.0.1   # open /#work
```

Look at the new slides at 1440×900, 390×843, and 320×568. Check that:

- the headline does not wrap beyond its intended lines,
- SVG text stays inside its shapes,
- the description fits without pushing the link button off screen,
- the console has no errors.

Before finishing, run `npm run check`.
