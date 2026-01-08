import ProvedorCriptografia from "@/core/usuario/provider/ProvedorCriptografia"
import { hashSync, compareSync, genSaltSync } from "bcrypt"

export default class CriptografiaPadrao implements ProvedorCriptografia {
  criptografar(senha: string): string {
    const salt = genSaltSync(10)
    return hashSync(senha, salt)
  }
  comparar(senha: string, hash: string): boolean {
    return compareSync(senha, hash)
  }
}
