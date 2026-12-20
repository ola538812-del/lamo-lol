const catalog = [
  // أكل (18 عنصر - مطاعم متنوعة)
  { id: 1, name: "وجبة شاورما عربي", store: "مطعم الشام", category: "أكل", rating: 4.8, price: 120, prepMins: 20 },
  { id: 2, name: "بيتزا مارجريتا وسط", store: "بيتزا البلد", category: "أكل", rating: 4.6, price: 145, prepMins: 25 },
  { id: 3, name: "كشري طاجن لحمة", store: "كشري التحرير", category: "أكل", rating: 4.9, price: 90, prepMins: 15 },
  { id: 4, name: "برجر لحم دبل", store: "برجر ستيشن", category: "أكل", rating: 4.7, price: 165, prepMins: 20 },
  { id: 5, name: "وجبة كرسبي 4 قطع", store: "كرانشي هاوس", category: "أكل", rating: 4.8, price: 210, prepMins: 25 },
  { id: 6, name: "ساندويتش شاورما لحم", store: "بيت الشاورما", category: "أكل", rating: 4.7, price: 95, prepMins: 18 },
  { id: 7, name: "كريب ميكس فراخ وجبن", store: "كريبو", category: "أكل", rating: 4.6, price: 110, prepMins: 20 },
  { id: 8, name: "مكرونة نجرسكو فرن", store: "باستا كورنر", category: "أكل", rating: 4.6, price: 130, prepMins: 24 },
  { id: 9, name: "حواوشي بلدي 2 رغيف", store: "فرن الحارة", category: "أكل", rating: 4.6, price: 105, prepMins: 20 },
  { id: 10, name: "فتة شاورما فراخ", store: "مطعم الشام", category: "أكل", rating: 4.8, price: 155, prepMins: 22 },
  { id: 11, name: "بيتزا ببروني وسط", store: "بيتزا البلد", category: "أكل", rating: 4.8, price: 175, prepMins: 25 },
  { id: 12, name: "كشري سادة كبير", store: "كشري التحرير", category: "أكل", rating: 4.7, price: 55, prepMins: 12 },
  { id: 13, name: "سماش برجر تشيز", store: "برجر ستيشن", category: "أكل", rating: 4.9, price: 150, prepMins: 18 },
  { id: 14, name: "ساندويتش زنجر حار", store: "كرانشي هاوس", category: "أكل", rating: 4.7, price: 115, prepMins: 18 },
  { id: 15, name: "فتة لحمة ضاني", store: "مشويات السلطان", category: "أكل", rating: 4.9, price: 240, prepMins: 30 },
  { id: 16, name: "نصف فرخة مشوية فحم", store: "مشويات السلطان", category: "أكل", rating: 4.8, price: 195, prepMins: 28 },
  { id: 17, name: "كريب شوكولاتة وموز", store: "كريبو", category: "أكل", rating: 4.7, price: 85, prepMins: 15 },
  { id: 18, name: "بطاطس محمرة كبير", store: "بيت الشاورما", category: "أكل", rating: 4.5, price: 55, prepMins: 12 },

  // صيدلية (16 عنصر - صيدليات متنوعة)
  { id: 19, name: "Panadol Extra", store: "صيدلية الأمل", category: "صيدلية", rating: 4.9, price: 50, prepMins: 10 },
  { id: 20, name: "Vitamin C Effervescent", store: "صيدلية النور", category: "صيدلية", rating: 4.7, price: 65, prepMins: 10 },
  { id: 21, name: "قطرة مرطبة للعين", store: "صيدلية الشفاء", category: "صيدلية", rating: 4.8, price: 85, prepMins: 10 },
  { id: 22, name: "مقياس حرارة ديجيتال", store: "صيدلية الحياة", category: "صيدلية", rating: 4.9, price: 190, prepMins: 12 },
  { id: 23, name: "غسول وجه للبشرة الدهنية", store: "صيدلية العزبي", category: "صيدلية", rating: 4.8, price: 220, prepMins: 12 },
  { id: 24, name: "أوميجا 3 كبسولات", store: "صيدلية دوائي", category: "صيدلية", rating: 4.9, price: 260, prepMins: 12 },
  { id: 25, name: "شاش معقم ولاصق طبي", store: "صيدلية الرحمة", category: "صيدلية", rating: 4.6, price: 35, prepMins: 8 },
  { id: 26, name: "كحول طبي 70% 500 مل", store: "صيدلية السلام", category: "صيدلية", rating: 4.7, price: 45, prepMins: 8 },
  { id: 27, name: "زنك + فيتامين د3", store: "صيدلية الشفاء", category: "صيدلية", rating: 4.7, price: 140, prepMins: 10 },
  { id: 28, name: "بخاخ أنف بمحلول ملحي", store: "صيدلية الحياة", category: "صيدلية", rating: 4.6, price: 60, prepMins: 10 },
  { id: 29, name: "كمادات جل باردة وساخنة", store: "صيدلية العزبي", category: "صيدلية", rating: 4.8, price: 95, prepMins: 12 },
  { id: 30, name: "معجون أسنان حساس", store: "صيدلية دوائي", category: "صيدلية", rating: 4.7, price: 78, prepMins: 10 },
  { id: 31, name: "بلاستر جروح متنوع", store: "صيدلية الرحمة", category: "صيدلية", rating: 4.5, price: 28, prepMins: 8 },
  { id: 32, name: "كريم مرطب لليدين", store: "صيدلية السلام", category: "صيدلية", rating: 4.7, price: 88, prepMins: 10 },
  { id: 33, name: "محلول عدسات لاصقة", store: "صيدلية النور", category: "صيدلية", rating: 4.8, price: 135, prepMins: 10 },
  { id: 34, name: "أقراص استحلاب للحلق", store: "صيدلية الأمل", category: "صيدلية", rating: 4.6, price: 42, prepMins: 8 },

  // سوبر ماركت (16 عنصر - سوبر ماركت متنوعة)
  { id: 35, name: "لبن كامل الدسم 1 لتر", store: "سوبر ماركت الخير", category: "سوبر ماركت", rating: 4.8, price: 42, prepMins: 15 },
  { id: 36, name: "أرز مصري 1 كجم", store: "هايبر البركة", category: "سوبر ماركت", rating: 4.7, price: 35, prepMins: 12 },
  { id: 37, name: "زيت عباد الشمس 1 لتر", store: "ماركت الوفاء", category: "سوبر ماركت", rating: 4.7, price: 92, prepMins: 15 },
  { id: 38, name: "بيض أبيض كرتونة 30 بيضة", store: "سوق المدينة", category: "سوبر ماركت", rating: 4.8, price: 165, prepMins: 18 },
  { id: 39, name: "بن سادة مطحون 250 جم", store: "محمصة الشرق", category: "سوبر ماركت", rating: 4.9, price: 145, prepMins: 15 },
  { id: 40, name: "سمن طبيعي 700 جم", store: "ألبان الريف", category: "سوبر ماركت", rating: 4.8, price: 295, prepMins: 18 },
  { id: 41, name: "مسحوق غسيل 2.5 كجم", store: "هايبر لمو", category: "سوبر ماركت", rating: 4.8, price: 235, prepMins: 20 },
  { id: 42, name: "عسل نحل طبيعي 500 جم", store: "مناحل الوادي", category: "سوبر ماركت", rating: 4.9, price: 240, prepMins: 15 },
  { id: 43, name: "سكر أبيض 1 كجم", store: "هايبر البركة", category: "سوبر ماركت", rating: 4.6, price: 36, prepMins: 15 },
  { id: 44, name: "مكرونة قلم 400 جم", store: "ماركت الوفاء", category: "سوبر ماركت", rating: 4.5, price: 22, prepMins: 12 },
  { id: 45, name: "جبنة بيضاء علبة 500 جم", store: "ألبان الريف", category: "سوبر ماركت", rating: 4.7, price: 74, prepMins: 14 },
  { id: 46, name: "شاي فتلة 100 كيس", store: "سوق المدينة", category: "سوبر ماركت", rating: 4.8, price: 98, prepMins: 12 },
  { id: 47, name: "تونة قطع في زيت", store: "سوبر ماركت الخير", category: "سوبر ماركت", rating: 4.6, price: 68, prepMins: 12 },
  { id: 48, name: "مناديل ورقية 3 رول", store: "هايبر لمو", category: "سوبر ماركت", rating: 4.6, price: 52, prepMins: 14 },
  { id: 49, name: "شوفان كامل 500 جم", store: "ماركت الوفاء", category: "سوبر ماركت", rating: 4.7, price: 54, prepMins: 12 },
  { id: 50, name: "زبدة طبيعية 200 جم", store: "ألبان الريف", category: "سوبر ماركت", rating: 4.8, price: 115, prepMins: 14 }
];

let activeCategory = "الكل";
let selectedStore = null;

const storesMeta = [
  { name: "مطعم الشام", category: "أكل", prepMins: 20, rating: 4.8, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&q=80" },
  { name: "بيتزا البلد", category: "أكل", prepMins: 25, rating: 4.6, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80" },
  { name: "صيدلية الأمل", category: "صيدلية", prepMins: 10, rating: 4.9, image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&q=80" },
  { name: "صيدلية النور", category: "صيدلية", prepMins: 12, rating: 4.7, image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=600&q=80" },
  { name: "سوبر ماركت الخير", category: "سوبر ماركت", prepMins: 15, rating: 4.8, image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80" }
];
const cart = [];

const catalogEl = document.getElementById("items-list") || document.getElementById("catalog") || document.querySelector(".grid, .catalog, #items, .items");
const cartItemsEl = document.getElementById("cart-items") || document.getElementById("cartItems") || document.getElementById("cart") || document.querySelector(".cart-items");
const summaryEl = document.getElementById("summary") || document.getElementById("cartSummary") || document.querySelector(".summary");
const zoneEl = document.getElementById("zone") || document.getElementById("deliveryZone") || document.querySelector("select");
const landmarkEl = document.getElementById("landmark") || document.querySelector("input[type='text']");
const placeOrderBtn = document.getElementById("place-order-btn") || document.getElementById("placeOrderBtn") || document.getElementById("place-order") || document.querySelector("button[type='submit']");
const searchInput = document.getElementById("search-input");
let searchQuery = "";
let sortBy = "featured";
function normalizeAr(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[\u064B-\u065F]/g, "")
    .trim();
}
function renderCatalog() {
  if (!catalogEl) return;

  const searchEl = document.getElementById("search-input");
  const q = normalizeAr(searchEl ? searchEl.value : "");

  const catSelectEl = document.getElementById("category-select");
  if (catSelectEl) activeCategory = catSelectEl.value;

  const sortEl = document.getElementById("sort-select");
  if (sortEl) sortBy = sortEl.value;

  const sortFn = function (a, b) {
    if (sortBy === "price-asc") return Number(a.price) - Number(b.price);
    if (sortBy === "price-desc") return Number(b.price) - Number(a.price);
    if (sortBy === "name-asc") return String(a.name).localeCompare(String(b.name), "ar");
    return Number(b.rating) - Number(a.rating);
  };
  if (q) {
    const matchedProducts = catalog.filter(function (item) {
  const okCat = activeCategory === "الكل" || normalizeAr(item.category) === normalizeAr(activeCategory);
  const text = normalizeAr(item.name) + " " + normalizeAr(item.store) + " " + normalizeAr(item.category);
  const okQuery = !q || text.indexOf(q) !== -1;
  return okCat && okQuery;
}).sort(sortFn);
    catalogEl.innerHTML = matchedProducts.length
      ? matchedProducts.map(function (item) {
          return (
            '<div class="product-card"><h3>' + item.name + '</h3>' +
            '<p>' + item.store + ' • ' + item.category + ' • ⭐ ' + item.rating + '</p>' +
            '<p>السعر: <strong>' + item.price + '</strong> ج.م</p>' +
            '<button class="add-btn" data-id="' + item.id + '">أضف إلى السلة</button></div>'
          );
        }).join("")
      : '<p>مفيش منتجات مطابقة للبحث ده.</p>';

    bindAddButtons();
    return;
  }

  if (!selectedStore) {
    const storeNamesFromCatalog = Array.from(new Set(catalog.map(function (i) { return i.store; })));
    const stores = storeNamesFromCatalog.map(function (storeName) {
      const meta = storesMeta.find(function (m) { return normalizeAr(m.name) === normalizeAr(storeName); });
      const itemsOfStore = catalog.filter(function (i) { return i.store === storeName; });
      const firstItem = itemsOfStore[0] || {};
      const avgRating = itemsOfStore.length
        ? (itemsOfStore.reduce(function (s, x) { return s + (Number(x.rating) || 0); }, 0) / itemsOfStore.length).toFixed(1)
        : "4.5";
      return {
        name: storeName,
        category: meta ? meta.category : "عام",
        prepMins: meta ? meta.prepMins : 20,
        rating: (meta && meta.rating) || avgRating,
        image: (meta && meta.image) || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80"
      };
    }).filter(function (st) {
      return activeCategory === "الكل" || normalizeAr(st.category) === normalizeAr(activeCategory);
    }).sort(sortFn);

    catalogEl.innerHTML = stores.map(function (st) {
      return (
        '<div class="store-card" data-store="' + st.name + '" style="cursor:pointer;overflow:hidden;">' +
          '<img src="' + st.image + '" alt="' + st.name + '" style="width:100%;height:140px;object-fit:cover;border-radius:10px;margin-bottom:10px;">' +
          '<span class="badge">' + st.category + '</span>' +
          '<h3 style="margin:8px 0 4px;">' + st.name + '</h3>' +
          '<p style="margin:0 0 10px;color:var(--text-muted);">⭐ ' + st.rating + ' • ⏱️ ' + st.prepMins + ' دقيقة</p>' +
          '<button type="button" class="open-store-btn" data-store="' + st.name + '" style="width:100%;">دخول المكان</button>' +
        '</div>'
      );
    }).join("");

    catalogEl.querySelectorAll(".store-card").forEach(function (card) {
      card.addEventListener("click", function () {
        selectedStore = card.dataset.store;
        renderCatalog();
      });
    });
    return;
  }

  const storeItems = catalog.filter(function (item) {
    return normalizeAr(item.store) === normalizeAr(selectedStore);
  }).sort(sortFn);
const backHeader =
    '<div style="grid-column:1/-1;display:flex;align-items:center;justify-content:flex-start;gap:12px;margin-bottom:8px;">' +
      '<h3 style="margin:0;">منتجات ' + selectedStore + '</h3>' +
      '<button type="button" id="back-to-stores-btn">← رجوع للأماكن</button>' +
    '</div>';
  const itemsHtml = storeItems.map(function (item) {
    return (
      '<div class="product-card"><h3>' + item.name + '</h3>' +
      '<p>' + item.store + ' • ' + item.category + ' • ⭐ ' + item.rating + '</p>' +
      '<p>السعر: <strong>' + item.price + '</strong> ج.م</p>' +
      '<button class="add-btn" data-id="' + item.id + '">أضف إلى السلة</button></div>'
    );
  }).join("");

  catalogEl.innerHTML = backHeader + itemsHtml;

  const backBtn = document.getElementById("back-to-stores-btn");
  if (backBtn) {
    backBtn.addEventListener("click", function () {
      selectedStore = null;
      renderCatalog();
    });
  }

  bindAddButtons();
}

function bindAddButtons() {
  catalogEl.querySelectorAll(".add-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      addToCart(Number(btn.dataset.id));
    });
  });
}

let searchTimer;
let catalogRafId = null;

function scheduleCatalogRender() {
  if (catalogRafId) return;
  catalogRafId = requestAnimationFrame(() => {
    catalogRafId = null;
    renderCatalog();
  });
}

document.addEventListener("input", function (e) {
  if (e.target && e.target.id === "search-input") {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(scheduleCatalogRender, 150);
  }
});

document.addEventListener("change", function (e) {
  if (e.target && (e.target.id === "sort-select" || e.target.id === "category-select")) {
    clearTimeout(searchTimer);
    scheduleCatalogRender();
  }
});
window.setCategory = function (category) {
  activeCategory = category;
  selectedStore = null;
  renderCatalog();
};

function addToCart(id) {
  const found = catalog.find((item) => item.id === id);
  if (!found) return;

  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...found, qty: 1 });
  }
  renderCartAndSummary();
}
window.addToCart = addToCart;

window.removeFromCart = function (id) {
  const index = cart.findIndex((c) => c.id === id);
  if (index === -1) return;
  if (cart[index].qty > 1) {
    cart[index].qty -= 1;
  } else {
    cart.splice(index, 1);
  }
  renderCartAndSummary();
};
window.increaseQty = function (id) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += 1;
  renderCartAndSummary();
};

window.deleteItemFromCart = function (id) {
  cart = cart.filter((c) => c.id !== id);
  renderCartAndSummary();
};
function renderCartAndSummary() {
  const selectedOption = zoneEl && zoneEl.options ? zoneEl.options[zoneEl.selectedIndex] : null;
  const deliveryFee = selectedOption ? Number(selectedOption.dataset.fee || 0) : 0;
  const roadMins = selectedOption ? Number(selectedOption.dataset.road || 0) : 0;

  if (cart.length === 0) {
    if (cartItemsEl) {
      cartItemsEl.textContent = "السلة فاضية — اختاري أصناف من الأعلى";
    }
    if (summaryEl) {
      summaryEl.innerHTML =` التوصيل: <strong>${deliveryFee} ج.م</strong> | الطريق المتوقع: <strong>${roadMins} دقيقة</strong>`;
    }
    return; 
  }

  let subtotal = 0;
  let maxPrep = 0;

  if (cartItemsEl) {
  cartItemsEl.innerHTML = "";
  cart.forEach(function (item) {
    subtotal += item.price * item.qty;
    if (item.prepMins > maxPrep) maxPrep = item.prepMins;

    const row = document.createElement("div");
    row.className = "cart-row";

    const info = document.createElement("span");
    info.textContent = item.name + " × " + item.qty + " (" + item.price * item.qty + " ج.م) ";

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.textContent = "+";
    plusBtn.onclick = function () {
      increaseQty(item.id);
    };

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.textContent = "-";
    minusBtn.onclick = function () {
      removeFromCart(item.id);
    };

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.textContent = "حذف";
    delBtn.onclick = function () {
      deleteItemFromCart(item.id);
    };

    row.appendChild(info);
    row.appendChild(plusBtn);
    row.appendChild(minusBtn);
    row.appendChild(delBtn);
    cartItemsEl.appendChild(row);
  });
}

  const total = subtotal + deliveryFee;
  const totalMins = maxPrep + roadMins;

  if (summaryEl) {
    summaryEl.innerHTML =` المجموع: <strong>${subtotal} ج.م</strong> + التوصيل: <strong>${deliveryFee} ج.م</strong> = الإجمالي: <strong>${total} ج.م</strong> | الوقت المتوقع: <strong>~${totalMins} دقيقة</strong>`;
  }
}
if (zoneEl) {
  zoneEl.addEventListener("change", renderCartAndSummary);
}

if (placeOrderBtn) {
  placeOrderBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("السلة فاضية! اختاري منتج واحد على الأقل.");
      return;
    }
    const landmark = landmarkEl ? landmarkEl.value.trim() : "";
    if (!landmark) {
      alert("من فضلك اكتبي أقرب علامة مميزة للعنوان.");
      return;
    }
    alert("تم تأكيد طلبك بنجاح! جاري التجهيز.");
    cart.length = 0;
    renderCartAndSummary();
  });
}

window.addEventListener("DOMContentLoaded", () => {
  const badge = document.querySelector(".badge, header span");
  if (badge) {
    const cats = ["الكل", "أكل", "صيدلية", "سوبر ماركت"];
    badge.textContent = "";
    cats.forEach((c, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = c;
      btn.style.margin = "0 4px";
      btn.style.padding = "2px 8px";
      btn.style.cursor = "pointer";
      btn.addEventListener("click", () => setCategory(c));
      badge.appendChild(btn);
      if (i < cats.length - 1) {
        badge.appendChild(document.createTextNode(" • "));
      }
    });
  }

  renderCatalog();
  renderCartAndSummary();
});
const openCartBtn = document.getElementById("open-cart-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const cartCountEl = document.getElementById("cart-count");

function openCartDrawer() {
  if (cartDrawer) cartDrawer.classList.remove("hidden");
  if (cartOverlay) cartOverlay.classList.remove("hidden");
}

function closeCartDrawer() {
  if (cartDrawer) cartDrawer.classList.add("hidden");
  if (cartOverlay) cartOverlay.classList.add("hidden");
}

if (openCartBtn) openCartBtn.addEventListener("click", openCartDrawer);
if (closeCartBtn) closeCartBtn.addEventListener("click", closeCartDrawer);
if (cartOverlay) cartOverlay.addEventListener("click", closeCartDrawer);

function syncCartBadge() {
  if (!cartCountEl || typeof cart === "undefined") return;
  const totalCount = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  cartCountEl.textContent = totalCount;
}

// تحديث العداد تلقائياً أول ما الصفحة تفتح ومع أي تغيير في السلة
document.addEventListener("DOMContentLoaded", syncCartBadge);
const cartObserverTarget = document.getElementById("cart-items");
if (cartObserverTarget) {
  const observer = new MutationObserver(syncCartBadge);
  observer.observe(cartObserverTarget, { childList: true, subtree: true });
}
const aiToggleBtn = document.getElementById("ai-chat-toggle");
const aiCloseBtn = document.getElementById("ai-chat-close");
const aiWindow = document.getElementById("ai-chat-window");
const aiMessagesEl = document.getElementById("ai-chat-messages");
const aiForm = document.getElementById("ai-chat-form");
const aiInput = document.getElementById("ai-chat-input");
const aiQuickReplies = document.getElementById("ai-quick-replies");

function appendAiMessage(text, sender = "bot") {
  if (!aiMessagesEl) return;
  const div = document.createElement("div");
  div.className = "ai-msg " + sender;
  div.textContent = text;
  aiMessagesEl.appendChild(div);
  aiMessagesEl.scrollTop = aiMessagesEl.scrollHeight;
}

function getLammoReply(userText) {
  const q = userText.toLowerCase();

  if (q.includes("أطلب") || q.includes("أكل") || q.includes("صيدلية") || q.includes("سوبر")) {
    return "في «لَمّو» تقدر تجمع طلباتك من الأكل، الصيدلية، والسوبر ماركت في سلة واحدة ومشوار واحد! اختار الأصناف من الصفحة واضغط على أيقونة السلة فوق لتأكيد الطلب.";
  }
  if (q.includes("مشكلة") || q.includes("موقع") || q.includes("سلة") || q.includes("طلب") || q.includes("بطيء")) {
    return "آسف لأي إزعاج! لو في مشكلة في إضافة صنف أو إتمام الطلب، اكتب تفاصيل المشكلة هنا وهبعتها فوراً كإشعار للإدارة عشان تتعالج.";
  }
  if (q.includes("توصيل") || q.includes("سعر") || q.includes("وقت") || q.includes("منطقة")) {
    return "رسوم التوصيل بتتحدد حسب المنطقة من داخل السلة (بتبدأ من 15 ج.م)، وبيظهر لك الإجمالي والوقت المتوقع قبل تأكيد الطلب مباشرة.";
  }
  if (q.includes("إدارة") || q.includes("مندوب") || q.includes("تواصل") || q.includes("شكوى")) {
    return "تم تسجيل رسالتك وتحويلها لإشعار للإدارة/المندوب. اكتب رقم تليفونك أو علامة مميزة للعنوان لو حابب نرجعلك بسرعة.";
  }

  return "أهلاً بيك في «لَمّو»! أنا مساعدك الذكي؛ اسألني عن الطلبات، التوصيل، أو اكتب أي مشكلة بتواجهك في الموقع وهوصّلها فوراً.";
}

if (aiMessagesEl && aiMessagesEl.children.length === 0) {
  appendAiMessage("أهلاً بيك في «لَمّو» — طلبات كتير في مشوار واحد! تحب أساعدك في إيه النهاردة؟", "bot");
}

if (aiToggleBtn && aiWindow) {
  aiToggleBtn.addEventListener("click", () => {
    aiWindow.classList.toggle("hidden");
  });
}

if (aiCloseBtn && aiWindow) {
  aiCloseBtn.addEventListener("click", () => {
    aiWindow.classList.add("hidden");
  });
}

function handleAiSubmit(text) {
  const clean = text.trim();
  if (!clean) return;
  appendAiMessage(clean, "user");

  // إرسال إشعار داخلي لنظام الإشعارات لو كان متاحاً
  if (typeof window.notifyLammoStaff === "function") {
    window.notifyLammoStaff({
      type: "support_chat",
      title: "رسالة جديدة من مساعد لَمّو",
      body: clean,
      target: "owner"
    });
  }

  setTimeout(() => {
    appendAiMessage(getLammoReply(clean), "bot");
  }, 250);
}

if (aiForm && aiInput) {
  aiForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleAiSubmit(aiInput.value);
    aiInput.value = "";
  });
}

if (aiQuickReplies) {
  aiQuickReplies.addEventListener("click", (e) => {
    const chip = e.target.closest(".ai-chip");
    if (!chip) return;
    handleAiSubmit(chip.dataset.msg || chip.textContent);
  });
}
const alertsToggleBtn = document.getElementById("staff-alerts-toggle");
const alertsCloseBtn = document.getElementById("close-staff-alerts");
const alertsClearBtn = document.getElementById("clear-staff-alerts");
const alertsPanel = document.getElementById("staff-alerts-panel");
const alertsListEl = document.getElementById("staff-alerts-list");
const alertsCountEl = document.getElementById("staff-alerts-count");

const lammoAlerts = [];

function renderStaffAlerts() {
  if (!alertsListEl || !alertsCountEl) return;
  alertsCountEl.textContent = String(lammoAlerts.length);

  if (lammoAlerts.length === 0) {
    alertsListEl.innerHTML = '<div class="staff-alert-empty">لا توجد إشعارات جديدة حتى الآن.</div>';
    return;
  }

  alertsListEl.innerHTML = "";
  lammoAlerts.forEach((alert) => {
    const card = document.createElement("div");
    card.className = "staff-alert-card " + (alert.type === "new_order" ? "order" : "support");

    const meta = document.createElement("div");
    meta.className = "staff-alert-meta";
    meta.textContent = alert.audienceLabel + " • " + alert.time;

    const title = document.createElement("div");
    title.className = "staff-alert-title";
    title.textContent = alert.title;

    const body = document.createElement("div");
    body.textContent = alert.body;

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "staff-alert-copy";
    copyBtn.textContent = "نسخ التفاصيل للمندوب / الإدارة";
    copyBtn.addEventListener("click", () => {
      const shareText = alert.title + "\n" + alert.body + "\nالوقت: " + alert.time;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText).then(() => {
          copyBtn.textContent = "تم النسخ ✓";
          setTimeout(() => {
            copyBtn.textContent = "نسخ التفاصيل للمندوب / الإدارة";
          }, 1500);
        });
      }
    });

    card.appendChild(meta);
    card.appendChild(title);
    card.appendChild(body);
    card.appendChild(copyBtn);
    alertsListEl.appendChild(card);
  });
}

window.notifyLammoStaff = function ({ type = "support_chat", title = "تنبيه جديد", body = "", target = "owner" }) {
  const now = new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
  const audienceLabel =
    target === "both" ? "الإدارة + المندوب" : target === "courier" ? "المندوب" : "الإدارة";

  lammoAlerts.unshift({
    type,
    title,
    body,
    target,
    audienceLabel,
    time: now
  });

  renderStaffAlerts();
};

if (alertsToggleBtn && alertsPanel) {
  alertsToggleBtn.addEventListener("click", () => {
    alertsPanel.classList.toggle("hidden");
  });
}

if (alertsCloseBtn && alertsPanel) {
  alertsCloseBtn.addEventListener("click", () => {
    alertsPanel.classList.add("hidden");
  });
}

if (alertsClearBtn) {
  alertsClearBtn.addEventListener("click", () => {
    lammoAlerts.length = 0;
    renderStaffAlerts();
  });
}

// ربط تلقائي عند الضغط على زر تأكيد الطلب
const orderBtnForAlert = document.getElementById("place-order-btn");
if (orderBtnForAlert) {
  orderBtnForAlert.addEventListener("click", () => {
    const zoneSelect = document.getElementById("zone");
    const landmarkInput = document.getElementById("landmark");
    const summaryNode = document.getElementById("summary");

    const zoneText = zoneSelect && zoneSelect.selectedOptions[0]
      ? zoneSelect.selectedOptions[0].textContent.trim()
      : "غير محدد";
    const landmarkText = landmarkInput && landmarkInput.value.trim()
      ? landmarkInput.value.trim()
      : "لم يُكتب علامة مميزة";
    const summaryText = summaryNode && summaryNode.textContent.trim()
      ? summaryNode.textContent.trim()
      : "راجع تفاصيل السلة";

    const cartSnapshot = typeof cart !== "undefined" && Array.isArray(cart) && cart.length > 0
  ? cart.map((i) => i.name + " × " + (i.qty || 1)).join("، ")
  : "أصناف من السلة";

window.notifyLammoStaff({
      type: "new_order",
      title: "طلب جديد على لَمّو 🛵",
      body: "الأصناف: " + cartSnapshot + " | المنطقة: " + zoneText + " | العنوان: " + landmarkText + " | " + summaryText,
      target: "both"
    });
  });
}
document.addEventListener("DOMContentLoaded", () => {
  const alertsToggleBtn = document.getElementById("staff-alerts-toggle");
  const alertsCloseBtn = document.getElementById("close-staff-alerts");
  const alertsClearBtn = document.getElementById("clear-staff-alerts");
  const alertsPanel = document.getElementById("staff-alerts-panel");

  if (alertsToggleBtn && alertsPanel) {
    alertsToggleBtn.addEventListener("click", () => {
      alertsPanel.classList.toggle("hidden");
    });
  }

  if (alertsCloseBtn && alertsPanel) {
    alertsCloseBtn.addEventListener("click", () => {
      alertsPanel.classList.add("hidden");
    });
  }

  if (alertsClearBtn) {
    alertsClearBtn.addEventListener("click", () => {
      if (Array.isArray(lammoAlerts)) {
        lammoAlerts.length = 0;
      }
      if (typeof renderStaffAlerts === "function") {
        renderStaffAlerts();
      }
    });
  }
});
document.addEventListener("click", function (e) {
  var clickedBtn = e.target.closest("#place-order-btn");
  if (!clickedBtn) return;

  var zoneSelect = document.getElementById("zone");
  var landmarkInput = document.getElementById("landmark");
  var summaryNode = document.getElementById("summary");

  var zoneText = "غير محدد";
  if (zoneSelect && zoneSelect.selectedOptions && zoneSelect.selectedOptions[0]) {
    zoneText = zoneSelect.selectedOptions[0].textContent.trim();
  }

  var landmarkText = "لم يُكتب علامة مميزة";
  if (landmarkInput && landmarkInput.value.trim()) {
    landmarkText = landmarkInput.value.trim();
  }

  var summaryText = "راجع تفاصيل السلة";
  if (summaryNode && summaryNode.textContent.trim()) {
    summaryText = summaryNode.textContent.trim();
  }

  var cartItemsEls = document.querySelectorAll("#cart-drawer .cart-item, #cart-drawer li, .cart-items .cart-item, .cart-items li");
  var extractedItems = [];
  cartItemsEls.forEach(function (el) {
    var txt = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (txt) extractedItems.push(txt);
  });

  var cartSnapshot = extractedItems.length > 0 ? extractedItems.join("، ") : "أصناف من السلة";
  if (typeof cart !== "undefined" && Array.isArray(cart) && cart.length > 0) {
    cartSnapshot = cart.map(function (i) {
      var itemName = i && i.name ? i.name : "صنف";
      var itemQty = i && i.qty ? i.qty : 1;
      return itemName + " × " + itemQty;
    }).join("، ");
  }

  var alertPayload = {
    type: "new_order",
    title: "طلب جديد على لَمّو",
    body: "الأصناف: " + cartSnapshot + " | المنطقة: " + zoneText + " | العنوان: " + landmarkText + " | " + summaryText,
    target: "both"
  };

  if (typeof window.notifyLammoStaff === "function") {
    window.notifyLammoStaff(alertPayload);
  }

  var alertsPanel = document.getElementById("staff-alerts-panel") || document.querySelector(".staff-alerts-panel");
  var alertsList = document.getElementById("staff-alerts-list") ||
    document.querySelector("#staff-alerts-panel ul, #staff-alerts-panel .alerts-list, .staff-alerts-panel ul, .staff-alerts-panel .alerts-list") ||
    alertsPanel;

  if (alertsList) {
    Array.prototype.slice.call(alertsList.children).forEach(function (child) {
      if ((child.textContent || "").indexOf("لا توجد إشعارات جديدة حتى الآن") !== -1) {
        child.style.display = "none";
      }
    });

    var card = document.createElement("div");
    card.style.padding = "10px";
    card.style.margin = "8px 0";
    card.style.borderRadius = "8px";
    card.style.background = "#f8fafc";
    card.style.border = "1px solid #e2e8f0";
    card.innerHTML = "<strong>" + alertPayload.title + "</strong><div style='font-size:12px;margin-top:4px;'>" + alertPayload.body + "</div>";
    alertsList.prepend(card);
  }

  if (alertsPanel) {
    alertsPanel.classList.remove("hidden");
  }
});


(function () {
  const catEl = document.getElementById("category-select");
  const listEl = document.getElementById("items-list");
  if (!catEl || !listEl) return;

  function updateVisibility() {
    if (catEl.value === "الكل") {
      listEl.style.display = "none";
    } else {
      listEl.style.display = "";
    }
  }

  updateVisibility();

  catEl.addEventListener("change", function () {
   
    updateVisibility();
  });
})();
(function () {
  function tuneTrackerAndBox() {
    const itemsList = document.getElementById("items-list");

    // 1. تصغير "متابعة الطلب" ونقلها أسفل صندوق السلة الفعلي
    const trackerNode = Array.from(
      document.querySelectorAll("div, section, aside, button, a, h1, h2, h3, h4, span, p")
    ).find(function (el) {
      return (el.textContent || "").trim() === "متابعة الطلب" && el.children.length === 0;
    });

   if (trackerNode) {
    const trackerBox =
      trackerNode.closest("aside, section, div") || trackerNode;
    trackerBox.style.setProperty("display", "none", "important");
    trackerBox.remove();
  }

  Array.from(document.querySelectorAll("div, p, span, section, article")).forEach(function (el) {
    if (el.textContent && el.textContent.includes("لا يوجد طلب نشط")) {
      const box = el.closest("div, section, article, aside") || el;
      box.style.setProperty("display", "none", "important");
      box.remove();
    }
  });

    // 2. تكبير المربع بالكامل ليظهر بطول مناسب مثل عرض المنتجات
   if (itemsList) {
    itemsList.style.minHeight = "unset";
    itemsList.style.height = "auto";
    itemsList.style.padding = "12px";
    itemsList.style.boxSizing = "border-box";
   if (itemsList) {
    itemsList.style.minHeight = "480px";
    itemsList.style.height = "auto";
    itemsList.style.padding = "16px";
    itemsList.style.boxSizing = "border-box";
  }
  }
}

tuneTrackerAndBox();
window.addEventListener("load", tuneTrackerAndBox);
})();
(function () {
  const heroImg = document.querySelector(".hero-bg-image");
  if (!heroImg) return;

  // يجرب الصور المحلية أولاً وإذا لم تكن موجودة يستخدم صورة مضمونة بلا أخطاء
  const slides = [
    {
      local: "images/1795909525492.jpg",
      fallback: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000&q=80"
    },
    {
      local: "images/8c182eae0137e20705f0f008ebeb1cfb.jpg",
      fallback: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1000&q=80"
    },
    {
      local: "images/f2fd4f8bb9aa183154839ee8c2991419.jpg",
      fallback: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=1000&q=80"
    },
    {
      local: "images/ae607f62757a1587324c5fb884aae268.jpg",
      fallback: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000&q=80"
    },
    {
      local: "images/d4fa443b1e55e8ae62b919c47b2ea114.jpg",
      fallback: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000&q=80"
    },
    {
      local: "images/3f59e3c961063a02173e50e62c210835.jpg",
      fallback: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=1000&q=80"
    },
    {
      local: "images/402792e632ebb2bbfc97f22334ff9543.jpg",
      fallback: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=1000&q=80"
    },
    {
      local: "images/8db2e4f52dadc6289fb2d51742760be9.jpg",
      fallback: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=1000&q=80"
    }
  ];

  let index = 0;

  function applyImageWithFallback(item) {
    heroImg.onerror = () => {
      heroImg.onerror = null;
      heroImg.src = item.fallback;
    };
    heroImg.src = item.local;
  }

  applyImageWithFallback(slides[0]);

  setInterval(() => {
    index = (index + 1) % slides.length;
    const nextItem = slides[index];

    heroImg.classList.add("is-switching");

    setTimeout(() => {
      applyImageWithFallback(nextItem);
      heroImg.style.transition = "none";
      heroImg.style.transform = "scale(1.015)";

      requestAnimationFrame(() => {
        heroImg.style.transition = "";
        heroImg.style.transform = "";
        heroImg.classList.remove("is-switching");
      });
    }, 220);
  }, 1900);
})();
const placeOrderBtnEl = document.getElementById("place-order-btn");
if (placeOrderBtnEl) {
  placeOrderBtnEl.addEventListener("click", function (e) {
    if (!cart.length) return;
    if (document.getElementById("checkout-modal")) {
      e.preventDefault();
      openCheckoutModal();
    }
  });
}

function closeCheckoutModal()
{
  const modal = document.getElementById("checkout-modal");
  if (modal) modal.classList.remove("open");
}
(function initLammoAiChat()
{
  const toggleBtn = document.getElementById("ai-chat-toggle");
  const chatWindow = document.getElementById("ai-chat-window");
  const closeBtn = document.getElementById("ai-chat-close");
  const chatForm = document.getElementById("ai-chat-form");
  const chatInput = document.getElementById("ai-chat-input");
  const messagesEl = document.getElementById("ai-chat-messages");
  const quickRepliesEl = document.getElementById("ai-quick-replies");

  if (!chatWindow || !messagesEl) return;
function appendMessage(sender, text) {
    const row = document.createElement("div");
    row.className = "ai-msg ai-msg--" + sender;
    row.textContent = text;
    messagesEl.appendChild(row);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function replyForMessage(rawText) {
    const q = String(rawText || "").toLowerCase();
    if (q.includes("توصيل") || q.includes("وقت")) {
      return "التوصيل في لمو بيبدأ من 15 ج.م داخل المنطقة وبيزيد حسب البعد، ووقت الطريق التقريبي بيظهر مع اختيار النطاق في السلة.";
    }
    if (q.includes("بكام") || q.includes("كام ") || q.includes("سعر")) {
      const cleanQ = typeof normalizeAr === "function" ? normalizeAr(rawText) : q;
      const matches = (typeof catalog !== "undefined" ? catalog : []).filter((item) => {
        const name = typeof normalizeAr === "function" ? normalizeAr(item.name) : String(item.name || "").toLowerCase();
        return cleanQ.split(/\s+/).some((word) => word.length > 2 && name.includes(word));
      });
      if (matches.length) {
        const top = matches.slice(0, 3).map((item) => `${item.name}: ${item.price} ج.م`).join(" | ");
        return `لقيت لك في القائمة: ${top}`;
      }
      return "مش ظاهر لي سعر صنف محدد بالاسم ده في القائمة دلوقتي.";
    }
    if (q.includes("مشكلة") || q.includes("طلب")) {
      return "لو في مشكلة في الطلب أو العنوان، راجعي خانة النطاق والعلامة المميزة في السلة.";
    }
    if (q.includes("إدارة") || q.includes("مندوب") || q.includes("رسالتي")) {
      return "تم تسجيل رسالتك للعرض التجريبي.";
    }
    return "أهلاً بيكي في مساعد لمو! اسأليني عن الأسعار أو التوصيل.";
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      chatWindow.classList.toggle("hidden");
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      chatWindow.classList.add("hidden");
    });
  }

  if (quickRepliesEl) {
    quickRepliesEl.addEventListener("click", function (e) {
      const chip = e.target.closest(".ai-chip");
      if (!chip) return;
      const msg = chip.dataset.msg || chip.textContent.trim();
      appendMessage("user", msg);
      appendMessage("bot", replyForMessage(msg));
    });
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const msg = chatInput.value.trim();
      if (!msg) return;
      appendMessage("user", msg);
      chatInput.value = "";
      appendMessage("bot", replyForMessage(msg));
    });
  }
})();
document.addEventListener("click", (e) => {
  const toggle = e.target.closest("#ai-chat-toggle, .ai-chat-toggle");
  const closeBtn = e.target.closest("#ai-chat-close, .ai-close-btn");
  const win = document.getElementById("ai-chat-window");
  if (!win) return;
  if (toggle) win.classList.toggle("hidden");
if (closeBtn) {
    win.classList.add("hidden");
    const messagesEl = document.getElementById("ai-chat-messages");
    if (messagesEl) messagesEl.innerHTML = "";
  }
});