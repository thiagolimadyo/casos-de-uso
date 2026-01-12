import CasoDeUso from "@/core/shared/CasoDeUso"
import Usuario from "../model/Usuario"
import RepositorioUsuario from "../provider/RepositorioUsuario"
import Conversor from "@/core/shared/Conversor"

export default class ObterUsuarios implements CasoDeUso<void, Usuario[]> {
  constructor(
    private readonly repo: RepositorioUsuario,
    private readonly conversorSaida: Conversor<Usuario, any>
  ) {}

  async executar(): Promise<Usuario[]> {
    const usuarios = await this.repo.obterTodos()
    return usuarios.map((usuario) => this.conversorSaida.converter(usuario))
  }
}
