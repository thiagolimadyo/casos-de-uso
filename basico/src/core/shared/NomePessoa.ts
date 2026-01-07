import NomeSimples from "./NomeSimples"

export default class NomePessoa extends NomeSimples {
  constructor(
    completo: string,
    min: number = 3,
    max: number = 50,
    atributo: string = "nome"
  ) {
    super(completo, min, max, atributo)

    if (completo.split(" ").length < 2) {
      throw new Error(`O ${atributo} deve ter pelo menos um sobrenome`)
    }
  }

  get primeiroNome() {
    return this.completo.split(" ")[0]
  }

  get ultimoNome() {
    return this.completo.split(" ").at(-1)
  }
}

const pessoa = new NomePessoa("Bel Marques")
console.log(pessoa)
