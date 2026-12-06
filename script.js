/* ==========================================================================
   HB Sure Premium — Modern E-Commerce Engine
   ========================================================================== */

(() => {
  "use strict";

  const CONFIG = {
    whatsappNumber: "2348101065401",
    formspreeEndpoint: "https://formspree.io/f/xnnjwqzy",
    freeShippingThreshold: 25000,
    standardShippingFee: 2000,
    promoCode: "HBSURE20",
    promoDiscountRate: 0.2,
    storageKeys: {
      cart: "hbsure_cart_v2",
      wishlist: "hbsure_wishlist_v2",
      promo: "hbsure_promo_v2",
    },
  };

  /**
   * Authentic HB Sure Product Catalog
   * Tip: Update prices or add products directly in this array.
   */
  const PRODUCTS = [
    {
      id: "african-black-soap",
      name: "African Black Soap",
      category: "Skin Care",
      price: 5500,
      compareAtPrice: 6800,
      size: "Face & Body Jar",
      rating: 4.9,
      reviews: 64,
      badge: "Bestseller",
      badgeStyle: "warm",
      tagline: "Gently cleanses face & body, targets acne, dark spots, eczema, and uneven tone.",
      description:
        "Our authentic African Black Soap is a natural skincare treasure crafted to cleanse, soothe, and deeply nourish your skin. Made from raw African shea butter, coconut oil, turmeric, and plant-based ash, it clears impurities without stripping moisture. Safe for all skin types — gentle enough for kids too.",
      ingredients: ["Raw African Shea Butter", "Coconut Oil", "Plantain Ash", "Turmeric", "Botanical Extracts"],
      usage: "Lather onto damp face or body in gentle circular motions, leave for 1–2 minutes, then rinse thoroughly with lukewarm water. Suitable for daily morning and evening use.",
      images: [
        "./img/images from ms  habibat/Black Soap 2.jpg",
        "./img/images from ms  habibat/Black Soap.jpg",
      ],
    },
    {
      id: "organic-hair-oil",
      name: "Organic Hair Oil",
      category: "Hair Care",
      price: 6000,
      compareAtPrice: 7500,
      size: "Applicator Bottle",
      rating: 4.9,
      reviews: 51,
      badge: "Top Rated",
      badgeStyle: "default",
      tagline: "Chebe, Amla & Clove botanical infusion to strengthen roots and boost natural shine.",
      description:
        "Our lightweight, quick-absorbing organic hair oil is infused with Amla, Cloves, Chebe herbs, Karkar oil, Coconut oil, Argan oil, Biotin, and Vitamin E. It deeply hydrates dry scalps, reduces breakage, tames frizz, and promotes strong, lustrous hair growth across all hair textures.",
      ingredients: ["Amla", "Cloves", "Chebe Herbs", "Karkar Oil", "Coconut Oil", "Argan Oil", "Biotin & Vitamin E"],
      usage: "Apply a few drops directly to scalp and hair strands using the precision nozzle, massaging gently 2–3 times per week.",
      images: [
        "./img/images from ms  habibat/Hair oil.jpg",
        "./img/images from ms  habibat/IMG-20241116-WA0009.jpg",
      ],
    },
    {
      id: "hair-magic-booster",
      name: "Hair Magic Herbal Booster",
      category: "Hair Care",
      price: 6500,
      compareAtPrice: 8000,
      size: "150ml Jar",
      rating: 5.0,
      reviews: 47,
      badge: "Bestseller",
      badgeStyle: "warm",
      tagline: "Ancient herbal growth pomade for fuller edges, thicker strands & calm scalp.",
      description:
        "Experience maximum natural hair growth with Hair Magic — an ancient herbal recipe carefully infused with botanical oils, cooling menthols, and pure beeswax. Formulated to restore thinning hair, promote fuller edges, reduce dandruff and scalp irritations, and keep hair strong for both young and old.",
      ingredients: ["Ancient Herbal Extracts", "Pure Beeswax", "Botanical Oils", "Natural Menthol"],
      usage: "Massage a small amount directly into the scalp and thinning edges 3–4 times weekly. Pair with HB Sure Strengthening Shampoo for best results.",
      images: [
        "./img/images from ms  habibat/hair Magic 2.jpg",
        "./img/images from ms  habibat/hair magic.jpg",
      ],
    },
    {
      id: "volumizing-shampoo",
      name: "Strengthening & Volumizing Shampoo",
      category: "Hair Care",
      price: 5800,
      compareAtPrice: null,
      size: "Sulphate-Free Bottle",
      rating: 4.8,
      reviews: 39,
      badge: "Sulphate-Free",
      badgeStyle: "default",
      tagline: "Jamaican Black Castor & Peppermint wash that cleanses, balances, and restores sheen.",
      description:
        "A rich, sulphate-free and colour-safe botanical shampoo enriched with Jamaican Black Castor Oil, Eucalyptus Oil, Peppermint Oil, Coconut Oil, Shea Butter, and Menthol Crystals. Gently lifts buildup while fortifying natural, chemically processed, or heat-styled hair from root to tip.",
      ingredients: ["Jamaican Black Castor Oil", "Eucalyptus Oil", "Peppermint Oil", "Shea Butter", "Menthol Crystals"],
      usage: "Apply generously to wet hair, lather gently from scalp to ends while detangling, then rinse thoroughly. Follow with HB Sure Hair Magic.",
      images: [
        "./img/images from ms  habibat/Shampoo (2).jpg",
        "./img/images from ms  habibat/Shampoo.jpg",
      ],
    },
    {
      id: "skin-lightening-oil",
      name: "Skin Lightening Glow Oil",
      category: "Skin Care",
      price: 7000,
      compareAtPrice: 8500,
      size: "Fast-Absorbing Oil",
      rating: 4.8,
      reviews: 33,
      badge: "Radiance",
      badgeStyle: "default",
      tagline: "Jojoba, Raw Shea & Collagen botanical oil for even-toned, luminous skin.",
      description:
        "Carefully formulated to brighten and nourish naturally without harsh chemicals. Packed with Sunflower oil, Jojoba oil, Raw African Shea Butter, Vitamin E, Collagen, and Biotin, this fast-absorbing oil hydrates deeply, fades stubborn dark spots, and reveals a healthy, radiant complexion.",
      ingredients: ["Sunflower Oil", "Jojoba Oil", "Raw Shea Butter", "Vitamin E", "Collagen", "Biotin"],
      usage: "Massage gently onto clean, slightly damp skin until fully absorbed. Use daily for best luminous results; avoid harsh direct sun immediately after.",
      images: [
        "./img/images from ms  habibat/Skin lightennig oil.jpg",
        "./img/images from ms  habibat/IMG-20241116-WA0003.jpg",
      ],
    },
    {
      id: "skin-lightening-lotion",
      name: "Skin Lightening Lotion",
      category: "Skin Care",
      price: 7500,
      compareAtPrice: 9000,
      size: "Daily Glow Lotion",
      rating: 4.9,
      reviews: 42,
      badge: "Vitamin C+",
      badgeStyle: "warm",
      tagline: "Glutathione, Vitamin C & Aloe Vera daily lotion for smooth, visibly even skin.",
      description:
        "Illuminate and nourish your skin every day. Enriched with natural brightening actives like Glutathione and Vitamin C paired with soothing Aloe Vera, this silky lotion helps reduce hyperpigmentation and uneven tone while delivering long-lasting, non-greasy hydration.",
      ingredients: ["Glutathione", "Vitamin C", "Pure Aloe Vera", "Botanical Emollients"],
      usage: "Apply evenly to clean, dry skin in gentle circular motions until fully absorbed. Use daily morning and night.",
      images: [
        "./img/images from ms  habibat/Skin Lightening Lotion (2).jpg",
        "./img/images from ms  habibat/Skin Lightening Lotion.jpg",
      ],
    },
    {
      id: "natural-roll-on",
      name: "Natural Deodorant Roll-On",
      category: "Body Care",
      price: 3500,
      compareAtPrice: null,
      size: "50ml Roll-On",
      rating: 4.9,
      reviews: 58,
      badge: "48h Fresh",
      badgeStyle: "default",
      tagline: "Aluminum-free, non-staining 48-hour natural odour protection for the whole family.",
      description:
        "Stay naturally confident all day without harsh antiperspirant chemicals. Guaranteed free of Aluminum Chlorohydrate, Zirconium, Parabens, and harsh synthetics. Hypoallergenic, cruelty-free, and non-staining — crafted gently for men, women, and children.",
      ingredients: ["100% Plant-Derived Formula", "Soothing Essential Oils", "Aluminum-Free", "Paraben-Free"],
      usage: "Roll smoothly onto clean, dry underarms after bathing. Allow a few seconds to dry before dressing.",
      images: [
        "./img/images from ms  habibat/Roll on.jpg",
        "./img/images from ms  habibat/Roll on 2.jpg",
      ],
    },
    {
      id: "pure-wild-honey",
      name: "Pure Unadulterated Wild Honey",
      category: "Wellness",
      price: 12000,
      compareAtPrice: 14000,
      size: "1 Litre (1.5kg)",
      rating: 5.0,
      reviews: 72,
      badge: "Farm Direct",
      badgeStyle: "warm",
      tagline: "100% raw, undiluted wild honey sourced directly from Nigerian farmers.",
      description:
        "Pure, natural, unadulterated, and undiluted wild honey harvested straight from trusted farmers. Rich in natural enzymes, trace minerals, and antioxidants — ideal for daily wellness tonics, healthy natural sweetening, immune support, and DIY botanical skincare masks.",
      ingredients: ["100% Raw Wild Honey", "Zero Added Sugar", "No Preservatives"],
      usage: "Enjoy 1–2 spoons daily in warm water or tea, drizzle over breakfast, or blend into natural face masks. Store at room temperature.",
      images: [
        "./img/images from ms  habibat/IMG-20241116-WA0007.jpg",
        "./img/images from ms  habibat/IMG-20241116-WA0001.jpg",
      ],
    },
    {
      id: "herbal-air-freshener",
      name: "Herbal Multi-Purpose Air Freshener",
      category: "Home & Fresh",
      price: 4000,
      compareAtPrice: null,
      size: "Eco Spray Bottle",
      rating: 4.8,
      reviews: 29,
      badge: "Eco-Friendly",
      badgeStyle: "default",
      tagline: "Calming nature-derived aromatherapy mist for homes, offices, cars & fabrics.",
      description:
        "Breathe fresh and live pure. Crafted with eco-conscious plant-based ingredients and pure essential oils, our non-irritating herbal air freshener eliminates odours naturally and leaves a mild, long-lasting calming fragrance. Safe for families, pets, and sensitive skin.",
      ingredients: ["Pure Essential Oils", "Herbal Botanicals", "Eco-Conscious Base", "Zero Harsh Aerosols"],
      usage: "Shake gently and spritz 2–3 times into any room, car interior, office, or onto linens for instant botanical freshness.",
      images: [
        "./img/images from ms  habibat/Air Freshner 2.jpg",
        "./img/images from ms  habibat/Air Freshner.jpg",
      ],
    },
  ];

  // Application State
  const state = {
    category: "all",
    searchQuery: "",
    sortBy: "featured",
    cart: loadStorage(CONFIG.storageKeys.cart, []),
    wishlist: loadStorage(CONFIG.storageKeys.wishlist, []),
    promoApplied: loadStorage(CONFIG.storageKeys.promo, false),
    activeModalProductId: null,
    modalQty: 1,
  };

  // DOM Cache
  const els = {
    header: document.getElementById("siteHeader"),
    mainNav: document.getElementById("mainNav"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    navCloseBtn: document.getElementById("navCloseBtn"),
    searchToggleBtn: document.getElementById("searchToggleBtn"),
    headerSearchBar: document.getElementById("headerSearchBar"),
    headerSearchInput: document.getElementById("headerSearchInput"),
    headerSearchClose: document.getElementById("headerSearchClose"),
    wishlistFilterBtn: document.getElementById("wishlistFilterBtn"),
    wishlistBadge: document.getElementById("wishlistBadge"),
    savedTabCount: document.getElementById("savedTabCount"),
    cartOpenBtn: document.getElementById("cartOpenBtn"),
    cartBadge: document.getElementById("cartBadge"),
    heroSpotlightBtn: document.getElementById("heroSpotlightBtn"),
    categoryPills: document.getElementById("categoryPills"),
    catalogSearchInput: document.getElementById("catalogSearchInput"),
    sortSelect: document.getElementById("sortSelect"),
    resultsMeta: document.getElementById("resultsMeta"),
    productGrid: document.getElementById("productGrid"),
    copyPromoBtn: document.getElementById("copyPromoBtn"),
    newsletterForm: document.getElementById("newsletterForm"),
    newsletterEmail: document.getElementById("newsletterEmail"),
    footerViewCart: document.getElementById("footerViewCart"),
    overlayBackdrop: document.getElementById("overlayBackdrop"),
    // Cart drawer
    cartDrawer: document.getElementById("cartDrawer"),
    cartCloseBtn: document.getElementById("cartCloseBtn"),
    cartItemSummary: document.getElementById("cartItemSummary"),
    shippingProgressText: document.getElementById("shippingProgressText"),
    shippingBarFill: document.getElementById("shippingBarFill"),
    cartItemsBody: document.getElementById("cartItemsBody"),
    cartFooter: document.getElementById("cartFooter"),
    promoForm: document.getElementById("promoForm"),
    promoInput: document.getElementById("promoInput"),
    promoAppliedTag: document.getElementById("promoAppliedTag"),
    removePromoBtn: document.getElementById("removePromoBtn"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    cartDiscountRow: document.getElementById("cartDiscountRow"),
    cartDiscount: document.getElementById("cartDiscount"),
    cartShipping: document.getElementById("cartShipping"),
    cartGrandTotal: document.getElementById("cartGrandTotal"),
    proceedCheckoutBtn: document.getElementById("proceedCheckoutBtn"),
    // Product modal
    productModal: document.getElementById("productModal"),
    productModalClose: document.getElementById("productModalClose"),
    modalMainImg: document.getElementById("modalMainImg"),
    modalBadge: document.getElementById("modalBadge"),
    modalThumbs: document.getElementById("modalThumbs"),
    modalCategory: document.getElementById("modalCategory"),
    modalTitle: document.getElementById("modalTitle"),
    modalRatingMeta: document.getElementById("modalRatingMeta"),
    modalSize: document.getElementById("modalSize"),
    modalPrice: document.getElementById("modalPrice"),
    modalComparePrice: document.getElementById("modalComparePrice"),
    modalDescription: document.getElementById("modalDescription"),
    modalIngredients: document.getElementById("modalIngredients"),
    modalUsage: document.getElementById("modalUsage"),
    modalQtyMinus: document.getElementById("modalQtyMinus"),
    modalQtyValue: document.getElementById("modalQtyValue"),
    modalQtyPlus: document.getElementById("modalQtyPlus"),
    modalAddToBagBtn: document.getElementById("modalAddToBagBtn"),
    modalBuyNowBtn: document.getElementById("modalBuyNowBtn"),
    // Checkout modal
    checkoutModal: document.getElementById("checkoutModal"),
    checkoutModalClose: document.getElementById("checkoutModalClose"),
    checkoutFormView: document.getElementById("checkoutFormView"),
    checkoutSuccessView: document.getElementById("checkoutSuccessView"),
    checkoutForm: document.getElementById("checkoutForm"),
    checkoutItemsList: document.getElementById("checkoutItemsList"),
    checkoutTotals: document.getElementById("checkoutTotals"),
    submitOrderBtn: document.getElementById("submitOrderBtn"),
    whatsappCheckoutBtn: document.getElementById("whatsappCheckoutBtn"),
    checkoutSuccessSummary: document.getElementById("checkoutSuccessSummary"),
    successWhatsappLink: document.getElementById("successWhatsappLink"),
    continueShoppingBtn: document.getElementById("continueShoppingBtn"),
    mobileCartBar: document.getElementById("mobileCartBar"),
    mobileCartCount: document.getElementById("mobileCartCount"),
    mobileCartTotal: document.getElementById("mobileCartTotal"),
    toastContainer: document.getElementById("toastContainer"),
    currentYear: document.getElementById("currentYear"),
  };

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore private-mode storage failures
    }
  }

  function formatNaira(amount) {
    return `\u20A6${Number(amount).toLocaleString("en-NG")}`;
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span class="toast-dot"></span><span>${message}</span>`;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 2700);
  }

  function calculateCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => {
      const product = getProductById(item.id);
      return product ? sum + product.price * item.qty : sum;
    }, 0);

    const discount = state.promoApplied ? Math.round(subtotal * CONFIG.promoDiscountRate) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping =
      subtotal === 0
        ? 0
        : afterDiscount >= CONFIG.freeShippingThreshold
          ? 0
          : CONFIG.standardShippingFee;
    const total = afterDiscount + shipping;
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);

    return { subtotal, discount, afterDiscount, shipping, total, totalQty };
  }

  /* --------------------------------------------------------------------------
     Product Catalog Rendering
     -------------------------------------------------------------------------- */

  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();

    let list = PRODUCTS.filter((product) => {
      if (state.category === "saved") {
        if (!state.wishlist.includes(product.id)) return false;
      } else if (state.category !== "all" && product.category !== state.category) {
        return false;
      }

      if (q) {
        const haystack = [
          product.name,
          product.category,
          product.tagline,
          product.description,
          ...product.ingredients,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });

    if (state.sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sortBy === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    }

    return list;
  }

  function renderProducts() {
    const list = getFilteredProducts();
    const label =
      state.category === "saved"
        ? `Showing ${list.length} saved item${list.length === 1 ? "" : "s"}`
        : `Showing ${list.length} of ${PRODUCTS.length} natural product${PRODUCTS.length === 1 ? "" : "s"}`;

    els.resultsMeta.textContent = state.searchQuery.trim()
      ? `${label} matching "${state.searchQuery.trim()}"`
      : label;

    if (list.length === 0) {
      els.productGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching products found</h3>
          <p>${
            state.category === "saved"
              ? "Tap the heart icon on any product to save your favorites here."
              : "Try clearing your search or choosing another botanical category."
          }</p>
          <button type="button" class="btn btn-primary" id="resetFiltersBtn">View All Products</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetFiltersBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          setCategory("all");
          syncSearch("");
        });
      }
      return;
    }

    els.productGrid.innerHTML = list
      .map((product) => {
        const isSaved = state.wishlist.includes(product.id);
        const secondaryImg = product.images[1] || product.images[0];
        const badgeClass = product.badgeStyle === "warm" ? "product-badge badge-warm" : "product-badge";

        return `
          <article class="product-card" data-product-id="${product.id}">
            <div class="product-media" data-action="quickview" data-id="${product.id}">
              <img class="img-primary" src="${product.images[0]}" alt="${product.name}" loading="lazy" />
              <img class="img-secondary" src="${secondaryImg}" alt="${product.name} alternate view" loading="lazy" />
              ${product.badge ? `<span class="${badgeClass}">${product.badge}</span>` : ""}
              <button
                type="button"
                class="wishlist-btn ${isSaved ? "saved" : ""}"
                data-action="wishlist"
                data-id="${product.id}"
                aria-label="${isSaved ? "Remove from saved" : "Save product"}"
                aria-pressed="${isSaved}"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
              <div class="quick-view-overlay">
                <button type="button" class="quick-view-btn" data-action="quickview" data-id="${product.id}">
                  Quick View &amp; Ingredients
                </button>
              </div>
            </div>

            <div class="product-body">
              <div class="product-meta-top">
                <span class="product-cat">${product.category}</span>
                <span class="product-rating">
                  <span class="star-icon">★</span> ${product.rating.toFixed(1)} (${product.reviews})
                </span>
              </div>
              <h3 class="product-title" data-action="quickview" data-id="${product.id}">${product.name}</h3>
              <p class="product-tagline">${product.tagline}</p>

              <div class="product-footer">
                <div class="price-group">
                  <span class="price-current">${formatNaira(product.price)}</span>
                  ${product.compareAtPrice ? `<span class="price-compare">${formatNaira(product.compareAtPrice)}</span>` : ""}
                </div>
                <button type="button" class="add-bag-btn" data-action="add" data-id="${product.id}">
                  + Add to Bag
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function setCategory(category) {
    state.category = category;
    els.categoryPills.querySelectorAll(".pill").forEach((btn) => {
      const active = btn.dataset.category === category;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    renderProducts();
  }

  function syncSearch(value) {
    state.searchQuery = value;
    if (els.catalogSearchInput.value !== value) els.catalogSearchInput.value = value;
    if (els.headerSearchInput.value !== value) els.headerSearchInput.value = value;
    renderProducts();
  }

  /* --------------------------------------------------------------------------
     Wishlist Management
     -------------------------------------------------------------------------- */

  function toggleWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const idx = state.wishlist.indexOf(productId);
    if (idx === -1) {
      state.wishlist.push(productId);
      showToast(`Saved ${product.name}`);
    } else {
      state.wishlist.splice(idx, 1);
      showToast(`Removed ${product.name} from saved`);
    }

    saveStorage(CONFIG.storageKeys.wishlist, state.wishlist);
    updateWishlistUI();
    renderProducts();
  }

  function updateWishlistUI() {
    const count = state.wishlist.length;
    els.savedTabCount.textContent = String(count);
    els.wishlistBadge.textContent = String(count);
    els.wishlistBadge.classList.toggle("hidden", count === 0);
  }

  /* --------------------------------------------------------------------------
     Shopping Bag (Cart) Management
     -------------------------------------------------------------------------- */

  function addToCart(productId, qty = 1, openDrawer = false) {
    const product = getProductById(productId);
    if (!product) return;

    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: productId, qty });
    }

    saveStorage(CONFIG.storageKeys.cart, state.cart);
    renderCart();
    bumpCartBadge();
    showToast(`Added ${qty > 1 ? `${qty} × ` : ""}${product.name} to bag`);

    if (openDrawer) {
      openCartDrawer();
    }
  }

  function updateCartQty(productId, delta) {
    const item = state.cart.find((i) => i.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((i) => i.id !== productId);
    }

    saveStorage(CONFIG.storageKeys.cart, state.cart);
    renderCart();
  }

  function removeCartItem(productId) {
    state.cart = state.cart.filter((i) => i.id !== productId);
    saveStorage(CONFIG.storageKeys.cart, state.cart);
    renderCart();
  }

  function bumpCartBadge() {
    els.cartOpenBtn.classList.remove("bump");
    void els.cartOpenBtn.offsetWidth;
    els.cartOpenBtn.classList.add("bump");
  }

  function renderCart() {
    const totals = calculateCartTotals();
    els.cartBadge.textContent = String(totals.totalQty);
    els.cartItemSummary.textContent = `${totals.totalQty} item${totals.totalQty === 1 ? "" : "s"}`;

    // Sync floating mobile bag bar
    if (els.mobileCartBar) {
      const hasItems = totals.totalQty > 0;
      els.mobileCartBar.classList.toggle("hidden", !hasItems);
      document.body.classList.toggle("has-mobile-cart-bar", hasItems);
      els.mobileCartCount.textContent = String(totals.totalQty);
      els.mobileCartTotal.textContent = formatNaira(totals.total);
    }

    // Free shipping bar
    const progress = Math.min(100, (totals.afterDiscount / CONFIG.freeShippingThreshold) * 100);
    els.shippingBarFill.style.width = `${progress}%`;
    if (totals.subtotal === 0) {
      els.shippingProgressText.textContent = `Free nationwide delivery on orders over ${formatNaira(CONFIG.freeShippingThreshold)}`;
    } else if (totals.afterDiscount >= CONFIG.freeShippingThreshold) {
      els.shippingProgressText.textContent = "You've unlocked FREE nationwide delivery!";
    } else {
      const remaining = CONFIG.freeShippingThreshold - totals.afterDiscount;
      els.shippingProgressText.textContent = `Add ${formatNaira(remaining)} more for free delivery`;
    }

    // Items list
    if (state.cart.length === 0) {
      els.cartItemsBody.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
          <h3>Your bag is empty</h3>
          <p>Explore our 100% pure organic haircare, skincare, and wild honey collection.</p>
          <button type="button" class="btn btn-primary" id="cartStartShoppingBtn">Start Shopping</button>
        </div>
      `;
      els.cartFooter.classList.add("hidden");
      const startBtn = document.getElementById("cartStartShoppingBtn");
      if (startBtn) {
        startBtn.addEventListener("click", () => {
          closeAllOverlays();
          document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
        });
      }
      return;
    }

    els.cartFooter.classList.remove("hidden");
    els.cartItemsBody.innerHTML = state.cart
      .map((item) => {
        const product = getProductById(item.id);
        if (!product) return "";
        return `
          <div class="cart-item" data-id="${product.id}">
            <img src="${product.images[0]}" alt="${product.name}" />
            <div class="cart-item-info">
              <div class="cart-item-top">
                <div>
                  <div class="cart-item-title">${product.name}</div>
                  <div class="cart-item-unit">${formatNaira(product.price)} · ${product.size}</div>
                </div>
                <button type="button" class="cart-remove-btn" data-cart-action="remove" data-id="${product.id}" aria-label="Remove ${product.name}">
                  Remove
                </button>
              </div>
              <div class="cart-item-bottom">
                <div class="qty-stepper">
                  <button type="button" data-cart-action="dec" data-id="${product.id}" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-action="inc" data-id="${product.id}" aria-label="Increase quantity">+</button>
                </div>
                <span class="cart-item-subtotal">${formatNaira(product.price * item.qty)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    // Promo state
    els.promoForm.classList.toggle("hidden", state.promoApplied);
    els.promoAppliedTag.classList.toggle("hidden", !state.promoApplied);
    els.cartDiscountRow.classList.toggle("hidden", !state.promoApplied);

    // Totals
    els.cartSubtotal.textContent = formatNaira(totals.subtotal);
    els.cartDiscount.textContent = `-${formatNaira(totals.discount)}`;
    els.cartShipping.textContent = totals.shipping === 0 ? "FREE" : formatNaira(totals.shipping);
    els.cartGrandTotal.textContent = formatNaira(totals.total);
  }

  /* --------------------------------------------------------------------------
     Overlays, Drawers & Modals
     -------------------------------------------------------------------------- */

  function lockBody(locked) {
    document.body.classList.toggle("no-scroll", locked);
  }

  function closeAllOverlays() {
    els.overlayBackdrop.classList.remove("active");
    els.overlayBackdrop.setAttribute("aria-hidden", "true");

    els.cartDrawer.classList.remove("open");
    els.cartDrawer.setAttribute("aria-hidden", "true");

    els.productModal.classList.remove("open");
    els.productModal.setAttribute("aria-hidden", "true");

    els.checkoutModal.classList.remove("open");
    els.checkoutModal.setAttribute("aria-hidden", "true");

    els.mainNav.classList.remove("open");
    lockBody(false);
  }

  function openCartDrawer() {
    closeAllOverlays();
    renderCart();
    els.overlayBackdrop.classList.add("active");
    els.overlayBackdrop.setAttribute("aria-hidden", "false");
    els.cartDrawer.classList.add("open");
    els.cartDrawer.setAttribute("aria-hidden", "false");
    lockBody(true);
  }

  function openProductModal(productId) {
    const product = getProductById(productId);
    if (!product) return;

    closeAllOverlays();
    state.activeModalProductId = productId;
    state.modalQty = 1;

    els.modalMainImg.src = product.images[0];
    els.modalMainImg.alt = product.name;
    els.modalBadge.textContent = product.badge || "100% Natural";
    els.modalCategory.textContent = product.category;
    els.modalTitle.textContent = product.name;
    els.modalRatingMeta.textContent = `${product.rating.toFixed(1)} (${product.reviews} reviews)`;
    els.modalSize.textContent = product.size;
    els.modalPrice.textContent = formatNaira(product.price);
    els.modalComparePrice.textContent = product.compareAtPrice ? formatNaira(product.compareAtPrice) : "";
    els.modalComparePrice.classList.toggle("hidden", !product.compareAtPrice);
    els.modalDescription.textContent = product.description;
    els.modalUsage.textContent = product.usage;
    els.modalQtyValue.textContent = "1";

    els.modalIngredients.innerHTML = product.ingredients
      .map((ing) => `<span class="ingredient-chip">${ing}</span>`)
      .join("");

    els.modalThumbs.innerHTML = product.images
      .map(
        (imgSrc, idx) => `
        <button type="button" class="modal-thumb ${idx === 0 ? "active" : ""}" data-img="${imgSrc}" aria-label="View product image ${idx + 1}">
          <img src="${imgSrc}" alt="${product.name} thumbnail ${idx + 1}" />
        </button>
      `
      )
      .join("");

    els.overlayBackdrop.classList.add("active");
    els.overlayBackdrop.setAttribute("aria-hidden", "false");
    els.productModal.classList.add("open");
    els.productModal.setAttribute("aria-hidden", "false");
    lockBody(true);
  }

  function openCheckoutModal() {
    if (state.cart.length === 0) {
      showToast("Your bag is empty — add a product first");
      return;
    }

    closeAllOverlays();
    els.checkoutFormView.classList.remove("hidden");
    els.checkoutSuccessView.classList.add("hidden");

    const totals = calculateCartTotals();

    els.checkoutItemsList.innerHTML = state.cart
      .map((item) => {
        const product = getProductById(item.id);
        if (!product) return "";
        return `
          <div class="checkout-item-row">
            <img src="${product.images[0]}" alt="${product.name}" />
            <div class="checkout-item-meta">
              <strong>${product.name}</strong>
              <span>Qty: ${item.qty} × ${formatNaira(product.price)}</span>
            </div>
            <strong>${formatNaira(product.price * item.qty)}</strong>
          </div>
        `;
      })
      .join("");

    els.checkoutTotals.innerHTML = `
      <div class="total-row"><span>Subtotal</span><span>${formatNaira(totals.subtotal)}</span></div>
      ${
        state.promoApplied
          ? `<div class="total-row discount-row"><span>Promo (${CONFIG.promoCode})</span><span>-${formatNaira(totals.discount)}</span></div>`
          : ""
      }
      <div class="total-row"><span>Delivery</span><span>${totals.shipping === 0 ? "FREE" : formatNaira(totals.shipping)}</span></div>
      <div class="total-row grand-total"><span>Total</span><span>${formatNaira(totals.total)}</span></div>
    `;

    // Populate Formspree hidden fields
    const summaryText = state.cart
      .map((item) => {
        const p = getProductById(item.id);
        return p ? `${p.name} (x${item.qty} - ${formatNaira(p.price * item.qty)})` : "";
      })
      .filter(Boolean)
      .join(" | ");

    document.getElementById("orderItemsField").value = state.promoApplied
      ? `${summaryText} [Promo: ${CONFIG.promoCode}]`
      : summaryText;
    document.getElementById("orderQtyField").value = String(totals.totalQty);
    document.getElementById("orderTotalField").value = formatNaira(totals.total);

    els.overlayBackdrop.classList.add("active");
    els.overlayBackdrop.setAttribute("aria-hidden", "false");
    els.checkoutModal.classList.add("open");
    els.checkoutModal.setAttribute("aria-hidden", "false");
    lockBody(true);
  }

  function buildWhatsAppOrderUrl(customerData) {
    const totals = calculateCartTotals();
    const lines = [
      "Hello HB Sure Premium! I would like to place an order:",
      "",
      ...state.cart.map((item) => {
        const p = getProductById(item.id);
        return p ? `• ${p.name} × ${item.qty} = ${formatNaira(p.price * item.qty)}` : "";
      }),
      "",
      ...(state.promoApplied ? [`Promo Code: ${CONFIG.promoCode} (-${formatNaira(totals.discount)})`] : []),
      `Delivery: ${totals.shipping === 0 ? "FREE" : formatNaira(totals.shipping)}`,
      `*Total: ${formatNaira(totals.total)}*`,
      "",
      customerData.name ? `Name: ${customerData.name}` : "",
      customerData.phone ? `Phone: ${customerData.phone}` : "",
      customerData.address ? `Address: ${customerData.address}` : "",
      customerData.notes ? `Notes: ${customerData.notes}` : "",
    ].filter((line) => line !== "");

    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  /* --------------------------------------------------------------------------
     Event Listeners
     -------------------------------------------------------------------------- */

  function bindEvents() {
    // Scroll shadow on sticky header
    window.addEventListener(
      "scroll",
      () => {
        els.header.classList.toggle("scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    // Mobile Nav Drawer
    els.mobileMenuBtn.addEventListener("click", () => {
      closeAllOverlays();
      els.overlayBackdrop.classList.add("active");
      els.mainNav.classList.add("open");
      lockBody(true);
    });

    els.navCloseBtn.addEventListener("click", closeAllOverlays);
    els.mainNav.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        els.mainNav.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
        if (els.mainNav.classList.contains("open")) closeAllOverlays();
      });
    });

    // Header expandable search
    els.searchToggleBtn.addEventListener("click", () => {
      const isOpen = els.headerSearchBar.classList.toggle("open");
      els.headerSearchBar.setAttribute("aria-hidden", String(!isOpen));
      if (isOpen) els.headerSearchInput.focus();
    });

    els.headerSearchClose.addEventListener("click", () => {
      els.headerSearchBar.classList.remove("open");
      els.headerSearchBar.setAttribute("aria-hidden", "true");
    });

    els.headerSearchInput.addEventListener("input", (e) => {
      syncSearch(e.target.value);
      if (e.target.value.trim().length > 0) {
        document.getElementById("shop").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    // Wishlist quick button in header
    els.wishlistFilterBtn.addEventListener("click", () => {
      setCategory("saved");
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });

    // Hero spotlight card opens African Black Soap
    els.heroSpotlightBtn.addEventListener("click", () => openProductModal("african-black-soap"));

    // Category filter pills
    els.categoryPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill");
      if (!btn) return;
      setCategory(btn.dataset.category);
      btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });

    // Collection banner & Footer category filter shortcuts
    document.querySelectorAll("[data-filter], [data-footer-filter]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const cat = el.dataset.filter || el.dataset.footerFilter;
        if (!cat) return;
        e.preventDefault();
        setCategory(cat);
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
      });
    });

    // Inline search & sort
    els.catalogSearchInput.addEventListener("input", (e) => syncSearch(e.target.value));
    els.sortSelect.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderProducts();
    });

    // Product Grid Delegated Clicks
    els.productGrid.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;

      const action = target.dataset.action;
      const id = target.dataset.id;

      if (action === "wishlist") {
        e.stopPropagation();
        toggleWishlist(id);
      } else if (action === "add") {
        e.stopPropagation();
        addToCart(id, 1, false);
      } else if (action === "quickview") {
        openProductModal(id);
      }
    });

    // Cart Drawer Controls
    els.cartOpenBtn.addEventListener("click", openCartDrawer);
    if (els.mobileCartBar) {
      els.mobileCartBar.addEventListener("click", openCartDrawer);
    }
    els.cartCloseBtn.addEventListener("click", closeAllOverlays);
    if (els.footerViewCart) {
      els.footerViewCart.addEventListener("click", (e) => {
        e.preventDefault();
        openCartDrawer();
      });
    }

    els.cartItemsBody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cart-action]");
      if (!btn) return;
      const { cartAction, id } = btn.dataset;
      if (cartAction === "inc") updateCartQty(id, 1);
      if (cartAction === "dec") updateCartQty(id, -1);
      if (cartAction === "remove") removeCartItem(id);
    });

    // Promo Code Form
    els.promoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = els.promoInput.value.trim().toUpperCase();
      if (code === CONFIG.promoCode) {
        state.promoApplied = true;
        saveStorage(CONFIG.storageKeys.promo, true);
        els.promoInput.value = "";
        renderCart();
        showToast("20% discount applied with HBSURE20!");
      } else {
        showToast("Invalid code — try HBSURE20 for 20% off");
      }
    });

    els.removePromoBtn.addEventListener("click", () => {
      state.promoApplied = false;
      saveStorage(CONFIG.storageKeys.promo, false);
      renderCart();
      showToast("Promo code removed");
    });

    // Copy Promo Code Banner CTA
    els.copyPromoBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CONFIG.promoCode);
      } catch {
        // Fallback if clipboard unavailable
      }
      state.promoApplied = true;
      saveStorage(CONFIG.storageKeys.promo, true);
      renderCart();
      showToast(`Code ${CONFIG.promoCode} copied & applied to your bag!`);
    });

    // Proceed to Checkout
    els.proceedCheckoutBtn.addEventListener("click", openCheckoutModal);

    // Product Quick-View Modal Controls
    els.productModalClose.addEventListener("click", closeAllOverlays);

    els.modalThumbs.addEventListener("click", (e) => {
      const thumb = e.target.closest(".modal-thumb");
      if (!thumb) return;
      els.modalMainImg.src = thumb.dataset.img;
      els.modalThumbs.querySelectorAll(".modal-thumb").forEach((t) => t.classList.remove("active"));
      thumb.classList.add("active");
    });

    els.modalQtyMinus.addEventListener("click", () => {
      if (state.modalQty > 1) {
        state.modalQty -= 1;
        els.modalQtyValue.textContent = String(state.modalQty);
      }
    });

    els.modalQtyPlus.addEventListener("click", () => {
      state.modalQty += 1;
      els.modalQtyValue.textContent = String(state.modalQty);
    });

    els.modalAddToBagBtn.addEventListener("click", () => {
      if (!state.activeModalProductId) return;
      addToCart(state.activeModalProductId, state.modalQty, true);
    });

    els.modalBuyNowBtn.addEventListener("click", () => {
      if (!state.activeModalProductId) return;
      addToCart(state.activeModalProductId, state.modalQty, false);
      openCheckoutModal();
    });

    // Checkout Modal Controls
    els.checkoutModalClose.addEventListener("click", closeAllOverlays);

    els.whatsappCheckoutBtn.addEventListener("click", () => {
      const customerData = {
        name: document.getElementById("customerName").value.trim(),
        phone: document.getElementById("customerPhone").value.trim(),
        address: document.getElementById("customerAddress").value.trim(),
        notes: document.getElementById("customerNotes").value.trim(),
      };
      const url = buildWhatsAppOrderUrl(customerData);
      window.open(url, "_blank", "noopener,noreferrer");
    });

    els.checkoutForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!els.checkoutForm.checkValidity()) {
        els.checkoutForm.reportValidity();
        return;
      }

      const customerData = {
        name: document.getElementById("customerName").value.trim(),
        phone: document.getElementById("customerPhone").value.trim(),
        address: document.getElementById("customerAddress").value.trim(),
        notes: document.getElementById("customerNotes").value.trim(),
      };

      const whatsappUrl = buildWhatsAppOrderUrl(customerData);
      const totals = calculateCartTotals();

      els.submitOrderBtn.disabled = true;
      els.submitOrderBtn.textContent = "Submitting Order...";

      try {
        const formData = new FormData(els.checkoutForm);
        await fetch(CONFIG.formspreeEndpoint, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });
      } catch {
        // Graceful offline/sandbox fallback: still show confirmation + WhatsApp option
      }

      els.submitOrderBtn.disabled = false;
      els.submitOrderBtn.textContent = "Place Order Now";

      els.checkoutSuccessSummary.textContent = `Thank you, ${customerData.name}! Your order (${totals.totalQty} item${
        totals.totalQty === 1 ? "" : "s"
      }, ${formatNaira(totals.total)}) has been sent. We'll reach out on ${customerData.phone} shortly.`;
      els.successWhatsappLink.href = whatsappUrl;

      // Clear cart after successful order
      state.cart = [];
      saveStorage(CONFIG.storageKeys.cart, state.cart);
      renderCart();
      els.checkoutForm.reset();

      els.checkoutFormView.classList.add("hidden");
      els.checkoutSuccessView.classList.remove("hidden");
      showToast("Order placed successfully!");
    });

    els.continueShoppingBtn.addEventListener("click", closeAllOverlays);

    // Newsletter subscription
    els.newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = els.newsletterEmail.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Please enter a valid email address");
        els.newsletterEmail.focus();
        return;
      }
      els.newsletterEmail.value = "";
      showToast("Welcome to the HB Sure Wellness List!");
    });

    // Backdrop & Escape Key close
    els.overlayBackdrop.addEventListener("click", closeAllOverlays);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllOverlays();
    });
  }

  /* --------------------------------------------------------------------------
     Initialize App
     -------------------------------------------------------------------------- */

  function init() {
    if (els.currentYear) {
      els.currentYear.textContent = String(new Date().getFullYear());
    }
    updateWishlistUI();
    renderProducts();
    renderCart();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
