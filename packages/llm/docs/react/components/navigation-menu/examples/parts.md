# NavigationMenu / parts

Customize individual parts.

```tsx
import { IconChevronDown } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { NavigationMenu } from '{{ui}}/navigation-menu'

export default function NavigationMenuParts() {
  return (
    <NavigationMenu.Root aria-label="Main">
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger asChild>
            <Button variant="ghost" endIcon={<IconChevronDown />}>
              Products
            </Button>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            {/* Two-column mega menu: any layout inside Content. */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <section>
                <h4>Build</h4>
                <NavigationMenu.Link data-combo="block" href="#components">
                  <span data-combo="mid">
                    <span>Components</span>
                  </span>
                </NavigationMenu.Link>
                <NavigationMenu.Link data-combo="block" href="#themes">
                  <span data-combo="mid">
                    <span>Themes</span>
                  </span>
                </NavigationMenu.Link>
              </section>
              <section>
                <h4>Ship</h4>
                <NavigationMenu.Link data-combo="block" href="#registry">
                  <span data-combo="mid">
                    <span>Registry</span>
                  </span>
                </NavigationMenu.Link>
              </section>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="pricing">
          <NavigationMenu.Link data-combo="block" href="#pricing">
            <span data-combo="mid">
              <span>Pricing</span>
            </span>
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  )
}
```
