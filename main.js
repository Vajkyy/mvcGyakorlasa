/* feladat jelenítsük meg kis kártyák formájában a virágok neveit és képeit
kell: 
objektumlista - adat.js
KEPEK mappa
Virag osztály - egyetlen virág megjelenításe

*/
import ViragokController from "./controller/ViragokController.js";
import AdminViragokController from "./controller/AdminViragokController.js";

new ViragokController();
new AdminViragokController();

// Virágok gomb eseménykezelő
document.getElementById("virag").addEventListener("click", () => {
  new ViragokController();
});

// Admin gomb eseménykezelő
document.getElementById("admin").addEventListener("click", () => {
  new AdminViragokController();
});

/* window.addEventListener("torol", (event) => {
    console.log(event.detail)
}) */

/* legyen egy admin felület, ahol táblázatosan listázom a virágokat és ott legyen egy űrlap is, ahol új virágot tudok felvinni 
Minden virág mellett legyen egy törlés gomb is. 
osztályok:
AdminViragSor - egyetlen egy virág a táblázatban
AdminViragok - táblázat az összes sorral.  - ez példányosítja az AdminViragSor
main-ben példányosítjuk az AdminViragok- at. 


Urlap - itt lenne a felviteli űrlap

*/
