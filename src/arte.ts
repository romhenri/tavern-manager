// Móveis da taverna desenhados aqui (vistos de cima), usados pelo jogo e pelo guia.
import { compose, type Grid } from './sprites.ts'
import type { Palco } from './regras.ts'

/** Uma madeira só para mesa, cadeira, balcão e porta, num tom perto do piso (#8a5b2c). */
export const MADEIRA = { n: '#9b6836', N: '#ae7740', d: '#795129', L: '#c2874b' }
/** Balcão de servir: frente com corrimão de latão, para não confundir com mesa nem bar. */
const BALCAO_LINHAS = ['................', '................', 'kkkkkkkkkkkkkkkk', 'kLLLLLLLLLLLLLLk', 'kNNNNNNNNNNNNNNk', 'kNNnNNNNNNNNnNNk', 'kNNNNNNNNNNNNNNk', 'kNNNNNNnNNNNNNNk', 'kNNNNNNNNNNNNNNk', 'kNnNNNNNNNNNNNNk', 'kddddddddddddddk', 'kynnynnnnnnynnyk', 'kYYYYYYYYYYYYYYk', 'kkkkkkkkkkkkkkkk', '................', '................'] // visto de cima: tampo grande, frente curta com corrimão
const COR_BALCAO = { ...MADEIRA, Y: '#c38f2c', y: '#92671d' } // latão fosco: só o corrimão da frente marca o balcão
export const BALCAO_G = compose([BALCAO_LINHAS], COR_BALCAO)
/** Balcão com outro colado à direita: sem a linha da direita, para os dois dividirem uma linha só (a do vizinho). */
export const BALCAO_EMENDADO_G = compose([BALCAO_LINHAS.map((r) => (/^k+$/.test(r) || r[0] === '.' ? r : r.slice(0, 15) + r[14]))], COR_BALCAO)
/** Balcão triplo (dia 26): 2 tiles de largura, com dois riscos no tampo separando os 3 pratos. */
export const BALCAO_TRIPLO_G: Grid = BALCAO_G.map((r, y) => [...r.slice(0, 15), r[14], r[1], ...r.slice(1)].map((c, x) => ((x === 10 || x === 21) && y > 3 && y < 10 ? MADEIRA.d : c)))
/** Tapete de porta, 16 x 28 (em pé): pano de trama grossa, com borda, uma faixa bordada e franja em cada ponta. `m` é o fio escuro da trama e `l` o claro. */
export const tapeteG = (r = '#b83f3f', R = '#6d2e23', m = '#8b2531', l = '#da6c55'): Grid => Array.from({ length: 28 }, (_, y) => Array.from({ length: 16 }, (_, x) => {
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
]], { ...MADEIRA, f: '#526a3b', F: '#526a3c', w: '#fdf5dc', r: '#b8403f', y: '#e5b74b' })
/** Gota d'água: a horta pede para ser regada. */
export const GOTA_G = compose([['.......kk.......', '.......kk.......', '......kbbk......', '......kbbk......', '.....kbbbbk.....', '....kbbbbbbk....', '...kbwbbbbbbk...', '...kbwbbbbbbk...', '..kbwwbbbbbbbk..', '..kbwbbbbbbbbk..', '..kbbbbbbbbbbk..', '..kbbbbbbbbbbk..', '...kbbbbbbbbk...', '....kbbbbbbk....', '.....kkkkkk.....', '................']], { b: '#89adba', w: '#faf1d8' })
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
const pintaMadeira = (linhas: string[], pal: Record<string, string> = {}): Grid => { const p: Record<string, string> = { k: '#2c1e1b', ...MADEIRA, ...pal }; return linhas.map((r) => [...r].map((c) => p[c] ?? null)) }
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
  return pintaMadeira(g.map((l) => l.join('')), { r: '#b83f3f', R: '#6d2e23', m: '#8b2531', l: '#da6c55', c: '#ebc19e', C: '#b8a487', w: '#fdf5dc', s: '#a7b46a', S: '#92681d' })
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
  return pintaMadeira(g.map((l) => l.join('')), { c: '#ebc19e', r: '#b83f3f', a: '#e5b74b' })
})()
/** Poltrona de leitura estofada, 18 x 20, vista de frente, com um livro no braço. */
export const LEITURA_G = pintaMadeira([
  '....kkkkkkkkkk....', '..kkvVVVVVVVVvkk..', '.kvVVVVVVVVVVVVvk.', '.kVVgVVVVVVVVgVVk.', '.kVVVVVVVVVVVVVVk.', '.kVVVVVVgVVVVVVVk.', '.kVVVVVVVVVVVVVVk.', '.kVVgVVVVVVVVgVVk.',
  '.kgVVVVVVVVVVVVgk.', 'kkkkgggggggggggkkk', 'kvvvkkkkkkkkkkrrrk', 'kVVVkvvvvvvvvkwwwk', 'kVVVkVVVVVVVVkrrrk', 'kVVVkVVVVVVVVkkkkk', 'kVVVkggggggggkVVVk', 'kVVVkkkkkkkkkkVVVk', 'kVVVkVVVVVVVVkVVVk',
  'kgggkggggggggkgggk', 'kkkkkkkkkkkkkkkkkk', '.kdk..........kdk.',
], { v: '#77884a', V: '#536a3c', g: '#33482c', r: '#b83f3f', w: '#fdf5dc' })
/** Livro aberto na mão de quem lê, 8 x 5. */
export const LIVRO_G = pintaMadeira(['kkkkkkkk', 'kwwkkwwk', 'kwswwswk', 'krwwwwrk', '.kkkkkk.'], { w: '#fdf5dc', s: '#b7a487', r: '#b83f3f' })
/** Estoque de comida, 24 x 20: armário baixo de tábuas com cantoneiras de latão e um vão no meio, onde aparece o prato guardado. */
export const DEPOSITO_G = pintaMadeira([
  '.'.repeat(24), `.${'k'.repeat(22)}.`, `k${'L'.repeat(22)}k`, `k${'N'.repeat(9)}n${'N'.repeat(12)}k`, `k${'d'.repeat(22)}k`,
  'kYYnkkkkkkkkkkkkkkkknYYk', 'kYNnkxxxxxxxxxxxxxxknNYk',
  ...Array<string>(8).fill('kNNnkxxxxxxxxxxxxxxknNNk'), 'kYNnkssssssssssssssknNYk',
  'kYYnkkkkkkkkkkkkkkkknYYk', `k${'n'.repeat(22)}k`, 'k'.repeat(24), '.kdk................kdk.',
], { Y: '#c38f2c', x: '#322320', s: '#4e3b36' })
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
]], { w: '#fdf5dc', g: '#b7a387', b: '#a75b36' })
/** Copo vazio que fica na mesa depois de uma bebida: vidro, resto de espuma e um fundo de cerveja. */
export const COPO_VAZIO = compose([['................', '................', '................', '..kkkkkkkkkk....', '..kGgggggggk....', '..kGgggggggkkk..', '..kGgggggggk.k..', '..kGgggggggk.k..', '..kGgggggggk.k..', '..kGgggggggkkk..', '..kGwwgwggwk....', '..kyyyyyyyyk....', '..kooooooook....', '..kkkkkkkkkk....', '................', '................']], { g: '#725a4d', G: '#b7a386', w: '#fdf5dc', y: '#e3b64c', o: '#927962' })
/** Mancha de bebida no chão, igual à do jogo. */
export const MANCHA_G = compose([['................', '................', '................', '................', '................', '.....cccc.......', '...cccbbccc.....', '..ccbbbbbbccc...', '.ccbbbabbbbbcc..', '.cbbbbbbbbbbbc..', '..ccbbbbbbbcc...', '....cccbbcc.....', '.......cc.......', '................', '................', '................']], { c: '#725b4d', b: '#92681e', a: '#c38f2d' })
/** Pegadas de lama (dia de chuva). */
export const PEGADAS_G = compose([['................', '................', '..........mm....', '.........mmmm...', '.........mmmm...', '..........mm....', '...mm...........', '..mmmm..........', '..mmmm.....mm...', '...mm.....mmmm..', '..........mmmm..', '...........mm...', '....mm..........', '...mmmm.........', '...mmmm.........', '....mm..........']], { m: '#e3b54c' })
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
  for (let k = 1; k < fim; k++) pinta(meio + RACHA[k] + 1, topo + k, '#e3b54d')
  for (let k = 1; k < fim; k++) for (let x = Math.min(RACHA[k], RACHA[k - 1]); x <= Math.max(RACHA[k], RACHA[k - 1]); x++) pinta(meio + x, topo + k, '#322420')
  for (const [x, y] of [[3, 4], [4, 5], [-1, 6], [-2, 7]]) if (y < fim) pinta(meio + x, topo + y, '#322420') // galhos
  for (const x of [-1, 0, 1]) pinta(meio + x, topo, null), pinta(meio + x, topo + 1, '#322420') // lasca
  rachados.set(g, n)
  return n
}
/** Pote de gorjetas num banquinho. `n`: fileiras de moedas dentro do vidro (0 a 4). */
export const poteG = (n: number): Grid => compose([['................', '................', '................', '.....kkkkkk.....', '....kLLLLLLk....', '....kddddddk....', '....kwggggvk....',
  ...[7, 8, 9, 10].map((y) => (y > 10 - n ? (y % 2 ? '...kwYyyoyyvk...' : '...kwyoyyYyvk...') : '...kwggggggvk...')),
  '...kkkkkkkkkk...', '..kLLLLLLLLLLk..', '..kkkkkkkkkkkk..', '..kdk......kdk..', '..kkk......kkk..']], { ...MADEIRA, w: '#f9f1d8', g: '#89adb9', v: '#88adb9', y: '#e4b64b', Y: '#f6da89', o: '#93671d' })
export const POTES_G = [0, 1, 2, 3, 4].map(poteG)
/** Ícones de uma cor só dos botões do rodapé: cifrão (Sell), setas para os quatro lados (Arrange) e área marcada (Zone). */
const mono = (cor: string, linhas: string[]): Grid => linhas.map((l) => [...l].map((c) => (c === '#' ? cor : null)))
export const VENDER_G = mono('#a8b46a', ['.....#.....', '..#######..', '.#########.', '.##..#..##.', '.##..#.....', '..#######..', '.....#..##.', '.##..#..##.', '.#########.', '..#######..', '.....#.....'])
export const ARRUMAR_G = mono('#89aeba', ['.....#.....', '....###....', '...#####...', '.....#.....', '..#..#..#..', '###########', '..#..#..#..', '.....#.....', '...#####...', '....###....', '.....#.....'])
export const PORTA_G = mono('#e7bd99', ['.#########.', '.#.......#.', '.#.......#.', '.#.......#.', '.#.....#.#.', '.#.......#.', '.#.......#.', '.#.......#.', '###########'])
export const PAREDE_G = mono('#e7bd99', ['###########', '#....#....#', '#....#....#', '###########', '..#.....#..', '..#.....#..', '###########', '#....#....#', '###########'])
export const ZONA_G = mono('#e5b74b', ['####...####', '####...####', '##.......##', '##.......##', '...........', '...........', '...........', '##.......##', '##.......##', '####...####', '####...####'])
export const CURSOR_G = compose([['k...............', 'kk..............', 'kwk.............', 'kwwk............', 'kwwwk...........', 'kwwwwk..........', 'kwwwwwk.........', 'kwwwwwwk........', 'kwwwwkkkk.......', 'kwkwwk..........', 'kk.kwwk.........', 'k..kwwk.........', '....kwwk........', '....kwwk........', '.....kk.........', '................']], { w: '#fdf5dc' })

/** Palco 48x18 (3 tiles): cortina com emblema (estrela, nota, máscara ou livro) e tablado de madeira na frente. */
const EMBLEMAS: Record<Exclude<Palco, 'arena'>, string[]> = {
  magia: ['..e...', '..e...', 'eeeee.', '.eee..', '.e.e..', '......'],
  musica: ['...ee.', '...e.e', '...e..', '.eee..', 'eeee..', '.ee...'],
  piadas: ['.eeee.', 'e.ee.e', 'eeeeee', 'e....e', '.eeee.', '......'],
  ensino: ['ee...ee', 'eee.eee', 'eee.eee', 'eee.eee', 'eee.eee', '..eee..'],
}
const COR_PALCO = { magia: { c: '#5e3559', C: '#5e3659', e: '#e5b74b' }, musica: { c: '#b93e3e', C: '#6d2f23', e: '#fdf5dc' }, piadas: { c: '#536b3c', C: '#33492c', e: '#e5b74b' }, ensino: { c: '#4d6e90', C: '#2f4564', e: '#fdf5dc' }, arena: { c: '#b93e3e', C: '#6d2f23', e: '#e5b74b' } }
/** `cor`: cortina na cor escolhida pelo jogador, no lugar da cor própria do palco. */
export function palcoG(k: Palco, cor?: { c: string; C: string; e: string }): Grid {
  if (k === 'arena') return arenaG(false, cor)
  const L = 46 // largura de dentro, sem o contorno (par)
  const cortina = (y: number) => 'k' + Array.from({ length: L }, (_, x) => { const em = EMBLEMAS[k][y - 4]?.[x - (L / 2 - 3)]; return em === 'e' ? 'e' : x % 4 === 1 ? 'C' : 'c' }).join('') + 'k'
  const linhas = ['.' + 'k'.repeat(L) + '.', 'k' + 'Y'.repeat(L) + 'k', 'k' + 'yY'.repeat(L / 2) + 'k', ...Array.from({ length: 9 }, (_, i) => cortina(i + 3)),
    'k' + 'L'.repeat(L) + 'k', 'k' + 'N'.repeat(L) + 'k', ...Array(3).fill('k' + 'n'.repeat(L / 2) + 'N' + 'n'.repeat(L / 2 - 1) + 'k'), 'k' + 'd'.repeat(L) + 'k', 'k'.repeat(L + 2)]
  const pal: Record<string, string> = { k: '#2c1e1b', ...MADEIRA, Y: '#e2b54d', y: '#91681e', ...(cor ?? COR_PALCO[k]) }
  return linhas.map((r) => [...r].map((c) => (c === '.' ? null : pal[c])))
}
/** Arena, 64 x 42: chão de areia num estrado de madeira, quatro postes e duas cordas em volta. `soFrente`: só os postes e as cordas da frente, que passam por cima dos lutadores. */
export function arenaG(soFrente: boolean, cor: { c: string; C: string; e: string } = COR_PALCO.arena): Grid {
  const L = 64, A = 42, g: Grid = Array.from({ length: A }, () => Array(L).fill(null)), K = '#2c1e1b'
  const pinta = (x: number, y: number, w: number, h: number, c: string) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) g[j][i] = c }
  const corda = (y: number) => (pinta(4, y, L - 8, 1, cor.c), pinta(4, y + 1, L - 8, 1, cor.C))
  const poste = (x: number, y: number) => (pinta(x, y, 5, 15, K), pinta(x + 1, y + 1, 3, 13, MADEIRA.N), pinta(x + 1, y + 1, 1, 13, MADEIRA.L), pinta(x + 1, y + 1, 3, 2, cor.e))
  if (!soFrente) {
    pinta(1, 9, L - 2, A - 9, K), pinta(0, 10, L, A - 11, K)
    pinta(1, 10, L - 2, 25, MADEIRA.L), pinta(3, 12, L - 6, 22, '#b6a386') // beirada e areia
    for (let y = 13; y < 33; y++) for (let x = 4; x < L - 4; x++) { const n = (x * 7 + y * 13 + ((x * y) % 11)) % 29; if (n === 0) g[y][x] = '#917a63'; else if (n === 9) g[y][x] = '#ebc19d' }
    for (let x = 1; x < L - 1; x++) for (let y = 35; y < A - 1; y++) g[y][x] = y === 35 ? MADEIRA.d : x % 8 === 0 ? MADEIRA.d : y === 39 ? cor.C : y > 36 && y < 40 ? cor.c : MADEIRA.n // saia do estrado, com uma faixa
    corda(3), corda(7), poste(0, 0), poste(L - 5, 0)
    for (const x of [1, L - 3]) for (const y of [3, 7]) for (let j = y + 12; j < y + 24; j++) g[j][x] = cor.C, g[j][x + 1] = cor.c // cordas dos lados
  } else corda(25), corda(30), poste(0, 22), poste(L - 5, 22)
  return g
}
export const PALCO_G = { magia: palcoG('magia'), musica: palcoG('musica'), piadas: palcoG('piadas'), ensino: palcoG('ensino'), arena: palcoG('arena') }

/** Druida: alto e magro (26 px, mais que um anão), pele verde, coroa de folhas, manto mágico estrelado e cajado com orbe. */
const DRUIDA_LINHAS = ['......kkk.....k.', '.....klllk...kok', '....kllLllk..kok', '...klllllllk..k.', '...kgggggggk..w.', '...kgegggegk..w.', '...kgggggggk..w.', '....kgGGGgk...w.', '....kkgggkk...w.', '...kRRkkkRRk..w.', '..kRrrrsrrrRk.w.', '..kRrrrrrrrRkgw.', '.kgkrrsrrrrkkkw.', '.kgkrrrrrsrk..w.', '.kkkrrrrrrrk..w.', '...kYYYYYYYk..w.', '...krrrrrsrk..w.', '...krsrrrrrk..w.', '..krrrrrrrrrk.w.', '..krrrrsrrrrk.w.', '..krrrrrrrrrk.w.', '.krrsrrrrrrrrkw.', '.krrrrrrrrrsrkw.', '.kRRRRRRRRRRRkw.', '..kkkkkkkkkkk.w.', '...kGGk.kGGk..k.']
const COR_DRUIDA: Record<string, string> = { k: '#2c1e1b', l: '#536b3d', L: '#a8b46a', g: '#77874a', G: '#546b3d', e: '#f7db89', r: '#33492d', R: '#4f3b36', s: '#f9f0d8', Y: '#e2b54d', w: '#93661c', o: '#8aaeba' }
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
  const pal: Record<string, string> = { k: '#322421', L: '#917b63', l: '#725b4e', s: '#735b4e', S: '#735c4e', d: '#4f3c36', x: '#332421', a: '#4f3c37', o: '#b84040', y: '#c77d4d', Y: '#e5b74b' }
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
const LIQUIDO: Record<EstadoCervejaria, { b: string; e: string }> = { vazia: { b: '#322320', e: '#322320' }, clara: { b: '#c28f2d', e: '#f5da88' }, escura: { b: '#4b201c', e: '#b6a286' } } // b: bebida, e: espuma
function cervejariaG(e: EstadoCervejaria): Grid {
  const cor: Record<string, string> = { ...MADEIRA, k: '#2c1e1b', i: '#735c4f', I: '#503c37', y: '#92671d', Y: '#c38f2c', ...LIQUIDO[e] }
  return TINA_LINHAS.map((r) => [...r].map((c) => cor[c] ?? null))
}
export const CERVEJARIA_ESTADOS = { vazia: cervejariaG('vazia'), clara: cervejariaG('clara'), escura: cervejariaG('escura') }
export const CERVEJARIA_G = CERVEJARIA_ESTADOS.clara

/** Lareira (dia 14): tijolo vermelho, velas na cornija de madeira, boca larga em arco com lenha e fogo alto. O fogão (livre.ts) é de ferro com panela: os dois não podem se confundir. */
const LAREIRA_LINHAS = ['........................', '........................', '......kck......kck......', '......kck......kck......', 'kkkkkkkkkkkkkkkkkkkkkkkk', 'kWWWWWWWWWWWWWWWWWWWWWWk', 'kwwwwwWwwwwwwwwwwWwwwwwk', '.kkkkkkkkkkkkkkkkkkkkkk.', '.kBBBmBBBBBmBBBBBmBBBBk.', '.kbbbmkkkddddddkkkbbbbk.', '.kbbbmkkddddddddkkbbbbk.', '.kmmmmkddddddddddkmmmmk.', '.kmBBBkddddddddddkBBmBk.', '.kmbbbkddddddddddkbbmbk.', '.kmbbbkddddddddddkbbmbk.', '.kmmmmkddddddddddkmmmmk.', '.kBBBmkddddddddddkBBBBk.', '.kbbbmkddddddddddkbbbbk.', '.kbbbmkddddddddddkbbbbk.', '.kmmmmkddddddddddkmmmmk.', '.kmBBBkddddddddddkBBmBk.', '.kmbbbkddddddddddkbbmbk.', '.kmbbbkNnNnnNnnNnkbbmbk.', '.kmmmmkNnnNnnNnnNkmmmmk.', 'kppppppppppppppppppppppk', 'kkkkkkkkkkkkkkkkkkkkkkkk']
const COR_LAREIRA: Record<string, string> = { k: '#2c1e1b', B: '#a75b37', b: '#a65b37', m: '#6d2f24', W: '#c67e4d', w: '#91691e', p: '#917b64', c: '#fdf5dc', d: '#322320', o: '#b84040', y: '#c77d4d', Y: '#e5b74b', e: '#f6da89', n: '#8a5b2c', N: '#93661c' }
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
const COR_BANCO: Record<string, string> = { k: '#2c1e1b', W: '#cb8e4f', w: '#9b6636', d: '#794f2b' }
export const BANCO_G = BANCO_LINHAS.map((r) => [...r].map((c) => (c === '.' ? null : COR_BANCO[c])))

// ---------------------------------------------------------------- decoração de festa (dia 24). Linhas de 8 caracteres são espelhadas.
const COR_FESTA: Record<string, string> = { k: '#2c1e1b', g: '#546c3d', G: '#77874b', y: '#e5b74b', r: '#ba3e3e', R: '#8a2531', b: '#4e708e', w: '#fdf4db', W: '#88acb9', t: '#9b6636', o: '#c77d4d', m: '#735c4f', M: '#907b64', d: '#332521', s: '#b6a285' }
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
export const BROTO_G: Grid = compose([['................', '................', '................', '..kkk.....kkk...', '.kGGGk...kGGGk..', '.kGgGGk.kGGgGk..', '.kGGgGGkGGgGGk..', '..kGGgGkGgGGk...', '...kkGGgGGkk....', '.....kkgkk......', '......kgk.......', '......kgk.......', '...kkkkgkkkk....', '..kttttttttk....', '...kkkkkkkk.....', '................']], { g: '#546c3d', G: '#a8b46a', t: '#9b6636' })
/** Baú do inventário: tampa curva, faixa e fecho de latão. */
export const BAU_G: Grid = compose([['........', '........', '...kkkkk', '..kLLLLL', '.kLNNNNN', '.kNNNNNN', '.kNNNNNN', '.kyyyyyy', '.kkkkkkY', '.kNNNNkY', '.knnnnkk', '.kNNNNNN', '.knnnnnn', '.kyyyyyy', '..kkkkkk', '........']], { L: '#c67e4d', N: '#91691f', n: '#9b6636', y: '#e4b64c', Y: '#f6da89' })

/** Terrenos de criação (Bees e Chickens), na escala dos móveis e com o mesmo contorno. */
const COR_BICHO: Record<string, string> = { k: '#2c1e1b', w: '#fbf3da', W: '#d9c6a0', c: '#c57e4e', C: '#8a5b2c', y: '#e5b74b', Y: '#f2d785', o: '#be8b31', r: '#b93f3f', R: '#8c2430', d: '#795129', n: '#9b6836', N: '#ae7740', L: '#c2874b', a: '#87acb8' }
const pinta = (linhas: string[]): Grid => linhas.map((l) => [...l].map((c) => COR_BICHO[c] ?? null))
export const COLMEIA_G = pinta([
  '......kkkk......', '....kkYYyykk....', '...kYYyyyyyyk...', '...kooooooook...', '..kYYyyyyyyyyk..', '..kyyyyyyyyyyk..', '..kooooooooook..', '.kYYyyyyyyyyyyk.',
  '.kyyyykkkkyyyyk.', '.kooookkkkooook.', '.kyyyykkkkyyyyk.', '..kkkkkkkkkkkk..', '.kLLLLLLLLLLLLk.', '.kddddddddddddk.', '..kdk......kdk..', '..kkk......kkk..',
])
export const ABELHA_VOA_G = pinta(['.ww..', '.wak.', 'kykyk', 'kykyk', '.kkk.'])
const GALINHA = ['.......kk...', '......krrk..', '......kwwwk.', '......kwkwyk', 'kk....kwwwk.', 'kwkkkkkwwrk.', 'kwwwwwwwwk..', '.kwWWWwwwk..', '..kwwwwwk...', '...kkkkk....', '....y..y....', '...yy..yy...']
const BICA = ['............', '............', '............', 'kk..........', 'kwk.........', 'kwwkkkk.....', 'kwwwwwwkkk..', '.kwWWWwwwrk.', '..kwwwwwwwwk', '...kkkkkkwky', '....y..y.kk.', '...yy..yy...']
const marrom = (l: string[]) => l.map((x) => x.replace(/w/g, 'c').replace(/W/g, 'C'))
/** A branca e a marrom. */
export const GALINHA_G = [pinta(GALINHA), pinta(marrom(GALINHA))]
export const GALINHA_BICA_G = [pinta(BICA), pinta(marrom(BICA))]
/** Casinha de tábuas com telhado de duas águas, porta em arco e rampa. 32 x 32. */
export const GALINHEIRO_G: Grid = pinta(Array.from({ length: 32 }, (_, y) => Array.from({ length: 32 }, (_, x) => {
  const m = Math.abs(x - 15.5)
  if (y < 14) { // telhado
    const meio = 3.5 + y
    return m > meio ? '.' : m > meio - 1 || y === 0 || y === 13 ? 'k' : y % 4 === 3 ? 'R' : 'r'
  }
  if (y >= 27) return m > 4 ? '.' : m > 3 || y === 31 ? 'k' : y % 2 ? 'd' : 'L' // rampa
  if (m > 13) return '.'
  if (m > 12 || y === 26) return 'k'
  if (y >= 17 && m < 5 && !(y === 17 && m > 3)) return m > 4 || y === 17 ? 'd' : 'k' // porta
  if (y >= 17 && y <= 21 && m > 7 && m < 11) return y === 17 || y === 21 || m > 10 || m < 8 ? 'd' : 'y' // janelas
  return y === 14 ? 'd' : x % 5 === 0 ? 'n' : 'N'
}).join('')))
/** O ninho de palha com 0 a 3 ovos. */
export const NINHOS_G = [0, 1, 2, 3].map((n) => pinta(['................', '................', '................', '................', '.kkkkkkkkkkkkkk.', 'kYoYyoYyYoyYoYok', 'koyoYoyoYoyoyoyk', '.kkkkkkkkkkkkkk.'].map((l, y) => [...l].map((c, x) => {
  const k = Math.floor((x - 2) / 4), dx = (x - 2) % 4
  if (x < 2 || k >= n || dx > 3 || y > 4) return c
  const ovo = ['.kk.', 'kwwk', 'kwwk', 'kwWk', '.WW.'][y][dx]
  return ovo === '.' ? c : ovo
}).join(''))))
