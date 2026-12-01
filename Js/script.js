// const modal = document.querySelector("#modal");

// const openModal = document.querySelector("#openModal");
// const closeModal = document.querySelector("#closeModal");

// openModal.addEventListener("click", function() {
//     modal.showModal();
// });

// closeModal.addEventListener("click", function() {
//     modal.close();
// });

let plantes = [];
const cards = document.querySelector('.cards')

const API = "./data/plantes.json"
async function afficherPlantes() {
   try {
      const response = await fetch(API);

      const data = await response.json();
      plantes = data.plants;
      afficherCatre();
   } catch (error) {
      console.log("Erreur :", error);
   }
}

afficherPlantes();

function creeCarte(plante) {

   const article = document.createElement("article");
   article.classList.add("cardPlante");

   const divImg = document.createElement("div");
   divImg.classList.add("plant-img");

   const img = document.createElement("img");
   img.src = plante.image;
   img.alt = plante.name;

   divImg.appendChild(img);
   article.appendChild(divImg);

const titre=document.createElement("div")

   const nom = document.createElement("h3");
   nom.textContent = plante.name;
   titre.appendChild(nom);

   if(plante.quantity<=5){
      const span=document.createElement('span')
      span.textContent="Stock critique"
       titre.appendChild(span);
   }
  
   article.appendChild(titre);

   const description = document.createElement("p");
   description.textContent = plante.scientificName;
   article.appendChild(description);

   const rowBadge = document.createElement("div");
   rowBadge.classList.add("row-badge");

   const categorie = document.createElement("p");
   categorie.classList.add("cat");
   categorie.textContent = plante.category;

   rowBadge.append(categorie);
   article.appendChild(rowBadge);

   const meta = document.createElement("div");
   meta.classList.add("meta")

   const quantite = document.createElement("b");
   quantite.textContent = plante.quantity + " unités";

   meta.appendChild(quantite);

   const prix = document.createElement("b");
   prix.textContent = plante.price + " DH";

   meta.appendChild(prix);
   article.appendChild(meta);

   const plantButton = document.createElement("div");
   plantButton.classList.add("plant-button");
   const btnEdit = document.createElement("button");
   btnEdit.textContent = "modifier";
   const btnDelete = document.createElement("button");
   btnDelete.textContent = "supprimer";

   plantButton.append(btnEdit, btnDelete);
   article.appendChild(plantButton);

   return article;
}


function afficherCatre(liste=plantes ) {
   cards.replaceChildren();

   liste.forEach(plante => {
      const carte = creeCarte(plante);
      cards.appendChild(carte);
   });
}

// rechercher

const rechercher=document.querySelector("#search")
const filterCat=document.querySelector("#filterCat")


rechercher.addEventListener("input",()=>{

   const nom=rechercher.value.toLowerCase();

    const resultat=plantes.filter(p=>p.name.toLowerCase().includes(nom));
  afficherCatre(resultat)
})

// filtre par categorie
function extraireCategorie(liste) {
    const catUniques = [];

    liste.forEach((plante) => {
        const cat = plante.categorie;

        if (cat && !catUniques.includes(cat)) {
            catUniques.push(cat);
        }
    });

    return catUniques;
}

function remplirCategorie(categories) {
    if (!filterCat) return;

    filterCat.innerHTML = '';

    const optToutes = document.createElement('option');
    optToutes.value = '';
    optToutes.textContent = 'Toutes les catigorie';

    filterCat.appendChild(optToutes);

    categories.forEach((cat) => {
        const opt = document.createElement('option');

        opt.value = cat;
        opt.textContent = cat;

        filterCat.appendChild(opt);
    });
}
function initialiserCategorie(plantes) {
    const categorie = extraireCategorie(plantes);
    remplirCategorie(categorie);
}



