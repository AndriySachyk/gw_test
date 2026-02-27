
// ============== Мега-меню ==============
document.addEventListener("DOMContentLoaded", () => {
  const megaMenu = document.getElementById("megaMenu");
  const topBtns = document.querySelectorAll(".js-menu-btn");
  const items = document.querySelectorAll(".js-mega-item");
  const submenus = document.querySelectorAll(".js-submenu");

  let closeTimer;

  const showMenu = () => {
    clearTimeout(closeTimer);
    megaMenu.classList.remove("opacity-0", "-translate-y-2", "pointer-events-none");
    megaMenu.classList.add("opacity-100", "translate-y-0", "pointer-events-auto");
  };

  const hideMenu = () => {
    closeTimer = setTimeout(() => {
      megaMenu.classList.add("opacity-0", "-translate-y-2", "pointer-events-none");
      megaMenu.classList.remove("opacity-100", "translate-y-0", "pointer-events-auto");
    }, 120);
  };

  topBtns.forEach(btn => btn.addEventListener("mouseenter", showMenu));
  megaMenu.addEventListener("mouseenter", () => clearTimeout(closeTimer));
  megaMenu.addEventListener("mouseleave", hideMenu);

  items.forEach(btn => {
    btn.addEventListener("mouseenter", () => {
      const targetId = btn.dataset.target;
      if (!targetId) return;

      submenus.forEach(ul => ul.classList.add("hidden"));
      const target = document.getElementById(targetId);
      if (target) target.classList.remove("hidden");
    });
  });

  const first = items[0];
  if (first) first.dispatchEvent(new Event("mouseenter"));
});


// ============== Головний слайдер ==============
document.addEventListener("DOMContentLoaded", () => {
  const el = document.querySelector(".mainSwiper");
  if (!el) return;

  new Swiper(".mainSwiper", {
    loop: true,
    speed: 500,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
});


// ============== Мобільне меню ==============
document.addEventListener("DOMContentLoaded", () => {
  const btnOpen = document.getElementById("mobile-menu-toggle");
  const btnClose = document.getElementById("mobile-menu-close");
  const overlay = document.getElementById("mobileMenuOverlay");
  const menu = document.getElementById("mobileMenu");

  if (!btnOpen || !overlay || !menu) return;

  const openMenu = () => {
    overlay.classList.remove("opacity-0", "invisible");
    overlay.classList.add("opacity-100", "visible");

    menu.classList.remove("-translate-x-full");
    document.body.classList.add("overflow-hidden");
  };

  const closeMenu = () => {
    overlay.classList.remove("opacity-100", "visible");
    overlay.classList.add("opacity-0", "invisible");

    menu.classList.add("-translate-x-full");
    document.body.classList.remove("overflow-hidden");
  };

  btnOpen.addEventListener("click", openMenu);
  btnClose?.addEventListener("click", closeMenu);
  overlay.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  // Accordion inside mobile menu
  const accBtns = menu.querySelectorAll(".mobile-acc-btn");
  const accBlocks = menu.querySelectorAll(".mobile-acc");

  accBtns.forEach((b) => {
    b.addEventListener("click", () => {
      const id = b.dataset.target;
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      // закриваємо інші (якщо хочеш багатократне — прибери цей блок)
      accBlocks.forEach((x) => {
        if (x !== target) x.classList.add("hidden");
      });

      target.classList.toggle("hidden");
    });
  });
});