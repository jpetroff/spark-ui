# ImageCropper / parts

Customize individual parts.

```tsx
import { ImageCropper } from '{{ui}}/image-cropper'

const photo =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><rect width="640" height="400" fill="#3c6db0"/><path d="M0 300 L160 170 L280 260 L420 120 L640 300 V400 H0 Z" fill="#2d3b4f"/><circle cx="500" cy="90" r="36" fill="#fff3d1"/></svg>',
  )

export default function ImageCropperParts() {
  return (
    <ImageCropper.Root aspectRatio={1} cropShape="circle">
      <ImageCropper.Viewport>
        <ImageCropper.Image src={photo} alt="Mountains at sunset" />
        <ImageCropper.Selection>
          {/* Corner handles only, no grid. */}
          {(['nw', 'ne', 'sw', 'se'] as const).map((position) => (
            <ImageCropper.Handle key={position} position={position}>
              <span data-slot="handle" />
            </ImageCropper.Handle>
          ))}
        </ImageCropper.Selection>
      </ImageCropper.Viewport>
    </ImageCropper.Root>
  )
}
```
