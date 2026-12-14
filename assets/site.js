// Kielivalinta: suomi suomenkielisille selaimille, muille englanti. Valinta muistetaan, ja ?lang=fi tai ?lang=en ohittaa sen.
(function () {
  var root = document.documentElement;
  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "fi" || q === "en") return q;
    try { var s = localStorage.getItem("lang"); if (s === "fi" || s === "en") return s; } catch (e) {}
    return (navigator.language || "").toLowerCase().indexOf("fi") === 0 ? "fi" : "en";
  }
  function set(l) {
    root.dataset.lang = l; root.lang = l;
    // Liikettä välttäville ei käynnistetä videota itsestään.
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) document.querySelectorAll("video[autoplay]").forEach(function (v) { v.pause(); v.removeAttribute("autoplay"); v.controls = true; });
    document.querySelectorAll(".langs button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.set === l ? "true" : "false"); });
    var t = document.querySelector('meta[name="title-' + l + '"]'); if (t) document.title = t.content;
  }
  set(pick());
  // Pienet ajovideot ladataan ja käynnistetään vasta, kun ne näkyvät; liikettä välttäville ne jäävät julisteiksi ja saavat ohjaimet.
  function clips() {
    var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var vs = document.querySelectorAll(".clips video[data-src]");
    vs.forEach(function (v) { if (still) { v.src = v.dataset.src; v.controls = true; } });
    if (still || !("IntersectionObserver" in window)) { if (!still) vs.forEach(function (v) { v.src = v.dataset.src; v.play().catch(function () {}); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(function () {}); } else v.pause(); });
    }, { rootMargin: "120px" });
    vs.forEach(function (v) { io.observe(v); });
  }
  document.addEventListener("DOMContentLoaded", function () {
    set(root.dataset.lang); clips();
    document.querySelectorAll(".langs button").forEach(function (b) {
      b.addEventListener("click", function () { try { localStorage.setItem("lang", b.dataset.set); } catch (e) {} set(b.dataset.set); });
    });
  });
})();
