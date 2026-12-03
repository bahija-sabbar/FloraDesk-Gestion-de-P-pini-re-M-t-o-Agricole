const modal = document.querySelector("#modal");

const openModal = document.querySelector("#openModal");
const closeModal = document.querySelector("#closeModal");

openModal.addEventListener("click", function () {
    modal.showModal();
});

closeModal.addEventListener("click", function () {
    modal.close();
});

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
    img.src = plante.image;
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


function afficherCatre(liste = plantes) {
    cards.replaceChildren();

    liste.forEach(plante => {
        const carte = creeCarte(plante);
        cards.appendChild(carte);
    });
}

// rechercher // filtre par categorie

const rechercher = document.querySelector("#search")
const filterCat = document.querySelector("#filterCat")
const sort=document.querySelector("#sort")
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
        const catigorie = (plante.category || "");
        const NomRecherche = nom.includes(nomChoisie);
        const categorieRechercher = categorieChoisie === "" ||
            catigorie.includes(categorieChoisie);

        return NomRecherche && categorieRechercher;
    });
    if(triChoisie==='price-asc'){
         resultats.sort((a, b) => a.price - b.price);

    }
    else if(triChoisie==='price-desc'){
         resultats.sort((a, b) => b.price - a.price);

    }
       else if(triChoisie==='name-ase'){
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
    const regexExposition = /^[A-Za-z ]+$/

    if (Exposition == "") {
        errorExposition.textContent = "le Exposition obligatoire";
        inputExposition.style.border = "2px solid red";
        errorExposition.style.color = "red";
        return false;
    }
    else if (!regexExposition.test(Exposition)) {
        errorExposition.textContent = "Exposition invalide";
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
    errorQuantite.textContent = "";
    inputQuantite.style.border = "2px solid green";
    return true;
}
function validationPrix() {
    const inputPrix = document.getElementById("prix")
    const prix = inputPrix.value;
    const regexPrix = /^[0-9]+$/;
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
function validationForm() {
    let nomValide = validationNom();
    let categorieValide = validationCategorie();
    let expositionValide = validationExposition();
    let QuantiteValide = validationQuantite();
    let PrixValide = validationPrix();
    return nomValide && categorieValide && expositionValide && QuantiteValide && PrixValide;
}











document.getElementById("nom").addEventListener("input", validationNom);

document.getElementById("categorie").addEventListener("change", validationCategorie);
document.getElementById("exposition").addEventListener("input", validationExposition);
document.getElementById("quantite").addEventListener("input", validationQuantite);
document.getElementById("prix").addEventListener("input", validationPrix);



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
            id: new Date(),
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
        plantes[index].name = nom;
        plantes[index].category = categorie;
        plantes[index].exposition = Exposition;
        plantes[index].quantity = parseInt(quantite);
        plantes[index].price = parseFloat(prix);
        plantes[index].image = image;

        idModification = null;
        document.querySelector(".btn-ajauter").textContent = "Ajouter";
    }

    afficherCatre();
    initialiserCategorie(plantes);
    actualiserKPIs();
    modal.close();
    formPlante.reset();

}

document.querySelector(".btn-ajauter").addEventListener("click", ajouterPlante);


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

    document.getElementById("nom").value = plante.name;
    document.getElementById("categorie").value = plante.category;
    document.getElementById("exposition").value = plante.exposition;
    document.getElementById("quantite").value = plante.quantity;
    document.getElementById("prix").value = plante.price;
    document.getElementById("imageUrl").value = plante.image;

    idModification = id;

    document.querySelector(".btn-ajauter").textContent = "Modifier";

    modal.showModal();
}
