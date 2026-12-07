# foodtruckmap

Vite + React + TypeScript app (mapbox-gl, react-map-gl). Scripts: `npm run dev`, `npm run build` (`tsc -b && vite build`), `npm test`.

## Dependency notes
- Vite 8 + `@vitejs/plugin-react-swc` 4; the old `esbuild` override is gone. `npm audit` is clean.
- `.node-version` pins Node 22: Cloudflare Pages defaults to Node 18, which can't run Vite 8. Don't delete it.
- `vite.config.ts` sets `legacy.inconsistentCjsInterop`: Vite 8's default CJS interop double-wraps `react-google-autocomplete`'s default export and crashes the app on mount. Check the page in a browser after dependency bumps, since `npm run build` passes either way.
- Use `@react-spring/web`, not the `react-spring` umbrella: it pulls in react-native, which carried the last audit findings.
- Deliberately still on React 18, `mapbox-gl` 2, `react-map-gl` 7 and Tailwind 3 (newer majors exist; they are migrations, not audit fixes).
- Tests: `npm test` (vitest). Pure logic lives in `src/places.ts`.
- Data comes from `data.sf.gov` (the old `data.sfgov.org` host redirects without CORS headers, so browsers block it).
- Running the map locally needs `VITE_MAPBOX_TOKEN` and `VITE_API_KEY` (Google Places) in `.env`; there is no `.env` in the repo.

## Pull requests

- No pull requests: I'm the only programmer here. When work is done, commit it without asking, but ask before pushing: a push to `master` deploys the live site (Cloudflare Pages).
