import Usuario from "../model/Usuario"

export default interface RepositorioUsuario {
  buscarPorEmail(email: string): Promise<Usuario | null>
  obterTodos(): Promise<Usuario[]>
  salvar(usuario: Usuario): Promise<void>
}
