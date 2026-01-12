import Conversor from "@/core/shared/Conversor"
import UsuarioDTO from "../dto/UsuarioDTO"
import Usuario from "@/core/usuario/model/Usuario"

export default class ConversosSaidaUsuario implements Conversor<Usuario, UsuarioDTO> {
  converter(usuario: Usuario): UsuarioDTO {
    return {
      id: usuario.id.valor,
      nome: usuario.nome.completo,
      email: usuario.email.valor,
    }
  }
}
