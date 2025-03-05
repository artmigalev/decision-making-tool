
/** @type {import('stylelint').Config} */
export default {
  extends: [
    "stylelint-config-standard",
    "stylelint-config-clean-order/error",
    "stylelint-scss",
  ],
  rules: {
    "font-family-no-duplicate-names": true,
    "color-no-invalid-hex": true,
    "color-named": "never",
    indentation: 2,
    "max-line-length": {
      ignore: ["/*", "*/", "comment", /@media/, /@keyframes/],
    },
    "comment-no-empty": true,
    "selector-max-id-length": 20,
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