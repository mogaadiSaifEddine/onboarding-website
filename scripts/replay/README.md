# Session replay demo clip (`public/media/replay.webm`)

A real recording, not an animation:

1. `record.js` opens `app.html` (a sample Acme app with a real bug: the export API answers 500,
   the code then throws and the button stays dead) and starts the app's own recorder,
   `sdk/replay.ts` from user-guider, bundled unchanged with esbuild, masking "medium".
   Playwright moves the mouse, types and clicks; the recorder's uploads are saved to `events.json`.
2. `film.js` plays `events.json` with rrweb's Replayer inside `player.html`, a copy of the
   dashboard's replay player (same marker rules as `player.tsx`), and films it at 1100×700.
3. ffmpeg trims to VP9 webm; the poster is a frame at 11.6 s.

Needs `rrweb@2.2.2`, `@rrweb/record@2.2.2` and `esbuild` next to the scripts, plus Playwright.
