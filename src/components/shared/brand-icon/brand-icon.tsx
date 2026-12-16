import { brandIcons } from './brand-icon.constants'
import type { BrandIconProps, BrandIconShape } from './brand-icon.types'

function renderShape(shape: BrandIconShape, index: number) {
  if (shape.kind === 'path') return <path key={index} d={shape.d} />
  if (shape.kind === 'rect') {
    return (
      <rect
        key={index}
        x={shape.x}
        y={shape.y}
        width={shape.width}
        height={shape.height}
      />
    )
  }
  return <circle key={index} cx={shape.cx} cy={shape.cy} r={shape.r} />
}

/** Brand logo that Lucide does not ship, drawn from local path data. */
export function BrandIcon({ name, size = 24, ...props }: BrandIconProps) {
  const icon = brandIcons[name]
  const paint =
    icon.variant === 'stroke'
      ? {
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 2,
          strokeLinecap: 'round' as const,
          strokeLinejoin: 'round' as const,
        }
      : { fill: 'currentColor' }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={icon.viewBox}
      width={size}
      height={size}
      aria-hidden={props['aria-label'] ? undefined : true}
      {...paint}
      {...props}
    >
      {icon.shapes.map(renderShape)}
    </svg>
  )
}
