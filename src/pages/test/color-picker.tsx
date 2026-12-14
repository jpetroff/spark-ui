import { ColorPicker, parseColor } from '@spark/color-picker/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const swatches = ['#e11d48', '#f59e0b', '#10b981', '#2563eb', '#7c3aed', '#0f172a']

export default function ColorPickerTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="closed">
              <ColorPicker
                label="Brand color"
                swatches={swatches}
                parts={{ root: { defaultValue: parseColor('#2563eb') } }}
              />
            </Case>
            <Case name="translucent">
              <ColorPicker
                label="Brand color"
                swatches={swatches}
                parts={{ root: { defaultValue: parseColor('rgba(225, 29, 72, 0.5)') } }}
              />
            </Case>
            <Case name="disabled">
              <ColorPicker
                label="Brand color"
                swatches={swatches}
                parts={{ root: { defaultValue: parseColor('#2563eb'), disabled: true } }}
              />
            </Case>
            <Case name="read-only">
              <ColorPicker
                label="Brand color"
                swatches={swatches}
                parts={{ root: { defaultValue: parseColor('#2563eb'), readOnly: true } }}
              />
            </Case>
            <Case name="open" height="24rem">
              <ColorPicker
                label="Brand color"
                swatches={swatches}
                parts={{
                  root: {
                    defaultValue: parseColor('#10b981'),
                    defaultOpen: true,
                    positioning: { flip: false },
                  },
                }}
              />
            </Case>
            <Case name="open-without-alpha" height="24rem">
              <ColorPicker
                label="Brand color"
                swatches={swatches}
                showAlpha={false}
                parts={{
                  root: {
                    defaultValue: parseColor('#7c3aed'),
                    defaultOpen: true,
                    positioning: { flip: false },
                  },
                }}
              />
            </Case>
            <Case name="open-without-swatches" height="24rem">
              <ColorPicker
                label="Brand color"
                parts={{
                  root: {
                    defaultValue: parseColor('#f59e0b'),
                    defaultOpen: true,
                    positioning: { flip: false },
                  },
                }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
