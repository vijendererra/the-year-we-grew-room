# The Year We Grew Room

A fictional 2026 year-in-review about Mara and the neighborhood garden she helps grow. The React app opens on the finished story. Edit the seven moments, choose a color mood, and export a standalone HTML page or print it to PDF. Readers can open the seed tin to reveal a note and pick the memory they would relive. The public page stores no visitor responses.

## Run locally

```sh
npm install
npm run dev
```

The ready-to-share file is `the-year-we-grew-room.html`. Regenerate it from the React review component with `npm run export:share`. It works offline and includes the reader interaction.

Edits are saved in the browser's local storage. No story content is sent to a server.

For a public link, deploy the generated `dist` folder to a static web host. The standalone HTML export can also be shared as a file.
