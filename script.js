// ─────────────────────────────────
// SESSION 1 — Variables & template literals
// SESSION 4 — Arrays and objects
// ─────────────────────────────────

// Each menu item is an object with simple properties
// Image property contains the path to the image in images folder
const item0  = { name: "🍩 Chocolate Dream",        category: "Donuts",  price: 60,  image: "images/chocolate.jpg.png", desc: "دونات بالشيكولاته" };
const item1  = { name: "🍩 Caramel Crunch",      category: "Donuts",  price: 50, image: "images/caramel copy.jpg", desc: "دونات بالكراميل" };
const item2  = { name: "🍓 Strawberry Bliss",         category: "Donuts",  price: 55, image: "images/strawbary.jpg", desc: "دونات بالفراوله" };
const item3  = { name: "🍩Glazed Donut",         category: "Donuts",  price: 50, image: "images/doona.jpg", desc: "دونات بالسكر اللامع" };
const item4  = { name: "🍫 Chocolate Cheesecake",    category: "Cheesecake",     price: 100, image: "images/cheesecakechoco.jpg", desc: "تشيز كيك مغطى بالشيكولاته" };
const item5  = { name: "🍪 Lotus Cheesecake",   category: "Cheesecake",     price: 90, image: "images/cheesecakelot.jpg", desc: "تشيز كيك مغطى باللوتس" };
const item6 = { name: "🍓 Strawberry Cheesecake",      category: "Cheesecake",     price: 85, image: "images/cheesecake.jpg", desc: "تشيز كيك مغطى بالفراوله" };
const item7 = { name: "🥭Mango Cheesecake",      category: "Cheesecake",     price: 90, image: "images/mango.jpg", desc: "تشيز كيك مغطى بالمانجو" };
const item8= { name: "🍋Lemon Cheesecake",      category: "Cheesecake",     price: 85, image: "images/lemon.jpg", desc: "تشيز كيك مغطى بالليمون" };
const item9 = { name: "🍫 Chocolate Waffle",       category: "Waffles",    price: 120,  image: "images/waffleschoco.jpg", desc: "وافلز ب صوص الشيكولاته" };
const item10  = { name: "🍓 Strawberry Waffle", category: "Waffles",    price: 100,  image: "images/waffles.jpg", desc: "وافلز ب قطع الفراوله" };
const item11 = { name: "🍪 Lotus Waffle",      category: "Waffles",    price: 110,  image: "images/waffleslot.jpg", desc: "وافلز ب صوص اللوتس" };
const item12 = { name: "🍦 Whipped Cream",              category: "Extras",  price: 20, image: "images/whipped.jpg", desc: "اضافة كريمه" };
const item13= { name: "🍨 Extra Ice Cream",   category: "Extras",  price: 30,  image: "images/ice cream.jpg", desc: "اضافة ايس كريم" };
const item14= { name: "🥜Crunchy Caramelized Nuts",   category: "Extras",  price: 40,  image: "images/crunsh.jpg", desc: "اضافة مكسرات" };
const menuItems = [item0, item1, item2, item3, item4, item5, item6, item7, item8, item9, item10, item11, item12, item13, item14];
let total = 0;
let itemCount = 0;
let currentFilter = "all";
let cart = [];
const categoryLabels = {
  Donuts: "Donuts",
  Cheesecake: "Cheesecake",
  Waffles: "Waffles",
  Extras: "Extras"
};

function showMenu(filter) {
  let menuCards = "";
  for (let i = 0; i < menuItems.length; i++) {
    const item = menuItems[i];
    if (filter === "all" || item.category === filter) {
      menuCards += `
        <article class="card">
          <div class="card-icon">
            <img src="${encodeURI(item.image)}" alt="${item.name}" loading="lazy" />
          </div>
          <div class="card-body">
            <div class="card-category">${categoryLabels[item.category]}</div>
            <div class="card-name">${item.name}</div>
            <div class="card-desc">${item.desc}</div>
            <div class="card-bottom">
              <span class="card-price">${item.price} جنيه</span>
              <button class="add-btn" id="add-${i}">إضافة +</button>
            </div>
          </div>
        </article>`;
    }
  }
  document.getElementById("menu-grid").innerHTML = menuCards;
  for (let i = 0; i < menuItems.length; i++) {
    const button = document.getElementById("add-" + i);
    if (button) button.addEventListener("click", () => addItem(i));
  }
}

function addItem(index) {
  const item = menuItems[index];
  let found = false;
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].index === index) { cart[i].qty++; found = true; break; }
  }
  if (!found) cart.push({ index, name: item.name, price: item.price, image: item.image, qty: 1 });
  total += item.price;
  itemCount++;
  updateCart();
  document.getElementById("message").textContent = "";
}

function removeItem(index) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].index === index) {
      total -= cart[i].price;
      itemCount--;
      cart[i].qty--;
      if (cart[i].qty === 0) cart.splice(i, 1);
      break;
    }
  }
  updateCart();
}

function updateCart() {
  const orderList = document.getElementById("order-list");
  if (cart.length === 0) {
    orderList.innerHTML = "<p class=\"empty-msg\">لم تتم إضافة أي شئ بعد.</p>";
    document.getElementById("place-btn").disabled = true;
  } else {
    let rows = '';
    for (let i = 0; i < cart.length; i++) {
      const entry = cart[i];
      rows += `
        <div class="cart-row">
          <div class="cart-icon"><img src="${encodeURI(entry.image)}" alt="${entry.name}" /></div>
          <span class="cart-name">${entry.name}</span>
          <div class="cart-controls">
            <button class="qty-btn" id="remove-${entry.index}">−</button>
            <span class="cart-qty">${entry.qty}</span>
            <button class="qty-btn" id="readd-${entry.index}">+</button>
          </div>
          <span class="cart-line-price">${entry.price * entry.qty} جنيه</span>
        </div>`;
    }
    orderList.innerHTML = rows;
    document.getElementById("place-btn").disabled = false;
    for (let i = 0; i < cart.length; i++) {
      const idx = cart[i].index;
      document.getElementById("remove-" + idx).addEventListener("click", () => removeItem(idx));
      document.getElementById("readd-" + idx).addEventListener("click", () => addItem(idx));
    }
  }
  document.getElementById("total-amount").textContent = total + " جنيه";
}

function setFilter(filter, label, activeButtonId) {
  currentFilter = filter;

  document.getElementById("section-label").textContent = label;

  ["btn-all", "btn-Donuts", "btn-Cheesecake", "btn-Waffles", "btn-Extras"]
    .forEach(id => {
      document.getElementById(id).classList.remove("active");
    });

  document.getElementById(activeButtonId).classList.add("active");

  showMenu(filter);
}

document.getElementById("btn-all").addEventListener("click", () => {
  setFilter("all", "All Items", "btn-all");
});

document.getElementById("btn-Donuts").addEventListener("click", () => {
  setFilter("Donuts", "Donuts", "btn-Donuts");
});

document.getElementById("btn-Cheesecake").addEventListener("click", () => {
  setFilter("Cheesecake", "Cheesecake", "btn-Cheesecake");
});

document.getElementById("btn-Waffles").addEventListener("click", () => {
  setFilter("Waffles", "Waffles", "btn-Waffles");
});

document.getElementById("btn-Extras").addEventListener("click", () => {
  setFilter("Extras", "Extras", "btn-Extras");
});
document.getElementById("place-btn").addEventListener("click", () => {
  if (itemCount > 0) {
    document.getElementById("message").textContent = "✓ تم تأكيد الطلب! الإجمالي: " + total + " جنيه";
    cart = []; total = 0; itemCount = 0; updateCart();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Enter" && itemCount > 0) document.getElementById("place-btn").click();
});

showMenu("all");