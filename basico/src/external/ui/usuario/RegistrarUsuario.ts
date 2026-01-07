import { PromptObject } from "prompts"
import Terminal from "../util/Terminal"
import Usuario from "@/core/usuario/model/Usuario"

const opcoesMenuRegistrarUsuario: PromptObject[] = [
  {
    type: "text",
    name: "nome",
    message: "Informe o nome do usuário?",
    initial: "Xuxa da Silva",
  },
  {
    type: "text",
    name: "email",
    message: "Informe o e-mail do usuário?",
    initial: "xuxa.dasilva@microsoft.com",
  },
  {
    type: "password",
    name: "senha",
    message: "Informe a senha do usuário?",
    initial: "123456",
  },
]

export default async function RegistrarUsuario() {
  const response = await Terminal.menu<{
    nome: string
    email: string
    senha: string
  }>("Registrar Usuário", opcoesMenuRegistrarUsuario)

  const { nome, email, senha } = response

  try {
    const usuario = new Usuario({ nome, email, senha })
    Terminal.sucesso(
      `USUÁRIO: \n${usuario.nome.primeiroNome} - ${usuario.email.valor} \nregistrado com sucesso!`
    )
  } catch (error: any) {
    const msg = error instanceof Error ? error.message : "Erro inesperado"

    Terminal.erro(msg)
  } finally {
    await Terminal.pausa()
  }
}
