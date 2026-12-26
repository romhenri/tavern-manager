// Móveis da taverna desenhados aqui (vistos de cima), usados pelo jogo e pelo guia.
import { compose, type Grid } from './sprites.ts'
import type { Palco } from './regras.ts'

/** Uma madeira só para mesa, cadeira, balcão e porta, num tom perto do piso (#6a4018). */
export const MADEIRA = { n: '#7a4c22', N: '#8c5a2c', d: '#5a3616', L: '#a06a36' }
/** Balcão de servir: frente com corrimão de latão, para não confundir com mesa nem bar. */
const BALCAO_LINHAS = ['................', '................', 'kkkkkkkkkkkkkkkk', 'kLLLLLLLLLLLLLLk', 'kNNNNNNNNNNNNNNk', 'kNNnNNNNNNNNnNNk', 'kNNNNNNNNNNNNNNk', 'kNNNNNNnNNNNNNNk', 'kNNNNNNNNNNNNNNk', 'kNnNNNNNNNNNNNNk', 'kddddddddddddddk', 'kynnynnnnnnynnyk', 'kYYYYYYYYYYYYYYk', 'kkkkkkkkkkkkkkkk', '................', '................'] // visto de cima: tampo grande, frente curta com corrimão
const COR_BALCAO = { ...MADEIRA, Y: '#b8903c', y: '#7a5a24' } // latão fosco: só o corrimão da frente marca o balcão
export const BALCAO_G = compose([BALCAO_LINHAS], COR_BALCAO)
/** Balcão com outro colado à direita: sem a linha da direita, para os dois dividirem uma linha só (a do vizinho). */
export const BALCAO_EMENDADO_G = compose([BALCAO_LINHAS.map((r) => (/^k+$/.test(r) || r[0] === '.' ? r : r.slice(0, 15) + r[14]))], COR_BALCAO)
/** Balcão triplo (dia 26): 2 tiles de largura, com dois riscos no tampo separando os 3 pratos. */
export const BALCAO_TRIPLO_G: Grid = BALCAO_G.map((r, y) => [...r.slice(0, 15), r[14], r[1], ...r.slice(1)].map((c, x) => ((x === 10 || x === 21) && y > 3 && y < 10 ? MADEIRA.d : c)))
/** Tapete de porta, 16 x 28 (em pé): pano de trama grossa, com borda, uma faixa bordada e franja em cada ponta. `m` é o fio escuro da trama e `l` o claro. */
export const tapeteG = (r = '#a83232', R = '#6e1c20', m = '#942a2c', l = '#c8605a'): Grid => Array.from({ length: 28 }, (_, y) => Array.from({ length: 16 }, (_, x) => {
  const ponta = Math.min(y, 27 - y), lado = x === 0 || x === 15
  if (ponta === 0) return x % 2 !== +(y > 0) ? l : null // franja
  if (lado || ponta === 1 || ponta === 3 || ponta === 5) return R
  if (ponta === 4) return x % 2 ? l : R
  return (x >> 1) % 2 === y % 2 ? m : r
}))
/** Mesa vista de cima: tampo de tábuas quase do tamanho do tile, emendas escuras e as pernas aparecendo embaixo. */
export const MESA_G = compose([[
  '................', '.kkkkkkkkkkkkkk.', 'kLLLLLLLLLLLLLLk', 'kNNNNNNNNNNNNNNk',
  'kNNnNNNNNNNNNNNk', 'kddddddddddddddk', 'kNNNNNNNnNNNNNNk', 'kNNNNNNNNNNNNNNk',
  'kNNNNnNNNNNNNNNk', 'kddddddddddddddk', 'kNNNNNNNNNNNNnNk', 'kNNNNNNNNNNNNNNk',
  'kNnNNNNNNNNNNNNk', 'kddddddddddddddk', '.kkkkkkkkkkkkkk.', '.kdk........kdk.',
]], MADEIRA)
/** Mesa de apostas: feltro verde com dois dados e fichas. */
export const APOSTAS_G = compose([[
  '................', '.kkkkkkkkkkkkkk.', 'kLLLLLLLLLLLLLLk', 'kLffffffffffffLk',
  'kLfwwwfffffffFLk', 'kLfwkwffrrfffFLk', 'kLfwwwffrrfyyFLk', 'kLffffwwwffyyFLk',
  'kLfrrfkwkffffFLk', 'kLfrrfwwwffffFLk', 'kLffffffffffffLk', 'kLLLLLLLLLLLLLLk',
  'kNnNNNNNNNNNNNNk', 'kddddddddddddddk', '.kkkkkkkkkkkkkk.', '.kdk........kdk.',
]], { ...MADEIRA, f: '#2a7a4a', F: '#236a40', w: '#f4ecd8', r: '#c03a30', y: '#ffd23b' })
/** Gota d'água: a horta pede para ser regada. */
export const GOTA_G = compose([['.......kk.......', '.......kk.......', '......kbbk......', '......kbbk......', '.....kbbbbk.....', '....kbbbbbbk....', '...kbwbbbbbbk...', '...kbwbbbbbbk...', '..kbwwbbbbbbbk..', '..kbwbbbbbbbbk..', '..kbbbbbbbbbbk..', '..kbbbbbbbbbbk..', '...kbbbbbbbbk...', '....kbbbbbbk....', '.....kkkkkk.....', '................']], { b: '#4a9ad8', w: '#d0ecff' })
/** Sprite velho e largado: cores apagadas. `deitado` tomba o objeto. */
export function velho(g: (string | null)[][], deitado = false) {
  const apaga = (c: string | null) => {
    if (!c || c.length !== 7) return c
    const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), m = (v[0] + v[1] + v[2]) / 3
    return '#' + v.map((x) => Math.round((x * 0.45 + m * 0.55) * 0.7).toString(16).padStart(2, '0')).join('')
  }
  const r = g.map((l) => l.map(apaga))
  return deitado ? r[0].map((_, x) => r.map((l) => l[x]).reverse()) : r
}
/** Balcão de bar: tampo fino e frente fechada até o chão, só a metade de baixo do tile; recebe cadeira só pela frente. Pontas retas para emendar um no outro. */
const BAR_LINHAS = [
  '................', '................', '................', '................',
  '................', '................', '................', 'kkkkkkkkkkkkkkkk',
  'kLLLLLLLLLLLLLLk', 'kNNNNNNnNNNNNNNk', 'kNNnNNNNNNNNnNNk', 'kddddddddddddddk',
  'knnnnnnnnnnnnnnk', 'knnNnnnnnnnnNnnk', 'knnnnnnnnnnnnnnk', 'kkkkkkkkkkkkkkkk',
] // sem pés: a frente vai inteira até o chão
/** Bar com a borda do lado tirada onde encosta em outro bar, para virar um balcão contínuo. */
const bares = new Map<string, ReturnType<typeof compose>>()
export function barG(semEsq = false, semDir = false) {
  const k = `${semEsq}${semDir}`
  if (!bares.has(k)) bares.set(k, compose([BAR_LINHAS.map((r) => /^k+$/.test(r) || r[0] === '.' ? r : (semEsq ? r[1] : r[0]) + r.slice(1, 15) + (semDir ? r[14] : r[15]))], MADEIRA))
  return bares.get(k)!
}
/** Canto de bar, 16 x 32: a frente continua a do bar e o tampo sobe pela direita (virado, pela esquerda). `emendado`: sem a borda do lado onde encosta em outro bar. */
const BAR_CANTO_LINHAS = [
  ...Array<string>(6).fill('................'), '......kkkkkkkkkk', '......kLLLLLLLLk',
  ...Array.from({ length: 15 }, (_, i) => `......kL${i % 9 === 2 ? 'NnNNN' : i % 11 === 6 ? 'NNNnN' : 'NNNNN'}Ndk`),
  'kkkkkkkLNNNNNNdk', 'LLLLLLLLNNNNNNdk', 'NNNNNNnNNNNnNNdk', 'NNnNNNNNNNNNNNdk', 'dddddddddddddddk',
  'nnnnnnnnnnnnnnnk', 'nnnNnnnnnnnnNnnk', 'nnnnnnnnnnnnnnnk', 'kkkkkkkkkkkkkkkk',
]
const pintaMadeira = (linhas: string[], pal: Record<string, string> = {}): Grid => { const p: Record<string, string> = { k: '#1b1410', ...MADEIRA, ...pal }; return linhas.map((r) => [...r].map((c) => p[c] ?? null)) }
const CANTO_EMENDADO = pintaMadeira(BAR_CANTO_LINHAS), CANTO_SOLTO = pintaMadeira(BAR_CANTO_LINHAS.map((r, y) => (y > 23 ? 'k' + r.slice(1) : r)))
export const cantoG = (emendado = false) => (emendado ? CANTO_EMENDADO : CANTO_SOLTO)
/** Mesa comprida, 32 x 16: um tampo só, com uma tábua atravessada em cada ponta e três pares de pés. */
const tabua = (meio: string) => `kNNNd${meio}dNNNk`
export const MESA_LONGA_G = pintaMadeira([
  '.'.repeat(32), `.${'k'.repeat(30)}.`, `kLLLd${'L'.repeat(22)}dLLLk`, tabua('N'.repeat(22)),
  tabua('NNnNNNNNNNNNNNNnNNNNNN'), tabua('d'.repeat(22)), tabua('NNNNNNNNnNNNNNNNNNNNNN'), tabua('N'.repeat(22)),
  tabua('NNNNnNNNNNNNNNNNNNnNNN'), tabua('d'.repeat(22)), tabua('N'.repeat(22)), tabua('NNNNNNNNNNNNNnNNNNNNNN'),
  tabua('NnNNNNNNNNNNNNNNNNNNNN'), `k${'d'.repeat(30)}k`, `.${'k'.repeat(30)}.`, '.kdk..........kddk..........kdk.',
])
/** Rede listrada entre dois postes, 36 x 20. `soFrente`: só a beirada de baixo, que passa por cima de quem dorme nela. */
function redeG(soFrente: boolean): Grid {
  const L = 36, g = Array.from({ length: 20 }, () => Array<string>(L).fill('.'))
  if (!soFrente) for (const x of [0, L - 5]) for (let y = 0; y < 19; y++) {
    const meio = y === 0 || y === 18 ? 'kkk' : y === 17 ? 'ddd' : y === 5 ? 'sss' : y === 6 ? 'SSS' : 'LNn' // nó da corda no alto do poste
    ;[...(y ? `k${meio}k` : `.${meio}.`)].forEach((c, k) => (g[y][x + k] = c))
  }
  if (!soFrente) for (const [x, y] of [[5, 5], [6, 6], [L - 6, 5], [L - 7, 6]]) g[y][x] = 's', g[y + 1][x] = 'S'
  for (let x = 7; x <= L - 8; x++) {
    const cai = 1 - ((x - 17.5) / 11) ** 2, topo = Math.round(6 + cai * 3), meio = Math.round(7 + cai * 5), fim = Math.round(8 + cai * 8), vermelha = Math.floor((x - 7) / 3) % 2 === 0
    if (!soFrente) { g[topo - 1][x] = 'k'; for (let y = topo; y < meio; y++) g[y][x] = vermelha ? 'm' : 'C' } // o fundo, na sombra
    for (let y = meio; y < fim; y++) g[y][x] = y === meio ? (vermelha ? 'l' : 'w') : y === fim - 1 && cai > 0.35 ? (vermelha ? 'R' : 'C') : vermelha ? 'r' : 'c'
    g[fim][x] = 'k'
  }
  return pintaMadeira(g.map((l) => l.join('')), { r: '#a83232', R: '#6e1c20', m: '#942a2c', l: '#c8605a', c: '#e4d4ac', C: '#b89c6c', w: '#f4ecd8', s: '#c8b070', S: '#8a7440' })
}
export const REDE_G = redeG(false), REDE_FRENTE_G = redeG(true)
/** Alvo de dardos num cavalete, 16 x 24, com dois dardos já cravados. */
export const DARDOS_G = (() => {
  const g = Array.from({ length: 24 }, () => Array<string>(16).fill('.'))
  for (let y = 12; y < 24; y++) for (const x of [2, 11]) [...(y === 23 ? '.kk' : 'kNk')].forEach((c, k) => (g[y][x + k] = c))
  for (let x = 5; x < 11; x++) g[18][x] = 'k', g[19][x] = 'N', g[20][x] = 'k'
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    const d = Math.hypot(x - 7.5, y - 7.5)
    if (d < 8) g[y][x] = d > 6.8 ? 'k' : d > 5.6 ? 'd' : d > 4.2 ? 'c' : d > 2.8 ? 'r' : d > 1.4 ? 'c' : 'r'
  }
  for (const [x, y] of [[9, 5], [5, 9]]) g[y][x] = 'k', g[y - 1][x + 1] = 'a', g[y - 2][x + 2] = 'a'
  return pintaMadeira(g.map((l) => l.join('')), { c: '#e4d4ac', r: '#a83232', a: '#ffd23b' })
})()
/** Poltrona de leitura estofada, 18 x 20, vista de frente, com um livro no braço. */
export const LEITURA_G = pintaMadeira([
  '....kkkkkkkkkk....', '..kkvVVVVVVVVvkk..', '.kvVVVVVVVVVVVVvk.', '.kVVgVVVVVVVVgVVk.', '.kVVVVVVVVVVVVVVk.', '.kVVVVVVgVVVVVVVk.', '.kVVVVVVVVVVVVVVk.', '.kVVgVVVVVVVVgVVk.',
  '.kgVVVVVVVVVVVVgk.', 'kkkkgggggggggggkkk', 'kvvvkkkkkkkkkkrrrk', 'kVVVkvvvvvvvvkwwwk', 'kVVVkVVVVVVVVkrrrk', 'kVVVkVVVVVVVVkkkkk', 'kVVVkggggggggkVVVk', 'kVVVkkkkkkkkkkVVVk', 'kVVVkVVVVVVVVkVVVk',
  'kgggkggggggggkgggk', 'kkkkkkkkkkkkkkkkkk', '.kdk..........kdk.',
], { v: '#6a9a6a', V: '#47754c', g: '#2f5236', r: '#a83232', w: '#f4ecd8' })
/** Livro aberto na mão de quem lê, 8 x 5. */
export const LIVRO_G = pintaMadeira(['kkkkkkkk', 'kwwkkwwk', 'kwswwswk', 'krwwwwrk', '.kkkkkk.'], { w: '#f4ecd8', s: '#a89c88', r: '#a83232' })
/** Estoque de comida, 24 x 20: armário baixo de tábuas com cantoneiras de latão e um vão no meio, onde aparece o prato guardado. */
export const DEPOSITO_G = pintaMadeira([
  '.'.repeat(24), `.${'k'.repeat(22)}.`, `k${'L'.repeat(22)}k`, `k${'N'.repeat(9)}n${'N'.repeat(12)}k`, `k${'d'.repeat(22)}k`,
  'kYYnkkkkkkkkkkkkkkkknYYk', 'kYNnkxxxxxxxxxxxxxxknNYk',
  ...Array<string>(8).fill('kNNnkxxxxxxxxxxxxxxknNNk'), 'kYNnkssssssssssssssknNYk',
  'kYYnkkkkkkkkkkkkkkkknYYk', `k${'n'.repeat(22)}k`, 'k'.repeat(24), '.kdk................kdk.',
], { Y: '#b8903c', x: '#2a1a12', s: '#4a2e18' })
/** Cadeira vista de cima: assento quadrado, encosto escuro à esquerda (olha para a direita; espelha quando a mesa fica à esquerda). */
export const CADEIRA_G = compose([['................', '................', '................', '...kkkkkkkkkk...', '...kdkLLLLLLk...', '...kdkNNNNNNk...', '...kdkNnNNNNk...', '...kdkNNNNNNk...', '...kdkNNNNnNk...', '...kdkNNNNNNk...', '...kdknnnnnnk...', '...kkkkkkkkkk...', '...kdk....kdk...', '...kkk....kkk...', '................', '................']], MADEIRA)
/** Mesa do conjunto: como a comum, com os cantos um pouco mais arredondados. */
export const MESA_ARREDONDADA_G = compose([[
  '................', '...kkkkkkkkkk...', '.kkLLLLLLLLLLkk.', '.kNNNNNNNNNNNNk.',
  'kNNnNNNNNNNNNNNk', 'kddddddddddddddk', 'kNNNNNNNnNNNNNNk', 'kNNNNNNNNNNNNNNk',
  'kNNNNnNNNNNNNNNk', 'kddddddddddddddk', 'kNNNNNNNNNNNNnNk', 'kNnNNNNNNNNNNNNk',
  '.kNNNNNNNNNNNNk.', '.kkddddddddddkk.', '...kkkkkkkkkk...', '.kdk........kdk.',
]], MADEIRA)
/** Mesa já com as quatro cadeiras, como fica no cursor e na loja: o pé é o da cadeira de baixo, 16 px abaixo do da mesa; as dos lados ficam 14 px para cada um. */
export const CONJUNTO_G: typeof MESA_G = (() => {
  const h = 45
  const g: typeof MESA_G = Array.from({ length: h }, () => Array(44).fill(null))
  const poe = (peca: typeof MESA_G, x: number, pe: number) => peca.forEach((l, y) => l.forEach((c, k) => { if (c) g[pe - peca.length + y][x + k] = c }))
  poe(CADEIRA_G, 14, h - 29), poe(MESA_ARREDONDADA_G, 14, h - 16)
  poe(CADEIRA_G, 0, h - 12), poe(CADEIRA_G.map((l) => [...l].reverse()), 28, h - 12), poe(CADEIRA_G, 14, h)
  return g
})()
/** Mesa redonda vista de cima, com o pé central aparecendo embaixo. */
export const MESA_REDONDA_G = compose([['................', '.....kkkkkk.....', '...kkLLLLLLkk...', '..kLLNNNNNNNNk..', '.kLNNNNnNNNNNNk.', '.kNNNNNNNNNNNNk.', 'kLNNNNNNNNNnNNNk', 'kNNNnNNNNNNNNNNk', 'kNNNNNNNNNNNNNNk', 'kNNNNNNNNnNNNNNk', '.kNNNNNNNNNNNNk.', '.kdNNNNNNNNNNdk.', '..kddNNNNNNddk..', '...kkddddddkk...', '.....kkkkkk.....', '.......kk.......']], MADEIRA)
/** Prato vazio de cerâmica com migalhas. */
export const PRATO_VAZIO = compose([[
  '................', '................', '................', '....kkkkkkkk....',
  '..kkwwwwwwwwkk..', '.kwwwggggggwwwk.', 'kwwggwwwwwwggwwk', 'kwgwwwbwwwwwwgwk',
  'kwgwwwwwwbbwwgwk', 'kgwggwwwwwwggwgk', '.kgwwggggggwwgk.', '..kkggwwwwggkk..',
  '....kkkkkkkk....', '................', '................', '................',
]], { w: '#f4ecd8', g: '#a0a8b0', b: '#9c5c28' })
/** Copo vazio que fica na mesa depois de uma bebida: vidro, resto de espuma e um fundo de cerveja. */
export const COPO_VAZIO = compose([['................', '................', '................', '..kkkkkkkkkk....', '..kGgggggggk....', '..kGgggggggkkk..', '..kGgggggggk.k..', '..kGgggggggk.k..', '..kGgggggggk.k..', '..kGgggggggkkk..', '..kGwwgwggwk....', '..kyyyyyyyyk....', '..kooooooook....', '..kkkkkkkkkk....', '................', '................']], { g: '#5a6a72', G: '#a8c0c8', w: '#f4ecd8', y: '#e8a02a', o: '#8a8f99' })
/** Mancha de bebida no chão, igual à do jogo. */
export const MANCHA_G = compose([['................', '................', '................', '................', '................', '.....cccc.......', '...cccbbccc.....', '..ccbbbbbbccc...', '.ccbbbabbbbbcc..', '.cbbbbbbbbbbbc..', '..ccbbbbbbbcc...', '....cccbbcc.....', '.......cc.......', '................', '................', '................']], { c: '#6a4a1a', b: '#8a6a2a', a: '#a88a4a' })
/** Pegadas de lama (dia de chuva). */
export const PEGADAS_G = compose([['................', '................', '..........mm....', '.........mmmm...', '.........mmmm...', '..........mm....', '...mm...........', '..mmmm..........', '..mmmm.....mm...', '...mm.....mmmm..', '..........mmmm..', '...........mm...', '....mm..........', '...mmmm.........', '...mmmm.........', '....mm..........']], { m: '#f3a348' })
/** Ponteiro do mouse em pixel, para as dicas de "clique aqui". */
/** Móvel quebrado: lasca na borda de cima e uma rachadura em zigue-zague que desce só por cima do desenho, com a beirada clara da madeira aberta. */
const RACHA = [0, 0, 1, 2, 2, 1, 0, 0, -1, -1, 0, 1, 1]
const rachados = new Map<Grid, Grid>()
export function rachado(g: Grid): Grid {
  const pronto = rachados.get(g)
  if (pronto) return pronto
  const n = g.map((l) => [...l]), meio = Math.floor(g[0].length / 2) - 1
  const topo = g.findIndex((l) => l[meio]), base = g.reduce((b, l, y) => (l[meio] ? y : b), 0)
  const pinta = (x: number, y: number, cor: string | null) => { if (n[y]?.[x]) n[y][x] = cor }
  const fim = Math.min(RACHA.length, base - topo - 1) // não corta o contorno de baixo
  for (let k = 1; k < fim; k++) pinta(meio + RACHA[k] + 1, topo + k, '#e0a868')
  for (let k = 1; k < fim; k++) for (let x = Math.min(RACHA[k], RACHA[k - 1]); x <= Math.max(RACHA[k], RACHA[k - 1]); x++) pinta(meio + x, topo + k, '#120a06')
  for (const [x, y] of [[3, 4], [4, 5], [-1, 6], [-2, 7]]) if (y < fim) pinta(meio + x, topo + y, '#120a06') // galhos
  for (const x of [-1, 0, 1]) pinta(meio + x, topo, null), pinta(meio + x, topo + 1, '#120a06') // lasca
  rachados.set(g, n)
  return n
}
/** Pote de gorjetas num banquinho. `n`: fileiras de moedas dentro do vidro (0 a 4). */
export const poteG = (n: number): Grid => compose([['................', '................', '................', '.....kkkkkk.....', '....kLLLLLLk....', '....kddddddk....', '....kwggggvk....',
  ...[7, 8, 9, 10].map((y) => (y > 10 - n ? (y % 2 ? '...kwYyyoyyvk...' : '...kwyoyyYyvk...') : '...kwggggggvk...')),
  '...kkkkkkkkkk...', '..kLLLLLLLLLLk..', '..kkkkkkkkkkkk..', '..kdk......kdk..', '..kkk......kkk..']], { ...MADEIRA, w: '#f4fcff', g: '#a8c8d0', v: '#7aa0ac', y: '#f0c040', Y: '#fff0a0', o: '#a87418' })
export const POTES_G = [0, 1, 2, 3, 4].map(poteG)
/** Ícones de uma cor só dos botões do rodapé: cifrão (Sell), setas para os quatro lados (Arrange) e área marcada (Zone). */
const mono = (cor: string, linhas: string[]): Grid => linhas.map((l) => [...l].map((c) => (c === '#' ? cor : null)))
export const VENDER_G = mono('#6cdc4a', ['.....#.....', '..#######..', '.#########.', '.##..#..##.', '.##..#.....', '..#######..', '.....#..##.', '.##..#..##.', '.#########.', '..#######..', '.....#.....'])
export const ARRUMAR_G = mono('#5aa8ff', ['.....#.....', '....###....', '...#####...', '.....#.....', '..#..#..#..', '###########', '..#..#..#..', '.....#.....', '...#####...', '....###....', '.....#.....'])
export const ZONA_G = mono('#ffd23b', ['####...####', '####...####', '##.......##', '##.......##', '...........', '...........', '...........', '##.......##', '##.......##', '####...####', '####...####'])
export const CURSOR_G = compose([['k...............', 'kk..............', 'kwk.............', 'kwwk............', 'kwwwk...........', 'kwwwwk..........', 'kwwwwwk.........', 'kwwwwwwk........', 'kwwwwkkkk.......', 'kwkwwk..........', 'kk.kwwk.........', 'k..kwwk.........', '....kwwk........', '....kwwk........', '.....kk.........', '................']], { w: '#f4ecd8' })

/** Palco 48x18 (3 tiles): cortina com emblema (estrela, nota, máscara ou livro) e tablado de madeira na frente. */
const EMBLEMAS: Record<Exclude<Palco, 'arena'>, string[]> = {
  magia: ['..e...', '..e...', 'eeeee.', '.eee..', '.e.e..', '......'],
  musica: ['...ee.', '...e.e', '...e..', '.eee..', 'eeee..', '.ee...'],
  piadas: ['.eeee.', 'e.ee.e', 'eeeeee', 'e....e', '.eeee.', '......'],
  ensino: ['ee...ee', 'eee.eee', 'eee.eee', 'eee.eee', 'eee.eee', '..eee..'],
}
const COR_PALCO = { magia: { c: '#5a2a8a', C: '#3a1a5a', e: '#ffd23b' }, musica: { c: '#a8202a', C: '#6a1018', e: '#f4ecd8' }, piadas: { c: '#2a7a3a', C: '#1a4a24', e: '#ffd23b' }, ensino: { c: '#2a5a9a', C: '#1a3a6a', e: '#f4ecd8' }, arena: { c: '#a8202a', C: '#6a1018', e: '#ffd23b' } }
/** `cor`: cortina na cor escolhida pelo jogador, no lugar da cor própria do palco. */
export function palcoG(k: Palco, cor?: { c: string; C: string; e: string }): Grid {
  if (k === 'arena') return arenaG(false, cor)
  const L = 46 // largura de dentro, sem o contorno (par)
  const cortina = (y: number) => 'k' + Array.from({ length: L }, (_, x) => { const em = EMBLEMAS[k][y - 4]?.[x - (L / 2 - 3)]; return em === 'e' ? 'e' : x % 4 === 1 ? 'C' : 'c' }).join('') + 'k'
  const linhas = ['.' + 'k'.repeat(L) + '.', 'k' + 'Y'.repeat(L) + 'k', 'k' + 'yY'.repeat(L / 2) + 'k', ...Array.from({ length: 9 }, (_, i) => cortina(i + 3)),
    'k' + 'L'.repeat(L) + 'k', 'k' + 'N'.repeat(L) + 'k', ...Array(3).fill('k' + 'n'.repeat(L / 2) + 'N' + 'n'.repeat(L / 2 - 1) + 'k'), 'k' + 'd'.repeat(L) + 'k', 'k'.repeat(L + 2)]
  const pal: Record<string, string> = { k: '#1b1410', ...MADEIRA, Y: '#d8a83c', y: '#8a6020', ...(cor ?? COR_PALCO[k]) }
  return linhas.map((r) => [...r].map((c) => (c === '.' ? null : pal[c])))
}
/** Arena, 64 x 42: chão de areia num estrado de madeira, quatro postes e duas cordas em volta. `soFrente`: só os postes e as cordas da frente, que passam por cima dos lutadores. */
export function arenaG(soFrente: boolean, cor: { c: string; C: string; e: string } = COR_PALCO.arena): Grid {
  const L = 64, A = 42, g: Grid = Array.from({ length: A }, () => Array(L).fill(null)), K = '#1b1410'
  const pinta = (x: number, y: number, w: number, h: number, c: string) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) g[j][i] = c }
  const corda = (y: number) => (pinta(4, y, L - 8, 1, cor.c), pinta(4, y + 1, L - 8, 1, cor.C))
  const poste = (x: number, y: number) => (pinta(x, y, 5, 15, K), pinta(x + 1, y + 1, 3, 13, MADEIRA.N), pinta(x + 1, y + 1, 1, 13, MADEIRA.L), pinta(x + 1, y + 1, 3, 2, cor.e))
  if (!soFrente) {
    pinta(1, 9, L - 2, A - 9, K), pinta(0, 10, L, A - 11, K)
    pinta(1, 10, L - 2, 25, MADEIRA.L), pinta(3, 12, L - 6, 22, '#c8a468') // beirada e areia
    for (let y = 13; y < 33; y++) for (let x = 4; x < L - 4; x++) { const n = (x * 7 + y * 13 + ((x * y) % 11)) % 29; if (n === 0) g[y][x] = '#a8844c'; else if (n === 9) g[y][x] = '#e0c088' }
    for (let x = 1; x < L - 1; x++) for (let y = 35; y < A - 1; y++) g[y][x] = y === 35 ? MADEIRA.d : x % 8 === 0 ? MADEIRA.d : y === 39 ? cor.C : y > 36 && y < 40 ? cor.c : MADEIRA.n // saia do estrado, com uma faixa
    corda(3), corda(7), poste(0, 0), poste(L - 5, 0)
    for (const x of [1, L - 3]) for (const y of [3, 7]) for (let j = y + 12; j < y + 24; j++) g[j][x] = cor.C, g[j][x + 1] = cor.c // cordas dos lados
  } else corda(25), corda(30), poste(0, 22), poste(L - 5, 22)
  return g
}
export const PALCO_G = { magia: palcoG('magia'), musica: palcoG('musica'), piadas: palcoG('piadas'), ensino: palcoG('ensino'), arena: palcoG('arena') }

/** Druida: alto e magro (26 px, mais que um anão), pele verde, coroa de folhas, manto mágico estrelado e cajado com orbe. */
const DRUIDA_LINHAS = ['......kkk.....k.', '.....klllk...kok', '....kllLllk..kok', '...klllllllk..k.', '...kgggggggk..w.', '...kgegggegk..w.', '...kgggggggk..w.', '....kgGGGgk...w.', '....kkgggkk...w.', '...kRRkkkRRk..w.', '..kRrrrsrrrRk.w.', '..kRrrrrrrrRkgw.', '.kgkrrsrrrrkkkw.', '.kgkrrrrrsrk..w.', '.kkkrrrrrrrk..w.', '...kYYYYYYYk..w.', '...krrrrrsrk..w.', '...krsrrrrrk..w.', '..krrrrrrrrrk.w.', '..krrrrsrrrrk.w.', '..krrrrrrrrrk.w.', '.krrsrrrrrrrrkw.', '.krrrrrrrrrsrkw.', '.kRRRRRRRRRRRkw.', '..kkkkkkkkkkk.w.', '...kGGk.kGGk..k.']
const COR_DRUIDA: Record<string, string> = { k: '#1b1410', l: '#2e7a2a', L: '#6cdc4a', g: '#6aa84a', G: '#4a7a34', e: '#ffe14a', r: '#2a5a5a', R: '#1a3a3a', s: '#9ff0e0', Y: '#d8a83c', w: '#8a5a2a', o: '#5ce6e6' }
export const DRUIDA_G = DRUIDA_LINHAS.map((r) => [...r].map((c) => (c === '.' ? null : COR_DRUIDA[c])))

/** Fornalha (dia 15): um bloco de pedra quadrado, topo mais claro, fenda em cima e boca de fogo na frente. Três estados: apagada, cozinhando e pronta. */
type EstadoFornalha = 'vazia' | 'cozinhando' | 'pronta'
const BOCA: Record<EstadoFornalha, string[]> = {
  vazia: ['xxxxxx', 'xxxxxx', 'xxxxxx', 'aaxaax'], // apagada: só cinza no fundo
  cozinhando: ['xyxxYx', 'yYyyYy', 'YyYYyY', 'oyoyyo'], // chamas
  pronta: ['xxxxxx', 'xxxxxx', 'xoxxox', 'ooooo o'.replace(' ', '')], // brasa baixa
}
function fornalhaG(e: EstadoFornalha) {
  const pedra = (x: number, y: number) => ((x * 7 + y * 13 + ((x * y) % 5)) % 9 < 2 ? 'd' : (x + y * 3) % 4 === 0 ? 'S' : 's')
  const linhas = Array.from({ length: 16 }, (_, y) => Array.from({ length: 16 }, (_, x) => {
    if (x === 0 || x === 15 || y === 0 || y === 15) return 'k'
    if (y <= 2) return (x + y) % 3 ? 'L' : 'l' // topo claro
    if (y === 3) return 'd'
    if (y >= 5 && y <= 6 && x >= 4 && x <= 11) return y === 5 ? 'k' : 'x' // fenda de cima
    if (y >= 8 && y <= 13 && x >= 4 && x <= 11) return y === 8 || y === 13 || x === 4 || x === 11 ? 'k' : BOCA[e][y - 9][x - 5] // boca
    return pedra(x, y)
  }).join(''))
  const pal: Record<string, string> = { k: '#141012', L: '#7a7a82', l: '#64646c', s: '#54545c', S: '#62626a', d: '#36363c', x: '#141416', a: '#44444a', o: '#c83a1a', y: '#ff8a2a', Y: '#ffd23b' }
  return linhas.map((r) => [...r].map((c) => (c === '.' ? null : pal[c])))
}
export const FORNALHA_ESTADOS = { vazia: fornalhaG('vazia'), cozinhando: fornalhaG('cozinhando'), pronta: fornalhaG('pronta') }
export const FORNALHA_G = FORNALHA_ESTADOS.vazia

/** Tina de cerveja (dia 19), 16 x 18: a madeira dos outros móveis, aros de ferro e uma torneira de latão. A boca mostra o que tem dentro: vazia, cerveja clara ou escura, com espuma. */
type EstadoCervejaria = 'vazia' | 'clara' | 'escura'
const TINA_LINHAS = [
  '....kkkkkkkk....', '..kkLLLLLLLLkk..', '.kLLkkkkkkkkLLk.', 'kLkkeeeeeeeekkLk', 'kLkeebbbbeebekLk', 'kNkkbbebbbbbkkNk',
  'kNLLkkkkkkkkNNdk', 'kLNdNNNdNNNdNndk', 'kiiiLNNdNNNdniik', 'kIIIiiiiiiiiIIIk', 'kLNdIIIIIIIIdndk', 'kLNdNNkkkkNdNndk',
  'kLNdNNkYykNdNndk', 'kiiiNNkykNNdniik', 'kIIIiiikiiiiIIIk', 'kkNdIIIIIIIIdnkk', '..kkkNNdNNNdkk..', '....kkkkkkkk....',
]
const LIQUIDO: Record<EstadoCervejaria, { b: string; e: string }> = { vazia: { b: '#2a1a12', e: '#2a1a12' }, clara: { b: '#c8862a', e: '#ecd9a8' }, escura: { b: '#4a2814', e: '#b8986a' } } // b: bebida, e: espuma
function cervejariaG(e: EstadoCervejaria): Grid {
  const cor: Record<string, string> = { ...MADEIRA, k: '#1b1410', i: '#6a625c', I: '#3e3834', y: '#7a5a24', Y: '#b8903c', ...LIQUIDO[e] }
  return TINA_LINHAS.map((r) => [...r].map((c) => cor[c] ?? null))
}
export const CERVEJARIA_ESTADOS = { vazia: cervejariaG('vazia'), clara: cervejariaG('clara'), escura: cervejariaG('escura') }
export const CERVEJARIA_G = CERVEJARIA_ESTADOS.clara

/** Lareira (dia 14): tijolo vermelho, velas na cornija de madeira, boca larga em arco com lenha e fogo alto. O fogão (livre.ts) é de ferro com panela: os dois não podem se confundir. */
const LAREIRA_LINHAS = ['........................', '........................', '......kck......kck......', '......kck......kck......', 'kkkkkkkkkkkkkkkkkkkkkkkk', 'kWWWWWWWWWWWWWWWWWWWWWWk', 'kwwwwwWwwwwwwwwwwWwwwwwk', '.kkkkkkkkkkkkkkkkkkkkkk.', '.kBBBmBBBBBmBBBBBmBBBBk.', '.kbbbmkkkddddddkkkbbbbk.', '.kbbbmkkddddddddkkbbbbk.', '.kmmmmkddddddddddkmmmmk.', '.kmBBBkddddddddddkBBmBk.', '.kmbbbkddddddddddkbbmbk.', '.kmbbbkddddddddddkbbmbk.', '.kmmmmkddddddddddkmmmmk.', '.kBBBmkddddddddddkBBBBk.', '.kbbbmkddddddddddkbbbbk.', '.kbbbmkddddddddddkbbbbk.', '.kmmmmkddddddddddkmmmmk.', '.kmBBBkddddddddddkBBmBk.', '.kmbbbkddddddddddkbbmbk.', '.kmbbbkNnNnnNnnNnkbbmbk.', '.kmmmmkNnnNnnNnnNkmmmmk.', 'kppppppppppppppppppppppk', 'kkkkkkkkkkkkkkkkkkkkkkkk']
const COR_LAREIRA: Record<string, string> = { k: '#1b1410', B: '#b8583c', b: '#a04830', m: '#642a20', W: '#c88a4a', w: '#9c6a2f', p: '#8a7a6a', c: '#f4ecd8', d: '#2a1a12', o: '#c83a1a', y: '#ff8a2a', Y: '#ffd23b', e: '#fff0a0', n: '#6a4018', N: '#8a5a2a' }
/** Os quadros do fogo: a altura da chama em cada uma das 10 colunas da boca, e as fagulhas [coluna, altura]. Os picos andam para os lados e sobem e descem. */
const CHAMAS: [alturas: number[], fagulhas: [number, number][]][] = [
  [[3, 5, 4, 7, 9, 11, 8, 6, 5, 3], [[2, 9]]],
  [[4, 6, 5, 8, 11, 9, 7, 8, 5, 2], [[2, 11], [7, 11]]],
  [[3, 7, 6, 10, 9, 7, 6, 9, 6, 3], [[5, 11]]],
  [[2, 5, 8, 11, 8, 6, 8, 7, 7, 4], [[5, 12], [8, 10]]],
  [[3, 4, 7, 9, 7, 8, 10, 8, 5, 4], [[3, 12]]],
  [[4, 5, 5, 7, 8, 10, 9, 7, 4, 3], [[2, 8], [8, 9]]],
]
const lareiraG = ([alturas, fagulhas]: (typeof CHAMAS)[number], n: number): Grid => {
  const linhas = LAREIRA_LINHAS.map((r) => [...r]), base = 21
  alturas.forEach((h, x) => { // vermelho na ponta e nos lados, laranja no meio, amarelo e branco perto da lenha
    for (let k = 0; k < h; k++) {
      const fundo = Math.min(h - 1 - k, 2 * Math.min(x, 9 - x) + 1)
      linhas[base - k][7 + x] = fundo < 2 ? 'o' : fundo < 5 ? 'y' : fundo < 8 || k > 2 ? 'Y' : 'e'
    }
  })
  for (const [x, k] of fagulhas) linhas[base - k][7 + x] = 'y'
  ;[7, 16].forEach((x, v) => { // velas: a pontinha treme, uma de cada vez
    linhas[1][x] = 'Y'
    if ((n + v * 3) % 6 !== 2) linhas[0][x] = 'y'
  })
  return linhas.map((r) => r.map((c) => (c === '.' ? null : COR_LAREIRA[c])))
}
export const LAREIRA_QUADROS = CHAMAS.map(lareiraG)
export const LAREIRA_G = LAREIRA_QUADROS[0]

/** Banco de beber (dia 12): sem mesa, só para quem pede bebida. */
const BANCO_LINHAS = ['................', '................', '.kkkkkkkkkkkkkk.', 'kWWWWWWWWWWWWWWk', 'kwwwwwwwwwwwwwwk', '.kkkkkkkkkkkkkk.', '..kd........dk..', '..kd........dk..', '..kd........dk..', '..kk........kk..']
const COR_BANCO: Record<string, string> = { k: '#1b1410', W: '#a8703a', w: '#7a4a22', d: '#5a3418' }
export const BANCO_G = BANCO_LINHAS.map((r) => [...r].map((c) => (c === '.' ? null : COR_BANCO[c])))

// ---------------------------------------------------------------- decoração de festa (dia 24). Linhas de 8 caracteres são espelhadas.
const COR_FESTA: Record<string, string> = { k: '#1b1410', g: '#2f7a2e', G: '#4fa83e', y: '#ffd23b', r: '#d8303a', R: '#9a1a28', b: '#4a8ae0', w: '#f4f8ff', W: '#b8c8e0', t: '#7a4a22', o: '#ff8a2a', m: '#6a625c', M: '#98908a', d: '#2a2420', s: '#c8b89a' }
const deFesta = (linhas: string[]): Grid => linhas.map((l) => [...(l.length === 8 ? l + [...l].reverse().join('') : l)].map((c) => COR_FESTA[c] ?? null))
export const FESTA_G: Record<string, Grid> = {
  'arvore-natal': deFesta(['.......k', '......ky', '.....kyy', '......ky', '......kg', '.....kgG', '....kgGg', '...kgrgg', '....kggG', '...kgGgg', '..kggggy', '.kgbgGgg', '...kgggg', '..kgGggr', '.kgggGgg', 'kgyggggb', '.kkggGgg', '...kkkkk', '.....ktt', '.....ktt', '....krrr', '....kRRR', '....kkkk']),
  presente: deFesta(['....kk..', '...kyykk', '....kkyy', '.kkkkkkk', '.krrrryy', '.krrrryy', '.kkkkkkk', '..krrryy', '..kRrryy', '..krrryy', '..kRRRyy', '..kkkkkk']),
  'boneco-neve': deFesta(['....kkkk', '....kddd', '....krrr', '..kkkkkk', '...kwwww', '...kwwkw', '...kwwwo', '...kwwww', '..krrrrr', '.kwwwwwr', 'kwwwwwww', 'kwwwwwwk', 'kwwwwwww', 'kwwwwwwk', 'kWwwwwww', '.kWWwwww', '..kkkkkk']),
  braseiro: deFesta(['.......r', '......rr', '......ro', '.....roo', '....rooy', '....royy', '...rooyy', '.kkkkkkk', '.kMMMMMM', '..kmmmmm', '...kkkkk', '......km', '......km', '.....kmm', '....kmkk', '....kk..']),
  estandarte: deFesta(['......ky', 'kkkkkkkk', 'kttttttt', '.krrrrrr', '.krrrrro', '.krrrroo', '.krrrooy', '.krrrroy', '.krrrrro', '.krrrrrr', '.kkRrrrr', '...kkRrr', '.....kkR', '......kt', '......kt', '....kkkt', '....kttt', '....kkkk']),
  baloes: deFesta(['...kkk..........', '..krrrk..kkk....', '.krwrrrkkbbbk...', '.krrrrrkbwbbbk..', '.krrrrrkbbbbbk..', '..krrrkkkbbbbk..', '...krkkyykbbk...', '....kkyyyykk....', '....kywyyyk.....', '....kyyyyyk.....', '.....kyyyk......', '......kyk.......', '.......s........', '.......s........', '......s.........', '.......s........', '......kkk.......', '.....ktttk......', '.....kkkkk......']),
}
/** Muda com duas folhas: terreno arado esperando o plantio. */
export const BROTO_G: Grid = compose([['................', '................', '................', '..kkk.....kkk...', '.kGGGk...kGGGk..', '.kGgGGk.kGGgGk..', '.kGGgGGkGGgGGk..', '..kGGgGkGgGGk...', '...kkGGgGGkk....', '.....kkgkk......', '......kgk.......', '......kgk.......', '...kkkkgkkkk....', '..kttttttttk....', '...kkkkkkkk.....', '................']], { g: '#2f7a2e', G: '#6cdc4a', t: '#7a4a22' })
/** Baú do inventário: tampa curva, faixa e fecho de latão. */
export const BAU_G: Grid = compose([['........', '........', '...kkkkk', '..kLLLLL', '.kLNNNNN', '.kNNNNNN', '.kNNNNNN', '.kyyyyyy', '.kkkkkkY', '.kNNNNkY', '.knnnnkk', '.kNNNNNN', '.knnnnnn', '.kyyyyyy', '..kkkkkk', '........']], { L: '#c88a4a', N: '#9a6230', n: '#7a4a22', y: '#e0a82a', Y: '#fff0a0' })
