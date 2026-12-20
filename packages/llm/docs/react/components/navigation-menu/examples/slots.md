# NavigationMenu / slots

Supply custom content.

```tsx
import { IconBook, IconChevronDown, IconComponents, IconPalette } from '@tabler/icons-react'
import { NavigationMenu } from '{{ui}}/navigation-menu'

export default function NavigationMenuSlots() {
  return (
    <NavigationMenu
      label="Main"
      indicator={<IconChevronDown />}
      items={[
        {
          value: 'docs',
          label: 'Docs',
          links: [
            {
              href: '#start',
              label: 'Getting started',
              icon: <IconBook />,
              description: 'Install and set up',
            },
            { href: '#components', label: 'Components', icon: <IconComponents />, current: true },
            {
              href: '#themes',
              label: 'Themes',
              icon: <IconPalette />,
              description: 'Tokens and styles',
            },
          ],
        },
        { value: 'blog', label: 'Blog', href: '#blog' },
      ]}
    />
  )
}
```
