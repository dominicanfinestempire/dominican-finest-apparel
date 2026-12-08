// Dominican Finest Apparel — sitio estático
(function () {
  "use strict";

  var STORE = "https://www.teepublic.com/user/dominican-finest-apparel";

  // ---------- Galería de ciudades ----------
  var cities = [
    { file: "moca.webp",          name: "Moca",                tag: { es: "Mocano · hasta la tambora", en: "Mocano · hasta la tambora" }, bg: "shirt-cream" },
    { file: "santiago.webp",      name: "Santiago",            tag: { es: "La Ciudad Corazón", en: "La Ciudad Corazón · The Heart City" }, bg: "shirt-cream" },
    { file: "la-vega.webp",       name: "La Vega",             tag: { es: "Vegano · hasta la tambora", en: "Vegano · hasta la tambora" }, bg: "shirt-cream" },
    { file: "puerto-plata.webp",  name: "Puerto Plata",        tag: { es: "Puertoplateño · hasta la tambora", en: "Puertoplateño · hasta la tambora" }, bg: "shirt-cream" },
    { file: "santo-domingo.webp", name: "Santo Domingo",       tag: { es: "Capitaleño · hasta la tambora", en: "Capitaleño · hasta la tambora" }, bg: "shirt-cream" },
    { file: "san-cristobal.webp", name: "San Cristóbal",       tag: { es: "Sancristobalense · hasta la tambora", en: "Sancristobalense · hasta la tambora" }, bg: "shirt-cream" },
    { file: "san-pedro.webp",     name: "San Pedro de Macorís", tag: { es: "Petromacorisano · hasta la tambora", en: "Petromacorisano · hasta la tambora" }, bg: "shirt-cream" },
    { file: "la-romana.webp",     name: "La Romana",           tag: { es: "Romanense · hasta la tambora", en: "Romanense · hasta la tambora" }, bg: "shirt-cream" },
    { file: "bani.webp",          name: "Baní",                tag: { es: "Banilejo · hasta la tambora", en: "Banilejo · hasta la tambora" }, bg: "shirt-cream" },
    { file: "azua.webp",          name: "Azua",                tag: { es: "Azuano · hasta la tambora", en: "Azuano · hasta la tambora" }, bg: "shirt-cream" },
    { file: "san-juan.webp",      name: "San Juan de la Maguana", tag: { es: "Sanjuanero · hasta la tambora", en: "Sanjuanero · hasta la tambora" }, bg: "shirt-cream" },
    { file: "barahona.webp",      name: "Barahona",            tag: { es: "Barahonero · hasta la tambora", en: "Barahonero · hasta la tambora" }, bg: "shirt-cream" },
    { file: "bonao.webp",         name: "Bonao",               tag: { es: "Bonaero · hasta la tambora", en: "Bonaero · hasta la tambora" }, bg: "shirt-cream" },
    { file: "higuey.webp",        name: "Higüey",              tag: { es: "Higüeyano · hasta la tambora", en: "Higüeyano · hasta la tambora" }, bg: "shirt-cream" }
  ];

  var lang = "es";
  var grid = document.getElementById("cities-grid");

  function renderCities() {
    if (!grid) return;
    grid.innerHTML = cities.map(function (c) {
      var linkText = lang === "es" ? "Ver en la tienda →" : "See it in the shop →";
      return (
        '<article class="card city-card reveal visible">' +
          '<div class="shirt ' + c.bg + '"><img src="assets/img/' + c.file + '" alt="Diseño de ' + c.name + ' — Dominican Finest Apparel" loading="lazy"></div>' +
          '<p class="city-name">' + c.name + "</p>" +
          '<p class="city-tag">' + c.tag[lang] + "</p>" +
          '<a class="card-link" href="' + STORE + '" target="_blank" rel="noopener">' + linkText + "</a>" +
        "</article>"
      );
    }).join("");
  }
  renderCities();

  // ---------- Toggle ES / EN ----------
  var toggle = document.getElementById("lang-toggle");
  function setLang(next) {
    lang = next;
    document.documentElement.lang = next === "es" ? "es" : "en";
    document.querySelectorAll("[data-es]").forEach(function (el) {
      var txt = el.getAttribute("data-" + next);
      if (txt) el.textContent = txt;
    });
    if (toggle) toggle.textContent = next === "es" ? "EN" : "ES";
    renderCities();
    try { localStorage.setItem("dfa-lang", next); } catch (e) {}
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      setLang(lang === "es" ? "en" : "es");
    });
    try {
      var saved = localStorage.getItem("dfa-lang");
      if (saved === "en") setLang("en");
    } catch (e) {}
  }

  // ---------- Año dinámico ----------
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Reveal on scroll ----------
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }
})();
