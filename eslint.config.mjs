import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    ".temp/**",
    ".tmp/**",
    ".cache/**",
    ".logs/**",
    ".runtime/**",
    ".npm-global/**",
    "out/**",
    "dist/**",
    "public/legacy-site/**",
    "next-env.d.ts",
  ]),
]);
