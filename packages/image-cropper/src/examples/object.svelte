<script lang="ts">
  import { ImageCropper } from '@spark/image-cropper/svelte.ts'
</script>

<ImageCropper
  src="/photos/mountains.jpg"
  alt="Mountains at sunset"
  showGrid={false}
  parts={{
    root: { aspectRatio: 16 / 9, onCropChange: ({ crop }) => console.log(crop) },
    selection: { class: 'cover-crop' },
  }}
/>
