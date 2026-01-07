export default class NomeSimples {
  constructor(
    readonly completo: string,
    min: number = 3,
    max: number = 50,
    atributo: string = "nome"
  ) {
    if (min > max) {
      throw new Error(`Tamanho mínimo não pode ser maior que o tamanho máximo`)
    }

    if (!completo) {
      throw new Error(`O ${atributo} não pode ser vazio.`)
    }

    if (
      completo.split(" ")[0].length < min ||
      completo.split(" ")[0].length > max
    ) {
      throw new Error(
        `O ${atributo} deve ter entre ${min} e ${max} caracteres.`
      )
    }
  }
}
