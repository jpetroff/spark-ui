'use client'

import './styles.css'

import { Fragment, isValidElement } from 'react'
import type { ComponentProps, ReactNode } from 'react'
import { FileUpload as ComponentParts } from './react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'
import { cn } from '@spark/utils/spark-utils.ts'
import { IconFile, IconX } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Editable assembled FileUpload. Subcomponents remain available as FileUpload.Root, etc. */
export interface FileUploadProps {
  /** Text inside the drop zone, before the browse button. */
  dropzoneText?: ReactNode
  /**
   * What opens the file picker, after the drop zone text. An element, such as `<Button>` or your
   * own component, renders as the trigger itself and keeps all of its own look; it receives the
   * trigger's props and ref, so it must spread props onto one focusable element. Text renders
   * as plain text in a native button. Defaults to the text "Browse files".
   */
  trigger?: ReactNode
  /** Accessible name of each remove button. */
  deleteLabel?: string
  /** Remove button icon. Defaults to the Tabler `x` icon. */
  deleteIcon?: ReactNode
  /** Icon before each file name. Defaults to the Tabler `file` icon. */
  itemIcon?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** accept, maxFiles, maxFileSize, onFileAccept, onFileReject, directory, disabled and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Drop target props. */
    dropzone?: Omit<ComponentProps<typeof ComponentParts.Dropzone>, 'children'>
    /** Trigger props, merged into the element given as `trigger`. */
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
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/file-upload
 * @example
 * <Field label="Attachments"><FileUpload trigger={<Button variant="outline">Browse files</Button>} parts={{ root: { maxFiles: 3, accept: "image/*" } }} /></Field>
 */
export const FileUpload = Object.assign(function FileUpload({
  dropzoneText = 'Drag files here or',
  trigger = 'Browse files',
  deleteLabel = 'Remove file',
  deleteIcon = <IconX />,
  itemIcon = <IconFile />,
  parts = {},
}: FileUploadProps) {
  // An element becomes the trigger (asChild); anything else is text in a plain native button.
  const element = isValidElement(trigger) && trigger.type !== Fragment
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Dropzone {...parts.dropzone}>
        <span>{dropzoneText}</span>
        <ComponentParts.Trigger
          {...parts.trigger}
          asChild={element}
          className={cn(!element && 'spark-text-trigger', parts.trigger?.className)}
        >
          {trigger}
        </ComponentParts.Trigger>
      </ComponentParts.Dropzone>
      <ComponentParts.ItemGroup {...parts.itemGroup}>
        <ComponentParts.Context>
          {(upload) =>
            upload.acceptedFiles.map((file) => (
              <ComponentParts.Item data-combo="block" {...parts.item} key={file.name} file={file}>
                {itemIcon != null && (
                  <span data-combo="leading">
                    <span data-slot="icon" aria-hidden="true">
                      {itemIcon}
                    </span>
                  </span>
                )}
                <span data-combo="mid multiline">
                  <ComponentParts.ItemName {...parts.itemName} />
                  <ComponentParts.ItemSizeText {...parts.itemSizeText} />
                </span>
                <span data-combo="trailing">
                  <ComponentParts.ItemDeleteTrigger
                    aria-label={deleteLabel}
                    title={deleteLabel}
                    {...parts.itemDeleteTrigger}
                    asChild
                  >
                    <Button.Root variant="inline" backdrop data-icon-only="">
                      <span data-slot="icon" aria-hidden="true">
                        {deleteIcon}
                      </span>
                    </Button.Root>
                  </ComponentParts.ItemDeleteTrigger>
                </span>
              </ComponentParts.Item>
            ))
          }
        </ComponentParts.Context>
      </ComponentParts.ItemGroup>
      <ComponentParts.HiddenInput {...parts.hiddenInput} />
    </ComponentParts.Root>
  )
}, ComponentParts)
