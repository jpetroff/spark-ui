import { Button } from '@spark/button/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const variants = ['default', 'secondary', 'outline', 'ghost'] as const
const sizes = ['sm', 'default', 'lg'] as const

export default function ButtonTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            {variants.map((variant) =>
              sizes.map((size) => (
                <Case key={`${variant}-${size}`} name={`${variant}-${size}`}>
                  <Button parts={{ button: { variant, size } }}>Button</Button>
                </Case>
              )),
            )}
            {variants.map((variant) => (
              <Case key={`${variant}-disabled`} name={`${variant}-disabled`}>
                <Button parts={{ button: { variant, disabled: true } }}>Button</Button>
              </Case>
            ))}
            {variants.map((variant) => (
              <Case key={`${variant}-icon`} name={`${variant}-icon`}>
                <Button icon={icons.plus} parts={{ button: { variant } }}>
                  Add item
                </Button>
              </Case>
            ))}
            {variants.map((variant) => (
              <Case key={`${variant}-end-icon`} name={`${variant}-end-icon`}>
                <Button endIcon={icons.arrow} parts={{ button: { variant } }}>
                  Continue
                </Button>
              </Case>
            ))}
            {variants.map((variant) => (
              <Case key={`${variant}-both-icons`} name={`${variant}-both-icons`}>
                <Button icon={icons.folder} endIcon={icons.caret} parts={{ button: { variant } }}>
                  Projects
                </Button>
              </Case>
            ))}
            {variants.map((variant) => (
              <Case key={`${variant}-icon-disabled`} name={`${variant}-icon-disabled`}>
                <Button icon={icons.plus} parts={{ button: { variant, disabled: true } }}>
                  Add item
                </Button>
              </Case>
            ))}
            {variants.map((variant) =>
              sizes.map((size) => (
                <Case key={`${variant}-icon-only-${size}`} name={`${variant}-icon-only-${size}`}>
                  <Button
                    icon={icons.trash}
                    parts={{ button: { variant, size, 'aria-label': 'Delete' } }}
                  />
                </Case>
              )),
            )}
            {variants.map((variant) => (
              <Case key={`${variant}-icon-only-disabled`} name={`${variant}-icon-only-disabled`}>
                <Button
                  icon={icons.trash}
                  parts={{ button: { variant, disabled: true, 'aria-label': 'Delete' } }}
                />
              </Case>
            ))}
            {variants.map((variant) => (
              <Case key={`${variant}-size-icon`} name={`${variant}-size-icon`}>
                <Button parts={{ button: { variant, size: 'icon', 'aria-label': 'Add item' } }}>
                  +
                </Button>
              </Case>
            ))}
            {variants.map((variant) => (
              <Case key={`${variant}-shortcut`} name={`${variant}-shortcut`}>
                <Button icon={icons.file} shortcut="⌘E" parts={{ button: { variant } }}>
                  Export
                </Button>
              </Case>
            ))}
            <Case name="shortcut-disabled">
              <Button
                icon={icons.file}
                shortcut="⌘E"
                parts={{ button: { variant: 'outline', disabled: true } }}
              >
                Export
              </Button>
            </Case>
            <Case name="inline">
              <Button parts={{ button: { variant: 'inline' } }}>Upgrade now</Button>
            </Case>
            <Case name="inline-icon">
              <Button icon={icons.arrow} parts={{ button: { variant: 'inline' } }}>
                Compare plans
              </Button>
            </Case>
            <Case name="inline-icon-only">
              <Button
                icon={icons.trash}
                parts={{ button: { variant: 'inline', 'aria-label': 'Delete' } }}
              />
            </Case>
            <Case name="inline-backdrop">
              <Button
                icon={icons.copy}
                parts={{ button: { variant: 'inline', backdrop: true, 'aria-label': 'Copy' } }}
              />
            </Case>
            <Case name="inline-backdrop-label">
              <Button icon={icons.reset} parts={{ button: { variant: 'inline', backdrop: true } }}>
                Reset
              </Button>
            </Case>
            <Case name="inline-disabled">
              <Button
                icon={icons.copy}
                parts={{
                  button: {
                    variant: 'inline',
                    backdrop: true,
                    disabled: true,
                    'aria-label': 'Copy',
                  },
                }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
