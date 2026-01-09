import Usuario from "@/core/usuario/model/Usuario"

export default class Sessao {
  private static _usuario: Usuario | null = null

  static iniciar(usuario: Usuario): void {
    this._usuario = usuario
  }

  static finalizar(): void {
    this._usuario = null
  }

  static get usuario(): Usuario | null {
    return this._usuario
  }
}
