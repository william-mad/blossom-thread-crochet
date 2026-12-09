"use strict";

const ETSY_SHOP = "https://www.etsy.com/shop/blossomthreadcrochet";

// Product photos are optional. Products without an image keep the themed placeholder.
const products = [
  { name: "Brazil Croptop", category: "Wearables", price: 30, status: "Available / Rare find", description: "Brazil-inspired handmade crochet crop top with green and yellow details.", processing: "Ships quickly", colors: "Green and yellow", etsyUrl: ETSY_SHOP, visualTheme: "brazil" },
  { name: "Hand Knitted Baby Blanket — Green", category: "Baby Blankets", price: 40, status: "Made to order", description: "Chunky hand knitted baby blanket, approximately 35 × 25 inches.", processing: "5–7 business days", colors: "Green", etsyUrl: ETSY_SHOP, visualTheme: "green", image: "assets/blanket-green-full.jpg", imageAlt: "Chunky green and cream handmade baby blanket" },
  { name: "Hand Knitted Baby Blanket — Blue", category: "Baby Blankets", price: 40, status: "Made to order", description: "Soft chunky yarn baby blanket for gifts or everyday use.", processing: "5–7 business days", colors: "Blue", etsyUrl: ETSY_SHOP, visualTheme: "blue", image: "assets/blanket-blue.jpg", imageAlt: "Chunky blue and cream handmade baby blanket" },
  { name: "Hand Knitted Baby Blanket — Pink", category: "Baby Blankets", price: 40, status: "Made to order", description: "Soft handmade baby blanket with a warm, gift-ready feel.", processing: "5–7 business days", colors: "Pink", etsyUrl: ETSY_SHOP, visualTheme: "pink", image: "assets/blanket-pink-striped.jpg", imageAlt: "Close-up of a chunky pink and cream striped blanket" },
  { name: "Hand Knitted Baby Blanket — Purple", category: "Baby Blankets", price: 40, status: "Made to order", description: "Chunky yarn baby blanket in a soft purple color option.", processing: "5–7 business days", colors: "Purple", etsyUrl: ETSY_SHOP, visualTheme: "purple" },
  { name: "Custom Baby Blanket", category: "Custom", price: "Quote", status: "Custom order", description: "Request a custom color or gift-ready blanket.", processing: "Varies", colors: "Custom", etsyUrl: ETSY_SHOP, visualTheme: "custom", image: "assets/blanket-green-cream.jpg", imageAlt: "Green and cream chunky blanket shown as custom color inspiration" },
  { name: "Small Crochet Rug", category: "Home Decor", price: "Quote", status: "Past piece / Custom only", description: "A delicate handmade crochet rug style available as inspiration for custom work.", processing: "Varies", colors: "Custom", etsyUrl: ETSY_SHOP, visualTheme: "neutral", image: "assets/pink-crochet-rug.jpg", imageAlt: "Oval pink handmade crochet rug" },
  { name: "Custom Crochet Gift", category: "Custom", price: "Quote", status: "Custom order", description: "A handmade gift idea designed around color, occasion, and style.", processing: "Varies", colors: "Custom", etsyUrl: ETSY_SHOP, visualTheme: "gift", image: "assets/cat-crochet-bag-handheld.jpg", imageAlt: "Handmade cream cat-shaped crochet bag with pink whiskers" }
];

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

function money(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function safeText(value) {
  const node = document.createElement("span");
  node.textContent = String(value);
  return node.innerHTML;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

// Navigation
const menuToggle = $(".menu-toggle");
const siteNav = $("#site-nav");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.querySelector(".sr-only").textContent = "Open menu";
  siteNav.classList.remove("open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const opening = menuToggle.getAttribute("aria-expanded") === "false";
  menuToggle.setAttribute("aria-expanded", String(opening));
  menuToggle.querySelector(".sr-only").textContent = opening ? "Close menu" : "Open menu";
  siteNav.classList.toggle("open", opening);
  document.body.classList.toggle("menu-open", opening);
});

siteNav.addEventListener("click", event => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1080) closeMenu();
});

// Product gallery
let activeFilter = "All";
let searchTerm = "";
let sortMode = "featured";

function productMatchesFilter(product) {
  if (activeFilter === "All") return true;
  if (activeFilter === "Made to Order") return product.status.toLowerCase().includes("made to order");
  if (activeFilter === "Available") return product.status.toLowerCase().includes("available");
  return product.category === activeFilter;
}

function productMatchesSearch(product) {
  const haystack = [product.name, product.category, product.colors, product.description].join(" ").toLowerCase();
  return haystack.includes(searchTerm.toLowerCase().trim());
}

function sortedProducts(list) {
  const copy = [...list];
  const numericPrice = product => typeof product.price === "number" ? product.price : Number.POSITIVE_INFINITY;
  if (sortMode === "low") copy.sort((a, b) => numericPrice(a) - numericPrice(b));
  if (sortMode === "high") copy.sort((a, b) => {
    const aPrice = typeof a.price === "number" ? a.price : -1;
    const bPrice = typeof b.price === "number" ? b.price : -1;
    return bPrice - aPrice;
  });
  if (sortMode === "made") copy.sort((a, b) => Number(b.status.toLowerCase().includes("made to order")) - Number(a.status.toLowerCase().includes("made to order")));
  return copy;
}

function createProductCard(product) {
  const price = typeof product.price === "number" ? money(product.price) : product.price;
  const visual = product.image
    ? `<div class="product-visual has-photo"><img src="${safeText(product.image)}" alt="${safeText(product.imageAlt || product.name)}" loading="lazy"><span class="visual-label">Handmade piece</span></div>`
    : `<div class="product-visual theme-${safeText(product.visualTheme)}" role="img" aria-label="Decorative ${safeText(product.colors)} placeholder for ${safeText(product.name)}"><span class="visual-label">Photo coming soon</span></div>`;
  return `
    <article class="product-card">
      ${visual}
      <div class="product-body">
        <div class="product-meta"><span class="product-category">${safeText(product.category)}</span><span class="status-badge">${safeText(product.status)}</span></div>
        <div class="product-title-row"><h3>${safeText(product.name)}</h3><span class="product-price">${safeText(price)}</span></div>
        <p class="product-description">${safeText(product.description)}</p>
        <div class="product-details"><span><b aria-hidden="true">◉</b> ${safeText(product.colors)}</span><span><b aria-hidden="true">◷</b> ${safeText(product.processing)}</span></div>
        <div class="product-actions">
          <a class="button" href="${safeText(product.etsyUrl)}" target="_blank" rel="noopener noreferrer">View on Etsy <span aria-hidden="true">↗</span></a>
          <button class="button button-ghost ask-product" type="button" data-product="${safeText(product.name)}">Ask about this</button>
        </div>
      </div>
    </article>`;
}

function renderProducts() {
  const visibleProducts = sortedProducts(products.filter(product => productMatchesFilter(product) && productMatchesSearch(product)));
  $("#product-grid").innerHTML = visibleProducts.map(createProductCard).join("");
  $("#result-count").textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? "piece" : "pieces"} shown`;
  $("#empty-products").hidden = visibleProducts.length > 0;
}

$("#product-filters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  $$("[data-filter]", $("#product-filters")).forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  renderProducts();
});

$("#product-search").addEventListener("input", event => { searchTerm = event.target.value; renderProducts(); });
$("#product-sort").addEventListener("change", event => { sortMode = event.target.value; renderProducts(); });
$("#clear-product-search").addEventListener("click", () => {
  activeFilter = "All"; searchTerm = ""; sortMode = "featured";
  $("#product-search").value = ""; $("#product-sort").value = "featured";
  $$("[data-filter]", $("#product-filters")).forEach(item => { const active = item.dataset.filter === "All"; item.classList.toggle("active", active); item.setAttribute("aria-pressed", String(active)); });
  renderProducts();
});

$("#product-grid").addEventListener("click", event => {
  const button = event.target.closest(".ask-product");
  if (!button) return;
  $("#selected-product-name").textContent = button.dataset.product;
  $("#selected-product-note").hidden = false;
  $("#custom-orders").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  window.setTimeout(() => $("#selected-product-note").focus?.(), 500);
});

$("#clear-selected-product").addEventListener("click", () => {
  $("#selected-product-note").hidden = true;
  $("#selected-product-name").textContent = "";
});

renderProducts();

// Price estimator
const estimateFields = $$("input, select", $("#estimator-form"));
let estimateSummary = "";

function calculateEstimate() {
  const item = $("#estimate-item");
  const size = $("#estimate-size");
  const complexity = $("#estimate-complexity");
  const base = Number(item.value);
  const sizeCost = Number(size.value);
  const complexityCost = Number(complexity.value);
  const extraColors = Math.max(0, Number($("#estimate-colors").value) || 0);
  const colorCost = extraColors * 3;
  const quantity = Math.max(1, Number($("#estimate-quantity").value) || 1);
  const shipping = Number($("#estimate-shipping").value);
  const rush = $("#estimate-rush").checked;
  const itemSubtotal = (base + sizeCost + complexityCost + colorCost) * quantity;
  const rushFee = rush ? itemSubtotal * .25 : 0;
  const total = itemSubtotal + rushFee + shipping;
  const lines = [
    ["Base price", money(base)],
    ["Size adjustment", money(sizeCost)],
    ["Complexity adjustment", money(complexityCost)],
    [`Extra colors (${extraColors})`, money(colorCost)],
    ["Quantity", `× ${quantity}`],
    ["Rush fee", rush ? money(rushFee) : "Not added"],
    ["Shipping", money(shipping)]
  ];
  $("#estimate-lines").innerHTML = lines.map(line => `<div class="estimate-line"><span>${line[0]}</span><span>${line[1]}</span></div>`).join("");
  $("#estimate-total").textContent = money(total);
  estimateSummary = [
    "Blossom & Thread Crochet — Price Estimate",
    `Item: ${item.options[item.selectedIndex].text.split(" — ")[0]}`,
    `Base price: ${money(base)}`,
    `Size: ${size.options[size.selectedIndex].text} (${money(sizeCost)})`,
    `Complexity: ${complexity.options[complexity.selectedIndex].text} (${money(complexityCost)})`,
    `Extra colors: ${extraColors} (${money(colorCost)})`,
    `Quantity: ${quantity}`,
    `Rush fee: ${rush ? money(rushFee) : "Not added"}`,
    `Shipping: ${money(shipping)}`,
    `Estimated total: ${money(total)}`,
    "This is only an estimate. Final price depends on yarn, sizing, pattern details, and availability."
  ].join("\n");
}

estimateFields.forEach(field => { field.addEventListener("input", calculateEstimate); field.addEventListener("change", calculateEstimate); });
calculateEstimate();

async function copyText(text, statusElement) {
  try {
    if (!navigator.clipboard || !window.isSecureContext) throw new Error("Clipboard API unavailable");
    await navigator.clipboard.writeText(text);
    statusElement.textContent = "Copied to your clipboard!";
    showToast("Copied to clipboard");
  } catch (error) {
    const helper = document.createElement("textarea");
    helper.value = text; helper.setAttribute("readonly", ""); helper.style.position = "fixed"; helper.style.opacity = "0";
    document.body.appendChild(helper); helper.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch (copyError) { copied = false; }
    helper.remove();
    statusElement.textContent = copied ? "Copied to your clipboard!" : "Copy is blocked here. Select the text above and copy it manually.";
    showToast(copied ? "Copied to clipboard" : "Browser blocked automatic copy");
  }
  window.setTimeout(() => { statusElement.textContent = ""; }, 3500);
}

$("#copy-estimate").addEventListener("click", () => copyText(estimateSummary, $("#estimate-copy-status")));

// Care instruction generator
function generateCareInstructions() {
  const item = $("#care-item").value;
  const yarn = $("#care-yarn").value;
  const yarnNotes = {
    "chunky yarn": "Support its weight while wet and reshape it gently",
    acrylic: "Use cool water and a mild detergent",
    cotton: "Reshape carefully, as cotton can relax when wet",
    "chenille/plush": "Handle very gently to protect the plush fibers",
    "wool blend": "Hand wash in cool water to prevent felting or shrinking"
  };
  $("#care-output-text").textContent = `Care for your handmade ${item}: ${yarnNotes[yarn]}. Wash gently, preferably by hand or on a delicate cycle when appropriate. Do not wring. Lay flat to dry away from direct heat, and avoid bleach, high temperatures, and rough surfaces to preserve its handmade texture.`;
}

$("#care-form").addEventListener("change", generateCareInstructions);
$("#copy-care").addEventListener("click", () => copyText($("#care-output-text").textContent, $("#care-copy-status")));
generateCareInstructions();

// Local-only order tracker. localStorage is convenient, not secure.
const ORDER_KEY = "blossomThreadLocalOrders";
let orders = loadOrders();

function loadOrders() {
  try {
    const saved = localStorage.getItem(ORDER_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function saveOrders() {
  try {
    localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
    return true;
  } catch (error) {
    showToast("Local saving is unavailable in this browser");
    return false;
  }
}

function formatDate(dateString) {
  if (!dateString) return "No date";
  const [year, month, day] = dateString.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(year, month - 1, day));
}

function statusOptions(current) {
  return ["New", "Quoted", "Paid", "In Progress", "Finished", "Shipped", "Delivered"].map(status => `<option${status === current ? " selected" : ""}>${status}</option>`).join("");
}

function orderCard(order) {
  return `<article class="order-card" data-id="${safeText(order.id)}">
    <div class="order-card-head"><h4>${safeText(order.item)}</h4><span class="order-price">${money(Number(order.price))}</span></div>
    <p class="order-customer">For ${safeText(order.customer)}</p>
    <div class="order-meta"><span>Due ${safeText(formatDate(order.dueDate))}</span><span>${safeText(order.source)}</span></div>
    ${order.notes ? `<p class="order-notes">${safeText(order.notes)}</p>` : ""}
    <div class="order-card-actions"><label>Status<select class="order-status-select" aria-label="Status for ${safeText(order.item)}">${statusOptions(order.status)}</select></label><button class="delete-order" type="button" aria-label="Delete ${safeText(order.item)}">×</button></div>
  </article>`;
}

function renderOrders() {
  const list = $("#orders-list");
  $("#order-count").textContent = `${orders.length} saved ${orders.length === 1 ? "order" : "orders"}`;
  $("#export-orders").disabled = orders.length === 0;
  $("#clear-orders").disabled = orders.length === 0;
  if (!orders.length) {
    list.innerHTML = `<div class="orders-empty"><span aria-hidden="true">🧶</span><h3>No saved orders yet</h3><p>Add a non-sensitive order note using the form.</p></div>`;
    return;
  }
  list.innerHTML = orders.map(orderCard).join("");
}

$("#order-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const error = $("#order-error");
  if (!form.checkValidity()) { error.textContent = "Please complete all required fields."; form.reportValidity(); return; }
  const price = Number($("#order-price").value);
  if (!Number.isFinite(price) || price < 0) { error.textContent = "Please enter a valid price."; return; }
  error.textContent = "";
  orders.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    item: $("#order-item").value.trim(), customer: $("#order-customer").value.trim(), dueDate: $("#order-date").value,
    price, source: $("#order-source").value, status: $("#order-status").value, notes: $("#order-notes").value.trim()
  });
  saveOrders(); renderOrders(); form.reset(); showToast("Order saved in this browser"); $("#order-item").focus();
});

$("#orders-list").addEventListener("change", event => {
  if (!event.target.matches(".order-status-select")) return;
  const id = event.target.closest(".order-card").dataset.id;
  const order = orders.find(item => item.id === id);
  if (order) { order.status = event.target.value; saveOrders(); showToast("Order status updated"); }
});

$("#orders-list").addEventListener("click", event => {
  const button = event.target.closest(".delete-order");
  if (!button) return;
  const card = button.closest(".order-card");
  const order = orders.find(item => item.id === card.dataset.id);
  if (order && window.confirm(`Delete “${order.item}” from this browser?`)) {
    orders = orders.filter(item => item.id !== card.dataset.id); saveOrders(); renderOrders(); showToast("Order deleted");
  }
});

$("#clear-orders").addEventListener("click", () => {
  if (!orders.length) return;
  if (window.confirm("Clear every locally saved order from this browser? This cannot be undone.")) {
    orders = []; saveOrders(); renderOrders(); showToast("Local orders cleared");
  }
});

function csvCell(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

$("#export-orders").addEventListener("click", () => {
  if (!orders.length) { showToast("There are no orders to export"); return; }
  const headers = ["Item name", "Customer nickname", "Due date", "Price", "Source", "Status", "Notes"];
  const rows = orders.map(order => [order.item, order.customer, order.dueDate, Number(order.price).toFixed(2), order.source, order.status, order.notes]);
  const csv = [headers, ...rows].map(row => row.map(csvCell).join(",")).join("\r\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a"); link.href = url; link.download = `blossom-thread-orders-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url); showToast("CSV export downloaded");
});

renderOrders();

// Finishing details
$("#current-year").textContent = new Date().getFullYear();

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); } });
  }, { threshold: .08, rootMargin: "0px 0px -30px" });
  $$(".reveal").forEach(element => observer.observe(element));
} else {
  $$(".reveal").forEach(element => element.classList.add("visible"));
}

// Interactive photo lightbox (tap any product, lookbook, or featured photo to zoom)
const lightbox = $("#lightbox");
const lightboxImg = $("#lightbox-img");
const lightboxCaption = $("#lightbox-caption");
const lightboxPrev = $("#lightbox-prev");
const lightboxNext = $("#lightbox-next");
let lightboxItems = [];
let lightboxIndex = 0;
let touchStartX = 0;

function showLightboxItem(index) {
  if (!lightboxItems.length) return;
  lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
  const item = lightboxItems[lightboxIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt || "";
  lightboxCaption.textContent = item.caption || "";
  const multiple = lightboxItems.length > 1;
  lightboxPrev.hidden = !multiple;
  lightboxNext.hidden = !multiple;
}

function openLightbox(items, startIndex = 0) {
  if (!lightbox || !items.length) return;
  lightboxItems = items;
  showLightboxItem(startIndex);
  if (typeof lightbox.showModal === "function") {
    if (!lightbox.open) lightbox.showModal();
  } else {
    lightbox.setAttribute("open", "");
  }
}

function closeLightbox() {
  if (!lightbox) return;
  if (typeof lightbox.close === "function" && lightbox.open) lightbox.close();
  else lightbox.removeAttribute("open");
}

document.addEventListener("click", event => {
  const lookbookImg = event.target.closest(".lookbook-item img");
  if (lookbookImg) {
    const figures = $$(".lookbook-item");
    const items = figures.map(fig => {
      const img = $("img", fig);
      return { src: img.src, alt: img.alt, caption: $("figcaption", fig)?.textContent.trim() || img.alt };
    });
    const idx = figures.indexOf(lookbookImg.closest(".lookbook-item"));
    openLightbox(items, Math.max(0, idx));
    return;
  }

  const productImg = event.target.closest(".product-visual.has-photo img");
  if (productImg) {
    const cards = $$(".product-card").filter(card => $(".product-visual.has-photo img", card));
    const items = cards.map(card => {
      const img = $(".product-visual.has-photo img", card);
      const title = $("h3", card)?.textContent.trim() || img.alt;
      const price = $(".product-price", card)?.textContent.trim();
      return { src: img.src, alt: img.alt, caption: price ? `${title} — ${price}` : title };
    });
    const idx = cards.indexOf(productImg.closest(".product-card"));
    openLightbox(items, Math.max(0, idx));
    return;
  }

  const heroImg = event.target.closest(".blanket-visual img");
  if (heroImg) {
    openLightbox([{ src: heroImg.src, alt: heroImg.alt, caption: "Chunky Baby Blanket — Made to order" }], 0);
  }
});

$("#lightbox-close")?.addEventListener("click", closeLightbox);
lightboxPrev?.addEventListener("click", () => showLightboxItem(lightboxIndex - 1));
lightboxNext?.addEventListener("click", () => showLightboxItem(lightboxIndex + 1));

lightbox?.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", event => {
  if (!lightbox?.open) return;
  if (event.key === "ArrowLeft") showLightboxItem(lightboxIndex - 1);
  if (event.key === "ArrowRight") showLightboxItem(lightboxIndex + 1);
});

lightbox?.addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

lightbox?.addEventListener("touchend", event => {
  const deltaX = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(deltaX) > 45 && lightboxItems.length > 1) {
    showLightboxItem(lightboxIndex + (deltaX < 0 ? 1 : -1));
  }
}, { passive: true });
