# BLACKTHORN — Extraction

A playable single-player browser extraction horror prototype. Five sequential missions combine manor/mine, asylum/morgue, lighthouse/dockhouse, radio tower/vault, and burned church/catacombs. Four entity behaviors, six investigation tools, Pure Instinct mode, scavenging, ten-second digging, three-hit chains, Bloodlust, gold weight, banishment, extraction and permanent hideout upgrades are implemented.

Serve `dist/` with a static server. No build step. Full design and controls: `dist/expedition/GAME_DESIGN.md`. The original campaign remains at `dist/story-mode.html`.

Checks:
- `node tests/extraction.test.mjs`
- `node tests/world.test.mjs`
- `node tests/gameplay.test.mjs`

Texture credits: `dist/assets/textures/CREDITS.txt`. Three.js license is retained in the vendor folder. Graphics are stylized, not photorealistic. Browser saves are local to the device. WebGL is recommended; a software fallback is included.
