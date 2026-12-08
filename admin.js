/* ==========================================================================
   admin.js — Hidden Store Editor (Secret Unlock Only)
   Unlock Triggers:
     1) Tap the top-bar "Gowtham toys" logo 5 times quickly
     2) Type "gowadmin" anywhere on the page or inside the searchbar
   Default PIN: 2026 (persisted in localStorage when changed)
   ========================================================================== */

(function () {
  const PIN_KEY = 'gowtham_admin_pin_v1';
  const DEFAULT_PIN = '2026';
  const SECRET_PHRASE = 'gowadmin';

  let keyBuffer = '';
  let logoTapCount = 0;
  let logoTapTimer = null;
  let navDelayTimer = null;

  function getPin() {
    return localStorage.getItem(PIN_KEY) || DEFAULT_PIN;
  }

  function setPin(newPin) {
    localStorage.setItem(PIN_KEY, newPin);
  }

  function slugify(text) {
    return String(text || 'item')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') + '-' + Math.random().toString(36).slice(2, 6);
  }

  // Convert uploaded photo to an optimized Data URL so localStorage stays healthy
  function readImageAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read image file'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(reader.result);
        img.onload = () => {
          const maxDim = 900;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.84));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function readVideoAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      if (file.size > 2.5 * 1024 * 1024) {
        reject(new Error('Video is larger than 2.5 MB for browser storage. Place the .mp4 in the main folder and enter its filename instead!'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read video file'));
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }

  // ==========================================================================
  // Secret Unlock Listeners (5 Rapid Logo Taps OR Typing "gowadmin")
  // ==========================================================================
  function setupSecretTriggers() {
    // 1. 5 rapid taps on the small top-bar "Gowtham toys" logo
    const logoEl = document.getElementById('brandLogoTrigger');
    if (logoEl) {
      logoEl.addEventListener('click', (e) => {
        const href = logoEl.getAttribute('href');
        const onHome = window.location.pathname.endsWith('index.html') ||
          window.location.pathname.endsWith('/') ||
          window.location.pathname === '';

        logoTapCount += 1;
        clearTimeout(logoTapTimer);
        clearTimeout(navDelayTimer);

        if (logoTapCount >= 5) {
          e.preventDefault();
          logoTapCount = 0;
          openPinPrompt();
          return;
        }

        logoTapTimer = setTimeout(() => {
          logoTapCount = 0;
        }, 2000);

        // On non-home pages, delay navigation briefly so rapid multi-taps work cleanly,
        // while a single normal click still opens index.html right away.
        if (!onHome && href) {
          e.preventDefault();
          if (logoTapCount === 1) {
            navDelayTimer = setTimeout(() => {
              if (logoTapCount === 1) {
                window.location.href = href;
              }
            }, 340);
          }
        }
      });
    }

    // 2. Typing "gowadmin" anywhere on keyboard or in searchbar
    document.addEventListener('keydown', (e) => {
      if (e.key.length === 1) {
        keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-SECRET_PHRASE.length);
        if (keyBuffer === SECRET_PHRASE) {
          keyBuffer = '';
          const searchInput = document.getElementById('headerSearchInput');
          if (searchInput && searchInput.value.toLowerCase().includes(SECRET_PHRASE)) {
            searchInput.value = '';
          }
          openPinPrompt();
        }
      }
    });

    const searchInput = document.getElementById('headerSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        if (searchInput.value.toLowerCase().includes(SECRET_PHRASE)) {
          searchInput.value = '';
          keyBuffer = '';
          openPinPrompt();
        }
      });
    }
  }

  // ==========================================================================
  // PIN Prompt Modal
  // ==========================================================================
  function closeAdminModal() {
    const existing = document.getElementById('secretAdminBackdrop');
    if (existing) existing.remove();
  }

  function openPinPrompt() {
    closeAdminModal();

    const backdrop = document.createElement('div');
    backdrop.id = 'secretAdminBackdrop';
    backdrop.className = 'admin-modal-backdrop';
    backdrop.innerHTML = `
      <div class="admin-modal-card" style="max-width:410px;">
        <div class="admin-modal-header">
          <h2 style="font-family:var(--font-display); margin:0; font-size:1.25rem;">Store Editor Access</h2>
          <button type="button" class="icon-close-btn" id="closePinModalBtn" aria-label="Close">&times;</button>
        </div>
        <div class="admin-modal-body">
          <form id="adminPinForm" style="display:flex; flex-direction:column; gap:12px;">
            <div class="admin-field">
              <label for="adminPinInput">Enter Store PIN</label>
              <input type="password" id="adminPinInput" inputmode="numeric" autocomplete="off" placeholder="Enter PIN" required autofocus>
            </div>
            <div id="adminPinError" style="color:#9E1C28; font-size:0.86rem; font-weight:700; display:none;">
              Incorrect PIN. Please try again.
            </div>
            <button type="submit" class="btn-primary">Unlock Editor</button>
          </form>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    document.getElementById('closePinModalBtn').addEventListener('click', closeAdminModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAdminModal();
    });

    const pinInput = document.getElementById('adminPinInput');
    setTimeout(() => pinInput && pinInput.focus(), 40);

    document.getElementById('adminPinForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (pinInput.value.trim() === getPin()) {
        openAdminDashboard();
      } else {
        document.getElementById('adminPinError').style.display = 'block';
        pinInput.select();
      }
    });
  }

  // ==========================================================================
  // Full Secret Admin Dashboard
  // ==========================================================================
  function openAdminDashboard() {
    closeAdminModal();
    const { loadCatalog, saveCatalog, resetCatalog, refreshAllViews, escapeHTML, formatINR } = window.GowthamStore;
    let catalog = loadCatalog();

    const backdrop = document.createElement('div');
    backdrop.id = 'secretAdminBackdrop';
    backdrop.className = 'admin-modal-backdrop';
    backdrop.innerHTML = `
      <div class="admin-modal-card">
        <div class="admin-modal-header">
          <div>
            <h2 style="font-family:var(--font-display); margin:0; font-size:1.3rem;">🧸 Gowtham Toys — Secret Store Editor</h2>
            <small style="font-weight:700; color:var(--charcoal-soft);">Changes save immediately in your browser & update all pages</small>
          </div>
          <button type="button" class="icon-close-btn" id="closeAdminDashBtn" aria-label="Close">&times;</button>
        </div>
        <div class="admin-modal-body" id="adminDashBody"></div>
      </div>
    `;

    document.body.appendChild(backdrop);
    document.getElementById('closeAdminDashBtn').addEventListener('click', closeAdminModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAdminModal();
    });

    function renderDashboard() {
      catalog = loadCatalog();
      const body = document.getElementById('adminDashBody');
      if (!body) return;

      body.innerHTML = `
        <!-- 1. Add New Product -->
        <section class="admin-box">
          <h3 style="font-family:var(--font-display); margin:0 0 12px;">+ Add New Toy / Product</h3>
          <form id="adminAddProductForm" style="display:flex; flex-direction:column; gap:12px;">
            <div class="admin-grid-2">
              <div class="admin-field">
                <label>Product Name *</label>
                <input type="text" id="newProdName" placeholder="e.g. Unicorn Pastel Spiral Diary" required>
              </div>
              <div class="admin-field">
                <label>Category *</label>
                <select id="newProdCategory">
                  ${catalog.categories.map((c) => `<option value="${escapeHTML(c.id)}">${escapeHTML(c.name)}</option>`).join('')}
                </select>
              </div>
              <div class="admin-field">
                <label>First Style Name *</label>
                <input type="text" id="newProdStyle" value="Classic Edition" required>
              </div>
              <div class="admin-field">
                <label>Price (₹) *</label>
                <input type="number" id="newProdPrice" min="1" value="199" required>
              </div>
              <div class="admin-field">
                <label>Age Group</label>
                <select id="newProdAge">
                  <option value="2-4">2–4 Years</option>
                  <option value="5-7" selected>5–7 Years</option>
                  <option value="8-12">8–12 Years</option>
                </select>
              </div>
              <div class="admin-field">
                <label>Photo Filename (in root folder)</label>
                <input type="text" id="newProdImgName" placeholder="e.g. notebooks-diaries-06.jpeg">
              </div>
              <div class="admin-field">
                <label>OR Upload Photo</label>
                <input type="file" id="newProdImgFile" accept="image/*">
              </div>
              <div class="admin-field">
                <label>Video Filename (optional, in root folder)</label>
                <input type="text" id="newProdVideoName" placeholder="e.g. musical-bird-cage-demo.mp4">
              </div>
              <div class="admin-field">
                <label>OR Upload Short Video (&lt;2.5MB)</label>
                <input type="file" id="newProdVideoFile" accept="video/*">
              </div>
            </div>
            <div class="admin-field">
              <label>Short Description</label>
              <textarea id="newProdDesc" rows="2" placeholder="Describe the toy or notebook..."></textarea>
            </div>
            <div>
              <button type="submit" class="btn-primary">Add Product to Store</button>
            </div>
          </form>
        </section>

        <!-- 2. Manage Existing Products & Styles -->
        <section class="admin-box">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
            <h3 style="font-family:var(--font-display); margin:0;">Manage Products (${catalog.products.length})</h3>
            <input type="text" id="adminFilterInput" placeholder="Filter products..." style="padding:7px 12px; border-radius:999px; border:1.5px solid var(--border-soft);">
          </div>
          <div id="adminProductList" style="display:flex; flex-direction:column; gap:12px;"></div>
        </section>

        <!-- 3. Security & Backup -->
        <section class="admin-box">
          <h3 style="font-family:var(--font-display); margin:0 0 12px;">Security & Catalog Reset</h3>
          <div class="admin-grid-2" style="align-items:end;">
            <form id="adminChangePinForm" style="display:flex; gap:10px; align-items:end; flex-wrap:wrap;">
              <div class="admin-field" style="flex:1; min-width:160px;">
                <label>Change Admin PIN</label>
                <input type="password" id="newAdminPinInput" inputmode="numeric" minlength="4" placeholder="New PIN (min 4 chars)" required>
              </div>
              <button type="submit" class="btn-secondary">Update PIN</button>
            </form>
            <div style="display:flex; justify-content:flex-end;">
              <button type="button" id="resetCatalogBtn" class="btn-secondary" style="border-color:#9E1C28; color:#9E1C28;">
                Reset Catalog to Defaults
              </button>
            </div>
          </div>
        </section>
      `;

      // Bind Add Product
      document.getElementById('adminAddProductForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          const name = document.getElementById('newProdName').value.trim();
          const category = document.getElementById('newProdCategory').value;
          const styleName = document.getElementById('newProdStyle').value.trim() || 'Classic';
          const price = Number(document.getElementById('newProdPrice').value) || 199;
          const ageGroup = document.getElementById('newProdAge').value;
          const desc = document.getElementById('newProdDesc').value.trim() || 'Fun, kid-friendly pick from Gowtham Toys!';
          const imgFile = document.getElementById('newProdImgFile').files[0];
          let image = document.getElementById('newProdImgName').value.trim() || 'notebooks-diaries-01.jpeg';
          if (imgFile) {
            image = await readImageAsDataUrl(imgFile);
          }

          const vidFile = document.getElementById('newProdVideoFile').files[0];
          let video = document.getElementById('newProdVideoName').value.trim();
          if (vidFile) {
            video = await readVideoAsDataUrl(vidFile);
          }

          const newProduct = {
            id: slugify(name),
            name,
            category,
            ageGroup,
            featured: true,
            description: desc,
            styles: [
              { id: slugify(styleName), name: styleName, price, image, soldOut: false }
            ]
          };
          if (video) newProduct.video = video;

          catalog.products.unshift(newProduct);
          saveCatalog(catalog);
          refreshAllViews();
          renderDashboard();
        } catch (err) {
          alert(err.message || 'Could not add product.');
        }
      });

      // Bind Change PIN
      document.getElementById('adminChangePinForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const nextPin = document.getElementById('newAdminPinInput').value.trim();
        if (nextPin.length >= 4) {
          setPin(nextPin);
          document.getElementById('newAdminPinInput').value = '';
          alert('Admin PIN updated!');
        }
      });

      // Bind Reset Catalog
      document.getElementById('resetCatalogBtn').addEventListener('click', () => {
        if (confirm('Reset all products and prices back to the starter Gowtham Toys catalog?')) {
          resetCatalog();
          renderDashboard();
        }
      });

      // Render Product Rows
      const filterInput = document.getElementById('adminFilterInput');
      function renderProductRows() {
        const list = document.getElementById('adminProductList');
        const q = (filterInput ? filterInput.value : '').trim().toLowerCase();
        const items = catalog.products.filter((p) => !q || p.name.toLowerCase().includes(q));

        list.innerHTML = items.map((p) => `
          <div class="admin-product-row" data-admin-pid="${escapeHTML(p.id)}">
            <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; justify-content:space-between;">
              <input type="text" class="admin-edit-name" value="${escapeHTML(p.name)}" style="flex:1; min-width:200px; padding:7px 10px; border-radius:8px; border:1.5px solid var(--border-soft); font-weight:700;">
              <select class="admin-edit-cat" style="padding:7px 10px; border-radius:8px; border:1.5px solid var(--border-soft);">
                ${catalog.categories.map((c) => `<option value="${escapeHTML(c.id)}" ${c.id === p.category ? 'selected' : ''}>${escapeHTML(c.name)}</option>`).join('')}
              </select>
              <button type="button" class="btn-secondary admin-save-prod-btn" style="padding:7px 13px; font-size:0.84rem;">Save Name</button>
              <button type="button" class="btn-secondary admin-del-prod-btn" style="padding:7px 13px; font-size:0.84rem; color:#9E1C28; border-color:#9E1C28;">Remove</button>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              ${p.styles.map((s) => `
                <div class="admin-style-chip" data-admin-sid="${escapeHTML(s.id)}">
                  <img src="${escapeHTML(s.image)}" alt="" style="width:30px; height:30px; object-fit:contain; border-radius:6px;">
                  <strong>${escapeHTML(s.name)}</strong>
                  <span>₹</span>
                  <input type="number" class="admin-style-price" value="${s.price}" min="1" style="width:72px; padding:4px 6px; border-radius:6px; border:1px solid var(--border-soft);">
                  <button type="button" class="admin-toggle-soldout" style="padding:4px 9px; border-radius:999px; border:1px solid var(--charcoal); cursor:pointer; font-size:0.76rem; font-weight:800; background:${s.soldOut ? '#FEE2E2' : '#DCFCE7'}; color:${s.soldOut ? '#991B1B' : '#166534'};">
                    ${s.soldOut ? 'Sold Out (Tap to Restock)' : 'In Stock (Mark Sold Out)'}
                  </button>
                </div>
              `).join('')}
            </div>

            <details style="font-size:0.84rem;">
              <summary style="cursor:pointer; font-weight:700; color:var(--charcoal-soft);">+ Add New Style / Variant to "${escapeHTML(p.name)}"</summary>
              <form class="admin-add-style-form" style="display:flex; flex-wrap:wrap; gap:8px; margin-top:8px; align-items:center;">
                <input type="text" class="style-new-name" placeholder="Style name (e.g. Pink Edition)" required style="padding:6px 9px; border-radius:8px; border:1px solid var(--border-soft);">
                <input type="number" class="style-new-price" placeholder="Price ₹" min="1" value="${p.styles[0]?.price || 199}" required style="width:90px; padding:6px 9px; border-radius:8px; border:1px solid var(--border-soft);">
                <input type="text" class="style-new-img-name" placeholder="Photo filename (optional)" style="padding:6px 9px; border-radius:8px; border:1px solid var(--border-soft);">
                <input type="file" class="style-new-img-file" accept="image/*" style="font-size:0.78rem;">
                <button type="submit" class="btn-primary" style="padding:6px 14px; font-size:0.82rem;">Add Style</button>
              </form>
            </details>
          </div>
        `).join('');

        // Bind row actions
        list.querySelectorAll('.admin-product-row').forEach((row) => {
          const pid = row.dataset.adminPid;
          const prod = catalog.products.find((item) => item.id === pid);
          if (!prod) return;

          row.querySelector('.admin-save-prod-btn').addEventListener('click', () => {
            prod.name = row.querySelector('.admin-edit-name').value.trim() || prod.name;
            prod.category = row.querySelector('.admin-edit-cat').value;
            saveCatalog(catalog);
            refreshAllViews();
            renderProductRows();
          });

          row.querySelector('.admin-del-prod-btn').addEventListener('click', () => {
            if (confirm(`Remove "${prod.name}" from store?`)) {
              catalog.products = catalog.products.filter((item) => item.id !== pid);
              saveCatalog(catalog);
              refreshAllViews();
              renderDashboard();
            }
          });

          row.querySelectorAll('.admin-style-chip').forEach((chip) => {
            const sid = chip.dataset.adminSid;
            const style = prod.styles.find((st) => st.id === sid);
            if (!style) return;

            chip.querySelector('.admin-style-price').addEventListener('change', (e) => {
              const val = Number(e.target.value);
              if (val > 0) {
                style.price = val;
                saveCatalog(catalog);
                refreshAllViews();
              }
            });

            chip.querySelector('.admin-toggle-soldout').addEventListener('click', () => {
              style.soldOut = !style.soldOut;
              saveCatalog(catalog);
              refreshAllViews();
              renderProductRows();
            });
          });

          row.querySelector('.admin-add-style-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const form = e.target;
            const sName = form.querySelector('.style-new-name').value.trim();
            const sPrice = Number(form.querySelector('.style-new-price').value) || 199;
            const imgName = form.querySelector('.style-new-img-name').value.trim();
            const imgFile = form.querySelector('.style-new-img-file').files[0];

            let image = imgName || prod.styles[0]?.image || 'notebooks-diaries-01.jpeg';
            if (imgFile) {
              image = await readImageAsDataUrl(imgFile);
            }

            prod.styles.push({
              id: slugify(sName),
              name: sName,
              price: sPrice,
              image,
              soldOut: false
            });

            saveCatalog(catalog);
            refreshAllViews();
            renderProductRows();
          });
        });
      }

      if (filterInput) {
        filterInput.addEventListener('input', renderProductRows);
      }
      renderProductRows();
    }

    renderDashboard();
  }

  document.addEventListener('DOMContentLoaded', setupSecretTriggers);
})();
