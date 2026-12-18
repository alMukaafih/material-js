# @material-js/react

[Material Web](https://github.com/material-components/material-web) components as React components.

## Install

```sh
pnpm add @material-js/react react react-dom
```

Requires React 19.

## Usage

Each component has its own entry point, so you only import what you use.

```tsx
import { FilledButton } from "@material-js/react/filled-button";
import { OutlinedTextField } from "@material-js/react/outlined-text-field";

export function Example() {
  return (
    <>
      <OutlinedTextField label="Name" />
      <FilledButton>Save</FilledButton>
    </>
  );
}
```

Importing a component also registers its custom element. Props are the standard React HTML attributes plus the properties of the underlying `Md*` element.

## License

MIT
