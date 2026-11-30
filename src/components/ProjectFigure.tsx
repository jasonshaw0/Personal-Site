import type { CSSProperties } from 'react'
import type { FeaturedProject } from '../content'
import cadHarness from '../assets/projects/cad-harness.png'
import crustacean from '../assets/projects/crustacean.png'
import textype from '../assets/projects/textype.png'

// Each capture rests cropped and eases to the full frame on hover. The crop is
// a transform of the uncropped image so the change can animate.
const captures = {
  cad: { src: cadHarness, width: 1920, height: 1080, crop: 'translate(-12.5%, 0) scale(1.25)' },
  crustacean: { src: crustacean, width: 1440, height: 900, crop: 'translate(2.8%, 0) scale(1.1236)' },
  textype: { src: textype, width: 1440, height: 900, crop: 'translate(0, -3.6%) scale(2)' },
}

export function ProjectFigure({ project, eager }: { project: FeaturedProject; eager: boolean }) {
  if (project.figure === 'spanwatch') return <figure className="project-figure">
    <SpanwatchDiagram label={project.figureAlt} />
  </figure>
  const capture = captures[project.figure]
  return <figure className="project-figure capture" style={{ '--crop': capture.crop } as CSSProperties}>
    <img src={capture.src} width={capture.width} height={capture.height} alt={project.figureAlt}
      loading={eager ? 'eager' : 'lazy'} decoding="async" />
  </figure>
}

function SpanwatchDiagram({ label }: { label: string }) {
  const bar = (x: number, y: number, width: number) => <g className="sw-range">
    <rect className="sw-range-fill" x={x} y={y} width={width} height={8.27} />
    <rect className="sw-range-edge" x={x + .5} y={y + .5} width={width - 1} height={7.27} />
  </g>
  const change = (x: number, width: number) => <g>
    <rect className="sw-change-fill" x={x} y={34.82} width={width} height={152.93} />
    <rect className="sw-change-edge" x={x + .5} y={35.32} width={width - 1} height={151.93} />
  </g>
  return <svg className="spanwatch" viewBox="0 0 382 246" role="img" aria-label={label}>
    {change(72.14, 11.76)}
    {change(273.29, 4.57)}
    <text className="sw-write" x={44.71} y={27.5}>write [32, 40)</text>
    <text className="sw-write" x={227.57} y={27.5}>write [700, 710)</text>
    <text className="sw-label" x={25.12} y={63.3}>header</text>
    {bar(25.12, 72.02, 92.74)}
    <text className="sw-label" x={25.12} y={115.6}>checksum</text>
    {bar(25.12, 124.38, 92.74)}
    {bar(227.57, 124.38, 124.74)}
    <rect className="sw-witness" x={72.14} y={72.02} width={11.76} height={8.27} />
    <rect className="sw-witness" x={72.14} y={124.38} width={11.76} height={8.27} />
    <rect className="sw-repeat" x={273.79} y={124.88} width={3.57} height={7.27} />
    <rect className="sw-axis" x={21.2} y={198.78} width={339.59} height={1} />
    {[[25.12, '0'], [117.86, '64'], [227.57, '512'], [352.31, '1024']].map(([x, text]) => <g key={text}>
      <rect className="sw-axis" x={x as number} y={196.02} width={1} height={6.2} />
      <text className="sw-tick" x={(x as number) - 3.92} y={221.7}>{text}</text>
    </g>)}
  </svg>
}
