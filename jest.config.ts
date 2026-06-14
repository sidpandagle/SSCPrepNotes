import type { Config } from 'jest';

const config: Config = {
  testTimeout: 60000,
  testEnvironment: 'node',
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', {
      useESM: true,
      tsconfig: { module: 'ESNext', moduleResolution: 'bundler', jsx: 'react-jsx' },
    }],
  },
  extensionsToTreatAsEsm: ['.ts', '.tsx'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(unified|remark-parse|remark-math|remark-rehype|rehype-katex|rehype-stringify|rehype-raw|hast-util-to-html|hast-util-from-parse5|hast-util-raw|hast-util-sanitize|hast-util-select|hast-util-to-string|hast-util-visit|mdast-util-from-markdown|mdast-util-math|mdast-util-to-hast|mdast-util-to-markdown|micromark|micromark-extension-math|vfile|vfile-message|unist-util-visit|unist-util-position|unist-util-stringify-position|bail|trough|is-plain-obj|decode-named-character-reference|character-entities|property-information|space-separated-tokens|comma-separated-tokens|web-namespaces|zwitch|hastscript|html-void-elements|stringify-entities|longest-streak|ccount|katex))',
  ],
  testMatch: ['**/__tests__/**/*.test.ts'],
};

export default config;
