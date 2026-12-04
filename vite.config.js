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
  // Serve existing HTML pages first and fall back to index.html for client-side routes.
  // Use 'mpa' for separate HTML pages without a client-side fallback.
  appType: 'spa',
  build: {
    outDir: 'dist',
    target: 'esnext',
    minify: 'oxc',
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        // Add one entry per additional HTML page. Import your router from main.js.
        // contact: resolve(__dirname, 'contact/index.html'),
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
      'vite-plus/prefer-vite-plus-imports': 'error', // Enforces using vite-plus imports instead of direct imports from other modules.

      // Bug & Logic Error Prevention
      eqeqeq: ['error', 'always'], // Forces strict equality (=== and !==) to prevent unexpected type coercion bugs.
      'no-await-in-loop': 'error', // Flags await inside loops so you don't accidentally run async tasks sequentially instead of in parallel with Promise.all().
      'array-callback-return': 'error', // Ensures methods like .map() and .filter() actually return a value in every code path.
      'no-param-reassign': 'error', // Prevents mutating function arguments directly, avoiding hard-to-track side effects.
      'no-constant-binary-expression': 'error', // . Catches expressions that always evaluate to the same result due to operator precedence mistakes.

      // Modern ES6+ & Best Practices
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }], // Flags variables that are declared but never used.
      'no-console': ['warn', { allow: ['warn', 'error'] }], // Warns on console usage except for console.warn and console.error.
      'import/no-self-import': 'error', // Prevents importing a module from itself.
      'prefer-const': 'error', // Requires const for any variable that is never reassigned, making intent immediately clear.
      'no-var': 'error', // Completely bans function-scoped var declarations to avoid hoisting issues.
      'prefer-template': 'error', // Enforces template literals (`Hello ${name}`) over messy string concatenation ('Hello ' + name).
      'object-shorthand': 'error', // Enforces concise object property and method definitions ({ a, b } instead of { a: a, b: b }).
      curly: ['error', 'all'], // Requires curly braces for all if, else, and loop blocks so multi-line additions don't break control flow.
      'no-duplicate-imports': 'error', // Prevents importing the same module multiple times, reducing redundancy and potential confusion.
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
  test: {
    globals: true,
    setupFiles: ['tests/setup.js'],
    include: ['tests/**/*.test.{js,jsx,ts,tsx}'],
    restoreMocks: true,
  },
  assetsInclude: [
    '**/*.{woff,woff2,eot,ttf,otf,svg,png,jpg,jpeg,gif,webp,avif}',
  ],
});
