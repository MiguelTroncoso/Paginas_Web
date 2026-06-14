(function () {
  var header = document.querySelector("[data-header]");
  var menuToggle = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector("[data-nav]");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  var form = document.querySelector("[data-contact-form]");
  var status = document.querySelector("[data-form-status]");

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  function closeMenu() {
    if (!menuToggle || !nav) return;
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  if ("IntersectionObserver" in window && navLinks.length) {
    var sections = navLinks
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(Boolean);

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
          });
        });
      },
      { rootMargin: "-45% 0px -48% 0px", threshold: 0.01 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var data = new FormData(form);
      var whatsappNumber = form.getAttribute("data-whatsapp-number") || "56931164257";
      var clean = function (value, maxLength) {
        return String(value || "").trim().slice(0, maxLength);
      };
      var body = [
        "Hola Miguel, te contacto desde tu sitio web.",
        "",
        "Nombre: " + clean(data.get("name"), 80),
        "Contacto: " + clean(data.get("contact"), 120),
        "Servicio: " + clean(data.get("service"), 80),
        "",
        "Mensaje:",
        clean(data.get("message"), 1000)
      ].join("\n");

      var whatsappUrl =
        "https://wa.me/" + encodeURIComponent(whatsappNumber) + "?text=" + encodeURIComponent(body);
      var whatsappWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      if (!whatsappWindow) {
        window.location.href = whatsappUrl;
      }

      status.textContent = "Mensaje preparado en WhatsApp.";
    });
  }
})();
