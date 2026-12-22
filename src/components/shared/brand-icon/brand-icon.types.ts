import type { SVGProps } from 'react'

export type BrandIconName =
  | 'css'
  | 'github'
  | 'githubMark'
  | 'graphql'
  | 'java'
  | 'javascript'
  | 'linkedin'
  | 'nestjs'
  | 'next'
  | 'node'
  | 'postgresql'
  | 'react'
  | 'spring'
  | 'tailwind'
  | 'typescript'

export type BrandIconShape =
  | { readonly kind: 'path'; readonly d: string }
  | {
      readonly kind: 'rect'
      readonly x: number
      readonly y: number
      readonly width: number
      readonly height: number
    }
  | {
      readonly kind: 'circle'
      readonly cx: number
      readonly cy: number
      readonly r: number
    }

export interface BrandIconDefinition {
  readonly source: 'fontAwesome' | 'lucide' | 'remixIcon' | 'simpleIcons'
  readonly viewBox: string
  readonly variant: 'fill' | 'stroke'
  readonly shapes: readonly BrandIconShape[]
}

export interface BrandIconProps
  extends Omit<SVGProps<SVGSVGElement>, 'name' | 'viewBox'> {
  name: BrandIconName
  size?: number
}
