import AdminViragSor from "./AdminViragSor.js";


export default class AdminViragok
{

    #szuloElem = "";
    #lista = []

    constructor(lista, szuloElem)
    {
        this.#lista = lista
        this.#szuloElem = szuloElem
        this.megjelenit()
    }


    megjelenit()
    {

        const tablazatHTML = `
            <table class="table">
                <thead>
                    <tr>
                        <th scope="col">id</th>
                        <th scope="col">Név</th>
                        <th scope="col">Kép útvonal</th>
                        <th scope="col">Művelet</th>
                    </tr>
                </thead>
                <tbody id="table-body">
                
                </tbody>
            </table>
        `;

        this.#szuloElem.innerHTML = tablazatHTML;

        const tbodyElem = this.#szuloElem.querySelector("#table-body");

        for (let index = 0; index < this.#lista.length; index++) 
        {
            new AdminViragSor(this.#lista[index], tbodyElem);
        }
    }    
}