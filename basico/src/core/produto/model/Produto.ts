import Entidade, { EntidadeProps } from "@/core/shared/Entidade"
import NomeSimples from "@/core/shared/NomeSimples"
import Preco from "@/core/shared/Preco"

export interface ProdutoProps extends EntidadeProps {
  nome?: string
  preco?: number
}

export default class Produto extends Entidade<ProdutoProps> {
  readonly nome: NomeSimples
  readonly preco: Preco

  constructor(props: ProdutoProps) {
    super(props)
    this.nome = new NomeSimples(props.nome ?? "")
    this.preco = new Preco(props.preco ?? 0)
  }
}
