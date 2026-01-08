export default class SenhaHash {
  static readonly REGEX = /^\$2[ayb]\$[0-9]{2}\$[A-Za-z0-9\.\/]{53}$/

  constructor(readonly hash: string) {
    // if (!valor) {
    //   throw new Error("A senha deve ser informada.")
    // }

    if (!SenhaHash.REGEX.test(hash)) {
      throw new Error("A senha informada não é um hash válido.")
    }
  }
}
