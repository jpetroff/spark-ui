import { NumberInput } from '@spark/number-input/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

const width = '14rem'

export default function NumberInputTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty" width={width}>
              <Field label="Quantity">
                <NumberInput />
              </Field>
            </Case>
            <Case name="value" width={width}>
              <Field label="Quantity">
                <NumberInput parts={{ root: { defaultValue: '3', min: 0, max: 10 } }} />
              </Field>
            </Case>
            <Case name="at-min" width={width}>
              <Field label="Quantity">
                <NumberInput parts={{ root: { defaultValue: '0', min: 0, max: 10 } }} />
              </Field>
            </Case>
            <Case name="at-max" width={width}>
              <Field label="Quantity">
                <NumberInput parts={{ root: { defaultValue: '10', min: 0, max: 10 } }} />
              </Field>
            </Case>
            <Case name="currency" width={width}>
              <Field label="Price">
                <NumberInput
                  parts={{
                    root: {
                      defaultValue: '19.5',
                      step: 0.5,
                      min: 0,
                      formatOptions: { style: 'currency', currency: 'EUR' },
                    },
                  }}
                />
              </Field>
            </Case>
            <Case name="percent" width={width}>
              <Field label="Discount">
                <NumberInput
                  parts={{
                    root: {
                      defaultValue: '0.25',
                      step: 0.05,
                      min: 0,
                      max: 1,
                      formatOptions: { style: 'percent' },
                    },
                  }}
                />
              </Field>
            </Case>
            <Case name="custom-icons" width={width}>
              <Field label="Quantity">
                <NumberInput
                  decrementIcon={icons.prev}
                  incrementIcon={icons.arrow}
                  parts={{ root: { defaultValue: '3' } }}
                />
              </Field>
            </Case>
            <Case name="invalid" width={width}>
              <Field label="Quantity">
                <NumberInput parts={{ root: { defaultValue: '12', invalid: true } }} />
              </Field>
            </Case>
            <Case name="read-only" width={width}>
              <Field label="Quantity">
                <NumberInput parts={{ root: { defaultValue: '3', readOnly: true } }} />
              </Field>
            </Case>
            <Case name="disabled" width={width}>
              <Field label="Quantity">
                <NumberInput parts={{ root: { defaultValue: '3', disabled: true } }} />
              </Field>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
