import { ColorPicker, parseColor } from '@spark/color-picker/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

const swatches = ['#e11d48', '#f59e0b', '#10b981', '#2563eb', '#7c3aed', '#0f172a']

export default function ColorPickerTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="closed">
              <Field label="Brand color">
                <ColorPicker
                  swatches={swatches}
                  parts={{ root: { defaultValue: parseColor('#2563eb') } }}
                />
              </Field>
            </Case>
            <Case name="translucent">
              <Field label="Brand color">
                <ColorPicker
                  swatches={swatches}
                  parts={{ root: { defaultValue: parseColor('rgba(225, 29, 72, 0.5)') } }}
                />
              </Field>
            </Case>
            <Case name="disabled">
              <Field label="Brand color">
                <ColorPicker
                  swatches={swatches}
                  parts={{ root: { defaultValue: parseColor('#2563eb'), disabled: true } }}
                />
              </Field>
            </Case>
            <Case name="read-only">
              <Field label="Brand color">
                <ColorPicker
                  swatches={swatches}
                  parts={{ root: { defaultValue: parseColor('#2563eb'), readOnly: true } }}
                />
              </Field>
            </Case>
            <Case name="open" height="24rem">
              <Field label="Brand color">
                <ColorPicker
                  swatches={swatches}
                  parts={{
                    root: {
                      defaultValue: parseColor('#10b981'),
                      defaultOpen: true,
                      positioning: { flip: false },
                    },
                  }}
                />
              </Field>
            </Case>
            <Case name="open-without-alpha" height="24rem">
              <Field label="Brand color">
                <ColorPicker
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
              </Field>
            </Case>
            <Case name="open-without-swatches" height="24rem">
              <Field label="Brand color">
                <ColorPicker
                  parts={{
                    root: {
                      defaultValue: parseColor('#f59e0b'),
                      defaultOpen: true,
                      positioning: { flip: false },
                    },
                  }}
                />
              </Field>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
