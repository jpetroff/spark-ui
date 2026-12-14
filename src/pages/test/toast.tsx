import { useEffect, useRef, useState } from 'react'
import { Toast, createToaster, type ToastPlacement, type ToastType } from '@spark/toast/react.tsx'
import { TestPage } from '../test-page.tsx'

const messages: Record<ToastType, { title: string; description?: string }> = {
  success: { title: 'Changes saved', description: 'Your project is up to date.' },
  error: { title: 'Could not save', description: 'Please try again.' },
  warning: { title: 'Storage almost full', description: '92% of your quota is used.' },
  info: { title: 'New version available' },
  loading: { title: 'Uploading files', description: '3 of 8 done.' },
}
const types = Object.keys(messages) as ToastType[]
const regions: { placement: ToastPlacement; types: ToastType[] }[] = [
  { placement: 'bottom-end', types },
  { placement: 'bottom-start', types: ['info'] },
  { placement: 'bottom', types: ['success'] },
  { placement: 'top-start', types: ['warning'] },
  { placement: 'top', types: ['error'] },
  { placement: 'top-end', types: ['loading'] },
]

/** One notification region per placement, its toasts shown on mount and kept open. */
function Region({ placement, types }: { placement: ToastPlacement; types: ToastType[] }) {
  const [toaster] = useState(() => createToaster({ placement, gap: 16 }))
  const shown = useRef(false)
  useEffect(() => {
    if (shown.current) return
    shown.current = true
    for (const type of types) toaster.create({ ...messages[type], type, duration: Infinity })
  }, [toaster, types])
  return <Toast toaster={toaster} parts={{ toaster: { label: `Notifications ${placement}` } }} />
}

export default function ToastTest() {
  return (
    <TestPage>
      {regions.map((region) => (
        <Region key={region.placement} {...region} />
      ))}
    </TestPage>
  )
}
