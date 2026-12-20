# Carousel / object

Use the assembled component.

```tsx
import { Carousel } from '{{ui}}/carousel'

const photos = [
  { title: 'Harbor', color: '#5b6ee1' },
  { title: 'Old town', color: '#e15b8a' },
  { title: 'Market', color: '#3aa881' },
  { title: 'Bridge', color: '#d8a03a' },
]

export default function CarouselObject() {
  return (
    <Carousel
      slides={photos.map(({ title, color }) => (
        <div
          key={title}
          role="img"
          aria-label={title}
          style={{ aspectRatio: '4 / 3', background: color }}
        />
      ))}
      prevLabel="Previous photo"
      nextLabel="Next photo"
      parts={{
        root: { slidesPerPage: 2, spacing: '0.5rem', loop: true },
        item: { className: 'photo-slide' },
      }}
    />
  )
}
```
