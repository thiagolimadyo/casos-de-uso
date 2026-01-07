export default class Email {
  readonly valor: string
  static readonly EMAIL_REGEX =
    /^[a-zA-Z0-9._%+-]+@([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/

  constructor(valor: string, atributo: string = "E-mail") {
    if (!valor) {
      throw new Error(`O ${atributo} deve ser informado!`)
    }

    if (!Email.EMAIL_REGEX.test(valor)) {
      throw new Error(`O ${atributo} informado é inválido!`)
    }

    this.valor = valor.toLocaleLowerCase()
  }

  get nomeUsuario(): string {
    return this.valor.split("@")[0]
  }

  get dominio(): string {
    return this.valor.split("@")[1]
  }
}
