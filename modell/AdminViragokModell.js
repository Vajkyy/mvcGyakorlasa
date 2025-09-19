import { viragLista } from "../adat.js";

export default class AdminViragokModell {
  #viragLista = [];

  constructor() {
    this.#viragLista = [...viragLista];
  }

  getLista() {
    return JSON.parse(JSON.stringify(this.#viragLista));
  }

  torol(id) {
    this.#viragLista = this.#viragLista.filter(v => v.id !== id);
  }

}