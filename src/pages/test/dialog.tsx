import { Button } from '@spark/button/react.tsx'
import { Dialog } from '@spark/dialog/react.tsx'
import { Field } from '@spark/field/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Input } from '@spark/input/react.tsx'

const trigger = <Button>Open dialog</Button>

/** Closed dialogs at every density, then one open modal dialog over the page. */
export default function DialogTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="modal">
              <Dialog
                title="Edit profile"
                description="Update your profile details."
                trigger={trigger}
              />
            </Case>
            <Case name="non-modal">
              <Dialog
                title="Edit profile"
                description="Update your profile details."
                trigger={trigger}
                parts={{ root: { modal: false } }}
              />
            </Case>
            <Case name="text-trigger">
              <Dialog title="Edit profile" trigger="Edit profile" />
            </Case>
            <Case name="title-only">
              <Dialog title="Edit profile" trigger={trigger} />
            </Case>
          </>
        )}
      </Densities>
      <Case name="open">
        <Dialog
          title="Edit profile"
          description="Update your profile details, then close this dialog to return to the page."
          trigger={trigger}
          parts={{ root: { defaultOpen: true } }}
        >
          <Field label="Display name">
            <Input defaultValue="Ada Lovelace" />
          </Field>
        </Dialog>
      </Case>
    </TestPage>
  )
}
