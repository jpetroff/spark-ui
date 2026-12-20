# Carousel / parts

Customize individual parts.

```tsx
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { Carousel } from '{{ui}}/carousel'

const slides = ['#5b6ee1', '#e15b8a', '#3aa881', '#d8a03a']

export default function CarouselParts() {
  return (
    <Carousel.Root slideCount={slides.length} loop>
      <Carousel.ItemGroup>
        {slides.map((color, index) => (
          <Carousel.Item key={color} index={index}>
            <figure style={{ margin: 0, aspectRatio: '16 / 9', background: color }}>
              <figcaption>Slide {index + 1}</figcaption>
            </figure>
          </Carousel.Item>
        ))}
      </Carousel.ItemGroup>
      {/* Controls below the slides instead of beside them. */}
      <Carousel.Control>
        <Carousel.PrevTrigger asChild>
          <Button variant="ghost" icon={<IconChevronLeft />} aria-label="Previous slide" />
        </Carousel.PrevTrigger>
        <Carousel.IndicatorGroup>
          {slides.map((color, index) => (
            <Carousel.Indicator key={color} index={index} />
          ))}
        </Carousel.IndicatorGroup>
        <Carousel.NextTrigger asChild>
          <Button variant="ghost" icon={<IconChevronRight />} aria-label="Next slide" />
        </Carousel.NextTrigger>
      </Carousel.Control>
    </Carousel.Root>
  )
}
```
