import { PasswordInput } from '@spark/password-input/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

const width = '18rem'
const input = { autoComplete: 'current-password', placeholder: 'Enter password' }

export default function PasswordInputTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty" width={width}>
              <Field label="Password">
                <PasswordInput parts={{ input }} />
              </Field>
            </Case>
            <Case name="hidden" width={width}>
              <Field label="Password">
                <PasswordInput parts={{ input: { ...input, defaultValue: 'correct horse' } }} />
              </Field>
            </Case>
            <Case name="visible" width={width}>
              <Field label="Password">
                <PasswordInput
                  parts={{
                    root: { defaultVisible: true },
                    input: { ...input, defaultValue: 'correct horse' },
                  }}
                />
              </Field>
            </Case>
            <Case name="invalid" width={width}>
              <Field label="Password">
                <PasswordInput
                  parts={{ root: { invalid: true }, input: { ...input, defaultValue: 'short' } }}
                />
              </Field>
            </Case>
            <Case name="read-only" width={width}>
              <Field label="Password">
                <PasswordInput
                  parts={{
                    root: { readOnly: true },
                    input: { ...input, defaultValue: 'correct horse' },
                  }}
                />
              </Field>
            </Case>
            <Case name="disabled" width={width}>
              <Field label="Password">
                <PasswordInput
                  parts={{
                    root: { disabled: true },
                    input: { ...input, defaultValue: 'correct horse' },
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
