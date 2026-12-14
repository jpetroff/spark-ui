import { Field } from '@spark/field/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Input, NativeSelect, Textarea } from '@spark/input/react.tsx'

const width = '18rem'
const states = {
  default: {},
  required: { required: true },
  invalid: { invalid: true },
  disabled: { disabled: true },
  'read-only': { readOnly: true },
} as const

export default function FieldTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            {Object.entries(states).map(([state, root]) => (
              <Case key={state} name={state} width={width}>
                <Field
                  label="Email"
                  helperText="Enter your email address."
                  errorText="Enter a valid email address."
                  parts={{ root }}
                >
                  <Input type="email" placeholder="you@example.com" />
                </Field>
              </Case>
            ))}
            {Object.entries(states).map(([state, root]) => (
              <Case key={`${state}-filled`} name={`${state}-filled`} width={width}>
                <Field label="Email" parts={{ root }}>
                  <Input type="email" defaultValue="ada@example.com" />
                </Field>
              </Case>
            ))}
            <Case name="label-only" width={width}>
              <Field label="Email">
                <Input />
              </Field>
            </Case>
            <Case name="start-icon" width={width}>
              <Field label="Search">
                <Input type="search" placeholder="Search projects" startIcon={icons.search} />
              </Field>
            </Case>
            <Case name="end-icon" width={width}>
              <Field label="Email">
                <Input type="email" placeholder="you@example.com" endIcon={icons.mail} />
              </Field>
            </Case>
            <Case name="both-icons" width={width}>
              <Field label="Email">
                <Input
                  type="email"
                  placeholder="you@example.com"
                  startIcon={icons.user}
                  endIcon={icons.mail}
                />
              </Field>
            </Case>
            <Case name="clearable-filled" width={width}>
              <Field label="Search">
                <Input
                  type="search"
                  defaultValue="Spark"
                  startIcon={icons.search}
                  clearable
                  clearLabel="Clear search"
                />
              </Field>
            </Case>
            <Case name="clearable-empty" width={width}>
              <Field label="Search">
                <Input
                  type="search"
                  placeholder="Search projects"
                  startIcon={icons.search}
                  clearable
                />
              </Field>
            </Case>
            <Case name="end-slot" width={width}>
              <Field label="Amount">
                <Input
                  inputMode="decimal"
                  defaultValue="120.00"
                  endSlot={<span aria-hidden="true">EUR</span>}
                />
              </Field>
            </Case>
            <Case name="invalid-icon" width={width}>
              <Field
                label="Email"
                errorText="Enter a valid email address."
                parts={{ root: { invalid: true } }}
              >
                <Input type="email" defaultValue="ada@" endIcon={icons.mail} />
              </Field>
            </Case>
            <Case name="disabled-icon" width={width}>
              <Field label="Search" parts={{ root: { disabled: true } }}>
                <Input type="search" defaultValue="Spark" startIcon={icons.search} clearable />
              </Field>
            </Case>
            <Case name="textarea" width={width}>
              <Field.Root>
                <Field.Label>Message</Field.Label>
                <Field.Textarea placeholder="Write a message…" />
                <Field.HelperText>Tell us how we can help.</Field.HelperText>
              </Field.Root>
            </Case>
            <Case name="textarea-icon" width={width}>
              <Field.Root>
                <Field.Label>Message</Field.Label>
                <Textarea placeholder="Write a message…" startIcon={icons.comment} />
              </Field.Root>
            </Case>
            <Case name="textarea-invalid" width={width}>
              <Field.Root invalid>
                <Field.Label>Message</Field.Label>
                <Field.Textarea defaultValue="Hi" />
                <Field.ErrorText>Write at least 20 characters.</Field.ErrorText>
              </Field.Root>
            </Case>
            <Case name="textarea-disabled" width={width}>
              <Field.Root disabled>
                <Field.Label>Message</Field.Label>
                <Field.Textarea defaultValue="Thanks for the quick reply." />
              </Field.Root>
            </Case>
            <Case name="select" width={width}>
              <Field.Root>
                <Field.Label>Country</Field.Label>
                <Field.Select defaultValue="">
                  <option value="" disabled>
                    Select a country
                  </option>
                  <option value="fi">Finland</option>
                  <option value="gb">United Kingdom</option>
                </Field.Select>
              </Field.Root>
            </Case>
            <Case name="select-icon" width={width}>
              <Field.Root>
                <Field.Label>Country</Field.Label>
                <NativeSelect defaultValue="fi" startIcon={icons.globe}>
                  <option value="fi">Finland</option>
                  <option value="gb">United Kingdom</option>
                </NativeSelect>
              </Field.Root>
            </Case>
            <Case name="select-invalid" width={width}>
              <Field.Root invalid>
                <Field.Label>Country</Field.Label>
                <Field.Select defaultValue="fi">
                  <option value="fi">Finland</option>
                </Field.Select>
                <Field.ErrorText>We do not ship to this country.</Field.ErrorText>
              </Field.Root>
            </Case>
            <Case name="select-disabled" width={width}>
              <Field.Root disabled>
                <Field.Label>Country</Field.Label>
                <Field.Select defaultValue="fi">
                  <option value="fi">Finland</option>
                </Field.Select>
              </Field.Root>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
