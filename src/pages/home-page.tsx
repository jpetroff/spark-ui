import { frontSamples, sampleClassName } from './front-samples.tsx'

/** The original playground canvas: a hand-built mix of samples. */
export function HomePage() {
  return (
    <main className="canvas" aria-label="Component canvas">
      {frontSamples.map((sample) => (
        <div
          key={sample.id}
          className={sampleClassName(sample)}
          data-density={sample.density}
          {...sample.attributes}
        >
          {sample.render(sample.density ?? 'default')}
        </div>
      ))}
    </main>
  )
}
