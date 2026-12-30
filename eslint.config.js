// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: [
      'engineering-framework/**',
      'reports/**',
      '.expo/**',
      'dist/**',
      'web-build/**',
      'node_modules/**',
      'coverage/**',
    ],
  },
]);
