# material-js

React and SolidJS wrappers for [Material Web](https://github.com/material-components/material-web) (`@material/web`) components.

The wrappers are generated from the `@material/web` source, so they stay in sync with the upstream component set.

## Packages

| Package                                | Description          |
| -------------------------------------- | -------------------- |
| [`@material-js/react`](packages/react) | React 19 components  |
| [`@material-js/solid`](packages/solid) | Solid 2.0 components |

## Development

Requires [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm build       # generate wrappers, then build every package
pnpm typecheck
```

`pnpm build` runs `scripts/generate.ts`, which scans `node_modules/@material/web` and writes a `.tsx` wrapper per component into `packages/*/src`. Those files are auto-generated, so don't edit them by hand.

Per package, `pnpm dev` rebuilds on change and `pnpm play` starts a Vite dev server.

## License

MIT
