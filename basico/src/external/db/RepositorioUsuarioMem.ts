import Usuario from "@/core/usuario/model/Usuario"
import RepositorioUsuario from "@/core/usuario/provider/RepositorioUsuario"

export default class RepositorioUsuarioMem implements RepositorioUsuario {
  static readonly instance = new RepositorioUsuarioMem()

  private constructor(private usuarios: Usuario[] = []) {}

  async buscarPorEmail(email: string): Promise<Usuario | null> {
    return this.usuarios.find((usuario) => usuario.email.valor === email) ?? null
  }

  async buscarTodos(): Promise<Usuario[]> {
    return this.usuarios
  }

  async salvar(usuario: Usuario): Promise<void> {
    this.usuarios.push(usuario)
  }
}
