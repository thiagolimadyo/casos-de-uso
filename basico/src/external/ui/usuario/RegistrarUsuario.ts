import { PromptObject } from "prompts"
import Terminal from "../util/Terminal"

const opcoesMenuRegistrarUsuario: PromptObject[] = [
  {
    type: "text",
    name: "nome",
    message: "Informe o nome do usuário?",
  },
  {
    type: "text",
    name: "email",
    message: "Informe o e-mail do usuário?",
  },
  {
    type: "password",
    name: "senha",
    message: "Informe a senha do usuário?",
  },
]

export default async function RegistrarUsuario() {
  const response = await Terminal.menu<{
    nome: string
    email: string
    senha: string
  }>("Registrar Usuário", opcoesMenuRegistrarUsuario)

  const { nome, email, senha } = response

  return { nome, email, senha }
}
