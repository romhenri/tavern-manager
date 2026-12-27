// Pixel art no formato do cliente dwarf-fortress-api: cada sprite é uma grade 16x16 de chaves de paleta.
// '.' é transparente. Linhas de 8 caracteres são espelhadas em 16 (sprites simétricos).
// Camadas se empilham: as últimas pintam por cima; '.' mantém o que está embaixo, '_' apaga.

export type Grid = (string | null)[][]
type Pal = Record<string, string>
type Layer = string[]

const OUT = '#2c1e1b'
const BASE: Pal = { k: OUT, w: '#fdf5dc', e: '#db6a54', E: '#f7db89', y: '#ecc39f', x: '#332522' }

function expand(rows: Layer): string[] {
  return rows.map((r) => (r.length === 8 ? r + [...r].reverse().join('') : r.padEnd(16, '.')))
}

export function compose(layers: Layer[], pal: Pal, altura = 16): Grid {
  const p = { ...BASE, ...pal }
  const grid: Grid = Array.from({ length: altura }, () => Array(16).fill(null))
  for (const layer of layers) {
    expand(layer).forEach((row, y) => {
      for (let x = 0; x < 16; x++) {
        const ch = row[x]
        if (ch === '.' || ch === undefined) continue
        grid[y][x] = ch === '_' ? null : (p[ch] ?? null)
      }
    })
  }
  return grid
}

const top = (rows: Layer): Layer => [...rows, ...Array(16 - rows.length).fill('........')]

/** SVG nítido, um rect por trecho horizontal de mesma cor. */
export function svg(grid: Grid, size: number, cls = '') {
  let rects = ''
  grid.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const c = row[x]
      let w = 1
      while (c && row[x + w] === c) w++
      if (c) rects += `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${c}"/>`
      x += w
    }
  })
  return `<svg class="sprite ${cls}" viewBox="0 0 ${grid[0].length} ${grid.length}" width="${size}" height="${size}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`
}

function shade(hex: string, f: number) {
  const n = parseInt(hex.slice(1), 16)
  const ch = (s: number) => Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * f)))
  return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`
}

/** Hash determinístico, semente dos sprites procedurais. */
function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// ---------------------------------------------------------------- anões (do cliente, + expressões)

const BEARD = ['#ba3d3d', '#e6b84a', '#4a3732', '#342522', '#b5a285', '#fef5dd', '#89402a']
const SKIN = ['#edc3a0', '#bba78a', '#a86a50', '#8a402a']
/** Cor da roupa de cada ofício, para quem não tem uma própria. */
export const CLOTH: Record<string, string> = {
  Miner: '#6e574a', Brewer: '#ba3e3d', Farmer: '#768849', Metalsmith: '#4b3832', Hammerdwarf: '#937962', Axedwarf: '#937962',
}
const MILITARY = new Set(['Hammerdwarf', 'Axedwarf'])
const TOOL: Record<string, Layer> = {
  pick: top(['', '', '', '', '', '', '...........kkk..', '..........kwwwk.', '.............nk.', '.............n..', '.............n..', '.............n..']),
  hammer: top(['', '', '', '', '', '', '', '............kkkk', '............kwwk', '.............nk.', '.............n..', '.............n..']),
  axe: top(['', '', '', '', '', '', '', '.............kk.', '............kwwk', '............kwnk', '.............n..', '.............n..']),
  mug: top(['', '', '', '', '', '', '', '', '', '.............kkk', '.............kyk', '.............kkk']),
}
const TOOL_OF: Record<string, string> = {
  Miner: 'pick', Metalsmith: 'hammer', Hammerdwarf: 'hammer', Axedwarf: 'axe', Brewer: 'mug',
}

const DWARF: Layer = [
  '........',
  '....kkkk',
  '...khhhh',
  '..khhhhh',
  '..khssss',
  '..kssess',
  '..kssssS',
  '..kBbbbb',
  '.kcBbbbb',
  'kscBbbbb',
  'ksckBbbb',
  'kskcBbbb',
  '.kklkBbb',
  '...kcckB',
  '...kddk.',
  '..kddkk.',
]
const HELMET: Layer = top(['....kkkk', '...kmmmm', '..kmMmmm', '..kmmmmm'])

export type Expressao = 'neutro' | 'feliz' | 'bravo' | 'dormindo'
const EXPRESSAO: Record<Expressao, Layer> = {
  neutro: [],
  // olhos fechados em ^
  feliz: top(['', '', '', '', '.....k....k.....', '....ksk..ksk....']),
  // sobrancelhas franzidas e olhos vermelhos
  bravo: top(['', '', '', '', '....kk....kk....', '.....e....e.....']),
  // olhos fechados, um traço
  dormindo: top(['', '', '', '', '', '....kkk..kkk....']),
}

// Partes opcionais para anões com aparência definida (fases bônus).
const SEM_BARBA: Layer = [
  '', '', '', '', '', '', '',
  '.._kssss', // queixo
  '.kccckss', // pescoço
  'kscccccc',
  'ksckcccc',
  'kskccccc',
  '.kklkccc',
  '...kccck',
  '', '',
]
const BARBA_CURTA: Layer = top(['', '', '', '', '', '', '', '..kBbbbb', '.kcckBbb', 'ksccckbb'])
const BIGODE: Layer = top(['', '', '', '', '', '', '', '.....bbb', '.......b', '.......B'])
const CABELO_LONGO: Layer = top(['', '', '', '.khhhhhh', 'khh.....', 'khh.....', 'khh.....', 'khh.....', 'kh......', 'kh......', 'kh......', '.k......'])
const CACHOS: Layer = top(['...k.k.k', '..khkhkh', '.khhhhhh'])
const FRANJA: Layer = top(['', '', '', '', '..khhhhh'])
const TRANCAS: Layer = top(['', '', '', '', '', '', '', '..kBbbbb', '.kcBbbbb', 'kscBbkbb', 'kscckbbk', 'ksccckbk', '.kklckok', '...kckbk']) // barba em duas tranças, com argolas
const LONGA: Layer = top([...Array(12).fill(''), '.kkkBbbb', '...kBbbb', '...kkBbb', '..kddkkk']) // barba até os pés
const CARECA: Layer = top(['', '....kkkk', '...kssss', '..ksssss', '..ksssss'])
const COQUE: Layer = top(['......kh', '....kkkk'])
const TRANCAS_CABELO: Layer = top(['', '', '', '..khhhhh', '.khh....', '.khh....', '.khh....', '.kho....', '.khh....', '..khk...', '..kh....', '...k....'])
const TAPA_OLHO: Layer = top(['', '', '', '...........k....', '.........kkkk...', '.........kkkk...', '.........kkk....'])
const OCULOS: Layer = top(['', '', '', '', '....ooo.', '....o.oo', '....ooo.']) // armação prateada, aparece em cabelo escuro

// O que a roupa põe na cabeça: C é a cor de detalhe.
const NA_CABECA: Record<'capuz' | 'gorro' | 'lenco' | 'aba', Layer> = {
  capuz: top(['.....kkk', '...kkccc', '..kccccc', '.kcccccc', '.kccCCCC', '.kcC....', '.kcC....', '.kcc....']),
  gorro: top(['.....kCC', '....kkkk', '...kcccc', '..kccccc', '..kCCCCC']),
  lenco: top(['', '....kkkkkkkk....', '...kccccccccck..', '..kcCccCccCcckk.', '..kccccccccckCCk', '.............kCk']),
  aba: top(['.....kkk', '....kccc', '....kccc', '.kkkCCCC', 'kccccccc', '.kkk....']), // chapéu de aba larga
}

// Humano: 1 tile de largura e 1,5 de altura. Rosto mais estreito, com olhos e testa nas mesmas linhas do anão, para usar os mesmos cabelos, expressões e chapéus.
const HUMANO: Layer = [
  '........',
  '.....kkk',
  '....khhh',
  '...khhhh',
  '...khsss',
  '...ksess',
  '...ksssS',
  '....ksss',
  '...kkkss',
  '..kccccs',
  '..kccccc',
  '..kckccc',
  '..kckccc',
  '..kckccc',
  '..kskccc',
  '..kskccc',
  '...kklll',
  '....kccc',
  '....kccc',
  '....kddk',
  '....kddk',
  '....kddk',
  '...kDDDk',
  '...kkkkk',
]
const BARBA_HUMANO: Record<NonNullable<Visual['barba']>, Layer> = {
  nenhuma: [],
  bigode: top(['', '', '', '', '', '', '.....bbb', '.....b..']),
  curta: top(['', '', '', '', '', '', '...kbbbS', '....kbbb', '.....kbb']),
  cheia: top(['', '', '', '', '', '', '...kbbbS', '...kbbbb', '...kBbbb', '....kBbb', '.....kBb']),
  trancas: top(['', '', '', '', '', '', '...kbbbS', '...kbbbb', '...kBbbb', '....kbbk', '....kbk.', '....kok.']),
  longa: top(['', '', '', '', '', '', '...kbbbS', '...kbbbb', '...kBbbb', '...kBbbb', '....kBbb', '....kBbb', '.....kBb', '......kB']),
}
/** Peça da cabeça do anão no rosto do humano, 1 px mais estreito de cada lado. */
const estreita = (l: Layer): Layer => expand(l).map((r) => `.${r.slice(0, 3)}${r.slice(4, 12)}${r.slice(13)}.`)

export type Visual = {
  /** Humano: mais alto (1,5 tile) e mais esguio que o anão. */
  humano?: boolean
  cabelo?: string
  pele?: string
  roupa?: string
  barba?: 'cheia' | 'curta' | 'bigode' | 'nenhuma' | 'trancas' | 'longa'
  longo?: boolean
  cachos?: boolean
  franja?: boolean
  oculos?: boolean
  careca?: boolean
  coque?: boolean
  /** Duas tranças no cabelo. */
  trancas?: boolean
  tapaOlho?: boolean
  /** Peças da roupa: o que vai na cabeça (no lugar do elmo), a cor dos detalhes, e listras no pano. */
  cabeca?: keyof typeof NA_CABECA
  detalhe?: string
  listras?: boolean
}

/** Retrato de anão (ou de humano, com `v.humano`), sempre igual para o mesmo nome e ofício. `v` fixa partes da aparência. */
export function dwarfSprite(name: string, profession: string, expr: Expressao = 'neutro', v: Visual = {}): Grid {
  const r = rng(hash(name))
  const pick = <T,>(a: T[]) => a[Math.floor(r() * a.length)]
  const beard = v.cabelo ?? pick(BEARD)
  const skin = v.pele ?? pick(SKIN)
  const pal: Pal = {
    h: shade(beard, 0.85), b: beard, B: shade(beard, 0.7), s: expr === 'bravo' ? '#da6c56' : skin, S: v.pele ? shade(v.pele, 0.8) : '#c67e4e',
    e: expr === 'bravo' ? '#db6a54' : '#2c1e1b', c: v.roupa ?? CLOTH[profession] ?? '#6e574a', l: '#2d1f1b', d: v.humano ? '#745c4f' : '#2d1f1b', D: '#2d1f1b',
    m: '#b5a185', M: '#f9f0d7', C: v.detalhe ?? '#f9f0d7',
  }
  const pano = (l: Layer): Layer => (v.listras ? l.map((linha, y) => (y % 2 ? linha.replaceAll('c', 'C') : linha)) : l) // listras só no pano, nunca na barba
  const cabeca = v.humano ? estreita : (l: Layer) => l
  const layers = [pano(v.humano ? HUMANO : DWARF)]
  if (v.humano) layers.push(BARBA_HUMANO[v.barba ?? 'cheia'])
  else {
    if (v.barba && v.barba !== 'cheia' && v.barba !== 'longa') layers.push(pano(SEM_BARBA))
    if (v.barba === 'curta') layers.push(pano(BARBA_CURTA))
    if (v.barba === 'trancas') layers.push(pano(TRANCAS))
    if (v.barba === 'longa') layers.push(LONGA)
    if (v.barba === 'bigode') layers.push(BIGODE)
  }
  if (v.careca) layers.push(cabeca(CARECA))
  if (v.longo) layers.push(cabeca(CABELO_LONGO))
  if (v.cachos) layers.push(cabeca(CACHOS))
  if (v.franja) layers.push(cabeca(FRANJA))
  if (v.trancas) layers.push(cabeca(TRANCAS_CABELO))
  if (v.cabeca) layers.push(cabeca(NA_CABECA[v.cabeca]))
  else if (MILITARY.has(profession)) layers.push(cabeca(HELMET))
  else if (v.coque) layers.push(cabeca(COQUE))
  const tool = TOOL_OF[profession]
  if (tool) layers.push(v.humano ? [...Array(4).fill(''), ...TOOL[tool].slice(0, 12)] : TOOL[tool]) // a mão do humano fica mais embaixo
  layers.push(EXPRESSAO[expr])
  if (v.oculos) layers.push(OCULOS)
  if (v.tapaOlho) layers.push(TAPA_OLHO)
  return compose(layers, { ...pal, w: '#b5a184', y: '#f5d988', n: '#91691e', o: '#f9f0d7' }, v.humano ? 24 : 16)
}

// ---------------------------------------------------------------- balcão: ingredientes e ações

const ICONES: Record<string, Grid> = {
  // Bolo de mel: camadas de massa e creme rosa, cereja em cima, num prato
  L: compose([['........', '.......r', '......kr', '.....kww', '...kkwww', '..kwwwww', '..kwWwww', '..kppppp', '..kccccc', '..kccccc', '..kwwwww', '..kppppp', '..kccccc', '..kkkkkk', '.kdddddd', '..kkkkkk']], { w: '#f8f0d7', W: '#fbf3da', p: '#d96c56', c: '#e2b44d', r: '#b74040', d: '#b4a184' }),
  // Macarrão com cogumelo: tigela azul com massa amarela e molho
  N: compose([['........', '........', '.....y.y', '....yyry', '...yrrry', '..yyrryy', '.kyyyyyy', '.kyyyyyy', 'kbbbbbbb', 'kBbbbbbb', '.kbbbbbb', '..kbbbbb', '...kkkkk', '........', '........', '........']], { y: '#f8dc8a', r: '#b84040', b: '#4f708e', B: '#88acb8' }),
  // Javali assado: peça dourada com os ossos para fora, num prato
  Q: compose([['........', '........', '........', '..ww....', '.wwkkkkk', '..kmmmmm', '.kmMmmmm', '.kmmmmmm', '.kmmmmMm', '.kmmmmmm', '..kmmmmm', '...kkkkk', '.kdddddd', '..kkkkkk', '........', '........']], { m: '#89402a', M: '#c57e4e', w: '#fdf5dc', d: '#b4a184' }),
  // Bactris: fruto de palmeira, laranja e espinhoso
  t: compose([[
    '..g....g',
    '...g..gG',
    '....gGgG',
    '......gG',
    '.....kkk',
    '...kkooo',
    '..kooOoo',
    '.kkoOooo',
    '..kooooo',
    '.koooooo',
    '..kroooo',
    '.kkrrooo',
    '..krrroo',
    '...kkrrr',
    '.....kkk',
    '........',
  ]], { g: '#78874b', G: '#a8b46a', o: '#c57f4e', O: '#f5d987', r: '#a65c37' }),
  // Bagas: três frutinhas vermelhas
  b: compose([[
    '.......g',
    '......gg',
    '.....g..',
    '....g...',
    '..kkkk.g',
    '.krwrrkg',
    '.krrrrkg',
    '.kRrrrkk',
    '.kRRrkrw',
    '..kkkkrr',
    '....kRrr',
    '....kRRr',
    '.....kkk',
    '........',
    '........',
    '........',
  ]], { g: '#78874b', r: '#b93f3f', R: '#8c2430' }),
  // Cogumelo luminoso
  g: compose([[
    '........',
    '........',
    '.....kkk',
    '...kkccc',
    '..kccCcc',
    '.kcCcccc',
    '.kcccccc',
    'kccccccc',
    'kkkkkkkk',
    '....kwww',
    '....kwww',
    '....kwww',
    '...kwwww',
    '...kkkkk',
    '........',
    '........',
  ]], { c: '#87acb8', C: '#f8efd7' }),
  // Cevada negra: espiga escura
  c: compose([[
    '.......k',
    '......kn',
    '.....knN',
    '.....knk',
    '....knNk',
    '.....knk',
    '....knNk',
    '.....knk',
    '....knNk',
    '.....knk',
    '......kg',
    '.......g',
    '.......g',
    '.......g',
    '.......g',
    '........',
  ]], { n: '#503d37', N: '#90691f', g: '#906a1f' }),
  // Mel: pote com mel escorrendo
  m: compose([[
    '........',
    '........',
    '....kkkk',
    '...kyyyy',
    '..kkyykk',
    '..kbykbb',
    '.kbbybbb',
    '.kbBkbbb',
    'kbBbbbbb',
    'kbBbbbbb',
    'kbBbbbbb',
    'kbbbbbbb',
    '.kbbbbbb',
    '..kkkkkk',
    '........',
    '........',
  ]], { y: '#e2b44e', b: '#91691e', B: '#c28e2d' }),
  // Cerveja: caneca de vidro com cerveja âmbar e espuma transbordando
  B: compose([[
    '................',
    '....w..ww.......',
    '...wwwwwwww.....',
    '..wwwWwwwwww....',
    '..kwwwwwwwwk....',
    '..kyYyyyyyyk....',
    '..kyYyyyyyykkk..',
    '..kyYyyyyoyk.k..',
    '..kyYyyyyyyk.k..',
    '..kyYyoyyyyk.k..',
    '..kyYyyyyyykkk..',
    '..kyYyyyyyyk....',
    '..kooooooook....',
    '..kkkkkkkkkk....',
    '................',
    '................',
  ]], { w: '#fdf5dc', W: '#fbf3da', y: '#e3b64c', Y: '#e5b74b', o: '#906a20' }),
  // Mexer: colher de ferro girando
  M: compose([[
    '............kk..',
    '...........kik..',
    '..........kik...',
    '.........kik....',
    '........kik.....',
    '.......kik......',
    '..w...kik...w...',
    '.w..kkkkk....w..',
    '.w.kIiiik....w..',
    '.w.kiiiik....w..',
    '..w.kkkk....w...',
    '...ww.....ww....',
    '.....wwwww......',
    '................',
    '................',
    '................',
  ]], { i: '#927962', I: '#f9f0d7', w: '#b4a084' }),
  // Aquecer: chama da forja
  A: compose([[
    '........',
    '.......k',
    '......kr',
    '.....krr',
    '.....kry',
    '....krry',
    '...krryy',
    '...kryyy',
    '..krryyw',
    '..kryyww',
    '..kryyww',
    '..krryyw',
    '...krryy',
    '....kkrr',
    '......kk',
    '........',
  ]], { r: '#d96d56', y: '#e1b44e', w: '#f6da89' }),
  // Fermentar: barril (14 px de largura)
  F: compose([[
    '........',
    '....kkkk',
    '...knnnn',
    '..kiiiii',
    '..knnNnn',
    '.knnnNnn',
    '.kiiiiii',
    '.knnnNnn',
    '.knnnNnn',
    '.kiiiiii',
    '.knnnNnn',
    '..knnNnn',
    '..kiiiii',
    '...knnnn',
    '....kkkk',
    '........',
  ]], { n: '#9b6636', N: '#a76b50', i: '#745d4f' }),
  // Violeta do cofre: flor roxa
  r: compose([[
    '................',
    '.......kk.......',
    '......kPPk......',
    '..kk..kpPk..kk..',
    '.kPPk.kppk.kPPk.',
    '.kpPPkkyykkPPpk.',
    '..kpppkyYkpppk..',
    '...kkkkyykkkk...',
    '.....kppppk.....',
    '....kpPppPpk....',
    '....kppkkppk....',
    '.....kkgkkk.....',
    '...kk..kgk.kk...',
    '..kgGk.kgkkGgk..',
    '...kggkkgkggk...',
    '....kkkgggkkk...',
  ]], { p: '#8b5b7d', P: '#87abb8', y: '#e5b74b', Y: '#f6db89', g: '#51693a', G: '#a8b46a' }),
  // Noz: pequena, chapéu xadrez e casca marrom
  z: compose([[
    '................',
    '................',
    '................',
    '................',
    '................',
    '.......k........',
    '.....kkkkk......',
    '....kCcCcCk.....',
    '....kkkkkkk.....',
    '.....kNnnk......',
    '.....kNnBk......',
    '......knk.......',
    '.......k........',
    '................',
    '................',
    '................',
  ]], { c: '#8f6a20', C: '#c28e2e', n: '#8f6b20', N: '#c28e2d', B: '#89412a' }),
  // Maçã: vermelha com folhinha
  a: compose([[
    '................',
    '........k.......',
    '.......kgk......',
    '....kkkkgkkk....',
    '...krrWrkrrrk...',
    '..krWWrrrrrrrk..',
    '..krWrrrrrrrrk..',
    '..krrrrrrrrrRk..',
    '..krrrrrrrrrRk..',
    '..krrrrrrrrRRk..',
    '...krrrrrrRRk...',
    '....krrkkrRk....',
    '.....kk..kk.....',
    '................',
    '................',
    '................',
  ]], { r: '#b93f3f', R: '#8a2631', W: '#eac19d', g: '#a8b46a' }),
  // Amanita: chapéu vermelho de pintas brancas
  e: compose([[
    '................',
    '................',
    '.....kkkkkk.....',
    '...kkrrwrrrkk...',
    '..krrrrrrrwrrk..',
    '.krwrrrrrrrrrrk.',
    '.krrrrwrrrrwrrk.',
    '.kkkkkkkkkkkkkk.',
    '.....kwwwwk.....',
    '.....kwwWwk.....',
    '....kkwwwwkk....',
    '.....kwwwwk.....',
    '.....kwwwwk.....',
    '....kwwwwwwk....',
    '....kkkkkkkk....',
    '................',
  ]], { r: '#bb3d3c', w: '#fdf5dc', W: '#fbf3da' }),
  // Carvão: pedra preta do veio da mina
  k: compose([[
    '................',
    '................',
    '................',
    '.....kkkk.......',
    '...kkcCcckk.....',
    '..kcCccccckk....',
    '.kcccccCccck....',
    '.kcCcccccccckk..',
    '.kccccccCcccck..',
    '..kcccCcccccck..',
    '..kcccccccccck..',
    '...kkccccccck...',
    '.....kkkkkkk....',
    '................',
    '................',
    '................',
  ]], { c: '#342622', C: '#745d50' }),
  // Ovo das galinhas, pequeno
  o: compose([[
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '.......kk.......',
    '......kwWk......',
    '.....kwWwwk.....',
    '.....kwwwwk.....',
    '.....kwwwek.....',
    '......kwek......',
    '.......kk.......',
    '................',
    '................',
    '................',
  ]], { w: '#fdf5dc', W: '#fbf3da', e: '#b4a083' }),
  // Lírio-estrela: flor rara azul com brilhos
  R: compose([[
    '..s.........s...',
    '.......kk.......',
    '......kPPk...s..',
    '..kk..kpPk..kk..',
    '.kPPk.kppk.kPPk.',
    '.kpPPkkyykkPPpk.',
    '..kpppkyYkpppk..',
    's..kkkkyykkkk...',
    '.....kppppk...s.',
    '....kpPppPpk....',
    '....kppkkppk....',
    '.....kkgkkk.....',
    '...kk..kgk.kk...',
    '..kgGk.kgkkGgk..',
    '...kggkkgkggk...',
    '....kkkgggkkk...',
  ]], { p: '#87abb7', P: '#f8efd6', y: '#fbf3da', Y: '#f6db89', g: '#51693a', G: '#a8b46a', s: '#f6db89' }),
  // Diamante: gema azul lapidada, escondida num barril
  d: compose([[
    '................',
    '................',
    '....kkkkkkkk....',
    '...kWWkAAkWWk...',
    '..kWAAkAAkAAWk..',
    '.kkkkkkkkkkkkkk.',
    '..kAAAcAAcAAAk..',
    '...kAAcAAcAAk...',
    '....kAcAAcAk....',
    '.....kcAAck.....',
    '......kcck......',
    '.......kk.......',
    '................',
    '................',
    '................',
    '................',
  ]], { A: '#8aaeba', W: '#f7efd6', c: '#86abb7' }),
  // Pera: a grade da maçã em verde-amarelo
  P: compose([[
    '................',
    '........k.......',
    '.......kgk......',
    '....kkkkgkkk....',
    '...krrWrkrrrk...',
    '..krWWrrrrrrrk..',
    '..krWrrrrrrrrk..',
    '..krrrrrrrrrRk..',
    '..krrrrrrrrrRk..',
    '..krrrrrrrrRRk..',
    '...krrrrrrRRk...',
    '....krrkkrRk....',
    '.....kk..kk.....',
    '................',
    '................',
    '................',
  ]], { r: '#a7b36a', R: '#78864b', W: '#f4d987', g: '#78874b' }),
  // Cerveja preta: a caneca com cerveja escura e espuma creme
  S: compose([[
    '................',
    '....w..ww.......',
    '...wwwwwwww.....',
    '..wwwWwwwwww....',
    '..kwwwwwwwwk....',
    '..kyYyyyyyyk....',
    '..kyYyyyyyykkk..',
    '..kyYyyyyoyk.k..',
    '..kyYyyyyyyk.k..',
    '..kyYyoyyyyk.k..',
    '..kyYyyyyyykkk..',
    '..kyYyyyyyyk....',
    '..kooooooook....',
    '..kkkkkkkkkk....',
    '................',
    '................',
  ]], { w: '#eac09d', W: '#f8f0d7', y: '#4b201d', Y: '#8a402a', o: '#342623' }),
  // Suco de bagas: a caneca roxa, sem espuma de cerveja
  J: compose([[
    '................',
    '....w..ww.......',
    '...wwwwwwww.....',
    '..wwwWwwwwww....',
    '..kwwwwwwwwk....',
    '..kyYyyyyyyk....',
    '..kyYyyyyyykkk..',
    '..kyYyyyyoyk.k..',
    '..kyYyyyyyyk.k..',
    '..kyYyoyyyyk.k..',
    '..kyYyyyyyykkk..',
    '..kyYyyyyyyk....',
    '..kooooooook....',
    '..kkkkkkkkkk....',
    '................',
    '................',
  ]], { w: '#d96d57', W: '#eac09c', y: '#8a2632', Y: '#b74140', o: '#5e365a' }),
  // Vinho: taça de pé alto
  V: compose([[
    '................',
    '....kkkkkkkk....',
    '....kw....wk....',
    '....kwrrrrrk....',
    '....krRrrrrk....',
    '....krRrrrrk....',
    '....krrrrrok....',
    '.....krrrok.....',
    '......kkkk......',
    '.......kw.......',
    '.......kw.......',
    '.......kw.......',
    '......kwwk......',
    '.....kwwwwk.....',
    '.....kkkkkk.....',
    '................',
  ]], { w: '#f7eed6', r: '#892632', R: '#d86d57', o: '#4c201d' }),
  // Peixe: azul, de lado, olho e rabo
  X: compose([[
    '................',
    '................',
    '................',
    '......kkkk......',
    '....kkbbbbkk..kk',
    '...kbbBBBbbbkkbk',
    '..kbbBBBbbbbbbbk',
    '..kwkbbbobbobbbk',
    '..kwwbbbbobbobbk',
    '...kwwwwbbbbkkbk',
    '....kkwwwwkk..kk',
    '......kkkk......',
    '................',
    '................',
    '................',
    '................',
  ]], { b: '#4f718e', B: '#86aab7', w: '#f7eed5', o: '#4f718d' }),
}
const ASSADA: Record<string, string> = { '#b93f3f': '#a65c38', '#8a2631': '#6e2f24', '#eac19d': '#e1b34e', '#a8b46a': '#34492d' }
ICONES.T = ICONES.a.map((l) => l.map((c) => (c && ASSADA[c]) ?? c)) // Maçã assada: a maçã, tostada
/** Fazenda: matérias-primas, os animais dos terrenos e o que se faz com o que eles dão. */
const DA_FAZENDA: Record<string, string[]> = {
  'trigo': ['.......yk.......', '...yk..YYk..yk..', '..kYYk.yok.kYYk.', '..kyok.YYk.kyok.', '...YYk.yok.kYYk.', '..kyok.kYk..yok.', '...kYk..o..kYk..', '....ko..o..ok...', '.....o..o..o....', '......o.o.o.....', '.....kbbbbbk....', '......o.o.o.....', '.....o..o..o....', '....o...o...o...', '...o....o....o..', '................'],
  'uva': ['........d.......', '........dgg.....', '.......dgGGg....', '.....kkkdkkk....', '....kPpkPpkPpk..', '....kppkppkppk..', '.....kPpkPpkk...', '.....kppkppk....', '......kPpkk.....', '......kppk......', '.......kk.......', '................', '................', '................', '................', '................'],
  'mel': ['................', '....kkkkkkk.....', '....kWWWWWk.....', '....kkkkkkk.....', '...kyYyyyyyk....', '..kyYyyyyyyyk...', '..kyYwwwwwyyk...', '..kyywkkkwyyk...', '..kyywwwwwyyk...', '..kyyyyyyyyok...', '..koyyyyyyook...', '...koooooook....', '....kkkkkkk.....', '................', '................', '................'],
  'ovo': ['................', '................', '....kkk.........', '...kwwwk........', '..kwwwwwk..kk...', '..kwwwwwk.kBBk..', '..kwwwwWkkBBBBk.', '..kwwwWWkkBBBck.', '...kWWWk.kBBcck.', '....kkk...kcck..', '...........kk...', '................', '................', '................', '................', '................'],
  'abelha': ['................', '...kk....kk.....', '..kwwk..kwwk....', '..kwsk..kswk....', '...kwk..kwk.....', '....kkkkkk......', '...kyykyykyk....', '..kkyykyykyyk...', '.k.kyykyykyyk...', '...kyykyykyk....', '....kkkkkkk.....', '................', '................', '................', '................', '................'],
  'galinha': ['................', '.........rr.....', '........krrk....', '.......kwwwwk...', '.......kwkwwkyy.', '..kk...kwwwwk...', '.kwwk..kwwwrk...', '.kwwwkkwwwwk....', '..kwwwwwwwwk....', '..kwwWWWwwwk....', '...kwwwwwwk.....', '....kkkkkk......', '.....y..y.......', '....yy.yy.......', '................', '................'],
  'pao': ['................', '................', '................', '.....kkkkkk.....', '...kkBBBBBBkk...', '..kBBYBBYBBYBk..', '.kBBYBBYBBYBBBk.', '.kBBBBBBBBBBBck.', '.kcBBBBBBBBBcck.', '..kccccccccccck.', '...kkkkkkkkkkk..', '................', '................', '................', '................', '................'],
  'omelete': ['................', '................', '................', '................', '....kkkkkk......', '..kkYYYYYYkk....', '.kYyyyryyyyYk...', '.kyyGyyyyGyyk...', '.kyyyyyryyyok...', '..kooooooook....', '.kWwwwwwwwwwWk..', '..kkkkkkkkkkk...', '................', '................', '................', '................'],
  'panqueca': ['................', '................', '.......ww.......', '.....kkyyk......', '...kkBByyBBkk...', '..kBBByBBBBBBk..', '..kccyccccccck..', '...kkykkkkkkk...', '..kBByBBBBBBk...', '..kcccccccccck..', '...kkkkkkkkkk...', '.kWwwwwwwwwwWk..', '..kkkkkkkkkkk...', '................', '................', '................'],
  'pudim': ['................', '................', '................', '....kkkkkk......', '...kddddddk.....', '..kddydddddk....', '..kyydyyydyk....', '..kYyyyyyyyk....', '.kYyyyyyyyyok...', '.kyyyyyyyyook...', 'kWwwwwwwwwwwWk..', '.kkkkkkkkkkkk...', '................', '................', '................', '................'],
  'cerveja-trigo': ['................', '................', '....wwwwww......', '...wwwwwwwww....', '...kwwwwwwk.....', '...kYYYYYYk.kk..', '...kYYYYYYk...k.', '...kbbbbbbk...k.', '...kYYYYYYk...k.', '...kYYYYYYk.kk..', '...kYYYYYyyk....', '...kkkkkkkk.....', '................', '................', '................', '................'],
  'cerveja-mel': ['................', '................', '....wwwwww......', '...wwwwwwwww....', '...kwwwwwwk.....', '...kyYyyyyk.kk..', '...kyYyyyyk...k.', '...kbbbbbbk...k.', '...kyYyyyyk...k.', '...kyYyyyyk.kk..', '...kyyyyyook....', '...kkkkkkkk.....', '................', '................', '................', '................'],
  'gemada': ['................', '..........r.....', '.........r......', '....kkkkrkk.....', '...kwwwwrwwk....', '...kWwwrwwWk....', '...kYYYrYYYk....', '...kYYryYYyk....', '....kYyyyyk.....', '....kYyyyyk.....', '....kyyyyok.....', '.....kkkkk......', '................', '................', '................', '................'],
}
for (const [id, linhas] of Object.entries(DA_FAZENDA)) ICONES[id] = compose([linhas], { k: '#2c1e1b', y: '#e5b74b', Y: '#f8dc8a', o: '#be8b31', w: '#fbf3da', W: '#e8d9b8', r: '#b93f3f', R: '#892632', p: '#60385b', P: '#895d7e', g: '#566e40', G: '#a8b46a', b: '#9b6836', B: '#c2874b', d: '#795129', c: '#c57e4e', s: '#87acb8' })
ICONES.cevada = ICONES.c
export const icone = (s: string) => ICONES[s]
/** Cadeado: argola de ferro e corpo de latão com o buraco da chave. */
export const CADEADO = compose([[
  '........',
  '........',
  '.....kkk',
  '....kiii',
  '...kik..',
  '...kIk..',
  '...kik..',
  '.kkkkkkk',
  '.kyyyyyy',
  '.kyYyyyy',
  '.kyyyyyk',
  '.kyyyyyk',
  '.kyyyyyy',
  '.kkkkkkk',
  '........',
  '........',
]], { k: '#2c1e1b', i: '#927962', I: '#f9f0d7', y: '#e4b64c', Y: '#f6da89' })
/** Estrela de ouro (ícone da experiência), nas cores da antiga estátua de ouro. */
export const ESTRELA = compose([[
  '........',
  '.......k',
  '......kw',
  '......kw',
  '.....kyw',
  'kkkkkkyy',
  'kwwyyyyy',
  '.kyyyyyy',
  '..kyyyyy',
  '...kyyyy',
  '...kyyyy',
  '..kyyyYY',
  '..kyyYkk',
  '.kyYkk..',
  '.kkk....',
  '........',
]], { k: '#4c3934', y: '#e4b64c', Y: '#93671d', w: '#f6da89' })

/** Modo avançado: dois martelos cruzados (a metade direita é o espelho da esquerda). */
export const MARTELOS = compose([[
  '...kk...',
  '..kwwk..',
  '.kwggGk.',
  'kwggGGrk',
  'kggGGrrk',
  '.kGGrkyk',
  '..kkkyyk',
  '.....kyy',
  '......kY',
  '.....kyy',
  '....kyYk',
  '...kyYk.',
  '..kyYk..',
  '.krrk...',
  '.krk....',
  '..k.....',
]], { k: '#2c1e1b', w: '#fbf3da', g: '#b3a083', G: '#907c64', r: '#b74141', y: '#e5b74b', Y: '#906a20' })

export const BARRIL = ICONES.F

// ---------------------------------------------------------------- pepita de ouro (a moeda da taverna)

export const PEPITA = compose([[
  '................',
  '................',
  '................',
  '.....kkkk.......',
  '....kyYyyk......',
  '...kyYYyyykk....',
  '..kyyYyyyyyyk...',
  '..kyyyyyyyoyyk..',
  '.kyyyyyyyooyyk..',
  '.kyyoyyyyyyyyk..',
  '.kyooyyyyyyyk...',
  '..kyyyyyyoook...',
  '...kkooooookk...',
  '.....kkkkkk.....',
  '................',
  '................',
]], { y: '#e4b64b', Y: '#f6da89', o: '#93671d' })

/** Gorjeta na mesa e no palco: a mesma pepita do ouro, redesenhada em tamanho menor. */
export const MOEDAS = compose([[
  '................',
  '......kkk.......',
  '.....kyYyk......',
  '....kyYyyykk....',
  '....kyyyyoyk....',
  '....kyoyyyyk....',
  '.....kyyoook....',
  '......kkkkk.....',
]], { y: '#e4b64b', Y: '#f6da89', o: '#93671d' })
