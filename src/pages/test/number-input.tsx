import { NumberInput } from '@spark/number-input/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const width = '14rem'

export default function NumberInputTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty" width={width}>
              <NumberInput label="Quantity" />
            </Case>
            <Case name="value" width={width}>
              <NumberInput
                label="Quantity"
                parts={{ root: { defaultValue: '3', min: 0, max: 10 } }}
              />
            </Case>
            <Case name="at-min" width={width}>
              <NumberInput
                label="Quantity"
                parts={{ root: { defaultValue: '0', min: 0, max: 10 } }}
              />
            </Case>
            <Case name="at-max" width={width}>
              <NumberInput
                label="Quantity"
                parts={{ root: { defaultValue: '10', min: 0, max: 10 } }}
              />
            </Case>
            <Case name="currency" width={width}>
              <NumberInput
                label="Price"
                parts={{
                  root: {
                    defaultValue: '19.5',
                    step: 0.5,
                    min: 0,
                    formatOptions: { style: 'currency', currency: 'EUR' },
                  },
                }}
              />
            </Case>
            <Case name="percent" width={width}>
              <NumberInput
                label="Discount"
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
            </Case>
            <Case name="custom-icons" width={width}>
              <NumberInput
                label="Quantity"
                decrementIcon={icons.prev}
                incrementIcon={icons.arrow}
                parts={{ root: { defaultValue: '3' } }}
              />
            </Case>
            <Case name="invalid" width={width}>
              <NumberInput
                label="Quantity"
                parts={{ root: { defaultValue: '12', invalid: true } }}
              />
            </Case>
            <Case name="read-only" width={width}>
              <NumberInput
                label="Quantity"
                parts={{ root: { defaultValue: '3', readOnly: true } }}
              />
            </Case>
            <Case name="disabled" width={width}>
              <NumberInput
                label="Quantity"
                parts={{ root: { defaultValue: '3', disabled: true } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
