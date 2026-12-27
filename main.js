(function () {
  function initGlowMenu() {
    var openBtn = document.getElementById("menuOpenBtn");
    var closeBtn = document.getElementById("menuCloseBtn");
    var drawer = document.getElementById("mobileDrawer");
    var backdrop = document.getElementById("drawerBackdrop");

    if (!drawer || !openBtn) return;
    if (openBtn.dataset.ggBound === "1" || drawer.dataset.ggBound === "1") return;

    openBtn.dataset.ggBound = "1";
    drawer.dataset.ggBound = "1";

    function setDrawer(isOpen) {
      drawer.classList.toggle("is-open", isOpen);
      drawer.classList.toggle("open", isOpen);
      drawer.setAttribute("aria-hidden", isOpen ? "false" : "true");
      document.body.style.overflow = isOpen ? "hidden" : "";

      if (backdrop) {
        backdrop.classList.toggle("is-open", isOpen);
        backdrop.classList.toggle("open", isOpen);
        backdrop.setAttribute("aria-hidden", isOpen ? "false" : "true");
      }
    }

    openBtn.addEventListener("click", function (e) {
      e.preventDefault();
      var currentlyOpen = drawer.classList.contains("is-open") || drawer.classList.contains("open");
      setDrawer(!currentlyOpen);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function (e) {
        e.preventDefault();
        setDrawer(false);
      });
    }

    if (backdrop) {
      backdrop.addEventListener("click", function () {
        setDrawer(false);
      });
    }

    drawer.addEventListener("click", function (e) {
      if (e.target === drawer || e.target.closest("a")) {
        setDrawer(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setDrawer(false);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGlowMenu);
  } else {
    initGlowMenu();
  }
})();
