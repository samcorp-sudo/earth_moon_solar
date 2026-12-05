# Terra Sync / Earth Explorer

Explore Earth through an interactive globe and investigate real-world analog sites that help prepare for lunar and Martian exploration—all in your browser.

The project combines Three.js visualization, NASA-derived imagery and elevation data, planetary mission context, and a dedicated 3D terrain analysis workspace.

**[Explore earth.ethanplus.ai](https://earth.ethanplus.ai)** · [Run locally](#run-locally) · [Resources & credits](resources.html) · [Data & credits](CREDITS.md) · [MIT license](LICENSE)

![Interactive Earth with illuminated oceans, clouds, and terrain](docs/preview.png)

## Explore the experience

### Earth analog atlas

The home page presents an interactive Earth globe with nine field analog sites. Each pinned site connects Earth geography with a Moon or Mars target and explains the useful analogy, mission tests, and limitations.

- Rotate, zoom, and select analog locations.
- Compare the Earth site with a planetary surface reference.
- Read source-backed mission factors and comparison limits.
- Use desktop or mobile controls.
- Search page content and jump directly to matches.

### Analog 3D Lab

Open `/analog-3d.html` for an interactive terrain analysis workspace.

- Render a NASA-derived Earth elevation surface.
- Render the bundled NASA LRO/LOLA Moon elevation map.
- View the bundled Mars surface texture.
- Choose balanced, natural, or exaggerated relief.
- Toggle auto-rotation, grid, and wireframe modes.
- Upload GLB, GLTF, OBJ, STL, or PLY models.
- Inspect vertex count, triangle count, and model scale.
- Review soil/surface, nutrient, atmospheric gas, wind, and temperature context.
- Capture the current model view as a PNG.

Mars imagery in the Lab is a color surface reference, not a Mars elevation model. Local soil, nutrient, wind, and temperature measurements are not bundled and must come from verified field or station observations.

### Field guide and privacy

- `/guide.html` — tutorials for navigating the atlas, comparing analogs, and using the 3D Lab.
- `/privacy.html` — cookie, browser-storage, hosting-log, uploaded-model, and optional subscription information.

The application does not set or read cookies for analytics, advertising, or login. A temporary page-transition effect uses tab-scoped `sessionStorage`. Hosting providers may keep ordinary request logs. If email subscriptions are enabled, the configured HTTPS endpoint receives the submitted email and topic.

### Other pages

- `/about.html` — project purpose and controls.
- `/devs.html` — Tala Voyager 3 team and project principles.
- `/resources.html` — imagery, data, attribution, copyright, and license details.
- `/moon.html` and `/solar.html` — retained routes and legacy assets.

The star field uses the bundled HYG catalog. Desktop and phone layouts include labeled controls, touch interaction, and support for reduced-motion preferences.

## Run locally

You need **Node.js 22.12 or newer** and a modern browser with WebGL support.

```sh
git clone https://github.com/ethanplusai/earth-moon-solar.git
cd earth-moon-solar
npm ci
npm run dev
```

Open **http://localhost:5173**, or the address printed in your terminal if that port is occupied.

The explorer itself needs no accounts, API keys, or environment variables. All imagery and orbital data are bundled. Email subscriptions on the About page are optional and remain disabled until `VITE_SUBSCRIPTION_ENDPOINT` is configured.

### Controls

- **Earth:** drag to rotate and scroll or pinch to zoom.
- **Analog 3D Lab:** drag to orbit, scroll or pinch to zoom, and right-drag or two-finger controls to pan as supported.
- **On phones:** open the page navigation menu and use the responsive control panels.

## Build and deploy

```sh
npm run build
npm run preview
```

The production website is written to `dist/`. Serve that folder at the root of a domain on a static host. Keep `index.html`, the legacy redirect pages, and the bundled assets together. The app uses root-relative asset paths; hosting under a repository subpath requires adjusting those paths.

### Deploy on Render

This repository includes a `render.yaml` Blueprint for a Render Static Site. In Render, create a new Blueprint instance and connect this repository; Render will run `npm ci && npm run build` and publish `dist/` through its CDN. No start command or server-side runtime is required.

Choose **Static Site**, not **Web Service**, if setting it up manually: build command `npm ci && npm run build`, publish directory `dist`. A Web Service configured with `npm run dev` is not a production deployment: Vite binds to `127.0.0.1`, which Render's public port scanner cannot reach. That causes repeated “No open ports detected” scans and a deploy timeout even though the build succeeded. The build log's `npm audit` notice is unrelated to that timeout.

To enable email subscriptions, set the build-time environment variable `VITE_SUBSCRIPTION_ENDPOINT` to an HTTPS endpoint that accepts `POST` requests with JSON `{ "email": "…", "topic": "data-updates" }` and returns a successful HTTP status after accepting the request. The endpoint must manage subscriber consent and send notices when new data is published; configure CORS to allow the site origin. This public URL is bundled into the site, so do not put API keys or other secrets in it. Without a configured endpoint, the signup controls remain disabled.

## What the visualization represents

**Surfaces and lighting:** Earth imagery is a static composite, not live weather or observation data. Sunlight, cloud motion, terrain shading, and city brightness are adjusted for exploration.

**NASA data:** The project bundles NASA-derived Earth and Moon imagery/elevation and NASA/JPL orbital samples where noted. Planet imagery and terrain presets are visualization aids; they are not navigation products or live measurements.

**3D Lab measurements:** NASA elevation data drives the Earth and Moon relief views. Mars is shown with a color texture, not an elevation model. Uploaded geometry is not automatically associated with real soil chemistry or station weather. The environment panel separates general planetary context from local measurements that remain unavailable until verified source data is added.

The experience is intended for exploration and education, not navigation or precise observation. See [source credits](CREDITS.md) for imagery and asset details.

## Development

The project uses JavaScript modules, Three.js, and Vite. The published entry point is:

| File | Purpose |
| --- | --- |
| `src/main.js` | Earth views and controls |
| `src/scene.js` | Shared Earth rendering and lighting |
| `src/analog-data.js` | Analog-site coordinates, targets, mission factors, and limitations |
| `src/analog-3d.js` | Terrain generation, model upload, and 3D analysis tools |
| `src/analog-3d.css` | Responsive 3D Lab layout |
| `src/guide.js` | User tutorials for the atlas and 3D Lab |
| `src/privacy.js` | Privacy and cookie information |
| `src/devs.js` | Tala Voyager 3 team page |
| `src/resources.js` | Public resources, attribution, copyright, and license page |
| `public/` | Earth, Moon, Mars, analog-site, orbital, and star assets |

Run the unit checks with `npm test`. For browser checks, install Chromium and start the development server:

```sh
npx playwright install chromium
npm run dev
```

In another terminal:

```sh
npm run test:release
npm run test:stars
```

Tests cover Earth asset loading, legacy-route redirects, desktop and mobile controls, and star-field stability. Browser tests expect port 5173; set `TEST_URL` to use another address. Set `CHROMIUM_PATH` to select an existing Chromium executable.

Optional data preparation scripts live in `scripts/`. Python is not required to install or run the site. Contributions are welcome; include a clear description and, for visual changes, desktop and mobile screenshots.

## License and attribution

Original application code is **MIT licensed**, copyright © 2026 Ethan Rogers. You may use, modify, and redistribute it under the [MIT license](LICENSE); retain the copyright and license notice.

Third-party imagery and datasets retain their own terms. Solar System Scope textures are **CC BY 4.0**; the adapted HYG star dataset is **CC BY-SA 4.0**. The code license does not replace these asset licenses. See [CREDITS.md](CREDITS.md) for the complete attribution list and source links.
