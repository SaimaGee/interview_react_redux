# Interview — React + TypeScript Starter

A small React + TypeScript application used for interview/demo purposes. It uses react-scripts (Create React App), Redux Toolkit for state, and Material UI for UI components.

## Tech stack

- React 17
- TypeScript
- Redux Toolkit
- Material UI (MUI)
- react-scripts (CRA)

## Quickstart

Prerequisites: Node.js and npm (or yarn).

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm start
```

Build production bundle:

```bash
npm run build
```

Run tests:

```bash
npm test
```

Note: the `start` and `build` scripts set `NODE_OPTIONS=--openssl-legacy-provider` to avoid OpenSSL issues on some macOS / Node combinations.

## Project structure

- public/
  - index.html
- src/
  - App.tsx — main app component ([src/App.tsx](src/App.tsx#L1))
  - index.tsx — React entry ([src/index.tsx](src/index.tsx#L1))
  - components/
    - ItemTable.tsx — example component ([src/components/ItemTable.tsx](src/components/ItemTable.tsx#L1))
    - ItemTable.css
  - store/
    - index.ts — store setup ([src/store/index.ts](src/store/index.ts#L1))
    - modalSlice.ts — example slice ([src/store/modalSlice.ts](src/store/modalSlice.ts#L1))

## Notes

- This repo is TypeScript-based; edit `.tsx`/`.ts` files and keep types in mind.
- If you see OpenSSL-related errors when running scripts, the `NODE_OPTIONS` wrapper in `package.json` helps work around them on some Node versions.

## Contributing

Small changes and improvements welcome. Open an issue or PR with your changes.

## License

MIT
