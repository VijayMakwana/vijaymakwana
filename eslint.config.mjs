import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  {
    ignores: [
      ".next/**",
      "out/**",
      "coverage/**",
      "node_modules/**",
      ".webgenai/**",
      ".agents/**",
    ],
  },
  ...nextCoreWebVitals,
];

export default eslintConfig;
