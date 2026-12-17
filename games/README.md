# Game Night (`/games`)

Family board games, live on the phone. Static frontend here (GitHub Pages), backend in `../games-backend`
(Cloudflare Worker + Durable Objects, deployed by `.github/workflows/games-backend.yml`).

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Page shell |
| `core/app.js` | Sign-in, lobby (rooms), waiting room, admin panel, live room connection |
| `core/dice.js` | Reusable 3D dice: `new Dice(el, {count, size})`, `await dice.roll([3, 5])` |
| `core/sound.js` | Synthesised sounds: `sound.play('coin')` (tap, pop, dice, step, coin, pay, buy, card, jail, build, turn, win, bad, whoosh, gavel, bankrupt, join) |
| `core/fx.js` | Toasts, banners, floating numbers, confetti, bottom sheets, haptics |
| `core/settings.js` | Renders a game's settings list as a form |
| `registry.js` | The list of games (shared with the backend) |
| `avatars.js` | Avatar choices (shared with the backend) |
| `tycoon/` | World Tycoon: `data.js` (board/cards), `rules.js` (pure logic), `ui.js` + `ui.css` (board) |

## Adding a game

1. `games/<id>/rules.js` — pure JS, no DOM (it also runs on the server). Default export:
   ```js
   export default {
     id, name, emoji, blurb, minPlayers, maxPlayers, defaultPlayers,
     settings: [{ key, label, type: 'choice' | 'toggle', default, options?, hint? }],
     defaultSettings(),
     setup(players /* [{name, avatar}] */, settings, rng) → state,
     move(state, seat, move, rng) → { state, events },   // throw an Error with .user = true for rule errors
     waitingFor(state) → [seats],                        // who has to act (drives "Your move!" badges)
     view(state) → what clients may see,                  // optional, hide secrets
     summary(state) → 'Round 3',                          // optional, shown in the lobby
     resignMove,                                          // optional, lets the admin take a player out
     ui: './<id>/ui.js',
   };
   ```
   The game is over when `state.over` is set.
2. `games/<id>/ui.js` — `export function mount(root, ctx)` returning `{ update(snapshot, events), destroy() }`
   (optional: `presence(online)`, `anchorFor(name)`, `menuItems()`). Send moves with `await ctx.send(move)`;
   shared pieces are in `ctx.kit` (`Dice`, `sound`, `fx`, `sheet`, `money`, `esc`).
3. Add one import line to `registry.js`. Pushing redeploys the backend automatically.

## Running locally

```
cd games-backend && npx wrangler dev --port 8787        # backend
python3 -m http.server 8000                             # from the repo root, then open http://localhost:8000/games/
```
