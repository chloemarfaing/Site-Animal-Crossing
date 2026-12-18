const bouton = document.querySelector("#darkMode");

const elements = document.querySelectorAll("body, header, section, .carte, footer");

bouton.addEventListener("click", function() {

    elements.forEach(function(element) {

        element.classList.toggle("dark");

    });

});
let boutonTom = document.getElementById("boutonTom");
let boutonMarie = document.getElementById("boutonMarie");
let boutonKeke = document.getElementById("boutonKeke");

let tom = document.getElementById("tom");
let marie = document.getElementById("marie");
let keke = document.getElementById("keke");
if (boutonTom) {

    marie.classList.add("cache");
    keke.classList.add("cache");

    boutonTom.addEventListener("click", function() {
        tom.classList.remove("cache");
        marie.classList.add("cache");
        keke.classList.add("cache");
    });

    boutonMarie.addEventListener("click", function() {
        tom.classList.add("cache");
        marie.classList.remove("cache");
        keke.classList.add("cache");
    });

    boutonKeke.addEventListener("click", function() {
        tom.classList.add("cache");
        marie.classList.add("cache");
        keke.classList.remove("cache");
    });

}