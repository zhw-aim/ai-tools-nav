// ============================================
// AI Navigation — 交互逻辑
// ============================================

let currentCategory = "all";
let currentSearch = "";

// ── Init ──
document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderProducts();
  bindEvents();
});

// ── Render Category Buttons ──
function renderCategories() {
  const nav = document.getElementById("categoryNav");
  nav.innerHTML = CATEGORIES.map(cat =>
    `<button class="cat-btn ${cat.id === currentCategory ? 'active' : ''}"
             data-category="${cat.id}">
       ${cat.icon} ${cat.name}
     </button>`
  ).join("");
}

// ── Render Products ──
function renderProducts() {
  let filtered = PRODUCTS;

  // Category filter
  if (currentCategory !== "all") {
    filtered = filtered.filter(p => p.category === currentCategory);
  }

  // Search filter
  if (currentSearch.trim()) {
    const kw = currentSearch.trim().toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(kw) ||
      p.tags.some(t => t.toLowerCase().includes(kw)) ||
      p.summary.toLowerCase().includes(kw) ||
      p.bestFor.toLowerCase().includes(kw) ||
      (p.review && p.review.toLowerCase().includes(kw))
    );
  }

  // Update UI
  document.getElementById("productCount").textContent = PRODUCTS.length;
  document.getElementById("resultsInfo").textContent =
    filtered.length === PRODUCTS.length
      ? `共 ${PRODUCTS.length} 款产品`
      : `找到 ${filtered.length} 款（共 ${PRODUCTS.length} 款）`;

  const grid = document.getElementById("productGrid");
  const empty = document.getElementById("emptyState");

  if (filtered.length === 0) {
    grid.innerHTML = "";
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
    grid.innerHTML = filtered.map(p => renderCard(p)).join("");
  }
}

// ── Render Single Card ──
function renderCard(p) {
  const stars = "⭐".repeat(p.rating || 0);
  const isPersonal = p.tags.includes("个人作品");

  return `
    <div class="card" data-id="${p.id}">
      <div class="card-header">
        <span class="card-name">
          <a href="${p.url}" target="_blank" rel="noopener">${p.name}</a>
        </span>
        ${p.rating ? `<span class="card-rating">${stars}</span>` : ""}
      </div>

      <p class="card-summary">${p.summary}</p>

      ${p.review ? `<p class="card-review">💬 ${p.review}</p>` : ""}

      <div class="card-tags">
        ${p.tags.map(t => {
          if (t === "个人作品") return `<span class="tag personal">🏗️ ${t}</span>`;
          return `<span class="tag">${t}</span>`;
        }).join("")}
      </div>

      <div class="card-meta">
        <span class="best-for" title="${p.bestFor}">🎯 ${p.bestFor}</span>
      </div>

      <a href="${p.url}" target="_blank" rel="noopener" class="card-link">访问</a>
    </div>
  `;
}

// ── Bind Events ──
function bindEvents() {
  // Category clicks
  document.getElementById("categoryNav").addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-btn");
    if (!btn) return;

    currentCategory = btn.dataset.category;

    // Update active state
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    renderProducts();
  });

  // Search input (debounced)
  let debounceTimer;
  document.getElementById("searchInput").addEventListener("input", (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      currentSearch = e.target.value;
      renderProducts();
    }, 200);
  });

  // Keyboard shortcut: / to focus search
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== document.getElementById("searchInput")) {
      e.preventDefault();
      document.getElementById("searchInput").focus();
    }
  });
}
