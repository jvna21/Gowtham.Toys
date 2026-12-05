const STORAGE_KEY = 'gowtham_toys_catalog_v1';
const BOX_KEY = 'gowtham_toys_box_v1';
const WHATSAPP_NUMBER = '917981854272';

const DEFAULT_CATEGORIES = [
  'Notebooks & Diaries',
  'Cars & Bikes',
  'Musical & Pet Toys',
  'Bubbles & Action',
  'Cute Bags & Bottles',
  'Brain & Learning',
];

const DEFAULT_PRODUCTS = [
  {
    id: 'prod-cute-diaries',
    name: 'Kawaii Hardcover Diaries & Notebooks',
    category: 'Notebooks & Diaries',
    ageRange: '4+ Years',
    description:
      'Thick-ruled hardcover journals with adorable character covers, smooth cream pages, and sturdy binding—perfect for school notes, sketching, and secret journaling.',
    styles: [
      { id: 'style-sea-salt-brown', name: 'Sea Salt Dessert Bear', image: './products/image_32fb2283.png', price: 199, soldOut: false },
      { id: 'style-bear-cheesecake', name: 'Sea Salt Bear Cheesecake', image: './products/image_f8189bb4.png', price: 199, soldOut: false },
      { id: 'style-hello-cuties-lock', name: 'Hello Cuties Lock Diary', image: './products/image_1ad5172b.png', price: 249, soldOut: false },
      { id: 'style-minnie-family', name: "Happy Minnie's Family", image: './products/image_2dd0e31b.png', price: 199, soldOut: false },
    ],
  },
  {
    id: 'prod-astronaut-diary',
    name: '3D Squishy Astronaut Space Diary',
    category: 'Notebooks & Diaries',
    ageRange: '4+ Years',
    description:
      'Stitched cosmic-purple hardcover diary featuring a soft 3D squishy astronaut on the front and crisp lined pages inside.',
    styles: [
      { id: 'style-space-purple', name: 'Cosmic Purple Astronaut', image: './products/image_12f9237f.png', price: 269, soldOut: false },
    ],
  },
  {
    id: 'prod-lcd-pencil-case',
    name: '3-in-1 LCD Drawing Board Pencil Case',
    category: 'Notebooks & Diaries',
    ageRange: '5+ Years',
    description:
      'Smart school pencil box with a built-in pressure-sensitive LCD doodle slate, stylus pen, and one-touch erase button—selected styles include a solar calculator.',
    styles: [
      { id: 'style-lcd-butter', name: 'Buttercream LCD Slate', image: './products/image_5d31d580.png', price: 220, soldOut: false },
      { id: 'style-lcd-green', name: 'Lime Green (+ Calculator)', image: './products/image_f8215bd0.png', price: 250, soldOut: false },
      { id: 'style-lcd-blue', name: 'Sky Blue (+ Calculator)', image: './products/image_6390fd6b.png', price: 250, soldOut: false },
    ],
  },
  {
    id: 'prod-bunny-sharpener',
    name: 'Collectible Bunny Figure Sharpener',
    category: 'Notebooks & Diaries',
    ageRange: '4+ Years',
    description:
      'Desk-pet cute bunny figurine with a concealed sharp steel pencil sharpener inside, presented in a clear display gift box.',
    styles: [
      { id: 'style-bunny-purple', name: 'Lavender Hoodie', image: './products/image_3a652f75.png', price: 120, soldOut: false },
      { id: 'style-bunny-redcap', name: 'Red Cap & Navy Tee', image: './products/image_51e52cd7.png', price: 120, soldOut: false },
    ],
  },
  {
    id: 'prod-sports-cars',
    name: 'Pull-Back Luxury Toy Sports Cars',
    category: 'Cars & Bikes',
    ageRange: '3+ Years',
    description: 'Smooth-rolling push-and-go toy cars with shiny rims, sporty decals, and child-safe rounded edges.',
    styles: [
      { id: 'style-bugatti-brown', name: 'Cocoa & Cream Racer', image: './products/image_4b4c2249.png', price: 160, soldOut: false },
      { id: 'style-turbo-cyan', name: 'Sky Blue Supercar', image: './products/image_98b754c0.png', price: 160, soldOut: false },
      { id: 'style-ev-white', name: 'Pearl White EV Mini', image: './products/image_d1c31954.png', price: 140, soldOut: false },
    ],
  },
  {
    id: 'prod-cruiser-bikes',
    name: 'Chrome Friction Cruiser Motorcycles',
    category: 'Cars & Bikes',
    ageRange: '3+ Years',
    description: 'Heavy-duty metallic-finish friction bikes with realistic chrome engine detailing, wide rubberized tires, and steady balance.',
    styles: [
      { id: 'style-royal-green', name: 'Emerald Royal Cruiser', image: './products/image_15acb770.png', price: 180, soldOut: false },
      { id: 'style-enfield-blue', name: 'Metallic Blue Enfield', image: './products/image_f9b023b3.png', price: 180, soldOut: false },
    ],
  },
  {
    id: 'prod-monster-truck',
    name: 'Jumbo Monster 1000 4x4 Stunt Truck',
    category: 'Cars & Bikes',
    ageRange: '3+ Years',
    description: 'Rugged sky-blue off-road buggy with oversized chrome wheels, spare rear tire, and tough stunt chassis.',
    styles: [
      { id: 'style-monster-blue', name: 'Sky Blue 4x4', image: './products/image_065e279c.png', price: 190, soldOut: false },
    ],
  },
  {
    id: 'prod-metal-car-pack',
    name: 'Metal Racing 4-Car Gift Pack',
    category: 'Cars & Bikes',
    ageRange: '3+ Years',
    description: 'Four die-cast metal racing cars in vibrant team liveries, ready for track races and party favors.',
    styles: [
      { id: 'style-metal-4pack', name: '4-Car Die-Cast Pack', image: './products/image_e72ed16b.png', price: 180, soldOut: false },
    ],
  },
  {
    id: 'prod-singing-birds',
    name: 'Singing & Talking Twin Birds Cage',
    category: 'Musical & Pet Toys',
    ageRange: '2+ Years',
    description: 'Voice-responsive twin songbirds inside a charming pink and white cage! Chirps melodiously, flaps wings, and repeats your voice in a playful bird tone.',
    styles: [
      { id: 'style-birds-pink', name: 'Pink & White Cage (With Demo Video)', image: './products/image_be1e429f.png', videoUrl: './products/bird_cage_demo.mp4', price: 449, soldOut: false },
    ],
  },
  {
    id: 'prod-dancing-doll',
    name: 'Light-Up Disco Balance Dancing Doll',
    category: 'Musical & Pet Toys',
    ageRange: '2+ Years',
    description: 'Cheerful pigtail doll riding a 360-degree spinning disco-ball roller base with cheerful music and colorful LED lights.',
    styles: [
      { id: 'style-doll-pink', name: 'Pink Floral & Teal Disco', image: './products/image_c91f0eef.png', price: 399, soldOut: false },
    ],
  },
  {
    id: 'prod-duckling-spray',
    name: 'Happy Duckling Mist Spray & Light Toy',
    category: 'Musical & Pet Toys',
    ageRange: '2+ Years',
    description: 'Cool-goggles yellow duckling on glowing wheels that blows safe cool water mist from its beak while playing fun tunes.',
    styles: [
      { id: 'style-duck-yellow', name: 'Sunny Yellow Duckling', image: './products/image_b98265a0.png', price: 420, soldOut: false },
    ],
  },
  {
    id: 'prod-kuromi-spray-car',
    name: 'Kuromi LED Mist-Spray Drift Car',
    category: 'Musical & Pet Toys',
    ageRange: '3+ Years',
    description: 'Sporty pink racer with glowing underglow LEDs, rear mist-spray exhaust effect, and cute character driver.',
    styles: [
      { id: 'style-kuromi-pink-car', name: 'Pretty Pink Spray Racer', image: './products/image_d5a95679.png', price: 450, soldOut: false },
    ],
  },
  {
    id: 'prod-walking-friends',
    name: 'Walking Dinos & Musical Pony Friends',
    category: 'Musical & Pet Toys',
    ageRange: '3+ Years',
    description: 'Interactive dino and pony companions featuring glowing spine lights, movable jaws, or cheerful walking motion.',
    styles: [
      { id: 'style-purple-dino', name: 'Light-Up Purple Dino', image: './products/image_85a56b29.png', price: 340, soldOut: false },
      { id: 'style-cute-pony', name: 'Musical Walking Pony', image: './products/image_b316a2e3.png', price: 320, soldOut: false },
      { id: 'style-green-trex', name: 'Articulated Green T-Rex', image: './products/image_83ed1b14.png', price: 299, soldOut: false },
    ],
  },
  {
    id: 'prod-bubble-blasters',
    name: 'Automatic Bubble Blasters & Magic Wands',
    category: 'Bubbles & Action',
    ageRange: '3+ Years',
    description: 'Continuous streams of shimmering bubbles with zero effort! Choose between LED shark blaster, blooming lotus wand, or starry unicorn blaster.',
    styles: [
      { id: 'style-shark-bubble', name: 'Blue Shark LED Bubble Gun', image: './products/image_ec421977.png', price: 349, soldOut: false },
      { id: 'style-lotus-wand', name: 'Pink Lotus Bubble Wand', image: './products/image_0c2b7704.png', price: 379, soldOut: false },
      { id: 'style-pegasus-bubble', name: 'Pegasus Unicorn Bubble Gun', image: './products/image_a3db410f.png', price: 329, soldOut: false },
    ],
  },
  {
    id: 'prod-spiderman-flyer',
    name: 'Spider-Man Pull-String Flying Launcher',
    category: 'Bubbles & Action',
    ageRange: '3+ Years',
    description: 'Pull the ring cord and launch the winged hero high into the air with spinning web wings—hours of outdoor backyard fun.',
    styles: [
      { id: 'style-spidey-flyer', name: 'Classic Red & Blue Launcher', image: './products/image_f97d657d.png', extraImages: ['./products/image_612bde84.png'], price: 160, soldOut: false },
    ],
  },
  {
    id: 'prod-transform-balls',
    name: 'Magic UFO & Fruit Transformation Balls',
    category: 'Bubbles & Action',
    ageRange: '3+ Years',
    description: 'Press down to flatten into a flying saucer disc—toss it in the air and watch it pop back into a bouncing ball mid-flight!',
    styles: [
      { id: 'style-ufo-red', name: 'Metallic Red UFO Ball', image: './products/image_a6e21383.png', extraImages: ['./products/image_51c429bb.png', './products/image_f1b86909.png'], price: 220, soldOut: false },
      { id: 'style-watermelon-pop', name: 'Watermelon Pop Ball', image: './products/image_e3920ac7.png', price: 199, soldOut: false },
    ],
  },
  {
    id: 'prod-laser-pointer',
    name: 'Starry Green Beam Pointer Pen',
    category: 'Bubbles & Action',
    ageRange: '8+ Years',
    description: 'Sleek anodized metal pointer with starry kaleidoscope lens cap and 2 AAA batteries included.',
    styles: [
      { id: 'style-laser-black', name: 'Matte Black + Batteries', image: './products/image_3e7f9fe9.png', price: 240, soldOut: false },
    ],
  },
  {
    id: 'prod-silicone-bags',
    name: 'Mini Silicone Character Sling Bags',
    category: 'Cute Bags & Bottles',
    ageRange: '3+ Years',
    description: 'Soft, washable, waterproof silicone mini bags with beaded handles and smooth zippers—ideal for pocket treasures, coins, and picnics.',
    styles: [
      { id: 'style-kitty-pink', name: 'Hello Kitty Blush Pink', image: './products/image_df5744d3.png', price: 280, soldOut: false },
      { id: 'style-cinna-blue', name: 'Cinnamoroll Baby Blue', image: './products/image_5fba8c65.png', price: 280, soldOut: false },
      { id: 'style-kuromi-backpack', name: 'Kuromi Mini Backpack', image: './products/image_cc746ce5.png', price: 280, soldOut: false },
    ],
  },
  {
    id: 'prod-kids-backpacks',
    name: 'Kids Adventure Backpacks & Sling Bags',
    category: 'Cute Bags & Bottles',
    ageRange: '3+ Years',
    description: 'Lightweight everyday bags with wipe-clean shells, adjustable straps, and kid-favorite themes for school, playdates, and travel.',
    styles: [
      { id: 'style-dino-bag-set', name: '3D Dino Backpack + Stationery', image: './products/image_eaa3c9f8.png', price: 399, soldOut: false },
      { id: 'style-space-sling', name: 'Space Rocket Sling Bag', image: './products/image_4b90c7e2.png', price: 260, soldOut: false },
      { id: 'style-frozen-sling', name: 'Frozen Ice Kingdom Sling', image: './products/image_7d7ce520.png', extraImages: ['./products/image_c5e6fecb.png'], price: 260, soldOut: false },
    ],
  },
  {
    id: 'prod-bear-pouch',
    name: 'Happy Times Baby Bear Shaker Pouch',
    category: 'Cute Bags & Bottles',
    ageRange: '4+ Years',
    description: 'Roomy pastel lilac canvas pouch with a sparkling glitter heart shaker window and cute 3D bear & rainbow charms.',
    styles: [
      { id: 'style-lilac-pouch', name: 'Pastel Lilac Pouch', image: './products/image_9f9539ca.png', price: 380, soldOut: false },
    ],
  },
  {
    id: 'prod-giraffe-bottle',
    name: 'Giraffe Insulated Kids Water Bottle',
    category: 'Cute Bags & Bottles',
    ageRange: '2+ Years',
    description: 'Cute pocket-sized stainless steel insulated bottle with sculpted giraffe topper cap to keep drinks cool at school or outings.',
    styles: [
      { id: 'style-giraffe-caramel', name: 'Caramel Giraffe (350ml)', image: './products/image_0719d02d.png', price: 350, soldOut: false },
    ],
  },
  {
    id: 'prod-eduphone',
    name: 'EduPhone Multi-Language Learning Toy',
    category: 'Brain & Learning',
    ageRange: '2+ Years',
    description: 'Interactive 10-language, 28-function learning smartphone with animal sounds, alphabets, numbers, music, and a cute green dino back cover.',
    styles: [
      { id: 'style-eduphone-dino', name: 'Green Dino Edition', image: './products/image_807454e9.png', price: 349, soldOut: false },
    ],
  },
  {
    id: 'prod-flip-match',
    name: 'Flip & Match Fruit Memory Board Game',
    category: 'Brain & Learning',
    ageRange: '3+ Years',
    description: 'Two-player brain-boosting tabletop matching game with 36 flip tiles, colorful fruit stickers, and tweezers for fine motor skills.',
    styles: [
      { id: 'style-flip-green', name: 'Forest Green Board Set', image: './products/image_fdb9c753.png', price: 260, soldOut: false },
    ],
  },
];

let state = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && Array.isArray(saved.products) && saved.products.length) return saved;
  } catch {}
  return { products: DEFAULT_PRODUCTS, categories: DEFAULT_CATEGORIES, adminPin: '2026' };
})();

let toyBox = (() => {
  try {
    return JSON.parse(localStorage.getItem(BOX_KEY) || '[]');
  } catch {
    return [];
  }
})();

let selectedCategory = 'All';
let searchQuery = '';
const cardSelectedStyle = {};

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(BOX_KEY, JSON.stringify(toyBox));
  } catch {}
}

// 1-Scroll Reveal ("G toys" -> "Gowtham toys")
window.addEventListener(
  'scroll',
  () => {
    const span = document.getElementById('gowtham-reveal');
    const cue = document.getElementById('scroll-cue-btn');
    const sub = document.getElementById('hero-subtitle');
    if (!span) return;
    if (window.scrollY >= 20) {
      span.className =
        'font-script text-[clamp(3.2rem,7.2vw,5.4rem)] leading-[1.18] font-bold text-[#433224] select-none inline-block transition-all duration-500 max-w-[420px] opacity-100 translate-x-0 pr-3';
      if (cue) cue.style.display = 'none';
      if (sub) {
        sub.textContent =
          'Welcome to Gowtham Toys — cute hardcover diaries, pull-back racers, musical companions, and cheerful gifts designed to spark everyday wonder.';
      }
    } else {
      span.className =
        'font-script text-[clamp(3.2rem,7.2vw,5.4rem)] leading-[1.18] font-bold text-[#433224] select-none inline-block transition-all duration-500 max-w-0 opacity-0 -translate-x-2 overflow-hidden pr-0';
      if (cue) cue.style.display = 'inline-flex';
      if (sub) {
        sub.textContent =
          'Scroll down once to meet Gowtham Toys — playful notebooks, racers, bubble blasters & happy gifts made for curious little hands.';
      }
    }
  },
  { passive: true }
);

// Touch Doodles (Photo 2 drawings popping on every touch/click)
const DOODLE_COLORS = ['#D7B059', '#5DA7CE', '#E5856E', '#433224'];
const DOODLE_SVGS = [
  (c, s) =>
    `<svg width="${s}" height="${s}" viewBox="0 0 64 64" fill="none"><path d="M28 12C29.5 22 33 25.5 43 27C33 28.5 29.5 32 28 42C26.5 32 23 28.5 13 27C23 25.5 26.5 22 28 12Z" stroke="${c}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 14V22M44 18H52" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><circle cx="48" cy="40" r="3.5" stroke="${c}" stroke-width="2.4"/></svg>`,
  (c, s) =>
    `<svg width="${s}" height="${s}" viewBox="0 0 64 64" fill="none"><path d="M32 45C32 45 15 34.5 15 23.5C15 18 19.5 14 24.5 14C28 14 30.8 16 32 18.5C33.2 16 36 14 39.5 14C44.5 14 49 18 49 23.5C49 34.5 32 45 32 45Z" stroke="${c}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 15C55 15 57 18 54 20.5" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/><path d="M12 42V48M9 45H15" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  (c, s) =>
    `<svg width="${s}" height="${s}" viewBox="0 0 64 64" fill="none"><path d="M19 42H46C51 42 54.5 38.5 54.5 34C54.5 30 51.5 26.8 47.6 26.3C46.5 20.5 41.4 16.5 35.5 16.5C30 16.5 25.3 20 23.8 25C18.5 25.2 14 29.2 14 34.5C14 38.7 16.2 42 19 42Z" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="30" cy="30" r="1.7" fill="${c}"/><circle cx="39" cy="30" r="1.7" fill="${c}"/><path d="M32 34C33.5 35.6 35.8 35.6 37 34" stroke="${c}" stroke-width="2.1" stroke-linecap="round"/></svg>`,
  (c, s) =>
    `<svg width="${s}" height="${s}" viewBox="0 0 64 64" fill="none"><path d="M32 20C32 14 39 14 39 20C45 18 48 25 42 29C47 34 42 41 36 37C35 44 27 44 26 37C20 41 15 34 20 29C14 25 17 18 23 20C23 14 32 14 32 20Z" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="31.5" cy="29.5" r="3" stroke="${c}" stroke-width="2.2"/></svg>`,
  (c, s) =>
    `<svg width="${s}" height="${s}" viewBox="0 0 64 64" fill="none"><path d="M36 16L40 25L50 26L42.5 32.5L44.5 42L36 37L27.5 42L29.5 32.5L22 26L32 25L36 16Z" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 38L19 34M12 46L22 41" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  (c, s) =>
    `<svg width="${s}" height="${s}" viewBox="0 0 64 64" fill="none"><path d="M32 34C32 30.5 36.5 29.5 38 33C39.8 37.2 34.5 41.5 29.5 39.5C23.5 37 22 29.5 26 24.5C30.8 18.5 41.5 19.5 45.5 27C49 33.5 46 42 40 46" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><path d="M16 18V25M12.5 21.5H19.5" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/></svg>`,
];

window.addEventListener('pointerdown', (e) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.getElementById('doodle-layer');
  if (!layer) return;
  const count = Math.random() > 0.45 ? 2 : 1;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'animate-doodle-pop absolute';
    el.style.left = e.clientX + (i ? (Math.random() - 0.5) * 44 : 0) + 'px';
    el.style.top = e.clientY + (i ? (Math.random() - 0.5) * 32 : 0) + 'px';
    el.style.transform = `rotate(${Math.round((Math.random() - 0.5) * 28)}deg)`;
    const color = DOODLE_COLORS[Math.floor(Math.random() * DOODLE_COLORS.length)];
    const fn = DOODLE_SVGS[Math.floor(Math.random() * DOODLE_SVGS.length)];
    el.innerHTML = fn(color, 38 + Math.floor(Math.random() * 14));
    layer.appendChild(el);
    setTimeout(() => el.remove(), 780);
  }
});

// Secret Admin Triggers (5 logo taps OR typing gowadmin)
let logoTaps = [];
document.getElementById('brand-logo-btn').addEventListener('click', () => {
  const now = Date.now();
  logoTaps = logoTaps.filter((t) => now - t < 2600);
  logoTaps.push(now);
  if (logoTaps.length >= 5) {
    logoTaps = [];
    openSecretAdmin();
  } else if (logoTaps.length === 1) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

let keyBuf = '';
window.addEventListener('keydown', (e) => {
  const tag = e.target?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
    keyBuf = (keyBuf + e.key.toLowerCase()).slice(-12);
    if (keyBuf.endsWith('gowadmin')) {
      keyBuf = '';
      openSecretAdmin();
    }
  }
});

// Search Bar
const searchWrap = document.getElementById('search-box-wrap');
const searchInput = document.getElementById('search-input');
document.getElementById('open-search-btn').onclick = () => {
  searchWrap.classList.remove('hidden');
  searchWrap.classList.add('flex');
  document.getElementById('open-search-btn').classList.add('hidden');
  searchInput.focus();
};
document.getElementById('close-search-btn').onclick = () => {
  searchWrap.classList.add('hidden');
  searchWrap.classList.remove('flex');
  document.getElementById('open-search-btn').classList.remove('hidden');
  searchQuery = '';
  searchInput.value = '';
  renderCatalog();
};
searchInput.oninput = (e) => {
  if (e.target.value.trim().toLowerCase() === 'gowadmin') {
    e.target.value = '';
    searchQuery = '';
    document.getElementById('close-search-btn').click();
    openSecretAdmin();
    return;
  }
  searchQuery = e.target.value;
  renderCatalog();
};

function selectCategory(cat) {
  selectedCategory = cat;
  renderPuzzle();
  renderTabs();
  renderCatalog();
}
window.selectCategory = selectCategory;

function renderPuzzle() {
  const el = document.getElementById('puzzle-grid');
  el.innerHTML = state.categories
    .map((cat, idx) => {
      const must = idx % 2 === 0;
      const active = selectedCategory === cat;
      const preview =
        state.products.find((p) => p.category === cat)?.styles[0]?.image ||
        './products/image_32fb2283.png';
      const count = state.products.filter((p) => p.category === cat).length;
      const safeCat = cat.replace(/'/g, "\\'");
      return `<button type="button" onclick="selectCategory('${safeCat}');document.getElementById('catalog').scrollIntoView({behavior:'smooth'})" class="group relative flex flex-col items-center justify-between rounded-2xl p-4 text-center transition-all hover:-translate-y-0.5 ${
        must ? 'bg-[#D7B059]' : 'bg-[#C1DFEE]'
      } ${active ? 'ring-2 ring-[#433224] ring-offset-2 ring-offset-[#FDF6E9] shadow-md' : 'shadow-xs'}">
        <span aria-hidden="true" class="absolute -top-2 left-1/2 -translate-x-1/2 h-4 w-7 rounded-t-full ${must ? 'bg-[#D7B059]' : 'bg-[#C1DFEE]'}"></span>
        <span class="font-display text-sm font-semibold text-[#433224] min-h-[2.4rem] flex items-center">${cat}</span>
        <div class="my-2.5 h-24 w-24 rounded-xl bg-white/95 p-2 flex items-center justify-center overflow-hidden">
          <img src="${preview}" alt="${cat}" class="h-full w-full object-contain group-hover:scale-105 transition-transform"/>
        </div>
        <span class="text-xs font-medium text-[#433224]/80 tabular-nums">${count} ${count === 1 ? 'item' : 'items'}</span>
      </button>`;
    })
    .join('');
}

function renderTabs() {
  const tabs = ['All', ...state.categories];
  document.getElementById('category-tabs').innerHTML = tabs
    .map((c) => {
      const safeC = c.replace(/'/g, "\\'");
      return `<button type="button" onclick="selectCategory('${safeC}')" class="rounded-xl px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
        selectedCategory === c ? 'bg-[#433224] text-[#FDF6E9]' : 'text-[#6E5A49] hover:text-[#433224]'
      }">${c === 'All' ? 'All Toys' : c}</button>`;
    })
    .join('');
  document.getElementById('catalog-heading').textContent =
    selectedCategory === 'All' ? 'All Toys & Diaries' : selectedCategory;
}

function renderCatalog() {
  const q = searchQuery.trim().toLowerCase();
  const list = state.products.filter((p) => {
    if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.styles.some((s) => s.name.toLowerCase().includes(q))
    );
  });

  const grid = document.getElementById('product-grid');
  if (!list.length) {
    grid.innerHTML = `<div class="col-span-full rounded-2xl border border-[#E7DBC3] bg-[#FFFDF8] p-10 text-center"><p class="font-display text-lg font-bold text-[#433224]">No toys matched "${searchQuery}"</p></div>`;
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const sId = cardSelectedStyle[p.id] || (p.styles.find((s) => !s.soldOut) || p.styles[0]).id;
      const st = p.styles.find((s) => s.id === sId) || p.styles[0];
      const thumbs =
        p.styles.length > 1
          ? `<div class="mt-2.5">
              <p class="text-xs text-[#6E5A49] mb-1.5 truncate">Style: <strong class="text-[#433224]">${st.name}</strong></p>
              <div class="flex flex-wrap gap-1.5">
                ${p.styles
                  .map(
                    (s) =>
                      `<button type="button" onclick="cardSelectedStyle['${p.id}']='${s.id}';renderCatalog()" title="${s.name}" class="relative h-8 w-8 rounded-lg border bg-white p-0.5 ${
                        s.id === st.id ? 'border-[#433224] ring-2 ring-[#433224]/25' : 'border-[#E7DBC3]'
                      } ${s.soldOut ? 'opacity-50' : ''}"><img src="${s.image}" alt="${s.name}" class="h-full w-full object-contain"/></button>`
                  )
                  .join('')}
              </div>
            </div>`
          : `<p class="mt-1 text-xs text-[#6E5A49] truncate">${st.name}</p>`;

      return `<article class="group flex flex-col rounded-2xl border border-[#E7DBC3] bg-[#FFFDF8] p-3.5 hover:-translate-y-0.5 hover:shadow-md transition-all">
        <button type="button" onclick="openProductModal('${p.id}','${st.id}')" class="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
          <img src="${st.image}" alt="${p.name}" class="h-full w-full object-contain p-2 transition-transform group-hover:scale-[1.03] ${st.soldOut ? 'opacity-55' : ''}"/>
          ${st.soldOut ? '<span class="absolute top-2.5 left-2.5 rounded-md bg-[#433224] px-2.5 py-1 text-[11px] font-semibold text-[#FDF6E9]">Sold Out</span>' : ''}
          ${st.videoUrl ? '<span class="absolute bottom-2.5 right-2.5 rounded-full bg-[#FDF6E9]/95 border border-[#E7DBC3] px-2.5 py-1 text-[11px] font-semibold text-[#433224]">▶ Video</span>' : ''}
        </button>
        <div class="mt-3.5 flex-1 flex flex-col justify-between">
          <div>
            <div class="text-[11px] font-medium uppercase tracking-wider text-[#6E5A49]">${p.category} · ${p.ageRange}</div>
            <button type="button" onclick="openProductModal('${p.id}','${st.id}')" class="mt-1 text-left font-display text-base sm:text-[17px] font-semibold text-[#433224] hover:underline">${p.name}</button>
            ${thumbs}
          </div>
          <div class="mt-4 flex items-center justify-between border-t border-[#F0E6D2] pt-3">
            <span class="font-display text-lg font-bold text-[#433224] tabular-nums">${st.price !== null ? '₹' + st.price : 'Ask Price'}</span>
            <button type="button" ${st.soldOut ? 'disabled' : ''} onclick="addToToyBox('${p.id}','${st.id}',1)" class="rounded-full px-4 py-2 text-xs font-semibold ${
              st.soldOut ? 'bg-[#EDE4D3] text-[#8E7C68] cursor-not-allowed' : 'bg-[#433224] text-[#FDF6E9] hover:bg-[#332419]'
            }">${st.soldOut ? 'Sold Out' : '+ Toy Box'}</button>
          </div>
        </div>
      </article>`;
    })
    .join('');
}

function showToast() {
  const t = document.getElementById('toast');
  t.classList.remove('hidden');
  clearTimeout(window._toastT);
  window._toastT = setTimeout(() => t.classList.add('hidden'), 2600);
}

function updateBadge() {
  const count = toyBox.reduce((s, i) => s + i.quantity, 0);
  const b = document.getElementById('toybox-count');
  b.textContent = count;
  b.classList.toggle('hidden', count === 0);
  b.classList.toggle('inline-flex', count > 0);
}

function addToToyBox(pId, sId, qty) {
  const p = state.products.find((x) => x.id === pId);
  const st = p?.styles.find((s) => s.id === sId);
  if (!p || !st || st.soldOut) return;
  const ex = toyBox.find((i) => i.productId === pId && i.styleId === sId);
  if (ex) ex.quantity += qty;
  else toyBox.push({ productId: pId, styleId: sId, productName: p.name, styleName: st.name, image: st.image, price: st.price, quantity: qty });
  saveState();
  updateBadge();
  showToast();
}
window.addToToyBox = addToToyBox;

function openProductModal(pId, sId) {
  const p = state.products.find((x) => x.id === pId);
  if (!p) return;
  let activeSId = sId || p.styles[0].id;
  let activeImg = null;
  let showVid = false;
  const modal = document.getElementById('product-modal');

  function draw() {
    const st = p.styles.find((s) => s.id === activeSId) || p.styles[0];
    const gallery = [st.image, ...(st.extraImages || [])].filter(Boolean);
    const displayImg = activeImg || st.image;
    modal.innerHTML = `<div class="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-[#E7DBC3] bg-[#FDF6E9] p-6 sm:p-8 shadow-2xl" onclick="event.stopPropagation()">
      <button onclick="document.getElementById('product-modal').classList.add('hidden')" class="absolute right-4 top-4 h-10 w-10 rounded-full border border-[#E7DBC3] bg-[#FFFDF8] font-bold">✕</button>
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div class="md:col-span-6 space-y-3">
          <div class="aspect-square rounded-2xl border border-[#E7DBC3] bg-white flex items-center justify-center overflow-hidden">
            ${showVid && st.videoUrl ? `<video src="${st.videoUrl}" controls autoplay playsinline class="h-full w-full object-contain"></video>` : `<img src="${displayImg}" class="h-full w-full object-contain p-4"/>`}
          </div>
          <div class="flex flex-wrap gap-2">
            ${gallery.map((g) => `<button type="button" class="gal-btn h-14 w-14 rounded-xl border bg-white p-1 ${!showVid && displayImg === g ? 'border-[#433224] ring-2 ring-[#433224]/25' : 'border-[#E7DBC3]'}" data-img="${g}"><img src="${g}" class="h-full w-full object-contain"/></button>`).join('')}
            ${st.videoUrl ? `<button type="button" id="toggle-vid-btn" class="rounded-xl border border-[#E7DBC3] bg-[#FFFDF8] px-4 py-2 text-xs font-semibold">${showVid ? 'Show Photo' : '▶ Watch Demo Video'}</button>` : ''}
          </div>
        </div>
        <div class="md:col-span-6">
          <p class="text-xs font-semibold uppercase text-[#6E5A49]">${p.category} · ${p.ageRange}</p>
          <h2 class="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#433224]">${p.name}</h2>
          <p class="mt-3 font-display text-2xl font-bold tabular-nums">${st.price !== null ? '₹' + st.price : 'Price on Request'} <span class="text-xs font-semibold ml-2 ${st.soldOut ? 'text-[#A24334]' : 'text-[#4B7A47]'}">${st.soldOut ? 'Sold Out' : 'In Stock'}</span></p>
          <p class="mt-3 text-sm text-[#6E5A49]">${p.description}</p>
          <div class="mt-5 border-t border-[#E7DBC3] pt-4">
            <p class="text-xs font-semibold uppercase text-[#6E5A49] mb-2">Select Style (${p.styles.length})</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${p.styles
                .map(
                  (s) => `<button type="button" data-sid="${s.id}" class="style-pick-btn flex items-center gap-2 rounded-xl border p-2 text-left ${
                    s.id === st.id ? 'border-[#433224] bg-[#FFFDF8] ring-2 ring-[#433224]/20' : 'border-[#E7DBC3] bg-[#FAF0DC]/60'
                  }">
                  <img src="${s.image}" class="h-10 w-10 rounded-lg bg-white object-contain p-0.5"/>
                  <div class="min-w-0"><p class="truncate text-xs font-semibold">${s.name}</p><p class="text-[11px] text-[#6E5A49]">${s.soldOut ? 'Sold Out' : s.price !== null ? '₹' + s.price : 'Ask'}</p></div>
                </button>`
                )
                .join('')}
            </div>
          </div>
          <button type="button" id="modal-add-btn" ${st.soldOut ? 'disabled' : ''} class="mt-6 w-full rounded-full py-3.5 text-sm font-semibold ${
            st.soldOut ? 'bg-[#E5DAC5] text-[#8E7C68]' : 'bg-[#433224] text-[#FDF6E9] hover:bg-[#332419]'
          }">${st.soldOut ? 'Style Sold Out' : 'Add to Toy Box'}</button>
        </div>
      </div>
    </div>`;

    modal.querySelectorAll('.style-pick-btn').forEach((b) => {
      b.onclick = () => {
        activeSId = b.dataset.sid;
        activeImg = null;
        showVid = false;
        draw();
      };
    });
    modal.querySelectorAll('.gal-btn').forEach((b) => {
      b.onclick = () => {
        activeImg = b.dataset.img;
        showVid = false;
        draw();
      };
    });
    const vbtn = modal.querySelector('#toggle-vid-btn');
    if (vbtn) vbtn.onclick = () => { showVid = !showVid; draw(); };
    modal.querySelector('#modal-add-btn').onclick = () => {
      if (!st.soldOut) {
        addToToyBox(p.id, st.id, 1);
        modal.classList.add('hidden');
      }
    };
  }

  modal.onclick = () => modal.classList.add('hidden');
  modal.classList.remove('hidden');
  draw();
}
window.openProductModal = openProductModal;

function openToyBox() {
  const drawer = document.getElementById('toybox-drawer');
  function draw() {
    const total = toyBox.reduce((s, i) => s + (i.price !== null ? i.price * i.quantity : 0), 0);
    const msg = encodeURIComponent(
      [
        'Hello Gowtham Toys! I would like to order from my Toy Box:',
        '',
        ...toyBox.map(
          (i, idx) =>
            `${idx + 1}. ${i.productName} — ${i.styleName} | ${
              i.price !== null ? '₹' + i.price * i.quantity : 'Ask Price'
            } (Qty: ${i.quantity})`
        ),
        '',
        `Total: ₹${total}`,
      ].join('\n')
    );

    drawer.innerHTML = `<aside class="flex h-full w-full max-w-md flex-col border-l border-[#E7DBC3] bg-[#FDF6E9] shadow-2xl" onclick="event.stopPropagation()">
      <div class="flex items-center justify-between border-b border-[#E7DBC3] bg-[#C1DFEE]/55 px-5 py-4">
        <h2 class="font-display text-xl font-bold">Your Toy Box</h2>
        <button onclick="document.getElementById('toybox-drawer').classList.add('hidden')" class="h-9 w-9 rounded-full bg-[#FFFDF8] border border-[#E7DBC3]">✕</button>
      </div>
      <div class="flex-1 overflow-y-auto p-5 space-y-3">
        ${
          !toyBox.length
            ? '<p class="text-center text-sm text-[#6E5A49] py-12">Your Toy Box is empty.</p>'
            : toyBox
                .map(
                  (i) => `<div class="flex items-center gap-3 rounded-2xl border border-[#E7DBC3] bg-[#FFFDF8] p-3">
                  <img src="${i.image}" class="h-14 w-14 rounded-xl bg-white object-contain border border-[#E7DBC3] p-1"/>
                  <div class="min-w-0 flex-1">
                    <p class="truncate font-display text-sm font-semibold">${i.productName}</p>
                    <p class="truncate text-xs text-[#6E5A49]">${i.styleName}</p>
                    <p class="text-sm font-bold tabular-nums">${i.price !== null ? '₹' + i.price * i.quantity : 'Ask Price'}</p>
                  </div>
                  <div class="flex items-center gap-1">
                    <button onclick="chgQty('${i.productId}','${i.styleId}',-1)" class="px-2 py-1 rounded bg-[#FDF6E9] border">-</button>
                    <span class="text-xs font-bold w-5 text-center tabular-nums">${i.quantity}</span>
                    <button onclick="chgQty('${i.productId}','${i.styleId}',1)" class="px-2 py-1 rounded bg-[#FDF6E9] border">+</button>
                  </div>
                </div>`
                )
                .join('')
        }
      </div>
      ${
        toyBox.length
          ? `<div class="border-t border-[#E7DBC3] bg-[#FAF0DC] p-5 space-y-3">
              <div class="flex justify-between font-display text-xl font-bold tabular-nums"><span>Total</span><span>₹${total}</span></div>
              <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${msg}" target="_blank" rel="noopener noreferrer" class="block w-full text-center rounded-full bg-[#433224] py-3.5 text-sm font-semibold text-[#FDF6E9]">Order on WhatsApp (7981854272)</a>
            </div>`
          : ''
      }
    </aside>`;
  }
  window.chgQty = (pId, sId, d) => {
    toyBox = toyBox.map((i) => (i.productId === pId && i.styleId === sId ? { ...i, quantity: i.quantity + d } : i)).filter((i) => i.quantity > 0);
    saveState();
    updateBadge();
    draw();
  };
  drawer.onclick = () => drawer.classList.add('hidden');
  drawer.classList.remove('hidden');
  draw();
}
window.openToyBox = openToyBox;
document.getElementById('open-toybox-btn').onclick = openToyBox;

// Secret Admin Editor (5 quick logo taps OR typing gowadmin, PIN 2026)
function openSecretAdmin() {
  const box = document.getElementById('secret-admin-modal');
  let unlocked = false;

  function draw() {
    if (!unlocked) {
      box.innerHTML = `<div class="relative w-full max-w-md rounded-[28px] border border-[#E7DBC3] bg-[#FDF6E9] p-8 text-center shadow-2xl" onclick="event.stopPropagation()">
        <button onclick="document.getElementById('secret-admin-modal').classList.add('hidden')" class="absolute right-4 top-4 h-9 w-9 rounded-full bg-[#FFFDF8] border">✕</button>
        <h2 class="font-display text-2xl font-bold">Enter Store PIN</h2>
        <form id="pin-form" class="mt-5 space-y-3">
          <input id="pin-val" type="password" inputmode="numeric" autofocus placeholder="PIN" class="w-full rounded-2xl border border-[#D8C9AD] bg-[#FFFDF8] px-4 py-3 text-center text-lg font-bold tracking-[0.35em]"/>
          <p id="pin-err" class="text-xs font-semibold text-[#A24334]"></p>
          <button type="submit" class="w-full rounded-full bg-[#433224] py-3 text-sm font-semibold text-[#FDF6E9]">Unlock Editor</button>
        </form>
      </div>`;
      box.querySelector('#pin-form').onsubmit = (e) => {
        e.preventDefault();
        if (box.querySelector('#pin-val').value.trim() === state.adminPin) {
          unlocked = true;
          draw();
        } else {
          box.querySelector('#pin-err').textContent = 'Incorrect PIN';
        }
      };
      return;
    }

    box.innerHTML = `<div class="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[28px] border border-[#E7DBC3] bg-[#FDF6E9] p-6 shadow-2xl space-y-4" onclick="event.stopPropagation()">
      <div class="flex justify-between items-center border-b border-[#E7DBC3] pb-3">
        <h2 class="font-display text-xl font-bold">Gowtham Toys Studio</h2>
        <button onclick="document.getElementById('secret-admin-modal').classList.add('hidden')" class="h-9 w-9 rounded-full bg-[#FFFDF8] border">✕</button>
      </div>

      <div class="rounded-2xl border border-[#E7DBC3] bg-[#FFFDF8] p-4 space-y-2">
        <h3 class="font-display font-bold text-sm">Add New Toy</h3>
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
          <input id="nt-name" placeholder="Toy Name" class="rounded-lg border px-2.5 py-1.5 text-xs"/>
          <select id="nt-cat" class="rounded-lg border px-2.5 py-1.5 text-xs">${state.categories.map((c) => `<option>${c}</option>`).join('')}</select>
          <input id="nt-price" type="number" placeholder="Price ₹" class="rounded-lg border px-2.5 py-1.5 text-xs"/>
          <input id="nt-file" type="file" accept="image/*" class="text-xs"/>
        </div>
        <button id="nt-add" type="button" class="rounded-full bg-[#433224] px-4 py-1.5 text-xs font-semibold text-[#FDF6E9]">+ Add Toy</button>
      </div>

      <div class="space-y-3">
        ${state.products
          .map(
            (p) => `<div class="rounded-2xl border border-[#E7DBC3] bg-[#FFFDF8] p-3 space-y-2">
              <div class="flex justify-between gap-2">
                <input value="${p.name.replace(/"/g, '&quot;')}" onchange="editProd('${p.id}',this.value)" class="font-bold text-sm border rounded px-2 py-1 flex-1"/>
                <button onclick="delProd('${p.id}')" class="text-xs text-[#A24334] font-semibold">Remove</button>
              </div>
              ${p.styles
                .map(
                  (s) => `<div class="flex flex-wrap items-center gap-2 bg-[#FDF6E9] p-2 rounded-xl">
                  <img src="${s.image}" class="h-10 w-10 object-contain bg-white rounded"/>
                  <input value="${s.name.replace(/"/g, '&quot;')}" onchange="editStyle('${p.id}','${s.id}','name',this.value)" class="text-xs border rounded px-2 py-1 flex-1"/>
                  <input type="number" value="${s.price ?? ''}" onchange="editStyle('${p.id}','${s.id}','price',this.value)" class="w-20 text-xs border rounded px-2 py-1"/>
                  <button onclick="toggleSold('${p.id}','${s.id}')" class="rounded-full px-3 py-1 text-xs font-semibold ${s.soldOut ? 'bg-[#A24334] text-white' : 'bg-[#D7B059]/40 text-[#433224]'}">${s.soldOut ? 'Sold Out' : 'In Stock'}</button>
                </div>`
                )
                .join('')}
            </div>`
          )
          .join('')}
      </div>

      <div class="flex flex-wrap gap-2 items-center border-t border-[#E7DBC3] pt-3">
        <input id="new-pin-inp" type="password" placeholder="New PIN (4+ chars)" class="rounded-lg border px-3 py-1.5 text-xs"/>
        <button id="save-pin-btn" type="button" class="rounded-full bg-[#433224] px-4 py-1.5 text-xs font-semibold text-[#FDF6E9]">Change PIN</button>
      </div>
    </div>`;

    box.querySelector('#save-pin-btn').onclick = () => {
      const v = box.querySelector('#new-pin-inp').value.trim();
      if (v.length >= 4) {
        state.adminPin = v;
        saveState();
        box.querySelector('#new-pin-inp').value = '';
      }
    };

    box.querySelector('#nt-add').onclick = () => {
      const name = box.querySelector('#nt-name').value.trim();
      const cat = box.querySelector('#nt-cat').value;
      const priceVal = box.querySelector('#nt-price').value;
      const file = box.querySelector('#nt-file').files[0];
      if (!name || !file) return;
      const r = new FileReader();
      r.onload = () => {
        state.products.unshift({
          id: 'prod-' + Date.now(),
          name,
          category: cat,
          ageRange: '3+ Years',
          description: 'Added in Gowtham Toys Studio.',
          styles: [{ id: 's-' + Date.now(), name: 'Classic', image: r.result, price: priceVal === '' ? null : Number(priceVal), soldOut: false }],
        });
        saveState();
        renderPuzzle();
        renderCatalog();
        draw();
      };
      r.readAsDataURL(file);
    };
  }

  window.editProd = (id, val) => {
    const p = state.products.find((x) => x.id === id);
    if (p) { p.name = val; saveState(); renderCatalog(); }
  };
  window.delProd = (id) => {
    state.products = state.products.filter((x) => x.id !== id);
    saveState();
    renderPuzzle();
    renderCatalog();
    draw();
  };
  window.editStyle = (pId, sId, field, val) => {
    const s = state.products.find((x) => x.id === pId)?.styles.find((y) => y.id === sId);
    if (s) {
      s[field] = field === 'price' ? (val === '' ? null : Number(val)) : val;
      saveState();
      renderCatalog();
    }
  };
  window.toggleSold = (pId, sId) => {
    const s = state.products.find((x) => x.id === pId)?.styles.find((y) => y.id === sId);
    if (s) {
      s.soldOut = !s.soldOut;
      saveState();
      renderCatalog();
      draw();
    }
  };

  box.onclick = () => box.classList.add('hidden');
  box.classList.remove('hidden');
  draw();
}

renderPuzzle();
renderTabs();
renderCatalog();
updateBadge();
