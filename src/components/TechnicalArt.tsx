import type { CSSProperties } from 'react'
import type { Project } from '../content'

// Original project illustrations, built from editable CSS and SVG.
export function ProjectArt({ variant }: { variant: Project['visual'] }) {
  return <div className={`project-art project-study art-${variant}`} aria-hidden="true">
    <span className="art-corner top-left"/><span className="art-corner bottom-right"/>
    {variant === 'textype' && <div className="split-visual">
      <svg className="split-figure" viewBox="0 0 300 280" fill="none">
        <g transform="rotate(-4 150 140)">
          <rect x="18" y="42" width="264" height="196" rx="6" fill="#1f2422" stroke="currentColor" strokeOpacity=".45"/>
          <text x="36" y="66" fill="currentColor" fillOpacity=".6" className="svg-mono" fontSize="6" letterSpacing="1">LEVEL 3 / CALCULUS</text>
          <g className="math-render" fill="#e1ddcf">
            <text x="44" y="142" fontSize="48">∫</text>
            <text x="68" y="96" fontSize="11">∞</text>
            <text x="58" y="154" fontSize="11">0</text>
            <text x="86" y="132" fontSize="26" fontStyle="italic">e</text>
            <text x="101" y="114" fontSize="12"><tspan>−</tspan><tspan fontStyle="italic">x</tspan><tspan>²</tspan></text>
            <text x="132" y="132" fontSize="26"><tspan>d</tspan><tspan fontStyle="italic">x</tspan></text>
            <text x="172" y="130" fontSize="22">=</text>
            <text x="200" y="118" fontSize="20"><tspan>√</tspan><tspan fontStyle="italic">π</tspan></text>
            <path d="M198 126h36" stroke="#e1ddcf" strokeWidth="1.2"/>
            <text x="209" y="148" fontSize="20">2</text>
          </g>
          <path d="M36 176h228" stroke="currentColor" strokeOpacity=".25"/>
          <text className="svg-mono" x="36" y="198" fontSize="7.5"><tspan fill="#e1ddcf">{String.raw`\int_0^\infty e^{-x^2}\,dx`}</tspan><tspan fill="currentColor" fillOpacity=".35">{String.raw` = \frac{\sqrt{\pi}}{2}`}</tspan></text>
          <rect className="type-caret" x="153.5" y="190" width="1.2" height="10" fill="currentColor"/>
          <g className="svg-mono" fontSize="6" letterSpacing="1" fill="currentColor" fillOpacity=".6"><text x="36" y="224">214 CPM</text><text x="88" y="224">98% ACC</text></g>
          <path d="M218 221h46" stroke="currentColor" strokeOpacity=".2" strokeWidth="2"/><path d="M218 221h29" stroke="currentColor" strokeWidth="2"/>
        </g>
      </svg>
      <div className="split-caption"><span className="visual-kicker">TEXTYPE / LATEX TRAINER</span><strong>Read it.<br/>Type it.<br/>Learn it.</strong><div className="split-methods"><span>Equivalence-aware matching</span><span>Five difficulties</span></div></div>
    </div>}
    {variant === 'componentstudio' && <div className="split-visual">
      <svg className="split-figure" viewBox="0 0 300 280" fill="none">
        <circle cx="30" cy="40" r="11" fill="#4a5170" stroke="currentColor" strokeOpacity=".5"/>
        <rect x="48" y="31" width="44" height="7" rx="2" fill="#d6daea" fillOpacity=".75"/>
        <rect x="97" y="31" width="18" height="7" rx="2" fill="currentColor" fillOpacity=".55"/>
        <rect x="48" y="43" width="28" height="4" rx="2" fill="currentColor" fillOpacity=".25"/>
        <rect x="48" y="58" width="232" height="196" rx="6" fill="#1e2228" stroke="currentColor" strokeOpacity=".4"/>
        <path d="M51 58a3 3 0 0 0-3 3v190a3 3 0 0 0 3 3" stroke="currentColor" strokeWidth="3"/>
        <rect x="64" y="74" width="72" height="9" rx="2" fill="#e2e5f0" fillOpacity=".85"/>
        <rect x="64" y="90" width="132" height="5" rx="2" fill="currentColor" fillOpacity=".35"/>
        <rect x="64" y="100" width="108" height="5" rx="2" fill="currentColor" fillOpacity=".35"/>
        <rect x="222" y="72" width="40" height="40" rx="4" fill="#2c3240" stroke="currentColor" strokeOpacity=".4"/>
        <path d="m228 104 10-12 7 8 5-5 8 9Z" fill="currentColor" fillOpacity=".45"/><circle cx="250" cy="82" r="3" fill="currentColor" fillOpacity=".55"/>
        <rect className="edit-outline" x="58" y="66" width="210" height="52" rx="3" stroke="#d6dcf2" strokeDasharray="3 3"/>
        <rect x="58" y="60" width="38" height="9" rx="2" fill="#d6dcf2"/>
        <text x="62" y="67" fill="#1e2228" className="svg-mono" fontSize="5.5" letterSpacing=".6">SECTION</text>
        <path d="M64 132h200" stroke="currentColor" strokeOpacity=".25"/>
        <rect x="64" y="146" width="98" height="56" rx="4" fill="#2a2f3a"/><rect x="166" y="146" width="98" height="27" rx="4" fill="#323848"/><rect x="166" y="175" width="98" height="27" rx="4" fill="#262b35"/>
        <path d="m74 194 22-24 16 16 10-9 22 17Z" fill="currentColor" fillOpacity=".2"/>
        <rect x="64" y="218" width="64" height="20" rx="3" fill="#5865a8" fillOpacity=".85"/>
        <rect x="134" y="218" width="50" height="20" rx="3" fill="#3a404c"/>
        <g className="svg-mono" fontSize="6.5" fill="#e6e8f2"><text x="74" y="231">DOWNLOAD</text><text x="146" y="231">DOCS</text></g>
      </svg>
      <div className="split-caption"><span className="visual-kicker">COMPONENT STUDIO / DISCORD</span><strong>Compose.<br/>Preview.<br/>Export.</strong><div className="split-methods"><span>Components V2</span><span>JSON + discord.js</span></div></div>
    </div>}
    {variant === 'spanwatch' && <div className="split-visual">
      <svg className="split-figure" viewBox="0 0 300 280" fill="none">
        <g className="span-writes"><rect x="58" y="44" width="10" height="186" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeOpacity=".5" strokeDasharray="2 3"/><rect x="202" y="44" width="10" height="186" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeOpacity=".5" strokeDasharray="2 3"/></g>
        <g className="svg-mono" fontSize="6" letterSpacing="1" fill="currentColor"><text x="50" y="38">W1</text><text x="194" y="38">W2</text></g>
        <g className="svg-mono" fontSize="6.5" letterSpacing=".6" fill="currentColor" fillOpacity=".75"><text x="30" y="72">HEADER</text><text x="30" y="122">CHECKSUM</text><text x="30" y="172">TRAILER</text></g>
        <rect x="30" y="78" width="60" height="12" rx="2" fill="#3c5059" stroke="currentColor" strokeOpacity=".6"/>
        <rect x="30" y="128" width="60" height="12" rx="2" fill="#3c5059" stroke="currentColor" strokeOpacity=".6"/>
        <rect x="160" y="128" width="100" height="12" rx="2" fill="#3c5059" stroke="currentColor" strokeOpacity=".6"/>
        <rect x="226" y="178" width="44" height="12" rx="2" fill="#263239" stroke="currentColor" strokeOpacity=".3"/>
        <rect className="span-witness" x="58" y="78" width="10" height="12" fill="#d8e6ee"/>
        <rect className="span-witness" x="58" y="128" width="10" height="12" fill="#d8e6ee"/>
        <rect x="202" y="128" width="10" height="12" stroke="#d8e6ee" strokeWidth="1"/>
        <g stroke="currentColor"><circle cx="282" cy="84" r="3.5" fill="currentColor"/><circle cx="282" cy="134" r="3.5" fill="currentColor"/><circle cx="282" cy="184" r="3.5" strokeOpacity=".5"/></g>
        <path d="M24 230h256" stroke="currentColor" strokeOpacity=".55"/>
        <g stroke="currentColor" strokeOpacity=".55">{[30, 90, 160, 260].map(x => <path key={x} d={`M${x} 226v8`}/>)}</g>
        <g className="svg-mono" fontSize="6" fill="currentColor" fillOpacity=".7"><text x="28" y="246">0</text><text x="84" y="246">64</text><text x="152" y="246">512</text><text x="250" y="246">1024</text></g>
      </svg>
      <div className="split-caption"><span className="visual-kicker">SPANWATCH / RUST</span><strong>Many writes.<br/>One hit each.<br/>With a reason.</strong><div className="split-methods"><span>Centered interval tree</span><span>Exact overlap witnesses</span></div></div>
    </div>}
    {variant === 'crustacean' && <div className="crustacean-visual">
      <svg className="chess-study" viewBox="0 0 300 280" fill="none">
        <g transform="translate(28 18) rotate(-6 120 120)">
          <rect x="-5" y="-5" width="250" height="250" rx="5" fill="#142021" stroke="currentColor" strokeOpacity=".5"/>
          {Array.from({length: 64}, (_, i) => <rect key={i} x={(i % 8) * 30} y={Math.floor(i / 8) * 30} width="30" height="30" fill={(i + Math.floor(i / 8)) % 2 === 0 ? '#74988c' : '#263d38'} fillOpacity=".35"/>)}
          <path d="M75 195h60v-30" stroke="#c4decb" strokeWidth="2" strokeDasharray="4 5"/>
          <circle cx="75" cy="195" r="5" fill="#c4decb"/>
          <rect x="121" y="151" width="28" height="28" rx="3" stroke="#c4decb"/>
        </g>
        <g stroke="#c6dfd0" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M106 202h91l-5-15h-81Z" fill="#405f54"/>
          <path d="M117 181c2-24 23-29 28-52l-18 9-22-12 15-30 24-19 2-25 18 17 20 4c24 27 22 62 9 108Z" fill="#78998b"/>
          <path d="m144 77 14 18-12 23m18-49 9 29c15 29 4 59-10 83M120 96l13 3m-22 24 15 3" stroke="#263e35"/>
          <circle cx="143" cy="96" r="3" fill="#172a23" stroke="none"/>
          <path d="M117 181h76M106 202h91"/>
        </g>
      </svg>
      <div className="chess-caption"><span className="visual-kicker">CRUSTACEAN / CHESS ENGINE</span><strong>A move.<br/>A search.<br/>A reply.</strong><div className="chess-methods"><span>Alpha-beta search</span><span>Rust → WebAssembly</span></div></div>
    </div>}
    {variant === 'cad' && <div className="cad-visual">
      <span className="visual-kicker">SOURCE → GEOMETRY → EVIDENCE</span>
      <svg className="cad-object" viewBox="0 0 480 260" fill="none">
        <defs><linearGradient id="cad-top" x1="130" y1="35" x2="355" y2="145" gradientUnits="userSpaceOnUse"><stop stopColor="#a6c4bb" stopOpacity=".38"/><stop offset=".5" stopColor="#a6c4bb" stopOpacity=".08"/><stop offset="1" stopColor="#a6c4bb" stopOpacity=".23"/></linearGradient></defs>
        <ellipse className="cad-shadow" cx="248" cy="231" rx="132" ry="13" fill="#090e10" opacity=".6"/>
        <g className="cad-dimensions" stroke="currentColor" strokeWidth=".8" opacity=".4"><path d="M100 99H71m29 75H71m8-75v75M389 100h31m-31 75h31m-8-75v75M75 95l8 8m-8 67 8 8m325-82 8 8m-8 67 8 8"/><path d="m118 197 126 68 138-70M118 197v-14m264 12v-14" strokeDasharray="3 5"/></g>
        <g className="cad-body" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"><path d="m130 100 116 68v73l-116-66Z" fill="#3e5754" fillOpacity=".45"/><path d="m246 168 126-68v75l-126 66Z" fill="#1c3030" fillOpacity=".9"/><path d="m130 100 126-65 116 65-126 68Z" fill="url(#cad-top)"/><path d="M155 113v48l91 51 101-51v-48" opacity=".45"/><ellipse cx="252" cy="99" rx="28" ry="15" fill="#142120"/><path d="M224 99v28m56-28v28" opacity=".45"/></g>
        <g className="cad-lid" stroke="currentColor" strokeWidth="1"><path d="m130 76 126-65 116 65-126 68Z" fill="url(#cad-top)"/><ellipse cx="252" cy="75" rx="28" ry="15"/><path d="M130 76v9l116 68 126-68v-9M246 144v9" opacity=".65"/><g className="cad-pins" fill="#c0e3d2"><circle cx="155" cy="77" r="2.5"/><circle cx="256" cy="26" r="2.5"/><circle cx="345" cy="76" r="2.5"/><circle cx="246" cy="125" r="2.5"/></g></g>
        <g className="cad-connectors" stroke="currentColor" strokeWidth=".7" strokeDasharray="2 4" opacity=".4"><path d="M130 85v15m116 53v15m126-83v15"/></g>
      </svg>
      <div className="evidence-line"><span>✓ Solid geometry</span><span>✓ Dimensions</span><span>✓ Clearances</span></div>
    </div>}
    {variant === 'resources' && <div className="resource-visual">
      <div className="resource-index"><span className="visual-kicker">EGN 3000L / USF</span><strong>Build.<br/>Learn.<br/>Repeat.</strong><span className="resource-footnote">THE FOUNDATIONS<br/>RESOURCE HUB</span></div>
      <div className="resource-chapters">{[['01', 'Programming', 'Arduino & microcontrollers'], ['02', 'Electronics', 'From circuits to systems'], ['03', 'Fabrication', 'From CAD to 3D print']].map(([id, title, detail]) => <div key={id}><span>{id}</span><section><strong>{title}</strong><small>{detail}</small></section><b>↗</b></div>)}</div>
    </div>}
    {variant === 'crossplay' && <div className="crossplay-visual">
      <div className="word-board">{Array.from({length: 49}, (_, i) => {
        const letter = i >= 21 && i <= 27 ? 'CROSSES'[i - 21] : i === 10 ? 'R' : i === 17 ? 'O' : i === 31 ? 'E' : ''
        return <span key={i} style={{ '--tile-delay': `${(i % 7) * 35}ms` } as CSSProperties} className={letter ? 'word-tile' : i % 8 === 0 ? 'premium-tile' : ''}>{letter}</span>
      })}</div>
      <div className="solver-caption"><span className="visual-kicker">CROSSPLAY SOLVER</span><strong>Every play.<br/>Every point.</strong><div><span>01 / Recognize</span><span>02 / Solve</span><span>03 / Inspect</span></div><small>LOCAL VISION + DETERMINISTIC SEARCH</small></div>
    </div>}
    {variant === 'dates' && <div className="dates-visual">
      <span className="visual-kicker">EXACT UPLOAD DATES FOR YOUTUBE</span>
      <div className="date-comparison"><span className="relative-date">6 years ago</span><span className="date-arrow">↓</span><div className="date-display"><div className="date-display-header"><span>UPLOAD DATE</span><span>YYYY / MM / DD</span></div><strong>Apr 22, 2020</strong><div className="date-ruler">{Array.from({length: 25}, (_, index) => <i key={index} className={index === 17 ? 'date-tick-active' : ''}/>)}</div></div></div>
      <div className="date-features"><span>Browse normally.</span><span>Know exactly when.</span></div>
    </div>}
    {variant === 'atlas' && <div className="atlas-visual">
      <svg className="atlas-globe" viewBox="0 0 300 280" fill="none">
        <defs>
          <radialGradient id="atlas-surface" cx=".35" cy=".3" r=".8"><stop stopColor="#52615c" stopOpacity=".55"/><stop offset="1" stopColor="#172322"/></radialGradient>
          <clipPath id="atlas-sphere"><circle cx="145" cy="138" r="101"/></clipPath>
        </defs>
        <path d="M15 138h260M145 8v260" stroke="currentColor" strokeWidth=".6" strokeDasharray="2 5" opacity=".35"/>
        <circle cx="145" cy="138" r="116" stroke="currentColor" strokeWidth=".7" strokeDasharray="1 7" opacity=".55"/>
        <circle cx="145" cy="138" r="101" fill="url(#atlas-surface)" stroke="currentColor"/>
        <g clipPath="url(#atlas-sphere)" stroke="currentColor" strokeWidth=".65">
          <g opacity=".3"><ellipse cx="145" cy="138" rx="41" ry="101"/><ellipse cx="145" cy="138" rx="78" ry="101"/><ellipse cx="145" cy="138" rx="101" ry="39"/><ellipse cx="145" cy="138" rx="101" ry="74"/><path d="M44 138h202M145 37v202"/></g>
          <g fill="#91ab98" fillOpacity=".18" strokeOpacity=".65" strokeLinejoin="round">
            <path d="m108 89 9-15 15-2 8-12 7 4-3 16 13 7 4 14 15 4 15-5 17 8 6 13 21 7 15 18-11 9-22-9-14 7-14-6-9-18-13 3-8-8-10 2-5-12-9 2-2-10-14-2-4-8-10 1Z"/>
            <path d="m129 128 22-5 15 9 14 22-9 21-9 3-1 15-15 20-8-11-4-25-12-16-4-19Z"/>
            <path d="m58 85 21-17 16 7-2 17-11 9 3 15-13 9-14-10-9-17Z"/>
            <path d="m70 143 20 5 12 19-8 18-4 22-12 10-3-27-9-18Z"/>
            <path d="m217 189 16-7 15 12-9 15-22-3Z"/>
          </g>
        </g>
        <g stroke="currentColor" strokeWidth=".8"><circle cx="145" cy="100" r="7"/><path d="M145 89v22m-11-11h22M153 96l42-39h61" opacity=".7"/><circle cx="206" cy="142" r="3" fill="currentColor"/><path d="m209 142 39 22h27" opacity=".5"/></g>
        <g fill="currentColor" fontFamily="var(--mono)" fontSize="6" letterSpacing="1"><text x="201" y="49">REF. 01 / EUROPE</text><text x="107" y="267">1939 — 1945</text></g>
      </svg>
      <div className="atlas-index"><span className="visual-kicker">ATLAS OF WAR / WWII</span><strong>History.<br/>With sources.</strong><div className="atlas-records">{[['01', 'Source & evidence'], ['02', 'Verified fact'], ['03', 'Question & citation']].map(([id, label]) => <span key={id}><small>{id}</small>{label}</span>)}</div><span className="atlas-pipeline">YAML → VALIDATE → SQLite</span></div>
    </div>}
    {variant === 'drivester' && <div className="drivester-visual">
      <svg className="motor-object" viewBox="0 0 320 280" fill="none">
        <defs><linearGradient id="motor-face" x1="80" y1="65" x2="230" y2="200" gradientUnits="userSpaceOnUse"><stop stopColor="#849b99" stopOpacity=".5"/><stop offset="1" stopColor="#293c3f"/></linearGradient></defs>
        <ellipse cx="161" cy="237" rx="100" ry="12" fill="#090e10" opacity=".6"/>
        <g stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
          <path d="m77 121 85-47 88 49v84l-86 47-87-48Z" fill="#19272c"/>
          <path d="m77 121 87 48 86-46M164 169v85" opacity=".5"/>
          <path d="m77 108 85-47 88 49v15l-86 47-87-48Z" fill="#283c41"/>
          <path d="m77 92 85-47 88 49v16l-86 47-87-48Z" fill="url(#motor-face)"/>
          <path d="m77 92 87 48 86-46M164 140v17" opacity=".55"/>
          <ellipse cx="164" cy="94" rx="41" ry="23" fill="#18282d"/>
          <ellipse cx="164" cy="92" rx="29" ry="16" fill="#3b5557"/>
          <path d="M153 89V44h22v45c-3 8-19 8-22 0Z" fill="#78928e"/>
          <ellipse cx="164" cy="44" rx="11" ry="6" fill="#a5bcb1"/>
          <path d="M84 144l72 40m-72-30 72 40m-72-30 72 40m15-19 71-39m-71 49 71-39m-71 49 71-39" opacity=".3"/>
          {[[94, 91], [162, 57], [231, 94], [164, 129]].map(([x, y]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="4" ry="2.5" fill="#142026"/>)}
          <path d="M218 227v14h38v-35m-30 17v10h23v-27m-15 12v8h8v-20" opacity=".55"/>
          <path d="M61 95H40v115h21m-25-111 8-8m-8 123 8-8M168 33V17h65" strokeDasharray="2 4" opacity=".45"/>
        </g>
        <text x="238" y="20" fill="currentColor" fontFamily="var(--mono)" fontSize="6" letterSpacing="1">STEP / DIR</text>
      </svg>
      <div className="motor-control"><span className="visual-kicker">DRIVESTER / POSITION</span><div className="motor-dial"><svg viewBox="0 0 140 140" fill="none"><circle cx="70" cy="70" r="58" stroke="currentColor" strokeWidth=".6" opacity=".3"/>{Array.from({length: 24}, (_, i) => <path key={i} d={i % 3 === 0 ? 'M70 16v9' : 'M70 17v4'} transform={`rotate(${i * 15} 70 70)`} stroke="currentColor" strokeWidth={i % 3 === 0 ? 1.2 : .6} opacity=".65"/>)}<path d="M70 70 99 41" stroke="currentColor" strokeWidth="2"/><circle cx="70" cy="70" r="5" fill="#a9c7bb"/><path d="M70 37a33 33 0 0 1 23.3 9.7" stroke="#b9d3bf" strokeWidth="2"/></svg><span>45<small>°</small></span></div><div className="motor-signals"><span><i/> SERIAL</span><span>200 STEPS / REV</span></div><span className="motor-pipeline">DESKTOP → FIRMWARE → MOTION</span></div>
    </div>}
    <span className="art-label">PROJECT ILLUSTRATION</span>
  </div>
}
