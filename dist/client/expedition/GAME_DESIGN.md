# BLACKTHORN — The Extraction Files

## Playable browser design
Single-player first-person extraction survival horror. Five sequential contracts, four randomized entity archetypes, three connected areas per contract. The prior five-chapter story campaign remains linked from the menu with its existing save data.

## Consolidated mission structure
The two proposed map lists are combined into five contracts rather than dropping locations.

| Contract | Connected areas | Signature hazard |
|---|---|---|
| 1. Blackwood Manor | Manor & garage; wine cellar & breaker; abandoned mine (1890) | Every 90 seconds, power fails and one random interior door locks. Reset the cellar breaker. |
| 2. St. Jude’s Asylum | Ward C; morgue; flooded courtyard | Intercom replay of the player's recent footstep rhythm, false crying tones, muddy digging. |
| 3. Sunken Lighthouse | Dockhouse; keeper’s rooms; lantern gallery | Every 15 seconds, four seconds of light freeze the entity. Ground-floor water rises, increasing noise and slowing movement. |
| 4. Pinecrest Radio Tower | Relay station; vault service floor; chained vault | Ten seconds of interference per 32-second storm cycle disrupt tools and flicker the flashlight. Three areas supply the vault expedition. |
| 5. Burned Church | Van wreck & nave; catacombs; forgotten altar | Mandatory Pure Instinct. No electronic tools, objective HUD, detector, hints, upgrades or revives. |

## Core loop
1. Select a contract and Investigation or Pure Instinct mode. Normal mode has three tool slots selected from six equipment types.
2. Search side rooms for a hammer, food, water, matches and lamp. Hammer/crowbar/pickaxe breaches stair barricades in three hits; upgraded hammer needs one.
3. Find the shovel on the middle floor. Locate disturbed soil in a rear corner. Hold mouse or Space for ten seconds to dig. Hunger and courtyard mud slow progress. Noise attracts pursuit.
4. Strike the box chains three times. Opening starts Bloodlust after a three-second warning. Choose half or all of the 800-gold stash. A separate hidden vein yields 300 gold after three hammer/pickaxe strikes.
5. Identify the entity in the notebook from tools or behavior. Assemble an improvised banishment at the deepest altar.
6. Return to the entry extraction point. Gold is banked only on extraction. Correct identification, successful ritual and at least 100 gold unlock the next contract. Early evacuation banks gold without progression.

## Equipment and inventory UI
Normal HUD: mission/area upper left; unbanked gold and weight upper right; health/stamina/composure/hunger lower left; selected tool/readout lower right; notebook, inventory, tool and hint controls along the bottom. Pure Instinct hides all objective/evidence meters; a minimal interaction cue and physical notebook remain.

The satchel shows three active slots, scavenged items, quantities, consumable buttons and bag weight. Notebook shows collected wall notes, editable player observations, entity encyclopedia and identity selection. The hideout shop shows extracted gold, XP, upgrade effects, costs and ownership. End-of-run screen shows gold, points, identity and ritual outcome.

| Tool | Evidence/use |
|---|---|
| EMF reader | EMF 5 near the entity's cold room |
| Spirit Box | Spirit voice; requires light off |
| UV lamp | UV prints; rendered finger marks |
| Thermometer | Freezing or normal reading |
| Writing book | Place near cold room, wait ten seconds, return |
| Video camera | Deploy, return to van and watch a live rendered remote view; orbs can confirm evidence |

Tools can be dropped and recovered or exchanged at the van. Storms suppress electronic readings. Physical breath, tracks, thrown objects and glass remain observable.

## Entities and rituals
| Entity | Behavior | Evidence | Improvised ritual |
|---|---|---|---|
| Wraith | No wet tracks; faster near lighter/oil-lamp flame | EMF 5, Freezing, Spirit voice | Oil, matches, antique silver |
| Poltergeist | Throws objects between hunts | Spirit voice, UV prints, Writing | Salt circle around cursed toy |
| Shade | Stops while watched; rushes silently when unseen | EMF 5, Writing, Orbs | Three candles and matches |
| Banshee | Glass breaks on room entry; ignores flashlight slowdown | UV prints, Freezing, Orbs | Hammer, silver, cursed mirror |

Normal roaming is nonlethal. Hunts have a three-second warning and fatal contact. Low composure, noise and elapsed time provoke hunts. Grid routing navigates connected room openings; an incorporeal entity can pass doors. Breaking visual contact and hiding quietly with the light off for 25 seconds ends pursuit, unless the entity saw the player enter cover.

## Supplies and risk
Food/bread restore hunger and stamina; water restores stamina; bandages treat glass cuts. Ghost contact cannot be healed. Oil refuels lighter/lantern; salt slows an entity near the pouch for three seconds. Low hunger introduces camera shake and halves digging speed. Fuel drains while the lighter or oil lamp is lit.

Gold weight reduces movement by `0.25 * min(1, gold/capacity)`, capacity 800 or 1600 with backpack. A normal revive keeps inventory but loses half unbanked gold. Hardcore has no revives.

## Economy and score
| Upgrade | Cost | Effect |
|---|---:|---|
| Reinforced hammer | 450 | One-hit breaching and box chains |
| Heavy backpack | 600 | Double weight capacity |
| Thermos & rations | 300 | Extra starting food/water, half hunger drain |
| Detector compass | 400 | Needle warning within five metres of a buried box |

Score: recovered gold +1500 for banishment +500 for correct identity +500 deathless −50 per hint −250 per death, floored at zero. Pure Instinct multiplies score by 1.5. Best score is saved per contract; each extraction settles once. Replaying a new expedition can earn more gold.

## Controls
WASD move; mouse/arrows look; E interact; Shift run; C/Ctrl crouch; Q lean; F light; L lamp; 1–3 slot; R tool; G drop; J notebook; I inventory; B bandage; X salt; H hint; Esc/P pause; hold left mouse or Space to dig. Touch movement/interact/dig controls are included; desktop is recommended.

## Persistence and implementation
Browser local storage holds the profile and periodic expedition checkpoint, including death state, inventory, collected objects, boxes and rituals. This is local-device saving, not cloud synchronization. Pure Instinct never receives purchased upgrades. Existing story-mode saves use a separate key.

`core.js`: deterministic mechanics and economy. `world.js`: procedural maps, collision bounds, grid route search. `main.js`: interactions, HUD, notebook, equipment, entity simulation and render loop. `audio.js`: synthesized footsteps, spatial stereo effects, glass and growls, plus optional browser speech. `../software.js`: fallback perspective renderer.

## Verification and scope
Automated tests cover extraction, loot caps, weights, purchasing, all five unlocks, rituals, environment cycles, entity traits, salt, death/revival and route accessibility across all 15 areas. Browser checks cover menu, loadout, game entry, inventory and interaction. Graphics are stylized procedural 3D; software fallback is simpler and slower. A full GPU playthrough, production asset polish, co-op, native Steam builds, NavMesh tooling, and external leaderboards are outside this browser prototype. The supplied board-game illustrations are references, not copied game assets.
