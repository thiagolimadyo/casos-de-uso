import CasoDeUso from "@/core/shared/CasoDeUso"
import SenhaForte from "@/core/shared/SenhaForte"
import Usuario from "../model/Usuario"
import ProvedorCriptografia from "../provider/ProvedorCriptografia"
import RepositorioUsuario from "../provider/RepositorioUsuario"
import UsuarioDTO from "@/adapter/dto/UsuarioDTO"

// export type Entrada = {
//   nome: string
//   email: string
//   senha: string
// }

export default class RegistrarUsuario implements CasoDeUso<UsuarioDTO, void> {
  constructor(
    private provedorCriptogradia: ProvedorCriptografia,
    private repo: RepositorioUsuario
  ) {}

  async executar(entrada: UsuarioDTO): Promise<void> {
    const senha = new SenhaForte(entrada.senha ?? "")

    const usuario = new Usuario({
      nome: entrada.nome,
      email: entrada.email,
      senha: this.provedorCriptogradia.criptografar(entrada.senha ?? ""),
    })

    await this.repo.salvar(usuario)
  }
}
