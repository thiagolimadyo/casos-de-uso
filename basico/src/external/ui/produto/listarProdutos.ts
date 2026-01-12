import RepositorioProdutoMem from "@/external/db/RepositorioProdutoMen"
import Terminal from "../util/Terminal"
import ObterProdutosController from "@/adapter/controller/ObterProdutosController"

export default async function listarProdutos() {
  Terminal.titulo("Listar Produtos")

  try {
    const repo = RepositorioProdutoMem.instance
    const ctrl = new ObterProdutosController(repo)

    const produtos = await ctrl.executar()

    await Terminal.tabela(produtos)
  } catch (error: any) {
    const msg = error instanceof Error ? error.message : "Erro Inesperado"
  } finally {
    await Terminal.pausa()
  }
}
