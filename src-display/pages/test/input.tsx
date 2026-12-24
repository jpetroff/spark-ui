import { Button } from '@spark/button/react.tsx'
import { Field } from '@spark/field/react.tsx'
import { Input, NativeSelect, Textarea } from '@spark/input/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const width = '18rem'
const states = {
  default: {},
  required: { required: true },
  invalid: { 'aria-invalid': true },
  disabled: { disabled: true },
  'read-only': { readOnly: true },
} as const

export default function InputTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            {Object.entries(states).map(([state, props]) => (
              <Case key={state} name={state} width={width}>
                <Input aria-label="Email" type="email" placeholder="you@example.com" {...props} />
              </Case>
            ))}
            {Object.entries(states).map(([state, props]) => (
              <Case key={`${state}-filled`} name={`${state}-filled`} width={width}>
                <Input aria-label="Email" type="email" defaultValue="ada@example.com" {...props} />
              </Case>
            ))}
            <Case name="start-icon" width={width}>
              <Input
                aria-label="Search"
                type="search"
                placeholder="Search projects"
                startIcon={icons.search}
              />
            </Case>
            <Case name="end-icon" width={width}>
              <Input
                aria-label="Email"
                type="email"
                placeholder="you@example.com"
                endIcon={icons.mail}
              />
            </Case>
            <Case name="both-icons" width={width}>
              <Input
                aria-label="Email"
                type="email"
                placeholder="you@example.com"
                startIcon={icons.user}
                endIcon={icons.mail}
              />
            </Case>
            <Case name="clearable-filled" width={width}>
              <Input
                aria-label="Search"
                type="search"
                defaultValue="Spark"
                startIcon={icons.search}
                clearable
                clearLabel="Clear search"
              />
            </Case>
            <Case name="clearable-empty" width={width}>
              <Input
                aria-label="Search"
                type="search"
                placeholder="Search projects"
                startIcon={icons.search}
                clearable
              />
            </Case>
            <Case name="end-slot" width={width}>
              <Input
                aria-label="Amount"
                inputMode="decimal"
                defaultValue="120.00"
                endSlot={<span aria-hidden="true">EUR</span>}
              />
            </Case>
            <Case name="invalid-icon" width={width}>
              <Input
                aria-label="Email"
                aria-invalid
                type="email"
                defaultValue="ada@"
                endIcon={icons.mail}
              />
            </Case>
            <Case name="disabled-icon" width={width}>
              <Input
                aria-label="Search"
                disabled
                type="search"
                defaultValue="Spark"
                startIcon={icons.search}
                clearable
              />
            </Case>
            <Case name="in-field-invalid" width={width}>
              <Field
                label="Email"
                errorText="Enter a valid email address."
                parts={{ root: { invalid: true } }}
              >
                <Input type="email" defaultValue="ada@" endIcon={icons.mail} />
              </Field>
            </Case>
            <Case name="in-field-disabled" width={width}>
              <Field label="Search" parts={{ root: { disabled: true } }}>
                <Input type="search" defaultValue="Spark" startIcon={icons.search} clearable />
              </Field>
            </Case>
            <Case name="textarea" width={width}>
              <Textarea aria-label="Message" placeholder="Write a message…" />
            </Case>
            <Case name="textarea-icon" width={width}>
              <Textarea
                aria-label="Message"
                placeholder="Write a message…"
                startIcon={icons.comment}
              />
            </Case>
            <Case name="textarea-invalid" width={width}>
              <Textarea aria-label="Message" aria-invalid defaultValue="Hi" />
            </Case>
            <Case name="textarea-disabled" width={width}>
              <Textarea aria-label="Message" disabled defaultValue="Thanks for the quick reply." />
            </Case>
            <Case name="textarea-end-icon" width={width}>
              <Textarea aria-label="Message" defaultValue="Hi" endIcon={icons.mail} />
            </Case>
            <Case name="textarea-top-slot" width={width}>
              <Textarea aria-label="Message" defaultValue="Hi" topSlot={<span>To: Ada</span>} />
            </Case>
            <Case name="textarea-bottom-slot" width={width}>
              <Textarea
                aria-label="Message"
                defaultValue="Hi"
                bottomSlot={<Button variant="inline">Attach</Button>}
              />
            </Case>
            <Case name="textarea-tall-slot" width={width}>
              <Textarea aria-label="Message" rows={1} endSlot={<Button>Send</Button>} />
            </Case>
            <Case name="textarea-all-slots" width={width}>
              <Textarea
                aria-label="Message"
                defaultValue="Hi"
                startIcon={icons.comment}
                endIcon={icons.mail}
                startSlot={<span aria-hidden="true">@</span>}
                endSlot={<Button variant="inline" icon={icons.close} aria-label="Discard" />}
                topSlot={<span>To: Ada</span>}
                bottomSlot={<Button variant="inline">Attach</Button>}
              />
            </Case>
            <Case name="textarea-autoresize" width={width}>
              <Textarea aria-label="Message" autoresize rows={1} defaultValue="Hi" />
            </Case>
            <Case name="select" width={width}>
              <NativeSelect aria-label="Country" defaultValue="">
                <option value="" disabled>
                  Select a country
                </option>
                <option value="fi">Finland</option>
                <option value="gb">United Kingdom</option>
              </NativeSelect>
            </Case>
            <Case name="select-icon" width={width}>
              <NativeSelect aria-label="Country" defaultValue="fi" startIcon={icons.globe}>
                <option value="fi">Finland</option>
                <option value="gb">United Kingdom</option>
              </NativeSelect>
            </Case>
            <Case name="select-invalid" width={width}>
              <NativeSelect aria-label="Country" aria-invalid defaultValue="fi">
                <option value="fi">Finland</option>
              </NativeSelect>
            </Case>
            <Case name="select-disabled" width={width}>
              <NativeSelect aria-label="Country" disabled defaultValue="fi">
                <option value="fi">Finland</option>
              </NativeSelect>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
