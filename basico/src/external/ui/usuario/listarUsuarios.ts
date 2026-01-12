import RepositorioUsuarioMem from "@/external/db/RepositorioUsuarioMem"
import Terminal from "../util/Terminal"
import ObterUsuariosController from "@/adapter/controller/ObterUsuariosController"

export default async function listarUsuarios() {
  Terminal.titulo("Listar Produtos")

  try {
    const repo = RepositorioUsuarioMem.instance
    const ctrl = new ObterUsuariosController(repo)

    const usuarios = await ctrl.executar()

    await Terminal.tabela(usuarios)
  } catch (error: any) {
    const msg = error instanceof Error ? error.message : "Erro Inesperado"
  } finally {
    await Terminal.pausa()
  }
}
