import { defineConfig } from "vite-plus";

const JS_FILE_REGEX = /(.*)\.js$/;

export default defineConfig({
  pack: {
    exports: {
      customExports(exports) {
        const newExports: Record<string, any> = {};
        for (const [key, value] of Object.entries(exports)) {
          const match = JS_FILE_REGEX.exec(value);
          if (match) {
            newExports[key.split("/").toSpliced(1, 1).join("/")] = {
              types: `${match[1]}.d.ts`,
              default: value,
            };
          }
        }
        return newExports;
      },
    },
    entry: {
      "*": "src/**/*.tsx",
    },
    platform: "neutral",
  },
});
