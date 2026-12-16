const zoneAVenir = document.querySelector(".concertsFuturs");
const zonePasses = document.querySelector(".concertsPassers");

const chargerConcerts = async () => {
    const reponse_concerts = await fetch("concerts.json");
    const concerts = await reponse_concerts.json();

    const dateActuelle = new Date();
    dateActuelle.getDate();
    
    concerts.forEach((concert) => {
        const dateConcert = new Date(concert.date);
        if (dateConcert >= dateActuelle) {
            zoneAVenir.insertAdjacentHTML(
                "beforeend",
                `<p><strong>${concert.titre}</strong> - ${concert.date} à ${concert.heure} - ${concert.lieu} (${concert.infos})</p>`
            );
        } else {
            zonePasses.insertAdjacentHTML(
                "beforeend",
                `<p><strong>${concert.titre}</strong> - ${concert.date} à ${concert.heure} - ${concert.lieu} (${concert.infos})</p>`
            );
        }
    });
};

chargerConcerts();