import { describe, expect, it } from 'vitest'
import { posar, quadroDe, type Acao, type Raca } from './animacao.ts'
import { ELFO, KOBOLD, ORC, spriteDe, ANOES } from './anoes.ts'
import { MINOTAURO_G } from './lutadores.ts'
import type { Grid } from './sprites.ts'

const CASOS: [Raca, Grid][] = [['anao', spriteDe(ANOES[0])], ['orc', ORC], ['elfo', ELFO], ['kobold', KOBOLD], ['minotauro', MINOTAURO_G]]
const ACOES: Acao[] = ['andar', 'beber', 'rir', 'guarda']

describe('animação por raça', () => {
  it('nunca tira os pés da linha de base', () => {
    for (const [raca, g] of CASOS) for (const acao of ACOES) for (let t = 0; t < 6000; t += 50) {
      const r = posar(g, raca, quadroDe(raca, acao, t)), lado = (r[0].length - g[0].length) / 2
      expect(r.at(-1)!.slice(lado, lado + g[0].length)).toEqual(g.at(-1))
      expect(Number.isInteger(lado)).toBe(true)
    }
  })
  it('cada raça anda, bebe e ri diferente', () => {
    const racas: Raca[] = ['anao', 'humano', 'goblin', 'orc', 'kobold', 'elfo']
    for (const acao of ['andar', 'beber', 'rir'] as Acao[]) {
      const fitas = racas.map((r) => JSON.stringify(Array.from({ length: 200 }, (_, k) => { const { caneca, ...p } = quadroDe(r, acao, k * 40); return [p, !!caneca] })))
      expect(new Set(fitas).size).toBe(racas.length)
    }
  })
})
