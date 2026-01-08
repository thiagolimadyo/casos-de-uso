export default class SenhaForte {
  readonly valor: string

  constructor(valor: string) {
    if (!valor) throw new Error("A senha deve ser informada")
    if (valor.length < 8) throw new Error("A senha deve ter pelo menos 8 caracteres")
    if (!/[a-z]/.test(valor)) throw new Error("A senha deve ter pelo menos uma letra minúscula")
    if (!/[A-Z]/.test(valor)) throw new Error("A senha deve ter pelo menos uma letra maiúscula")
    if (!/[0-9]/.test(valor)) throw new Error("A senha deve ter pelo menos um número")
    if (!/[^a-zA-Z0-9]/.test(valor))
      throw new Error("A senha deve ter pelo menos um caractere especial")

    this.valor = valor
  }
}
