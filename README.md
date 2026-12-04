# Vite Vanilla JS Template

![Vite+ vanilla JavaScript template screenshot](public/screenshot.png)

Initially built for personal use, I created this template for starting a new project with Vite.js and Vanilla Javascript. Now, it serves as a starter for vanilla JavaScript projects using Vite+. The `vp` CLI runs Vite for development, Rolldown for production builds, Oxlint for linting and type checks, Oxfmt for formatting, and Vitest for tests. PostCSS handles nesting and vendor prefixes through `postcss-nesting` and Autoprefixer. The starter imports `the-new-css-reset` before its own styles.

## Getting Started

Install the `vp` CLI for your platform. [Vite+ installation guide](https://viteplus.dev/guide/)

```bash
git clone https://github.com/Barata-Ribeiro/vite-vanilla-js-template.git
cd vite-vanilla-js-template
vp install
vp run dev
```

You can also use **Use this template** on GitHub to start a repository with its own history. After cloning your new repository, run the same install and dev commands.

When adapting the starter, update the project details in `package.json` and the title, favicon, and social metadata in `index.html`. Replace the demo in `src/js/main.js` and `src/styles/style.css` with your app, and swap out the demo images and screenshot. Keep the reset import before your stylesheet if you want to use the included reset.

## Commands

| Command               | What it does                                                     |
| --------------------- | ---------------------------------------------------------------- |
| `vp install`          | Installs dependencies using the pnpm catalog and lockfile.       |
| `vp run dev`          | Starts the dev server with network access and opens the browser. |
| `vp check`            | Checks formatting, lint rules, and types.                        |
| `vp run lint`         | Checks the project with Oxlint.                                  |
| `vp run lint:fix`     | Applies available Oxlint fixes.                                  |
| `vp run format`       | Formats JavaScript, JSON, and CSS with Oxfmt.                    |
| `vp test`             | Runs the Vitest suite once.                                      |
| `vp test watch`       | Reruns tests as files change.                                    |
| `vp run build`        | Builds the site into `dist/`.                                    |
| `vp run preview`      | Serves an existing build locally and opens the browser.          |
| `vp run buildpreview` | Builds the site and starts the local preview.                    |

`vp run <name>` runs the script from `package.json`. Built-in commands such as `vp dev` use their own defaults. The pre-commit hook uses `vp staged` to run `vp check --fix` on staged files. The template also includes VS Code settings for Oxc and recommends the Vite+ extension pack.

## Routing

### JavaScript routes

For URLs such as `/products/42`, put your router in a module such as `src/js/router.js` and import it from `src/js/main.js`. Keep `index.html` as the entry for these routes. The router can render the initial view from `location.pathname`, update the URL with `history.pushState()` when navigating within the app, and handle `popstate` for Back and Forward. [MDN History API guide](https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API)

The template sets `appType: 'spa'` in `vite.config.js`, so dev and preview serve existing HTML pages and use `index.html` as a fallback for client-side routes. In production, configure your host to serve existing files and HTML pages first, then rewrite client-side route requests to `index.html`. This lets bookmarked URLs and page refreshes load the router. If you deploy under a subpath, set Vite's `base` and use the same prefix in your router and host rules. [Vite configuration reference](https://vite.dev/config/shared-options.html#apptype)

### Multiple HTML entry points

To give a page its own HTML document, create a file such as `contact/index.html` and add it alongside the main entry in `build.rolldownOptions.input`.

```js
input: {
  main: resolve(__dirname, 'index.html'),
  contact: resolve(__dirname, 'contact/index.html'),
},
```

With that entry, `/contact/` serves its own document and the build emits `dist/contact/index.html`. You can combine these entries with JavaScript routes by keeping `appType: 'spa'`. For a site consisting entirely of separate HTML pages, set `appType: 'mpa'` to turn off the fallback. [Vite multi-page build guide](https://vite.dev/guide/build#multi-page-app)

## Tests

[`tests/counter.test.js`](tests/counter.test.js) checks that the starter button displays zero and increments on each click. It runs in Node and imports `test` and `expect` from `vite-plus/test`, the Vitest API bundled with Vite+. Use `vp test tests/counter.test.js` to run just this example. [Vite+ testing guide](https://viteplus.dev/guide/test)

## Folder Structure

```text
.
├── .github/
│   └── dependabot.yml        # Dependency update settings
├── .vite-hooks/
│   └── pre-commit           # Checks staged files
├── .vscode/
│   ├── extensions.json      # Vite+ extension recommendation
│   └── settings.json        # Oxc editor settings
├── public/
│   ├── favicon.svg
│   └── screenshot.png
├── src/
│   ├── assets/
│   │   └── images/          # Demo images imported by the app
│   ├── js/
│   │   ├── counter.js       # Demo counter behavior
│   │   └── main.js          # Browser entry module
│   └── styles/
│       └── style.css
├── tests/
│   └── counter.test.js       # Vitest example
├── .editorconfig
├── .gitignore
├── index.html               # Main HTML entry
├── LICENSE
├── package.json             # Dependencies and package scripts
├── pnpm-lock.yaml           # Locked dependency versions
├── pnpm-workspace.yaml      # pnpm dependency catalog and overrides
├── postcss.config.cjs
├── README.md
└── vite.config.js           # Build, routing, lint, format, and staged checks
```

`vp install` creates `node_modules/`, and `vp run build` creates `dist/`.

## License

This template was created under the [MIT License](LICENSE.md).

**Happy coding!** 👨‍💻
