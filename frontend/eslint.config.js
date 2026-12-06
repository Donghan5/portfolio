import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

const sharedRules = {
  'max-params': ['error', 3],
  'no-restricted-syntax': [
    'error',
    {
      selector:
        'TemplateLiteral[expressions.length=0]:not(TaggedTemplateExpression > TemplateLiteral)',
      message:
        'A template literal without ${…} is a plain string. Use quotes instead (className="…" in JSX).',
    },
  ],
};

export default defineConfig([
  globalIgnores(['dist']),
  {
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: 'error',
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: sharedRules,
  },
  {
    files: ['scripts/**/*.mjs'],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: 2024,
      globals: globals.node,
    },
    rules: sharedRules,
  },
]);
