import { defineConfig } from 'oxlint'

export default defineConfig({
    plugins: ['typescript', 'unicorn', 'oxc', 'import', 'vitest'],
    jsPlugins: ['eslint-plugin-oxfmt'],
    categories: {
        correctness: 'warn',
    },
    rules: {
        'oxfmt/oxfmt': 'warn',
        'eslint/no-unused-vars': 'warn',
        'eslint/eqeqeq': 'error',
        'eslint/no-var': 'error',
        'eslint/prefer-const': 'error',
        'eslint/no-empty': 'error',
        'eslint/no-throw-literal': 'error',
        'typescript/no-explicit-any': 'warn',
        'typescript/consistent-type-imports': 'error',
        'import/no-duplicates': 'error',
        'import/no-cycle': 'error',
        'unicorn/prefer-node-protocol': 'error',
        'vitest/no-focused-tests': 'error',
        'vitest/no-identical-title': 'error',
    },
})
