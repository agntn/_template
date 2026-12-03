import oxfmt from "@agntn/ox/oxfmt";
import oxlint from "@agntn/ox/oxlint";
import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: oxfmt,
  lint: {
    ...oxlint,
    rules: {
      ...oxlint.rules,
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["typebox", "typebox/*"],
              message:
                "Take `Type` from `@agntn/tools`: OMP rewrites a bare `typebox` import to its facade, and `Value.Check` then accepts anything.",
            },
          ],
        },
      ],
    },
    ignorePatterns: [],
  },
});
