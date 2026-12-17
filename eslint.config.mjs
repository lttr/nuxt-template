// @ts-check
// Slow lint tier: ESLint only covers what oxlint (`vp lint`) can't yet, i.e. Vue <template> rules.
import prettier from "eslint-config-prettier/flat"
import oxlint from "eslint-plugin-oxlint"
import withNuxt from "./.nuxt/eslint.config.mjs"

export default withNuxt({ ignores: ["**/*.{js,mjs,cjs,ts,mts,cts}"] })
  // Turns off every rule oxlint already enforces (read from vite.config.ts).
  .append(oxlint.buildFromConfigFile("./vite.config.ts"))
  // Last, so oxfmt owns formatting: turns off the stylistic rules eslint-plugin-vue enables,
  // e.g. vue/html-self-closing wanting `<img>` where oxfmt writes `<img />`.
  .append(prettier)
