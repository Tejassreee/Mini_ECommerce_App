// Product data: prices are numbers; formatting happens only when displayed.
const products = [
  { id: 101, name: "Daily Notes Notebook", price: 180, category: "Stationery", description: "A calm space for plans, lists and little ideas.", emoji: "📓", color: "#e9e4d8" },
  { id: 102, name: "Pastel Pen Set", price: 120, category: "Stationery", description: "A set of smooth-writing everyday pens.", emoji: "🖊️", color: "#f2e2e4" },
  { id: 103, name: "Ceramic Desk Mug", price: 290, category: "Home", description: "Your favourite warm drink deserves a lovely mug.", emoji: "☕", color: "#ead9ca" },
  { id: 104, name: "Mini Desk Plant", price: 240, category: "Home", description: "A tiny touch of green for your workspace.", emoji: "🪴", color: "#dce9d9" },
  { id: 105, name: "Soft Glow Lamp", price: 650, category: "Accessories", description: "A cosy glow for late-night reading sessions.", emoji: "💡", color: "#f2e9cf" },
  { id: 106, name: "Canvas Tote Bag", price: 350, category: "Accessories", description: "A reusable carry-all for your daily essentials.", emoji: "👜", color: "#e9dfce" },
  { id: 107, name: "Reading Bookmark", price: 90, category: "Stationery", description: "A cheerful little marker for your current read.", emoji: "🔖", color: "#f1dcd1" },
  { id: 108, name: "Travel Water Bottle", price: 420, category: "Accessories", description: "Keep your water close wherever the day goes.", emoji: "🧴", color: "#dce7eb" }
];

const STORAGE_KEY = "little_things_cart_v1";
const DELIVERY_FEE = 40;
const FREE_DELIVERY_LIMIT = 500;
const money = amount => amount.toLocaleString("en-IN", { style: "currency", currency: "INR" });
const productGrid = document.getElementById("productGrid");
const cartItems = document.getElementById("cartItems");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const checkoutDialog = document.getElementById("checkoutDialog");
let cart = loadCart();
let toastTimer;

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
    const valid = {};
    Object.entries(saved).forEach(([id, quantity]) => {
      const productExists = products.some(product => product.id === Number(id));
      if (productExists && Number.isInteger(quantity) && quantity > 0 && quantity < 1000) valid[id] = quantity;
    });
    return valid;
  } catch {
    return {};
  }
}

function saveCart() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); }
  catch { showToast("Your browser could not save the cart."); }
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const filtered = products.filter(product =>
    (category === "all" || product.category === category) &&
    `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query)
  );

  productGrid.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "no-results";
    empty.textContent = "No products found. Try another search.";
    productGrid.append(empty);
    return;
  }

  filtered.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";
    const visual = document.createElement("div");
    visual.className = "product-visual";
    visual.style.backgroundColor = product.color;
    const emoji = document.createElement("span");
    emoji.className = "product-emoji";
    emoji.textContent = product.emoji;
    const categoryTag = document.createElement("span");
    categoryTag.className = "product-category";
    categoryTag.textContent = product.category;
    visual.append(emoji, categoryTag);

    const info = document.createElement("div");
    info.className = "product-info";
    const name = document.createElement("h3");
    name.textContent = product.name;
    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;
    const bottom = document.createElement("div");
    bottom.className = "product-bottom";
    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = money(product.price);
    const addButton = document.createElement("button");
    addButton.className = "add-button";
    addButton.type = "button";
    addButton.dataset.action = "add";
    addButton.dataset.productId = String(product.id);
    addButton.textContent = "＋ Add to cart";
    bottom.append(price, addButton);
    info.append(name, description, bottom);
    card.append(visual, info);
    productGrid.append(card);
  });
}

function getTotals() {
  const subtotal = Object.entries(cart).reduce((sum, [id, quantity]) => {
    const product = products.find(item => item.id === Number(id));
    return sum + (product ? product.price * quantity : 0);
  }, 0);
  const itemCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_LIMIT ? 0 : DELIVERY_FEE;
  return { subtotal, delivery, total: subtotal + delivery, itemCount };
}

function renderCart() {
  cartItems.replaceChildren();
  const entries = Object.entries(cart).filter(([, quantity]) => quantity > 0);
  if (!entries.length) {
    const empty = document.createElement("div");
    empty.className = "empty-cart";
    const icon = document.createElement("span");
    icon.textContent = "🧺";
    const title = document.createElement("strong");
    title.textContent = "Your cart is empty";
    const message = document.createElement("p");
    message.textContent = "Add something lovely to get started.";
    empty.append(icon, title, message);
    cartItems.append(empty);
  } else {
    entries.forEach(([id, quantity]) => {
      const product = products.find(item => item.id === Number(id));
      if (!product) return;
      const item = document.createElement("div");
      item.className = "cart-item";
      const art = document.createElement("div");
      art.className = "cart-item-art";
      art.style.backgroundColor = product.color;
      art.textContent = product.emoji;
      const details = document.createElement("div");
      const name = document.createElement("p");
      name.className = "cart-item-name";
      name.textContent = product.name;
      const price = document.createElement("span");
      price.className = "cart-item-price";
      price.textContent = `${money(product.price)} each`;
      const controls = document.createElement("div");
      controls.className = "quantity-controls";
      const minus = makeCartButton("−", "decrease", product.id, "Decrease quantity");
      const count = document.createElement("span");
      count.textContent = String(quantity);
      const plus = makeCartButton("+", "increase", product.id, "Increase quantity");
      const remove = makeCartButton("Remove", "remove", product.id, "Remove product");
      remove.className = "remove-button";
      controls.append(minus, count, plus, remove);
      details.append(name, price, controls);
      const lineTotal = document.createElement("strong");
      lineTotal.className = "cart-item-total";
      lineTotal.textContent = money(product.price * quantity);
      item.append(art, details, lineTotal);
      cartItems.append(item);
    });
  }

  const totals = getTotals();
  document.getElementById("headerCartCount").textContent = String(totals.itemCount);
  document.getElementById("cartHeadingCount").textContent = `(${totals.itemCount})`;
  document.getElementById("subtotal").textContent = money(totals.subtotal);
  document.getElementById("delivery").textContent = money(totals.delivery);
  document.getElementById("grandTotal").textContent = money(totals.total);
  document.getElementById("checkoutButton").disabled = totals.itemCount === 0;
  document.getElementById("deliveryNote").textContent = totals.subtotal >= FREE_DELIVERY_LIMIT
    ? "Your order qualifies for free delivery."
    : `Add ${money(Math.max(0, FREE_DELIVERY_LIMIT - totals.subtotal))} more for free delivery.`;
}

function makeCartButton(label, action, productId, ariaLabel) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.dataset.action = action;
  button.dataset.productId = String(productId);
  button.setAttribute("aria-label", ariaLabel);
  return button;
}

function updateCart(id, action) {
  const key = String(id);
  const product = products.find(item => item.id === Number(id));
  if (!product) return;
  if (action === "add" || action === "increase") cart[key] = (cart[key] || 0) + 1;
  if (action === "decrease") {
    cart[key] = (cart[key] || 0) - 1;
    if (cart[key] <= 0) delete cart[key];
  }
  if (action === "remove") delete cart[key];
  saveCart();
  renderCart();
  if (action === "add") showToast(`${product.name} added to your cart.`);
  if (action === "remove") showToast(`${product.name} removed from your cart.`);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2100);
}

function openCheckoutPreview() {
  const totals = getTotals();
  if (totals.itemCount === 0) return;
  const lines = document.getElementById("checkoutLines");
  lines.replaceChildren();
  Object.entries(cart).forEach(([id, quantity]) => {
    const product = products.find(item => item.id === Number(id));
    if (!product) return;
    const line = document.createElement("div");
    line.className = "checkout-line";
    const description = document.createElement("span");
    description.textContent = `${product.name} × ${quantity}`;
    const amount = document.createElement("span");
    amount.textContent = money(product.price * quantity);
    line.append(description, amount);
    lines.append(line);
  });
  document.getElementById("modalSubtotal").textContent = money(totals.subtotal);
  document.getElementById("modalDelivery").textContent = money(totals.delivery);
  document.getElementById("modalTotal").textContent = money(totals.total);
  checkoutDialog.showModal();
}

function initialiseCategories() {
  [...new Set(products.map(product => product.category))].sort().forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.append(option);
  });
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest("button[data-action='add']");
  if (button) updateCart(Number(button.dataset.productId), "add");
});
cartItems.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (button) updateCart(Number(button.dataset.productId), button.dataset.action);
});
searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
document.getElementById("checkoutButton").addEventListener("click", openCheckoutPreview);
document.getElementById("closeDialog").addEventListener("click", () => checkoutDialog.close());
document.getElementById("finishPreview").addEventListener("click", () => checkoutDialog.close());
document.getElementById("cartJump").addEventListener("click", () => document.getElementById("cartPanel").scrollIntoView({ behavior: "smooth", block: "center" }));
checkoutDialog.addEventListener("click", event => {
  if (event.target === checkoutDialog) checkoutDialog.close();
});

initialiseCategories();
renderProducts();
renderCart();
