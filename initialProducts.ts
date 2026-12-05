import { Product } from '../types';

export const INITIAL_CATEGORIES: string[] = [
  'Notebooks & Diaries',
  'Cars & Bikes',
  'Musical & Pet Toys',
  'Bubbles & Action',
  'Cute Bags & Bottles',
  'Brain & Learning',
];

export const INITIAL_PRODUCTS: Product[] = [
  // 1. NOTEBOOKS & DIARIES
  {
    id: 'prod-cute-diaries',
    name: 'Kawaii Hardcover Diaries & Notebooks',
    category: 'Notebooks & Diaries',
    ageRange: '4+ Years',
    featured: true,
    description:
      'Thick-ruled hardcover journals with adorable character covers, smooth cream pages, and sturdy binding—perfect for school notes, sketching, and secret journaling.',
    styles: [
      {
        id: 'style-sea-salt-brown',
        name: 'Sea Salt Dessert Bear',
        image: '/products/image_32fb2283.png',
        price: 199,
        soldOut: false,
        swatchColor: '#5B392C',
      },
      {
        id: 'style-bear-cheesecake',
        name: 'Sea Salt Bear Cheesecake',
        image: '/products/image_f8189bb4.png',
        price: 199,
        soldOut: false,
        swatchColor: '#EBDCCB',
      },
      {
        id: 'style-hello-cuties-lock',
        name: 'Hello Cuties Lock Diary',
        image: '/products/image_1ad5172b.png',
        price: 249,
        soldOut: false,
        swatchColor: '#88C4E8',
      },
      {
        id: 'style-minnie-family',
        name: "Happy Minnie's Family",
        image: '/products/image_2dd0e31b.png',
        price: 199,
        soldOut: false,
        swatchColor: '#C5AEDD',
      },
    ],
  },
  {
    id: 'prod-astronaut-diary',
    name: '3D Squishy Astronaut Space Diary',
    category: 'Notebooks & Diaries',
    ageRange: '4+ Years',
    featured: true,
    description:
      'Stitched cosmic-purple hardcover diary featuring a soft 3D squishy astronaut on the front and crisp lined pages inside.',
    styles: [
      {
        id: 'style-space-purple',
        name: 'Cosmic Purple Astronaut',
        image: '/products/image_12f9237f.png',
        price: 269,
        soldOut: false,
        swatchColor: '#6E66A8',
      },
    ],
  },
  {
    id: 'prod-lcd-pencil-case',
    name: '3-in-1 LCD Drawing Board Pencil Case',
    category: 'Notebooks & Diaries',
    ageRange: '5+ Years',
    featured: true,
    description:
      'Smart school pencil box with a built-in pressure-sensitive LCD doodle slate, stylus pen, and one-touch erase button—selected styles include a solar calculator.',
    styles: [
      {
        id: 'style-lcd-butter',
        name: 'Buttercream LCD Slate',
        image: '/products/image_5d31d580.png',
        price: 220,
        soldOut: false,
        swatchColor: '#F5E7A3',
      },
      {
        id: 'style-lcd-green',
        name: 'Lime Green (+ Calculator)',
        image: '/products/image_f8215bd0.png',
        price: 250,
        soldOut: false,
        swatchColor: '#98D44E',
      },
      {
        id: 'style-lcd-blue',
        name: 'Sky Blue (+ Calculator)',
        image: '/products/image_6390fd6b.png',
        price: 250,
        soldOut: false,
        swatchColor: '#8ED0EE',
      },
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
      {
        id: 'style-bunny-purple',
        name: 'Lavender Hoodie',
        image: '/products/image_3a652f75.png',
        price: 120,
        soldOut: false,
        swatchColor: '#8B62B5',
      },
      {
        id: 'style-bunny-redcap',
        name: 'Red Cap & Navy Tee',
        image: '/products/image_51e52cd7.png',
        price: 120,
        soldOut: false,
        swatchColor: '#DF4E42',
      },
    ],
  },

  // 2. CARS & BIKES
  {
    id: 'prod-sports-cars',
    name: 'Pull-Back Luxury Toy Sports Cars',
    category: 'Cars & Bikes',
    ageRange: '3+ Years',
    featured: true,
    description:
      'Smooth-rolling push-and-go toy cars with shiny rims, sporty decals, and child-safe rounded edges.',
    styles: [
      {
        id: 'style-bugatti-brown',
        name: 'Cocoa & Cream Racer',
        image: '/products/image_4b4c2249.png',
        price: 160,
        soldOut: false,
        swatchColor: '#694433',
      },
      {
        id: 'style-turbo-cyan',
        name: 'Sky Blue Supercar',
        image: '/products/image_98b754c0.png',
        price: 160,
        soldOut: false,
        swatchColor: '#5EC4DC',
      },
      {
        id: 'style-ev-white',
        name: 'Pearl White EV Mini',
        image: '/products/image_d1c31954.png',
        price: 140,
        soldOut: false,
        swatchColor: '#E5E7EB',
      },
    ],
  },
  {
    id: 'prod-cruiser-bikes',
    name: 'Chrome Friction Cruiser Motorcycles',
    category: 'Cars & Bikes',
    ageRange: '3+ Years',
    description:
      'Heavy-duty metallic-finish friction bikes with realistic chrome engine detailing, wide rubberized tires, and steady balance.',
    styles: [
      {
        id: 'style-royal-green',
        name: 'Emerald Royal Cruiser',
        image: '/products/image_15acb770.png',
        price: 180,
        soldOut: false,
        swatchColor: '#48A935',
      },
      {
        id: 'style-enfield-blue',
        name: 'Metallic Blue Enfield',
        image: '/products/image_f9b023b3.png',
        price: 180,
        soldOut: false,
        swatchColor: '#1E73BE',
      },
    ],
  },
  {
    id: 'prod-monster-truck',
    name: 'Jumbo Monster 1000 4x4 Stunt Truck',
    category: 'Cars & Bikes',
    ageRange: '3+ Years',
    description:
      'Rugged sky-blue off-road buggy with oversized chrome wheels, spare rear tire, and tough stunt chassis.',
    styles: [
      {
        id: 'style-monster-blue',
        name: 'Sky Blue 4x4',
        image: '/products/image_065e279c.png',
        price: 190,
        soldOut: false,
        swatchColor: '#6DB3E2',
      },
    ],
  },
  {
    id: 'prod-metal-car-pack',
    name: 'Metal Racing 4-Car Gift Pack',
    category: 'Cars & Bikes',
    ageRange: '3+ Years',
    description:
      'Four die-cast metal racing cars in vibrant team liveries, ready for track races and party favors.',
    styles: [
      {
        id: 'style-metal-4pack',
        name: '4-Car Die-Cast Pack',
        image: '/products/image_e72ed16b.png',
        price: 180,
        soldOut: false,
        swatchColor: '#374151',
      },
    ],
  },

  // 3. MUSICAL & PET TOYS
  {
    id: 'prod-singing-birds',
    name: 'Singing & Talking Twin Birds Cage',
    category: 'Musical & Pet Toys',
    ageRange: '2+ Years',
    featured: true,
    description:
      'Voice-responsive twin songbirds inside a charming pink and white cage! Chirps melodiously, flaps wings, and repeats your voice in a playful bird tone.',
    styles: [
      {
        id: 'style-birds-pink',
        name: 'Pink & White Cage (With Demo Video)',
        image: '/products/image_be1e429f.png',
        videoUrl: '/products/bird_cage_demo.mp4',
        price: 449,
        soldOut: false,
        swatchColor: '#F48FB1',
      },
    ],
  },
  {
    id: 'prod-dancing-doll',
    name: 'Light-Up Disco Balance Dancing Doll',
    category: 'Musical & Pet Toys',
    ageRange: '2+ Years',
    description:
      'Cheerful pigtail doll riding a 360-degree spinning disco-ball roller base with cheerful music and colorful LED lights.',
    styles: [
      {
        id: 'style-doll-pink',
        name: 'Pink Floral & Teal Disco',
        image: '/products/image_c91f0eef.png',
        price: 399,
        soldOut: false,
        swatchColor: '#EC5B97',
      },
    ],
  },
  {
    id: 'prod-duckling-spray',
    name: 'Happy Duckling Mist Spray & Light Toy',
    category: 'Musical & Pet Toys',
    ageRange: '2+ Years',
    description:
      'Cool-goggles yellow duckling on glowing wheels that blows safe cool water mist from its beak while playing fun tunes.',
    styles: [
      {
        id: 'style-duck-yellow',
        name: 'Sunny Yellow Duckling',
        image: '/products/image_b98265a0.png',
        price: 420,
        soldOut: false,
        swatchColor: '#F7CE27',
      },
    ],
  },
  {
    id: 'prod-kuromi-spray-car',
    name: 'Kuromi LED Mist-Spray Drift Car',
    category: 'Musical & Pet Toys',
    ageRange: '3+ Years',
    description:
      'Sporty pink racer with glowing underglow LEDs, rear mist-spray exhaust effect, and cute character driver.',
    styles: [
      {
        id: 'style-kuromi-pink-car',
        name: 'Pretty Pink Spray Racer',
        image: '/products/image_d5a95679.png',
        price: 450,
        soldOut: false,
        swatchColor: '#F26CB4',
      },
    ],
  },
  {
    id: 'prod-walking-friends',
    name: 'Walking Dinos & Musical Pony Friends',
    category: 'Musical & Pet Toys',
    ageRange: '3+ Years',
    description:
      'Interactive dino and pony companions featuring glowing spine lights, movable jaws, or cheerful walking motion.',
    styles: [
      {
        id: 'style-purple-dino',
        name: 'Light-Up Purple Dino',
        image: '/products/image_85a56b29.png',
        price: 340,
        soldOut: false,
        swatchColor: '#A987C9',
      },
      {
        id: 'style-cute-pony',
        name: 'Musical Walking Pony',
        image: '/products/image_b316a2e3.png',
        price: 320,
        soldOut: false,
        swatchColor: '#F7DE5E',
      },
      {
        id: 'style-green-trex',
        name: 'Articulated Green T-Rex',
        image: '/products/image_83ed1b14.png',
        price: 299,
        soldOut: false,
        swatchColor: '#3E8A36',
      },
    ],
  },

  // 4. BUBBLES & ACTION
  {
    id: 'prod-bubble-blasters',
    name: 'Automatic Bubble Blasters & Magic Wands',
    category: 'Bubbles & Action',
    ageRange: '3+ Years',
    featured: true,
    description:
      'Continuous streams of shimmering bubbles with zero effort! Choose between LED shark blaster, blooming lotus wand, or starry unicorn blaster.',
    styles: [
      {
        id: 'style-shark-bubble',
        name: 'Blue Shark LED Bubble Gun',
        image: '/products/image_ec421977.png',
        price: 349,
        soldOut: false,
        swatchColor: '#38A2DC',
      },
      {
        id: 'style-lotus-wand',
        name: 'Pink Lotus Bubble Wand',
        image: '/products/image_0c2b7704.png',
        price: 379,
        soldOut: false,
        swatchColor: '#F54B8D',
      },
      {
        id: 'style-pegasus-bubble',
        name: 'Pegasus Unicorn Bubble Gun',
        image: '/products/image_a3db410f.png',
        price: 329,
        soldOut: false,
        swatchColor: '#9A2CC6',
      },
    ],
  },
  {
    id: 'prod-spiderman-flyer',
    name: 'Spider-Man Pull-String Flying Launcher',
    category: 'Bubbles & Action',
    ageRange: '3+ Years',
    description:
      'Pull the ring cord and launch the winged hero high into the air with spinning web wings—hours of outdoor backyard fun.',
    styles: [
      {
        id: 'style-spidey-flyer',
        name: 'Classic Red & Blue Launcher',
        image: '/products/image_f97d657d.png',
        extraImages: ['/products/image_612bde84.png'],
        price: 160,
        soldOut: false,
        swatchColor: '#D9342B',
      },
    ],
  },
  {
    id: 'prod-transform-balls',
    name: 'Magic UFO & Fruit Transformation Balls',
    category: 'Bubbles & Action',
    ageRange: '3+ Years',
    description:
      'Press down to flatten into a flying saucer disc—toss it in the air and watch it pop back into a bouncing ball mid-flight!',
    styles: [
      {
        id: 'style-ufo-red',
        name: 'Metallic Red UFO Ball',
        image: '/products/image_a6e21383.png',
        extraImages: ['/products/image_51c429bb.png', '/products/image_f1b86909.png'],
        price: 220,
        soldOut: false,
        swatchColor: '#BA2025',
      },
      {
        id: 'style-watermelon-pop',
        name: 'Watermelon Pop Ball',
        image: '/products/image_e3920ac7.png',
        price: 199,
        soldOut: false,
        swatchColor: '#5DA646',
      },
    ],
  },
  {
    id: 'prod-laser-pointer',
    name: 'Starry Green Beam Pointer Pen',
    category: 'Bubbles & Action',
    ageRange: '8+ Years',
    description:
      'Sleek anodized metal pointer with starry kaleidoscope lens cap and 2 AAA batteries included.',
    styles: [
      {
        id: 'style-laser-black',
        name: 'Matte Black + Batteries',
        image: '/products/image_3e7f9fe9.png',
        price: 240,
        soldOut: false,
        swatchColor: '#27272A',
      },
    ],
  },

  // 5. CUTE BAGS & BOTTLES
  {
    id: 'prod-silicone-bags',
    name: 'Mini Silicone Character Sling Bags',
    category: 'Cute Bags & Bottles',
    ageRange: '3+ Years',
    featured: true,
    description:
      'Soft, washable, waterproof silicone mini bags with beaded handles and smooth zippers—ideal for pocket treasures, coins, and picnics.',
    styles: [
      {
        id: 'style-kitty-pink',
        name: 'Hello Kitty Blush Pink',
        image: '/products/image_df5744d3.png',
        price: 280,
        soldOut: false,
        swatchColor: '#F7B7C8',
      },
      {
        id: 'style-cinna-blue',
        name: 'Cinnamoroll Baby Blue',
        image: '/products/image_5fba8c65.png',
        price: 280,
        soldOut: false,
        swatchColor: '#98CDF1',
      },
      {
        id: 'style-kuromi-backpack',
        name: 'Kuromi Mini Backpack',
        image: '/products/image_cc746ce5.png',
        price: 280,
        soldOut: false,
        swatchColor: '#F6B9CB',
      },
    ],
  },
  {
    id: 'prod-kids-backpacks',
    name: 'Kids Adventure Backpacks & Sling Bags',
    category: 'Cute Bags & Bottles',
    ageRange: '3+ Years',
    description:
      'Lightweight everyday bags with wipe-clean shells, adjustable straps, and kid-favorite themes for school, playdates, and travel.',
    styles: [
      {
        id: 'style-dino-bag-set',
        name: '3D Dino Backpack + Stationery',
        image: '/products/image_eaa3c9f8.png',
        price: 399,
        soldOut: false,
        swatchColor: '#E5C656',
      },
      {
        id: 'style-space-sling',
        name: 'Space Rocket Sling Bag',
        image: '/products/image_4b90c7e2.png',
        price: 260,
        soldOut: false,
        swatchColor: '#1E5AC8',
      },
      {
        id: 'style-frozen-sling',
        name: 'Frozen Ice Kingdom Sling',
        image: '/products/image_7d7ce520.png',
        extraImages: ['/products/image_c5e6fecb.png'],
        price: 260,
        soldOut: false,
        swatchColor: '#69BBE6',
      },
    ],
  },
  {
    id: 'prod-bear-pouch',
    name: 'Happy Times Baby Bear Shaker Pouch',
    category: 'Cute Bags & Bottles',
    ageRange: '4+ Years',
    description:
      'Roomy pastel lilac canvas pouch with a sparkling glitter heart shaker window and cute 3D bear & rainbow charms.',
    styles: [
      {
        id: 'style-lilac-pouch',
        name: 'Pastel Lilac Pouch',
        image: '/products/image_9f9539ca.png',
        price: 380,
        soldOut: false,
        swatchColor: '#C4AFDD',
      },
    ],
  },
  {
    id: 'prod-giraffe-bottle',
    name: 'Giraffe Insulated Kids Water Bottle',
    category: 'Cute Bags & Bottles',
    ageRange: '2+ Years',
    description:
      'Cute pocket-sized stainless steel insulated bottle with sculpted giraffe topper cap to keep drinks cool at school or outings.',
    styles: [
      {
        id: 'style-giraffe-caramel',
        name: 'Caramel Giraffe (350ml)',
        image: '/products/image_0719d02d.png',
        price: 350,
        soldOut: false,
        swatchColor: '#D6A46D',
      },
    ],
  },

  // 6. BRAIN & LEARNING
  {
    id: 'prod-eduphone',
    name: 'EduPhone Multi-Language Learning Phone',
    category: 'Brain & Learning',
    ageRange: '2+ Years',
    description:
      'Interactive 10-language, 28-function learning smartphone with animal sounds, alphabets, numbers, music, and a cute green dino back cover.',
    styles: [
      {
        id: 'style-eduphone-dino',
        name: 'Green Dino Edition',
        image: '/products/image_807454e9.png',
        price: 349,
        soldOut: false,
        swatchColor: '#48AE4C',
      },
    ],
  },
  {
    id: 'prod-flip-match',
    name: 'Flip & Match Fruit Memory Board Game',
    category: 'Brain & Learning',
    ageRange: '3+ Years',
    description:
      'Two-player brain-boosting tabletop matching game with 36 flip tiles, colorful fruit stickers, and tweezers for fine motor skills.',
    styles: [
      {
        id: 'style-flip-green',
        name: 'Forest Green Board Set',
        image: '/products/image_fdb9c753.png',
        price: 260,
        soldOut: false,
        swatchColor: '#419A72',
      },
    ],
  },
];
