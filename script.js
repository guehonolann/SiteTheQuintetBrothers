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

const tbody = document.querySelector("tbody");
const inputRecherche = document.querySelector("#input-recherche");
const zoneResultats = document.querySelector("#resultats-recherche");

const chargerMorceaux = async () => {
    const reponce_morceaux = await fetch("morceaux.json");
    const morceaux = await reponce_morceaux.json();

    morceaux.forEach((morceau) => {
        tbody.insertAdjacentHTML(
            "afterbegin",
            `<tr>
                <td><a href="${morceau.lien}" target="_blank" class="lien-spotify">${morceau.titre}</a></td>
                <td>${morceau.artiste}</td>
                <td>${morceau.style}</td>
            </tr>`
        );
    });

    inputRecherche.addEventListener("input", () => {
        zoneResultats.innerHTML = "";
        if (inputRecherche.value === "") {
                return;
            }
        zoneResultats.insertAdjacentHTML("afterbegin", "<h3>Résultats de la recherche :</h3>");
        morceaux.forEach((morceau) => {
            if (morceau.titre.length >= inputRecherche.value.length) {
                const saisie = morceau.titre.substring(0, inputRecherche.value.length);
                if (saisie.toLowerCase() === inputRecherche.value.toLowerCase()) {
                    zoneResultats.insertAdjacentHTML(
                        "beforeend",
                        `<p><a href="${morceau.lien}" target="_blank" class="lien-spotify">${morceau.titre}</a> - ${morceau.artiste} (${morceau.style})</p>`
                    );
                }
            }
        });
    });

};

chargerMorceaux();