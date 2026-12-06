# San Francisco Food Trucks

An interactive map of mobile food vendors in San Francisco, built from the city's open data.

**Live site:** https://foodtruckmap.pages.dev/

## Features

- Truck markers from the [SF open data food truck permits dataset](https://data.sfgov.org/resource/rqzj-sfat.json), fetched on load.
- Only trucks inside the current map view are rendered, and the set updates as you pan and zoom.
- Click a truck to fly to it and see its name, address and food items.
- Address search (Google Places Autocomplete) that moves the map to the place you pick.
- Light and dark map styles with a toggle.

## Stack

React 18, TypeScript, Vite, Mapbox GL via react-map-gl, react-spring, Tailwind CSS. Deployed on Cloudflare Pages.

## Run locally

```bash
npm install
npm run dev
```

Create a `.env` file with:

```
VITE_MAPBOX_TOKEN=<your Mapbox public token>
VITE_API_KEY=<your Google Places API key>
```

Other scripts: `npm run build` (type-check and build).
