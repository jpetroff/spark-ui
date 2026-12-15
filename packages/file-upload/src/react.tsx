'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { FileUpload as ComponentParts } from './react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'
import { IconFile, IconX } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Editable assembled FileUpload. Subcomponents remain available as FileUpload.Root, etc. */
export interface FileUploadProps {
  /** Text inside the drop zone, before the browse button. */
  dropzoneText?: ReactNode
  /** Browse button text. */
  triggerLabel?: ReactNode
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
    /** Browse button props. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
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
 * <Field label="Attachments"><FileUpload parts={{ root: { maxFiles: 3, accept: "image/*" } }} /></Field>
 */
export const FileUpload = Object.assign(function FileUpload({
  dropzoneText = 'Drag files here or',
  triggerLabel = 'Browse files',
  deleteLabel = 'Remove file',
  deleteIcon = <IconX />,
  itemIcon = <IconFile />,
  parts = {},
}: FileUploadProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Dropzone {...parts.dropzone}>
        <span>{dropzoneText}</span>
        <ComponentParts.Trigger data-combo="block" {...parts.trigger}>
          <span data-combo="mid">
            <span>{triggerLabel}</span>
          </span>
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
