import { PromptObject } from "prompts"
import Terminal from "../util/Terminal"
import Usuario, { UsuarioProps } from "@/core/usuario/model/Usuario"
import CriptografiaPadrao from "@/external/auth/CriptografiaPadrao"
import RepositorioUsuarioMem from "@/external/db/RepositorioUsuarioMem"
import LoginUsuario from "@/core/usuario/service/LoginUsuario"
import Sessao from "../util/Sessao"

const opMenu: PromptObject[] = [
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

type Entrada = {
  email: string
  senha: string
}

export default async function loginUsuario() {
  const response = await Terminal.menu<Entrada>("Login Usuário", opMenu)
  const { email, senha } = response

  try {
    const provedorCripto = new CriptografiaPadrao()
    const repositorioUsuario = RepositorioUsuarioMem.instance
    const casoDeUso = new LoginUsuario(provedorCripto, repositorioUsuario)
    const usuario = await casoDeUso.executar({ email, senha })

    Sessao.iniciar(usuario)
    Terminal.sucesso(`Usuário ${usuario.nome.completo} logado com sucesso!`)
  } catch (error: any) {
    const msg = error instanceof Error ? error.message : "Erro inesperado"

    Terminal.erro(msg)
  } finally {
    await Terminal.pausa()
  }
}
