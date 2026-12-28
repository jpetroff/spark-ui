import { mount } from 'svelte'
import App from './App.svelte'
import { inDocs } from './docs/path'
import './styles.css'

// Links between the landing page and the docs are full page loads, so the Spark theme that Docs
// imports never reaches the landing page. Within the docs, router.svelte.ts swaps the page.
const Page = inDocs(location.pathname) ? (await import('./docs/Docs.svelte')).default : App

mount(Page, { target: document.getElementById('root')! })
