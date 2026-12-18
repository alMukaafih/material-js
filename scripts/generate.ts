import * as fs from "node:fs";
import * as path from "node:path";

const SKIP = /harness\.js|all\.js/;
const INCLUDE = /.*\.js$/;

const COMPONENT_REGEX = /Md([a-zA-Z]+)[\s\S]*?customElement\s*\(\s*['"]([^'"]+)['"]\s*\)/ms;

const pathOf = (entry: fs.Dirent) => path.join(entry.parentPath, entry.name);

function reactTemplate(path: string, comp: string, tag: string) {
  return `// This file is auto-generated. Do not edit.

import "${path}";
import { Md${comp} } from "${path}";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "${tag}": React.DetailedHTMLProps<
        React.HTMLAttributes<Md${comp}>,
        Md${comp}
      >;
    }
  }
}

export interface ${comp}Props extends React.DetailedHTMLProps<
  React.HTMLAttributes<Md${comp}>,
  Md${comp}
> {}

export function ${comp}(props: ${comp}Props) {
  return <${tag} {...props} />;
}
`;
}

function solidJsTemplate(path: string, comp: string, tag: string) {
  return `// This file is auto-generated. Do not edit.

import "${path}";
import { Md${comp} } from "${path}";
import { JSX } from "@solidjs/web";

declare module "@solidjs/web" {
  namespace JSX {
    interface IntrinsicElements {
      "${tag}": JSX.HTMLAttributes<Md${comp}> & JSX.Properties<Md${comp}>;
    }
  }
}

export interface ${comp}Props extends JSX.HTMLAttributes<Md${comp}>, JSX.Properties<Md${comp}> {}

export function ${comp}(props: ${comp}Props) {
  return <${tag} {...props} />;
}
`;
}

const config = [
  ["packages/react/src", reactTemplate],
  ["packages/solidjs/src", solidJsTemplate],
] as const;

function run(dir: string) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      run(pathOf(entry));
    }

    if (SKIP.test(entry.name)) {
      continue;
    }

    if (INCLUDE.test(entry.name)) {
      const content = fs.readFileSync(pathOf(entry), "utf8");
      const match = COMPONENT_REGEX.exec(content);
      if (match) {
        const [, comp, tag] = match;
        const outFile = pathOf(entry)
          .replace("/md-", "/")
          .replace("/labs/", "/")
          .replace(/^node_modules\/@material\/web\/(.*)\.js$/, "$1.tsx");

        for (const [dir, template] of config) {
          const outputPath = path.join(dir, outFile);
          fs.mkdirSync(path.dirname(outputPath), { recursive: true });
          fs.writeFileSync(
            outputPath,
            template(pathOf(entry).replace(/^node_modules\//, ""), comp, tag),
          );
        }
      }
    }
  }
}

function main() {
  for (const [dir] of config) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
  run("node_modules/@material/web");
}

main();
