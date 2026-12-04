# Snake Game

A browser snake game drawn on a `<canvas>`, written in TypeScript and built with Vite.

Play it at <https://snake-game.mauriballes.com/> (also served at <https://snake-dbo.pages.dev/>).

## Controls

- Keyboard: `W` up, `A` left, `S` down, `D` right.
- Touch or mouse: the on-screen arrow buttons below the board.

## Requirements

- Node.js 26 LTS (pinned to `26.14.0` in [`.node-version`](.node-version)). Any Node `^20.19.0 || >=22.12.0` works, as declared in `package.json` `engines`; older versions such as Node 18 cannot run the TypeScript 7 compiler.
- npm (bundled with Node).

| Tool | Version |
| --- | --- |
| [Vite](https://vite.dev/) | 8.x |
| [TypeScript](https://www.typescriptlang.org/) | 7.x (native compiler) |

## Development

```sh
npm ci            # install the exact versions from package-lock.json
npm run dev       # start the dev server with hot reload
npm run build     # type-check with tsc, then bundle into dist/
npm run preview   # serve the production build from dist/
```

`npm run build` type-checks only (`noEmit`); Vite does the bundling. Static files in `public/` are copied to `dist/` unchanged.

Browser support follows Vite 8's default build target: Chrome/Edge 111+, Firefox 114+, Safari 16.4+.

## Deployment

Cloudflare Pages builds and deploys every push to `master`. Pages reads the Node version from `.node-version`; a `NODE_VERSION` environment variable set in the Pages project settings would override it.
