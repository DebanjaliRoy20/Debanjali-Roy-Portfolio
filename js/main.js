function portfolioGalleryInit() {
  // Filterizer init
  $(".filter-container").filterizr({
    animationDuration: 0.5,
    easing: "ease-in-out",
    layout: "sameSize",
  });
}

$(document).ready(function () {
  portfolioGalleryInit();
});

(function () {
  var navCollapse = document.getElementById("primaryNav");

  if (!navCollapse || typeof bootstrap === "undefined") {
    return;
  }

  var collapse = bootstrap.Collapse.getOrCreateInstance(navCollapse, {
    toggle: false,
  });

  navCollapse.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (
        window.getComputedStyle(navCollapse).display !== "none" &&
        navCollapse.classList.contains("show")
      ) {
        collapse.hide();
      }
    });
  });
})();

(function () {
  let tabs = document.querySelectorAll(".tab-btn");
  let cards = document.querySelectorAll(".project-card");

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (btn) {
        btn.classList.remove("active");
      });

      tab.classList.add("active");

      let category = tab.dataset.category;

      cards.forEach(function (card) {
        if (category === "all" || card.dataset.category === category) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });
})();
