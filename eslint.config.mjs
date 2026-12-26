import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: [".next/**", "out/**", "node_modules/**"],
  },
  {
    rules: {
      // Static GitHub Pages export uses pre-optimized WebP artworks via resolveAssetUrl
      "@next/next/no-img-element": "off",
    },
  },
];

export default eslintConfig;
