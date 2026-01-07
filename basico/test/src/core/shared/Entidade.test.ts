import { it, describe, expect } from "vitest"
import Entidade, { EntidadeProps } from "@/core/shared/Entidade"
import { fakerPT_BR as faker } from "@faker-js/faker"

export interface PessoaProps extends EntidadeProps {
  nome: string
  email: string
}

export default class Pessoa extends Entidade<PessoaProps> {
  readonly nome: string
  readonly email: string

  constructor(props: PessoaProps) {
    super(props)
    this.nome = props.nome
    this.email = props.email
  }
}

describe("Entidade.ts", () => {
  it("Deve criar uma nova entidade válida", () => {
    const p1 = new Pessoa({
      nome: faker.person.fullName(),
      email: faker.internet.email(),
    })

    expect(p1).toBeDefined()
  })

  it("Deve comparar duas entidades como iguais", () => {
    const p1 = new Pessoa({
      nome: faker.person.fullName(),
      email: faker.internet.email(),
    })
    const p2 = p1.clone()

    expect(p1.igual(p2)).toBeTruthy()
  })

  it("Deve comparar duas entidades como diferentes", () => {
    const p1 = new Pessoa({
      nome: faker.person.fullName(),
      email: faker.internet.email(),
    })

    const p2 = new Pessoa({
      nome: faker.person.fullName(),
      email: faker.internet.email(),
    })

    expect(p1.diferente(p2)).toBeTruthy()
  })
})
