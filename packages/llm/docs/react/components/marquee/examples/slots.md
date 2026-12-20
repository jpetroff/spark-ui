# Marquee / slots

Supply custom content.

```tsx
import { IconStarFilled } from '@tabler/icons-react'
import { Marquee } from '{{ui}}/marquee'

const Review = ({ quote, author }: { quote: string; author: string }) => (
  <blockquote style={{ margin: 0 }}>
    <IconStarFilled aria-hidden="true" size="1em" /> “{quote}” — <cite>{author}</cite>
  </blockquote>
)

export default function MarqueeSlots() {
  return (
    <Marquee
      items={[
        <Review key="a" quote="Shipped in a day" author="Ada" />,
        <Review key="b" quote="Finally, components I own" author="Alan" />,
        <Review key="c" quote="Svelte and React, same API" author="Grace" />,
      ]}
    />
  )
}
```
