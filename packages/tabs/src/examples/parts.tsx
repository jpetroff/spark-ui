import { Tabs } from '@/components/ui/tabs'

export default function TabsParts() {
  return (
    <Tabs.Root defaultValue="overview">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Tabs.List aria-label="Project">
          <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
          <Tabs.Trigger value="activity">
            Activity <mark>3</mark>
          </Tabs.Trigger>
          <Tabs.Indicator />
        </Tabs.List>
        <a href="#settings">Settings</a>
      </div>
      <Tabs.Content value="overview">Your project at a glance.</Tabs.Content>
      <Tabs.Content value="activity">Three new comments since yesterday.</Tabs.Content>
    </Tabs.Root>
  )
}
