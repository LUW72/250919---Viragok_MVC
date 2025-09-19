export default class Virag
{
    /* Egyetlen virág
        obj + szuloElem
    */

    #obj = {};
    #szuloElem = "";
    #gombElem = "";

    constructor(obj, szuloElem)
    {
        
        this.#obj = obj;
        //console.log(this.#obj)
        this.#szuloElem = szuloElem;
        this.megjelenit();

        /* buttonra kattintva ki tudjam választani a virágot */
        this.#gombElem = document.getElementById(this.#obj.id)
        //console.log(this.#gombElem)
        this.esemenyTrigger()
    }

    megjelenit()
    {
        let html = `
            <div class="card" style="width: 18rem;">
                <img src="${this.#obj.kep}" class="card-img-top" alt="${this.#obj.nev}">
                <div class="card-body">
                    <h5 class="card-title">${this.#obj.nev}</h5>
                    <button class="btn btn-primary" id=${this.#obj.id}>Kiválaszt</button>
                </div>
            </div>
        `;

        this.#szuloElem.insertAdjacentHTML("beforeend", html);
    }

    esemenyTrigger()
    {
        /* Ha rákattintunk, kiváltunk egy saját eseményt, amire majd a főprogram feliratkozik */

        this.#gombElem.addEventListener("click", ()=> {
            //console.log("Katt")
            let esemeny = new CustomEvent("kivalaszt", {detail:this.#obj.id})
            window.dispatchEvent(esemeny)
        })

        
    }
}