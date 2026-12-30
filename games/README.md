# Game Night (`/games`)

Family board games, live on the phone. Static frontend here (GitHub Pages), backend in `../games-backend`
(Cloudflare Worker + Durable Objects, deployed by `.github/workflows/games-backend.yml`).

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Page shell |
| `core/app.js` | Sign-in, lobby, waiting room (bots), admin panel, live rooms, solo games |
| `core/dice.js` | Reusable 3D dice: `new Dice(el, {count, size})`, `await dice.roll([3, 5])` |
| `core/cards.js` | Card faces (French + Spanish decks), backs, `flyCard()` animation |
| `core/cardtable.js` | Base screen for card games (opponents, felt, hand, dock, tabs) — extend it |
| `core/sound.js` | Synthesised sounds: `sound.play('coin')` |
| `core/fx.js` | Toasts, banners, floating numbers, confetti, bottom sheets, haptics |
| `core/settings.js` | Renders a game's settings list as a form |
| `shared/cards.js` | Pure deck helpers (shuffle, ranks/suits, subsets) used by rules |
| `registry.js` | Multiplayer games (shared with the backend) |
| `bankroll/`, `hexland/`, `chess/`, `ludo/`, `battleships/`, `yaniv/`, `chinchon/`, `poker/` | Each: `rules.js` (pure logic + bot) and `ui.js` |
| `solo/` | Offline single-player games (`registry.js`, `minesweeper.js`, `sudoku.js`) |

## Adding a multiplayer game

1. `games/<id>/rules.js` — pure JS, no DOM (it also runs on the server). Default export:
   ```js
   export default {
     id, name, emoji, blurb, minPlayers, maxPlayers, defaultPlayers,
     settings: [{ key, label, type: 'choice' | 'toggle', default, options?, hint? }],
     defaultSettings(),
     setup(players /* [{name, avatar, bot?}] */, settings, rng) → state,   // may set state.startEvents
     move(state, seat, move, rng) → { state, events },   // throw an Error with .user = true for rule errors
     waitingFor(state) → [seats],                        // who has to act (drives badges and bots)
     view(state, seat) → what that seat may see,          // hide other hands (seat -1 = spectator)
     viewEvents(events, seat) → events,                   // optional, hide private details in events
     bot(view, seat, level, rng) → move,                  // level: 'easy' | 'normal' | 'hard'
     botOptional(state) → [seats],                        // optional, bots that may act out of turn
     animTime(events) → ms,                               // optional, how long clients animate (bots wait)
     summary(state) → 'Round 3',                          // optional, shown in the lobby
     resignMove,                                          // lets players leave / the admin take them out
     ui: './<id>/ui.js',
   };
   ```
   The game is over when `state.over` is set (with `winner`).
2. `games/<id>/ui.js` — `export function mount(root, ctx)` returning `{ update(snapshot, events), destroy() }`.
   Card games: extend `CardTable` from `core/cardtable.js` (see `yaniv/ui.js`).
3. Add one import line to `registry.js` and the rules files to `PRECACHE` in `/sw.js`. Pushing redeploys the backend.

Test a new game's rules and bot with bot-vs-bot simulations before shipping.

## Adding a solo game

Create `solo/<id>.js` exporting `mount(root, kit) → { destroy }` (and optionally `bestText()`), add it to
`solo/registry.js` and to `PRECACHE` in `/sw.js`.

## Running locally

```
cd games-backend && npx wrangler dev --port 8787        # backend
python3 -m http.server 8000                             # from the repo root, then open http://localhost:8000/games/
```
