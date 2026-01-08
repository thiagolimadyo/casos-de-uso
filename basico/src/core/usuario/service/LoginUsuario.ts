import CasoDeUso from "@/core/shared/CasoDeUso"
import Usuario from "../model/Usuario"
import Email from "@/core/shared/Email"
import RepositorioUsuario from "../provider/RepositorioUsuario"
import ProvedorCriptografia from "../provider/ProvedorCriptografia"

type Entrada = {
  email: string
  senha: string
}

export default class LoginUsuario implements CasoDeUso<Entrada, Usuario> {
  constructor(
    private provedorCripto: ProvedorCriptografia,
    private repositorioUsuario: RepositorioUsuario
  ) {}

  async executar(entrada: Entrada): Promise<Usuario> {
    const email = new Email(entrada.email)

    const usuario = await this.repositorioUsuario.buscarPorEmail(email.valor)
    if (!usuario) throw new Error("Usuário não encontrado.")

    const mesmaSenha = this.provedorCripto.comparar(entrada.senha, usuario.senha?.hash ?? "")
    if (!mesmaSenha) throw new Error("Senha incorreta.")

    return usuario.semSenha
  }
}
