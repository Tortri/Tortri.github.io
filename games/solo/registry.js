// Games on this device only (single player, or two people sharing one phone): no server, they work offline once the site has been opened.
// To add one: create solo/<id>.js exporting mount(root, kit) → { destroy } (and optionally bestText()),
// then add a line here.
export const SOLO = [
  { id: 'minesweeper', name: 'Minesweeper', emoji: '💣', blurb: 'Clear the field without hitting a mine.', module: './minesweeper.js' },
  { id: 'hockey', name: 'Table Hockey', emoji: '🏒', blurb: 'Air hockey for two on one phone, or against a bot.', module: './hockey.js' },
  { id: 'sudoku', name: 'Sudoku', emoji: '🔢', blurb: 'Fill the grid so every row, column and box has 1–9.', module: './sudoku.js' },
];
