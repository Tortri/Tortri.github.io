// World Tycoon — board and card data. Pure data: imported by the rules (browser + server) and the board UI.

export const GROUPS = {
  brown:     { color: '#A0613A', house: 50 },
  sky:       { color: '#5CCFF5', house: 50 },
  pink:      { color: '#FF6FB5', house: 100 },
  orange:    { color: '#FF9F1C', house: 100 },
  red:       { color: '#FF4D4D', house: 150 },
  yellow:    { color: '#FFD23F', house: 150 },
  green:     { color: '#26C467', house: 200 },
  navy:      { color: '#3A5BFF', house: 200 },
  airport:   { color: '#8A93B8' },
  utility:   { color: '#B9C2DE' },
};

const city = (name, short, flag, group, price, rent) => ({ type: 'city', name, short, flag, group, price, rent });
const airport = (name, short) => ({ type: 'airport', name, short, flag: '✈️', group: 'airport', price: 200 });
const utility = (name, short, flag) => ({ type: 'utility', name, short, flag, group: 'utility', price: 150 });

// 40 spaces, clockwise from GO.
export const BOARD = [
  { type: 'go', name: 'GO', short: 'GO', flag: '🏁' },
  city('Málaga', 'Málaga', '🇪🇸', 'brown', 60, [2, 10, 30, 90, 160, 250]),
  { type: 'post', name: 'Postcard', short: 'Postcard', flag: '💌' },
  city('Porto', 'Porto', '🇵🇹', 'brown', 60, [4, 20, 60, 180, 320, 450]),
  { type: 'tax', name: 'Travel Tax', short: 'Tax', flag: '🧾', amount: 200 },
  airport('Heathrow Airport', 'Heathrow'),
  city('Reykjavík', 'Reykjavík', '🇮🇸', 'sky', 100, [6, 30, 90, 270, 400, 550]),
  { type: 'trip', name: 'Lucky Trip', short: 'Lucky', flag: '🎲' },
  city('Havana', 'Havana', '🇨🇺', 'sky', 100, [6, 30, 90, 270, 400, 550]),
  city('Bangkok', 'Bangkok', '🇹🇭', 'sky', 120, [8, 40, 100, 300, 450, 600]),
  { type: 'jail', name: 'Customs', short: 'Customs', flag: '🛂' },
  city('Marrakesh', 'Marrakesh', '🇲🇦', 'pink', 140, [10, 50, 150, 450, 625, 750]),
  utility('Power Grid', 'Power', '⚡'),
  city('Lima', 'Lima', '🇵🇪', 'pink', 140, [10, 50, 150, 450, 625, 750]),
  city('Prague', 'Prague', '🇨🇿', 'pink', 160, [12, 60, 180, 500, 700, 900]),
  airport('Changi Airport', 'Changi'),
  city('Vancouver', 'Vancouver', '🇨🇦', 'orange', 180, [14, 70, 200, 550, 750, 950]),
  { type: 'post', name: 'Postcard', short: 'Postcard', flag: '💌' },
  city('Buenos Aires', 'B. Aires', '🇦🇷', 'orange', 180, [14, 70, 200, 550, 750, 950]),
  city('Mexico City', 'Mexico', '🇲🇽', 'orange', 200, [16, 80, 220, 600, 800, 1000]),
  { type: 'beach', name: 'Beach Break', short: 'Beach', flag: '🏖️' },
  city('Istanbul', 'Istanbul', '🇹🇷', 'red', 220, [18, 90, 250, 700, 875, 1050]),
  { type: 'trip', name: 'Lucky Trip', short: 'Lucky', flag: '🎲' },
  city('Cape Town', 'Cape Town', '🇿🇦', 'red', 220, [18, 90, 250, 700, 875, 1050]),
  city('Rio de Janeiro', 'Rio', '🇧🇷', 'red', 240, [20, 100, 300, 750, 925, 1100]),
  airport('JFK Airport', 'JFK'),
  city('Seoul', 'Seoul', '🇰🇷', 'yellow', 260, [22, 110, 330, 800, 975, 1150]),
  city('Rome', 'Rome', '🇮🇹', 'yellow', 260, [22, 110, 330, 800, 975, 1150]),
  utility('Water Works', 'Water', '💧'),
  city('Sydney', 'Sydney', '🇦🇺', 'yellow', 280, [24, 120, 360, 850, 1025, 1200]),
  { type: 'gotojail', name: 'Go to Customs', short: 'To Customs', flag: '👮' },
  city('Berlin', 'Berlin', '🇩🇪', 'green', 300, [26, 130, 390, 900, 1100, 1275]),
  city('Singapore', 'Singapore', '🇸🇬', 'green', 300, [26, 130, 390, 900, 1100, 1275]),
  { type: 'post', name: 'Postcard', short: 'Postcard', flag: '💌' },
  city('Paris', 'Paris', '🇫🇷', 'green', 320, [28, 150, 450, 1000, 1200, 1400]),
  airport('Barajas Airport', 'Barajas'),
  { type: 'trip', name: 'Lucky Trip', short: 'Lucky', flag: '🎲' },
  city('Tokyo', 'Tokyo', '🇯🇵', 'navy', 350, [35, 175, 500, 1100, 1300, 1500]),
  { type: 'tax', name: 'Luxury Tax', short: 'Luxury', flag: '💎', amount: 100 },
  city('New York', 'New York', '🇺🇸', 'navy', 400, [50, 200, 600, 1400, 1700, 2000]),
];

export const AIRPORT_RENT = [0, 25, 50, 100, 200];
export const JAIL_POS = 10;
export const JAIL_FINE = 50;

// Card actions: [kind, ...args]
export const CARDS = {
  // Lucky Trip
  t1:  { deck: 'trip', text: 'Fly back to GO and collect your salary.', a: ['goto', 0] },
  t2:  { deck: 'trip', text: 'Business class to New York!', a: ['goto', 39] },
  t3:  { deck: 'trip', text: 'Carnival time: fly to Rio de Janeiro. Collect your salary if you pass GO.', a: ['goto', 24] },
  t4:  { deck: 'trip', text: 'Spice market run: travel to Marrakesh. Collect your salary if you pass GO.', a: ['goto', 11] },
  t5:  { deck: 'trip', text: 'Head to the nearest airport. If someone owns it, pay them double.', a: ['airport'] },
  t6:  { deck: 'trip', text: 'Head to the nearest airport. If someone owns it, pay them double.', a: ['airport'] },
  t7:  { deck: 'trip', text: 'Head to the nearest utility. If someone owns it, pay them 10× your dice.', a: ['utility'] },
  t8:  { deck: 'trip', text: 'Your travel vlog went viral. Collect $50.', a: ['gain', 50] },
  t9:  { deck: 'trip', text: 'Customs pass: leave Customs for free. Keep it until you need it.', a: ['pass'] },
  t10: { deck: 'trip', text: 'Wrong bus! Go back 3 spaces.', a: ['back', 3] },
  t11: { deck: 'trip', text: 'Caught with undeclared cheese. Go straight to Customs.', a: ['jail'] },
  t12: { deck: 'trip', text: 'Your hotels need a makeover: pay $25 per house and $100 per hotel.', a: ['repairs', 25, 100] },
  t13: { deck: 'trip', text: 'Taxi driver got a speeding ticket on your watch. Pay $15.', a: ['pay', 15] },
  t14: { deck: 'trip', text: 'Catch a flight from Heathrow. Collect your salary if you pass GO.', a: ['goto', 5] },
  t15: { deck: 'trip', text: 'You are the tour guide today. Pay every player $50.', a: ['payEach', 50] },
  t16: { deck: 'trip', text: 'Your hotel points finally paid out. Collect $150.', a: ['gain', 150] },
  // Postcard
  p1:  { deck: 'post', text: 'Fly back to GO and collect your salary.', a: ['goto', 0] },
  p2:  { deck: 'post', text: 'The exchange office mixed up the rate in your favour. Collect $200.', a: ['gain', 200] },
  p3:  { deck: 'post', text: 'Lost luggage fee. Pay $50.', a: ['pay', 50] },
  p4:  { deck: 'post', text: 'You sold your souvenirs. Collect $50.', a: ['gain', 50] },
  p5:  { deck: 'post', text: 'Customs pass: leave Customs for free. Keep it until you need it.', a: ['pass'] },
  p6:  { deck: 'post', text: 'Your passport expired. Go straight to Customs.', a: ['jail'] },
  p7:  { deck: 'post', text: 'Holiday savings matured. Collect $100.', a: ['gain', 100] },
  p8:  { deck: 'post', text: 'Tax-free shopping refund. Collect $20.', a: ['gain', 20] },
  p9:  { deck: 'post', text: 'It’s your birthday! Collect $10 from every player.', a: ['collectEach', 10] },
  p10: { deck: 'post', text: 'Travel insurance pays out. Collect $100.', a: ['gain', 100] },
  p11: { deck: 'post', text: 'Your flight got cancelled. Pay $100 for a new ticket.', a: ['pay', 100] },
  p12: { deck: 'post', text: 'Surf lessons in Sydney. Pay $50.', a: ['pay', 50] },
  p13: { deck: 'post', text: 'You translated a menu for a café. Collect $25.', a: ['gain', 25] },
  p14: { deck: 'post', text: 'Storm season: pay $40 per house and $115 per hotel.', a: ['repairs', 40, 115] },
  p15: { deck: 'post', text: 'Your sunset photo won a contest. Collect $10.', a: ['gain', 10] },
  p16: { deck: 'post', text: 'A pen pal left you $100.', a: ['gain', 100] },
};
