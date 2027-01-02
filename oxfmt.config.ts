import { defineConfig } from 'oxfmt'

export default defineConfig({
    printWidth: 120,
    tabWidth: 4,
    semi: false,
    singleQuote: true,
    trailingComma: 'all',
    arrowParens: 'always',
    bracketSpacing: true,
    endOfLine: 'lf',
    insertFinalNewline: true,
    sortPackageJson: false,
    ignorePatterns: ['dist', '.github'],
    overrides: [
        {
            files: ['*.json', '*.md', '*.yml'],
            options: { tabWidth: 2 },
        },
    ],
})
