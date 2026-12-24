import { Accordion } from '@spark/accordion/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const items = [
  { value: 'shipping', label: 'Shipping', content: 'Orders ship within two business days.' },
  { value: 'returns', label: 'Returns', content: 'Return any item within 30 days for a refund.' },
  { value: 'warranty', label: 'Warranty', content: 'Hardware is covered for one year.' },
]
const withDisabled = items.map((item, index) => ({ ...item, disabled: index === 2 }))
const withIcons = [
  { ...items[0]!, icon: icons.globe },
  { ...items[1]!, icon: icons.arrow },
  { ...items[2]!, icon: icons.cog },
]
const width = '22rem'

export default function AccordionTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="collapsed" width={width}>
              <Accordion items={items} />
            </Case>
            <Case name="expanded" width={width}>
              <Accordion items={items} parts={{ root: { defaultValue: ['shipping'] } }} />
            </Case>
            <Case name="multiple" width={width}>
              <Accordion
                items={items}
                parts={{ root: { multiple: true, defaultValue: ['shipping', 'returns'] } }}
              />
            </Case>
            <Case name="disabled-item" width={width}>
              <Accordion items={withDisabled} parts={{ root: { defaultValue: ['returns'] } }} />
            </Case>
            <Case name="disabled" width={width}>
              <Accordion
                items={items}
                parts={{ root: { disabled: true, defaultValue: ['shipping'] } }}
              />
            </Case>
            <Case name="icons" width={width}>
              <Accordion items={withIcons} parts={{ root: { defaultValue: ['returns'] } }} />
            </Case>
            <Case name="custom-indicator" width={width}>
              <Accordion
                items={items}
                indicator={icons.plus}
                parts={{ root: { defaultValue: ['shipping'] } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
