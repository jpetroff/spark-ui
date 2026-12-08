import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { QrCode as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/qr-code-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled QrCode. Subcomponents remain available as QrCode.Root, etc. */
export interface QrCodeProps {
  /** Accessible description of what the code opens, such as "Link to the event page". */
  label: string
  /** Logo or mark centered on the code. Use a high error level (parts.root.encoding) with it. */
  overlay?: Snippet
  /** Text of an optional button that saves the code as an image. Leave it out to hide the button. */
  downloadLabel?: Snippet
  /** File name of the saved image. */
  fileName?: string
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue, encoding ({ ecc }), pixelSize and onValueChange. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** SVG frame props. */
    frame?: Omit<ComponentProps<typeof ComponentParts.Frame>, 'children'>
    /** Module path props. */
    pattern?: Omit<ComponentProps<typeof ComponentParts.Pattern>, 'children'>
    /** Centered overlay props. */
    overlay?: Omit<ComponentProps<typeof ComponentParts.Overlay>, 'children'>
    /** Download button props. */
    downloadTrigger?: Omit<
      ComponentProps<typeof ComponentParts.DownloadTrigger>,
      'children' | 'fileName' | 'mimeType'
    >
  }
}

/**
 * Editable markup lives in ./svelte/qr-code-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/qr-code
 * @example
 * <QrCode label="Link to spark-ui.dev" parts={{ root: { defaultValue: "https://spark-ui.dev" } }} />
 */
export const QrCode = Object.assign(AssembledComponent, ComponentParts)
