// Choix de la langue : ?lang=xx dans l'adresse, sinon le choix déjà fait,
// sinon la langue du navigateur, sinon le français. Rien n'est envoyé nulle part.
(function () {
  var langues = ["fr", "en", "pt", "it"];
  function choisir(l) {
    if (langues.indexOf(l) < 0) l = "fr";
    document.documentElement.lang = l;
    try { localStorage.setItem("langue", l); } catch (e) {}
    var boutons = document.querySelectorAll(".langues button");
    for (var i = 0; i < boutons.length; i++) {
      boutons[i].setAttribute("aria-pressed", boutons[i].getAttribute("data-choix") === l ? "true" : "false");
    }
    var titre = document.querySelector('meta[name="titre-' + l + '"]');
    if (titre) document.title = titre.getAttribute("content");
  }
  var demande = new URLSearchParams(location.search).get("lang");
  var garde = null;
  try { garde = localStorage.getItem("langue"); } catch (e) {}
  var navigateur = (navigator.language || "fr").slice(0, 2).toLowerCase();
  choisir(demande || garde || (langues.indexOf(navigateur) >= 0 ? navigateur : "fr"));
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".langues button");
    if (b) choisir(b.getAttribute("data-choix"));
  });
})();
