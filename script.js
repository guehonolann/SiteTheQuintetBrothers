const bouton = document.querySelector("button.bouton");
const section = document.querySelector(".contenu");

bouton.addEventListener("click", () => {
    section.classList.toggle("is-open");

    if (section.classList.contains("is-open")) {
        bouton.textContent = "Masquer";
    } else {
        bouton.textContent = "Afficher";
    }
});