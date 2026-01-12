import CasoDeUso from "@/core/shared/CasoDeUso"
import Produto from "../model/Produto"
import RepositorioProduto from "../provider/RepositorioProduto"
import Conversor from "@/core/shared/Conversor"

export default class ObterProdutos implements CasoDeUso<void, any[]> {
  constructor(
    private readonly repo: RepositorioProduto,
    private readonly conversorSaida: Conversor<Produto, any>
  ) {}

  async executar(): Promise<any[]> {
    const produtos = await this.repo.obterTodos()
    return produtos.map((p) => this.conversorSaida.converter(p))
  }
}
