// Sample data, game rules and small helpers.
import {
  MapPin, Waves, Coffee, ShoppingBasket, TreePine, SprayCan, Factory, Thermometer,
  Filter, Package, Ticket,
} from 'lucide-react';

export const STAGES = [
  { name: 'Tiny Oil Drop',        min: 0,    color: '#fcd34d', dark: '#d97706', size: 118 },
  { name: 'Grease Gremlin',       min: 100,  color: '#fbbf24', dark: '#b45309', size: 136 },
  { name: 'Fryer Fiend',          min: 250,  color: '#f59e0b', dark: '#9a3412', size: 154 },
  { name: 'Bio-Slime Buddy',      min: 500,  color: '#a3e635', dark: '#4d7c0f', size: 172 },
  { name: 'Eco-Fuel Golem',       min: 900,  color: '#34d399', dark: '#047857', size: 190 },
  { name: 'Biodiesel Leviathan',  min: 1500, color: '#10b981', dark: '#065f46', size: 208 },
];
export const stageOf = p => { let i = 0; STAGES.forEach((s, k) => { if (p >= s.min) i = k; }); return i; };

export const MOODS = [
  { min: 0, label: 'Hungry',   face: 'sad',   tip: 'Feed me some oil to start a streak!' },
  { min: 1, label: 'Content',  face: 'ok',    tip: 'A streak is brewing.' },
  { min: 3, label: 'Happy',    face: 'happy', tip: 'Loving the regular snacks!' },
  { min: 7, label: 'Ecstatic', face: 'wow',   tip: 'Unstoppable recycling energy!' },
];
export const moodOf = s => MOODS.reduce((m, x) => (s >= x.min ? x : m), MOODS[0]);

export const FACTS = [
  'One litre of used cooking oil can be refined into roughly 0.9 L of biodiesel.',
  'Biodiesel made from used cooking oil cuts lifecycle CO₂ emissions by around 80% compared with fossil diesel.',
  'Fatbergs form when cooled oil binds with wet wipes and food scraps inside sewer pipes.',
  'Oil poured into drains can reach rivers, where it forms a film that starves fish of oxygen.',
  'Used cooking oil can become soap through saponification: oil plus lye equals cleaner hands.',
  'Let oil cool fully before bottling it. Hot oil can warp plastic containers.',
  'Straining out crumbs keeps your oil from going rancid while you collect it.',
  'Some airlines already fly on sustainable aviation fuel made partly from used cooking oil.',
];
export const pick = a => a[Math.floor(Math.random() * a.length)];

export const LOCATIONS = [
  { id: 'gel', name: 'Gelugor Smart Kiosk', area: 'Gelugor', address: 'Jalan Sungai Dua, beside the community hall', km: 0.8, hours: '7:00 AM – 10:00 PM', open: true, cap: 42, x: 46, y: 58,
    types: ['Palm oil', 'Vegetable oil', 'Deep-fry oil'], path: 'Biodiesel', learn: 'Oil from this kiosk is pumped into a sealed tanker every Thursday and taken to a refinery in Prai, where it is filtered, de-watered and transesterified into B100 biodiesel for lorries.' },
  { id: 'bay', name: 'Bayan Lepas Eco Hub', area: 'Bayan Lepas', address: 'Persiaran Bayan Indah, ground floor car park', km: 2.6, hours: 'Open 24 hours', open: true, cap: 78, x: 30, y: 82,
    types: ['Vegetable oil', 'Deep-fry oil', 'Ghee'], path: 'Aviation fuel', learn: 'This hub supplies a pilot programme that blends treated cooking oil into sustainable aviation fuel. Every 10 L here offsets a short taxi run of a regional jet.' },
  { id: 'jel', name: 'Jelutong Market Kiosk', area: 'Jelutong', address: 'Jalan Jelutong, next to the wet market entrance', km: 3.4, hours: '6:00 AM – 8:00 PM', open: true, cap: 95, x: 62, y: 38,
    types: ['Palm oil', 'Deep-fry oil'], path: 'Soap', learn: 'Hawker oil from this market goes to a local social enterprise that turns it into laundry and dish soap, sold back at the market stalls.' },
  { id: 'air', name: 'Air Itam Community Centre', area: 'Air Itam', address: 'Jalan Air Itam, community centre lobby', km: 5.1, hours: '8:00 AM – 6:00 PM', open: false, cap: 20, x: 22, y: 34,
    types: ['Vegetable oil', 'Palm oil', 'Coconut oil'], path: 'Biodiesel', learn: 'Collected weekly and merged with Gelugor’s load before going to the Prai refinery. Coconut oil is accepted here as long as it is strained.' },
  { id: 'gt', name: 'George Town Heritage Kiosk', area: 'George Town', address: 'Lebuh Chulia, opposite the bus stop', km: 6.3, hours: '9:00 AM – 11:00 PM', open: true, cap: 55, x: 70, y: 14,
    types: ['Vegetable oil', 'Deep-fry oil', 'Sesame oil'], path: 'Bio-candles', learn: 'A slice of this kiosk’s oil becomes bio-candles for heritage-street festivals; the rest heads to biodiesel.' },
  { id: 'tt', name: 'Tanjung Tokong Mall Kiosk', area: 'Tanjung Tokong', address: 'Lower ground floor, near the supermarket', km: 8.9, hours: '10:00 AM – 10:00 PM', open: true, cap: 63, x: 44, y: 10,
    types: ['Vegetable oil', 'Palm oil'], path: 'Biodiesel', learn: 'The mall’s food court and shoppers share this kiosk. Its oil fuels the mall’s own backup generators after refining.' },
];

export const TIPS = {
  gel: 'Tip: a funnel and an old soy-sauce bottle make the tidiest oil container.',
  bay: 'Tip: keep your oil container in a cool cupboard, away from sunlight.',
  jel: 'Tip: never mix in water or soup; the kiosk sensor will grade it lower.',
  air: 'Tip: coconut oil solidifies when cool, so warm it slightly before pouring.',
  gt:  'Tip: strain through a cloth or coffee filter to remove crumbs.',
  tt:  'Tip: wipe greasy pans with paper before washing to keep oil out of drains.',
};

export const INITIAL_DONATIONS = [
  { id: 'd5', date: '2026-12-18', loc: 'gel', liters: 3.2, points: 79, grade: 'A' },
  { id: 'd4', date: '2026-12-17', loc: 'jel', liters: 2.5, points: 55, grade: 'B' },
  { id: 'd3', date: '2026-12-16', loc: 'gel', liters: 4.1, points: 97, grade: 'A' },
  { id: 'd2', date: '2026-12-15', loc: 'bay', liters: 2.8, points: 66, grade: 'A' },
  { id: 'd1', date: '2026-12-10', loc: 'gt',  liters: 3.0, points: 70, grade: 'A' },
];

export const PEOPLE = {
  neighborhood: [
    { name: 'Aina R.',     liters: 34.5, points: 812, hue: '#f472b6' },
    { name: 'Wei Jie T.',  liters: 29.0, points: 690, hue: '#60a5fa' },
    { name: 'Priya S.',    liters: 23.8, points: 540, hue: '#a78bfa' },
    { name: 'Hafiz M.',    liters: 20.1, points: 468, hue: '#fb923c' },
    { name: 'Mei Ling K.', liters: 16.4, points: 372, hue: '#2dd4bf' },
    { name: 'Arjun N.',    liters: 9.2,  points: 205, hue: '#facc15' },
    { name: 'Siti Z.',     liters: 4.0,  points: 88,  hue: '#f87171' },
  ],
  city: [
    { name: 'Kopitiam Lim',  liters: 140.2, points: 2980, hue: '#f97316' },
    { name: 'Nurul H.',      liters: 77.6,  points: 1720, hue: '#ec4899' },
    { name: 'Daniel L.',     liters: 58.3,  points: 1265, hue: '#3b82f6' },
    { name: 'Aina R.',       liters: 34.5,  points: 812,  hue: '#f472b6' },
    { name: 'Wei Jie T.',    liters: 29.0,  points: 690,  hue: '#60a5fa' },
    { name: 'Ravi K.',       liters: 27.1,  points: 610,  hue: '#22c55e' },
    { name: 'Priya S.',      liters: 23.8,  points: 540,  hue: '#a78bfa' },
    { name: 'Hafiz M.',      liters: 20.1,  points: 468,  hue: '#fb923c' },
    { name: 'Chong Y.',      liters: 12.9,  points: 301,  hue: '#14b8a6' },
  ],
};

export const REWARDS = [
  { id: 'kopi',   name: 'Free kopi or teh',          desc: 'Any size, at partner kopitiams.',        cost: 150, icon: Coffee,         tint: 'bg-amber-100 text-amber-700' },
  { id: 'jug',    name: 'Oil-collection jug',        desc: '2 L, with a built-in strainer.',           cost: 180, icon: Package,        tint: 'bg-sky-100 text-sky-700' },
  { id: 'soap',   name: 'Recycled-oil dish soap',    desc: '500 ml, made from kiosk oil.',           cost: 220, icon: SprayCan,       tint: 'bg-lime-100 text-lime-700' },
  { id: 'rm5',    name: 'RM5 grocery voucher',       desc: 'Valid at partner grocers.',              cost: 300, icon: ShoppingBasket, tint: 'bg-emerald-100 text-emerald-700' },
  { id: 'tree',   name: 'Plant a mangrove',          desc: 'Planted along the coast in your name.', cost: 400, icon: TreePine,       tint: 'bg-green-100 text-green-700' },
  { id: 'rm10',   name: 'RM10 grocery voucher',      desc: 'Valid at partner grocers.',              cost: 550, icon: Ticket,         tint: 'bg-orange-100 text-orange-700' },
];

export const QUIZ = [
  { q: 'What is the best way to get rid of used cooking oil?',
    a: ['Pour it down the sink with hot water', 'Cool, strain, bottle it and drop it at a kiosk', 'Flush it down the toilet', 'Pour it onto garden soil'], c: 1,
    why: 'Cooled, strained, sealed oil is clean feedstock for recyclers. Hot water only moves the clog further down the pipe.' },
  { q: 'What forms when fat and oil build up in sewers?',
    a: ['An oil reef', 'A grease geyser', 'A fatberg', 'A slime dam'], c: 2,
    why: 'Fatbergs are rock-hard masses of fat, wipes and debris. Some have weighed as much as a blue whale.' },
  { q: 'Recycled cooking oil can be turned into…',
    a: ['Biodiesel and soap', 'Fresh cooking oil for restaurants', 'Drinking water', 'Plastic bags'], c: 0,
    why: 'Refineries turn it into biodiesel and aviation fuel, and soap makers saponify it.' },
];

export const LEARN = [
  { id: 'drain', icon: Waves, tint: 'from-sky-400 to-cyan-500', title: 'Why not down the drain?', hook: 'Tap to see what happens underground.',
    back: ['Warm oil looks harmless but cools and hardens inside pipes.', 'It binds with wipes and food into fatbergs that block sewers.', 'Blockages cause overflows, foul smells and costly pipe repairs.', 'Oil that escapes coats rivers and suffocates aquatic life.'] },
  { id: 'fuel', icon: Factory, tint: 'from-amber-400 to-orange-500', title: 'From frying pan to fuel tank', hook: 'Tap to follow the oil’s journey.',
    back: ['Kiosk oil is collected and filtered to remove food bits and water.', 'Transesterification reacts it with methanol to make biodiesel.', 'The by-product, glycerine, is used in soaps and cosmetics.', 'Some oil skips the refinery and becomes soap directly.'] },
];
export const STEPS = [
  { icon: Thermometer, t: 'Cool it down', d: 'Leave the oil in the pan until it reaches room temperature, at least 1–2 hours.' },
  { icon: Filter,      t: 'Strain it',    d: 'Pour through a fine sieve, cloth or coffee filter to catch crumbs and batter.' },
  { icon: Package,     t: 'Store it sealed', d: 'Use a clean, dry bottle with a tight cap. Keep water and soup out.' },
  { icon: MapPin,      t: 'Drop it off',  d: 'Bring it to a Smart Kiosk once the bottle is full, and scan the QR to earn points.' },
];

export const IMPACT = { water: 1000, biodiesel: 0.9, co2: 2.4 };

export const DEFAULT = {
  authed: false, user: null, tab: 'home', lifetime: 455, spendable: 455, liters: 21.5, streak: 4,
  donations: INITIAL_DONATIONS, redeemed: [], quiz: null,
};


/* Helpers */
export const fmtDate = d => new Date(d + 'T12:00:00').toLocaleDateString('en-MY', { day: 'numeric', month: 'short', year: 'numeric' });
export const todayStr = () => { const n = new Date(); return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`; };
export const locById = id => LOCATIONS.find(l => l.id === id);
export const rankIn = (board, pts) => PEOPLE[board].filter(p => p.points > pts).length + 1;
export const makeCode = () => 'OM-' + Math.random().toString(36).slice(2, 6).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
