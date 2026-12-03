import { defineConfig, lazyPlugins } from 'vite-plus';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const IGNORE_PATTERNS = [
  'dist/**/*',
  'build/**/*',
  'node_modules/*',
  '.agents/**/*',
  '.claude/**/*',
  '.aiassistant/**/*',
  '.cursor/**/*',
  '.junie/**/*',
];

export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  plugins: lazyPlugins(() => [
    // Add your plugins here
    // Example: tailwindcss(),
  ]),
  root: __dirname,
  publicDir: resolve(__dirname, 'public'),
  build: {
    outDir: 'dist',
    target: 'esnext',
    minify: 'oxc',
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
      },
      output: {
        entryFileNames: '[hash].js',
        chunkFileNames: '[hash].js',
        assetFileNames: '[hash].[ext]',
        minify: true,
      },
    },
    cssCodeSplit: true,
    sourcemap: false,
    assetsInlineLimit: 4096,
  },
  server: {
    port: 5173,
    watch: {
      usePolling: false,
      ignored: [
        '**/dist/**',
        '**/build/**',
        '**/node_modules/**',
        '**/.agents/**',
        '**/.claude/**',
        '**/.aiassistant/**',
        '**/.cursor/**',
        '**/.junie/**',
      ],
    },
  },
  lint: {
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    ignorePatterns: IGNORE_PATTERNS,
    rules: {
      'vite-plus/prefer-vite-plus-imports': 'error',
      'typescript/consistent-type-imports': [
        'error',
        {
          disallowTypeAnnotations: true,
          fixStyle: 'separate-type-imports',
          prefer: 'type-imports',
        },
      ],
    },
    overrides: [
      {
        files: ['**/*.cjs'],
        env: {
          node: true,
        },
      },
    ],
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  fmt: {
    printWidth: 80,
    tabWidth: 2,
    singleQuote: true,
    trailingComma: 'all',
    arrowParens: 'always',
    bracketSpacing: true,
    useTabs: false,
    endOfLine: 'lf',
    semi: true,
    sortPackageJson: false,
    ignorePatterns: IGNORE_PATTERNS,
  },
});
