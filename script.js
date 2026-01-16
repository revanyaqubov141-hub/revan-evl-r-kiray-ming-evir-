/* =========================
   Mingəçevir Kirayə — JS
   Axtarış, filter, sort, seçilmişlər, modal, tema
   ========================= */

const LISTINGS = [
  {
    id: 101,
    title: "2 otaqlı mənzil — Şəhər mərkəzi",
    type: "Mənzil",
    district: "Mərkəz",
    address: "Mingəçevir, Heydər Əliyev pr. 12",
    price: 450,
    currency: "₼",
    period: "/ay",
    rooms: 2,
    area: 65,
    floor: "5/9",
    furnished: true,
    features: ["Lift", "Kondisioner", "Wi‑Fi", "Mətbəx mebeli"],
    desc: "Mərkəzdə rahat, təmiz mənzil. Market, dayanacaq yaxın. Uzunmüddətli kirayə üstünlükdür.",
    phone: "+994501234567",
    lat: 40.764, lng: 47.06,
    dateAdded: "2026-01-10",
    images: [
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 102,
    title: "3 otaqlı həyət evi — Kür sahili",
    type: "Həyət evi",
    district: "Kür sahili",
    address: "Mingəçevir, Kür sahili (nümunə ünvan)",
    price: 700,
    currency: "₼",
    period: "/ay",
    rooms: 3,
    area: 110,
    floor: "1/1",
    furnished: false,
    features: ["Həyət", "Manqal yeri", "Park yeri"],
    desc: "Geniş həyəti olan sakit məhəllə. Ailə üçün uyğundur. Kommunal şərtlər danışıq yolu ilə.",
    phone: "+994707654321",
    lat: 40.768, lng: 47.07,
    dateAdded: "2026-01-09",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 103,
    title: "1 otaqlı studio — Avtovağzal tərəf",
    type: "Mənzil",
    district: "Avtovağzal tərəf",
    address: "Mingəçevir, avtovağzal yaxınlığı (nümunə)",
    price: 280,
    currency: "₼",
    period: "/ay",
    rooms: 1,
    area: 32,
    floor: "2/5",
    furnished: true,
    features: ["Kondisioner", "Soyuducu", "Paltaryuyan"],
    desc: "Tələbə və ya tək yaşayanlar üçün ideal. Səliqəli, mebelli, giriş-çıxış rahat.",
    phone: "+994552223344",
    lat: 40.761, lng: 47.052,
    dateAdded: "2026-01-05",
    images: [
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 104,
    title: "4 otaqlı villa — Bağlar",
    type: "Villa",
    district: "Bağlar",
    address: "Mingəçevir, bağlar massivi (nümunə)",
    price: 1200,
    currency: "₼",
    period: "/ay",
    rooms: 4,
    area: 200,
    floor: "2/2",
    furnished: true,
    features: ["Hovuz", "Geniş həyət", "Kamera", "Kombi"],
    desc: "Premium yaşayış. Sakit zona. Ailəvi kirayəçilərə üstünlük verilir.",
    phone: "+994509998877",
    lat: 40.775, lng: 47.08,
    dateAdded: "2026-01-03",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 105,
    title: "2 otaqlı mənzil — Kür sahili, panoramalı",
    type: "Mənzil",
    district: "Kür sahili",
    address: "Mingəçevir, sahil xətti (nümunə)",
    price: 520,
    currency: "₼",
    period: "/ay",
    rooms: 2,
    area: 72,
    floor: "8/10",
    furnished: true,
    features: ["Lift", "Balkon", "Kondisioner"],
    desc: "Sahil yaxın, gözəl mənzərə. Səliqəli bina. Depozit şərti var.",
    phone: "+994503331122",
    lat: 40.769, lng: 47.068,
    dateAdded: "2026-01-02",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: 106,
    title: "3 otaqlı mənzil — Mərkəz, geniş plan",
    type: "Mənzil",
    district: "Mərkəz",
    address: "Mingəçevir, mərkəz (nümunə)",
    price: 650,
    currency: "₼",
    period: "/ay",
    rooms: 3,
    area: 95,
    floor: "3/9",
    furnished: false,
    features: ["Lift", "Kombi", "Balkon"],
    desc: "Təmirli, geniş otaqlar. Mebelsizdir, istəyə görə bəzi əşyalar danışıqla.",
    phone: "+994515550011",
    lat: 40.765, lng: 47.058,
    dateAdded: "2025-12-29",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560185127-6a8c0c5c61ae?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
    ]
  }
];

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);

function money(n, currency="₼"){
  const val = Number(n);
  if (!Number.isFinite(val)) return "—";
  return `${currency}${val.toLocaleString("az-AZ")}`;
}

function parseNum(v){
  const x = Number(v);
  return Number.isFinite(x) ? x : null;
}

function dateKey(s){
  // "YYYY-MM-DD" -> number key
  const d = new Date(s + "T00:00:00");
  return Number.isFinite(d.getTime()) ? d.getTime() : 0;
}

/* ---------- State ---------- */
const state = {
  q: "",
  type: "",
  district: "",
  rooms: "",
  minPrice: null,
  maxPrice: null,
  minArea: null,
  maxArea: null,
  furnished: false,
  hasPhoto: false,
  sort: "new",
  showFavoritesOnly: false,
  favorites: new Set(),
  activeListingId: null
};

const LS_FAV = "mk_favorites_v1";
const LS_THEME = "mk_theme_v1";

/* ---------- Init ---------- */
function loadFavorites(){
  try{
    const raw = localStorage.getItem(LS_FAV);
    if(!raw) return;
    const arr = JSON.parse(raw);
    if(Array.isArray(arr)){
      state.favorites = new Set(arr);
    }
  }catch(e){}
}

function saveFavorites(){
  try{
    localStorage.setItem(LS_FAV, JSON.stringify([...state.favorites]));
  }catch(e){}
}

function loadTheme(){
  const t = localStorage.getItem(LS_THEME);
  if (t === "light") document.body.classList.add("light");
  updateThemeBtn();
}

function toggleTheme(){
  document.body.classList.toggle("light");
  localStorage.setItem(LS_THEME, document.body.classList.contains("light") ? "light" : "dark");
  updateThemeBtn();
}

function updateThemeBtn(){
  const btn = $("#themeBtn");
  const light = document.body.classList.contains("light");
  btn.setAttribute("aria-pressed", String(light));
  btn.querySelector(".btn__text").textContent = light ? "Light" : "Dark";
  btn.querySelector(".icon").textContent = light ? "☀" : "☾";
}

function initYear(){
  $("#year").textContent = String(new Date().getFullYear());
}

/* ---------- Filtering + sorting ---------- */
function getFiltered(){
  const q = state.q.trim().toLowerCase();

  let items = LISTINGS.slice();

  if (state.showFavoritesOnly){
    items = items.filter(x => state.favorites.has(x.id));
  }

  if (q){
    items = items.filter(x => {
      const hay = `${x.title} ${x.address} ${x.district} ${x.type}`.toLowerCase();
      return hay.includes(q);
    });
  }

  if (state.type) items = items.filter(x => x.type === state.type);
  if (state.district) items = items.filter(x => x.district === state.district);

  if (state.rooms){
    const r = Number(state.rooms);
    if (r >= 4) items = items.filter(x => x.rooms >= 4);
    else items = items.filter(x => x.rooms === r);
  }

  if (state.minPrice != null) items = items.filter(x => x.price >= state.minPrice);
  if (state.maxPrice != null) items = items.filter(x => x.price <= state.maxPrice);

  if (state.minArea != null) items = items.filter(x => x.area >= state.minArea);
  if (state.maxArea != null) items = items.filter(x => x.area <= state.maxArea);

  if (state.furnished) items = items.filter(x => !!x.furnished);
  if (state.hasPhoto) items = items.filter(x => Array.isArray(x.images) && x.images.length > 0);

  // sort
  const s = state.sort;
  items.sort((a,b) => {
    if (s === "priceAsc") return a.price - b.price;
    if (s === "priceDesc") return b.price - a.price;
    if (s === "areaDesc") return b.area - a.area;
    // new
    return dateKey(b.dateAdded) - dateKey(a.dateAdded);
  });

  return items;
}

/* ---------- UI render ---------- */
function render(){
  const grid = $("#grid");
  const empty = $("#empty");

  const items = getFiltered();

  $("#totalCount").textContent = String(LISTINGS.length);
  $("#visibleCount").textContent = String(items.length);
  $("#resultText").textContent = state.showFavoritesOnly
    ? `Seçilmişlər: ${items.length} elan`
    : `${items.length} elan göstərilir`;

  // avg price
  if (items.length){
    const avg = Math.round(items.reduce((s,x)=>s+x.price,0) / items.length);
    $("#avgPrice").textContent = money(avg);
  }else{
    $("#avgPrice").textContent = "—";
  }

  // favorites count
  $("#favCount").textContent = String(state.favorites.size);

  if (!items.length){
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  grid.innerHTML = items.map(x => cardHTML(x)).join("");

  // attach events
  items.forEach(x => {
    const favBtn = $(`#fav-${x.id}`);
    favBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(x.id);
    });

    const card = $(`#card-${x.id}`);
    card?.addEventListener("click", () => openModal(x.id));

    const detailsBtn = $(`#details-${x.id}`);
    detailsBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      openModal(x.id);
    });
  });
}

function cardHTML(x){
  const img = (x.images && x.images[0]) ? x.images[0] : "";
  const fav = state.favorites.has(x.id);

  const tags = [
    `${x.rooms} otaq`,
    `${x.area} m²`,
    x.furnished ? "Mebelli" : "Mebelsiz",
    x.district
  ];

  return `
    <article id="card-${x.id}" class="card" tabindex="0" role="button" aria-label="${escapeHtml(x.title)}">
      <div class="card__media">
        ${img ? `<img src="${img}" alt="${escapeHtml(x.title)}">` : `<div style="height:100%"></div>`}
        <button id="fav-${x.id}" class="card__fav ${fav ? "active":""}" type="button" aria-label="Seçilmişlər">
          ${fav ? "❤" : "♡"}
        </button>
      </div>

      <div class="card__body">
        <h3 class="card__title">${escapeHtml(x.title)}</h3>
        <div class="card__sub">${escapeHtml(x.address)}</div>

        <div class="meta-row">
          <div class="price">${money(x.price, x.currency)} <small>${escapeHtml(x.period)}</small></div>
          <div class="muted small">${escapeHtml(x.type)}</div>
        </div>

        <div class="tags">
          ${tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>

        <div class="card__footer">
          <button id="details-${x.id}" class="btn btn--ghost card__btn" type="button">Detallara bax</button>
        </div>
      </div>
    </article>
  `;
}

function escapeHtml(str){
  return String(str ?? "")
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

/* ---------- Favorites ---------- */
function toggleFavorite(id){
  if (state.favorites.has(id)) state.favorites.delete(id);
  else state.favorites.add(id);
  saveFavorites();
  render();
  // update modal fav text if open
  if (state.activeListingId === id) updateModalFavButton();
}

/* ---------- Modal ---------- */
const modal = $("#modal");
const backdrop = $("#modalBackdrop");

function openModal(id){
  const x = LISTINGS.find(z => z.id === id);
  if (!x) return;
  state.activeListingId = id;

  $("#modalTitle").textContent = x.title;
  $("#modalSub").textContent = `${x.address} • ${x.district}`;

  $("#modalPrice").textContent = `${money(x.price, x.currency)} ${x.period}`;

  // badges
  const badges = [];
  badges.push(x.furnished ? "Mebelli" : "Mebelsiz");
  badges.push(`${x.rooms} otaq`);
  badges.push(`${x.area} m²`);
  $("#modalBadges").innerHTML = badges.map(b => `<span class="badge">${escapeHtml(b)}</span>`).join("");

  // specs
  const specs = [
    {k:"Növ", v:x.type},
    {k:"Ərazi", v:x.district},
    {k:"Otaq", v:String(x.rooms)},
    {k:"Sahə", v:`${x.area} m²`},
    {k:"Mərtəbə", v:x.floor},
    {k:"Tarix", v:x.dateAdded}
  ];
  $("#modalSpecs").innerHTML = specs.map(s => `
    <div class="spec">
      <div class="spec__k">${escapeHtml(s.k)}</div>
      <div class="spec__v">${escapeHtml(s.v)}</div>
    </div>
  `).join("");

  // desc + features
  const featureLine = (x.features && x.features.length)
    ? `\n\n• Xüsusiyyətlər: ${x.features.join(", ")}`
    : "";
  $("#modalDesc").textContent = `${x.desc}${featureLine}`;

  // media
  const imgs = Array.isArray(x.images) ? x.images : [];
  const mainImg = imgs[0] || "";
  const modalImg = $("#modalImg");
  modalImg.src = mainImg || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect width='1200' height='800' fill='%23cccccc'/%3E%3Ctext x='50%25' y='50%25' font-size='48' text-anchor='middle' fill='%23666'%3EŞəkil yoxdur%3C/text%3E%3C/svg%3E";

  $("#modalThumbs").innerHTML = imgs.slice(0,6).map((u, i) => `
    <div class="thumb ${i===0?"active":""}" data-thumb="${i}">
      <img src="${u}" alt="Şəkil ${i+1}">
    </div>
  `).join("");

  $("#modalThumbs").querySelectorAll(".thumb").forEach(el => {
    el.addEventListener("click", () => {
      $("#modalThumbs").querySelectorAll(".thumb").forEach(t => t.classList.remove("active"));
      el.classList.add("active");
      modalImg.src = imgs[Number(el.dataset.thumb)] || mainImg;
    });
  });

  // contact buttons
  const digits = (x.phone || "").replace(/[^\d+]/g, "");
  $("#callBtn").href = digits ? `tel:${digits}` : "#";
  $("#waBtn").href = digits ? `https://wa.me/${digits.replace("+","")}` : "#";

  // maps
  // Default Google Maps query (lat,lng varsa onu istifadə edirik)
  const mapQ = (x.lat && x.lng) ? `${x.lat},${x.lng}` : `${x.address}, Mingəçevir`;
  $("#mapBtn").href = `https://www.google.com/maps?q=${encodeURIComponent(mapQ)}`;

  updateModalFavButton();

  // open
  backdrop.classList.remove("hidden");
  if (typeof modal.showModal === "function"){
    modal.showModal();
  }else{
    // fallback
    modal.setAttribute("open", "true");
  }
}

function updateModalFavButton(){
  const btn = $("#favToggleModal");
  const id = state.activeListingId;
  const on = state.favorites.has(id);
  btn.textContent = on ? "❤ Seçilmişlərdən sil" : "❤ Seçilmişlərə əlavə et";
}

function closeModal(){
  state.activeListingId = null;
  backdrop.classList.add("hidden");
  if (typeof modal.close === "function") modal.close();
  else modal.removeAttribute("open");
}

/* ---------- Wire events ---------- */
function bind(){
  // Search
  $("#q").addEventListener("input", (e) => { state.q = e.target.value; render(); });
  $("#clearSearch").addEventListener("click", () => { state.q = ""; $("#q").value = ""; render(); });

  // Filters
  $("#type").addEventListener("change", (e) => { state.type = e.target.value; render(); });
  $("#district").addEventListener("change", (e) => { state.district = e.target.value; render(); });
  $("#rooms").addEventListener("change", (e) => { state.rooms = e.target.value; render(); });

  $("#minPrice").addEventListener("input", (e) => { state.minPrice = parseNum(e.target.value); render(); });
  $("#maxPrice").addEventListener("input", (e) => { state.maxPrice = parseNum(e.target.value); render(); });
  $("#minArea").addEventListener("input", (e) => { state.minArea = parseNum(e.target.value); render(); });
  $("#maxArea").addEventListener("input", (e) => { state.maxArea = parseNum(e.target.value); render(); });

  $("#furnished").addEventListener("change", (e) => { state.furnished = e.target.checked; render(); });
  $("#hasPhoto").addEventListener("change", (e) => { state.hasPhoto = e.target.checked; render(); });

  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });

  // Reset
  $("#resetBtn").addEventListener("click", resetFilters);
  $("#emptyReset").addEventListener("click", resetFilters);

  // Quick chips
  document.querySelectorAll(".chip").forEach(ch => {
    ch.addEventListener("click", () => applyQuick(ch.dataset.quick || ""));
  });

  // Favorites view toggle
  $("#favoritesBtn").addEventListener("click", () => {
    state.showFavoritesOnly = !state.showFavoritesOnly;
    $("#favoritesBtn").setAttribute("aria-pressed", String(state.showFavoritesOnly));
    render();
  });

  // Theme
  $("#themeBtn").addEventListener("click", toggleTheme);

  // Modal
  $("#closeModal").addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);

  $("#favToggleModal").addEventListener("click", () => {
    if (state.activeListingId != null) toggleFavorite(state.activeListingId);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape"){
      // close modal if open
      if (modal.open || modal.hasAttribute("open")) closeModal();
    }
  });
}

function resetFilters(){
  state.q = ""; $("#q").value = "";
  state.type = ""; $("#type").value = "";
  state.district = ""; $("#district").value = "";
  state.rooms = ""; $("#rooms").value = "";

  state.minPrice = null; $("#minPrice").value = "";
  state.maxPrice = null; $("#maxPrice").value = "";
  state.minArea = null; $("#minArea").value = "";
  state.maxArea = null; $("#maxArea").value = "";

  state.furnished = false; $("#furnished").checked = false;
  state.hasPhoto = false; $("#hasPhoto").checked = false;

  state.sort = "new"; $("#sort").value = "new";
  state.showFavoritesOnly = false; $("#favoritesBtn").setAttribute("aria-pressed", "false");

  render();
}

function applyQuick(q){
  // formats:
  // type:Mənzil | rooms:2 | furnished:true | priceMax:500
  if (!q.includes(":")) return;
  const [k, vRaw] = q.split(":");
  const v = (vRaw ?? "").trim();

  if (k === "type"){
    state.type = v;
    $("#type").value = v;
  }
  if (k === "rooms"){
    state.rooms = v;
    $("#rooms").value = v;
  }
  if (k === "furnished"){
    state.furnished = (v === "true");
    $("#furnished").checked = state.furnished;
  }
  if (k === "priceMax"){
    state.maxPrice = parseNum(v);
    $("#maxPrice").value = String(v);
  }
  render();
}

/* ---------- Start ---------- */
(function main(){
  loadFavorites();
  loadTheme();
  initYear();
  bind();
  render();
})();
