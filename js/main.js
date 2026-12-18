/* Boutique Zepeda: comportamiento compartido (sin dependencias). */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---- Enlace activo del menú según la ruta ---- */
  function normalize(path) {
    path = path.replace(/\/index(\.html)?$/, "/").replace(/\.html$/, "");
    return path.length > 1 ? path.replace(/\/$/, "") : "/";
  }

  var current = normalize(location.pathname);
  document.querySelectorAll(".site-nav__link").forEach(function (link) {
    if (normalize(link.getAttribute("href")) === current) {
      link.setAttribute("aria-current", "page");
    }
  });

  /* ---- Menú móvil ---- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu-principal");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".visually-hidden").textContent = open ? "Cerrar menú" : "Abrir menú";
    nav.classList.toggle("is-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
  }

  /* ---- Encabezado compacto al hacer scroll ---- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- Videos: en pausa (con su poster) si se prefiere menos movimiento ---- */
  function applyVideoMotion() {
    document.querySelectorAll("video[autoplay]").forEach(function (video) {
      if (reduceMotion.matches) {
        video.pause();
        video.removeAttribute("autoplay");
        video.dataset.autoplay = "true";
      } else if (video.dataset.autoplay === "true" || video.hasAttribute("autoplay")) {
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      }
    });
  }
  applyVideoMotion();

  /* ---- Texto dinámico (escritura y borrado) ---- */
  var typer = document.querySelector(".typewriter");
  var typerTimer = null;

  function startTypewriter() {
    if (!typer) return;
    var target = typer.querySelector(".typewriter__text");
    var phrases;
    try {
      phrases = JSON.parse(typer.dataset.phrases);
    } catch (err) {
      return;
    }
    if (!phrases.length) return;

    clearTimeout(typerTimer);
    if (reduceMotion.matches) {
      target.textContent = phrases[0];
      return;
    }

    var phraseIndex = 0;
    var charIndex = 0;
    var deleting = false;
    target.textContent = "";

    (function tick() {
      var phrase = phrases[phraseIndex];
      var delay;
      if (!deleting) {
        charIndex++;
        target.textContent = phrase.slice(0, charIndex);
        delay = 55 + Math.random() * 45;
        if (charIndex === phrase.length) {
          deleting = true;
          delay = 2400;
        }
      } else {
        charIndex--;
        target.textContent = phrase.slice(0, charIndex);
        delay = 28;
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          delay = 450;
        }
      }
      typerTimer = setTimeout(tick, delay);
    })();
  }
  startTypewriter();

  /* ---- Marquesina: sin huecos en pantallas anchas y a velocidad constante ---- */
  var MARQUEE_SPEED = 38; // px por segundo
  var track = document.querySelector(".marquee__track");

  function setupMarquee() {
    if (!track) return;
    // Quita las copias y mide una sola vuelta (los logos originales)
    track.querySelectorAll('[aria-hidden="true"]').forEach(function (li) { li.remove(); });
    var originals = Array.prototype.slice.call(track.children);
    var setWidth = track.getBoundingClientRect().width;
    if (!originals.length || !setWidth) return;

    // Copias hasta cubrir el ancho visible más una vuelta completa
    var needed = track.parentElement.clientWidth + setWidth;
    var total = setWidth;
    while (total < needed) {
      originals.forEach(function (li) {
        var copy = li.cloneNode(true);
        copy.setAttribute("aria-hidden", "true");
        copy.querySelectorAll("img").forEach(function (img) { img.alt = ""; });
        track.appendChild(copy);
      });
      total += setWidth;
    }

    track.style.setProperty("--marquee-shift", -setWidth + "px");
    track.style.setProperty("--marquee-duration", (setWidth / MARQUEE_SPEED).toFixed(2) + "s");
  }
  setupMarquee();

  var marqueeWidth = window.innerWidth;
  var marqueeTimer = null;
  window.addEventListener("resize", function () {
    if (window.innerWidth === marqueeWidth) return; // ignora cambios solo de alto (barra del navegador móvil)
    marqueeWidth = window.innerWidth;
    clearTimeout(marqueeTimer);
    marqueeTimer = setTimeout(setupMarquee, 150);
  });

  /* ---- Aparición al entrar en pantalla ---- */
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    revealItems.forEach(function (el) { observer.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---- Reaccionar si cambia la preferencia de movimiento ---- */
  var onMotionChange = function () {
    applyVideoMotion();
    startTypewriter();
  };
  if (reduceMotion.addEventListener) {
    reduceMotion.addEventListener("change", onMotionChange);
  } else if (reduceMotion.addListener) {
    reduceMotion.addListener(onMotionChange);
  }

  /* ---- Año del pie de página ---- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
