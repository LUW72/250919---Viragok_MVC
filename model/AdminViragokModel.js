import { viraglista } from "../adat.js";

export default class AdminViragokModel
{
    #viragLista = []

    constructor()
    {
        this.#viragLista = viraglista;
    }

    getLista()
    {
        return JSON.parse(JSON.stringify(this.#viragLista))
    }


    torol(id)
    {
        console.log(id)

        let index = this.#viragLista.findIndex((elem) => elem.id === id);

        this.#viragLista.splice(index.id, 1);
    }
}