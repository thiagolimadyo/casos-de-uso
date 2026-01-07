import Id from "@/core/shared/Id"
import { describe, it, expect } from "vitest"

const idValido = "e9c85585-64c2-4115-ac37-2349dd072f03"
const idInvalido = "e9c85585-64c2-4115-ac37-2349dd072f0"

describe("VO Id.ts", () => {
  it("Deve criar um novo Id válido", () => {
    const id = Id.novo
    expect(id.novo).toBeTruthy()
    expect(id.valor).toHaveLength(36)
  })

  it("Deve criar um Id válido existente", () => {
    const id = new Id(idValido)
    expect(id.novo).toBeFalsy()
    expect(id.valor).toBe(idValido)
  })

  it("Deve lancar erro ao tentar criar um Id com valor inválido", () => {
    expect(() => new Id(idInvalido)).toThrowError("Id Inválido")
  })

  it("Deve comparar 2 ids como iguais", () => {
    const id1 = new Id(idValido)
    const id2 = new Id(idValido)
    expect(id1.igual(id2)).toBeTruthy()
    expect(id1.diferente(id2)).toBeFalsy()
  })

  it("Deve comparar 2 ids como diferentes", () => {
    const id1 = Id.novo
    const id2 = new Id(idValido)
    expect(id1.diferente(id2)).toBeTruthy()
    expect(id1.igual(id2)).toBeFalsy()
  })
})
