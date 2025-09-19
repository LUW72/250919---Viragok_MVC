/* Virágok neveit és képeit jelenítjük meg */
/* Kell: 
- obj. lista - adat.js
- KEPEK mappa
- Viragok.js
- Virag class -> egyetlen virág megjelenítése
*/



import AdminViragokController from "./controller/AdminViragokController.js";
import ViragokController from "./controller/ViragokController.js";
import AdminViragok from "./view/admin/AdminViragok.js";




document.getElementById("virag").addEventListener("click", ()=>{
    new ViragokController();
});



document.getElementById("admin").addEventListener("click", ()=>{
    new AdminViragokController();
});


/* Admin felület, ill. legyen egy űrlap is, ahol új virágot tudok felvinni
minden virág mellett legyen törlés gomb is 

AdminViragSor   - egyetlen virág a táblázatban 
AdminViragok    - táblázat az összes sorral - ez példányosítja az AdminViragSort
    -> mainben példányosítjuk
Urlap           - itt lenne az űrlap
*/



/* document.getElementById("admin").addEventListener("click", ()=>{
    document.querySelector("article").innerHTML = ""
    new AdminViragok(viraglista, document.querySelector("article"));
}); */





/* window.addEventListener("torol", (event)=>{
    console.log(event.detail)
}) */
