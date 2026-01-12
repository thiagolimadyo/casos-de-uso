import Terminal from "../util/Terminal"
import { PromptObject } from "prompts"
import loginUsuario from "../usuario/loginUsuario"
import registrarUsuario from "../usuario/registrarUsuario"
import Sessao from "../util/Sessao"
import chalk from "chalk"
import listarUsuarios from "../usuario/listarUsuarios"
import cadastrarProduto from "../produto/cadastrarProduto"
import listarProdutos from "../produto/listarProdutos"

function selecaoMenu() {
  const choices = Sessao.usuario
    ? [
        { title: "Listar Usuários", value: "listar-usuarios" },
        { title: "Cadastrar Produto", value: "cadastrar-produto" },
        { title: "Listar Produtos", value: "listar-produtos" },
        { title: chalk.red("Logout"), value: "logout" },
        { title: "Sair", value: "exit" },
      ]
    : [
        {
          title: "Registrar Usuário",
          value: "registrar-usuario",
        },
        { title: "Login Usuário", value: "login-usuario" },
        { title: "Sair", value: "exit" },
      ]

  let opMenu: PromptObject[] = [
    {
      type: "select",
      name: "value",
      message: "Escolha a opcao de Menu",
      choices,
    },
  ]

  return opMenu
}

export default class MenuPrincipal {
  static async renderizar() {
    while (true) {
      const resposta = await Terminal.menu<{ value: string }>("Menu Principal", selecaoMenu())

      switch (resposta.value) {
        case "registrar-usuario":
          await registrarUsuario()
          break
        case "login-usuario":
          await loginUsuario()
          break
        case "listar-usuarios":
          await listarUsuarios()
          break
        case "cadastrar-produto":
          await cadastrarProduto()
          break
        case "listar-produtos":
          await listarProdutos()
          break
        case "logout":
          Sessao.finalizar()
          break
        case "exit":
          process.exit(0)
      }
    }
  }
}
