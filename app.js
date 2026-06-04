/* ============================================================
   Au Pair Mexico — Interacciones
   ============================================================ */
(function () {
  "use strict";

  /* ---- Iconos Lucide ---- */
  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }
  if (document.readyState !== "loading") initIcons();
  else document.addEventListener("DOMContentLoaded", initIcons);
  // reintento por si Lucide carga después
  window.addEventListener("load", initIcons);

  /* ---- Nav: sombra al hacer scroll ---- */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Menú móvil ---- */
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("mobileMenu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      menu.classList.toggle("open");
      document.body.style.overflow = menu.classList.contains("open") ? "hidden" : "";
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        menu.classList.remove("open");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---- Reveal on scroll ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Validación del formulario de lead ---- */
  var form = document.getElementById("leadForm");
  var success = document.getElementById("formSuccess");
  if (form) {
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validateField(field) {
      var input = field.querySelector("input, select");
      if (!input) return true;
      var val = (input.value || "").trim();
      var ok = true;
      if (input.type === "checkbox") ok = input.checked;
      else if (input.type === "email") ok = emailRe.test(val);
      else ok = val.length > 0;
      field.classList.toggle("invalid", !ok);
      return ok;
    }

    form.querySelectorAll(".field").forEach(function (field) {
      var input = field.querySelector("input, select");
      if (!input) return;
      input.addEventListener("blur", function () {
        if (field.classList.contains("invalid") || (input.value || "").trim()) validateField(field);
      });
      input.addEventListener("input", function () {
        if (field.classList.contains("invalid")) validateField(field);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var allOk = true;
      form.querySelectorAll(".field").forEach(function (field) {
        if (!validateField(field)) allOk = false;
      });
      var consent = document.getElementById("consent");
      if (consent && !consent.checked) {
        allOk = false;
        consent.parentElement.style.color = "var(--coral-deep)";
      } else if (consent) {
        consent.parentElement.style.color = "";
      }
      if (!allOk) {
        var firstInvalid = form.querySelector(".field.invalid");
        if (firstInvalid) {
          var input = firstInvalid.querySelector("input, select");
          if (input) input.focus();
        }
        return;
      }
      // Éxito (simulado)
      form.style.display = "none";
      if (success) success.classList.add("show");
      initIcons();
    });
  }

  /* ---- FAQ acordeón ---- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    if (!q || !a) return;
    q.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (other) {
        if (other !== item) {
          other.classList.remove("open");
          var oa = other.querySelector(".faq-a");
          if (oa) oa.style.maxHeight = null;
        }
      });
      item.classList.toggle("open", !isOpen);
      a.style.maxHeight = isOpen ? null : a.scrollHeight + "px";
    });
  });
})();
