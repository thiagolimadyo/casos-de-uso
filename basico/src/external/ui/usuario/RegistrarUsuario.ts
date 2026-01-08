import { PromptObject } from "prompts"
import Terminal from "../util/Terminal"
import RegistrarUsuario from "@/core/usuario/service/RegistrarUsuario"
import CriptografiaPadrao from "@/external/auth/CriptografiaPadrao"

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
    // type: "password",
    type: "text",
    name: "senha",
    message: "Informe a senha do usuário?",
    initial: "!Senha123",
  },
]

export default async function registrarUsuario() {
  const response = await Terminal.menu<{
    nome: string
    email: string
    senha: string
  }>("Registrar Usuário", opcoesMenuRegistrarUsuario)

  const { nome, email, senha } = response

  try {
    const provedorCripto = new CriptografiaPadrao()
    const casoDeUso = new RegistrarUsuario(provedorCripto)

    await casoDeUso.executar({ nome, email, senha })

    Terminal.sucesso(`Usuário registrado com sucesso!`)
  } catch (error: any) {
    const msg = error instanceof Error ? error.message : "Erro inesperado"

    Terminal.erro(msg)
  } finally {
    await Terminal.pausa()
  }
}
