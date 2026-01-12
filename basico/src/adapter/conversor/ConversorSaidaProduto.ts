import Produto from "@/core/produto/model/Produto"
import Conversor from "@/core/shared/Conversor"
import ProdutoDTO from "../dto/ProdutoDTO"

export default class ConversorSaidaProduto implements Conversor<Produto, ProdutoDTO> {
  converter(produto: Produto): ProdutoDTO {
    return {
      nome: produto.nome.completo,
      precoFormatado: produto.preco.formatado(),
    }
  }
}
