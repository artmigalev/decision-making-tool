/** @type {import('stylelint').Config} */
export default {
  extends: [
    "stylelint-config-standard",
    "stylelint-config-clean-order/error",
    "stylelint-scss",
  ],
  overrides: [
    {
      files: ["**/*.scss"],
      rules: {
        indentation: 2,
        "max-line-length": [
          80,
          {
            ignore: ["comments"],
          },
        ],
        "selector-max-id-length": 20,
      },
    },
    {
      files: ["**/*.css"],
      rules: {
        indentation: null,
        "max-line-length": null,
        "selector-max-id-length": null,
      },
    },
  ],
  rules: {
    "font-family-no-duplicate-names": true,
    "color-no-invalid-hex": true,
    "color-named": "never",
    "comment-no-empty": true,
    "property-no-vendor-prefix": true,
    "no-empty-source": true,
    "at-rule-no-unknown": [
      true,
      {
        ignoreAtRules: [
          "extend",
          "include",
          "mixin",
          "function",
          "if",
          "else",
          "for",
          "each",
          "while",
          "return",
          "include",
          "extend",
          "use",
          "forward",
          "content",
          "media",
          "supports",
          "keyframes",
        ],
      },
    ],
  },
};
