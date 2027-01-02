import { mount } from 'svelte'
// Load Tailwind's reset before the Spark layout and combo layers.
import './styles.css'
import App from './App.svelte'
import { inDocs } from './docs/path'

// Only Docs loads the full Spark theme. Within the docs, router.svelte.ts swaps the page.
const Page = inDocs(location.pathname) ? (await import('./docs/Docs.svelte')).default : App

mount(Page, { target: document.getElementById('root')! })
