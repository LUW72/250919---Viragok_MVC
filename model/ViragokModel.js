import { viraglista } from "../adat.js";

export default class ViragokModel 
{
    #viragLista = []

    constructor()
    {
        this.#viragLista = viraglista;
    }

    getLista()
    {
        //return [...this.#viragLista];
        /* Másolat készül, így nem a referenciát adok át, hanem másolatot listáról */

        return JSON.parse(JSON.stringify(this.#viragLista))
    }

    kedvencModosit(id)
    {
        /* Módosítjuk a viraglistanak az id-edik elemét */

        console.log(id)

        let obj = this.#viragLista.find((elem) => elem.id==id);
        console.log(obj);

        obj.kedvenc = true;

        console.log(obj)
        console.log(this.#viragLista)

    }
}


/* ViragokModel elkészítése */
/* ViragokControler elkészítése */


/* AdminViragokModel 
AdminViragokController*/