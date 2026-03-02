document
  .getElementById("btnLocalisation")
  .addEventListener("click", afficherMeteo);

function afficherMeteo() {
  if (!navigator.geolocation) {
    alert("La géolocalisation n'est pas supportée par votre navigateur.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      document.getElementById("loader").style.display = "block";
      fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,precipitation`,
      )
        .then((res) => res.json())
        .then((data) => {
          const temp = data.current.temperature_2m;
          const vent = data.current.wind_speed_10m;
          const pluie = data.current.precipitation;
          document.getElementById("loader").style.display = "none";

          let conseils = [];

          // Logique climat ivoirien
          if (temp > 37) {
            score += 2;
            conseils.push("Hydratez-vous et évitez le soleil.");
          }
          if (vent > 60) {
            score += 2;
            conseils.push("Restez à l'abri des arbres et structures fragiles.");
          }
          if (pluie > 15) {
            score += 4;
            conseils.push("Évitez les zones inondables.");
          }

          // Messages même quand pas de danger
          if (score === 0) {
            conseils.push(
              "🌤 Tout est calme pour l'instant. Profitez de la journée !",
            );
          }

          let niveau = "";
          if (score <= 2) niveau = "🟢 Situation normale";
          else if (score <= 5) niveau = "🟡 Vigilance";
          else if (score <= 7) niveau = "🟠 Danger";
          else niveau = "🔴 Danger critique";

          document.getElementById("resultat").innerHTML =
            `Température : ${temp}°C <br>
           Vent : ${vent} km/h <br>
           Pluie : ${pluie} mm <br><br>
           Score : ${score} <br>
           Niveau : ${niveau}`;

          document.getElementById("conseils").innerHTML = conseils.join("<br>");

          if (score >= 8) {
            alert("🚨 Alerte critique ! Suivez les consignes !");
          }
        })
        .catch((err) => {
          console.log("Erreur API :", err);
          alert("Impossible de récupérer la météo.");
        });
    },
    (error) => {
      console.log(error);
      alert(
        "Impossible d'obtenir votre position. Vérifiez que la géolocalisation est activée.",
      );
    },
  );
}
// Ouvrir la modale
const modal = document.getElementById("modalConseils");
const btn = document.getElementById("btnConseils");
const span = document.querySelector(".close");

btn.onclick = () => {
  modal.style.display = "block";
};

// Fermer la modale en cliquant sur la croix
span.onclick = () => {
  modal.style.display = "none";
};

// Fermer la modale en cliquant en dehors du contenu
window.onclick = (event) => {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};

/////
