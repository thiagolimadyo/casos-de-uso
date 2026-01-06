import chalk from "chalk"
import Terminal from "../util/Terminal"
import { PromptObject } from "prompts"
import RegistrarUsuario from "../usuario/RegistrarUsuario"
import boxen from "boxen"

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
      { title: "Opcão 2", value: "opcao-2" },
      { title: "Sair", value: "exit" },
    ],
  },
]

export default class MenuPrincipal {
  static async renderizar() {
    while (true) {
      const resposta = await Terminal.menu<{ value: string }>(
        "Menu Principal",
        opcoesMenuPrincipal
      )

      switch (resposta.value) {
        case "registrar-usuario":
          const usuario = await RegistrarUsuario()
          const { nome, email } = usuario

          console.log(`\n\tNome: ${nome}, \n\tE-mail: ${email}\n`)

          await Terminal.pausa()
          break
        case "opcao-2":
          console.log(chalk.bold.red(`Você escolheu ${resposta.value}`))
          break
        case "exit":
          process.exit(0)
      }
    }
  }
}
