// Animação com personalidade: cada raça anda, bebe e ri do seu jeito. Só muda o desenho: os pés (a linha de base do
// y-sort) e a posição de quem é desenhado nunca mudam.
import type { Grid } from './sprites.ts'

export type Raca = 'anao' | 'humano' | 'goblin' | 'orc' | 'kobold' | 'elfo' | 'draconato' | 'minotauro' | 'halfling' | 'tabaxi' | 'changeling'
/** `sobe`: o corpo todo sai do chão; `tronco`: tudo acima das pernas desce (+) ou estica (-); `cabeca`: só a cabeça, idem;
 * `inclina` e `vira`: tronco e cabeça para a frente (+) ou para trás. `caneca`: onde ela está, a partir dos pés. */
export type Pose = { sobe: number; tronco: number; cabeca: number; inclina: number; vira: number; caneca?: { x: number; y: number } }
export const PARADO: Pose = { sobe: 0, tronco: 0, cabeca: 0, inclina: 0, vira: 0 }
const pose = (p: Partial<Pose>): Pose => ({ ...PARADO, ...p })

/** Linhas, a contar dos pés, onde acabam as pernas e onde começa a cabeça; e a altura da boca. */
const CORPO: Record<Raca, { pernas: number; pescoco: number; boca: number }> = {
  anao: { pernas: 3, pescoco: 7, boca: 8 }, humano: { pernas: 7, pescoco: 15, boca: 16 }, goblin: { pernas: 3, pescoco: 8, boca: 8 },
  orc: { pernas: 9, pescoco: 22, boca: 23 }, kobold: { pernas: 3, pescoco: 8, boca: 8 }, elfo: { pernas: 10, pescoco: 22, boca: 22 },
  halfling: { pernas: 2, pescoco: 6, boca: 7 }, tabaxi: { pernas: 6, pescoco: 12, boca: 13 }, changeling: { pernas: 6, pescoco: 15, boca: 15 },
  draconato: { pernas: 6, pescoco: 13, boca: 14 }, minotauro: { pernas: 8, pescoco: 17, boca: 19 },
}

/** Quadro atual de um ciclo de `quadros`, cada um de `ms`. */
const passo = <T>(t: number, ms: number, quadros: readonly T[]) => quadros[Math.floor(t / ms) % quadros.length]

const ANDAR: Partial<Record<Raca, (t: number) => Pose>> = {
  // gingado pesado de um lado para o outro
  anao: (t) => passo(t, 150, [pose({ inclina: -1, vira: -1 }), pose({ sobe: 1 }), pose({ inclina: 1, vira: 1 }), pose({ sobe: 1 })]),
  // passo comum
  humano: (t) => passo(t, 120, [PARADO, pose({ sobe: 1 })]),
  // correria curvada, aos saltinhos
  goblin: (t) => passo(t, 70, [pose({ inclina: 1, vira: 1, cabeca: 1 }), pose({ sobe: 2, inclina: 1, vira: 1 }), pose({ inclina: 1, vira: 1, cabeca: 1 }), pose({ sobe: 1, inclina: 1, vira: 1 })]),
  // pisada: o corpo desaba a cada passo
  orc: (t) => passo(t, 190, [pose({ tronco: 1, inclina: -1, vira: -1 }), PARADO, pose({ tronco: 1, inclina: 1, vira: 1 }), PARADO]),
  // pulinhos aos pares, com uma parada no meio
  kobold: (t) => passo(t, 80, [pose({ sobe: 2 }), pose({ tronco: 1 }), pose({ sobe: 2 }), pose({ tronco: 1 }), PARADO, PARADO]),
  // desliza: quase não sobe nem desce
  elfo: (t) => passo(t, 320, [PARADO, pose({ cabeca: -1 })]),
}

/** Bebida: `x`, `y` da caneca a partir dos pés (x para a frente). */
function beber(raca: Raca, t: number): Pose {
  const { boca, pernas } = CORPO[raca], mesa = { x: 6, y: pernas + 1 }, meio = { x: 6, y: (pernas + boca) >> 1 }, nos = { x: 3, y: boca - 2 }
  switch (raca) {
    case 'anao': // golão com a cabeça jogada para trás, e um suspiro
      return passo(t, 200, [...repete(5, pose({ caneca: mesa })), pose({ caneca: meio }), ...repete(4, pose({ caneca: { x: 3, y: boca }, vira: -1, inclina: -1 })), pose({ caneca: mesa, tronco: 1 })])
    case 'goblin': // vários goles miúdos, escondido
      return passo(t, 130, [...repete(6, pose({ caneca: mesa })), pose({ caneca: nos, cabeca: 1, vira: 1 }), pose({ caneca: meio }), pose({ caneca: nos, cabeca: 1, vira: 1 }), pose({ caneca: meio }), pose({ caneca: nos, cabeca: 1, vira: 1 })])
    case 'orc': // entorna de uma vez, o tronco inteiro para trás
      return passo(t, 220, [...repete(8, pose({ caneca: mesa })), pose({ caneca: meio }), ...repete(6, pose({ caneca: { x: 4, y: boca + 2 }, inclina: -2, vira: -2 })), pose({ caneca: mesa, tronco: 2 })])
    case 'kobold': // não levanta a caneca: mete o focinho nela
      return passo(t, 170, [...repete(4, pose({ caneca: meio })), pose({ caneca: meio, cabeca: 1, vira: 1 }), pose({ caneca: meio, cabeca: 2, vira: 1 }), pose({ caneca: meio, cabeca: 1, vira: 1 }), pose({ caneca: meio, cabeca: 2, vira: 1 })])
    case 'elfo': // devagar, sem mexer o corpo, só um golinho
      return passo(t, 300, [...repete(7, pose({ caneca: mesa })), ...repete(2, pose({ caneca: meio })), ...repete(3, pose({ caneca: nos })), pose({ caneca: meio })])
    default: // um gole calmo
      return passo(t, 250, [...repete(6, pose({ caneca: mesa })), pose({ caneca: meio }), ...repete(2, pose({ caneca: nos, vira: -1 })), pose({ caneca: meio })])
  }
}
const repete = <T>(n: number, v: T): T[] => Array<T>(n).fill(v)

const RIR: Record<Raca, (t: number) => Pose> = {
  anao: (t) => passo(t, 90, [pose({ tronco: 1, vira: -1 }), pose({ vira: -1 })]), // a barriga sacode
  humano: (t) => passo(t, 140, [pose({ tronco: 1 }), PARADO]), // os ombros
  goblin: (t) => passo(t, 80, [pose({ cabeca: 2, inclina: 1, vira: 2 }), pose({ cabeca: 1, inclina: 1, vira: 0 })]), // risadinha encolhida
  orc: (t) => passo(t, 220, [pose({ cabeca: -2, vira: -1 }), pose({ tronco: 2 })]), // HO, HO
  kobold: (t) => passo(t, 90, [pose({ sobe: 3 }), pose({ tronco: 1 }), pose({ sobe: 1 }), PARADO]), // ganidos aos pulos
  elfo: (t) => passo(t, 420, [pose({ vira: 1 }), pose({ vira: 1, cabeca: 1 })]), // mal se nota
  halfling: (t) => passo(t, 100, [pose({ sobe: 2 }), PARADO]),
  tabaxi: (t) => passo(t, 160, [pose({ vira: 1, inclina: 1 }), pose({ vira: -1, inclina: -1 })]),
  changeling: (t) => passo(t, 260, [pose({ cabeca: -1 }), PARADO]),
  draconato: (t) => passo(t, 200, [pose({ cabeca: -2, vira: -1 }), pose({ vira: -1 })]), // ruge para cima
  minotauro: (t) => passo(t, 180, [pose({ tronco: 2, vira: 1 }), pose({ cabeca: -1 })]),
}

/** Lutador esperando o próximo golpe. */
const GUARDA: Partial<Record<Raca, (t: number) => Pose>> = {
  anao: (t) => passo(t, 150, [PARADO, pose({ sobe: 1 })]),
  halfling: (t) => passo(t, 110, [PARADO, pose({ sobe: 2 }), PARADO, pose({ sobe: 1 })]), // não para quieto
  tabaxi: (t) => passo(t, 170, [pose({ tronco: 1 }), pose({ tronco: 1, inclina: 1, vira: 1 }), pose({ tronco: 1 }), pose({ tronco: 1, inclina: -1, vira: -1 })]), // gingado agachado
  changeling: (t) => passo(t, 380, [PARADO, pose({ sobe: 1 }), pose({ sobe: 2 }), pose({ sobe: 1 })]), // flutua
  draconato: (t) => passo(t, 480, [PARADO, pose({ cabeca: -1 }), pose({ cabeca: -1, tronco: -1 }), PARADO]), // respira fundo
  minotauro: (t) => passo(t, 260, [PARADO, pose({ cabeca: 1, vira: 1, inclina: 1 }), pose({ cabeca: 2, vira: 1, inclina: 1 }), PARADO]), // abaixa os chifres
}

export type Acao = 'andar' | 'beber' | 'rir' | 'guarda'
export function quadroDe(raca: Raca, acao: Acao, t: number): Pose {
  if (acao === 'beber') return beber(raca, t)
  if (acao === 'rir') return RIR[raca](t)
  return (acao === 'andar' ? ANDAR : GUARDA)[raca]?.(t) ?? PARADO
}

/** De tempos em tempos vem uma risada; `sorte` desencontra os fregueses, `engracado` faz rir mais vezes. */
export function riNaHora(t: number, sorte: number, engracado: boolean): boolean {
  const ciclo = engracado ? 4200 : 13000
  return (t + sorte * 977) % ciclo < 1300
}

const cache = new WeakMap<Grid, Map<string, Grid>>()
/** O sprite na pose: a base continua na última linha e o desenho continua centrado (cresce igual dos dois lados). */
export function posar(g: Grid, raca: Raca, p: Pose): Grid {
  const { tronco, cabeca, inclina, vira } = p
  if (!tronco && !cabeca && !inclina && !vira) return g
  const chave = `${raca} ${tronco} ${cabeca} ${inclina} ${vira}`
  const feitos = cache.get(g) ?? cache.set(g, new Map()).get(g)!
  const feito = feitos.get(chave)
  if (feito) return feito
  const { pernas, pescoco } = CORPO[raca], h = g.length, w = g[0].length
  const lado = Math.max(Math.abs(inclina), Math.abs(vira)), teto = Math.max(0, -tronco, -cabeca, -(tronco + cabeca))
  const r: Grid = Array.from({ length: h + teto }, () => Array<string | null>(w + 2 * lado).fill(null))
  const poe = (de: number, ate: number, dy: number, dx: number, estica: number) => {
    for (let y = de; y < ate; y++) g[y].forEach((c, x) => {
      if (!c) return
      for (let k = 0; k <= estica; k++) { const ny = y + teto + dy + k; if (ny < r.length) r[ny][x + lado + dx] = c } // esticando, a linha se repete: sem fresta
    })
  }
  const fimCabeca = Math.max(0, h - pescoco), fimTronco = h - pernas
  // de baixo para cima: quem está em cima cobre quando o corpo encolhe
  poe(fimTronco, h, 0, 0, 0)
  poe(fimCabeca, fimTronco, tronco, inclina, Math.max(0, -tronco))
  poe(0, fimCabeca, tronco + cabeca, vira, Math.max(0, -cabeca))
  feitos.set(chave, r)
  return r
}
