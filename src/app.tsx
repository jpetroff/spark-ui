import { useState, type ReactNode } from 'react'
import { Button } from '@spark/button/react.tsx'
import { EnvironmentProvider } from '@spark/environment/react.tsx'
import { LocaleProvider } from '@spark/locale/react.tsx'
import { ComponentCanvasPage } from './pages/component-canvas-page.tsx'
import { DemoStubPage, demoStubs } from './pages/demo-stub-page.tsx'
import { DashboardPage } from './pages/dashboard-page.tsx'
import { DensitiesPage } from './pages/densities-page.tsx'
import { HomePage } from './pages/home-page.tsx'
import { InboxPage } from './pages/inbox-page.tsx'
import { SettingsPage } from './pages/settings-page.tsx'
import { testPageFor } from './pages/test-routes.ts'
import { href, useHashPath } from './router.ts'
import { useStructureOutlines } from './use-structure-outlines'

type Route = { path: string; label: string; render: () => ReactNode }

const canvasRoutes: Route[] = [
  { path: '/', label: 'Front page', render: () => <HomePage /> },
  {
    path: '/components',
    label: 'All · default',
    render: () => <ComponentCanvasPage key="default" density="default" />,
  },
  {
    path: '/components/sm',
    label: 'All · sm',
    render: () => <ComponentCanvasPage key="sm" density="sm" />,
  },
  {
    path: '/components/lg',
    label: 'All · lg',
    render: () => <ComponentCanvasPage key="lg" density="lg" />,
  },
  { path: '/densities', label: 'Mix × densities', render: () => <DensitiesPage /> },
]

/** Demos that are built; the rest render their stub. */
const builtDemos: Record<string, () => ReactNode> = {
  '/demo/dashboard': () => <DashboardPage />,
  '/demo/inbox': () => <InboxPage />,
  '/demo/settings': () => <SettingsPage />,
}

const demoRoutes: Route[] = demoStubs.map((stub) => ({
  path: stub.path,
  label: stub.title,
  render: builtDemos[stub.path] ?? (() => <DemoStubPage stub={stub} />),
}))

const routes = [...canvasRoutes, ...demoRoutes]

function NavLinks({ label, items, current }: { label: string; items: Route[]; current: Route }) {
  return (
    <div className="site-nav-group" role="group" aria-label={label}>
      <span className="site-nav-group-label" aria-hidden="true">
        {label}
      </span>
      {items.map((route) => (
        <a
          key={route.path}
          className="site-nav-link"
          href={href(route.path)}
          aria-current={route === current ? 'page' : undefined}
        >
          {route.label}
        </a>
      ))}
    </div>
  )
}

export function App() {
  const [outlines, setOutlines] = useState(false)
  useStructureOutlines(outlines)
  const path = useHashPath()
  const current = routes.find((route) => route.path === path) ?? routes[0]!
  const TestPage = testPageFor(path)

  if (TestPage) {
    return (
      <EnvironmentProvider>
        <LocaleProvider locale="en-GB">
          <TestPage key={path} />
        </LocaleProvider>
      </EnvironmentProvider>
    )
  }

  return (
    <EnvironmentProvider>
      <LocaleProvider locale="en-GB">
        <nav className="site-nav" aria-label="Playground pages">
          <NavLinks label="Canvas" items={canvasRoutes} current={current} />
          <NavLinks label="Demos" items={demoRoutes} current={current} />
          <Button
            parts={{
              button: {
                className: 'site-nav-outline-toggle',
                variant: 'outline',
                size: 'sm',
                'aria-pressed': outlines,
                onClick: () => setOutlines((value) => !value),
              },
            }}
          >
            Outline structure
          </Button>
        </nav>
        {current.render()}
      </LocaleProvider>
    </EnvironmentProvider>
  )
}
