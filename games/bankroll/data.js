// Bankroll — board and card data (shared by the rules, the server and the board UI).
// 28 spaces: 4 corners, and on each side a street of 2, one infrastructure space, and a street of 3.

export const GROUPS = {
  brown:  { color: '#A0613A', house: 50 },
  sky:    { color: '#5CCFF5', house: 50 },
  pink:   { color: '#FF6FB5', house: 100 },
  orange: { color: '#FF9F1C', house: 100 },
  red:    { color: '#FF4D4D', house: 150 },
  yellow: { color: '#FFD23F', house: 150 },
  green:  { color: '#26C467', house: 200 },
  navy:   { color: '#3A5BFF', house: 200 },
  infra:  { color: '#9AA3C7' },
};

const city = (name, flag, group, price, rent) => ({ type: 'city', name, short: name, flag, group, price, rent });
const infra = (name, flag) => ({ type: 'infra', name, short: name, flag, group: 'infra', price: 200 });

export const BOARD = [
  { type: 'start', name: 'Start', short: 'Start', flag: '🏁' },
  city('Málaga', '🇪🇸', 'brown', 60, [2, 10, 30, 90, 160, 250]),
  city('Porto', '🇵🇹', 'brown', 60, [4, 20, 60, 180, 320, 450]),
  infra('Airport', '✈️'),
  city('Havana', '🇨🇺', 'sky', 100, [6, 30, 90, 270, 400, 550]),
  city('Lima', '🇵🇪', 'sky', 100, [6, 30, 90, 270, 400, 550]),
  city('Prague', '🇨🇿', 'sky', 120, [8, 40, 100, 300, 450, 600]),
  { type: 'surprise', name: 'Surprise', short: 'Surprise', flag: '🎁' },
  city('Hanoi', '🇻🇳', 'pink', 140, [10, 50, 150, 450, 625, 750]),
  city('Dublin', '🇮🇪', 'pink', 160, [12, 60, 180, 500, 700, 900]),
  infra('Power', '⚡'),
  city('Mexico', '🇲🇽', 'orange', 180, [14, 70, 200, 550, 750, 950]),
  city('Rio', '🇧🇷', 'orange', 180, [14, 70, 200, 550, 750, 950]),
  city('Cairo', '🇪🇬', 'orange', 200, [16, 80, 220, 600, 800, 1000]),
  { type: 'jail', name: 'Jail', short: 'Jail', flag: '🔒' },
  city('Seoul', '🇰🇷', 'red', 220, [18, 90, 250, 700, 875, 1050]),
  city('Rome', '🇮🇹', 'red', 240, [20, 100, 300, 750, 925, 1100]),
  infra('Docks', '⚓'),
  city('Sydney', '🇦🇺', 'yellow', 260, [22, 110, 330, 800, 975, 1150]),
  city('Berlin', '🇩🇪', 'yellow', 260, [22, 110, 330, 800, 975, 1150]),
  city('Oslo', '🇳🇴', 'yellow', 280, [24, 120, 360, 850, 1025, 1200]),
  { type: 'auction', name: 'Auction', short: 'Auction', flag: '🔨' },
  city('Dubai', '🇦🇪', 'green', 300, [26, 130, 390, 900, 1100, 1275]),
  city('Paris', '🇫🇷', 'green', 320, [28, 150, 450, 1000, 1200, 1400]),
  infra('Water', '💧'),
  city('London', '🇬🇧', 'navy', 350, [35, 175, 500, 1100, 1300, 1500]),
  city('Tokyo', '🇯🇵', 'navy', 350, [35, 175, 500, 1100, 1300, 1500]),
  city('New York', '🇺🇸', 'navy', 400, [50, 200, 600, 1400, 1700, 2000]),
];

export const INFRA_RENT = [0, 25, 50, 100, 200]; // by how many infrastructure spaces the owner has
export const JAIL_POS = 14;
export const JAIL_FINE = 50;

// Surprise cards: [kind, ...args]
export const CARDS = [
  { text: 'The exchange office paid you double. Collect $200.', a: ['gain', 200] },
  { text: 'Your travel vlog went viral. Collect $100.', a: ['gain', 100] },
  { text: 'You sold your souvenirs. Collect $50.', a: ['gain', 50] },
  { text: 'Your hotel points paid out. Collect $150.', a: ['gain', 150] },
  { text: 'Lost luggage fee. Pay $50.', a: ['pay', 50] },
  { text: 'Your flight got cancelled. Pay $100.', a: ['pay', 100] },
  { text: 'Back to Start! Collect your salary.', a: ['goto', 0] },
  { text: 'Caught with undeclared cheese. Go to Jail.', a: ['jail'] },
  { text: 'Shortcut! Move forward 3 spaces.', a: ['forward', 3] },
  { text: 'Wrong bus! Go back 2 spaces.', a: ['back', 2] },
  { text: 'It’s your birthday! Collect $20 from every player.', a: ['collectEach', 20] },
  { text: 'You’re the tour guide today. Pay every player $25.', a: ['payEach', 25] },
  { text: 'Storm season: pay $25 per house and $100 per hotel.', a: ['repairs', 25, 100] },
  { text: 'A pen pal left you $100.', a: ['gain', 100] },
];
