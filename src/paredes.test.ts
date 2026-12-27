import { describe, expect, it } from 'vitest'
import { acertaObras, isolaChao, trechos, PRECO_PAREDE } from './regras.ts'

// sala 5x3 (x 0..4, y 0..2)
const sala = (x: number, y: number) => x >= 0 && x < 5 && y >= 0 && y < 3

describe('isolaChao', () => {
  it('deixa erguer parede que ainda tem passagem', () => expect(isolaChao(sala, [0, 0], [[2, 0], [2, 1]])).toBe(false))
  it('não deixa a parede fechar um pedaço do chão', () => expect(isolaChao(sala, [0, 0], [[2, 0], [2, 1], [2, 2]])).toBe(true))
})

// quadrado de parede 6x6 com chão dentro
const planta = (x: number, y: number) => (x < 0 || y < 0 || x > 5 || y > 5 ? ',' : x === 0 || y === 0 || x === 5 || y === 5 ? '#' : 'w')
const passos = (f: (i: number) => [number, number]) => [1, 2, 3, 4].map((i) => [f(i)])
const paredes = trechos([passos((i) => [i, 0]), passos((i) => [i, 5]), passos((i) => [0, i]), passos((i) => [5, i]), passos((i) => [2, i])], planta)
const cantos: [number, number][] = [[0, 0], [5, 0], [0, 5], [5, 5]]

describe('paredes inteiras', () => {
  it('parede já contada não abre uma linha nova no chão ao lado', () => {
    const altas = passos((i) => [i, 0]).map(([[x, y]]): [number, number][] => [[x, y + 1], [x, y]])
    expect(trechos([passos((i) => [i, 0]), altas], planta)).toHaveLength(1)
  })
  it('a parede nova tem um vão no meio', () => expect(paredes[4]).toEqual({ nova: true, tiles: [[2, 1], [2, 4]] }))
  it('um tile derrubado (save antigo) leva a parede toda, sem o canto que ainda segura outra', () => {
    const { obras } = acertaObras([[2, 0, false]], paredes, cantos, planta)
    expect(obras).toHaveLength(4)
  })
  it('o canto cai quando as duas paredes dele caem', () => {
    const { obras } = acertaObras([[2, 0, false], [0, 2, false]], paredes, cantos, planta)
    expect(obras).toContainEqual([0, 0, false])
    expect(obras).toHaveLength(9)
  })
  it('parede erguida pela metade sai e devolve o ouro; inteira fica', () => {
    expect(acertaObras([[2, 1, true]], paredes, cantos, planta)).toEqual({ obras: [], devolve: PRECO_PAREDE })
    expect(acertaObras([[2, 1, true], [2, 4, true]], paredes, cantos, planta).devolve).toBe(0)
  })
})
