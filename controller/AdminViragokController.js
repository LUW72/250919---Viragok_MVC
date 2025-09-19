import AdminViragokModel from "../model/AdminViragokModel.js";
import AdminViragok from "../view/admin/AdminViragok.js";

export default class AdminViragokController
{
    #adminviragokModel = []
    #viraglista = []
    #szuloElem;

    constructor()
    {
        this.#adminviragokModel = new AdminViragokModel();
        this.#viraglista = this.#adminviragokModel.getLista();

        this.#szuloElem = document.querySelector("article");

        this.#szuloElem.innerHTML = "";

        new AdminViragok(this.#viraglista, this.#szuloElem)

        this.esemenykezelo();
    }

    esemenykezelo()
    {
        window.addEventListener("torol", (event)=>{
            console.log(event.detail)
            console.log(this.#viraglista)
            
            this.#adminviragokModel.torol(event.detail.id);

            this.#viraglista = this.#adminviragokModel.getLista();

            new AdminViragok(this.#viraglista, this.#szuloElem);
        });
    }
    
    
}