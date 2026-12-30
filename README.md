# Tulsi Keswani portfolio

React (Vite), Three.js and Motion on the front, Express and MongoDB behind it.

## Run it

Needs Node 22+ and MongoDB running locally.

    npm install
    cp server/.env.example server/.env
    npm run dev

Open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Site and API with live reload |
| `npm run seed` | Copy projects from `shared/content.js` into MongoDB |
| `npm run inbox` | Print messages sent through the contact form |
| `npm test` | API tests (uses a separate `tulsi_portfolio_test` database) |
| `npm run build && npm start` | Production build, served by Express |

## Change the content

- Text, projects, links: `shared/content.js`. Run `npm run seed` after editing projects.
- Resume: replace `client/public/Tulsi_Keswani_Resume.pdf`.
- Certificates: `certifications` in `shared/content.js`, with previews in `client/public/certificates/`.
- Project screenshots: `client/public/work/`.
- Colours and fonts: the variables at the top of `client/src/styles.css`.
- 3D stack: `client/src/three/StackScene.jsx`. Artwork on each layer: `slabs.js`.

## Deploy

One Node web service is enough. Build: `npm install --include=dev && npm run build`. Start: `npm start`.
Set `MONGODB_URI` to a MongoDB Atlas connection string; the host sets `PORT`.
