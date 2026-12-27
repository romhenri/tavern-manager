import { describe, expect, it } from 'vitest'
import { isolaChao } from './regras.ts'

// sala 5x3 (x 0..4, y 0..2)
const sala = (x: number, y: number) => x >= 0 && x < 5 && y >= 0 && y < 3

describe('isolaChao', () => {
  it('deixa erguer parede que ainda tem passagem', () => expect(isolaChao(sala, [0, 0], [[2, 0], [2, 1]])).toBe(false))
  it('não deixa a parede fechar um pedaço do chão', () => expect(isolaChao(sala, [0, 0], [[2, 0], [2, 1], [2, 2]])).toBe(true))
})
