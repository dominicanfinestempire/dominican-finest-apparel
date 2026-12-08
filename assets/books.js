// Dominican Finest Apparel — página de libros: galería de la Serie de Países
(function () {
  "use strict";

  var LINKTREE = "https://linktr.ee/DominicanFinestAppareal";

  // Serie «Luna y Zulú descubren…» — 20 países (orden de audiencia).
  // url: enlace de compra verificado en Payhip; null = sin enlace de Payhip
  // en los archivos (se enlaza al Linktree como «ver opciones»).
  // México, Colombia y Puerto Rico se publicaron el 8 dic 2026.
  var countries = [
    { file: "pais-mexico.webp",               flag: "🇲🇽", es: "México",                en: "Mexico",                url: "https://payhip.com/b/AGbu4" },
    { file: "pais-colombia.webp",              flag: "🇨🇴", es: "Colombia",              en: "Colombia",              url: "https://payhip.com/b/BEqdL" },
    { file: "pais-puerto-rico.webp",           flag: "🇵🇷", es: "Puerto Rico",           en: "Puerto Rico",           url: "https://payhip.com/b/9HqDw" },
    { file: "pais-el-salvador.webp",           flag: "🇸🇻", es: "El Salvador",           en: "El Salvador",           url: "https://payhip.com/b/ycSBJ" },
    { file: "pais-honduras.webp",              flag: "🇭🇳", es: "Honduras",              en: "Honduras",              url: "https://payhip.com/b/weTPy" },
    { file: "pais-guatemala.webp",             flag: "🇬🇹", es: "Guatemala",             en: "Guatemala",             url: "https://payhip.com/b/gWm0P" },
    { file: "pais-venezuela.webp",             flag: "🇻🇪", es: "Venezuela",             en: "Venezuela",             url: "https://payhip.com/b/JGe5R" },
    { file: "pais-peru.webp",                  flag: "🇵🇪", es: "Perú",                  en: "Peru",                  url: "https://payhip.com/b/dJq4B" },
    { file: "pais-ecuador.webp",               flag: "🇪🇨", es: "Ecuador",               en: "Ecuador",               url: "https://payhip.com/b/MYNZn" },
    { file: "pais-cuba.webp",                   flag: "🇨🇺", es: "Cuba",                  en: "Cuba",                  url: "https://payhip.com/b/S7FC3" },
    { file: "pais-republica-dominicana.webp",  flag: "🇩🇴", es: "República Dominicana",  en: "Dominican Republic",  url: "https://payhip.com/b/p8CDM" },
    { file: "pais-nicaragua.webp",             flag: "🇳🇮", es: "Nicaragua",             en: "Nicaragua",             url: "https://payhip.com/b/a54eP" },
    { file: "pais-costa-rica.webp",            flag: "🇨🇷", es: "Costa Rica",            en: "Costa Rica",            url: "https://payhip.com/b/40WE3" },
    { file: "pais-panama.webp",                flag: "🇵🇦", es: "Panamá",                en: "Panama",                url: "https://payhip.com/b/0AgMt" },
    { file: "pais-bolivia.webp",               flag: "🇧🇴", es: "Bolivia",               en: "Bolivia",               url: "https://payhip.com/b/Ux0bl" },
    { file: "pais-paraguay.webp",              flag: "🇵🇾", es: "Paraguay",              en: "Paraguay",              url: "https://payhip.com/b/pr1Wo" },
    { file: "pais-uruguay.webp",               flag: "🇺🇾", es: "Uruguay",               en: "Uruguay",               url: "https://payhip.com/b/iF0bU" },
    { file: "pais-argentina.webp",             flag: "🇦🇷", es: "Argentina",             en: "Argentina",             url: "https://payhip.com/b/NY4Jr" },
    { file: "pais-chile.webp",                 flag: "🇨🇱", es: "Chile",                 en: "Chile",                 url: "https://payhip.com/b/N1gUR" },
    { file: "pais-espana.webp",                flag: "🇪🇸", es: "España",                en: "Spain",                 url: "https://payhip.com/b/RSIXj" }
  ];

  var grid = document.getElementById("countries-grid");
  if (!grid) return;

  function currentLang() {
    try { return localStorage.getItem("dfa-lang") === "en" ? "en" : "es"; }
    catch (e) { return "es"; }
  }

  function renderCountries() {
    var lang = currentLang();
    grid.innerHTML = countries.map(function (c) {
      var name = c[lang];
      var btn;
      if (c.url) {
        btn = '<a class="btn btn-primary btn-small" href="' + c.url + '" target="_blank" rel="noopener">' +
              (lang === "es" ? "Comprar" : "Buy now") + "</a>";
      } else {
        btn = '<a class="card-link" href="' + LINKTREE + '" target="_blank" rel="noopener">' +
              (lang === "es" ? "Ver opciones →" : "See options →") + "</a>";
      }
      return (
        '<article class="card book-card country-card reveal visible">' +
          '<div class="book-cover"><img src="assets/img/books/' + c.file + '" alt="Portada de Luna y Zulú descubren ' + c.es + '" loading="lazy"></div>' +
          "<h3>" + c.flag + " " + name + "</h3>" +
          '<p class="price">$11.99</p>' +
          btn +
        "</article>"
      );
    }).join("");
  }
  renderCountries();

  // Re-render al cambiar el idioma (script.js guarda la elección en localStorage)
  var toggle = document.getElementById("lang-toggle");
  if (toggle) toggle.addEventListener("click", function () {
    setTimeout(renderCountries, 0);
  });
})();
