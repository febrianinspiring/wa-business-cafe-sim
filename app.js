/* ==========================================================================
   Simulasi WhatsApp Business — Kopi Teduh Cafe (100% Halal, Tanpa Aurat)
   Interactive Customer & Business Admin Simulation
   ========================================================================== */

const STORAGE_KEY = "wa_biz_kopi_teduh_v1";

// Crisp, appetizing inline SVG illustrations (coffee, tea, pastries — zero human/aurat imagery)
const PRODUCT_SVGS = {
  kopiAren: `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
    <rect x="18" y="18" width="28" height="36" rx="5" fill="#e6ccb2" stroke="#6f4e37" stroke-width="2.2"/>
    <path d="M18 35h28v14a5 5 0 0 1-5 5H23a5 5 0 0 1-5-5V35z" fill="#8d5524"/>
    <path d="M18 44h28v5a5 5 0 0 1-5 5H23a5 5 0 0 1-5-5v-5z" fill="#4e2a14"/>
    <rect x="15" y="14" width="34" height="6" rx="3" fill="#ffffff" stroke="#6f4e37" stroke-width="2"/>
    <path d="M35 14l4-9" stroke="#008069" stroke-width="3" stroke-linecap="round"/>
    <rect x="23" y="24" width="7" height="7" rx="1.5" fill="#fff" opacity="0.75"/>
    <rect x="33" y="26" width="7" height="7" rx="1.5" fill="#fff" opacity="0.65"/>
  </svg>`,
  matcha: `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
    <rect x="18" y="18" width="28" height="36" rx="5" fill="#f5f5f0" stroke="#2d6a4f" stroke-width="2.2"/>
    <path d="M18 30h28v19a5 5 0 0 1-5 5H23a5 5 0 0 1-5-5V30z" fill="#74c69d"/>
    <path d="M18 42h28v7a5 5 0 0 1-5 5H23a5 5 0 0 1-5-5v-7z" fill="#40916c"/>
    <rect x="15" y="14" width="34" height="6" rx="3" fill="#ffffff" stroke="#2d6a4f" stroke-width="2"/>
    <path d="M30 14l-3-9" stroke="#2d6a4f" stroke-width="3" stroke-linecap="round"/>
    <circle cx="27" cy="24" r="3" fill="#d8f3dc"/>
    <circle cx="37" cy="25" r="2.5" fill="#d8f3dc"/>
  </svg>`,
  americano: `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
    <path d="M14 24h28v16a12 12 0 0 1-12 12h-4a12 12 0 0 1-12-12V24z" fill="#3e2723" stroke="#261613" stroke-width="2.2"/>
    <path d="M42 28h6a5 5 0 0 1 0 10h-6" fill="none" stroke="#3e2723" stroke-width="3.2" stroke-linecap="round"/>
    <ellipse cx="28" cy="24" rx="14" ry="3.5" fill="#6f4e37"/>
    <path d="M22 17c0-3 3-3 3-6M29 16c0-3 3-3 3-6M35 17c0-3 3-3 3-6" fill="none" stroke="#a1887f" stroke-width="2" stroke-linecap="round"/>
    <rect x="12" y="52" width="34" height="4" rx="2" fill="#bcaaa4"/>
  </svg>`,
  cokelat: `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
    <rect x="18" y="18" width="28" height="36" rx="5" fill="#6d4c41" stroke="#3e2723" stroke-width="2.2"/>
    <path d="M18 18c4 5 8-3 14 2s10-4 14 0v6H18v-6z" fill="#f5ebe0"/>
    <circle cx="32" cy="14" r="6" fill="#fff8f0" stroke="#6d4c41" stroke-width="1.8"/>
    <path d="M36 10l4-5" stroke="#8d5524" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,
  croissant: `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
    <path d="M12 42c4-14 14-20 20-20s16 6 20 20c-6 4-14 5-20 5s-14-1-20-5z" fill="#e09f3e" stroke="#9e5a16" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M22 25c2 7 2 14 0 20M32 22v25M42 25c-2 7-2 14 0 20" stroke="#9e5a16" stroke-width="2" stroke-linecap="round"/>
    <path d="M16 39c6-2 26-2 32 0" stroke="#ffd166" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
  </svg>`,
  brownies: `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
    <polygon points="12,32 32,20 52,32 32,44" fill="#5d4037" stroke="#3e2723" stroke-width="2"/>
    <polygon points="12,32 32,44 32,54 12,42" fill="#3e2723" stroke="#261613" stroke-width="2"/>
    <polygon points="52,32 32,44 32,54 52,42" fill="#4e342e" stroke="#261613" stroke-width="2"/>
    <circle cx="28" cy="31" r="2.2" fill="#d7ccc8"/>
    <circle cx="37" cy="33" r="2.2" fill="#d7ccc8"/>
    <circle cx="32" cy="27" r="1.8" fill="#d7ccc8"/>
  </svg>`,
  paket: `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
    <rect x="10" y="22" width="19" height="28" rx="4" fill="#c69c6d" stroke="#5d4037" stroke-width="2"/>
    <rect x="8" y="18" width="23" height="5" rx="2" fill="#ffffff" stroke="#5d4037" stroke-width="1.8"/>
    <rect x="35" y="22" width="19" height="28" rx="4" fill="#74c69d" stroke="#2d6a4f" stroke-width="2"/>
    <rect x="33" y="18" width="23" height="5" rx="2" fill="#ffffff" stroke="#2d6a4f" stroke-width="1.8"/>
    <path d="M22 48c4-7 16-7 20 0H22z" fill="#e09f3e" stroke="#9e5a16" stroke-width="2"/>
  </svg>`,
  rotiBakar: `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
    <rect x="14" y="18" width="36" height="32" rx="8" fill="#f4d58d" stroke="#8d5524" stroke-width="2.4"/>
    <rect x="19" y="23" width="26" height="22" rx="4" fill="#fff3d6"/>
    <path d="M22 30l20 10M22 38l16-12" stroke="#b07d3b" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
  </svg>`
};

const CAFE_LOGO_SVG = `<svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">
  <rect width="44" height="44" rx="22" fill="#008069"/>
  <path d="M12 18h15v10a6.5 6.5 0 0 1-6.5 6.5h-2A6.5 6.5 0 0 1 12 28V18z" fill="#ffffff"/>
  <path d="M27 20h3.5a3.2 3.2 0 0 1 0 6.4H27" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M16.5 13c0-1.6 1.6-2 1.6-3.6M21.5 13c0-1.6 1.6-2 1.6-3.6" fill="none" stroke="#a7f3d0" stroke-width="2" stroke-linecap="round"/>
</svg>`;

const LABEL_META = {
  new: { text: "Pesanan Baru", cls: "new" },
  pending: { text: "Menunggu Bayar", cls: "pending" },
  paid: { text: "Sudah Dibayar", cls: "paid" },
  vip: { text: "Pelanggan Tetap", cls: "vip" }
};

const QUICK_REPLIES_ADMIN = [
  { cmd: "/halo", text: "Assalamualaikum Kak! Selamat datang di Kopi Teduh Cafe. Ada menu kopi atau pastry yang ingin dipesan hari ini?" },
  { cmd: "/menu", text: "Silakan lihat menu lengkap & harga terbaru kami di tombol Katalog (ikon toko di pojok kanan atas) ya Kak. Semua bahan 100% Halal." },
  { cmd: "/bayar", text: "Untuk pembayaran bisa melalui QRIS Kopi Teduh Cafe atau Transfer BSI 7123-4567-89 a.n. Kopi Teduh Cafe. Jika sudah transfer, mohon konfirmasi ya Kak." },
  { cmd: "/siap", text: "Alhamdulillah, pesanan Kakak sudah selesai diracik barista kami dan siap diambil di kasir / diantar kurir. Terima kasih sudah memesan!" },
  { cmd: "/lokasi", text: "Kopi Teduh Cafe berlokasi di Jl. Melati Raya No. 28, Bandung (seberang Taman Melati). Buka setiap hari pukul 08.00 – 22.00 WIB. Tersedia mushola & Wi-Fi kencang." },
  { cmd: "/terimakasih", text: "Jazakallahu khairan / Terima kasih banyak sudah mampir ke Kopi Teduh Cafe, Kak! Ditunggu kunjungan berikutnya." }
];

const CUSTOMER_CHIPS = [
  { label: "Lihat Katalog Menu", action: "open_catalog" },
  { label: "Promo Hari Ini", text: "Ada promo apa hari ini?" },
  { label: "Jam Buka & Lokasi", text: "Jam buka dan lokasinya di mana ya?" },
  { label: "Apakah 100% Halal?", text: "Apakah semua menunya halal?" },
  { label: "Cara Pesan", text: "Bagaimana cara pesan lewat WhatsApp?" }
];

function formatRupiah(num) {
  return "Rp" + num.toLocaleString("id-ID");
}

function nowTime() {
  const d = new Date();
  return d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}

function createInitialState() {
  return {
    mode: "customer", // 'customer' | 'admin'
    activeChatId: "chat_user",
    labelFilter: "all",
    searchQuery: "",
    orderSeq: 1043,
    cart: {}, // { productId: qty }
    business: {
      name: "Kopi Teduh Cafe",
      tagline: "Kedai Kopi & Pastry • 100% Halal",
      phone: "+62 812-3456-7890",
      address: "Jl. Melati Raya No. 28, Bandung",
      hours: "Setiap Hari, 08.00 – 22.00 WIB",
      facilities: "Mushola nyaman, Wi-Fi cepat, Area non-smoking & outdoor teduh",
      greetingEnabled: true,
      greetingText: "Assalamualaikum! Selamat datang di *Kopi Teduh Cafe* (100% Halal).\n\nSilakan klik ikon *Katalog* di kanan atas untuk melihat menu & pesan langsung, atau ketik: *menu*, *promo*, *lokasi*, atau *cara pesan*.",
      awayEnabled: false,
      awayText: "Assalamualaikum Kak, saat ini Kopi Teduh Cafe sedang di luar jam operasional (Buka kembali pukul 08.00 WIB). Pesan Kakak tetap kami catat dan akan segera dibalas saat buka."
    },
    stats: {
      totalOrders: 14,
      revenue: 985000,
      avgResponse: "< 1 mnt"
    },
    products: [
      { id: "p1", name: "Es Kopi Susu Gula Aren", category: "Kopi", price: 24000, desc: "Espresso arabika house blend, susu segar, dan gula aren organik.", svg: "kopiAren", available: true },
      { id: "p2", name: "Americano Arabika Gayo", category: "Kopi", price: 20000, desc: "Single origin Gayo hangat atau dingin, aroma bersih & segar.", svg: "americano", available: true },
      { id: "p3", name: "Uji Matcha Latte", category: "Non-Kopi", price: 26000, desc: "Matcha murni lembut dipadu susu creamy, bisa request less sugar.", svg: "matcha", available: true },
      { id: "p4", name: "Cokelat Klasik Dingin", category: "Non-Kopi", price: 23000, desc: "Dark chocolate premium dengan tekstur pekat & menenangkan.", svg: "cokelat", available: true },
      { id: "p5", name: "Butter Croissant Hangat", category: "Pastry", price: 22000, desc: "Croissant renyah berlapis mentega halal, dipanggang setiap pagi.", svg: "croissant", available: true },
      { id: "p6", name: "Fudge Brownies Panggang", category: "Pastry", price: 25000, desc: "Brownies cokelat lembut dengan topping kacang almond panggang.", svg: "brownies", available: true },
      { id: "p7", name: "Roti Bakar Srikaya Pandan", category: "Pastry", price: 19000, desc: "Roti gandum panggang dengan selai srikaya pandan buatan sendiri.", svg: "rotiBakar", available: true },
      { id: "p8", name: "Paket Nongkrong Berdua", category: "Paket", price: 62000, desc: "1 Es Kopi Susu Aren + 1 Uji Matcha Latte + 1 Butter Croissant.", svg: "paket", available: true }
    ],
    chats: [
      {
        id: "chat_user",
        customerName: "Pelanggan Anda (Simulasi)",
        customerInitials: "PA",
        avatarColor: "#0f766e",
        phone: "+62 813-9000-1122",
        label: "new",
        unread: 0,
        messages: [
          {
            id: "m1",
            from: "business",
            text: "Assalamualaikum! Selamat datang di *Kopi Teduh Cafe* (100% Halal).\n\nSilakan klik ikon *Katalog* di kanan atas untuk melihat menu & pesan langsung, atau ketik: *menu*, *promo*, *lokasi*, atau *cara pesan*.",
            time: "09:40",
            actions: [
              { label: "Buka Katalog Menu", type: "open_catalog", primary: true },
              { label: "Lihat Promo Hari Ini", type: "send_text", value: "Ada promo apa hari ini?" }
            ]
          }
        ]
      },
      {
        id: "chat_hendra",
        customerName: "Bapak Hendra",
        customerInitials: "BH",
        avatarColor: "#1d4ed8",
        phone: "+62 811-2233-4455",
        label: "paid",
        unread: 0,
        messages: [
          { id: "mh1", from: "customer", text: "Assalamualaikum, mau pesan 2 Americano Arabika Gayo dan 1 Butter Croissant ya.", time: "09:12" },
          { id: "mh2", from: "business", text: "Waalaikumsalam Pak Hendra! Totalnya Rp62.000. Sudah kami terima pembayarannya via QRIS. Pesanan sedang disiapkan barista ya Pak.", time: "09:14" },
          { id: "mh3", from: "customer", text: "Siap, terima kasih banyak. Sebentar lagi saya ambil ke kafe.", time: "09:15" }
        ]
      },
      {
        id: "chat_nisa",
        customerName: "Ibu Nisa",
        customerInitials: "IN",
        avatarColor: "#7e22ce",
        phone: "+62 856-7788-9900",
        label: "pending",
        unread: 1,
        messages: [
          { id: "mn1", from: "customer", text: "Halo admin, apakah Paket Nongkrong Berdua masih tersedia untuk jam 11 siang nanti?", time: "09:32" },
          { id: "mn2", from: "business", text: "Halo Ibu Nisa! Masih tersedia ya Bu. Harganya Rp62.000 (1 Es Kopi Susu Aren + 1 Uji Matcha Latte + 1 Butter Croissant). Mau kami buatkan pesanan sekarang?", time: "09:33" },
          { id: "mn3", from: "customer", text: "Iya boleh, saya pesan 1 paket ya. Boleh kirim nomor rekening / QRIS-nya?", time: "09:38" }
        ]
      },
      {
        id: "chat_raka",
        customerName: "Kak Raka",
        customerInitials: "KR",
        avatarColor: "#b45309",
        phone: "+62 821-5544-3322",
        label: "vip",
        unread: 0,
        messages: [
          { id: "mr1", from: "customer", text: "Kopi Susu Gula Aren-nya selalu pas manisnya. Besok pagi saya mampir lagi sama tim kantor.", time: "Kemarin" },
          { id: "mr2", from: "business", text: "Alhamdulillah, terima kasih banyak Kak Raka! Ditunggu kedatangannya besok pagi, area meja panjang dekat mushola siap digunakan.", time: "Kemarin" }
        ]
      }
    ]
  };
}

let state = loadState();
let currentDrawer = null; // null | 'catalog' | 'cart' | 'profile' | 'tools'
let activeCatalogCategory = "Semua";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.chats && parsed.products && parsed.business) {
        return parsed;
      }
    }
  } catch (e) {
    // ignore storage errors
  }
  return createInitialState();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // ignore
  }
}

// ==================== DOM REFS ====================
const waShell = document.getElementById("waShell");
const chatListEl = document.getElementById("chatList");
const messagesEl = document.getElementById("messagesContainer");
const quickBarEl = document.getElementById("quickBar");
const slashPopupEl = document.getElementById("slashPopup");
const slashPopupListEl = document.getElementById("slashPopupList");
const messageInput = document.getElementById("messageInput");
const chatComposer = document.getElementById("chatComposer");
const waDrawer = document.getElementById("waDrawer");
const drawerTitle = document.getElementById("drawerTitle");
const drawerBody = document.getElementById("drawerBody");
const btnDrawerViewCart = document.getElementById("btnDrawerViewCart");
const drawerCartCount = document.getElementById("drawerCartCount");
const topCartCount = document.getElementById("topCartCount");
const toastEl = document.getElementById("toast");

// ==================== HELPERS ====================
function getActiveChat() {
  if (state.mode === "customer") {
    return state.chats.find((c) => c.id === "chat_user") || state.chats[0];
  }
  return state.chats.find((c) => c.id === state.activeChatId) || state.chats[0];
}

function getCartCount() {
  return Object.values(state.cart).reduce((sum, q) => sum + q, 0);
}

function getCartTotal() {
  return Object.entries(state.cart).reduce((sum, [pid, qty]) => {
    const prod = state.products.find((p) => p.id === pid);
    return sum + (prod ? prod.price * qty : 0);
  }, 0);
}

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2600);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatWaText(text) {
  return escapeHtml(text).replace(/\*([^*]+)\*/g, "<strong>$1</strong>");
}

// ==================== RENDER ALL ====================
function renderAll() {
  renderTopBar();
  renderSidebar();
  renderChatHeader();
  renderMessages();
  renderQuickBar();
  if (currentDrawer) renderDrawer();
}

function renderTopBar() {
  document.getElementById("btnModeCustomer").classList.toggle("active", state.mode === "customer");
  document.getElementById("btnModeAdmin").classList.toggle("active", state.mode === "admin");

  const count = getCartCount();
  topCartCount.textContent = count;
  topCartCount.classList.toggle("hidden", count === 0);
  drawerCartCount.textContent = count;
}

function renderSidebar() {
  const isAdmin = state.mode === "admin";
  document.getElementById("sidebarTitle").textContent = isAdmin ? state.business.name : "WhatsApp";
  document.getElementById("sidebarSubtitle").textContent = isAdmin ? "WA Business Dashboard" : "Simulasi Pelanggan";
  document.getElementById("labelFilterBar").classList.toggle("hidden", !isAdmin);
  document.getElementById("btnSimulateIncoming").style.display = isAdmin ? "inline-flex" : "none";

  // Footer bot status
  const dot = document.getElementById("botStatusDot");
  const statusTxt = document.getElementById("botStatusText");
  if (state.business.awayEnabled) {
    dot.className = "status-dot away";
    statusTxt.textContent = "Mode Di Luar Jam Kerja (Away Message Aktif)";
  } else {
    dot.className = "status-dot online";
    statusTxt.textContent = "Auto-Reply Aktif • Jam Buka 08.00–22.00";
  }

  // Filter pills active state
  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.label === state.labelFilter);
  });

  // Render chat list
  chatListEl.innerHTML = "";

  if (!isAdmin) {
    // Customer view shows Kopi Teduh Cafe conversation
    const userChat = state.chats.find((c) => c.id === "chat_user");
    const lastMsg = userChat.messages[userChat.messages.length - 1];
    const item = document.createElement("div");
    item.className = "chat-item active";
    item.innerHTML = `
      <div class="avatar">${CAFE_LOGO_SVG}</div>
      <div class="chat-item-body">
        <div class="chat-item-top">
          <div class="chat-item-name">
            ${escapeHtml(state.business.name)}
            <svg viewBox="0 0 20 20" width="15" height="15"><circle cx="10" cy="10" r="9" fill="#00a884"/><path d="M6 10.3l2.6 2.6L14.2 7.3" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <span class="chat-item-time">${lastMsg ? escapeHtml(lastMsg.time) : ""}</span>
        </div>
        <div class="chat-item-bottom">
          <div class="chat-item-preview">${lastMsg ? escapeHtml(lastMsg.text.replace(/\*/g, "")) : ""}</div>
        </div>
      </div>
    `;
    item.addEventListener("click", () => {
      waShell.classList.add("mobile-chat-open");
    });
    chatListEl.appendChild(item);
    return;
  }

  // Admin view: list all customer chats with search + label filter
  const q = state.searchQuery.trim().toLowerCase();
  const filtered = state.chats.filter((c) => {
    const matchLabel = state.labelFilter === "all" || c.label === state.labelFilter;
    const matchQuery =
      !q ||
      c.customerName.toLowerCase().includes(q) ||
      c.messages.some((m) => m.text.toLowerCase().includes(q));
    return matchLabel && matchQuery;
  });

  if (filtered.length === 0) {
    chatListEl.innerHTML = `<div style="padding:28px 16px;text-align:center;color:#667781;font-size:13px;">Tidak ada chat dengan filter ini.</div>`;
    return;
  }

  filtered.forEach((chat) => {
    const lastMsg = chat.messages[chat.messages.length - 1];
    const lbl = LABEL_META[chat.label];
    const item = document.createElement("div");
    item.className = "chat-item" + (chat.id === state.activeChatId ? " active" : "");
    item.innerHTML = `
      <div class="avatar" style="background:${chat.avatarColor}">${escapeHtml(chat.customerInitials)}</div>
      <div class="chat-item-body">
        <div class="chat-item-top">
          <div class="chat-item-name">${escapeHtml(chat.customerName)}</div>
          <span class="chat-item-time">${lastMsg ? escapeHtml(lastMsg.time) : ""}</span>
        </div>
        <div class="chat-item-bottom">
          <div class="chat-item-preview">${lastMsg ? escapeHtml(lastMsg.text.replace(/\*/g, "")) : ""}</div>
          <div class="chat-item-meta">
            ${lbl ? `<span class="label-tag ${lbl.cls}">${lbl.text}</span>` : ""}
            ${chat.unread > 0 ? `<span class="unread-badge">${chat.unread}</span>` : ""}
          </div>
        </div>
      </div>
    `;
    item.addEventListener("click", () => {
      state.activeChatId = chat.id;
      chat.unread = 0;
      waShell.classList.add("mobile-chat-open");
      saveState();
      renderAll();
    });
    chatListEl.appendChild(item);
  });
}

function renderChatHeader() {
  const isAdmin = state.mode === "admin";
  const chat = getActiveChat();
  const avatarEl = document.getElementById("activeChatAvatar");
  const nameEl = document.getElementById("activeChatName");
  const statusEl = document.getElementById("activeChatStatus");
  const verifiedEl = document.getElementById("activeVerifiedBadge");
  const btnHeaderLabel = document.getElementById("btnHeaderLabel");
  const contextHint = document.getElementById("contextHintText");
  const activeLabelWrap = document.getElementById("activeLabelWrap");

  if (!isAdmin) {
    avatarEl.style.background = "transparent";
    avatarEl.innerHTML = CAFE_LOGO_SVG;
    nameEl.textContent = state.business.name;
    statusEl.textContent = state.business.awayEnabled
      ? "Akun Bisnis • Di Luar Jam Kerja"
      : "Akun Bisnis Resmi • Online";
    verifiedEl.style.display = "inline-flex";
    btnHeaderLabel.style.display = "none";
    contextHint.innerHTML = `Anda sedang chat sebagai <strong>Pelanggan</strong>. Coba ketik <code>menu</code>, <code>promo</code>, atau pesan langsung dari <strong>Katalog</strong>.`;
    activeLabelWrap.innerHTML = "";
    messageInput.placeholder = "Ketik pesan ke Kopi Teduh Cafe... (misal: menu, promo, lokasi)";
  } else {
    avatarEl.style.background = chat.avatarColor;
    avatarEl.textContent = chat.customerInitials;
    nameEl.textContent = chat.customerName;
    statusEl.textContent = `${chat.phone} • Pelanggan Kafe`;
    verifiedEl.style.display = "none";
    btnHeaderLabel.style.display = "inline-flex";
    contextHint.innerHTML = `Anda membalas sebagai <strong>Admin Kopi Teduh Cafe</strong>. Ketik <code>/</code> untuk Balasan Cepat (Quick Replies).`;
    const lbl = LABEL_META[chat.label];
    activeLabelWrap.innerHTML = lbl
      ? `<span class="label-tag ${lbl.cls}">Label: ${lbl.text}</span>`
      : "";
    messageInput.placeholder = "Ketik balasan admin atau ketik / untuk Quick Replies...";
  }
}

function renderMessages() {
  const isAdmin = state.mode === "admin";
  const chat = getActiveChat();
  messagesEl.innerHTML = "";

  const dateDiv = document.createElement("div");
  dateDiv.className = "date-divider";
  dateDiv.textContent = "Hari Ini";
  messagesEl.appendChild(dateDiv);

  const sysDiv = document.createElement("div");
  sysDiv.className = "sys-notice";
  sysDiv.innerHTML = isAdmin
    ? `Percakapan WhatsApp Business dengan <strong>${escapeHtml(chat.customerName)}</strong>. Pesan yang Anda kirim di sini akan terlihat langsung di Mode Pelanggan jika berada di chat simulasi aktif.`
    : `Akun ini menggunakan <strong>WhatsApp Business</strong> resmi dari <strong>${escapeHtml(state.business.name)}</strong> (100% Halal).`;
  messagesEl.appendChild(sysDiv);

  chat.messages.forEach((msg) => {
    // Perspective: in customer mode, customer messages are 'out', business are 'in'
    // in admin mode, business messages are 'out', customer are 'in'
    const isOut = isAdmin ? msg.from === "business" : msg.from === "customer";
    const row = document.createElement("div");
    row.className = `msg-row ${isOut ? "out" : "in"}`;

    let orderHtml = "";
    if (msg.order) {
      const rows = msg.order.items
        .map(
          (it) => `<div class="order-card-row"><span>${it.qty}x ${escapeHtml(it.name)}</span><span>${formatRupiah(it.price * it.qty)}</span></div>`
        )
        .join("");
      orderHtml = `
        <div class="order-card">
          <div class="order-card-head">
            <span class="order-card-title">Pesanan Katalog</span>
            <span class="order-card-id">#${escapeHtml(msg.order.id)}</span>
          </div>
          <div class="order-card-items">${rows}</div>
          <div class="order-card-total">
            <span>Total</span>
            <span>${formatRupiah(msg.order.total)}</span>
          </div>
        </div>
      `;
    }

    let actionsHtml = "";
    if (msg.actions && msg.actions.length > 0 && !isAdmin) {
      const btns = msg.actions
        .map(
          (act, idx) =>
            `<button class="msg-action-btn ${act.primary ? "primary" : ""}" data-msg-id="${msg.id}" data-act-idx="${idx}" ${act.done ? "disabled" : ""}>${escapeHtml(act.done ? act.doneLabel || act.label : act.label)}</button>`
        )
        .join("");
      actionsHtml = `<div class="msg-actions">${btns}</div>`;
    }

    const senderTag =
      !isOut && msg.from === "business"
        ? `<div class="msg-sender-tag">${escapeHtml(state.business.name)} ${msg.isAuto ? "• Auto-Reply" : ""}</div>`
        : "";

    row.innerHTML = `
      <div class="msg-bubble">
        ${senderTag}
        <div>${formatWaText(msg.text)}</div>
        ${orderHtml}
        ${actionsHtml}
        <div class="msg-meta">
          <span>${escapeHtml(msg.time)}</span>
          ${isOut ? `<span class="msg-ticks">✓✓</span>` : ""}
        </div>
      </div>
    `;

    messagesEl.appendChild(row);
  });

  // Wire up interactive message action buttons
  messagesEl.querySelectorAll(".msg-action-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const msgId = btn.dataset.msgId;
      const actIdx = Number(btn.dataset.actIdx);
      handleMessageAction(msgId, actIdx);
    });
  });

  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function renderQuickBar() {
  quickBarEl.innerHTML = "";
  if (state.mode === "customer") {
    CUSTOMER_CHIPS.forEach((chip) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quick-chip";
      btn.textContent = chip.label;
      btn.addEventListener("click", () => {
        if (chip.action === "open_catalog") {
          openDrawer("catalog");
        } else {
          sendMessage(chip.text);
        }
      });
      quickBarEl.appendChild(btn);
    });
  } else {
    QUICK_REPLIES_ADMIN.forEach((qr) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quick-chip";
      btn.textContent = qr.cmd;
      btn.title = qr.text;
      btn.addEventListener("click", () => {
        messageInput.value = qr.text;
        messageInput.focus();
      });
      quickBarEl.appendChild(btn);
    });
  }
}

// ==================== MESSAGING & AUTO-REPLY ENGINE ====================
function sendMessage(rawText) {
  const text = rawText.trim();
  if (!text) return;

  const chat = getActiveChat();
  const isAdmin = state.mode === "admin";

  chat.messages.push({
    id: "m_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
    from: isAdmin ? "business" : "customer",
    text,
    time: nowTime()
  });

  saveState();
  renderAll();

  if (!isAdmin) {
    triggerBotReply(chat, text);
  }
}

function triggerBotReply(chat, userText) {
  // Show typing indicator
  const typingRow = document.createElement("div");
  typingRow.className = "msg-row in";
  typingRow.id = "typingIndicator";
  typingRow.innerHTML = `<div class="msg-bubble typing-bubble"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>`;
  messagesEl.appendChild(typingRow);
  messagesEl.scrollTop = messagesEl.scrollHeight;

  setTimeout(() => {
    const existingTyping = document.getElementById("typingIndicator");
    if (existingTyping) existingTyping.remove();

    const lower = userText.toLowerCase();
    let replyText = "";
    let actions = [];

    if (state.business.awayEnabled) {
      replyText = state.business.awayText;
      actions = [{ label: "Lihat Katalog Dulu", type: "open_catalog" }];
    } else if (/assalam|halo|hai|pagi|siang|sore|malam|permisi/.test(lower)) {
      replyText = state.business.greetingEnabled
        ? state.business.greetingText
        : "Waalaikumsalam Kak! Ada yang bisa kami bantu di Kopi Teduh Cafe hari ini?";
      actions = [
        { label: "Buka Katalog Menu", type: "open_catalog", primary: true },
        { label: "Promo Hari Ini", type: "send_text", value: "Ada promo apa hari ini?" }
      ];
    } else if (/menu|katalog|daftar|harga|kopi|matcha|pastry|minum|makan/.test(lower)) {
      replyText =
        "Berikut beberapa menu favorit di *Kopi Teduh Cafe*:\n" +
        "• Es Kopi Susu Gula Aren — Rp24.000\n" +
        "• Uji Matcha Latte — Rp26.000\n" +
        "• Butter Croissant Hangat — Rp22.000\n" +
        "• Paket Nongkrong Berdua — Rp62.000\n\n" +
        "Klik tombol di bawah untuk melihat seluruh katalog & langsung pesan:";
      actions = [{ label: "Buka Katalog Lengkap", type: "open_catalog", primary: true }];
    } else if (/promo|diskon|paket|hemat/.test(lower)) {
      replyText =
        "*Promo Hari Ini di Kopi Teduh Cafe:*\n" +
        "1. *Paket Nongkrong Berdua* cuma *Rp62.000* (hemat Rp10.000!) — dapat 1 Es Kopi Susu Aren + 1 Uji Matcha Latte + 1 Butter Croissant.\n" +
        "2. Gratis upgrade *less sugar / oat topping* untuk pemesanan lewat Katalog WhatsApp hari ini!";
      actions = [{ label: "Pesan Paket Sekarang", type: "open_catalog", primary: true }];
    } else if (/lokasi|alamat|jam|buka|tutup|tempat|dimana|di mana|mushola|wifi/.test(lower)) {
      replyText =
        `*Lokasi & Jam Operasional:*\n` +
        `Alamat: ${state.business.address}\n` +
        `Jam Buka: ${state.business.hours}\n` +
        `Fasilitas: ${state.business.facilities}`;
      actions = [{ label: "Lihat Profil Bisnis", type: "open_profile" }];
    } else if (/halal|bahan|alkohol|rum/.test(lower)) {
      replyText =
        "Alhamdulillah, seluruh menu kopi, sirup, susu, dan pastry di *Kopi Teduh Cafe* *100% Halal* (tanpa rum, tanpa alkohol, dan bahan bersertifikat halal). InsyaAllah aman dan nyaman dinikmati bersama keluarga.";
      actions = [{ label: "Lihat Katalog Menu", type: "open_catalog", primary: true }];
    } else if (/cara pesan|pesan|order|beli/.test(lower)) {
      replyText =
        "*Cara Pesan via WhatsApp Business:*\n" +
        "1. Klik tombol *Buka Katalog* di bawah atau ikon toko di kanan atas.\n" +
        "2. Pilih menu & jumlah yang diinginkan.\n" +
        "3. Buka *Keranjang* lalu klik *Kirim Pesanan ke Chat*.\n" +
        "4. Lakukan pembayaran via QRIS / transfer, dan barista kami langsung meracik pesanan Kakak!";
      actions = [{ label: "Buka Katalog Sekarang", type: "open_catalog", primary: true }];
    } else if (/terima kasih|makasih|syukron|jazak/.test(lower)) {
      replyText = "Sama-sama Kak! Terima kasih sudah menghubungi *Kopi Teduh Cafe*. Semoga harinya penuh berkah dan tenang.";
    } else {
      replyText =
        "Terima kasih pesannya Kak! Untuk respon cepat, Kakak bisa buka *Katalog Menu* kami langsung atau pilih topik di bawah ini:";
      actions = [
        { label: "Buka Katalog Menu", type: "open_catalog", primary: true },
        { label: "Jam Buka & Lokasi", type: "send_text", value: "Jam buka dan lokasinya di mana ya?" },
        { label: "Promo Hari Ini", type: "send_text", value: "Ada promo apa hari ini?" }
      ];
    }

    chat.messages.push({
      id: "m_bot_" + Date.now(),
      from: "business",
      isAuto: true,
      text: replyText,
      time: nowTime(),
      actions
    });

    saveState();
    renderAll();
  }, 650);
}

function handleMessageAction(msgId, actIdx) {
  const chat = getActiveChat();
  const msg = chat.messages.find((m) => m.id === msgId);
  if (!msg || !msg.actions || !msg.actions[actIdx]) return;

  const act = msg.actions[actIdx];
  if (act.done) return;

  if (act.type === "open_catalog") {
    openDrawer("catalog");
  } else if (act.type === "open_profile") {
    openDrawer("profile");
  } else if (act.type === "send_text") {
    sendMessage(act.value);
  } else if (act.type === "pay_qris") {
    act.done = true;
    act.doneLabel = "Pembayaran QRIS Berhasil ✓";
    chat.label = "paid";
    state.stats.totalOrders += 1;
    state.stats.revenue += act.amount || 0;

    chat.messages.push({
      id: "m_pay_" + Date.now(),
      from: "customer",
      text: `Sudah saya bayar via QRIS sebesar ${formatRupiah(act.amount || 0)} untuk pesanan #${act.orderId}.`,
      time: nowTime()
    });
    saveState();
    renderAll();
    showToast("Pembayaran QRIS terkonfirmasi!");

    // Auto status progression
    setTimeout(() => {
      chat.messages.push({
        id: "m_conf_" + Date.now(),
        from: "business",
        isAuto: true,
        text: `Alhamdulillah! Pembayaran pesanan *#${act.orderId}* telah *LUNAS*.\n\nStatus: *Sedang diracik oleh barista kami* (estimasi 5–8 menit). Kami akan kabari begitu pesanan siap!`,
        time: nowTime()
      });
      saveState();
      renderAll();
    }, 700);

    setTimeout(() => {
      chat.messages.push({
        id: "m_ready_" + Date.now(),
        from: "business",
        isAuto: true,
        text: `Pesanan *#${act.orderId}* sudah *SIAP*! Silakan ambil di meja kasir Kopi Teduh Cafe atau tunggu kurir kami tiba. Selamat menikmati!`,
        time: nowTime()
      });
      saveState();
      renderAll();
    }, 3200);
  }
}

// ==================== CHECKOUT FROM CART ====================
function checkoutCartToChat() {
  const items = Object.entries(state.cart)
    .filter(([, qty]) => qty > 0)
    .map(([pid, qty]) => {
      const p = state.products.find((x) => x.id === pid);
      return p ? { id: p.id, name: p.name, price: p.price, qty } : null;
    })
    .filter(Boolean);

  if (items.length === 0) return;

  const total = items.reduce((s, it) => s + it.price * it.qty, 0);
  const orderId = "KT-" + state.orderSeq++;
  const userChat = state.chats.find((c) => c.id === "chat_user");

  // Switch to customer mode if user checked out from catalog
  state.mode = "customer";
  state.activeChatId = "chat_user";
  userChat.label = "pending";

  userChat.messages.push({
    id: "m_ord_" + Date.now(),
    from: "customer",
    text: "Halo Kopi Teduh Cafe, saya ingin memesan menu berikut dari Katalog:",
    time: nowTime(),
    order: { id: orderId, items, total }
  });

  state.cart = {};
  closeDrawer();
  waShell.classList.add("mobile-chat-open");
  saveState();
  renderAll();
  showToast(`Pesanan #${orderId} terkirim ke chat!`);

  // Automatic invoice & QRIS simulation button from WA Business
  setTimeout(() => {
    userChat.messages.push({
      id: "m_inv_" + Date.now(),
      from: "business",
      isAuto: true,
      text:
        `Terima kasih Kak! Pesanan *#${orderId}* sudah kami terima.\n` +
        `Total Pembayaran: *${formatRupiah(total)}*\n\n` +
        `Silakan selesaikan pembayaran melalui tombol simulasi QRIS di bawah ini agar pesanan langsung kami siapkan:`,
      time: nowTime(),
      actions: [
        {
          label: `Simulasikan Bayar QRIS (${formatRupiah(total)})`,
          type: "pay_qris",
          orderId,
          amount: total,
          primary: true
        }
      ]
    });
    saveState();
    renderAll();
  }, 750);
}

// ==================== DRAWERS ====================
function openDrawer(type) {
  currentDrawer = type;
  waDrawer.classList.remove("hidden");
  renderDrawer();
}

function closeDrawer() {
  currentDrawer = null;
  waDrawer.classList.add("hidden");
}

function renderDrawer() {
  btnDrawerViewCart.classList.add("hidden");

  if (currentDrawer === "catalog") {
    drawerTitle.textContent = "Katalog Kopi Teduh";
    btnDrawerViewCart.classList.remove("hidden");
    renderCatalogDrawer();
  } else if (currentDrawer === "cart") {
    drawerTitle.textContent = "Keranjang Pesanan";
    renderCartDrawer();
  } else if (currentDrawer === "profile") {
    drawerTitle.textContent = "Profil Bisnis Resmi";
    renderProfileDrawer();
  } else if (currentDrawer === "tools") {
    drawerTitle.textContent = "Alat Bisnis WA Business";
    renderToolsDrawer();
  }
}

function renderCatalogDrawer() {
  const categories = ["Semua", "Kopi", "Non-Kopi", "Pastry", "Paket"];
  const tabsHtml = categories
    .map(
      (cat) =>
        `<button class="cat-tab ${activeCatalogCategory === cat ? "active" : ""}" data-cat="${cat}">${cat}</button>`
    )
    .join("");

  const filtered = state.products.filter(
    (p) => activeCatalogCategory === "Semua" || p.category === activeCatalogCategory
  );

  const listHtml = filtered
    .map((p) => {
      const qty = state.cart[p.id] || 0;
      const controls = !p.available
        ? `<span class="label-tag pending">Stok Habis</span>`
        : qty > 0
        ? `<div class="qty-controls">
             <button class="qty-btn" data-dec="${p.id}">-</button>
             <span class="qty-num">${qty}</span>
             <button class="qty-btn" data-inc="${p.id}">+</button>
           </div>`
        : `<button class="qty-btn add-primary" data-inc="${p.id}">+ Tambah</button>`;

      return `
        <div class="product-card ${p.available ? "" : "sold-out"}">
          <div class="product-thumb">${PRODUCT_SVGS[p.svg] || ""}</div>
          <div class="product-info">
            <div class="product-name">${escapeHtml(p.name)}</div>
            <div class="product-desc">${escapeHtml(p.desc)}</div>
            <div class="product-bottom">
              <span class="product-price">${formatRupiah(p.price)}</span>
              ${controls}
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  const count = getCartCount();
  const total = getCartTotal();
  const cartBanner =
    count > 0
      ? `<button class="drawer-cta-btn" id="btnGoToCartFromCatalog">Lihat Keranjang (${count} item • ${formatRupiah(total)})</button>`
      : "";

  drawerBody.innerHTML = `
    <div class="cat-tabs">${tabsHtml}</div>
    <div class="catalog-list">${listHtml}</div>
    ${cartBanner}
  `;

  drawerBody.querySelectorAll(".cat-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCatalogCategory = btn.dataset.cat;
      renderCatalogDrawer();
    });
  });

  drawerBody.querySelectorAll("[data-inc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.inc;
      state.cart[id] = (state.cart[id] || 0) + 1;
      saveState();
      renderTopBar();
      renderCatalogDrawer();
    });
  });

  drawerBody.querySelectorAll("[data-dec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.dec;
      if ((state.cart[id] || 0) <= 1) delete state.cart[id];
      else state.cart[id] -= 1;
      saveState();
      renderTopBar();
      renderCatalogDrawer();
    });
  });

  const goCart = document.getElementById("btnGoToCartFromCatalog");
  if (goCart) goCart.addEventListener("click", () => openDrawer("cart"));
}

function renderCartDrawer() {
  const entries = Object.entries(state.cart).filter(([, q]) => q > 0);
  if (entries.length === 0) {
    drawerBody.innerHTML = `
      <div class="info-card" style="text-align:center;padding:28px 16px;">
        <p style="font-weight:700;margin-bottom:6px;">Keranjang masih kosong</p>
        <p style="font-size:13px;color:#54656f;margin-bottom:14px;">Pilih kopi atau pastry favoritmu dari katalog Kopi Teduh Cafe.</p>
        <button class="drawer-cta-btn" id="btnBackCatalog">Buka Katalog</button>
      </div>
    `;
    document.getElementById("btnBackCatalog").addEventListener("click", () => openDrawer("catalog"));
    return;
  }

  let total = 0;
  const rows = entries
    .map(([pid, qty]) => {
      const p = state.products.find((x) => x.id === pid);
      if (!p) return "";
      const sub = p.price * qty;
      total += sub;
      return `
        <div class="product-card">
          <div class="product-thumb">${PRODUCT_SVGS[p.svg] || ""}</div>
          <div class="product-info">
            <div class="product-name">${escapeHtml(p.name)}</div>
            <div class="product-bottom" style="margin-top:8px;">
              <span class="product-price">${formatRupiah(sub)}</span>
              <div class="qty-controls">
                <button class="qty-btn" data-dec="${p.id}">-</button>
                <span class="qty-num">${qty}</span>
                <button class="qty-btn" data-inc="${p.id}">+</button>
              </div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  drawerBody.innerHTML = `
    <div class="catalog-list">${rows}</div>
    <div class="info-card" style="margin-top:12px;">
      <div class="info-row"><span>Estimasi Total</span><span style="color:#008069;font-size:15px;">${formatRupiah(total)}</span></div>
      <div class="info-row"><span>Metode</span><span>Pesan via Chat WA Business</span></div>
    </div>
    <button class="drawer-cta-btn" id="btnCheckoutOrder">Kirim Pesanan ke Chat</button>
    <button class="drawer-cta-btn secondary" id="btnAddMore">Tambah Menu Lain</button>
  `;

  drawerBody.querySelectorAll("[data-inc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cart[btn.dataset.inc] = (state.cart[btn.dataset.inc] || 0) + 1;
      saveState();
      renderTopBar();
      renderCartDrawer();
    });
  });

  drawerBody.querySelectorAll("[data-dec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.dec;
      if ((state.cart[id] || 0) <= 1) delete state.cart[id];
      else state.cart[id] -= 1;
      saveState();
      renderTopBar();
      renderCartDrawer();
    });
  });

  document.getElementById("btnCheckoutOrder").addEventListener("click", checkoutCartToChat);
  document.getElementById("btnAddMore").addEventListener("click", () => openDrawer("catalog"));
}

function renderProfileDrawer() {
  const b = state.business;
  drawerBody.innerHTML = `
    <div class="profile-hero">
      <div class="profile-hero-logo">${CAFE_LOGO_SVG}</div>
      <h3>${escapeHtml(b.name)}</h3>
      <p>${escapeHtml(b.tagline)}</p>
    </div>

    <div class="info-card">
      <h4>Informasi Bisnis</h4>
      <div class="info-row"><span>Kategori</span><span>Kedai Kopi & Pastry</span></div>
      <div class="info-row"><span>Sertifikasi</span><span>100% Halal</span></div>
      <div class="info-row"><span>Telepon WA</span><span>${escapeHtml(b.phone)}</span></div>
      <div class="info-row"><span>Jam Buka</span><span>${escapeHtml(b.hours)}</span></div>
      <div class="info-row"><span>Alamat</span><span>${escapeHtml(b.address)}</span></div>
    </div>

    <div class="info-card">
      <h4>Fasilitas Kafe</h4>
      <p style="font-size:13px;color:#54656f;line-height:1.5;">${escapeHtml(b.facilities)}</p>
    </div>

    <button class="drawer-cta-btn" id="btnProfileOpenCatalog">Lihat Katalog Produk (${state.products.length} Menu)</button>
  `;

  document.getElementById("btnProfileOpenCatalog").addEventListener("click", () => openDrawer("catalog"));
}

function renderToolsDrawer() {
  const activeChat = getActiveChat();
  const labelButtons = Object.entries(LABEL_META)
    .map(
      ([key, meta]) => `
        <button class="label-pick-btn ${activeChat.label === key ? "selected" : ""}" data-set-label="${key}">
          <span class="label-tag ${meta.cls}">${meta.text}</span>
        </button>
      `
    )
    .join("");

  const stockRows = state.products
    .map(
      (p) => `
        <div class="info-row" style="align-items:center;">
          <span style="color:#111b21;font-weight:600;">${escapeHtml(p.name)}</span>
          <label class="switch">
            <input type="checkbox" data-toggle-prod="${p.id}" ${p.available ? "checked" : ""}/>
            <span class="slider"></span>
          </label>
        </div>
      `
    )
    .join("");

  drawerBody.innerHTML = `
    <div class="stat-grid">
      <div class="stat-box">
        <div class="stat-value">${state.stats.totalOrders}</div>
        <div class="stat-label">Total Pesanan</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${formatRupiah(state.stats.revenue)}</div>
        <div class="stat-label">Omzet Simulasi</div>
      </div>
    </div>

    <div class="info-card">
      <h4>Label Pelanggan Aktif (${escapeHtml(activeChat.customerName)})</h4>
      <div class="label-picker-grid">${labelButtons}</div>
    </div>

    <div class="info-card">
      <h4>Otomatisasi Pesan WA Business</h4>
      <div class="toggle-row">
        <div>
          <div class="toggle-title">Pesan Salam (Greeting)</div>
          <div class="toggle-desc">Balas otomatis saat pelanggan menyapa</div>
        </div>
        <label class="switch">
          <input type="checkbox" id="chkGreeting" ${state.business.greetingEnabled ? "checked" : ""}/>
          <span class="slider"></span>
        </label>
      </div>
      <textarea id="txtGreeting" class="tool-textarea">${escapeHtml(state.business.greetingText)}</textarea>

      <div class="toggle-row" style="margin-top:14px;">
        <div>
          <div class="toggle-title">Pesan Di Luar Jam Kerja (Away)</div>
          <div class="toggle-desc">Aktifkan untuk simulasi kafe tutup</div>
        </div>
        <label class="switch">
          <input type="checkbox" id="chkAway" ${state.business.awayEnabled ? "checked" : ""}/>
          <span class="slider"></span>
        </label>
      </div>
      <textarea id="txtAway" class="tool-textarea">${escapeHtml(state.business.awayText)}</textarea>
      <button class="drawer-cta-btn" id="btnSaveAutoMsgs">Simpan Pengaturan Otomatisasi</button>
    </div>

    <div class="info-card">
      <h4>Ketersediaan Stok Katalog</h4>
      ${stockRows}
    </div>
  `;

  drawerBody.querySelectorAll("[data-set-label]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeChat.label = btn.dataset.setLabel;
      saveState();
      renderAll();
      showToast(`Label diubah ke "${LABEL_META[activeChat.label].text}"`);
    });
  });

  document.getElementById("btnSaveAutoMsgs").addEventListener("click", () => {
    state.business.greetingEnabled = document.getElementById("chkGreeting").checked;
    state.business.greetingText = document.getElementById("txtGreeting").value.trim() || state.business.greetingText;
    state.business.awayEnabled = document.getElementById("chkAway").checked;
    state.business.awayText = document.getElementById("txtAway").value.trim() || state.business.awayText;
    saveState();
    renderAll();
    showToast("Pengaturan otomatisasi tersimpan!");
  });

  drawerBody.querySelectorAll("[data-toggle-prod]").forEach((chk) => {
    chk.addEventListener("change", () => {
      const p = state.products.find((x) => x.id === chk.dataset.toggleProd);
      if (p) {
        p.available = chk.checked;
        saveState();
        showToast(`${p.name}: ${p.available ? "Tersedia" : "Stok Habis"}`);
      }
    });
  });
}

// ==================== SIMULATE NEW CUSTOMER MESSAGE (ADMIN MODE) ====================
function simulateNewCustomerPing() {
  const sampleMsgs = [
    { name: "Mas Fajar", init: "MF", color: "#0369a1", phone: "+62 812-8877-6655", text: "Assalamualaikum, apakah masih ada Butter Croissant & Es Kopi Susu Gula Aren? Saya mau pesan 3 cup untuk rapat kantor." },
    { name: "Mbak Zahra", init: "MZ", color: "#047857", phone: "+62 857-1122-3344", text: "Halo Kopi Teduh, mau tanya apakah area mushola dan meja untuk 6 orang tersedia sore ini?" }
  ];
  const pick = sampleMsgs[state.chats.length % sampleMsgs.length];
  const newChat = {
    id: "chat_sim_" + Date.now(),
    customerName: pick.name,
    customerInitials: pick.init,
    avatarColor: pick.color,
    phone: pick.phone,
    label: "new",
    unread: 1,
    messages: [
      { id: "ms_" + Date.now(), from: "customer", text: pick.text, time: nowTime() }
    ]
  };
  state.chats.unshift(newChat);
  saveState();
  renderAll();
  showToast(`Pesan baru masuk dari ${pick.name}!`);
}

// ==================== SLASH QUICK REPLIES POPUP (ADMIN) ====================
function updateSlashPopup() {
  if (state.mode !== "admin" || !messageInput.value.startsWith("/")) {
    slashPopupEl.classList.add("hidden");
    return;
  }
  const q = messageInput.value.toLowerCase();
  const matches = QUICK_REPLIES_ADMIN.filter((item) => item.cmd.startsWith(q));
  if (matches.length === 0) {
    slashPopupEl.classList.add("hidden");
    return;
  }

  slashPopupListEl.innerHTML = matches
    .map(
      (m) => `
        <div class="slash-item" data-cmd-text="${escapeHtml(m.text)}">
          <div class="slash-cmd">${escapeHtml(m.cmd)}</div>
          <div class="slash-preview">${escapeHtml(m.text)}</div>
        </div>
      `
    )
    .join("");

  slashPopupListEl.querySelectorAll(".slash-item").forEach((el) => {
    el.addEventListener("click", () => {
      messageInput.value = el.dataset.cmdText;
      slashPopupEl.classList.add("hidden");
      messageInput.focus();
    });
  });

  slashPopupEl.classList.remove("hidden");
}

// ==================== EVENT LISTENERS ====================
document.getElementById("btnModeCustomer").addEventListener("click", () => {
  state.mode = "customer";
  state.activeChatId = "chat_user";
  slashPopupEl.classList.add("hidden");
  saveState();
  renderAll();
});

document.getElementById("btnModeAdmin").addEventListener("click", () => {
  state.mode = "admin";
  saveState();
  renderAll();
});

document.getElementById("btnOpenCatalogTop").addEventListener("click", () => openDrawer("catalog"));
document.getElementById("btnHeaderCatalog").addEventListener("click", () => openDrawer("catalog"));
document.getElementById("btnComposerCatalog").addEventListener("click", () => openDrawer("catalog"));
document.getElementById("btnOpenBizTools").addEventListener("click", () => openDrawer("tools"));
document.getElementById("btnSidebarBizTools").addEventListener("click", () => openDrawer("tools"));
document.getElementById("btnHeaderLabel").addEventListener("click", () => openDrawer("tools"));
document.getElementById("btnHeaderInfo").addEventListener("click", () => openDrawer("profile"));
document.getElementById("chatContactTrigger").addEventListener("click", () => openDrawer("profile"));
document.getElementById("btnCloseDrawer").addEventListener("click", closeDrawer);
btnDrawerViewCart.addEventListener("click", () => openDrawer("cart"));

document.getElementById("btnMobileBack").addEventListener("click", () => {
  waShell.classList.remove("mobile-chat-open");
});

document.getElementById("btnSimulateIncoming").addEventListener("click", simulateNewCustomerPing);

document.getElementById("btnResetSim").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state = createInitialState();
  closeDrawer();
  renderAll();
  showToast("Simulasi berhasil direset ke awal.");
});

document.getElementById("chatSearchInput").addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  renderSidebar();
});

document.querySelectorAll(".filter-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    state.labelFilter = pill.dataset.label;
    renderSidebar();
  });
});

messageInput.addEventListener("input", updateSlashPopup);

chatComposer.addEventListener("submit", (e) => {
  e.preventDefault();
  slashPopupEl.classList.add("hidden");
  const val = messageInput.value;
  messageInput.value = "";
  sendMessage(val);
});

// Initial render
waShell.classList.add("mobile-chat-open");
renderAll();
