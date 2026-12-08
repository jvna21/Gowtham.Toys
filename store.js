/* ==========================================================================
   store.js — Gowtham Toys Catalog, Toy Box Cart, WhatsApp Checkout & UI
   All files live in one flat root folder; media paths are direct filenames.
   ========================================================================== */

(function () {
  const CATALOG_KEY = 'gowtham_toys_catalog_v2';
  const TOYBOX_KEY = 'gowtham_toy_box_v2';
  const WHATSAPP_NUMBER = '917981854272'; // 7981854272 with India code

  // Category list — "Notebooks & Diaries" is placed FIRST so it opens active by default
  const DEFAULT_CATEGORIES = [
    { id: 'notebooks-diaries', name: 'Notebooks & Diaries' },
    { id: 'stationery', name: 'Smart Stationery' },
    { id: 'bags-bottles', name: 'Cute Bags & Bottles' },
    { id: 'vehicles', name: 'Cars, Bikes & Trucks' },
    { id: 'musical-learning', name: 'Musical & Learning' },
    { id: 'action-outdoor', name: 'Dinos, Action & Bubbles' }
  ];

  // Starter catalog pre-populated with all real workspace photos, video & Indian ₹ prices
  const DEFAULT_PRODUCTS = [
    // --- 1. NOTEBOOKS & DIARIES (Active First!) ---
    {
      id: 'sea-salt-bear-notebook',
      name: 'Sea Salt Bear Illustrated Notebook',
      category: 'notebooks-diaries',
      ageGroup: '5-7',
      featured: true,
      description: 'Thick hardcover illustrated kids notebook with smooth cream pages, adorable bear dessert artwork, and matching back motif.',
      styles: [
        { id: 'brown-dessert', name: 'Chocolate Bear', price: 149, image: 'notebooks-diaries-03.jpeg', soldOut: false },
        { id: 'cream-cheesecake', name: 'Cream Cheesecake', price: 149, image: 'notebooks-diaries-05.jpeg', soldOut: false }
      ]
    },
    {
      id: 'minnie-family-diary',
      name: "Happy Minnie's Family Pocket Notebook",
      category: 'notebooks-diaries',
      ageGroup: '5-7',
      featured: true,
      description: 'Cheerful pastel lavender hardcover notebook with cute guitar-playing bear art—great for school notes, sketching, or daily journaling.',
      styles: [
        { id: 'lavender-bear', name: 'Lavender Guitar Bear', price: 119, image: 'notebooks-diaries-02.jpeg', soldOut: false }
      ]
    },
    {
      id: 'astronaut-3d-notebook',
      name: '3D Space Astronaut Pop-Up Notebook',
      category: 'notebooks-diaries',
      ageGroup: '5-7',
      featured: true,
      description: 'Soft squishy 3D astronaut character raised on a stitched planet cover with neat ruled pages inside for homework and doodles.',
      styles: [
        { id: 'galaxy-purple', name: 'Galaxy Purple', price: 199, image: 'notebooks-diaries-04.jpeg', soldOut: false }
      ]
    },
    {
      id: 'cinnamoroll-lock-diary',
      name: 'Hello Cuties Secret Combination Lock Diary',
      category: 'notebooks-diaries',
      ageGroup: '8-12',
      featured: true,
      description: 'Keeps kids’ secrets safe! Pastel sky-blue checkered hardcover diary featuring a working 3-digit combination clasp lock.',
      styles: [
        { id: 'sky-checkered', name: 'Sky Blue Lock', price: 249, image: 'notebooks-diaries-01.jpeg', soldOut: false }
      ]
    },

    // --- 2. SMART STATIONERY ---
    {
      id: 'lcd-calculator-pencil-box',
      name: '3-in-1 LCD Writing Pad & Pencil Box',
      category: 'stationery',
      ageGroup: '5-7',
      featured: true,
      description: 'Clever school pencil case with built-in reusable LCD doodle slate, stylus pen, and calculator (on select editions).',
      styles: [
        { id: 'sky-calc', name: 'Sky Blue (3-in-1)', price: 349, image: 'stationery-lcd-box-blue.jpeg', soldOut: false },
        { id: 'green-calc', name: 'Lime Green (3-in-1)', price: 349, image: 'stationery-lcd-box-green.jpeg', soldOut: false },
        { id: 'cream-lcd', name: 'Warm Cream (2-in-1)', price: 299, image: 'stationery-lcd-box-cream.jpeg', soldOut: false }
      ]
    },
    {
      id: 'monster-bunny-sharpener',
      name: 'Cute Monster Bunny Desk Sharpener',
      category: 'stationery',
      ageGroup: '5-7',
      featured: false,
      description: 'Collectible bunny-hood character figure that doubles as a neat, mess-free manual pencil sharpener for kids’ study desks.',
      styles: [
        { id: 'purple-hood', name: 'Purple Hood', price: 119, image: 'sharpener-bunny-purple.jpeg', soldOut: false },
        { id: 'red-cap', name: 'Red Cap', price: 119, image: 'sharpener-bunny-red.jpeg', soldOut: false }
      ]
    },

    // --- 3. CUTE BAGS & BOTTLES ---
    {
      id: 'silicone-character-purse',
      name: 'Kawaii Silicone Mini Handbag',
      category: 'bags-bottles',
      ageGroup: '2-4',
      featured: false,
      description: 'Soft, washable, kid-safe silicone mini zipper purse with beaded top handles and adorable 3D cartoon characters.',
      styles: [
        { id: 'hello-kitty', name: 'Hello Kitty Pink', price: 249, image: 'bag-hello-kitty-pink.jpeg', soldOut: false },
        { id: 'kuromi-pink', name: 'Kuromi Pink Pack', price: 249, image: 'bag-kuromi-pink.jpeg', soldOut: false },
        { id: 'cinnamoroll-blue', name: 'Cinnamoroll Sky Blue', price: 249, image: 'bag-cinnamoroll-blue.jpeg', soldOut: false }
      ]
    },
    {
      id: 'frozen-kids-sling-bag',
      name: 'Frozen Snowflake Kids Sling Bag',
      category: 'bags-bottles',
      ageGroup: '5-7',
      featured: false,
      description: 'Lightweight embossed hardshell sling bag with adjustable strap—ideal for snacks, pocket diaries, and outings.',
      styles: [
        { id: 'round-crossbody', name: 'Round Crossbody', price: 299, image: 'bag-frozen-round.jpeg', soldOut: false },
        { id: 'teardrop-sling', name: 'Teardrop Chest Sling', price: 319, image: 'bag-frozen-sling.jpeg', soldOut: false }
      ]
    },
    {
      id: 'dino-backpack-combo',
      name: '3D Dinosaur Backpack & Stationery Combo',
      category: 'bags-bottles',
      ageGroup: '2-4',
      featured: true,
      description: 'Playful 3D dino preschool backpack bundled with pencils, scale, sharpener, eraser, and a cute dino coloring sheet.',
      styles: [
        { id: 'yellow-dino-set', name: 'Sunny Dino Combo', price: 549, image: 'bag-dino-backpack-set.jpeg', soldOut: false }
      ]
    },
    {
      id: 'happy-times-shaker-pouch',
      name: 'Baby Bear Glitter Shaker Zipper Pouch',
      category: 'bags-bottles',
      ageGroup: '5-7',
      featured: false,
      description: 'Pastel lavender fabric pouch featuring a heart-shaped confetti shaker window and sweet bear & cupcake charms.',
      styles: [
        { id: 'lavender-bear', name: 'Lavender Bear', price: 199, image: 'bag-lavender-bear-pouch.jpeg', soldOut: false }
      ]
    },
    {
      id: 'giraffe-kids-flask',
      name: 'Cute Deer Antler Kids Insulated Bottle',
      category: 'bags-bottles',
      ageGroup: '2-4',
      featured: false,
      description: 'Compact stainless-steel insulated water bottle with an adorable soft deer-ear cap—keeps drinks fresh for school & travel.',
      styles: [
        { id: 'giraffe-caramel', name: 'Caramel Spots', price: 349, image: 'bottle-giraffe-kids.jpeg', soldOut: false }
      ]
    },

    // --- 4. CARS, BIKES & TRUCKS ---
    {
      id: 'cruiser-friction-bike',
      name: 'Royal Cruiser Friction Motorcycle',
      category: 'vehicles',
      ageGroup: '5-7',
      featured: false,
      description: 'Chrome-accented cruiser bike with smooth push-and-go friction wheels and realistic engine detailing.',
      styles: [
        { id: 'royal-green', name: 'Metallic Green', price: 249, image: 'vehicle-bike-royal-green.jpeg', soldOut: false },
        { id: 'enfield-blue', name: 'Metallic Blue', price: 249, image: 'vehicle-bike-enfield-blue.jpeg', soldOut: false }
      ]
    },
    {
      id: 'speed-racer-cars',
      name: 'Turbo Street & City Racer Cars',
      category: 'vehicles',
      ageGroup: '2-4',
      featured: false,
      description: 'Smooth-rolling toy cars with rounded edges and bright finishes for imaginative floor-track races.',
      styles: [
        { id: 'sky-supercar', name: 'Sky Blue Supercar', price: 229, image: 'vehicle-car-sky-supercar.jpeg', soldOut: false },
        { id: 'mocha-t9', name: 'Mocha Cream T-9', price: 249, image: 'vehicle-car-t9-mocha.jpeg', soldOut: false },
        { id: 'white-ev', name: 'White EV City Car', price: 199, image: 'vehicle-car-white-ev.jpeg', soldOut: false }
      ]
    },
    {
      id: 'jumbo-monster-truck',
      name: 'Jumbo Monster 1000 Rock Crawler 4x4',
      category: 'vehicles',
      ageGroup: '5-7',
      featured: false,
      description: 'Rugged sky-blue off-road buggy with oversized chunky tires and spare wheel mounted at the back.',
      styles: [
        { id: 'sky-4x4', name: 'Sky Blue 4x4', price: 299, image: 'vehicle-monster-truck-blue.jpeg', soldOut: false }
      ]
    },
    {
      id: 'metal-racing-4pack',
      name: 'Die-Cast Metal Racing Cars (4-Pack)',
      category: 'vehicles',
      ageGroup: '5-7',
      featured: false,
      description: 'Value gift card with 4 sleek die-cast metal rally race cars in vibrant numbered liveries.',
      styles: [
        { id: 'rally-4pack', name: '4-Car Rally Set', price: 180, image: 'vehicle-metal-cars-4pack.jpeg', soldOut: false }
      ]
    },
    {
      id: 'kuromi-mist-spray-car',
      name: 'Kuromi LED Mist-Spray Racer Car',
      category: 'vehicles',
      ageGroup: '5-7',
      featured: true,
      description: 'Showstopper pink convertible driven by Kuromi with glowing underbody LEDs and real water-mist exhaust spray!',
      styles: [
        { id: 'pink-kuromi-spray', name: 'Pink LED + Mist', price: 499, image: 'vehicle-kuromi-spray-car.jpeg', soldOut: false }
      ]
    },

    // --- 5. MUSICAL & LEARNING ---
    {
      id: 'talking-bird-cage',
      name: 'Talking & Chirping Bird Cage Toy',
      category: 'musical-learning',
      ageGroup: '2-4',
      featured: true,
      video: 'musical-bird-cage-demo.mp4',
      description: 'Interactive twin birds inside a pink & white cage! Chirps cheerfully, flaps wings, and repeats words back in a playful voice.',
      styles: [
        { id: 'classic-pink', name: 'Pink & White Cage', price: 399, image: 'musical-bird-cage-1.jpeg', soldOut: false, gallery: ['musical-bird-cage-1.jpeg', 'musical-bird-cage-2.jpeg'] },
        { id: 'chirping-duo', name: 'Flapping Wings Mode', price: 399, image: 'musical-bird-cage-2.jpeg', soldOut: false }
      ]
    },
    {
      id: 'mist-dancing-duckling',
      name: 'Cool Goggles Mist-Spray Dancing Duckling',
      category: 'musical-learning',
      ageGroup: '2-4',
      featured: false,
      description: 'Musical rolling duckling wearing cool turquoise goggles—lights up, dances, and puffs gentle cool mist!',
      styles: [
        { id: 'yellow-goggles', name: 'Yellow Duckling', price: 449, image: 'musical-dancing-duckling.jpeg', soldOut: false }
      ]
    },
    {
      id: 'disco-dancing-doll',
      name: 'Spinning Disco Light Musical Doll',
      category: 'musical-learning',
      ageGroup: '2-4',
      featured: false,
      description: 'Cute pigtail doll standing on colorful disco-light wheels that spin and play cheerful melodies.',
      styles: [
        { id: 'pink-floral-dress', name: 'Pink Dress + Disco', price: 429, image: 'musical-dancing-doll.jpeg', soldOut: false }
      ]
    },
    {
      id: 'small-duck-escalator-track',
      name: 'Small Duck Musical Escalator Coaster',
      category: 'musical-learning',
      ageGroup: '2-4',
      featured: false,
      description: 'Watch little yellow ducks climb the glowing escalator stairs and zoom down the winding blue slide track!',
      styles: [
        { id: 'duck-track-set', name: 'Complete Track + Ducks', price: 499, image: 'musical-duck-track.jpeg', soldOut: false }
      ]
    },
    {
      id: 'cute-walking-pony',
      name: 'Cute Musical Walking Pony',
      category: 'musical-learning',
      ageGroup: '2-4',
      featured: false,
      description: 'Sweet white & pastel-gold pony with translucent light-up saddle that trots along with playful music.',
      styles: [
        { id: 'pastel-pony', name: 'White & Gold Pony', price: 329, image: 'musical-walking-pony.jpeg', soldOut: false }
      ]
    },
    {
      id: 'eduphone-dino-learning',
      name: 'EduPhone 10-Language Learning Phone',
      category: 'musical-learning',
      ageGroup: '2-4',
      featured: true,
      description: 'Multi-language kids learning smartphone featuring 28 functions: animals, fruits, ABCs, numbers, and gentle rhymes.',
      styles: [
        { id: 'green-dino-case', name: 'Green Dino Edition', price: 399, image: 'learning-eduphone-dino.jpeg', soldOut: false }
      ]
    },
    {
      id: 'flip-match-board-game',
      name: 'Flip & Match Fruit Memory Board Game',
      category: 'musical-learning',
      ageGroup: '5-7',
      featured: false,
      description: 'Fun 2-player family memory game! Flip discs with the included tweezers to match colorful fruit pairs.',
      styles: [
        { id: 'mint-board-set', name: 'Mint Tray Set', price: 349, image: 'game-flip-match.jpeg', soldOut: false }
      ]
    },

    // --- 6. DINOS, ACTION & BUBBLES ---
    {
      id: 'transforming-magic-ball',
      name: 'Transforming Pop-Open Magic Ball',
      category: 'action-outdoor',
      ageGroup: '5-7',
      featured: false,
      description: 'Fidget & toss ball that pops open mid-air or on tap to reveal vibrant multi-layered petals and shapes!',
      styles: [
        { id: 'watermelon-ball', name: 'Watermelon Pop Ball', price: 199, image: 'action-ball-watermelon.jpeg', soldOut: false },
        {
          id: 'metallic-red-ufo',
          name: 'Metallic Red UFO',
          price: 249,
          image: 'action-ball-red-closed.jpeg',
          soldOut: false,
          gallery: ['action-ball-red-closed.jpeg', 'action-ball-red-open.jpeg', 'action-ball-red-box.jpeg']
        }
      ]
    },
    {
      id: 'bubble-blaster-collection',
      name: 'Automatic LED & Floral Bubble Blasters',
      category: 'action-outdoor',
      ageGroup: '2-4',
      featured: true,
      description: 'Outdoor backyard fun! Sends out streams of shimmering bubbles at the press of a button—includes bubble bottle.',
      styles: [
        { id: 'blue-shark-led', name: 'Blue Shark LED', price: 399, image: 'outdoor-bubble-shark.jpeg', soldOut: false },
        { id: 'purple-pegasus', name: 'Purple Pegasus', price: 349, image: 'outdoor-bubble-unicorn.jpeg', soldOut: false },
        { id: 'pink-lotus-wand', name: 'Pink Lotus Wand', price: 299, image: 'outdoor-bubble-lotus.jpeg', soldOut: false }
      ]
    },
    {
      id: 'spiderman-flying-launchers',
      name: 'Spider-Man Sky Flyer & Launcher',
      category: 'action-outdoor',
      ageGroup: '5-7',
      featured: false,
      description: 'Outdoor superhero action! Pull the cord or press the launcher to send Spider-Man spinning high into the air.',
      styles: [
        { id: 'pull-spinner', name: 'Pull-String Spinner', price: 179, image: 'action-spiderman-pull.jpeg', soldOut: false },
        { id: 'rocket-launcher', name: 'Web-Wing Launcher', price: 229, image: 'action-spiderman-rocket.jpeg', soldOut: false }
      ]
    },
    {
      id: 'dinosaur-adventure-toys',
      name: 'Dinosaur Explorer Collection',
      category: 'action-outdoor',
      ageGroup: '5-7',
      featured: false,
      description: 'Choose between a glowing electric walking Brontosaurus or a detailed articulated T-Rex with roaring jaw action.',
      styles: [
        { id: 'purple-electric-dino', name: 'Light-Up Brontosaurus', price: 449, image: 'dino-electric-purple.jpeg', soldOut: false },
        { id: 'green-trex-jaw', name: 'Roaring Jaw T-Rex', price: 299, image: 'dino-trex-green.jpeg', soldOut: false }
      ]
    },
    {
      id: 'starry-laser-pointer',
      name: 'Starry Pattern Green Laser Pen Set',
      category: 'action-outdoor',
      ageGroup: '8-12',
      featured: false,
      description: 'Starlight kaleidoscope laser pen with batteries included for ceiling star-pattern fun (adult supervision recommended for kids).',
      styles: [
        { id: 'matte-black-pen', name: 'Black Pen + Batteries', price: 249, image: 'tech-laser-pointer.jpeg', soldOut: false }
      ]
    }
  ];

  // State Helpers
  function loadCatalog() {
    try {
      const saved = localStorage.getItem(CATALOG_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.products) && parsed.products.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not read saved catalog, using defaults:', e);
    }
    return {
      categories: JSON.parse(JSON.stringify(DEFAULT_CATEGORIES)),
      products: JSON.parse(JSON.stringify(DEFAULT_PRODUCTS))
    };
  }

  function saveCatalog(catalog) {
    localStorage.setItem(CATALOG_KEY, JSON.stringify(catalog));
  }

  function loadToyBox() {
    try {
      const saved = localStorage.getItem(TOYBOX_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  function saveToyBox(items) {
    localStorage.setItem(TOYBOX_KEY, JSON.stringify(items));
  }

  function formatINR(amount) {
    const num = Number(amount) || 0;
    return `₹${num.toLocaleString('en-IN')}`;
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getCategoryName(catalog, categoryId) {
    const found = catalog.categories.find((c) => c.id === categoryId);
    return found ? found.name : categoryId;
  }

  // Cheerful Toast ("added to your toy box 🫶🏻")
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById('toyboxToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toyboxToast';
      toast.className = 'toybox-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  // ==========================================================================
  // Toy Box Cart Operations & Slide-Over Drawer
  // ==========================================================================
  function addToToyBox(productId, styleId, qty = 1) {
    const catalog = loadCatalog();
    const product = catalog.products.find((p) => p.id === productId);
    if (!product) return;
    const style = product.styles.find((s) => s.id === styleId) || product.styles[0];
    if (!style || style.soldOut) return;

    const cart = loadToyBox();
    const existing = cart.find((item) => item.productId === product.id && item.styleId === style.id);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        productId: product.id,
        styleId: style.id,
        name: product.name,
        styleName: style.name,
        price: Number(style.price),
        image: style.image,
        qty: qty
      });
    }
    saveToyBox(cart);
    updateToyBoxUI();
    showToast('added to your toy box 🫶🏻');
  }

  function updateCartQty(productId, styleId, delta) {
    let cart = loadToyBox();
    const idx = cart.findIndex((i) => i.productId === productId && i.styleId === styleId);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveToyBox(cart);
    updateToyBoxUI();
  }

  function removeFromCart(productId, styleId) {
    const cart = loadToyBox().filter((i) => !(i.productId === productId && i.styleId === styleId));
    saveToyBox(cart);
    updateToyBoxUI();
  }

  function ensureToyBoxDrawer() {
    if (document.getElementById('toyboxDrawer')) return;

    const backdrop = document.createElement('div');
    backdrop.id = 'toyboxBackdrop';
    backdrop.className = 'drawer-backdrop';

    const drawer = document.createElement('aside');
    drawer.id = 'toyboxDrawer';
    drawer.className = 'toybox-drawer';
    drawer.setAttribute('aria-label', 'Toy Box');
    drawer.innerHTML = `
      <div class="drawer-header">
        <h2>🧸 Your Toy Box</h2>
        <button type="button" class="icon-close-btn" id="closeToyboxBtn" aria-label="Close Toy Box">&times;</button>
      </div>
      <div class="drawer-body" id="toyboxItemsList"></div>
      <div class="drawer-footer">
        <div class="drawer-total-row">
          <span>Total</span>
          <span id="toyboxTotalAmount">₹0</span>
        </div>
        <input type="text" id="toyboxCustomerNote" class="customer-note-input" placeholder="Your name or delivery city (optional)">
        <button type="button" id="orderWhatsappBtn" class="btn-whatsapp">Order on WhatsApp</button>
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    backdrop.addEventListener('click', closeToyBox);
    document.getElementById('closeToyboxBtn').addEventListener('click', closeToyBox);
    document.getElementById('orderWhatsappBtn').addEventListener('click', handleWhatsAppOrder);
  }

  function openToyBox() {
    ensureToyBoxDrawer();
    updateToyBoxUI();
    document.getElementById('toyboxBackdrop').classList.add('open');
    document.getElementById('toyboxDrawer').classList.add('open');
  }

  function closeToyBox() {
    const backdrop = document.getElementById('toyboxBackdrop');
    const drawer = document.getElementById('toyboxDrawer');
    if (backdrop) backdrop.classList.remove('open');
    if (drawer) drawer.classList.remove('open');
  }

  function updateToyBoxUI() {
    const cart = loadToyBox();
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    document.querySelectorAll('.toybox-count').forEach((badge) => {
      badge.textContent = totalCount;
    });

    const listEl = document.getElementById('toyboxItemsList');
    const totalEl = document.getElementById('toyboxTotalAmount');
    const waBtn = document.getElementById('orderWhatsappBtn');
    if (!listEl || !totalEl) return;

    totalEl.textContent = formatINR(totalPrice);
    if (waBtn) waBtn.disabled = cart.length === 0;

    if (cart.length === 0) {
      listEl.innerHTML = `
        <div style="text-align:center; padding:42px 14px; color:var(--charcoal-soft);">
          <p style="font-family:var(--font-display); font-size:1.15rem; margin-bottom:8px;">Your Toy Box is empty!</p>
          <p style="font-size:0.9rem; margin-bottom:18px;">Explore Notebooks & Diaries, Cute Bags, and fun toys to fill it up.</p>
          <a href="shop.html" class="btn-primary">Browse Toys</a>
        </div>
      `;
      return;
    }

    listEl.innerHTML = cart.map((item) => `
      <div class="toybox-item">
        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}">
        <div>
          <div style="font-family:var(--font-display); font-weight:600; font-size:0.95rem; line-height:1.25;">${escapeHTML(item.name)}</div>
          <div style="font-size:0.8rem; color:var(--charcoal-soft); margin-top:2px;">Style: ${escapeHTML(item.styleName)} • ${formatINR(item.price)}</div>
          <div class="toybox-qty-row">
            <div class="qty-stepper">
              <button type="button" data-qty-action="dec" data-pid="${escapeHTML(item.productId)}" data-sid="${escapeHTML(item.styleId)}" aria-label="Decrease quantity">-</button>
              <span style="font-weight:800; font-size:0.88rem;">${item.qty}</span>
              <button type="button" data-qty-action="inc" data-pid="${escapeHTML(item.productId)}" data-sid="${escapeHTML(item.styleId)}" aria-label="Increase quantity">+</button>
            </div>
            <strong style="font-family:var(--font-display);">${formatINR(item.price * item.qty)}</strong>
            <button type="button" class="remove-item-btn" data-remove-pid="${escapeHTML(item.productId)}" data-remove-sid="${escapeHTML(item.styleId)}">Remove</button>
          </div>
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-qty-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const delta = btn.dataset.qtyAction === 'inc' ? 1 : -1;
        updateCartQty(btn.dataset.pid, btn.dataset.sid, delta);
      });
    });

    listEl.querySelectorAll('[data-remove-pid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        removeFromCart(btn.dataset.removePid, btn.dataset.removeSid);
      });
    });
  }

  function handleWhatsAppOrder() {
    const cart = loadToyBox();
    if (cart.length === 0) return;

    const noteInput = document.getElementById('toyboxCustomerNote');
    const note = noteInput ? noteInput.value.trim() : '';
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const lines = [
      'Hello Gowtham Toys! 🧸',
      'I would like to order from my Toy Box:',
      ''
    ];
    cart.forEach((item, index) => {
      lines.push(`${index + 1}. ${item.name} (${item.styleName}) × ${item.qty} = ${formatINR(item.price * item.qty)}`);
    });
    lines.push('');
    lines.push(`Total Amount: ${formatINR(total)}`);
    if (note) {
      lines.push(`Customer Note: ${note}`);
    }
    lines.push('');
    lines.push('Please share payment & delivery details. Thank you!');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  }

  // ==========================================================================
  // Product Card Builder (Supports Inline Style Switching on Card)
  // ==========================================================================
  function createProductCardElement(product, catalog) {
    const card = document.createElement('article');
    card.className = 'product-card';

    // Default to first in-stock style, or first style if all sold out
    let activeStyle = product.styles.find((s) => !s.soldOut) || product.styles[0];

    function renderCard() {
      const catName = getCategoryName(catalog, product.category);
      const detailUrl = `product.html?id=${encodeURIComponent(product.id)}&style=${encodeURIComponent(activeStyle.id)}`;

      card.innerHTML = `
        <a href="${detailUrl}" class="product-media-box" aria-label="View ${escapeHTML(product.name)}">
          <img src="${escapeHTML(activeStyle.image)}" alt="${escapeHTML(product.name)} — ${escapeHTML(activeStyle.name)}" loading="lazy">
          <div class="badge-row">
            <span class="pill-badge">${escapeHTML(product.ageGroup)} yrs</span>
            <div style="display:flex; gap:5px;">
              ${product.video ? '<span class="pill-badge video-badge">▶ Video</span>' : ''}
              ${activeStyle.soldOut ? '<span class="pill-badge soldout-badge">Sold Out</span>' : ''}
            </div>
          </div>
        </a>
        <div>
          <div class="product-category-label">${escapeHTML(catName)}</div>
          <h3 class="product-title"><a href="${detailUrl}">${escapeHTML(product.name)}</a></h3>
        </div>
        <p class="product-desc-short">${escapeHTML(product.description)}</p>
        <div class="style-switcher">
          <span class="style-switcher-label">${product.styles.length > 1 ? 'Pick Style:' : 'Style:'}</span>
          <div class="style-pills">
            ${product.styles.map((s) => `
              <button type="button"
                class="style-pill ${s.id === activeStyle.id ? 'active' : ''} ${s.soldOut ? 'is-sold-out' : ''}"
                data-style-id="${escapeHTML(s.id)}">
                ${escapeHTML(s.name)}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="product-footer-row">
          <span class="price-tag">${formatINR(activeStyle.price)}</span>
          <button type="button" class="btn-add-toybox" ${activeStyle.soldOut ? 'disabled' : ''}>
            ${activeStyle.soldOut ? 'Sold Out' : 'Add to Toy Box'}
          </button>
        </div>
      `;

      card.querySelectorAll('.style-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          const picked = product.styles.find((s) => s.id === pill.dataset.styleId);
          if (picked) {
            activeStyle = picked;
            renderCard();
          }
        });
      });

      const addBtn = card.querySelector('.btn-add-toybox');
      if (addBtn && !activeStyle.soldOut) {
        addBtn.addEventListener('click', () => {
          addToToyBox(product.id, activeStyle.id, 1);
        });
      }
    }

    renderCard();
    return card;
  }

  // ==========================================================================
  // Homepage: Opening Scroll Reveal ("G toys" -> "Gowtham") & Featured Picks
  // ==========================================================================
  function initHomePage() {
    const revealStage = document.getElementById('brandRevealStage');
    if (revealStage) {
      let hasRevealed = false;

      function triggerRevealOnce() {
        if (hasRevealed) return;
        hasRevealed = true;
        revealStage.classList.add('is-revealed');
        window.removeEventListener('scroll', onScrollCheck);
        window.removeEventListener('wheel', onWheelDown);
        window.removeEventListener('touchmove', onTouchMove);
      }

      function onScrollCheck() {
        if (window.scrollY > 6) {
          triggerRevealOnce();
        }
      }

      function onWheelDown(e) {
        if (e.deltaY > 0) {
          triggerRevealOnce();
        }
      }

      let touchStartY = null;
      window.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches[0]) touchStartY = e.touches[0].clientY;
      }, { passive: true });

      function onTouchMove(e) {
        if (touchStartY !== null && e.touches && e.touches[0]) {
          if (touchStartY - e.touches[0].clientY > 8) {
            triggerRevealOnce();
          }
        }
      }

      if (window.scrollY > 6) {
        triggerRevealOnce();
      } else {
        window.addEventListener('scroll', onScrollCheck, { passive: true });
        window.addEventListener('wheel', onWheelDown, { passive: true });
        window.addEventListener('touchmove', onTouchMove, { passive: true });
      }
    }

    renderHomeFeatured();
  }

  function renderHomeFeatured() {
    const grid = document.getElementById('homeFeaturedGrid');
    if (!grid) return;
    const catalog = loadCatalog();
    const featured = catalog.products.filter((p) => p.featured).slice(0, 8);
    grid.innerHTML = '';
    featured.forEach((product) => {
      grid.appendChild(createProductCardElement(product, catalog));
    });
  }

  // ==========================================================================
  // Shop Page: Category Tabs (Notebooks & Diaries first!), Age & Search Filters
  // ==========================================================================
  let activeCategory = 'notebooks-diaries';
  let activeAge = 'all';
  let activeQuery = '';

  function initShopPage() {
    const grid = document.getElementById('shopProductGrid');
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    const urlCat = params.get('category');
    const urlAge = params.get('age');
    const urlQ = params.get('q');

    if (urlCat) {
      activeCategory = urlCat;
    } else if (urlAge || urlQ) {
      activeCategory = 'all';
    } else {
      activeCategory = 'notebooks-diaries'; // Default active first!
    }

    if (urlAge) activeAge = urlAge;
    if (urlQ) {
      activeQuery = urlQ;
      const searchInput = document.getElementById('headerSearchInput');
      if (searchInput) searchInput.value = urlQ;
    }

    renderShopPage();
  }

  function renderShopPage() {
    const tabsWrap = document.getElementById('shopCategoryTabs');
    const ageWrap = document.getElementById('shopAgeFilters');
    const grid = document.getElementById('shopProductGrid');
    const countLabel = document.getElementById('shopResultsCount');
    if (!tabsWrap || !grid) return;

    const catalog = loadCatalog();

    // Ensure any custom categories added in Admin appear automatically
    const knownCatIds = new Set(catalog.categories.map((c) => c.id));
    catalog.products.forEach((p) => {
      if (!knownCatIds.has(p.category)) {
        knownCatIds.add(p.category);
        catalog.categories.push({ id: p.category, name: p.category });
      }
    });

    const tabs = [...catalog.categories, { id: 'all', name: 'All Toys' }];
    tabsWrap.innerHTML = tabs.map((cat) => `
      <button type="button" class="cat-tab ${activeCategory === cat.id ? 'active' : ''}" data-cat-id="${escapeHTML(cat.id)}">
        ${escapeHTML(cat.name)}
      </button>
    `).join('');

    tabsWrap.querySelectorAll('.cat-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.catId;
        renderShopPage();
      });
    });

    if (ageWrap) {
      const ages = [
        { id: 'all', label: 'All Ages' },
        { id: '2-4', label: '2–4 Years' },
        { id: '5-7', label: '5–7 Years' },
        { id: '8-12', label: '8–12 Years' }
      ];
      ageWrap.innerHTML = ages.map((a) => `
        <button type="button" class="age-chip ${activeAge === a.id ? 'active' : ''}" data-age-id="${a.id}">
          ${a.label}
        </button>
      `).join('');

      ageWrap.querySelectorAll('.age-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          activeAge = chip.dataset.ageId;
          renderShopPage();
        });
      });
    }

    const qLower = activeQuery.trim().toLowerCase();
    const filtered = catalog.products.filter((p) => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchAge = activeAge === 'all' || p.ageGroup === activeAge;
      const matchSearch = !qLower ||
        p.name.toLowerCase().includes(qLower) ||
        p.description.toLowerCase().includes(qLower) ||
        getCategoryName(catalog, p.category).toLowerCase().includes(qLower) ||
        p.styles.some((s) => s.name.toLowerCase().includes(qLower));
      return matchCat && matchAge && matchSearch;
    });

    if (countLabel) {
      const activeCatLabel = activeCategory === 'all' ? 'All Toys' : getCategoryName(catalog, activeCategory);
      countLabel.textContent = `${filtered.length} ${filtered.length === 1 ? 'item' : 'items'} in ${activeCatLabel}` +
        (qLower ? ` matching "${activeQuery.trim()}"` : '');
    }

    grid.innerHTML = '';
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="info-card" style="grid-column: 1 / -1; text-align:center;">
          <h3>No matching toys found</h3>
          <p>Try switching to All Toys or clearing your search filter.</p>
          <button type="button" class="btn-secondary" id="resetShopFiltersBtn">Show All Toys</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetShopFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeCategory = 'all';
          activeAge = 'all';
          activeQuery = '';
          const searchInput = document.getElementById('headerSearchInput');
          if (searchInput) searchInput.value = '';
          renderShopPage();
        });
      }
      return;
    }

    filtered.forEach((product) => {
      grid.appendChild(createProductCardElement(product, catalog));
    });
  }

  // ==========================================================================
  // Product Detail Page (product.html)
  // ==========================================================================
  function initProductDetailPage() {
    const stage = document.getElementById('productDetailRoot');
    if (!stage) return;
    renderProductDetailPage();
  }

  function renderProductDetailPage() {
    const stage = document.getElementById('productDetailRoot');
    if (!stage) return;

    const catalog = loadCatalog();
    const params = new URLSearchParams(window.location.search);
    const prodId = params.get('id');
    const styleParam = params.get('style');

    const product = catalog.products.find((p) => p.id === prodId) || catalog.products[0];
    if (!product) return;

    let selectedStyle = product.styles.find((s) => s.id === styleParam) ||
      product.styles.find((s) => !s.soldOut) ||
      product.styles[0];

    let activeMedia = { type: 'image', src: selectedStyle.image };

    function buildMediaItems() {
      const items = [];
      const seen = new Set();

      function pushImg(src, label) {
        if (src && !seen.has(src)) {
          seen.add(src);
          items.push({ type: 'image', src, label });
        }
      }

      pushImg(selectedStyle.image, selectedStyle.name);
      if (Array.isArray(selectedStyle.gallery)) {
        selectedStyle.gallery.forEach((img, idx) => pushImg(img, `View ${idx + 1}`));
      }
      product.styles.forEach((s) => pushImg(s.image, s.name));
      if (product.video) {
        items.push({ type: 'video', src: product.video, label: '▶ Video' });
      }
      return items;
    }

    function draw() {
      const catName = getCategoryName(catalog, product.category);
      const mediaItems = buildMediaItems();

      stage.innerHTML = `
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="index.html">Home</a>
          <span>›</span>
          <a href="shop.html?category=${encodeURIComponent(product.category)}">${escapeHTML(catName)}</a>
          <span>›</span>
          <span>${escapeHTML(product.name)}</span>
        </nav>

        <div class="product-detail-layout">
          <div>
            <div class="detail-media-stage">
              ${activeMedia.type === 'video'
                ? `<video src="${escapeHTML(activeMedia.src)}" controls playsinline></video>`
                : `<img src="${escapeHTML(activeMedia.src)}" alt="${escapeHTML(product.name)} — ${escapeHTML(selectedStyle.name)}">`
              }
            </div>
            ${mediaItems.length > 1 ? `
              <div class="detail-thumb-strip">
                ${mediaItems.map((m, i) => `
                  <button type="button" class="detail-thumb ${m.src === activeMedia.src && m.type === activeMedia.type ? 'active' : ''}" data-media-idx="${i}">
                    ${m.type === 'video'
                      ? `<span>▶<br>Video</span>`
                      : `<img src="${escapeHTML(m.src)}" alt="${escapeHTML(m.label)}">`
                    }
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <div class="detail-info-col">
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
              <span class="pill-badge">${escapeHTML(catName)}</span>
              <span class="pill-badge">Ages ${escapeHTML(product.ageGroup)} yrs</span>
            </div>

            <h1 style="font-family:var(--font-display); font-size:clamp(1.65rem, 3vw, 2.25rem); margin:0; line-height:1.15;">
              ${escapeHTML(product.name)}
            </h1>

            <div class="availability-pill ${selectedStyle.soldOut ? 'sold-out' : 'in-stock'}">
              ${selectedStyle.soldOut ? 'Sold Out in this style' : '● In Stock — Ready to Pack'}
            </div>

            <div class="detail-price">${formatINR(selectedStyle.price)}</div>

            <p style="margin:0; color:var(--charcoal-soft); font-size:1rem;">
              ${escapeHTML(product.description)}
            </p>

            <div class="style-switcher">
              <span class="style-switcher-label">Choose Style / Variant: <strong>${escapeHTML(selectedStyle.name)}</strong></span>
              <div class="style-pills">
                ${product.styles.map((s) => `
                  <button type="button"
                    class="style-pill ${s.id === selectedStyle.id ? 'active' : ''} ${s.soldOut ? 'is-sold-out' : ''}"
                    data-detail-style="${escapeHTML(s.id)}">
                    ${escapeHTML(s.name)} (${formatINR(s.price)})${s.soldOut ? ' • Sold Out' : ''}
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="detail-actions">
              <button type="button" id="detailAddBtn" class="btn-primary" ${selectedStyle.soldOut ? 'disabled' : ''}>
                ${selectedStyle.soldOut ? 'Currently Sold Out' : '🧸 Add to Toy Box'}
              </button>
              <a href="shop.html?category=${encodeURIComponent(product.category)}" class="btn-secondary">
                Back to ${escapeHTML(catName)}
              </a>
            </div>
          </div>
        </div>
      `;

      stage.querySelectorAll('[data-media-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = mediaItems[Number(btn.dataset.mediaIdx)];
          if (picked) {
            activeMedia = picked;
            draw();
          }
        });
      });

      stage.querySelectorAll('[data-detail-style]').forEach((pill) => {
        pill.addEventListener('click', () => {
          const picked = product.styles.find((s) => s.id === pill.dataset.detailStyle);
          if (picked) {
            selectedStyle = picked;
            activeMedia = { type: 'image', src: selectedStyle.image };
            draw();
          }
        });
      });

      const addBtn = document.getElementById('detailAddBtn');
      if (addBtn && !selectedStyle.soldOut) {
        addBtn.addEventListener('click', () => {
          addToToyBox(product.id, selectedStyle.id, 1);
        });
      }
    }

    draw();

    // Related picks
    const relatedGrid = document.getElementById('relatedProductsGrid');
    if (relatedGrid) {
      const related = catalog.products
        .filter((p) => p.id !== product.id && p.category === product.category)
        .slice(0, 4);
      const fallback = related.length > 0
        ? related
        : catalog.products.filter((p) => p.id !== product.id).slice(0, 4);
      relatedGrid.innerHTML = '';
      fallback.forEach((p) => relatedGrid.appendChild(createProductCardElement(p, catalog)));
    }
  }

  // ==========================================================================
  // Shared Header Navigation, Search & Toy Box Initialization
  // ==========================================================================
  function initHeader() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
      });
    }

    document.querySelectorAll('[data-open-toybox]').forEach((btn) => {
      btn.addEventListener('click', openToyBox);
    });

    const searchInput = document.getElementById('headerSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        // Ignore secret admin trigger if user is typing it
        if (searchInput.value.toLowerCase().includes('gowadmin')) return;
        if (document.getElementById('shopProductGrid')) {
          activeQuery = searchInput.value;
          if (activeQuery.trim().length > 0) {
            activeCategory = 'all';
          }
          renderShopPage();
        }
      });

      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const val = searchInput.value.trim();
          if (val.toLowerCase() === 'gowadmin') return;
          if (!document.getElementById('shopProductGrid')) {
            window.location.href = `shop.html?q=${encodeURIComponent(val)}`;
          }
        }
      });
    }

    ensureToyBoxDrawer();
    updateToyBoxUI();
  }

  function refreshAllViews() {
    renderHomeFeatured();
    renderShopPage();
    renderProductDetailPage();
    updateToyBoxUI();
  }

  // Public API for admin.js and pages
  window.GowthamStore = {
    loadCatalog,
    saveCatalog,
    resetCatalog: () => {
      const fresh = {
        categories: JSON.parse(JSON.stringify(DEFAULT_CATEGORIES)),
        products: JSON.parse(JSON.stringify(DEFAULT_PRODUCTS))
      };
      saveCatalog(fresh);
      refreshAllViews();
      return fresh;
    },
    refreshAllViews,
    formatINR,
    escapeHTML
  };

  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initHomePage();
    initShopPage();
    initProductDetailPage();
  });
})();
