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

const cartes = document.querySelectorAll(".membre");
const fiche = document.querySelector(".fiche-membre");
const fichePhoto = document.querySelector(".fiche-photo");
const ficheNom = document.querySelector(".fiche-nom");
const ficheInstruments = document.querySelector(".fiche-instruments");
const ficheBio = document.querySelector(".fiche-bio");

const afficherMembre = (membre) => {
    fichePhoto.src = membre.photo;
    ficheNom.textContent = membre.nom;
    ficheInstruments.textContent = `Instruments : ${membre.instruments}`;
    ficheBio.textContent = membre.bio;
    fiche.classList.add("is-open");
};

const chargerMembres = async () => {
    const reponse = await fetch("membres.json");
    const membres = await reponse.json();

    cartes.forEach((carte, index) => {
        const membre = membres[index];

        carte.addEventListener("mouseenter", () => afficherMembre(membre));

        carte.addEventListener("click", () => {
            if (fiche.classList.contains("is-open") && ficheNom.textContent === membre.nom) {
                fiche.classList.remove("is-open");
            } else {
                afficherMembre(membre);
            }
        });
    });
};

chargerMembres();