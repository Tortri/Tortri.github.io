// All games available in Game Night. To add a game:
//   1. create games/<id>/rules.js (pure logic, default export like tycoon/rules.js) and games/<id>/ui.js
//   2. import it here and add it to the list
// The backend imports this same file, so pushing it redeploys the server with the new game.
import tycoon from './tycoon/rules.js';
import yaniv from './yaniv/rules.js';
import chinchon from './chinchon/rules.js';
import poker from './poker/rules.js';

export const GAME_LIST = [tycoon, yaniv, chinchon, poker];
export const GAMES = Object.fromEntries(GAME_LIST.map(g => [g.id, g]));
