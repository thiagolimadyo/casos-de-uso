import RepositorioUsuarioMem from "@/external/db/RepositorioUsuarioMem"
import Terminal from "../util/Terminal"
import ObterUsuarios from "@/core/usuario/service/ObterUsuarios"

export default async function listarUsuarios() {
  await Terminal.menu<void>("Listar Usuários", [])

  try {
    const repositorioUsuario = RepositorioUsuarioMem.instance
    const casoDeUso = new ObterUsuarios(repositorioUsuario)

    const usuarios = await casoDeUso.executar()

    await Terminal.tabela(
      usuarios.map((usuario) => ({
        id: usuario.id.valor,
        nome: usuario.nome.completo,
        email: usuario.email.valor,
      }))
    )
  } catch (error: any) {
    const msg = error instanceof Error ? error.message : "Erro Inesperado"
  } finally {
    await Terminal.pausa()
  }
}
