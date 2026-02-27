document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "favorites_products";

  function getFavorites() {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY)) || []);
    } catch {
      return new Set();
    }
  }

  function saveFavorites(set) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
  }

  function setBtnState(btn, isActive) {
    const off = btn.querySelector(".favorite-off");
    const on = btn.querySelector(".favorite-on");

    if (!off || !on) return;

    if (isActive) {
      off.classList.add("hidden");
      on.classList.remove("hidden");
      btn.classList.add("is-favorite");
    } else {
      on.classList.add("hidden");
      off.classList.remove("hidden");
      btn.classList.remove("is-favorite");
    }
  }

  // ✅ Відновити стан для всіх кнопок на сторінці
  function applyFavoritesToDOM(favs) {
    document.querySelectorAll(".favorite-btn").forEach((btn) => {
      const id = btn.dataset.productId;
      setBtnState(btn, favs.has(String(id)));
    });
  }

  const favorites = getFavorites();
  applyFavoritesToDOM(favorites);

  // ✅ Делегування: працює і для динамічно доданих товарів
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".favorite-btn");
    if (!btn) return;

    e.preventDefault();

    const id = String(btn.dataset.productId);
    if (!id) return;

    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);

    saveFavorites(favorites);
    setBtnState(btn, favorites.has(id));
  });

  // ✅ Якщо ти підвантажуєш товари через JS (insertAdjacentHTML),
  // після додавання нових карточок викликай:
  // window.applyFavorites?.();
  window.applyFavorites = () => applyFavoritesToDOM(getFavorites());
});