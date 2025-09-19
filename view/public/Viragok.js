/* A virágokat megjelenítse */
import Virag from "./Virag.js";

export default class Viragok
{
    #szuloElem  = "";
    #lista = []

    constructor(lista, szuloElem) 
    {
        this.#lista = lista
        this.#szuloElem = szuloElem
        this.megjelenit()
    }

    megjelenit()
    {
        this.#lista.forEach((element) => {
            new Virag(element, this.#szuloElem)
        });
    }
}