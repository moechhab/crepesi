/**
 * Crepe House Artisan Digital Storefront Processing Engine
 * File Name: script.js
 */

// ==========================================================================
// 1. DATA REPOSITORY CORE SPECIFICATIONS MATRIX (12 TRUE CREPE PRODUCTS)
// ==========================================================================
const CREPE_PRODUCTS_DB = [
  {
    id: "sw-01",
    name: "Classic Nutella Dream",
    category: "sweet",
    price: 8.5,
    description:
      "Silky genuine Italian Nutella spread blanketed inside a golden warm crepe base, garnished with organic powdered sugar glaze.",
    image:
      "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=500&auto=format&fit=crop&q=70",
  },
  {
    id: "sw-02",
    name: "Strawberry Bliss Infusion",
    category: "sweet",
    price: 9.75,
    description:
      "Fresh field-harvested strawberries coupled with chantilly whipped cream mousse and dynamic dark chocolate drizzle architecture.",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&auto=format&fit=crop&q=70",
  },
  {
    id: "sw-03",
    name: "Banoffee Caramel Crunch",
    category: "sweet",
    price: 10.25,
    description:
      "Caramelized organic banana disks layered over rich dulce de leche reduction spread, topped with toasted almond flakes.",
    image:
      "https://images.unsplash.com/photo-1515037893149-de7f840978e2?w=500&auto=format&fit=crop&q=70",
  },
  {
    id: "sw-04",
    name: "Triple Chocolate Decadence",
    category: "sweet",
    price: 11.5,
    description:
      "A masterful cocoa trilogy featuring imported white, milk, and dark Belgian chocolate ganache drizzles baked inside light velvet batter layers.",
    image:
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=500&auto=format&fit=crop&q=70",
  },
  {
    id: "sw-05",
    name: "Lemon Sugar Zest",
    category: "sweet",
    price: 7.95,
    description:
      "Simple French elegance. Freshly squeezed Meyer lemon juice emulsion massaged into buttered folds with pure cane granulated crystal sugar dustings.",
    image:
      "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=500&auto=format&fit=crop&q=70",
  },
  {
    id: "sw-06",
    name: "Wild Orchard Blueberry Glaze",
    category: "sweet",
    price: 10.5,
    description:
      "Slow-simmered Maine organic wild blueberries paired with vanilla bean cream cheese custard cream filler cores.",
    image:
      "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&auto=format&fit=crop&q=70",
  },
  {
    id: "sa-07",
    name: "Parisian Ham & Gruyère",
    category: "savory",
    price: 12.5,
    description:
      "Premium shaved hickory-smoked artisan pork ham layers molten alongside aged French Gruyère cheese profiles inside robust buckwheat structures.",
    image:
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=500&auto=format&fit=crop&q=70",
  },
  {
    id: "sa-08",
    name: "Tuscan Grilled Chicken Pesto",
    category: "savory",
    price: 13.95,
    description:
      "Tender fire-grilled breast slices swimming in rich pine-nut basil pesto oils, topped with blistered cherry tomatoes and soft whole milk mozzarella.",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&auto=format&fit=crop&q=70",
  },
  {
    id: "sa-09",
    name: "Smoked Salmon Luxury",
    category: "savory",
    price: 15.5,
    description:
      "Cold-smoked Atlantic salmon sashimi layers paired with citrus dill chive cream-cheese smears and cured baby caper inclusions.",
    image:
      "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=500&auto=format&fit=crop&q=70",
  },
  {
    id: "sa-10",
    name: "Forest Mushroom & Truffle",
    category: "savory",
    price: 13.25,
    description:
      "Earthy sautéed porcini, shiitake, and cremini mushroom medleys combined with sweet caramelized sweet onions and white truffle essence.",
    image:
      "https://images.unsplash.com/photo-1515037893149-de7f840978e2?w=500&auto=format&fit=crop&q=70",
  },
  {
    id: "sa-11",
    name: "The Garden Feta Harvest",
    category: "savory",
    price: 11.2,
    description:
      "Fresh wilted organic baby spinach leaves, sun-dried Roma tomato hearts, and crumbled Greek barrel-aged feta cheese with toasted pine nuts.",
    image:
      "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&auto=format&fit=crop&q=70",
  },
  {
    id: "sa-12",
    name: "Spicy Chorizo Supreme",
    category: "savory",
    price: 12.95,
    description:
      "Crumbled spicy Spanish pork chorizo link meat, flame-roasted red bell peppers, and sharp Vermont cheddar cheese blankets with fresh cilantro.",
    image:
      "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=500&auto=format&fit=crop&q=70",
  },
];

// ==========================================================================
// 2. STATE STORAGE REGISTERS MANAGEMENT INFRASTRUCTURE
// ==========================================================================
let USER_SHOPPING_BASKET = [];

// ==========================================================================
// 3. CORE SYSTEM APPLICATION INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  generateDynamicProductGrid("all");
  wireApplicationEventListeners();
});

// ==========================================================================
// 4. FRONTEND CONTENT BUILDER INJECTION PIPELINES
// ==========================================================================
function generateDynamicProductGrid(filterSelection = "all") {
  const gridTarget = document.getElementById("menu-grid-target");
  if (!gridTarget) return;

  gridTarget.innerHTML = "";

  const targetDataset =
    filterSelection === "all"
      ? CREPE_PRODUCTS_DB
      : CREPE_PRODUCTS_DB.filter(
          (product) => product.category === filterSelection,
        );

  targetDataset.forEach((item) => {
    const cardNode = document.createElement("article");
    cardNode.className = "product-card";
    cardNode.innerHTML = `
            <div class="product-img-frame">
                <img src="${item.image}" alt="${item.name} Product View" loading="lazy">
                <span class="product-category-tag">${item.category === "sweet" ? "Sweet" : "Savory"}</span>
            </div>
            <div class="product-details-box">
                <h3>${item.name}</h3>
                <p class="product-description">${item.description}</p>
                <div class="product-footer-row">
                    <span class="product-price">$${item.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="executeAddToBasket('${item.id}')" aria-label="Add ${item.name} to order basket">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
    gridTarget.appendChild(cardNode);
  });
}

// ==========================================================================
// 5. EVENT BINDING INTERFACE INTERACTION LAYERS
// ==========================================================================
function wireApplicationEventListeners() {
  // AUTOMATIC LOADING TIMEOUT DEPLOYMENT
  const gateOverlay = document.getElementById("login-gate");
  const mainWrapper = document.getElementById("app-content-blur-wrapper");

  setTimeout(() => {
    if (gateOverlay) {
      gateOverlay.style.opacity = "0";
      setTimeout(() => (gateOverlay.style.display = "none"), 500);
    }
    if (mainWrapper) {
      mainWrapper.classList.remove("app-locked-state");
    }
    console.log(
      "[LOADING SEQUENCE COMPLETE] Storefront interface initialized.",
    );
  }, 2500);

  // CATEGORY FILTER SELECTION ACTIONS
  document.querySelectorAll(".tab-btn").forEach((button) => {
    button.addEventListener("click", (e) => {
      document
        .querySelectorAll(".tab-btn")
        .forEach((b) => b.classList.remove("active"));
      e.target.classList.add("active");
      generateDynamicProductGrid(e.target.getAttribute("data-filter"));
    });
  });

  // NAVIGATION ANCHOR HIGHLIGHT TRACKING
  document.querySelectorAll(".nav-anchor").forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      document
        .querySelectorAll(".nav-anchor")
        .forEach((a) => a.classList.remove("active"));
      e.target.classList.add("active");
    });
  });

  // MOBILE DRAWER MANAGEMENT MECHANICS
  const mobileDrawer = document.getElementById("mobile-drawer");
  document
    .getElementById("mobile-menu-toggle")
    .addEventListener("click", () => mobileDrawer.classList.add("open"));
  document
    .getElementById("close-drawer-btn")
    .addEventListener("click", () => mobileDrawer.classList.remove("open"));
  document.querySelectorAll(".drawer-anchor").forEach((link) => {
    link.addEventListener("click", () => mobileDrawer.classList.remove("open"));
  });

  // BASKET OVERLAY PANEL MECHANICS VIEW
  const cartDrawer = document.getElementById("cart-sidebar-drawer");
  document.getElementById("open-cart-btn").addEventListener("click", () => {
    renderBasketLayoutStructure();
    cartDrawer.classList.add("open");
  });
  document
    .getElementById("close-cart-btn")
    .addEventListener("click", () => cartDrawer.classList.remove("open"));

  // CHECKOUT SCENARIO TRIGGER HANDLING
  const checkoutLayer = document.getElementById("checkout-modal-layer");
  document
    .getElementById("trigger-checkout-step-btn")
    .addEventListener("click", () => {
      if (USER_SHOPPING_BASKET.length === 0) {
        alert(
          "Your digital shopping basket is completely empty. Please select a crepe to continue.",
        );
        return;
      }
      cartDrawer.classList.remove("open");
      renderCheckoutSummaryStatistics();
      checkoutLayer.classList.add("open");
    });
  document
    .getElementById("close-checkout-btn")
    .addEventListener("click", () => checkoutLayer.classList.remove("open"));

  // FINAL ORDER FORM CONCLUDING SUBMISSION SUB-ROUTINE
  document
    .getElementById("order-clearance-form")
    .addEventListener("submit", processOrderFinalizationSequence);
  document
    .getElementById("success-close-dismiss-btn")
    .addEventListener("click", dismissSuccessResetApplicationState);
}

// ==========================================================================
// 6. SHOPPING CART CORE RUNTIME LOGIC
// ==========================================================================
window.executeAddToBasket = function (productId) {
  const matchedProduct = CREPE_PRODUCTS_DB.find((p) => p.id === productId);
  if (!matchedProduct) return;

  const basketIndex = USER_SHOPPING_BASKET.findIndex(
    (entry) => entry.product.id === productId,
  );

  if (basketIndex !== -1) {
    USER_SHOPPING_BASKET[basketIndex].quantity += 1;
  } else {
    USER_SHOPPING_BASKET.push({ product: matchedProduct, quantity: 1 });
  }

  recalculateCartGlobalInterfaceMetrics();

  const badge = document.getElementById("global-cart-counter");
  badge.style.transform = "scale(1.3)";
  setTimeout(() => (badge.style.transform = "scale(1)"), 200);
};

function recalculateCartGlobalInterfaceMetrics() {
  const sumQuantity = USER_SHOPPING_BASKET.reduce(
    (acc, current) => acc + current.quantity,
    0,
  );
  document.getElementById("global-cart-counter").innerText = sumQuantity;
}

// ==========================================================================
// 7. BASKET VIEW RENDERING PIPELINES
// ==========================================================================
function renderBasketLayoutStructure() {
  const scrollerTarget = document.getElementById("cart-items-target");
  const subtotalDisplay = document.getElementById("cart-subtotal-display");
  if (!scrollerTarget || !subtotalDisplay) return;

  scrollerTarget.innerHTML = "";

  if (USER_SHOPPING_BASKET.length === 0) {
    scrollerTarget.innerHTML = `<p class="empty-basket-fallback">Your culinary order bag is completely empty.</p>`;
    subtotalDisplay.innerText = "$0.00";
    return;
  }

  let calculationAccumulator = 0;

  USER_SHOPPING_BASKET.forEach((entry) => {
    const itemAggregateValue = entry.product.price * entry.quantity;
    calculationAccumulator += itemAggregateValue;

    const rowNode = document.createElement("div");
    rowNode.className = "cart-item-unit";
    rowNode.innerHTML = `
            <img src="${entry.product.image}" alt="Thumbnail View">
            <div class="cart-item-details">
                <h4>${entry.product.name}</h4>
                <div class="cart-item-price-line">$${entry.product.price.toFixed(2)}</div>
                <div class="quantity-control-engine">
                    <button class="qty-btn" onclick="modifyBasketVolume('${entry.product.id}', -1)" aria-label="Decrease quantity">-</button>
                    <span class="qty-value">${entry.quantity}</span>
                    <button class="qty-btn" onclick="modifyBasketVolume('${entry.product.id}', 1)" aria-label="Increase quantity">+</button>
                </div>
            </div>
            <button class="remove-item-trash-btn" onclick="purgeBasketItemEntry('${entry.product.id}')" aria-label="Remove item from basket">
                <i class="fa-regular fa-trash-can"></i>
            </button>
        `;
    scrollerTarget.appendChild(rowNode);
  });

  subtotalDisplay.innerText = `$${calculationAccumulator.toFixed(2)}`;
}

window.modifyBasketVolume = function (productId, directionFactor) {
  const basketIndex = USER_SHOPPING_BASKET.findIndex(
    (entry) => entry.product.id === productId,
  );
  if (basketIndex === -1) return;

  USER_SHOPPING_BASKET[basketIndex].quantity += directionFactor;

  if (USER_SHOPPING_BASKET[basketIndex].quantity <= 0) {
    USER_SHOPPING_BASKET.splice(basketIndex, 1);
  }

  recalculateCartGlobalInterfaceMetrics();
  renderBasketLayoutStructure();
};

window.purgeBasketItemEntry = function (productId) {
  USER_SHOPPING_BASKET = USER_SHOPPING_BASKET.filter(
    (entry) => entry.product.id !== productId,
  );
  recalculateCartGlobalInterfaceMetrics();
  renderBasketLayoutStructure();
};

// ==========================================================================
// 8. CHECKOUT LOGISTIC AND ORDER PACKAGING ENGINES
// ==========================================================================
function renderCheckoutSummaryStatistics() {
  const listTarget = document.getElementById("checkout-summary-list-target");
  const grandTotalDisplay = document.getElementById(
    "checkout-grand-total-display",
  );
  if (!listTarget || !grandTotalDisplay) return;

  listTarget.innerHTML = "";
  let grossTotalSum = 0;

  USER_SHOPPING_BASKET.forEach((entry) => {
    const costAggregator = entry.product.price * entry.quantity;
    grossTotalSum += costAggregator;

    const summaryRow = document.createElement("div");
    summaryRow.className = "summary-item-row";
    summaryRow.innerHTML = `
            <span>${entry.product.name} <strong>x${entry.quantity}</strong></span>
            <span>$${costAggregator.toFixed(2)}</span>
        `;
    listTarget.appendChild(summaryRow);
  });

  grandTotalDisplay.innerText = `$${grossTotalSum.toFixed(2)}`;
}

function processOrderFinalizationSequence(e) {
  e.preventDefault();

  const clientName = document.getElementById("chk-name").value.trim();
  const clientPhone = document.getElementById("chk-phone").value.trim();
  const clientAddress = document.getElementById("chk-address").value.trim();

  const orderTotalSummation = USER_SHOPPING_BASKET.reduce(
    (acc, entry) => acc + entry.product.price * entry.quantity,
    0,
  );
  const invoiceBox = document.getElementById("success-invoice-box");

  const secureTrackingId = "CH-" + Math.floor(100000 + Math.random() * 900000);

  if (invoiceBox) {
    invoiceBox.innerHTML = `
            <strong>Order Ticket:</strong> ${secureTrackingId}<br>
            <strong>Client Name:</strong> ${clientName}<br>
            <strong>Contact Phone:</strong> ${clientPhone}<br>
            <strong>Delivery Address:</strong> ${clientAddress}<br>
            <hr style="margin:8px 0; border:none; border-top:1px dashed var(--border-soft-cream);">
            <strong>Grand Total Paid: $${orderTotalSummation.toFixed(2)}</strong>
        `;
  }

  document.getElementById("checkout-modal-layer").classList.remove("open");
  document.getElementById("success-alert-layer").classList.add("open");
}

function dismissSuccessResetApplicationState() {
  USER_SHOPPING_BASKET = [];
  recalculateCartGlobalInterfaceMetrics();
  document.getElementById("order-clearance-form").reset();
  document.getElementById("success-alert-layer").classList.remove("open");
}
