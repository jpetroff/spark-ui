<script lang="ts">
  import { Carousel } from '@spark/carousel/svelte.ts'

  const slides = ['#5b6ee1', '#e15b8a', '#3aa881', '#d8a03a']
</script>

<Carousel.Root slideCount={slides.length} loop>
  <Carousel.ItemGroup>
    {#each slides as color, index (color)}
      <Carousel.Item {index}>
        <figure style="margin: 0; aspect-ratio: 16 / 9; background: {color}">
          <figcaption>Slide {index + 1}</figcaption>
        </figure>
      </Carousel.Item>
    {/each}
  </Carousel.ItemGroup>
  <!-- Controls below the slides instead of beside them. -->
  <Carousel.Control>
    <Carousel.PrevTrigger aria-label="Previous slide">‹</Carousel.PrevTrigger>
    <Carousel.IndicatorGroup>
      {#each slides as color, index (color)}
        <Carousel.Indicator {index} />
      {/each}
    </Carousel.IndicatorGroup>
    <Carousel.NextTrigger aria-label="Next slide">›</Carousel.NextTrigger>
  </Carousel.Control>
</Carousel.Root>
