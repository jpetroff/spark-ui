# NavigationMenu / object

Use the assembled component.

```tsx
import { NavigationMenu } from '{{ui}}/navigation-menu'

const sitemap = [
  { value: 'home', label: 'Home', href: '#home' },
  {
    value: 'company',
    label: 'Company',
    links: [
      { href: '#about', label: 'About' },
      { href: '#careers', label: 'Careers', description: '4 open roles' },
    ],
  },
  { value: 'contact', label: 'Contact', href: '#contact' },
]

export default function NavigationMenuObject() {
  return (
    <NavigationMenu
      label="Site"
      items={sitemap}
      parts={{
        root: { orientation: 'vertical', onValueChange: ({ value }) => console.log(value) },
        link: { className: 'site-link' },
      }}
    />
  )
}
```
