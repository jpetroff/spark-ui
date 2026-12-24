import { Combobox } from '@spark/combobox/react.tsx'
import { Field } from '@spark/field/react.tsx'
import { Input, NativeSelect, Textarea } from '@spark/input/react.tsx'
import { Select } from '@spark/select/react.tsx'
import { Slider } from '@spark/slider/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const width = '18rem'
const countries = [
  { value: 'fi', label: 'Finland' },
  { value: 'gb', label: 'United Kingdom' },
  { value: 'jp', label: 'Japan' },
]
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
            <Case name="label-end" width={width}>
              <Field label="Bio" labelEnd={<small>Markdown supported</small>}>
                <Textarea rows={3} placeholder="Tell us about yourself" />
              </Field>
            </Case>
            <Case name="label-end-required" width={width}>
              <Field
                label="Bio"
                labelEnd={<small>0 / 200</small>}
                helperText="Shown on your profile."
                parts={{ root: { required: true } }}
              >
                <Textarea rows={3} />
              </Field>
            </Case>
            <Case name="textarea" width={width}>
              <Field label="Message" helperText="Tell us how we can help.">
                <Textarea placeholder="Write a message…" />
              </Field>
            </Case>
            <Case name="textarea-invalid" width={width}>
              <Field
                label="Message"
                errorText="Write at least 20 characters."
                parts={{ root: { invalid: true } }}
              >
                <Textarea defaultValue="Hi" />
              </Field>
            </Case>
            <Case name="native-select" width={width}>
              <Field label="Country">
                <NativeSelect defaultValue="fi" startIcon={icons.globe}>
                  <option value="fi">Finland</option>
                  <option value="gb">United Kingdom</option>
                </NativeSelect>
              </Field>
            </Case>
            <Case name="native-select-disabled" width={width}>
              <Field label="Country" parts={{ root: { disabled: true } }}>
                <NativeSelect defaultValue="fi">
                  <option value="fi">Finland</option>
                </NativeSelect>
              </Field>
            </Case>
            {Object.entries(states).map(([state, root]) => (
              <Case key={`combobox-${state}`} name={`combobox-${state}`} width={width}>
                <Field
                  label="Country"
                  helperText="Used for shipping."
                  errorText="Choose a country."
                  parts={{ root }}
                >
                  <Combobox items={countries} />
                </Field>
              </Case>
            ))}
            <Case name="select" width={width}>
              <Field label="Country" helperText="Used for shipping.">
                <Select items={countries} />
              </Field>
            </Case>
            <Case name="select-invalid" width={width}>
              <Field
                label="Country"
                errorText="Choose a country."
                parts={{ root: { invalid: true } }}
              >
                <Select items={countries} />
              </Field>
            </Case>
            {Object.entries(states).map(([state, root]) => (
              <Case key={`slider-${state}`} name={`slider-${state}`} width={width}>
                <Field
                  label="Volume"
                  helperText="Applies to all devices."
                  errorText="Too loud."
                  parts={{ root }}
                >
                  <Slider parts={{ root: { defaultValue: [40] } }} />
                </Field>
              </Case>
            ))}
          </>
        )}
      </Densities>
    </TestPage>
  )
}
