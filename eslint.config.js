import arphi from "@arphi/eslint-config";

export default arphi({
  astro: true,
  jsdoc: true,
  tests: true,
  typescript: true,
  overrides: {
    unicorn: {
      "unicorn/prefer-smaller-scope": ["error", { checkTypeAliases: false }],
    },
  },
});
