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
(function () {
  function initGlowMenu() {
    var openBtn = document.getElementById('menuOpenBtn');
    var closeBtn = document.getElementById('menuCloseBtn');
    var drawer = document.getElementById('mobileDrawer');
    var backdrop = document.getElementById('drawerBackdrop');
    if (!openBtn || !drawer || openBtn.dataset.ggBound) return;
    openBtn.dataset.ggBound = '1';

    function setOpen(isOpen) {
      drawer.classList.toggle('is-open', isOpen);
      drawer.classList.toggle('open', isOpen);
      drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      if (backdrop) {
        backdrop.classList.toggle('is-open', isOpen);
        backdrop.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      }
    }

    openBtn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();
      setOpen(!drawer.classList.contains('is-open'));
    }, true);

    if (closeBtn) {
      closeBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        setOpen(false);
      }, true);
    }

    if (backdrop) {
      backdrop.addEventListener('click', function () {
        setOpen(false);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlowMenu);
  } else {
    initGlowMenu();
  }
})();
