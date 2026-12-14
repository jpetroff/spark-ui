import { PasswordInput } from '@spark/password-input/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const width = '18rem'
const input = { autoComplete: 'current-password', placeholder: 'Enter password' }

export default function PasswordInputTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty" width={width}>
              <PasswordInput label="Password" parts={{ input }} />
            </Case>
            <Case name="hidden" width={width}>
              <PasswordInput
                label="Password"
                parts={{ input: { ...input, defaultValue: 'correct horse' } }}
              />
            </Case>
            <Case name="visible" width={width}>
              <PasswordInput
                label="Password"
                parts={{
                  root: { defaultVisible: true },
                  input: { ...input, defaultValue: 'correct horse' },
                }}
              />
            </Case>
            <Case name="invalid" width={width}>
              <PasswordInput
                label="Password"
                parts={{ root: { invalid: true }, input: { ...input, defaultValue: 'short' } }}
              />
            </Case>
            <Case name="read-only" width={width}>
              <PasswordInput
                label="Password"
                parts={{
                  root: { readOnly: true },
                  input: { ...input, defaultValue: 'correct horse' },
                }}
              />
            </Case>
            <Case name="disabled" width={width}>
              <PasswordInput
                label="Password"
                parts={{
                  root: { disabled: true },
                  input: { ...input, defaultValue: 'correct horse' },
                }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
