import RepositorioUsuario from "@/core/usuario/provider/RepositorioUsuario"
import CriptografiaPadrao from "@/external/auth/CriptografiaPadrao"
import UsuarioDTO from "../dto/UsuarioDTO"
import RegistrarUsuario from "@/core/usuario/service/RegistrarUsuario"
import ProvedorCriptografia from "@/core/usuario/provider/ProvedorCriptografia"

export default class RegistrarUsuarioController {
  constructor(
    private readonly repo: RepositorioUsuario,
    private readonly provedorCripto: ProvedorCriptografia
  ) {}

  async executar(usuario: UsuarioDTO) {
    const casoDeUso = new RegistrarUsuario(this.provedorCripto, this.repo)
    await casoDeUso.executar(usuario)
  }
}
