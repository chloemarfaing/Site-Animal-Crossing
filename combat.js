
let tomCombat = {
    nom: "Tom Nook",
    vie: 100,
    attaque: 20,
    precision: 0.8
};

let marieCombat = {
    nom: "Marie",
    vie: 100,
    attaque: 25,
    precision: 0.7
};



function precision(personnage) {
    return Math.random() < personnage.precision;
}


function attaquer(personnage, adversaire) {

    if (precision(personnage)) {

        adversaire.vie = adversaire.vie - personnage.attaque;

        historiqueCombat.innerHTML += "<p>" + personnage.nom + " attaque " + adversaire.nom + "</p>";

        historiqueCombat.innerHTML += "<p>" + adversaire.nom + " a " + adversaire.vie + " points de vie</p>";

    } else {

        historiqueCombat.innerHTML += "<p>" + personnage.nom + " rate son attaque</p>";

    }
}



let boutonCombat = document.getElementById("lancerCombat");
let vieTom = document.getElementById("vieTom");
let vieMarie = document.getElementById("vieMarie");
let resultatCombat = document.getElementById("resultatCombat");
let historiqueCombat = document.getElementById("historiqueCombat");
let resetCombat = document.getElementById("resetCombat");

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}



boutonCombat.addEventListener("click", async function() {

    boutonCombat.disabled = true;
    resetCombat.disabled = true;

    tomCombat.vie = 100;
    marieCombat.vie = 100;

    vieTom.innerHTML = "100 points de vie";
    vieMarie.innerHTML = "100 points de vie";

    historiqueCombat.innerHTML = "";
    resultatCombat.innerHTML = "Le combat commence !";

    await sleep(1000);

    while (tomCombat.vie > 0 && marieCombat.vie > 0) {

        attaquer(tomCombat, marieCombat);

        vieMarie.innerHTML = marieCombat.vie + " points de vie";

        await sleep(1000);

        if (marieCombat.vie > 0) {

            attaquer(marieCombat, tomCombat);

            vieTom.innerHTML = tomCombat.vie + " points de vie";

            await sleep(1000);
        }
    }

    if (tomCombat.vie > 0) {
        resultatCombat.innerHTML = "Tom Nook a gagné ! 🎉";
    } else {
        resultatCombat.innerHTML = "Marie a gagné ! 🎉";
    }

    boutonCombat.disabled = false;
    resetCombat.disabled = false;

});

resetCombat.addEventListener("click", function() {

    tomCombat.vie = 100;
    marieCombat.vie = 100;

    vieTom.innerHTML = "100 points de vie";
    vieMarie.innerHTML = "100 points de vie";

    historiqueCombat.innerHTML = "";
    resultatCombat.innerHTML = "";

});