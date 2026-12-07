// ================================================================
// PORTFOLIO BTS SIO SISR — Navigation et veille technologique
// ================================================================

// Articles de veille : remplacez les exemples par de vrais articles.
// Pour ajouter un article, copiez un objet et modifiez ses informations.
const articlesVeille = [
  {
    titre: "Titre de votre premier article de veille",
    source: "Nom du média ou du site",
    date: "2026-11-25",
    lien: "https://exemple.fr/article",
    resume: "Résumez ici les informations essentielles de l'article avec vos propres mots.",
    interet: "Expliquez le lien entre cet article, les systèmes, les réseaux ou la cybersécurité."
  },
  {
    titre: "Titre de votre deuxième article de veille",
    source: "Nom du média ou du site",
    date: "2026-11-20",
    lien: "https://exemple.fr/article2",
    resume: "Présentez brièvement le sujet et les points importants abordés.",
    interet: "Expliquez ce que cette information apporte à votre veille en BTS SIO SISR."
  }
];

const boutons = document.querySelectorAll(".lien-menu");
const onglets = document.querySelectorAll(".onglet");

function afficherOnglet(id, mettreAJourUrl = true) {
  const cible = document.getElementById(id);
  if (!cible || !cible.classList.contains("onglet")) return;

  onglets.forEach((section) => {
    const actif = section.id === id;
    section.classList.toggle("active", actif);
    section.hidden = !actif;
  });

  boutons.forEach((bouton) => {
    const actif = bouton.dataset.onglet === id;
    bouton.classList.toggle("actif", actif);
    bouton.setAttribute("aria-selected", String(actif));
  });

  if (mettreAJourUrl) {
    history.replaceState(null, "", `#${id}`);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

boutons.forEach((bouton) => {
  bouton.addEventListener("click", () => afficherOnglet(bouton.dataset.onglet));
});

// Les boutons d'appel à l'action peuvent ouvrir directement un onglet.
document.querySelectorAll("[data-ouvrir]").forEach((bouton) => {
  bouton.addEventListener("click", () => afficherOnglet(bouton.dataset.ouvrir));
});

// Permet d'ouvrir un onglet directement avec son adresse, par exemple #cv.
const ongletInitial = window.location.hash.replace("#", "");
afficherOnglet(
  document.getElementById(ongletInitial)?.classList.contains("onglet")
    ? ongletInitial
    : "accueil",
  false
);

// ================================================================
// AFFICHAGE DE LA VEILLE
// Les textes sont insérés avec textContent pour éviter d'interpréter
// le contenu d'un article comme du code HTML.
// ================================================================

const zoneVeille = document.getElementById("liste-veille");
const rechercheVeille = document.getElementById("recherche-veille");

function creerElement(tag, classe, texte) {
  const element = document.createElement(tag);
  if (classe) element.className = classe;
  if (texte !== undefined) element.textContent = texte;
  return element;
}

function formaterDate(date) {
  if (!date) return "Date non précisée";
  const valeur = new Date(`${date}T00:00:00`);
  if (Number.isNaN(valeur.getTime())) return date;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric", month: "long", year: "numeric"
  }).format(valeur);
}

function afficherVeille(filtre = "") {
  if (!zoneVeille) return;
  zoneVeille.replaceChildren();

  const mot = filtre.trim().toLocaleLowerCase("fr");
  const resultats = articlesVeille.filter((article) => {
    const contenu = [
      article.titre, article.source, article.resume, article.interet
    ].join(" ").toLocaleLowerCase("fr");
    return contenu.includes(mot);
  });

  if (resultats.length === 0) {
    zoneVeille.append(creerElement("p", "empty-state", "Aucun article ne correspond à votre recherche."));
    return;
  }

  resultats.forEach((article) => {
    const carte = creerElement("article", "article-card");
    const meta = creerElement("p", "article-meta", `${article.source} · ${formaterDate(article.date)}`);
    const titre = creerElement("h2", "", article.titre);
    const resume = creerElement("p", "", article.resume);
    const interet = creerElement("p", "", `Intérêt pour le BTS SIO SISR : ${article.interet}`);

    carte.append(meta, titre, resume, interet);

    // N'affiche un lien que si une adresse web est renseignée.
    if (article.lien && /^https:\/\/|^http:\/\//i.test(article.lien)) {
      const lien = creerElement("a", "", "Lire l'article ↗");
      lien.href = article.lien;
      lien.target = "_blank";
      lien.rel = "noopener noreferrer";
      carte.append(lien);
    }
    zoneVeille.append(carte);
  });
}

if (rechercheVeille) {
  rechercheVeille.addEventListener("input", (event) => afficherVeille(event.target.value));
}
afficherVeille();

// Année automatique dans le pied de page.
const annee = document.getElementById("annee");
if (annee) annee.textContent = new Date().getFullYear();
