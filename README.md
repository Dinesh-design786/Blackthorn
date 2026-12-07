# Blackthorn — Extraction

**[Play Blackthorn in your browser](https://blackthorn.alian786alian.workers.dev/)**

![Blackthorn cover art showing a cabin in a moonlit forest](dist/assets/blackthorn-cover.webp)

You hear your own footsteps at the far end of an empty hospital corridor. In St. Jude’s Asylum, the intercom can replay the rhythm you just walked. Stop and listen before you follow it.

Blackthorn is a single-player, first-person survival horror game for the browser. Explore five haunted properties, identify the entity inside each one, and bring cursed gold back to your van. Opening a Demon Box starts a hunt. Taking the whole stash can slow your escape by up to 25%.

[Run the game](#run-the-game) · [Explore the five contracts](#the-five-contracts) · [Read the field manual](dist/expedition/GAME_DESIGN.md) · [Deploy your own copy](https://deploy.workers.cloudflare.com/?url=https://github.com/Dinesh-design786/Blackthorn)

## Run the game

You need Git, Python 3, and a browser. The game assets ship with the repository, so you can play locally without an API key or a JavaScript build step.

```sh
git clone https://github.com/Dinesh-design786/Blackthorn.git
cd Blackthorn
```

On Windows, run `py -m http.server 8000 --directory dist`. On macOS or Linux, run `python3 -m http.server 8000 --directory dist`. Open **[http://localhost:8000](https://blackthorn.alian786alian.workers.dev/)
** and choose **Begin expedition**. Keep the terminal open while you play. Press Ctrl+C there to stop the server.

For your first run, choose **Guided Investigation** at Blackwood Manor. Headphones help you hear the difference between footsteps, digging, and a sound coming through a speaker. Volume and **Gentle Scares** are in Settings. The main menu also links to the original five-chapter story campaign.

## Your first expedition

1. **Choose your equipment at the van.** Guided Investigation gives you three tool slots. Use the notebook to compare evidence as you explore.
2. **Learn the route back.** Look for a hammer and supplies before going downstairs. At an interior door, watch the hanging brass bell until it settles, then interact with the latch. Rushing it makes a sound and dims the lights.
3. **Listen beneath the floor.** Find a shovel and disturbed earth. Digging takes about ten seconds under favorable conditions. The noise can draw the ghost closer.
4. **Decide how much to carry.** Break the box’s chains with three hammer strikes. Once the lid opens, the ghost hunts. Take half if you need speed, or risk carrying the full haul.
5. **Finish the contract.** Identify and banish the entity, then return to the van with at least **100 gold** to unlock the next location. You can evacuate early to bank gold and try the contract again.

## The five contracts

| Location | What changes how you play |
| --- | --- |
| **Blackwood Manor** | A power failure locks an interior door. Remember the route to the wine-cellar breaker before the lights go out. |
| **St. Jude’s Asylum** | Speakers replay footsteps and false cries. Listen for the relay click before trusting what you hear. |
| **The Sunken Lighthouse** | The beam sweeps every 15 seconds and briefly freezes the ghost. Time your crossing while rising water makes your steps louder. |
| **Pinecrest Radio Tower** | Storm interference disrupts electronic readings and your flashlight. Watch the room for physical signs. |
| **The Burned Church** | The finale requires Pure Instinct. Take a lighter and notebook into the catacombs and identify the ghost by its habits. |

## Two ways to investigate

**Guided Investigation** offers electronic tools, an objective display, hints, and three revives. Use it to learn the rooms and experiment with evidence.

**Pure Instinct** removes electronic tools, objective clues, and revives. Wall notes, moving objects, and the ghost’s reaction to your light or gaze become your evidence. A successful score receives a 1.5× multiplier.

There are four possible entities. A Wraith reacts to a lit flame, a Poltergeist throws objects, a Shade changes its behavior when watched, and a Banshee breaks glass. The field manual explains the evidence and banishment materials if you want the full solution.

## Gold, food, and the hideout

A lunch tin can turn up in a different room on your next expedition. Search it and eat the ration from your satchel when hunger starts to slow your digging. On the deepest floor, three gold seams offer 300 unbanked gold apiece. Each exhausted seam can trigger another hunt.

Spend extracted gold at the hideout on a reinforced hammer, a larger backpack, rations, or a detector compass. The brass finish is a cosmetic purchase made with earned gold. Progress and expedition saves stay in the browser you played in.

## Desktop controls

| Action | Control |
| --- | --- |
| Move and look | W, A, S, D and mouse |
| Sprint or crouch | Shift or C |
| Interact with a nearby object | E |
| Toggle light | F |
| Use investigation tool | R |
| Open notebook or satchel | J or I |
| Request a hint in Guided Investigation | H |

## How the project fits together

| Path | Purpose |
| --- | --- |
| [Expedition code](dist/expedition/) | Game rules, ghost behavior, 3D rooms, audio, and interface |
| [Blender art scripts](art/) | Source for the ore wagon and hanging witness bell |
| [Game assets](dist/assets/) | Models, textures, and cover artwork |
| [Original campaign](dist/story-mode.html) | Entry point for story mode |
| [Hosted client](dist/client/) | Browser files served by the Cloudflare configuration |
| [Server](dist/server/) and [database migrations](drizzle/) | Shared page-open and unique-browser counts |
| [Tests](tests/) | Gameplay, route accessibility, progression, and integrated expedition checks |

The game uses JavaScript and Three.js, with a software rendering fallback. To test a client change locally, serve `dist/`. When preparing a hosted release, sync changed browser files into `dist/client/` as well.

### Run the checks

From the repository root, use Node.js to run:

```sh
node tests/gameplay.test.mjs
node tests/extraction.test.mjs
node tests/world.test.mjs
node tests/expedition-integration.test.mjs
```

### Host a copy

The [Cloudflare deployment configuration](wrangler.jsonc) serves the game and binds a D1 database for the visitor counter. The [deployment script](package.json) applies the database migrations before publishing the Worker. A local Python server runs the playable client only, so the shared counter shows as unavailable there. [Deploy to your Cloudflare account](https://deploy.workers.cloudflare.com/?url=https://github.com/Dinesh-design786/Blackthorn)

## Playtest feedback

If a scare works particularly well, tell us **where you were, what you noticed, and what you did next**. For a bug, include the contract, play mode, browser, steps to reproduce, and what you expected. [Open an issue](https://github.com/Dinesh-design786/Blackthorn/issues)

If you enjoyed the game or found its code useful, a GitHub star helps other players and developers discover it.

Texture sources are listed in the [asset credits](dist/assets/textures/CREDITS.txt). The bundled Three.js distribution includes its license in the [vendor directory](dist/vendor/).
