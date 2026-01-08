import chalk from "chalk"
import Terminal from "../util/Terminal"
import { PromptObject } from "prompts"

import boxen from "boxen"
import loginUsuario from "../usuario/loginUsuario"
import registrarUsuario from "../usuario/registrarUsuario"

const opcoesMenuPrincipal: PromptObject[] = [
  {
    type: "select",
    name: "value",
    message: "Escolha a opcao de Menu",
    choices: [
      {
        title: "Registrar Usuário",
        value: "registrar-usuario",
      },
      { title: "Login Usuário", value: "login-usuario" },
      { title: "Sair", value: "exit" },
    ],
  },
]

export default class MenuPrincipal {
  static async renderizar() {
    while (true) {
      const resposta = await Terminal.menu<{ value: string }>("Menu Principal", opcoesMenuPrincipal)

      switch (resposta.value) {
        case "registrar-usuario":
          await registrarUsuario()
          break
        case "login-usuario":
          await loginUsuario()
          break
        case "exit":
          process.exit(0)
      }
    }
  }
}
