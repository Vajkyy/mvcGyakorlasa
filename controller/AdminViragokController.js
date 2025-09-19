import AdminViragok from "../view/admin/AdminViragok.js";
import AdminViragokModell from "../modell/AdminViragokModell.js";

export default class AdminViragokController {
  #adminViragokModel = [];
  #viraglista = [];
  #szuloElem;

  constructor() {
    this.#adminViragokModel = new AdminViragokModell();
    this.#viraglista = this.#adminViragokModel.getLista();
    this.#szuloElem = document.querySelector("article");
    this.#szuloElem.innerHTML = "";

    new AdminViragok(this.#viraglista, this.#szuloElem);

    this.esemenykezelo();
  }

  esemenykezelo() {
    window.addEventListener("torol", (event) => {
      this.#adminViragokModel.torol(event.detail);
      this.#viraglista = this.#adminViragokModel.getLista();
      this.#szuloElem.innerHTML = "";
      new AdminViragok(this.#viraglista, this.#szuloElem);
    });
  }
}
