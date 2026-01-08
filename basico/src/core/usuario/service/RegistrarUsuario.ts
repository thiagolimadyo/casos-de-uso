import CasoDeUso from "@/core/shared/CasoDeUso"
import SenhaForte from "@/core/shared/SenhaForte"
import Usuario from "../model/Usuario"
import ProvedorCriptografia from "../provider/ProvedorCriptografia"
import RepositorioUsuario from "../provider/RepositorioUsuario"

type Entrada = {
  nome: string
  email: string
  senha: string
}

export default class RegistrarUsuario implements CasoDeUso<Entrada, void> {
  constructor(
    private provedorCriptogradia: ProvedorCriptografia,
    private repo: RepositorioUsuario
  ) {}

  async executar(entrada: Entrada): Promise<void> {
    const senha = new SenhaForte(entrada.senha)

    const usuario = new Usuario({
      nome: entrada.nome,
      email: entrada.email,
      senha: this.provedorCriptogradia.criptografar(entrada.senha),
    })

    await this.repo.salvar(usuario)

    const usuarios = await this.repo.buscarTodos()

    console.log(usuarios)
  }
}
