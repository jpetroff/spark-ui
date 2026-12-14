import { frontSamples, sampleClassName } from './front-samples.tsx'

const densities = ['sm', 'default', 'lg'] as const
const densityLabels = { sm: 'Small', default: 'Default', lg: 'Large' }

/** The front-page mix with every sample at sm, default and lg side by side. */
export function DensitiesPage() {
  // The front page's fixed-density repeats would only duplicate rows here.
  const samples = frontSamples.filter((sample) => !sample.density)

  return (
    <main className="density-page" aria-label="Front-page samples at every density">
      <div className="canvas-toolbar">
        <div>
          <h1 className="canvas-toolbar-title">Front-page mix · all densities</h1>
          <p className="canvas-toolbar-meta">
            {samples.length} samples, each at small, default and large density
          </p>
        </div>
      </div>
      <div className="density-header" aria-hidden="true">
        {densities.map((density) => (
          <span key={density}>
            {densityLabels[density]} <code>{density}</code>
          </span>
        ))}
      </div>
      {samples.map((sample) => (
        <section key={sample.id} className="density-row" aria-label={sample.label}>
          <h2 className="density-row-title">{sample.label}</h2>
          <div className="density-columns">
            {densities.map((density) => (
              <div
                key={density}
                className={sampleClassName(sample)}
                data-density={density}
                {...sample.attributes}
                aria-label={`${sample.attributes?.['aria-label'] ?? sample.label} (${density})`}
              >
                {sample.render(`density-${density}`)}
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}
