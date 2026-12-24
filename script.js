// Light / Dark Mode Toggle (Bright default)
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
// The saved choice is applied in the page head, before first paint.
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("ns-theme", next); } catch { /* storage blocked: the choice lasts for this visit */ }
  });
}

// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
if (menuBtn && navMenu) {
  const setMenu = (open) => {
    navMenu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  menuBtn.addEventListener("click", () => setMenu(!navMenu.classList.contains("open")));
  navMenu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => setMenu(false))
  );
}

// Live Mohali IST Time inside "OPEN NOW" pill
const mohaliTime = document.getElementById("mohaliTime");
function updateClock() {
  if (!mohaliTime) return;
  try {
    const t = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
    mohaliTime.textContent = `${t} IST · Phase 5, Mohali`;
  } catch {
    mohaliTime.textContent = "24 Hours · Phase 5, Mohali";
  }
}
updateClock();
setInterval(updateClock, 30000);

// Interactive "What We Stock" Categories -> Click to Reveal Real Brand Logos + "+ Many More"
const CATEGORIES = {
  imported: {
    title: "Imported & Global",
    desc: "Hard-to-find global chocolates, biscuits & drinks — fresh on our Mohali shelves.",
    items: [
      { img: "assets/brands/mrbeast-feastables.png", alt: "Feastables" },
      { img: "assets/brands/lotus-biscoff.png", alt: "Lotus Biscoff" },
      { img: "assets/brands/lindt.png", alt: "Lindt" },
      { img: "assets/brands/takis.png", alt: "Takis" },
      { img: "assets/brands/prime.svg", alt: "Prime" },
    ],
    more: "+ 100s More Imported Finds",
  },
  snacks: {
    title: "Snacks & Munchies",
    desc: "Sweet, salty, crunchy & late-night favourites stocked for every craving.",
    items: [
      { img: "assets/brands/cadbury-dairy-milk.png", alt: "Cadbury" },
      { img: "assets/brands/kitkat.svg", alt: "KitKat" },
      { img: "assets/brands/lays.png", alt: "Lay's" },
      { img: "assets/brands/pringles.png", alt: "Pringles" },
      { img: "assets/brands/takis.png", alt: "Takis" },
    ],
    more: "+ 200+ Snacks & Chocolates",
  },
  drinks: {
    title: "Chilled Drinks & Energy",
    desc: "Ice-cold soft drinks, iced coffee, hydration & energy cans ready 24×7.",
    items: [
      { img: "assets/brands/red-bull.svg", alt: "Red Bull" },
      { img: "assets/brands/monster-energy.png", alt: "Monster Energy" },
      { img: "assets/brands/starbucks.svg", alt: "Starbucks" },
      { img: "assets/brands/prime.svg", alt: "Prime Hydration" },
      { text: "Ice Cubes & Mixers" },
    ],
    more: "+ Full Chiller Wall In-Store",
  },
  trending: {
    title: "Trending & New-Age D2C",
    desc: "Shark Tank favourites, protein snacks & viral Indian brands everyone asks for.",
    items: [
      { img: "assets/brands/skippi.png", alt: "Skippi" },
      { img: "assets/brands/beyond-snack.png", alt: "Beyond Snack" },
      { img: "assets/brands/lets-try.png", alt: "Let's Try" },
      { img: "assets/brands/alpino.png", alt: "Alpino" },
      { img: "assets/brands/mrbeast-feastables.png", alt: "Feastables" },
    ],
    more: "+ New Drops Every Week",
  },
  daily: {
    title: "Daily Groceries & Dairy",
    desc: "Your quick 2-minute run for milk, bread, eggs, Maggi, biscuits & everyday pantry staples.",
    items: [
      { text: "Fresh Milk & Curd" },
      { text: "Bread, Buns & Eggs" },
      { text: "Instant Noodles & Pasta" },
      { text: "Tea, Coffee & Sugar" },
      { text: "Personal Care & Cosmetics" },
    ],
    more: "+ 1,500+ Daily Essentials",
  },
  party: {
    title: "Party, Ice Cream Cakes & More",
    desc: "Last-minute birthday plans, midnight house parties & everyday electronics sorted.",
    items: [
      { text: "Ice Cream Cakes" },
      { text: "Party Ice Bags & Cups" },
      { text: "Chilled Sodas & Tonics" },
      { text: "Chargers & Cables" },
      { text: "Candles & Gifting" },
    ],
    more: "+ Everything Else In-Store",
  },
};

const catGrid = document.getElementById("catGrid");
const drawerTitle = document.getElementById("drawerTitle");
const drawerDesc = document.getElementById("drawerDesc");
const drawerLogos = document.getElementById("drawerLogos");

function renderCategory(key) {
  const data = CATEGORIES[key];
  if (!data || !drawerLogos) return;
  drawerTitle.textContent = data.title;
  drawerDesc.textContent = data.desc;
  drawerLogos.innerHTML =
    data.items
      .map((item) =>
        item.img
          ? `<div class="dlogo"><img src="${item.img}" alt="${item.alt}" /></div>`
          : `<div class="dlogo text-pill">${item.text}</div>`
      )
      .join("") + `<div class="dlogo more-tile">${data.more}</div>`;
}

if (catGrid) {
  catGrid.querySelectorAll(".cat-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      catGrid.querySelectorAll(".cat-card").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderCategory(btn.dataset.cat);
    });
  });
  renderCategory("imported");
}

// Franchise Application -> Direct WhatsApp to Harsh
const form = document.getElementById("franchiseForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const lines = [
      "Hi Harsh, I'm applying for a Never Sleep 24x7 Franchise:",
      `• Name: ${d.get("name") || ""}`,
      `• Phone: ${d.get("phone") || ""}`,
      `• City / State: ${d.get("city") || ""}`,
      `• Location: ${d.get("space") || ""}`,
      d.get("notes") ? `• Notes: ${d.get("notes")}` : "",
    ].filter(Boolean);
    window.open(
      `https://wa.me/919255570777?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener"
    );
  });
}
