import type { CSSProperties, ReactNode } from 'react'

export const densities = ['sm', 'default', 'lg'] as const
export type Density = (typeof densities)[number]

/** The bare page: no navigation, headings or captions, only the components. */
export function TestPage({ children }: { children: ReactNode }) {
  return <main className="test-page">{children}</main>
}

/**
 * One variant. `name` lands in data-test so a test can find the variant without visible text;
 * `width` and `height` reserve room for components that fill their box or open a popup.
 */
export function Case({
  name,
  width,
  height,
  children,
}: {
  name: string
  width?: CSSProperties['inlineSize']
  height?: CSSProperties['minBlockSize']
  children: ReactNode
}) {
  return (
    <div className="test-case" data-test={name} style={{ inlineSize: width, minBlockSize: height }}>
      {children}
    </div>
  )
}

/** Renders the variants once per density, each block under its own data-density. */
export function Densities({ children }: { children: (density: Density) => ReactNode }) {
  return densities.map((density) => (
    <div key={density} className="test-density" data-density={density} data-test={density}>
      {children(density)}
    </div>
  ))
}
