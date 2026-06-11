Cute Pomodoro App

Quick start (Vite)

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Build and preview production bundle:

```bash
npm run build
npm run preview
```

Features

- 25-minute pomodoro timer
- Start, Pause/Play toggle, Reset, Stop
- Theme selection using provided cute images (click a thumbnail)

Notes

- This project was converted to a Vite + React setup. Your image files are referenced from the project root (they currently live next to `index.html`). For a production build, move them into a `public/` folder if you want them copied as-is.

Move images into `public/`

Run the provided script to move your cute images into `public/` so Vite serves them at the web root:

```bash
npm run move-images
```

After running that, start the dev server with `npm run dev`.
