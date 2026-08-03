# The Archive

An interactive digital archive built with Next.js, React, TypeScript, and Framer Motion.

Visitors enter through a recovered group photograph. Clicking the photograph opens an old-computer desktop lobby that connects to the EZ Library, Gallery, web.exe, untitled.wav, notes.txt, who am i.jpg, and don't click experiences. The legacy archive and its administration pages remain available inside the project.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production check

```bash
npm run lint
npm run build
npm run start
```

## Main routes

- `/` — photographic entrance
- `/computer` — old-computer desktop lobby
- `/library` — EZ Library
- `/gallery` — Gallery
- `/admin` and `/gallery-admin` — administration pages
- `/legacy` — preserved legacy lobby
- `/web`, `/audio`, `/diary`, `/who-am-i`, `/dont-click` — additional lobby programs

The first audio program currently provides its local player interface without a bundled recording.
