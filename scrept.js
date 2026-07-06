/* ---------- MENU TAB SWITCHING ---------- */
const tabs = document.querySelectorAll('.menu-tab');
const panels = document.querySelectorAll('.menu-panel');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
    panels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    document.querySelector('.menu-panel[data-panel="' + tab.dataset.tab + '"]').classList.add('active');
  });
});

/* ---------- ORDER CART (+ / - QUANTITY) ---------- */



const PACKING_CHARGE = 15;
const PAYMENT_NUMBER = "9043998527"; // shown to customer as the payment/contact number

const cart = {}; // { "Aaloo Paratha": { price: 90, qty: 2 }, ... }

const cartBar = document.getElementById('cartBar');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const cartWhatsAppEl = document.getElementById('cartWhatsApp');

function updateCartUI() {
  let totalQty = 0;
  let totalPrice = 0;

  for (const name in cart) {
    totalQty += cart[name].qty;
    totalPrice += cart[name].qty * cart[name].price;
  }

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = "₹" + totalPrice;

  if (totalQty > 0) {
    cartBar.classList.add('is-visible');
  } else {
    cartBar.classList.remove('is-visible');
  }

  // Build the WhatsApp order message
  let lines = ["Hi, I'd like to order from Just Parathas:", ""];
  for (const name in cart) {
    const item = cart[name];
    if (item.qty > 0) {
      lines.push(item.qty + " x " + name + " - ₹" + (item.qty * item.price));
    }
  }
  lines.push("");
  lines.push("Subtotal: ₹" + totalPrice);
  lines.push("Packing charge: ₹" + PACKING_CHARGE);
  lines.push("Total: ₹" + (totalPrice + PACKING_CHARGE));
  lines.push("");
  lines.push("Please confirm my order.");
  lines.push("Payment / Contact number: " + PAYMENT_NUMBER);

  const message = lines.join("\n");
  cartWhatsAppEl.href = "https://wa.me/91" + PAYMENT_NUMBER + "?text=" + encodeURIComponent(message);
}

document.querySelectorAll('.menu-item').forEach(item => {
  const name = item.dataset.name;
  const price = parseFloat(item.dataset.price);
  const qtyEl = item.querySelector('.qty-count');
  const minusBtn = item.querySelector('.qty-btn.minus');
  const plusBtn = item.querySelector('.qty-btn.plus');

  if (!name || !price || !qtyEl) return;

  cart[name] = { price: price, qty: 0 };

  function setQty(newQty) {
    newQty = Math.max(0, newQty);
    cart[name].qty = newQty;
    qtyEl.textContent = newQty;
    item.classList.toggle('in-cart', newQty > 0);
    updateCartUI();
  }

  plusBtn.addEventListener('click', () => setQty(cart[name].qty + 1));
  minusBtn.addEventListener('click', () => setQty(cart[name].qty - 1));
});

updateCartUI();

