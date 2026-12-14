import { PinInput } from '@spark/pin-input/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

export default function PinInputTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty">
              <Field label="Verification code">
                <PinInput />
              </Field>
            </Case>
            <Case name="partial">
              <Field label="Verification code">
                <PinInput parts={{ root: { defaultValue: ['4', '2'] } }} />
              </Field>
            </Case>
            <Case name="filled">
              <Field label="Verification code">
                <PinInput parts={{ root: { defaultValue: ['4', '2', '7', '1'] } }} />
              </Field>
            </Case>
            <Case name="six-digits">
              <Field label="Verification code">
                <PinInput length={6} parts={{ root: { otp: true } }} />
              </Field>
            </Case>
            <Case name="placeholder">
              <Field label="Verification code">
                <PinInput parts={{ root: { placeholder: '•' } }} />
              </Field>
            </Case>
            <Case name="masked">
              <Field label="Verification code">
                <PinInput parts={{ root: { mask: true, defaultValue: ['1', '2', '3', '4'] } }} />
              </Field>
            </Case>
            <Case name="invalid">
              <Field label="Verification code">
                <PinInput parts={{ root: { invalid: true, defaultValue: ['9', '9'] } }} />
              </Field>
            </Case>
            <Case name="read-only">
              <Field label="Verification code">
                <PinInput
                  parts={{ root: { readOnly: true, defaultValue: ['4', '2', '7', '1'] } }}
                />
              </Field>
            </Case>
            <Case name="disabled">
              <Field label="Verification code">
                <PinInput parts={{ root: { disabled: true, defaultValue: ['4', '2'] } }} />
              </Field>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
