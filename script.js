(function() {
  "use strict";

  var THEME_KEY = "theme";

  function getSystemPrefersDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  function initTheme() {
    try {
      var stored = localStorage.getItem(THEME_KEY);
      var theme = stored || (getSystemPrefersDark() ? "dark" : "light");
      applyTheme(theme);
    } catch (e) {
      // ignore
    }
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute("data-theme");
    var next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {}
  }

  function bindThemeToggle() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", toggleTheme);
  }

  function bindMobileNav() {
    var menuBtn = document.getElementById("menu-toggle");
    var nav = document.getElementById("primary-navigation");
    if (!menuBtn || !nav) return;

    function setOpen(open) {
      nav.setAttribute("data-open", String(open));
      menuBtn.setAttribute("aria-expanded", String(open));
    }

    menuBtn.addEventListener("click", function() {
      var isOpen = nav.getAttribute("data-open") === "true";
      setOpen(!isOpen);
    });

    document.addEventListener("click", function(ev) {
      var isOpen = nav.getAttribute("data-open") === "true";
      if (!isOpen) return;
      var target = ev.target;
      if (!nav.contains(target) && target !== menuBtn) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function(ev) {
      if (ev.key === "Escape") setOpen(false);
    });

    var links = nav.querySelectorAll("a[href^='#']");
    links.forEach(function(link) { link.addEventListener("click", function() { setOpen(false); }); });
  }

  function bindBackToTopYear() {
    var y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  function bindContactForm() {
    var form = document.getElementById("contact-form");
    var status = document.getElementById("contact-status");
    if (!form || !status) return;

    form.addEventListener("submit", function(ev) {
      ev.preventDefault();
      var formData = new FormData(form);
      var name = (formData.get("name") || "").toString().trim();
      var email = (formData.get("email") || "").toString().trim();
      var message = (formData.get("message") || "").toString().trim();

      if (!name || !email || !message) {
        status.textContent = "Please complete all fields.";
        return;
      }

      status.textContent = "Sending...";
      setTimeout(function() {
        status.textContent = "Thanks! We'll be in touch soon.";
        form.reset();
      }, 600);
    });
  }

  document.addEventListener("DOMContentLoaded", function() {
    initTheme();
    bindThemeToggle();
    bindMobileNav();
    bindBackToTopYear();
    bindContactForm();
  });
})();
