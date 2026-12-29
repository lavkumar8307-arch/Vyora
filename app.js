const PRODUCTS = [
  { id: "seaside-camp-shirt", name: "The Olive Button Shirt", color: "Washed Olive", price: 1199, badge: "NEW ARRIVAL", photo: "assets/olive-button-shirt.jpg", style: "Button-front collar · relaxed everyday fit" },
  { id: "utility-overshirt", name: "The Sand Everyday Shirt", color: "Warm Sand", price: 1299, badge: "EASY LAYER", photo: "assets/sand-button-shirt.jpg", style: "Soft neutral tone · relaxed button-up" },
  { id: "sunset-print-shirt", name: "The Botanical Linen Shirt", color: "Ivory / Botanical", price: 1399, badge: "FRESH PRINT", photo: "assets/botanical-button-shirt.jpg", style: "Botanical artwork · easy relaxed fit" },
  { id: "weekend-graphic-tee", name: "The Motive Colorblock Tee", color: "Brown / Natural", price: 899, badge: "NEW GRAPHIC", photo: "assets/colorblock-tee.jpg", style: "Oversized fit · contrast color blocking" },
  { id: "raglan-graphic-tee", name: "The Sketchbook Raglan Tee", color: "Natural / Brown", price: 849, badge: "RAGLAN FIT", photo: "assets/raglan-graphic-tee.jpg", style: "Contrast raglan sleeves · minimal chest art" },
  { id: "cats-graphic-tee", name: "The Cats Over Everything Tee", color: "Washed Black", price: 899, badge: "CAT GRAPHIC", photo: "assets/cats-graphic-tee.jpg", style: "Oversized fit · vintage-inspired cat graphic" },
  { id: "good-things-tee", name: "The Good Things Graphic Tee", color: "Black / White", price: 899, badge: "POSITIVE PRINT", photo: "assets/good-things-tee.jpg", style: "Relaxed oversized fit · bold back print" },
  { id: "boxy-oxford", name: "The Boxy Oxford", color: "Ivory / Sky", price: 1299, badge: "BESTSELLER", photo: "assets/oxford-shirt.jpg", style: "Boxy fit · relaxed shoulder" },
  { id: "linen-box-shirt", name: "The Indigo Heart-Print Shirt", color: "Indigo / Ivory", price: 1499, badge: "AESTHETIC PRINT", photo: "assets/linen-shirt.jpg", style: "Mini heart print · relaxed boxy fit" },
  { id: "stripe-box-shirt", name: "The Stripe Theory Box Shirt", color: "Ink / Chalk", price: 1399, badge: "STRIPE DROP", photo: "assets/stripe-shirt.jpg", style: "Boxy cut · directional stripe" },
  { id: "botanical-shirt", name: "The Botanical Print Shirt", color: "Navy / Apricot", price: 1499, badge: "PRINTED FAVORITE", photo: "assets/floral-buttonup-flat.jpg", style: "Relaxed boxy fit · embroidered florals" },
  { id: "plaid-flannel", name: "The Boxy Plaid Flannel", color: "Forest / Oat", price: 1499, badge: "SOFT FLANNEL", photo: "assets/flannel-shirt.jpg", style: "Brushed plaid · roomy overshirt fit" },
  { id: "color-pop-shirt", name: "The Color Pop Print Shirt", color: "Mixed Prints", price: 1499, badge: "FRESH PRINT", photo: "assets/printed-shirts-rack.jpg", style: "Colorful prints · easy drape" },
  { id: "plain-blue-shirt", name: "The Everyday Blue Shirt", color: "Powder Blue", price: 899, badge: "DAILY ESSENTIAL", photo: "assets/plain-blue-shirt.jpg", style: "Clean and simple · regular fit" },
  { id: "plain-white-shirt", name: "The Plain White Shirt", color: "Soft White", price: 799, badge: "", photo: "assets/plain-white-shirt.jpg", style: "Crisp cotton · goes with everything" },
  { id: "graphic-tee", name: "The Lucky Cat Boxy Tee", color: "Natural / Cobalt", price: 699, badge: "ART PRINT", photo: "assets/graphic-tee.jpg", style: "Boxy fit · lucky cat graphic" },
  { id: "logo-tee", name: "The 705 Club Tee", color: "Washed Black", price: 649, badge: "LIMITED PRINT", photo: "assets/logo-tee.jpg", style: "Relaxed fit · original chest graphic" }
];

const SIZES = ["S", "M", "L", "XL"];
const CART_KEY = "thread-supply-cart";
const formatPrice = amount => `₹${Number(amount).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter(item => PRODUCTS.some(product => product.id === item.id) && SIZES.includes(item.size) && Number.isInteger(item.quantity) && item.quantity > 0);
  } catch (error) {
    console.warn("Could not read the saved shopping bag.", error);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn("Could not save the shopping bag.", error);
  }
}

function productPhoto(product, className = "product-art") {
  return `<img class="${className}" src="${product.photo}" alt="${product.name}" loading="lazy" decoding="async">`;
}

function cartCount(cart = readCart()) {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function cartSubtotal(cart = readCart()) {
  return cart.reduce((total, item) => {
    const product = PRODUCTS.find(entry => entry.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const cart = readCart();
  document.querySelectorAll("[data-cart-count]").forEach(node => { node.textContent = cartCount(cart); });
  document.querySelectorAll(".add-checkbox").forEach(checkbox => {
    checkbox.checked = cart.some(item => item.id === checkbox.id.replace("add-", ""));
  });
  document.querySelectorAll("[data-cart-count]").forEach(node => node.classList.toggle("is-active", cart.length > 0));

  const itemsContainer = document.getElementById("cart-items");
  if (!itemsContainer) return;

  if (!cart.length) {
    itemsContainer.innerHTML = `<div class="empty-cart"><h3>Your bag's looking light.</h3><p>There's a fresh favorite waiting for you.</p><a class="button button-dark" href="#shop">Shop shirts <span aria-hidden="true">→</span></a></div>`;
  } else {
    itemsContainer.innerHTML = cart.map(item => {
      const product = PRODUCTS.find(entry => entry.id === item.id);
      return `<article class="cart-item">
        <div class="cart-item-art">${productPhoto(product)}</div>
        <div class="cart-item-info"><h3>${product.name}</h3><p>${product.color} · Size ${item.size}</p></div>
        <strong class="cart-item-price">${formatPrice(product.price * item.quantity)}</strong>
        <div class="item-actions">
          <div class="quantity-control" aria-label="Quantity for ${product.name}">
            <button type="button" data-quantity="-1" data-id="${product.id}" data-size="${item.size}" aria-label="Decrease ${product.name}, size ${item.size}, quantity">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity="1" data-id="${product.id}" data-size="${item.size}" aria-label="Increase ${product.name}, size ${item.size}, quantity">+</button>
          </div>
          <button type="button" class="remove-button" data-remove="${product.id}" data-size="${item.size}">Remove</button>
        </div>
      </article>`;
    }).join("");
  }

  const subtotal = cartSubtotal(cart);
  const shipping = subtotal === 0 || subtotal >= 1000 ? 0 : 99;
  document.getElementById("cart-subtotal").textContent = formatPrice(subtotal);
  document.getElementById("cart-shipping").textContent = subtotal === 0 ? "Calculated at checkout" : shipping === 0 ? "Free" : formatPrice(shipping);
  document.getElementById("cart-total").textContent = formatPrice(subtotal + shipping);
  const checkoutLink = document.querySelector(".checkout-link");
  if (checkoutLink) {
    checkoutLink.setAttribute("aria-disabled", cart.length ? "false" : "true");
    checkoutLink.classList.toggle("is-disabled", !cart.length);
  }
}

function addToCart(id, size) {
  const cart = readCart();
  const existing = cart.find(item => item.id === id && item.size === size);
  if (existing) existing.quantity += 1;
  else cart.push({ id, size, quantity: 1 });
  saveCart(cart);
  renderCart();
}

function changeQuantity(id, size, amount) {
  const cart = readCart();
  const item = cart.find(entry => entry.id === id && entry.size === size);
  if (!item) return;
  item.quantity += amount;
  saveCart(cart.filter(entry => entry.quantity > 0));
  renderCart();
}

function removeFromCart(id, size) {
  saveCart(readCart().filter(item => item.id !== id || item.size !== size));
  renderCart();
}

function flyToCart(button, product) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const from = button.getBoundingClientRect();
  const cart = document.querySelector(".header-cart");
  const cartBadge = document.querySelector(".cart-count");
  if (!cart || !cartBadge) return;
  const to = cartBadge.getBoundingClientRect();
  const flyer = document.createElement("div");
  flyer.className = "fly-thumbnail";
  flyer.setAttribute("aria-hidden", "true");
  flyer.innerHTML = `<img src="${product.photo}" alt="">`;
  document.body.appendChild(flyer);
  const startX = from.left + from.width / 2 - 28;
  const startY = from.top + from.height / 2 - 28;
  const deltaX = to.left + to.width / 2 - (startX + 28);
  const deltaY = to.top + to.height / 2 - (startY + 28);
  const arch = Math.min(-70, deltaY * 0.42 - 55);
  flyer.style.left = `${startX}px`;
  flyer.style.top = `${startY}px`;
  flyer.style.setProperty("--fly-x", `${deltaX}px`);
  flyer.style.setProperty("--fly-y", `${deltaY}px`);
  flyer.style.setProperty("--fly-mid-x", `${deltaX * 0.48}px`);
  flyer.style.setProperty("--fly-mid-y", `${arch}px`);
  flyer.style.setProperty("--fly-quarter-x", `${deltaX * 0.2}px`);
  flyer.style.setProperty("--fly-quarter-y", `${arch * 0.72}px`);
  flyer.style.setProperty("--fly-late-x", `${deltaX * 0.78}px`);
  flyer.style.setProperty("--fly-late-y", `${deltaY * 0.78 - 18}px`);
  cart.classList.remove("is-bouncing");
  flyer.addEventListener("animationend", () => {
    flyer.remove();
    void cart.offsetWidth;
    cart.classList.add("is-bouncing");
  }, { once: true });
  window.setTimeout(() => cart.classList.remove("is-bouncing"), 700);
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map(product => `<article class="product-card">
    <div class="product-visual">
      ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
      ${productPhoto(product)}
      <input class="add-checkbox visually-hidden" id="add-${product.id}" type="checkbox" aria-label="Mark ${product.name} as added">
      <label class="product-size-picker">Size
        <select data-shirt-size aria-label="Choose a size for ${product.name}">
          ${SIZES.map(size => `<option value="${size}"${size === "M" ? " selected" : ""}>${size}</option>`).join("")}
        </select>
      </label>
      <button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to bag"><span class="add-symbol">+</span><span class="add-label">Added ✓</span></button>
    </div>
    <div class="product-info"><h3 class="product-name">${product.name}</h3><p class="product-price">${formatPrice(product.price)}</p></div>
    <p class="product-detail">${product.color} &nbsp;·&nbsp; ${product.style}</p>
  </article>`).join("");
}

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (addButton) {
    const card = addButton.closest(".product-card");
    const size = card.querySelector("[data-shirt-size]").value;
    const checkbox = card.querySelector(".add-checkbox");
    const product = PRODUCTS.find(entry => entry.id === addButton.dataset.add);
    checkbox.checked = true;
    flyToCart(addButton, product);
    addToCart(addButton.dataset.add, size);
  }
  if (quantityButton) changeQuantity(quantityButton.dataset.id, quantityButton.dataset.size, Number(quantityButton.dataset.quantity));
  if (removeButton) removeFromCart(removeButton.dataset.remove, removeButton.dataset.size);
});

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
});

window.ThreadShop = { PRODUCTS, SIZES, readCart, saveCart, cartCount, cartSubtotal, formatPrice, productPhoto };
