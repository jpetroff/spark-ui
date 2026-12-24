import { Steps } from '@spark/steps/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const items = [
  { title: 'Account', description: 'Email and password', content: 'Create your account.' },
  { title: 'Billing', description: 'Payment method', content: 'Add a payment method.' },
  { title: 'Review', description: 'Confirm details', content: 'Review and confirm your order.' },
]
const titlesOnly = items.map(({ title, content }) => ({ title, content }))
const completed = 'All set. Your workspace is ready.'
const width = '36rem'
const orientations = ['horizontal', 'vertical'] as const

export default function StepsTest() {
  return (
    <TestPage>
      <Densities>
        {() =>
          orientations.map((orientation) =>
            [0, 1, 2, 3].map((step) => (
              <Case
                key={`${orientation}-${step}`}
                name={`${orientation}-step-${step}`}
                width={width}
              >
                <Steps
                  items={items}
                  completed={completed}
                  parts={{ root: { orientation, defaultStep: step } }}
                />
              </Case>
            )),
          )
        }
      </Densities>
      <Densities>
        {() => (
          <>
            <Case name="titles-only" width={width}>
              <Steps
                items={titlesOnly}
                completed={completed}
                parts={{ root: { defaultStep: 1 } }}
              />
            </Case>
            <Case name="linear" width={width}>
              <Steps
                items={items}
                completed={completed}
                parts={{ root: { linear: true, defaultStep: 1 } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
