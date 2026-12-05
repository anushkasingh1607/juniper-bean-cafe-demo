const items = [
  { id: 1, name: "Brown Sugar Latte", price: 210 },
  { id: 2, name: "Velvet Cappuccino", price: 180 },
  { id: 3, name: "Peach Iced Tea", price: 160 },
  { id: 4, name: "Butter Croissant", price: 145 },
  { id: 5, name: "Dark Chocolate Slice", price: 190 },
  { id: 6, name: "Garden Toast", price: 260 }
];

// For a real café, replace this with its WhatsApp number in international
// format: country code + number, digits only (no +, spaces or dashes).
// Leave blank in this fictional portfolio demo to open WhatsApp's contact picker.
const WHATSAPP_NUMBER = "";

const cart = {};
const $ = (selector) => document.querySelector(selector);

function toast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  setTimeout(() => $("#toast").classList.remove("show"), 2200);
}

document.querySelectorAll(".filters button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelectorAll("#products article").forEach((card) => {
      card.classList.toggle("hide", button.dataset.filter !== "all" && card.dataset.cat !== button.dataset.filter);
    });
  });
});

document.querySelectorAll(".add").forEach((button) => {
  button.addEventListener("click", () => {
    const id = Number(button.dataset.id);
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    toast("Added to your order");
  });
});

function getCartItems() {
  return items.filter((item) => cart[item.id] > 0);
}

function renderCart() {
  const selected = getCartItems();
  const quantity = selected.reduce((sum, item) => sum + cart[item.id], 0);
  const subtotal = selected.reduce((sum, item) => sum + item.price * cart[item.id], 0);

  $("#count").textContent = quantity;
  $("#cartItems").innerHTML = selected.length
    ? selected.map((item) => `
      <div class="item">
        <div><strong>${item.name}</strong><br><small>₹${item.price} each</small></div>
        <div class="qty">
          <button type="button" data-id="${item.id}" data-d="-1" aria-label="Remove one ${item.name}">−</button>
          ${cart[item.id]}
          <button type="button" data-id="${item.id}" data-d="1" aria-label="Add one ${item.name}">+</button>
        </div>
      </div>`).join("")
    : "<p>Your basket is taking a little break.</p>";

  $("#total").textContent = `₹${subtotal}`;
  $("#checkout").disabled = selected.length === 0;
  $("#checkout").style.opacity = selected.length === 0 ? ".55" : "1";
}

$("#cartItems").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  const id = Number(button.dataset.id);
  cart[id] += Number(button.dataset.d);
  if (cart[id] <= 0) delete cart[id];
  renderCart();
});

function openCart() {
  $("#cart").classList.add("open");
  $("#shade").classList.add("show");
}
function closeCart() {
  $("#cart").classList.remove("open");
  $("#shade").classList.remove("show");
}

$("#openCart").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#shade").addEventListener("click", closeCart);

$("#checkout").addEventListener("click", () => {
  const selected = getCartItems();
  if (!selected.length) {
    toast("Add something to your order first");
    return;
  }

  const customerName = window.prompt("What's your name?");
  if (customerName === null) return;
  if (!customerName.trim()) {
    toast("Please enter your name to continue");
    return;
  }

  const orderNote = window.prompt("Any special request? (Optional)") || "";
  const subtotal = selected.reduce((sum, item) => sum + item.price * cart[item.id], 0);
  const orderLines = selected.map((item) => `• ${item.name} × ${cart[item.id]} — ₹${item.price * cart[item.id]}`);
  const message = [
    "Hello Juniper & Bean! I'd like to place an order.",
    "",
    `Name: ${customerName.trim()}`,
    ...orderLines,
    "",
    `Subtotal: ₹${subtotal}`,
    orderNote.trim() ? `Special request: ${orderNote.trim()}` : "",
    "",
    "Please confirm availability and the final amount. Thank you!"
  ].filter(Boolean).join("\n");

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
    : `https://wa.me/?text=${encodedMessage}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  toast(WHATSAPP_NUMBER
    ? "Your order message is ready in WhatsApp"
    : "Choose a WhatsApp contact to preview the order");
});

$("#menuToggle").addEventListener("click", () => $("#navLinks").classList.toggle("open"));
document.querySelectorAll("#navLinks a").forEach((link) => {
  link.addEventListener("click", () => $("#navLinks").classList.remove("open"));
});

$("#contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Hello Juniper & Bean! I have an enquiry.",
    "",
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    `Message: ${data.get("message")}`
  ].join("\n");
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
    : `https://wa.me/?text=${encodedMessage}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  $("#formNote").textContent = "Your enquiry message is ready in WhatsApp. Send it there to complete the enquiry.";
});

renderCart();
