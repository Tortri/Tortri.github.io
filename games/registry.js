// All games available in Game Night. To add a game:
//   1. create games/<id>/rules.js (pure logic, default export like bankroll/rules.js) and games/<id>/ui.js
//   2. import it here and add it to the list
// The backend imports this same file, so pushing it redeploys the server with the new game.
import bankroll from './bankroll/rules.js';
import yaniv from './yaniv/rules.js';
import chinchon from './chinchon/rules.js';
import poker from './poker/rules.js';
import hexland from './hexland/rules.js';
import chess from './chess/rules.js';
import ludo from './ludo/rules.js';
import battleships from './battleships/rules.js';

export const GAME_LIST = [bankroll, hexland, chess, ludo, battleships, yaniv, chinchon, poker];
export const GAMES = Object.fromEntries(GAME_LIST.map(g => [g.id, g]));
