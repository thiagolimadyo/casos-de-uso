import CasoDeUso from "@/core/shared/CasoDeUso"
import RepositorioProduto from "../provider/RepositorioProduto"
import Produto from "../model/Produto"

export default class CadastrarProduto implements CasoDeUso<Produto, void> {
  constructor(private readonly repo: RepositorioProduto) {}

  async executar(produto: Produto): Promise<void> {
    await this.repo.salvar(produto)
  }
}
