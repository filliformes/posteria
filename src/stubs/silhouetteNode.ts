// No camera in Posteria: the people finder never finds anyone.
export type FinderClient = any
export const silhouetteFinder = { join: () => new Proxy({}, { get: () => () => null }) }
