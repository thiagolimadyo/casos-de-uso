import RepositorioProduto from "@/core/produto/provider/RepositorioProduto"
import ProdutoDTO from "../dto/ProdutoDTO"
import ObterProdutos from "@/core/produto/service/ObterProdutos"
import ConversorSaidaProduto from "../conversor/ConversorSaidaProduto"

export default class ObterProdutosController {
  constructor(private readonly repo: RepositorioProduto) {}

  async executar(): Promise<ProdutoDTO[]> {
    const casoDeUso = new ObterProdutos(this.repo, new ConversorSaidaProduto())
    const produtos = await casoDeUso.executar()

    return produtos
  }
}
