// No camera and no people finder in Posteria: the finder never runs, so nobody is found.
export type FinderClient = { people: number; served: number; result: null }
export const silhouetteFinder = {
  running: false,
  join: (): FinderClient => ({ people: 0, served: 0, result: null }),
  leave: (_c: FinderClient): void => {},
  mayPost: (_c: FinderClient, _now: number, _due: boolean): boolean => false,
  post: (_c: FinderClient, _img: unknown, _now: number): void => {}
}
