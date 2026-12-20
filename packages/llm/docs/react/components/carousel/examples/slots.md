# Carousel / slots

Supply custom content.

```tsx
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { Carousel } from '{{ui}}/carousel'

const Slide = ({ title, color }: { title: string; color: string }) => (
  <article style={{ aspectRatio: '16 / 9', padding: '1rem', background: color, color: 'white' }}>
    <h3>{title}</h3>
    <p>Any React tree can be a slide.</p>
  </article>
)

export default function CarouselSlots() {
  return (
    <Carousel
      prevIcon={<IconArrowLeft />}
      nextIcon={<IconArrowRight />}
      slides={[
        <Slide key="a" title="Harbor" color="#5b6ee1" />,
        <Slide key="b" title="Old town" color="#e15b8a" />,
        <Slide key="c" title="Market" color="#3aa881" />,
      ]}
    />
  )
}
```
