import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = [
  ...nextVitals,
  { ignores: ['.next/**', 'out/**', 'build/**', 'coverage/**'] },
];

export default eslintConfig;
