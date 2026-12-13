import { IconChevronDown } from '@tabler/icons-react'
import { NavigationMenu } from '@/components/ui/navigation-menu'

export default function NavigationMenuParts() {
  return (
    <NavigationMenu.Root aria-label="Main">
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger>
            Products <IconChevronDown aria-hidden="true" size="1em" />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            {/* Two-column mega menu: any layout inside Content. */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <section>
                <h4>Build</h4>
                <NavigationMenu.Link href="#components">Components</NavigationMenu.Link>
                <NavigationMenu.Link href="#themes">Themes</NavigationMenu.Link>
              </section>
              <section>
                <h4>Ship</h4>
                <NavigationMenu.Link href="#registry">Registry</NavigationMenu.Link>
              </section>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="pricing">
          <NavigationMenu.Link href="#pricing">Pricing</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  )
}
