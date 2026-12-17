import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { FileUpload as ComponentParts } from './svelte/ark/index.ts'
import type { PropsFn } from '@spark/shared/svelte/ark/types.ts'
import AssembledComponent from './svelte/file-upload-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled FileUpload. Subcomponents remain available as FileUpload.Root, etc. */
export interface FileUploadProps {
  /** Text inside the drop zone, before the browse button. */
  dropzoneText?: Snippet
  /**
   * What opens the file picker, after the drop zone text. A snippet renders your own element,
   * such as Button, as the trigger and keeps all of its look: spread the props it receives onto
   * one focusable element, {#snippet trigger(props)}<Button {...props()}>Browse</Button>{/snippet}.
   * A string renders as plain text in a native button. Defaults to the text "Browse files".
   */
  trigger?: string | Snippet<[PropsFn<'button'>]>
  /** Accessible name of each remove button. */
  deleteLabel?: string
  /** Remove button icon. Defaults to the Tabler `x` icon. */
  deleteIcon?: Snippet
  /** Icon before each file name. Defaults to the Tabler `file` icon. */
  itemIcon?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** accept, maxFiles, maxFileSize, onFileAccept, onFileReject, directory, disabled and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Drop target props. */
    dropzone?: Omit<ComponentProps<typeof ComponentParts.Dropzone>, 'children'>
    /** Trigger props, merged into the element the trigger snippet renders. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children' | 'asChild'>
    /** File list props. */
    itemGroup?: Omit<ComponentProps<typeof ComponentParts.ItemGroup>, 'children'>
    /** Props shared by file rows. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'file'>
    /** Props shared by file names. */
    itemName?: Omit<ComponentProps<typeof ComponentParts.ItemName>, 'children'>
    /** Props shared by file sizes. */
    itemSizeText?: Omit<ComponentProps<typeof ComponentParts.ItemSizeText>, 'children'>
    /** Props shared by remove buttons. */
    itemDeleteTrigger?: Omit<ComponentProps<typeof ComponentParts.ItemDeleteTrigger>, 'children'>
    /** Native input; preserve for forms. */
    hiddenInput?: Omit<ComponentProps<typeof ComponentParts.HiddenInput>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/file-upload-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/file-upload
 * @example
 * <Field>{#snippet label()}Attachments{/snippet}<FileUpload parts={{ root: { maxFiles: 3 } }} /></Field>
 */
export const FileUpload = Object.assign(AssembledComponent, ComponentParts)
