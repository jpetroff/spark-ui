import { ImageCropper } from '@spark/image-cropper/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const photo =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><defs><linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#3c6db0"/><stop offset="1" stop-color="#f2b880"/></linearGradient></defs><rect width="640" height="400" fill="url(#s)"/><path d="M0 300 L160 170 L280 260 L420 120 L640 300 V400 H0 Z" fill="#2d3b4f"/><circle cx="500" cy="90" r="36" fill="#fff3d1"/></svg>',
  )
const alt = 'Mountains at sunset'
const width = '24rem'

export default function ImageCropperTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="free" width={width}>
              <ImageCropper src={photo} alt={alt} />
            </Case>
            <Case name="square" width={width}>
              <ImageCropper src={photo} alt={alt} parts={{ root: { aspectRatio: 1 } }} />
            </Case>
            <Case name="wide" width={width}>
              <ImageCropper src={photo} alt={alt} parts={{ root: { aspectRatio: 16 / 9 } }} />
            </Case>
            <Case name="circle" width={width}>
              <ImageCropper
                src={photo}
                alt={alt}
                parts={{ root: { aspectRatio: 1, cropShape: 'circle' } }}
              />
            </Case>
            <Case name="no-grid" width={width}>
              <ImageCropper src={photo} alt={alt} showGrid={false} />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
