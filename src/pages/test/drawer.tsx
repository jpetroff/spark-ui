import { Drawer } from '@spark/drawer/react.tsx'
import { Field } from '@spark/field/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Input } from '@spark/input/react.tsx'

const props = {
  title: 'Filters',
  description: 'Narrow the results by status and owner.',
  trigger: 'Show filters',
  children: (
    <Field label="Owner">
      <Input />
    </Field>
  ),
}

/** Closed drawers from every side at every density, then one open drawer over the page. */
export default function DrawerTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="bottom">
              <Drawer {...props} />
            </Case>
            <Case name="top">
              <Drawer {...props} parts={{ root: { swipeDirection: 'up' } }} />
            </Case>
            <Case name="start">
              <Drawer
                {...props}
                showGrabber={false}
                parts={{ root: { swipeDirection: 'start' } }}
              />
            </Case>
            <Case name="end">
              <Drawer {...props} showGrabber={false} parts={{ root: { swipeDirection: 'end' } }} />
            </Case>
            <Case name="snap-points">
              <Drawer
                {...props}
                parts={{ root: { snapPoints: [0.5, 1], defaultSnapPoint: 0.5 } }}
              />
            </Case>
            <Case name="title-only">
              <Drawer title="Filters" trigger="Show filters" />
            </Case>
          </>
        )}
      </Densities>
      <Case name="open">
        <Drawer {...props} parts={{ root: { defaultOpen: true } }} />
      </Case>
    </TestPage>
  )
}
