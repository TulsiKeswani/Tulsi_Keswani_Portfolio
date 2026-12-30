# Tulsi Keswani portfolio

React (Vite), Three.js and Motion on the front, served by Express. All content lives in one file, so there is no database.

## Run it

Needs Node 22 to 24.

    npm install
    npm run dev

Open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Site and API with live reload |
| `npm test` | Server and content tests |
| `npm run build && npm start` | Production build, served by Express |

## Change the content

- Text, skills, projects, experience, certificates and links: `data/portfolio.json`.
- Resume: replace `client/public/Tulsi_Keswani_Resume.pdf`.
- Certificates: `certifications` in `data/portfolio.json`, with previews in `client/public/certificates/`.
- Project screenshots: `client/public/work/`.
- Colours and fonts: the variables at the top of `client/src/styles.css`.
- 3D stack: `client/src/three/StackScene.jsx`. Artwork on each layer: `slabs.js`.

## Deploy

One Node web service is enough. Build: `npm install --include=dev && npm run build`. Start: `npm start`.
The host sets `PORT`; nothing else is needed. Render redeploys on every push to `main`.

## Contact form

The form opens the visitor's email app with the message filled in. Files written on Render's free plan are
lost on restart, so messages are not stored on the server. The earlier MongoDB version is in commit `4c76001`.
