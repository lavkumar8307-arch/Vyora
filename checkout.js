document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkout-form");
  const paymentOptions = document.querySelectorAll('input[name="payment"]');
  const cardFields = document.getElementById("card-fields");
  const checkoutItems = document.getElementById("checkout-items");
  const successMessage = document.getElementById("order-success");

  function renderCheckoutSummary() {
    const cart = window.ThreadShop.readCart();
    checkoutItems.innerHTML = cart.length ? cart.map(item => {
      const product = window.ThreadShop.PRODUCTS.find(entry => entry.id === item.id);
      return `<article class="checkout-product">
        <div class="cart-item-art">${window.ThreadShop.productPhoto(product)}</div>
        <div class="cart-item-info"><h3>${product.name}</h3><p>${product.color} · Size ${item.size} · Qty ${item.quantity}</p></div>
        <strong>${window.ThreadShop.formatPrice(product.price * item.quantity)}</strong>
      </article>`;
    }).join("") : `<div class="empty-cart"><h3>Your bag is empty.</h3><p>Add a favorite shirt before checkout.</p><a class="button button-dark" href="index.html#shop">Shop shirts <span aria-hidden="true">→</span></a></div>`;

    const subtotal = window.ThreadShop.cartSubtotal(cart);
    const shipping = subtotal === 0 || subtotal >= 1000 ? 0 : 99;
    document.getElementById("checkout-subtotal").textContent = window.ThreadShop.formatPrice(subtotal);
    document.getElementById("checkout-shipping").textContent = shipping === 0 ? "Free" : window.ThreadShop.formatPrice(shipping);
    document.getElementById("checkout-total").textContent = window.ThreadShop.formatPrice(subtotal + shipping);
    form.querySelector('button[type="submit"]').disabled = cart.length === 0;
  }

  function updatePaymentFields() {
    const cardSelected = document.querySelector('input[name="payment"]:checked').value === "card";
    cardFields.hidden = !cardSelected;
    cardFields.querySelectorAll("input").forEach(input => { input.required = cardSelected; });
  }

  paymentOptions.forEach(option => option.addEventListener("change", updatePaymentFields));
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity() || !window.ThreadShop.readCart().length) return;
    window.ThreadShop.saveCart([]);
    renderCheckoutSummary();
    form.hidden = true;
    document.querySelector(".checkout-title").hidden = true;
    document.querySelector(".checkout-layout").hidden = true;
    successMessage.hidden = false;
  });

  renderCheckoutSummary();
  updatePaymentFields();
});
