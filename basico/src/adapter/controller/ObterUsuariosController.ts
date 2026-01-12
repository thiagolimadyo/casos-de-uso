import Usuario from "@/core/usuario/model/Usuario"
import RepositorioUsuario from "@/core/usuario/provider/RepositorioUsuario"
import ObterUsuarios from "@/core/usuario/service/ObterUsuarios"
import ConversosSaidaUsuario from "../conversor/ConversosSaidaUsuario"

export default class ObterUsuariosController {
  constructor(private readonly repo: RepositorioUsuario) {}

  async executar(): Promise<Usuario[]> {
    const casoDeUso = new ObterUsuarios(this.repo, new ConversosSaidaUsuario())
    const usuarios = casoDeUso.executar()

    return usuarios
  }
}
