import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const forbid = (...patterns) => ({
  "no-restricted-imports": ["error", { patterns }],
});

const NO_APP = { group: ["@/app/*"], message: "Nothing imports from the routes." };
const NO_DATABASE_CLIENT = {
  group: ["@/lib/supabase/*", "@supabase/*"],
  message: "Queries live in src/lib/db, so the database can move without touching this layer.",
};
const NO_UI_LAYERS = {
  group: ["@/components/*", "@/hooks/*", "@/state/*"],
  message: "src/lib must stay usable without React components.",
};

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", ".open-next/**", "out/**", "build/**", "next-env.d.ts", ".remember/**"]),
  {
    rules: {
      "no-console": ["error", { allow: ["warn", "error"] }],
    },
  },
  {
    files: ["src/components/**", "src/hooks/**"],
    ignores: ["src/components/ui/**"],
    rules: forbid(NO_APP, NO_DATABASE_CLIENT),
  },
  {
    files: ["src/components/ui/**"],
    rules: forbid(NO_APP, NO_DATABASE_CLIENT, {
      regex: "^@/(components/(?!ui/)|hooks/|lib/db/)",
      message: "src/components/ui knows nothing about features.",
    }),
  },
  {
    files: ["src/lib/**", "src/i18n/**", "src/types/**"],
    rules: forbid(NO_APP, NO_UI_LAYERS, NO_DATABASE_CLIENT),
  },
  {
    // The data layer itself, sign-in, and the callers that choose which client a query runs with.
    files: [
      "src/lib/{db,supabase,auth,premium}/**",
      "src/lib/catalog/catalog-queries.ts",
      "src/lib/studio/media.ts",
    ],
    rules: forbid(NO_APP, NO_UI_LAYERS),
  },
]);
