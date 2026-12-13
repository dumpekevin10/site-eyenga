/* =========================================
   NOTRE PETIT UNIVERS — SCRIPT.JS
   PARTIE 3/3
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Récupération de toutes les pages
    const pages = document.querySelectorAll(".page");

    // Page actuellement affichée
    let currentPage = 0;

    // Afficher une page précise
    function showPage(index) {

        // Vérifier que la page existe
        if (index < 0 || index >= pages.length) {
            return;
        }

        // Retirer la classe active de toutes les pages
        pages.forEach(function (page) {
            page.classList.remove("active");
        });

        // Afficher la page demandée
        pages[index].classList.add("active");

        // Mettre à jour la page actuelle
        currentPage = index;

        // Revenir en haut de la page
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // Aller à la page suivante
    window.nextPage = function () {

        if (currentPage < pages.length - 1) {
            showPage(currentPage + 1);
        }
    };

    // Revenir à la page précédente
    window.previousPage = function () {

        if (currentPage > 0) {
            showPage(currentPage - 1);
        }
    };

    // Afficher la première page au démarrage
    showPage(0);

    // Navigation avec les flèches du clavier
    document.addEventListener("keydown", function (event) {

        // Ne pas interférer avec la saisie de texte
        if (
            event.target.tagName === "INPUT" ||
            event.target.tagName === "TEXTAREA"
        ) {
            return;
        }

        if (event.key === "ArrowRight") {
            window.nextPage();
        }

        if (event.key === "ArrowLeft") {
            window.previousPage();
        }
    });

});