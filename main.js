// Ana Sosa — small interactions, no libraries
(function () {
  // mobile menu
  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.textContent = open ? "Close" : "Menu";
    });
  }

  // hero slideshow
  var slides = document.querySelectorAll(".hero-media img");
  var cap = document.querySelector(".hero-caption");
  if (slides.length) {
    var i = 0;
    var show = function (n) {
      slides[i].classList.remove("on");
      i = n % slides.length;
      slides[i].classList.add("on");
      if (cap) cap.textContent = slides[i].dataset.caption || "";
    };
    show(0);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInterval(function () { show(i + 1); }, 4500);
    }
  }

  // image that follows the cursor over the index list
  var peek = document.querySelector(".peek");
  if (peek) {
    document.querySelectorAll("[data-peek]").forEach(function (a) {
      a.addEventListener("mouseenter", function () {
        if (!a.dataset.peek) return;
        peek.src = a.dataset.peek;
        peek.classList.add("on");
      });
      a.addEventListener("mouseleave", function () { peek.classList.remove("on"); });
      a.addEventListener("mousemove", function (e) {
        peek.style.left = e.clientX + "px";
        peek.style.top = e.clientY + "px";
      });
    });
  }

  // work filters
  var filterBtns = document.querySelectorAll(".filters button");
  filterBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      filterBtns.forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      var f = b.dataset.filter;
      document.querySelectorAll(".filters + .grid .card").forEach(function (c) {
        c.hidden = f !== "all" && c.dataset.type.indexOf(f) === -1;
      });
    });
  });

  // reveal on scroll
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }
})();
