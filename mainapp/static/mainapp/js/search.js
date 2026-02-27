(() => {

  const SEARCH_URL = "/search/";

  function initLiveSearch(config) {
    const input = document.getElementById(config.inputId);
    const dropdown = document.getElementById(config.dropdownId);
    const resultsBox = document.getElementById(config.resultsId);
    const footer = document.getElementById(config.footerId);
    const viewAll = document.getElementById(config.viewAllId);
    const wrap = document.getElementById(config.wrapId);

    if (!input || !dropdown || !resultsBox || !wrap) return;

    let timer = null;
    let abortController = null;

    const open = () => {
      dropdown.classList.remove("opacity-0", "invisible", "translate-y-2");
      dropdown.classList.add("opacity-100", "visible", "translate-y-0");
    };

    const close = () => {
      dropdown.classList.remove("opacity-100", "visible", "translate-y-0");
      dropdown.classList.add("opacity-0", "invisible", "translate-y-2");

      setTimeout(() => {
        resultsBox.innerHTML = "";
      }, 200);
    };

    const esc = (s) =>
      String(s)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

    function render(items, q) {
      if (!items.length) {
        resultsBox.innerHTML =
          `<span class="font-roboto font-light text-sm text-black my-auto text-center">Нічого не знайдено</span>`;
        footer?.classList.add("hidden");
        open();
        return;
      }

      resultsBox.innerHTML = items.map(p => {
        const oldPrice = p.old_price
          ? `<span class="text-sm text-[#9A9A9A] line-through">${esc(p.old_price)} UAH</span>`
          : "";

        const avail = p.available ? "В наявності" : "Немає в наявності";

        return `
          <a href="#" class="flex gap-3 border-b border-gray-100">
            <img src="${esc(p.image)}" class="w-[60px] h-[70px] object-cover" alt="${esc(p.name)}">
            <div class="flex flex-col gap-2">
              <span class="text-sm text-[#2B2D60]">${esc(p.name)}</span>
              <div class="flex gap-2">
                <span class="text-sm text-[#545454]">${esc(p.price)} UAH</span>
                ${oldPrice}
              </div>
              <span class="text-[10px] text-[#747474]">${avail}</span>
            </div>
          </a>
        `;
      }).join("");

      if (items.length > 4 && footer && viewAll) {
        footer.classList.remove("hidden");
        viewAll.href = `/?query=${encodeURIComponent(q)}`;
      } else {
        footer?.classList.add("hidden");
      }

      open();
    }

    async function doSearch(q) {
      q = (q || "").trim();
      if (q.length < 2) {
        close();
        return;
      }

      if (abortController) abortController.abort();
      abortController = new AbortController();

      resultsBox.innerHTML = `<span class="block py-6 text-center text-sm">Пошук...</span>`;
      footer?.classList.add("hidden");
      open();

      try {
        const url = `${SEARCH_URL}?query=${encodeURIComponent(q)}`;
        const res = await fetch(url, { signal: abortController.signal });
        if (!res.ok) throw new Error("Bad response");
        const data = await res.json();
        render(data.results || [], q);
      } catch (e) {
        if (e.name === "AbortError") return;
        resultsBox.innerHTML = `<span class="block py-6 text-center text-sm text-red-500">Помилка</span>`;
        open();
      }
    }

    input.addEventListener("input", (e) => {
      clearTimeout(timer);
      timer = setTimeout(() => doSearch(e.target.value), 250);
    });

    input.addEventListener("focus", () => {
      if (input.value.trim().length >= 2) doSearch(input.value);
    });

    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) close();
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  // Desktop search
  initLiveSearch({
    inputId: "search-input",
    dropdownId: "search-dropdown",
    resultsId: "search-results",
    footerId: "search-footer",
    viewAllId: "search-view-all",
    wrapId: "search-wrap",
  });

  // Mobile search (якщо додаси mobile dropdown)
  initLiveSearch({
    inputId: "mobile-search-input",
    dropdownId: "mobile-search-dropdown",
    resultsId: "mobile-search-results",
    footerId: "mobile-search-footer",
    viewAllId: "mobile-search-view-all",
    wrapId: "mobile-search-wrap",
  });

})();