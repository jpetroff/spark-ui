/** Whether a path belongs to the docs. main.ts needs this without loading the pages. */
export const inDocs = (pathname: string) => /^\/docs(\/|$)/.test(pathname)
