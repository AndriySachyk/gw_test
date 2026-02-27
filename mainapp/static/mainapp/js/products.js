// static/mainapp/js/products.js

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  const LIMIT = Number(grid.dataset.limit || 8);
  const DURATION = 250;

  const categoryButtons = Array.from(document.querySelectorAll(".category-btn"));
  const loadMoreBtn = document.getElementById("load-more-btn");
  const allProducts = Array.from(grid.querySelectorAll(".product-item"));

  let currentCategoryId = null;
  let visibleCount = 0;

  // Hide product
  function hideEl(el, animate) {
    if (!animate) {
      el.classList.add("is-hidden");
      el.style.display = "none";
      return;
    }

    el.classList.add("is-hidden");
    setTimeout(() => {
      if (el.classList.contains("is-hidden")) el.style.display = "none";
    }, DURATION);
  }

  // Show product
  function showEl(el, animate) {
    el.style.display = "flex";

    if (!animate) {
      el.classList.remove("is-hidden");
      return;
    }

    void el.offsetHeight;
    el.classList.remove("is-hidden");
  }

  // Get filtered products
  function getFiltered() {
    if (!currentCategoryId) return allProducts;
    return allProducts.filter(p => p.dataset.categoryId === currentCategoryId);
  }

  // Update load more button
  function updateButton(total) {
    if (!loadMoreBtn) return;
    loadMoreBtn.style.display = visibleCount < total ? "block" : "none";
  }

  // Render products
  function render({ reset = false, animate = false } = {}) {
    const filtered = getFiltered();

    if (reset) visibleCount = 0;

    allProducts.forEach(p => hideEl(p, false));

    const nextCount = Math.min(filtered.length, visibleCount + LIMIT);

    for (let i = 0; i < nextCount; i++) {
      showEl(filtered[i], animate);
    }

    visibleCount = nextCount;
    updateButton(filtered.length);
  }

  // Activate category
  function activateCategory(btn) {
    currentCategoryId = btn.dataset.categoryId;

    categoryButtons.forEach(b => {
      b.classList.remove("text-black", "font-bold", "underline");
      b.classList.add("text-[#A6A6A6]", "font-normal");
    });

    btn.classList.remove("text-[#A6A6A6]", "font-normal");
    btn.classList.add("text-black", "font-bold", "underline");

    render({ reset: true, animate: false });
  }

  categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => activateCategory(btn));
  });

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      render({ reset: false, animate: true });
    });
  }

  if (categoryButtons.length) {
    activateCategory(categoryButtons[0]);
  } else {
    render({ reset: true, animate: false });
  }
});