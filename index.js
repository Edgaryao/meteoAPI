let zonzInsertionImage = document.querySelector(".imagesRandom");
let imagesAfficher = [
  `<img src="pluie.jpg" alt="image de giuttes d'eau" width="150" class="pluie">`,
  `<img src="soleil.jpg" alt="image du soleil" width="200" class="soleil">`,
  `<img src="eclair.jpg" alt="image d'eclair" width="200" class="pluie">`,
];

function insertionDimages() {
  let choixDimage = Math.floor(Math.random() * 3);
  zonzInsertionImage.innerHTML = imagesAfficher[choixDimage];
}
setInterval(insertionDimages, 2000);

insertionDimages();
