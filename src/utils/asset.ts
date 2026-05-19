/** Resolves a public asset path against the Vite base URL. */
export const asset = (path: string): string =>
    `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

