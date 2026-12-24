import { Carousel } from '@spark/carousel/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const colors = ['#5b6ee1', '#e15b8a', '#3aa881', '#d8a03a', '#8a5be1']
const slides = colors.map((color, index) => (
  <img
    key={color}
    src={
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270"><rect width="480" height="270" fill="${color}"/></svg>`,
      )
    }
    alt={`Slide ${index + 1} of ${colors.length}`}
    width={480}
    height={270}
  />
))
const width = '28rem'

export default function CarouselTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="default" width={width}>
              <Carousel slides={slides} />
            </Case>
            <Case name="middle-page" width={width}>
              <Carousel slides={slides} parts={{ root: { defaultPage: 2 } }} />
            </Case>
            <Case name="last-page" width={width}>
              <Carousel slides={slides} parts={{ root: { defaultPage: 4 } }} />
            </Case>
            <Case name="loop" width={width}>
              <Carousel slides={slides} parts={{ root: { loop: true } }} />
            </Case>
            <Case name="two-per-page" width={width}>
              <Carousel slides={slides} parts={{ root: { slidesPerPage: 2, spacing: '0.5rem' } }} />
            </Case>
            <Case name="custom-icons" width={width}>
              <Carousel slides={slides} prevIcon={icons.prev} nextIcon={icons.arrow} />
            </Case>
            <Case name="autoplay" width={width}>
              <Carousel
                slides={slides}
                parts={{ root: { loop: true, autoplay: { delay: 2500 } } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
