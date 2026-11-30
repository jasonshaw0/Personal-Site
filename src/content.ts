export const profile = {
  name: 'Jason Shaw',
  github: 'https://github.com/jasonshaw0',
  linkedin: 'https://www.linkedin.com/in/jason-shaw-a590a5333/',
  siteSource: 'https://github.com/jasonshaw0/Personal-Site',
  contactEndpoint: '/api/contact',
}

export type Link = { label: string; href: string }

/** Homepage cards. Descriptions read `before` + *lead* + `after`. */
export type FeaturedProject = {
  title: string
  figure: 'cad' | 'spanwatch' | 'crustacean' | 'textype'
  figureAlt: string
  before?: string
  lead: string
  after: string
  meta: string[]
  links: Link[]
}

export const featuredProjects: FeaturedProject[] = [
  {
    title: 'CAD Harness', figure: 'cad',
    figureAlt: 'CAD Harness Studio showing a cycloid gearbox model beside its design review panel',
    lead: 'Source-driven parametric CAD',
    after: ' for build123d. A coding agent edits the Python over MCP, and Studio shows the built parts, measurements and revision history. Failed checks go back to the agent to fix.',
    meta: ['Python', 'build123d', 'OCCT', 'MCP', '0.10.0b1 beta'],
    links: [{ label: 'Source', href: 'https://github.com/jasonshaw0/CAD-Harness' }],
  },
  {
    title: 'Spanwatch', figure: 'spanwatch',
    figureAlt: 'Two writes in one batch overlap the header and checksum ranges; each consumer is reported once',
    before: 'A ', lead: 'Rust library',
    after: ' for batched range invalidation. Consumers declare the ranges they read; a centered interval tree matches each batch of writes and reports every affected consumer once, with the overlap that caused it.',
    meta: ['Rust'],
    links: [{ label: 'Source', href: 'https://github.com/jasonshaw0/spanwatch' }],
  },
  {
    title: 'Crustacean', figure: 'crustacean',
    figureAlt: 'The Crustacean chess board running in the browser',
    before: 'A ', lead: 'dependency-free chess engine',
    after: ' I’m writing to learn Rust. The same engine compiles to WebAssembly for the browser and speaks UCI to desktop chess GUIs.',
    meta: ['Rust', 'WebAssembly', 'Web Workers', 'UCI'],
    links: [
      { label: 'Play in the browser', href: 'https://jasonshaw0.github.io/crustacean/' },
      { label: 'Source', href: 'https://github.com/jasonshaw0/crustacean' },
    ],
  },
  {
    title: 'TeXType', figure: 'textype',
    figureAlt: 'A TeXType exercise: the rendered equation 6x − 2 = −20 ⟹ x = −3 above its partially typed LaTeX source',
    before: 'A ', lead: 'LaTeX typing trainer',
    after: ' in the style of Monkeytype. You see rendered math and type its source; it tracks speed, accuracy and the commands you miss most.',
    meta: ['TypeScript', 'React', 'KaTeX'],
    links: [
      { label: 'Try it', href: 'https://jasonshaw0.github.io/textype/' },
      { label: 'Source', href: 'https://github.com/jasonshaw0/textype' },
    ],
  },
]

/** Every project, newest first. Shown on /projects. */
export type Project = {
  title: string
  category: string
  description: string
  tags: string[]
  links: Link[]
}

export const projects: Project[] = [
  { title: 'TeXType', category: 'LaTeX & web applications', description: 'A minimalist LaTeX typing trainer: see rendered math, type its source. About 380 curated formulas plus verified generated ones span five difficulties. An equivalence-aware matcher accepts alternate spellings like \\frac12 or \\le, and tracks speed, accuracy, and most-mistyped commands.', tags: ['TypeScript', 'React', 'KaTeX'], links: [{ label: 'Try it', href: 'https://jasonshaw0.github.io/textype/' }, { label: 'Source', href: 'https://github.com/jasonshaw0/textype' }] },
  { title: 'Component Studio', category: 'Discord & developer tools', description: 'A local visual builder for Discord Components V2 messages. Compose containers, sections, galleries, buttons, and select menus with dark and light previews, then export message JSON or a discord.js example. Projects save as versioned ZIP bundles with attachments.', tags: ['TypeScript', 'React', 'discord.js'], links: [{ label: 'Try it', href: 'https://jasonshaw0.github.io/embedbuilder/' }, { label: 'Source', href: 'https://github.com/jasonshaw0/embedbuilder' }] },
  { title: 'Spanwatch', category: 'Rust library & data structures', description: 'A Rust library for batched range invalidation. Consumers declare the regions they read; a centered interval tree matches each batch of writes and reports every affected consumer once, with the exact overlap that caused it. Zero runtime dependencies and no unsafe code.', tags: ['Rust', 'Interval trees', 'Benchmarks'], links: [{ label: 'Source', href: 'https://github.com/jasonshaw0/spanwatch' }] },
  { title: 'Crustacean', category: 'Chess engine & systems programming', description: 'A chess engine I’m building while learning Rust. Uses alpha-beta and quiescence search, with UCI support for chess GUIs. The same engine runs in the browser through WebAssembly, with search in a Web Worker to keep the board responsive.', tags: ['Rust', 'WebAssembly', 'Web Workers'], links: [{ label: 'Play in the browser', href: 'https://jasonshaw0.github.io/crustacean/' }, { label: 'Source', href: 'https://github.com/jasonshaw0/crustacean' }] },
  { title: 'CAD Harness', category: 'CAD & developer tools', description: 'Editable parametric CAD in Python and build123d, with MCP integration. CAD Harness Studio brings 3D inspection, geometry measurements, and engineering requirement checks together with revision-linked evidence.', tags: ['Python', 'build123d', 'MCP'], links: [{ label: 'Source', href: 'https://github.com/jasonshaw0/CAD-Harness' }] },
  { title: 'Crossplay Solver', category: 'Local-first web application', description: 'Reconstructs NYT Crossplay boards from screenshots using local image recognition. A deterministic trie solver finds legal plays and ranks them by exact immediate score, with word-by-word scoring. Screenshots stay in the browser.', tags: ['TypeScript', 'Next.js', 'Web Workers'], links: [{ label: 'Source', href: 'https://github.com/jasonshaw0/crossplay-solver' }] },
  { title: 'Exact Upload Dates for YouTube', category: 'Chrome extension', description: 'A published Chrome extension that replaces relative video ages with calendar dates directly on YouTube. Uses the YouTube Data API, batched requests, and locally cached dates. Requires the user’s own API key.', tags: ['JavaScript', 'YouTube Data API'], links: [{ label: 'Chrome Web Store', href: 'https://chromewebstore.google.com/detail/exact-upload-dates-for-yo/iaolkhgmaeecdlcflkedelafhhmpdagk' }] },
  { title: 'Atlas of War: WWII', category: 'History & web applications', description: 'World War II trivia built around sourced historical content. Human-readable YAML links sources, evidence, facts, and questions; schema and publication checks compile it into SQLite for filtered quizzes with explanations and citations.', tags: ['Next.js', 'TypeScript', 'SQLite'], links: [{ label: 'Source', href: 'https://github.com/jasonshaw0/atlas-of-war-quiz' }] },
  { title: 'Drivester', category: 'Desktop & motor control', description: 'A Python desktop toolkit connecting a PyQt interface to microcontroller firmware over serial. Test stepper speed and direction, set target angles with an interactive dial, remap keyboard shortcuts, and play musical notes through motor pulses.', tags: ['Python', 'PyQt5', 'pySerial'], links: [{ label: 'Source', href: 'https://github.com/jasonshaw0/Drivester' }] },
]

export type Capability = { name: string; evidence?: string }
export type BackgroundArea = {
  title: string
  summary: string
  capabilities: Capability[]
  notes?: string[]
  learning?: string
}

export const backgroundAreas: BackgroundArea[] = [
  {
    title: 'Software development', summary: 'Native, systems and web software, and the tooling around it.',
    capabilities: [
      { name: 'Systems programming and native applications', evidence: 'spanwatch, Crustacean, Vellum' },
      { name: 'Web applications', evidence: 'TeXType, Component Studio, Crossplay Solver' },
      { name: 'Developer tooling', evidence: 'CAD Harness, Component Studio' },
      { name: 'Algorithms and data structures', evidence: 'interval trees, tries, game-tree search' },
      { name: 'API design and integration', evidence: 'MCP server, too many APIs to list' },
      { name: 'Automated testing and benchmarking', evidence: 'Vitest, proptest, Criterion' },
      { name: 'Architecture and technical documentation', evidence: 'spanwatch docs, course guides' },
    ],
    notes: [
      'Languages: Python, JavaScript / TypeScript, C / C++, Rust, HTML / CSS.',
      'Markup & data: LaTeX, Markdown, JSON, YAML, TOML, XML, SVG.',
    ],
    learning: 'Learning: SQL',
  },
  {
    title: 'Mathematical and computational software', summary: 'Software where the geometry or the notation is the hard part.',
    capabilities: [
      { name: 'Computational geometry', evidence: 'CAD Harness' },
      { name: 'Mathematical typesetting', evidence: 'TeXType, TheoremBank' },
      { name: 'Technical visualization', evidence: 'Transformer Architecture Lab' },
    ],
    learning: 'Still learning: Numerical methods, symbolic computation',
  },
  {
    title: 'Electrical engineering and embedded systems', summary: 'Firmware and the circuits it runs on.',
    capabilities: [
      { name: 'Microcontrollers and embedded C / C++', evidence: 'Arduino, ESP32, STM32' },
      { name: 'Motor control and serial communication', evidence: 'Drivester' },
      { name: 'Digital electronics and circuit design', evidence: 'breadboard to soldered boards' },
      { name: 'Hardware prototyping and troubleshooting', evidence: 'USF lab, custom printer' },
    ],
  },
  {
    title: 'CAD and fabrication', summary: 'Parametric models and the machines that make them.',
    capabilities: [
      { name: 'Parametric modeling', evidence: 'SolidWorks, Fusion 360, build123d' },
      { name: 'Mechanical prototyping' },
      { name: 'Additive manufacturing', evidence: 'custom printer' },
      { name: 'Printer assembly, maintenance and calibration', evidence: '15+ Flashforge Adventurer 5M at USF' },
      { name: 'Electronic design automation', evidence: 'KiCad' },
    ],
  },
  {
    title: 'Infrastructure and tooling', summary: 'What keeps projects building and deployed.',
    capabilities: [
      { name: 'Git and Linux' },
      { name: 'CI/CD', evidence: 'GitHub Actions' },
      { name: 'Cloud deployment', evidence: 'Cloudflare Workers, GitHub Pages' },
      { name: 'Virtualization' },
      { name: 'LLM APIs and MCP tooling', evidence: 'CAD Harness' },
    ],
  },
]

export const teaching = {
  place: 'University of South Florida',
  duration: 'Two semesters',
  role: 'Project Support Teaching Assistant, Foundations of Engineering Lab (EGN 3000L)',
  description: 'I supported more than 600 first-year engineering students across two semesters: CAD, rapid prototyping, Arduino programming, electronics, and plenty of troubleshooting when a build wouldn’t work. I also contributed to the course’s instructional guides and kept the lab’s fleet of 3D printers running.',
  link: { label: 'Foundations Resource Hub', href: 'https://github.com/trevorflahardy/The-Foundations-Resource-Hub' },
}

export const about = [
  'I came to software from electrical engineering, and I still learn best by building something that depends on whatever I’m trying to understand. Many of the projects above are examples of this.',
  'I like knowing how a system works all the way down, whether that’s an algorithm manipulating abstract data or a circuit manipulating electrical signals. I also care about typography and interface design more than strictly necessary, which this site probably gives away.',
  'Outside of software, I enjoy mathematics, history, and playing music. The distinction between my technical interests and my hobbies is admittedly rather blurry.',
]
