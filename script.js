// =========================================
// KONFIGURASI NOMOR WHATSAPP ADMIN WOYDONAT!
const WHATSAPP_NUMBER = "6285229899245";

// =========================================
// DATA LENGKAP 19 VARIAN MENYUU WOYDONAT!
// =========================================
const regularMenu = [
  { name: "GRINTI", price: "9k", glaze: "#79A83B", shine: "#A3D463", crumb: "#476B1E" },
  { name: "COKLAT", price: "9k", glaze: "#2C1811", shine: "#4E2F23", crumb: "#1A0D09" },
  { name: "VANILA", price: "9k", glaze: "#F5E8CE", shine: "#FFFDF7", crumb: "#D4BE96" },
  { name: "TIRAMISSU", price: "9k", glaze: "#D9B993", shine: "#F0D8BA", crumb: "#6E4730" },
  { name: "COKLAT KEJU", price: "9k", glaze: "#2C1811", shine: "#4E2F23", crumb: "#FFF3B8" },
  { name: "MESES", price: "9k", glaze: "#3B2219", shine: "#5E3A2D", crumb: "#1A0D09" },
  { name: "COKSU", price: "9k", glaze: "#2C1811", shine: "#4E2F23", crumb: "#F6EDD9" },
  { name: "COKO CRUNCHY", price: "9k", glaze: "#381F15", shine: "#593527", crumb: "#8C523A" },
  { name: "VANILA CRUNCHY", price: "9k", glaze: "#F5E8CE", shine: "#FFFDF7", crumb: "#C7A775" },
  { name: "KAPUCINO", price: "9k", glaze: "#A3724E", shine: "#C4926E", crumb: "#5E3D26" },
  { name: "TIRAMISU BISCUIT", price: "9k", glaze: "#CFA478", shine: "#E8C29B", crumb: "#875A34" },
  { name: "COCONUT UBE", price: "9k", glaze: "#845EC2", shine: "#A684E3", crumb: "#FFFFFF" },
  { name: "DONAT GULA", price: "25k/5 Pcs", glaze: "#F4F6F9", shine: "#FFFFFF", crumb: "#DCE3EC" }
];

const specialMenu = [
  { name: "REDVELVET", price: "11k", glaze: "#F5ECE0", shine: "#FFFFFF", crumb: "#A62628" },
  { name: "VANILA REGAL", price: "11k", glaze: "#F5E8CE", shine: "#FFFDF7", crumb: "#C68642" },
  { name: "ROKA", price: "11k", glaze: "#2C1811", shine: "#4E2F23", crumb: "#D9A05B" },
  { name: "VANILA OREO", price: "11k", glaze: "#F5E8CE", shine: "#FFFDF7", crumb: "#1F1F1F" },
  { name: "COKOMILO", price: "11k", glaze: "#4D2C1E", shine: "#704330", crumb: "#9C6644" },
  { name: "CINOMARBEL", price: "11k", glaze: "#EAE0D5", shine: "#FAF6F2", crumb: "#6F4E37" }
];

// Set default direct WhatsApp links on Story & Footer
const defaultWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo WOYDONAT! Saya mau tanya stok & pesan donat potong hari ini.")}`;
const storyWaLink = document.getElementById("storyWaLink");
const footerWaLink = document.getElementById("footerWaLink");
if (storyWaLink) storyWaLink.href = defaultWaUrl;
if (footerWaLink) footerWaLink.href = defaultWaUrl;

// =========================================
// GENERATOR SVG: 6 POTONGAN / SLICE DONAT (6 SEPARATE SLICES)
// =========================================
function createSixSlicesDonutSVG(glazeColor, shineColor, crumbColor) {
  const angles = [0, 60, 120, 180, 240, 300];
  const slicesMarkup = angles.map((deg) => {
    const rad = ((deg - 60) * Math.PI) / 180;
    const dx = (Math.cos(rad) * 2.4).toFixed(2);
    const dy = (Math.sin(rad) * 2.4).toFixed(2);
    return `
      <g transform="translate(${dx}, ${dy}) rotate(${deg}, 60, 60)">
        <path d="M 62.6 15.1 A 45 45 0 0 1 97.6 35.3 L 70.9 53.1 A 13 13 0 0 0 60.8 47.0 Z"
              fill="${glazeColor}" stroke="#102A54" stroke-width="2" stroke-linejoin="round" />
        <path d="M 65 21 A 39 39 0 0 1 90 36"
              fill="none" stroke="${shineColor}" stroke-width="2.4" stroke-linecap="round" opacity="0.75" />
        <circle cx="77" cy="31" r="2.7" fill="${crumbColor}" />
      </g>
    `;
  }).join("");

  return `
    <svg viewBox="0 0 120 120" width="92" height="92" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="67" rx="46" ry="43" fill="rgba(16,42,84,0.12)" />
      ${slicesMarkup}
    </svg>
  `;
}

// =========================================
// RENDER KARTU MENU & OPSI MODAL
// =========================================
const regularGrid = document.getElementById("regularGrid");
const specialGrid = document.getElementById("specialGrid");
const donutSelect = document.getElementById("donutSelect");

function renderMenuCard(item, isSpecial = false) {
  const card = document.createElement("article");
  card.className = "donut-card";
  card.innerHTML = `
    <span class="price-bubble ${isSpecial ? 'special-price' : ''}">${item.price}</span>
    <div class="donut-icon-wrap">
      ${createSixSlicesDonutSVG(item.glaze, item.shine, item.crumb)}
    </div>
    <div class="donut-name-pill">${item.name}</div>
  `;
  card.addEventListener("click", () => openOrderModal(`${item.name} (${item.price})`));
  return card;
}

regularMenu.forEach((item) => {
  regularGrid.appendChild(renderMenuCard(item, false));
  const opt = document.createElement("option");
  opt.value = `${item.name} (${item.price})`;
  opt.textContent = `${item.name} — ${item.price}`;
  donutSelect.appendChild(opt);
});

specialMenu.forEach((item) => {
  specialGrid.appendChild(renderMenuCard(item, true));
  const opt = document.createElement("option");
  opt.value = `${item.name} (${item.price})`;
  opt.textContent = `${item.name} [Special] — ${item.price}`;
  donutSelect.appendChild(opt);
});

// =========================================
// FILTER KATEGORI MENU (SPA)
// =========================================
const tabBtns = document.querySelectorAll(".tab-btn");
const menuGroups = document.querySelectorAll(".menu-group");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    menuGroups.forEach((group) => {
      if (filter === "all" || group.getAttribute("data-category") === filter) {
        group.style.display = "block";
      } else {
        group.style.display = "none";
      }
    });
  });
});

// =========================================
// NAVBAR MOBILE & MODAL WHATSAPP
// =========================================
const hamburgerBtn = document.getElementById("hamburgerBtn");
const navLinks = document.getElementById("navLinks");

hamburgerBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

const orderModal = document.getElementById("orderModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const openModalBtns = document.querySelectorAll(".open-order-modal");
const waOrderForm = document.getElementById("waOrderForm");
const copyFeedback = document.getElementById("copyFeedback");

function openOrderModal(presetDonut = null) {
  if (presetDonut) {
    donutSelect.value = presetDonut;
  }
  copyFeedback.textContent = "";
  orderModal.classList.add("active");
  orderModal.setAttribute("aria-hidden", "false");
}

function closeOrderModal() {
  orderModal.classList.remove("active");
  orderModal.setAttribute("aria-hidden", "true");
}

openModalBtns.forEach((btn) => btn.addEventListener("click", () => openOrderModal()));
closeModalBtn.addEventListener("click", closeOrderModal);
orderModal.addEventListener("click", (e) => {
  if (e.target === orderModal) closeOrderModal();
});

waOrderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("custName").value.trim();
  const varian = donutSelect.value;
  const jumlah = document.getElementById("qtyInput").value;
  const outlet = document.getElementById("outletSelect").value;
  const catatan = document.getElementById("custNote").value.trim();

  let formatPesan =
    `Halo WOYDONAT! Saya mau order:\n` +
    `• Nama: ${nama}\n` +
    `• Varian: ${varian}\n` +
    `• Jumlah: ${jumlah}\n` +
    `• Outlet: ${outlet}\n`;

  if (catatan) {
    formatPesan += `• Catatan: ${catatan}\n`;
  }

  formatPesan += `Mohon info ketersediaan stoknya ya kak!`;

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formatPesan)}`;
  copyFeedback.textContent = "Mengarahkan ke chat WhatsApp WOYDONAT!...";

  window.open(waUrl, "_blank", "noopener");
});
