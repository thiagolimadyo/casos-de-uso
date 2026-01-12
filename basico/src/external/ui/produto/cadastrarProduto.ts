import { PromptObject } from "prompts"
import Terminal from "../util/Terminal"
import RepositorioProdutoMem from "@/external/db/RepositorioProdutoMen"
import CadastrarProduto from "@/core/produto/service/CadastrarProduto"
import Produto from "@/core/produto/model/Produto"

const opMenu: PromptObject[] = [
  {
    type: "text",
    name: "nome",
    message: "Informe o nome do Produto",
    initial: "Caneta",
  },
  {
    type: "number",
    name: "preco",
    message: "Informe o preco do Produto",
    initial: "10.99",
  },
]

type Entrada = {
  nome: string
  preco: number
}

export default async function cadastrarProduto() {
  const response = await Terminal.menu<Entrada>("Cadastrar Produto", opMenu)
  const { nome, preco } = response

  try {
    const repositorioProduto = RepositorioProdutoMem.instance
    const casoDeUso = new CadastrarProduto(repositorioProduto)

    const produto = new Produto({ nome, preco })

    await casoDeUso.executar(produto)

    Terminal.sucesso(`Produto ${produto.nome.completo} registrado com sucesso!`)
  } catch (error: any) {
    const msg = error instanceof Error ? error.message : "Erro inesperado"

    Terminal.erro(msg)
  } finally {
    await Terminal.pausa()
  }
}
