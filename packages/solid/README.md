# @material-js/solid

[Material Web](https://github.com/material-components/material-web) components as SolidJS components.

## Install

```sh
pnpm add @material-js/solid @solidjs/web
```

Requires Solid 2.0 (`@solidjs/web`).

## Usage

Each component has its own entry point, so you only import what you use.

```tsx
import { FilledButton } from "@material-js/solid/filled-button";
import { OutlinedTextField } from "@material-js/solid/outlined-text-field";

export function Example() {
  return (
    <>
      <OutlinedTextField label="Name" />
      <FilledButton>Save</FilledButton>
    </>
  );
}
```

Importing a component also registers its custom element. The package exposes a `solid` export condition that ships the uncompiled `.jsx`, so Solid-aware bundlers can compile it themselves.

## License

MIT
