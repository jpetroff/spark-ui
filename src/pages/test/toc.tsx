import { Toc } from '@spark/toc/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const paragraph =
  'Spark distributes editable source. Copy a component, keep its behavior, and restyle it with tokens. '

function sections(prefix: string) {
  return [
    { value: `${prefix}-install`, label: 'Install', depth: 2 },
    { value: `${prefix}-usage`, label: 'Usage', depth: 2 },
    { value: `${prefix}-props`, label: 'Props', depth: 3 },
    { value: `${prefix}-styling`, label: 'Styling', depth: 2 },
    { value: `${prefix}-a11y`, label: 'Accessibility', depth: 2 },
  ]
}

function content(items: ReturnType<typeof sections>) {
  return items.map((section) => {
    const Heading = section.depth === 2 ? 'h2' : 'h3'
    return (
      <section key={section.value}>
        <Heading id={section.value}>{section.label}</Heading>
        <p>{paragraph.repeat(3)}</p>
      </section>
    )
  })
}

export default function TocTest() {
  return (
    <TestPage>
      <Densities>
        {(density) => {
          const plain = sections(`${density}-plain`)
          const titled = sections(`${density}-titled`)
          return (
            <>
              <Case name="default" width="44rem">
                <Toc items={plain}>{content(plain)}</Toc>
              </Case>
              <Case name="custom-title" width="44rem">
                <Toc items={titled} title="Contents">
                  {content(titled)}
                </Toc>
              </Case>
            </>
          )
        }}
      </Densities>
    </TestPage>
  )
}
