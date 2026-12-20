# ImageCropper / object

Use the assembled component.

```tsx
import { ImageCropper } from '{{ui}}/image-cropper'

const photo =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><rect width="640" height="400" fill="#f2b880"/><path d="M0 300 L160 170 L280 260 L420 120 L640 300 V400 H0 Z" fill="#2d3b4f"/></svg>',
  )

export default function ImageCropperObject() {
  return (
    <ImageCropper
      src={photo}
      alt="Mountains at sunset"
      showGrid={false}
      parts={{
        root: { aspectRatio: 16 / 9, onCropChange: ({ crop }) => console.log(crop) },
        selection: { className: 'cover-crop' },
      }}
    />
  )
}
```
