
const modal = document.querySelector("#modal");

const openModal = document.querySelector("#openModal");
const closeModal = document.querySelector("#closeModal");

openModal.addEventListener("click", function () {
    resetForm();
    modal.showModal();
});

closeModal.addEventListener("click", function () {
    resetForm();
    modal.close();
});

function resetForm() {
  formPlante.reset();
  idModification = null;
   document.querySelector(".btn-ajauter").textContent = "Enregistrer";
   document.querySelector( "#title").textContent = "Ajouter une plante";
    document.getElementById("nom").disabled = false;
    document.getElementById("exposition").disabled = false;
    document.getElementById("imageUrl").disabled = false;
  formPlante.querySelectorAll("input, select").forEach(input => {
    input.style.border = "";
  });
  document.querySelectorAll(".erreurNom, .erreurcategorie, .erreurExposition, .erreurQuantite, .erreurPrix, .erreurImage").forEach(e => {
     e.textContent = "";
  });
}
let plantes = [];
const cards = document.querySelector('.cards')

const API = "./data/plantes.json"
async function afficherPlantes() {
    try {
        const response = await fetch(API);

        const data = await response.json();
        plantes = data.plants;
        initialiserCategorie(plantes);
        actualiserKPIs();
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
    img.src = (plante.image && plante.image.trim() !== "") ? plante.image : "./images/image.png";
    img.alt = plante.name;
 

    divImg.appendChild(img);
    article.appendChild(divImg);

    const titre = document.createElement("div")
    titre.classList.add("titre");

    const nom = document.createElement("h3");
    nom.textContent = plante.name;
    titre.appendChild(nom);

    if (plante.quantity <= 5) {
        const span = document.createElement('span')
        span.textContent = "Stock critique";
        titre.appendChild(span);
    }

    article.appendChild(titre);

    const exposition = document.createElement("p");
    exposition.textContent = plante.exposition;
    article.appendChild(exposition)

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
   btnEdit.style.backgroundColor = " #81e0a4";
   btnEdit.style.color = "white";
    btnEdit.addEventListener("click", () => {
        modifier(plante.id);
    });
    const btnDelete = document.createElement("button");
    btnDelete.textContent = "supprimer";
    btnDelete.addEventListener("click", () => {
        supprimerPlante(plante.id);
    });
    plantButton.append(btnEdit, btnDelete);
    article.appendChild(plantButton);

    return article;
}


function afficherCatre(liste=plantes) {
    cards.replaceChildren();
      if(liste.length === 0){
    cards.innerHTML = "<p >Aucune plante trouvée</p>";
    return;
  }

    liste.forEach(plante => {
        const carte = creeCarte(plante);
        cards.appendChild(carte);
    });
}

// rechercher // filtre par categorie

const rechercher = document.querySelector("#search")
const filterCat = document.querySelector("#filterCat")
const sort=document.querySelector("#sort")
const btnReset = document.querySelector("#btnReset");
function extraireCategorie(liste) {
    const catUniques = [];

    liste.forEach((plante) => {
        const cat = plante.category;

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

function actualiserCards(plantes) {

    const nomChoisie = rechercher.value.trim().toLowerCase();
    const categorieChoisie = filterCat.value;
    const triChoisie=sort.value;
    const resultats = plantes.filter((plante) => {
        const nom = (plante.name || "").toLowerCase();
        const nomSc = (plante.scientificName || "").toLowerCase();
        const catigorie = (plante.category || "");
        const NomRecherche = nom.includes(nomChoisie)||  nomSc.includes(nomChoisie);
        const categorieRechercher =  categorieChoisie === "" || catigorie.includes(categorieChoisie);

        return NomRecherche && categorieRechercher;
    });
    if(triChoisie==='price-asc'){
         resultats.sort((a, b) => a.price - b.price);


    }
    else if(triChoisie==='price-desc'){
         resultats.sort((a, b) => b.price - a.price);

    }
       else if(triChoisie==='name-asc'){
         resultats.sort((a, b) =>  a.name.localeCompare(b.name));

    }
       else if(triChoisie==='name-desc'){
         resultats.sort((a, b) =>  b.name.localeCompare(a.name));

    }
    
     else if(triChoisie==='qty-asc'){
         resultats.sort((a, b) => a.quantity - b.quantity);

    }
     else if(triChoisie==='qty-desc') {
         resultats.sort((a, b) => b.quantity- a.quantity);

    }
    afficherCatre(resultats);
}




filterCat.addEventListener('change', () => actualiserCards(plantes));

rechercher.addEventListener('input', () => actualiserCards(plantes));

sort.addEventListener("change", () => actualiserCards(plantes));


btnReset.addEventListener("click", () => {
    rechercher.value = "";
    filterCat.value = "";
    sort.value = "";
    actualiserCards(plantes);
});



//  validation des champs

const errorName = document.querySelector(".erreurNom")
const errorcategorie = document.querySelector(".erreurcategorie")
const errorExposition = document.querySelector(".erreurExposition ")
const errorQuantite = document.querySelector(".erreurQuantite")
const errorPrix = document.querySelector(".erreurPrix")
const errorImage = document.querySelector(".erreurImage")
function validationNom() {
    const inputNom = document.getElementById("nom");
    const nom = inputNom.value;
    const regexNom = /^[A-Za-z ]+$/


    if (nom == "") {
        errorName.textContent = "le nom obligatoire";
        inputNom.style.border = "2px solid red";
        errorName.style.color = "red";
        return false;

    }
    else if (!regexNom.test(nom)) {
        errorName.textContent = "Nom invalide";
        inputNom.style.border = "2px solid red";
        errorName.style.color = "red";
        return false;
    }
    errorName.textContent = " ";
    inputNom.style.border = "2px solid green";
    return true;

}
function validationExposition() {
    const inputExposition = document.getElementById("exposition")
    const Exposition = inputExposition.value;

    if (Exposition == "") {
        errorExposition.textContent = "choisi une Exposition obligatoire";
        inputExposition.style.border = "2px solid red";
        errorExposition.style.color = "red";
        return false;
    }
    errorExposition.textContent = "";
    inputExposition.style.border = "2px solid green";
    return true;

}
function validationCategorie() {
    const inputCategorie = document.getElementById("categorie")
    const categorie = inputCategorie.value;
    if (categorie == "") {
        errorcategorie.textContent = "choisi une categorie";
        inputCategorie.style.border = "2px solid red";
        errorcategorie.style.color = "red";
        return false;
    }
    errorcategorie.textContent = "";
    inputCategorie.style.border = "2px solid green";

    return true;
}
function validationQuantite() {
    const inputQuantite = document.getElementById("quantite")
    const quantite = inputQuantite.value;
    if (quantite == "" || quantite < 0) {
        errorQuantite.textContent = "la quantite doit etre positif";
        inputQuantite.style.border = "2px solid red";
        errorQuantite.style.color = "red";
        return false;
    }
    else if(!/^\d+$/.test(quantite)) {
        errorQuantite.textContent = "la quantite doit etre positif";
        inputQuantite.style.border = "2px solid red";
        errorQuantite.style.color = "red";
        return false;
    }
    errorQuantite.textContent = "";
    inputQuantite.style.border = "2px solid green";
    return true;
}
function validationPrix() {
    const inputPrix = document.getElementById("prix")
    const prix = inputPrix.value;
    const regexPrix =/^\d+(\.\d{1,2})?$/;
    if (prix == "" || prix <= 0) {
        errorPrix.textContent = "le prix doit etre positif";
        inputPrix.style.border = "2px solid red";
        errorPrix.style.color = "red";
        return false;
    }
    else if (!regexPrix.test(prix)) {
        errorPrix.textContent = "le prix doit etre des nombres";
        inputPrix.style.border = "2px solid red";
        errorPrix.style.color = "red";
        return false;
    }
    errorPrix.textContent = "";
    inputPrix.style.border = "2px solid green";
    return true;
}
function validationImage() {
    const inputImage = document.getElementById("imageUrl");
    const image = inputImage.value;
    const regexImage =/^https?:\/\/.+/;

        if (image === "") {
        errorImage.textContent = "";
        inputImage.style.border = "2px solid green";
        return true;
    }

     else if (!regexImage.test(image)) {
        errorImage.textContent = "Lien invalide, doit commencer par http:// ou https://";
        inputImage.style.border = "2px solid red";
        errorImage.style.color = "red";
        return false;
    }
    errorImage.textContent = " ";
    inputImage.style.border = "2px solid green";
    return true;

}
function validationForm() {
    let nomValide = validationNom();
    let categorieValide = validationCategorie();
    let expositionValide = validationExposition();
    let QuantiteValide = validationQuantite();
    let PrixValide = validationPrix();
    let imageValide=validationImage();
    return nomValide && categorieValide && expositionValide && QuantiteValide && PrixValide && imageValide;
}











document.getElementById("nom").addEventListener("input", validationNom);
document.getElementById("categorie").addEventListener("change", validationCategorie);
document.getElementById("exposition").addEventListener("input", validationExposition);
document.getElementById("quantite").addEventListener("input", validationQuantite);
document.getElementById("prix").addEventListener("input", validationPrix);
document.getElementById("imageUrl").addEventListener("input", validationImage);



let idModification = null;

// ajouter
const formPlante = document.getElementById("formPlante");
function ajouterPlante() {
    if (!validationForm()) {
        return;
    }
    let nom = document.getElementById("nom").value;
    let Exposition = document.getElementById("exposition").value;
    let prix = document.getElementById("prix").value;
    let categorie = document.getElementById("categorie").value;
    let image = document.getElementById("imageUrl").value;
    let quantite = document.getElementById("quantite").value;
    if (idModification === null) {
        let nouvellePlante = {
            id: Date.now(),
            name: nom,
            category: categorie,
            exposition: Exposition,
            quantity: parseInt(quantite),
            price: parseFloat(prix),
            image: image
        };
        plantes.unshift(nouvellePlante);
    } else {
        let index = plantes.findIndex(p => p.id === idModification);
     
        plantes[index].category = categorie;
        plantes[index].quantity = parseInt(quantite);
        plantes[index].price = parseFloat(prix);
      
        idModification = null;
    
    }

    afficherCatre();
    initialiserCategorie(plantes);
    actualiserKPIs();
    modal.close();
    formPlante.reset();

}
formPlante.addEventListener("submit", function(e) {
    e.preventDefault();
    ajouterPlante();
});

function calculerTotalReferences() {
    let res = plantes.filter(p => p.quantity != 0);
    return res.length;

}

function calculerQuantiteTotale() {
    return plantes.reduce((totale, plante) => totale + Number(plante.quantity), 0);
}

function calculerValeurTotale() {
    return plantes.reduce((totale, plante) => totale + (Number(plante.quantity) * Number(plante.price)), 0);
}
function actualiserKPIs() {

    document.querySelector("#kpiRef").textContent = calculerTotalReferences();
    document.querySelector("#kpiStock").textContent = calculerQuantiteTotale() + " unités";
    document.querySelector("#kpiVal").textContent = calculerValeurTotale() + " DH";

}

// supprimer

function supprimerPlante(id) {
    const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");

    if (confirmation) {
        plantes = plantes.filter(p => p.id !== id);
        afficherCatre();
        initialiserCategorie(plantes)
        actualiserKPIs();
    }
}

// mofification



    function modifier(id) {

    let plante = plantes.find(p => p.id === id);

    if (!plante) return;
    resetForm();
    document.getElementById("nom").value = plante.name;
    document.getElementById("categorie").value = plante.category;
    document.getElementById("exposition").value = plante.exposition;
    document.getElementById("quantite").value = plante.quantity;
    document.getElementById("prix").value = plante.price;
    document.getElementById("imageUrl").value = plante.image;

    idModification = id;
     document.querySelector(".btn-ajauter").textContent = "modifier";
    document.querySelector( "#title").textContent = "Modifier la plante";
    document.getElementById("nom").disabled = true;
    document.getElementById("exposition").disabled =true;
    document.getElementById("imageUrl").disabled =true;
    modal.showModal();
  
}











const listVille = document.getElementById("villes");
const inputVille = document.getElementById("ville");
const tempEl = document.getElementById("temperature");
const ventEl = document.getElementById("vent");
const pluieEl = document.getElementById("pluie");
const conseilEl = document.getElementById("conseil");
const loader = document.getElementById("loader");
const erreurEl = document.getElementById("erreurMeteo");

async function rechercherVille( ville){
     const res=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=10&language=fr&countryCode=MA`);
 if(!res.ok){
    throw new Error("indisponible"); 
 }
   const data= await res.json();
  if(!data.results ){
        throw new Error("Ville introuvable.");
    } console.log(data)
    return data.results;
  
}

function remplirVille(results){
   listVille.textContent="";
        for (let i = 0; i < results.length; i++) {
        let option = document.createElement("option");
        option.value = results[i].name;
        option.textContent = results[i].name;
        listVille.append(option);
    }
    return results[0];


  }
async function afficherMeteo(ville) {
    loader.hidden=false;
    erreurEl.textContent="";
    try{
        const villes=await rechercherVille(ville);
        const place=remplirVille(villes);

    const res=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,precipitation,weather_code,wind_speed_10m`);
     if(!res.ok){
    throw new Error("erreur "); 
 }
 const data= await res.json();
 console.log(data);
 const meteo=data.current;
console.log(meteo)
tempEl.textContent=`${meteo.temperature_2m}°C`;
 ventEl.textContent = `Vent : ${meteo.wind_speed_10m} km/h`;
 pluieEl.textContent = `Précipitations : ${meteo.precipitation} mm`;
switch(true){
  case meteo.precipitation > 0:
    conseilEl.textContent = "Conseil : réduire l'arrosage extérieur en cas de pluie.";
    break;

  case meteo.temperature_2m > 30:
    conseilEl.textContent = "Conseil : arroser tôt le matin, il fait chaud.";
    break;

  default:
    conseilEl.textContent = "Conseil : arrosage normal aujourd'hui.";
    break;
}

   }catch(err){
        if (err.message === "Ville introuvable.") {
            erreurEl.textContent = "Ville introuvable.";
        } else {
            erreurEl.textContent = "Pas de connexion. Vérifiez votre réseau et réessayez.";
        }   
         erreurEl.style.color = "red";
}finally{
 loader.hidden = true;
}


}
inputVille.addEventListener("input", () => {
  if(inputVille.value.trim() !== ""){
    afficherMeteo(inputVille.value.trim());
  }
})
inputVille.value = "Youssoufia";
afficherMeteo("Youssoufia");
 