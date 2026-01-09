import Email from "@/core/shared/Email.js"
import Entidade, { EntidadeProps } from "@/core/shared/Entidade"
import NomePessoa from "@/core/shared/NomePessoa"
import SenhaHash from "@/core/shared/SenhaHash"

export interface UsuarioProps extends EntidadeProps {
  nome?: string
  email?: string
  senha?: string
}

export default class Usuario extends Entidade<UsuarioProps> {
  readonly nome: NomePessoa
  readonly email: Email
  readonly senha?: SenhaHash | null

  constructor(props: UsuarioProps) {
    super(props)
    this.nome = new NomePessoa(props.nome?.trim() ?? "")
    this.email = new Email(props.email?.trim() ?? "", "E-mail pessoal")
    this.senha = props.senha ? new SenhaHash(props.senha) : null
  }

  get semSenha(): Usuario {
    return this.clone({ senha: undefined })
  }
}
