import { NavigationMenu } from '@spark/navigation-menu/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const docsLinks = [
  { href: '#start', label: 'Get started', description: 'Install and assemble', icon: icons.home },
  { href: '#styling', label: 'Styling', description: 'Tokens, themes and CSS', icon: icons.pen },
  { href: '#a11y', label: 'Accessibility', description: 'Keyboard and ARIA', icon: icons.user },
]
const items = [
  { value: 'docs', label: 'Docs', links: docsLinks },
  {
    value: 'components',
    label: 'Components',
    links: [
      { href: '#forms', label: 'Forms', icon: icons.list },
      { href: '#overlays', label: 'Overlays', icon: icons.columns },
    ],
  },
  { value: 'blog', label: 'Blog', href: '#blog' },
]
const withCurrent = [
  { ...items[0]!, links: docsLinks.map((link, index) => ({ ...link, current: index === 1 })) },
  ...items.slice(1),
]
const height = '18rem'

export default function NavigationMenuTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="closed">
              <NavigationMenu label="Main" items={items} />
            </Case>
            <Case name="open" width="36rem" height={height}>
              <NavigationMenu
                label="Main"
                items={items}
                parts={{ root: { defaultValue: 'docs' } }}
              />
            </Case>
            <Case name="open-plain-links" width="36rem" height={height}>
              <NavigationMenu
                label="Main"
                items={items}
                parts={{ root: { defaultValue: 'components' } }}
              />
            </Case>
            <Case name="current-link" width="36rem" height={height}>
              <NavigationMenu
                label="Main"
                items={withCurrent}
                parts={{ root: { defaultValue: 'docs' } }}
              />
            </Case>
            <Case name="vertical">
              <NavigationMenu
                label="Main"
                items={items}
                parts={{ root: { orientation: 'vertical' } }}
              />
            </Case>
            <Case name="vertical-open" width="36rem" height={height}>
              <NavigationMenu
                label="Main"
                items={items}
                parts={{ root: { orientation: 'vertical', defaultValue: 'docs' } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
