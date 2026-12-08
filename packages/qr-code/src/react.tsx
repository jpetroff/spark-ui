'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { QrCode as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled QrCode. Subcomponents remain available as QrCode.Root, etc. */
export interface QrCodeProps {
  /** Accessible description of what the code opens, such as "Link to the event page". */
  label: string
  /** Logo or mark centered on the code. Use a high error level (parts.root.encoding) with it. */
  overlay?: ReactNode
  /** Text of an optional button that saves the code as an image. Leave it out to hide the button. */
  downloadLabel?: ReactNode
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
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/qr-code
 * @example
 * <QrCode label="Link to spark-ui.dev" parts={{ root: { defaultValue: "https://spark-ui.dev" } }} />
 */
export const QrCode = Object.assign(function QrCode({
  label,
  overlay,
  downloadLabel,
  fileName = 'qr-code.png',
  parts = {},
}: QrCodeProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Frame role="img" aria-label={label} {...parts.frame}>
        <ComponentParts.Pattern {...parts.pattern} />
      </ComponentParts.Frame>
      {overlay != null && (
        <ComponentParts.Overlay {...parts.overlay}>{overlay}</ComponentParts.Overlay>
      )}
      {downloadLabel != null && (
        <ComponentParts.DownloadTrigger
          {...parts.downloadTrigger}
          fileName={fileName}
          mimeType="image/png"
        >
          {downloadLabel}
        </ComponentParts.DownloadTrigger>
      )}
    </ComponentParts.Root>
  )
}, ComponentParts)
