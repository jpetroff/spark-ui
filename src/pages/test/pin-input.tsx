import { PinInput } from '@spark/pin-input/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

export default function PinInputTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty">
              <PinInput label="Verification code" />
            </Case>
            <Case name="partial">
              <PinInput label="Verification code" parts={{ root: { defaultValue: ['4', '2'] } }} />
            </Case>
            <Case name="filled">
              <PinInput
                label="Verification code"
                parts={{ root: { defaultValue: ['4', '2', '7', '1'] } }}
              />
            </Case>
            <Case name="six-digits">
              <PinInput label="Verification code" length={6} parts={{ root: { otp: true } }} />
            </Case>
            <Case name="placeholder">
              <PinInput label="Verification code" parts={{ root: { placeholder: '•' } }} />
            </Case>
            <Case name="masked">
              <PinInput
                label="Verification code"
                parts={{ root: { mask: true, defaultValue: ['1', '2', '3', '4'] } }}
              />
            </Case>
            <Case name="invalid">
              <PinInput
                label="Verification code"
                parts={{ root: { invalid: true, defaultValue: ['9', '9'] } }}
              />
            </Case>
            <Case name="read-only">
              <PinInput
                label="Verification code"
                parts={{ root: { readOnly: true, defaultValue: ['4', '2', '7', '1'] } }}
              />
            </Case>
            <Case name="disabled">
              <PinInput
                label="Verification code"
                parts={{ root: { disabled: true, defaultValue: ['4', '2'] } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
