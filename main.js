(function () {
  const drawer = document.getElementById("mobileDrawer");
  const openBtn = document.getElementById("menuOpenBtn");
  const closeBtn = document.getElementById("menuCloseBtn");

  if (!drawer) return;

  function setDrawer(open) {
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (openBtn) {
    openBtn.addEventListener("click", (e) => {
      e.preventDefault();
      setDrawer(true);
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      setDrawer(false);
    });
  }

  drawer.addEventListener("click", (e) => {
    if (e.target === drawer || e.target.closest("a")) {
      setDrawer(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawer(false);
  });
})();
