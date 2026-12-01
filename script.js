// Senarai Produk Baker Kampung (Boleh diubah ikut katalog WhatsApp sebenar)
const products = [
  {
    id: 1,
    name: "Cheesetart",
    category: "cheesetart",
    price: 18.00,
    desc: "Cheesetart gebu dengan kulit tart rangup dan inti krim keju penuh pelbagai perisa.",
    image: "images/cheesetart.jpeg"
  },
  {
    id: 2,
    name: "Giant Cheesetart",
    category: "cheesetart",
    price:  55.00,
    desc: "Cheesetart saiz besar sesuai untuk sambutan hari lahir, hantaran, atau majlis istimewa.",
    image: "images/giant-cheesetart.jpeg"
  },
  {
    id: 3,
    name: "Brownies",
    category: "brownies",
    price:  38.00,
    desc: "Fudgy brownies coklat gelap yang kaya rasa coklat, lembut di dalam dan berkilat di luar.",
    image: "images/brownies.jpeg"
  },
  {
    id: 4,
    name: "Brownies Cookies",
    category: "brownies",
    price:  11.00,
    desc: "Biskut brownies rangup penuh rasa coklat premium, sesuai untuk kudapan setiap masa.",
    image: "images/brownies-cookies.jpeg"
  },
  {
    id: 5,
    name: "Tiramisu",
    category: "special",
    price:  12.00,
    desc: "Lapisan biskut ladyfinger aroma kopi bersama krim mascarpone lembut dan serbuk koko.",
    image: "images/tiramisu.jpeg"
  },
  {
    id: 6,
    name: "Lain (As Request)",
    category: "special",
    price:  18.00,
    desc: "Tempahan khas mengikut permintaan anda. Sila nyatakan jenis dessert & butiran di ruangan Nota semasa checkout.",
    image: "images/custom-request.jpeg"
  }
];

let cart = [];

// Contoh data order sedia ada supaya pelanggan boleh terus test fungsi Track Order
const defaultOrders = [
  {
    id: "BK-1001",
    customerName: "Siti Aminah",
    phone: "012-3456789",
    method: "Delivery",
    deliveryDate: "2026-12-03",
    deliveryTime: "Petang (2pm - 6pm)",
    address: "Cyberjaya, Selangor",
    note: "Tulis Selamat Hari Lahir",
    items: [{ name: "Burnt Cheesecake Classic", qty: 1, price: 55.00 }],
    total: 55.00,
    status: "Sedang Dibakar",
    createdAt: "01 Dis 2026"
  }
];

// Inisialisasi data dalam localStorage
function getOrders() {
  const stored = localStorage.getItem("bakerKampungOrders");
  if (!stored) {
    localStorage.setItem("bakerKampungOrders", JSON.stringify(defaultOrders));
    return defaultOrders;
  }
  return JSON.parse(stored);
}

function saveOrders(orders) {
  localStorage.setItem("bakerKampungOrders", JSON.stringify(orders));
}

// Papar Menu Produk
function renderMenu(filter = "all") {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;

  const filtered = filter === "all"
    ? products
    : products.filter(p => p.category === filter);

  grid.innerHTML = filtered.map(item => `
    <div class="dessert-card">
      <div>
        <div class="dessert-img-wrap">
          <img src="${item.image}" alt="${item.name}" />
        </div>
        <div class="dessert-body">
          <div class="dessert-header">
            <h3>${item.name}</h3>
            <span class="dessert-price">RM ${item.price.toFixed(2)}</span>
          </div>
          <p class="dessert-desc">${item.desc}</p>
        </div>
      </div>
      <div class="dessert-footer">
        <button type="button" onclick="addToCart(${item.id})" class="dessert-btn">
          + Tambah Ke Troli
        </button>
      </div>
    </div>
  `).join("");
}

// Penapis Kategori
function filterMenu(category) {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.remove("bg-[#3E2723]", "text-white");
    btn.classList.add("bg-[#EFE8DF]", "text-[#5C4D44]");
  });
  event.target.classList.remove("bg-[#EFE8DF]", "text-[#5C4D44]");
  event.target.classList.add("bg-[#3E2723]", "text-white");
  renderMenu(category);
}

// Fungsi Troli
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(c => c.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  toggleCart(true);
}

function changeQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== productId);
  }
  updateCartUI();
}

function updateCartUI() {
  const badge = document.getElementById("cart-badge");
  const itemsContainer = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

  badge.textContent = totalQty;
  totalEl.textContent = `RM ${totalPrice.toFixed(2)}`;

  if (cart.length === 0) {
    itemsContainer.innerHTML = `<p class="text-sm text-[#8C7D74] text-center py-6">Troli anda masih kosong. Pilih dessert di menu!</p>`;
    return;
  }

  itemsContainer.innerHTML = cart.map(item => `
    <div class="flex items-center justify-between bg-white p-3 rounded-xl border border-[#E8DFD5]">
      <div>
        <p class="text-sm font-semibold">${item.name}</p>
        <p class="text-xs text-[#A46B39]">RM ${(item.price * item.qty).toFixed(2)}</p>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="changeQty(${item.id}, -1)" class="w-6 h-6 rounded-full bg-[#EFE8DF] text-xs font-bold">-</button>
        <span class="text-xs font-semibold w-4 text-center">${item.qty}</span>
        <button onclick="changeQty(${item.id}, 1)" class="w-6 h-6 rounded-full bg-[#EFE8DF] text-xs font-bold">+</button>
      </div>
    </div>
  `).join("");
}

function toggleCart(forceOpen = null) {
  const drawer = document.getElementById("cart-drawer");
  if (forceOpen === true) {
    drawer.classList.remove("hidden");
  } else {
    drawer.classList.toggle("hidden");
  }
}

// Hantar Order & Jana ID Tracking
function submitOrder(e) {
  e.preventDefault();
  if (cart.length === 0) {
    alert("Sila pilih sekurang-kurangnya satu dessert ke dalam troli.");
    return;
  }

  const name = document.getElementById("cust-name").value.trim();
  const phone = document.getElementById("cust-phone").value.trim();
  const method = document.getElementById("delivery-method").value;
  const deliveryDate = document.getElementById("delivery-date").value;
  const deliveryTime = document.getElementById("delivery-time").value;
  const address = document.getElementById("cust-address").value.trim();
  const note = document.getElementById("cust-note").value.trim() || "-";
  const waNumber = document.getElementById("wa-target").value;

  const orderId = "BK-" + Math.floor(1000 + Math.random() * 9000);
  const total = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

  const newOrder = {
    id: orderId,
    customerName: name,
    phone,
    method,
    deliveryDate,
    deliveryTime,
    address,
    note,
    items: [...cart],
    total,
    status: "Order Diterima",
    createdAt: new Date().toLocaleDateString("ms-MY")
  };

  // Simpan order ke dalam sistem tracking
  const orders = getOrders();
  orders.unshift(newOrder);
  saveOrders(orders);

  // Bina mesej WhatsApp automatik
  const itemLines = cart.map(i => `• ${i.name} (x${i.qty}) - RM ${(i.price * i.qty).toFixed(2)}`).join("\n");
  const waText = `Assalamualaikum Baker Kampung! Saya ingin membuat tempahan:\n\n` +
    `*ID Order:* ${orderId}\n` +
    `*Nama:* ${name}\n` +
    `*No. Tel:* ${phone}\n` +
    `*Kaedah:* ${method}\n` +
    `*Tarikh & Masa:* ${deliveryDate} (${deliveryTime})\n` +
    `*Alamat:* ${address}\n` +
    `*Nota:* ${note}\n\n` +
    `*Senarai Tempahan:*\n${itemLines}\n\n` +
    `*Jumlah:* RM ${total.toFixed(2)}\n` +
    `Status: Order Diterima`;

  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`;

  // Papar modal resit
  document.getElementById("receipt-id").textContent = orderId;
  document.getElementById("receipt-date").textContent = `Tarikh ${method}: ${deliveryDate} • ${deliveryTime}`;
  document.getElementById("wa-send-btn").href = waUrl;
  document.getElementById("track-input").value = orderId;

  // Reset troli
  cart = [];
  updateCartUI();
  toggleCart();
  document.getElementById("checkout-form").reset();
  document.getElementById("receipt-modal").classList.remove("hidden");
}

function closeReceiptModal() {
  document.getElementById("receipt-modal").classList.add("hidden");
  document.getElementById("tracking").scrollIntoView({ behavior: "smooth" });
  trackOrder();
}

// Sistem Semak Status Order (Tracking)
function trackOrder() {
  const inputId = document.getElementById("track-input").value.trim().toUpperCase();
  const resultBox = document.getElementById("tracking-result");
  const orders = getOrders();
  const order = orders.find(o => o.id === inputId);

  resultBox.classList.remove("hidden");

  if (!order) {
    resultBox.innerHTML = `
      <div class="p-4 rounded-2xl bg-red-50 border border-red-200 text-center text-sm text-red-700">
        ID Order <strong>${inputId || "-"}</strong> tidak dijumpai. Sila semak semula nombor ID anda.
      </div>
    `;
    return;
  }

  const steps = ["Order Diterima", "Sedang Dibakar", "Sedia Untuk Delivery", "Selesai"];
  const currentIdx = steps.indexOf(order.status);

  const progressHTML = steps.map((step, idx) => {
    const active = idx <= currentIdx;
    return `
      <div class="flex-1 text-center">
        <div class="mx-auto w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${active ? 'bg-[#3E2723] text-white' : 'bg-[#EFE8DF] text-[#8C7D74]'}">
          ${idx + 1}
        </div>
        <p class="text-[11px] mt-1.5 font-medium ${active ? 'text-[#2C2420]' : 'text-[#8C7D74]'}">${step}</p>
      </div>
    `;
  }).join("");

  resultBox.innerHTML = `
    <div class="p-6 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD5] space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8DFD5] pb-3">
        <div>
          <span class="text-xs text-[#66564C]">ID Order:</span>
          <span class="font-mono font-bold text-base ml-1">${order.id}</span>
          <p class="text-xs text-[#5C4D44] mt-0.5">Pelanggan: <strong>${order.customerName}</strong></p>
        </div>
        <div class="text-right">
          <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#3E2723] text-white">
            ${order.status}
          </span>
          <p class="text-xs text-[#A46B39] font-medium mt-1">${order.method}: ${order.deliveryDate} (${order.deliveryTime})</p>
        </div>
      </div>

      <!-- Progress Stepper -->
      <div class="flex items-start justify-between gap-2 pt-1">
        ${progressHTML}
      </div>

      <div class="text-xs text-[#5C4D44] bg-white p-3.5 rounded-xl border border-[#E8DFD5]">
        <p class="font-semibold mb-1">Ringkasan Tempahan:</p>
        <ul class="list-disc list-inside space-y-0.5">
          ${order.items.map(i => `<li>${i.name} (x${i.qty})</li>`).join("")}
        </ul>
        <p class="mt-2 pt-2 border-t border-[#E8DFD5] font-semibold">Jumlah: RM ${order.total.toFixed(2)}</p>
      </div>
    </div>
  `;
}

// Panel Seller untuk kemas kini status order
function toggleAdminModal() {
  const modal = document.getElementById("admin-modal");
  modal.classList.toggle("hidden");
  if (!modal.classList.contains("hidden")) {
    renderAdminOrders();
  }
}

function renderAdminOrders() {
  const list = document.getElementById("admin-orders-list");
  const orders = getOrders();
  const statuses = ["Order Diterima", "Sedang Dibakar", "Sedia Untuk Delivery", "Selesai"];

  list.innerHTML = orders.map(o => `
    <div class="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <p class="font-mono font-bold text-sm">${o.id} — ${o.customerName} (${o.phone})</p>
        <p class="text-xs text-[#A46B39] font-medium">${o.method}: ${o.deliveryDate} • ${o.deliveryTime}</p>
        <p class="text-xs text-[#66564C] mt-1">${o.items.map(i => `${i.name} x${i.qty}`).join(", ")} (RM ${o.total.toFixed(2)})</p>
      </div>
      <div>
        <select onchange="updateOrderStatus('${o.id}', this.value)" class="px-3 py-2 rounded-xl border border-[#D5C7B8] bg-white text-xs font-semibold">
          ${statuses.map(s => `<option value="${s}" ${o.status === s ? "selected" : ""}>${s}</option>`).join("")}
        </select>
      </div>
    </div>
  `).join("");
}

function updateOrderStatus(orderId, newStatus) {
  const orders = getOrders();
  const target = orders.find(o => o.id === orderId);
  if (target) {
    target.status = newStatus;
    saveOrders(orders);
    if (document.getElementById("track-input").value.trim().toUpperCase() === orderId) {
      trackOrder();
    }
  }
}

// Tetapkan tarikh minimum delivery kepada hari ini & muat menu
document.addEventListener("DOMContentLoaded", () => {
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("delivery-date").setAttribute("min", today);
  renderMenu();
  updateCartUI();
});