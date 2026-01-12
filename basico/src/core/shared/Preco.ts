export default class Preco {
  constructor(readonly valor: number) {
    if (!valor) {
      throw new Error("Preco inválido.")
    }

    if (valor < 0) {
      throw new Error("O preco precisa ser maior que zero.")
    }
  }

  formatado(padrao: string = "pt-BR", moeda: string = "BRL"): string {
    return Intl.NumberFormat(padrao, {
      style: "currency",
      currency: moeda,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(this.valor)
  }
}
