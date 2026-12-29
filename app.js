const PRODUCTS = [
  { id: "boxy-oxford", name: "The Boxy Oxford", color: "Ivory / Sky", price: 78, badge: "BESTSELLER", photo: "assets/oxford-shirt.jpg", style: "Boxy fit · relaxed shoulder" },
  { id: "linen-box-shirt", name: "The Indigo Heart-Print Shirt", color: "Indigo / Ivory", price: 88, badge: "AESTHETIC PRINT", photo: "assets/linen-shirt.jpg", style: "Mini heart print · relaxed boxy fit" },
  { id: "stripe-box-shirt", name: "The Stripe Theory Box Shirt", color: "Ink / Chalk", price: 82, badge: "STRIPE DROP", photo: "assets/stripe-shirt.jpg", style: "Boxy cut · directional stripe" },
  { id: "botanical-shirt", name: "The Botanical Print Shirt", color: "Navy / Apricot", price: 92, badge: "PRINTED FAVORITE", photo: "assets/floral-buttonup-flat.jpg", style: "Relaxed boxy fit · embroidered florals" },
  { id: "plaid-flannel", name: "The Boxy Plaid Flannel", color: "Forest / Oat", price: 84, badge: "SOFT FLANNEL", photo: "assets/flannel-shirt.jpg", style: "Brushed plaid · roomy overshirt fit" },
  { id: "color-pop-shirt", name: "The Color Pop Print Shirt", color: "Mixed Prints", price: 96, badge: "FRESH PRINT", photo: "assets/printed-shirts-rack.jpg", style: "Colorful prints · easy drape" },
  { id: "plain-blue-shirt", name: "The Everyday Blue Shirt", color: "Powder Blue", price: 68, badge: "DAILY ESSENTIAL", photo: "assets/plain-blue-shirt.jpg", style: "Clean and simple · regular fit" },
  { id: "plain-white-shirt", name: "The Plain White Shirt", color: "Soft White", price: 64, badge: "", photo: "assets/plain-white-shirt.jpg", style: "Crisp cotton · goes with everything" },
  { id: "graphic-tee", name: "The Lucky Cat Boxy Tee", color: "Natural / Cobalt", price: 48, badge: "ART PRINT", photo: "assets/graphic-tee.jpg", style: "Boxy fit · lucky cat graphic" },
  { id: "logo-tee", name: "The 705 Club Tee", color: "Washed Black", price: 46, badge: "LIMITED PRINT", photo: "assets/logo-tee.jpg", style: "Relaxed fit · original chest graphic" }
];

const SIZES = ["S", "M", "L", "XL"];
const CART_KEY = "thread-supply-cart";
const formatPrice = amount => `$${amount.toFixed(2)}`;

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
  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 8;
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

function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map(product => `<article class="product-card">
    <div class="product-visual">
      ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
      ${productPhoto(product)}
      <label class="product-size-picker">Size
        <select data-shirt-size aria-label="Choose a size for ${product.name}">
          ${SIZES.map(size => `<option value="${size}"${size === "M" ? " selected" : ""}>${size}</option>`).join("")}
        </select>
      </label>
      <button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to bag">+</button>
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
    const size = addButton.closest(".product-card").querySelector("[data-shirt-size]").value;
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
