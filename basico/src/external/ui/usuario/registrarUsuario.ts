import { PromptObject } from "prompts"
import Terminal from "../util/Terminal"
import RegistrarUsuario from "@/core/usuario/service/RegistrarUsuario"
import CriptografiaPadrao from "@/external/auth/CriptografiaPadrao"
import RepositorioUsuarioMem from "@/external/db/RepositorioUsuarioMem"

const opMenu: PromptObject[] = [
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

type Entrada = {
  nome: string
  email: string
  senha: string
}

export default async function registrarUsuario() {
  const response = await Terminal.menu<Entrada>("Registrar Usuário", opMenu)
  const { nome, email, senha } = response

  try {
    const provedorCripto = new CriptografiaPadrao()
    const repositorioUsuario = RepositorioUsuarioMem.instance
    console.log("Instancia Repositorio de Usuarios", repositorioUsuario)
    const casoDeUso = new RegistrarUsuario(provedorCripto, repositorioUsuario)

    await casoDeUso.executar({ nome, email, senha })

    Terminal.sucesso(`Usuário registrado com sucesso!`)
  } catch (error: any) {
    const msg = error instanceof Error ? error.message : "Erro inesperado"

    Terminal.erro(msg)
  } finally {
    await Terminal.pausa()
  }
}
