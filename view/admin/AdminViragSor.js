

export default class AdminViragSor
{

    #obj = {};
    #szuloElem = "";
    #gombElem = ""

    constructor(obj, szuloElem)
    {
        this.#obj = obj
        this.#szuloElem = szuloElem
        this.megjelenit()
        this.#gombElem = document.getElementById(`torol-${this.#obj.id}`)
        this.torolTrigger()
    }

    megjelenit()
    {
        let sor = `
            <tr>
                <th scope="row">${this.#obj.id}</th>
                    <td>${this.#obj.nev}</td>
                    <td>${this.#obj.kep}</td>
                    <td><button type="button" class="btn btn-danger" id="torol-${this.#obj.id}">Töröl</button></td>
            </tr>
        `

        this.#szuloElem.insertAdjacentHTML("beforeend", sor);
    }

    torolTrigger()
    {
        this.#gombElem.addEventListener("click", ()=> {
            console.log("Törlés")
            let esemeny = new CustomEvent("torol", { detail: { id: this.#obj.id } });
            window.dispatchEvent(esemeny)
        })
    }
}