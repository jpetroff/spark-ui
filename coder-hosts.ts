/**
 * The hostname under which Coder forwards a dev server port, for Vite's and Storybook's
 * `allowedHosts`. Outside a Coder workspace the list is empty and only localhost works.
 */
export function coderHosts(port: number): string[] {
  const {
    CODER_AGENT_URL: url,
    CODER_WORKSPACE_AGENT_NAME: agent,
    CODER_WORKSPACE_NAME: workspace,
    CODER_WORKSPACE_OWNER_NAME: owner,
  } = process.env
  return url && agent && workspace && owner
    ? [`${port}--${agent}--${workspace}--${owner}.${new URL(url).hostname}`]
    : []
}
