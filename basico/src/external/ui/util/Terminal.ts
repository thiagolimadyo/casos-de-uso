import { createTable } from "@visulima/tabular"
import chalk from "chalk"
import ora from "ora"
import boxen from "boxen"
import prompts, { PromptObject } from "prompts"
import Sessao from "./Sessao"

// Pacote	Pra que serve
// chalk	cores e estilos de texto
// ora	    spinner / loading
// boxen	caixas / títulos (opcional)

export default class Terminal {
  static titulo(texto: string): void {
    console.clear()
    console.log(
      boxen(chalk.bold.green(texto), {
        width: process.stdout.columns,
        padding: { top: 1, bottom: 1, left: 1 },
        borderColor: "green",
      })
    )
  }

  static async menu<T>(titulo: string, opcoes: PromptObject[]): Promise<T> {
    Terminal.titulo(`${titulo} ${Sessao.usuario ? ` - (${Sessao.usuario.email.valor})` : ""} `)
    return prompts(opcoes) as T
  }

  static async pausa(mensagem: string = "Pressione enter para continuar..."): Promise<void> {
    await prompts({
      type: "text",
      name: "continue",
      message: mensagem,
    })
  }

  static sucesso(texto: string): void {
    console.log(
      boxen(chalk.green(texto), {
        borderColor: "green",
        borderStyle: "classic",
      })
    )
  }

  static erro(texto: string): void {
    console.log(
      boxen(chalk.red(texto), {
        borderColor: "red",
        borderStyle: "classic",
      })
    )
  }

  static async tabela(dados: any[]) {
    const table = createTable({
      maxWidth: 100,
      showHeader: true,
      style: {
        paddingLeft: 1,
        paddingRight: 1,
      },
      wordWrap: true,
    })

    table.setHeaders(Object.keys(dados[0]))
    dados.map((dado) => table.addRow(Object.values(dado)))

    console.log(table.toString())
  }
}
