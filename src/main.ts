import { mount } from 'svelte'
import App from './App.svelte'
import './styles.css'

// Links between pages are full page loads, so the Spark theme that Docs imports never reaches
// the landing page.
const inDocs = /^\/docs(\/|$)/.test(location.pathname)
const Page = inDocs ? (await import('./docs/Docs.svelte')).default : App

mount(Page, { target: document.getElementById('root')! })
