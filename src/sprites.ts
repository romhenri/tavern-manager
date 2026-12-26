// Pixel art no formato do cliente dwarf-fortress-api: cada sprite é uma grade 16x16 de chaves de paleta.
// '.' é transparente. Linhas de 8 caracteres são espelhadas em 16 (sprites simétricos).
// Camadas se empilham: as últimas pintam por cima; '.' mantém o que está embaixo, '_' apaga.

export type Grid = (string | null)[][]
type Pal = Record<string, string>
type Layer = string[]

const OUT = '#1b1410'
const BASE: Pal = { k: OUT, w: '#f4ecd8', e: '#ff3b2f', E: '#ffe14a', y: '#e8d8a8', x: '#0d0a08' }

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

const BEARD = ['#c43a1a', '#e8a83a', '#5a3a1a', '#2a1a0a', '#bfbfbf', '#f0f0e8', '#8a4a1a']
const SKIN = ['#f0c8a0', '#d8a07a', '#a8704a', '#7a4a2a']
/** Cor da roupa de cada ofício, para quem não tem uma própria. */
export const CLOTH: Record<string, string> = {
  Miner: '#7a6a5a', Brewer: '#b0302a', Farmer: '#5a8a2a', Metalsmith: '#4a4a52', Hammerdwarf: '#7a7f8a', Axedwarf: '#7a7f8a',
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
    h: shade(beard, 0.85), b: beard, B: shade(beard, 0.7), s: expr === 'bravo' ? '#d8604a' : skin, S: v.pele ? shade(v.pele, 0.8) : '#c08a6a',
    e: expr === 'bravo' ? '#ff3b2f' : '#1b1410', c: v.roupa ?? CLOTH[profession] ?? '#7a6a5a', l: '#3a2a18', d: v.humano ? '#5a4a34' : '#3a2a18', D: '#3a2a18',
    m: '#9aa0aa', M: '#d8dce4', C: v.detalhe ?? '#d8dce4',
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
  return compose(layers, { ...pal, w: '#c8ccd4', y: '#f0d070', n: '#9c6a2f', o: '#d8dce4' }, v.humano ? 24 : 16)
}

// ---------------------------------------------------------------- balcão: ingredientes e ações

const ICONES: Record<string, Grid> = {
  // Bolo de mel: camadas de massa e creme rosa, cereja em cima, num prato
  L: compose([['........', '.......r', '......kr', '.....kww', '...kkwww', '..kwwwww', '..kwWwww', '..kppppp', '..kccccc', '..kccccc', '..kwwwww', '..kppppp', '..kccccc', '..kkkkkk', '.kdddddd', '..kkkkkk']], { w: '#fff6e0', W: '#ffffff', p: '#ff8ab0', c: '#e8b060', r: '#e0283a', d: '#c8c0b0' }),
  // Macarrão com cogumelo: tigela azul com massa amarela e molho
  N: compose([['........', '........', '.....y.y', '....yyry', '...yrrry', '..yyrryy', '.kyyyyyy', '.kyyyyyy', 'kbbbbbbb', 'kBbbbbbb', '.kbbbbbb', '..kbbbbb', '...kkkkk', '........', '........', '........']], { y: '#f0d060', r: '#c83a1a', b: '#4a7ab0', B: '#8ab0e0' }),
  // Javali assado: peça dourada com os ossos para fora, num prato
  Q: compose([['........', '........', '........', '..ww....', '.wwkkkkk', '..kmmmmm', '.kmMmmmm', '.kmmmmmm', '.kmmmmMm', '.kmmmmmm', '..kmmmmm', '...kkkkk', '.kdddddd', '..kkkkkk', '........', '........']], { m: '#8a4a1a', M: '#c0783a', w: '#f4ecd8', d: '#c8c0b0' }),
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
  ]], { g: '#3a8a2a', G: '#6cdc4a', o: '#f08a2a', O: '#ffd08a', r: '#b84a1a' }),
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
  ]], { g: '#3a8a2a', r: '#e02a3a', R: '#8a1424' }),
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
  ]], { c: '#2fb8c8', C: '#aaffff' }),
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
  ]], { n: '#5a3a2a', N: '#9a6a3a', g: '#8a7a3a' }),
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
  ]], { y: '#ffc23a', b: '#9c6a2f', B: '#d8a060' }),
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
  ]], { w: '#f4ecd8', W: '#ffffff', y: '#e8a02a', Y: '#ffd23b', o: '#b0701a' }),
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
  ]], { i: '#8a8f99', I: '#d8dce4', w: '#c8b890' }),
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
  ]], { r: '#e83a1a', y: '#ffb02a', w: '#fff0a0' }),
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
  ]], { n: '#7a4a22', N: '#a86a32', i: '#5a5a62' }),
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
  ]], { p: '#9a4ad8', P: '#d8a0ff', y: '#ffd23b', Y: '#fff6b0', g: '#2f7a3a', G: '#6cdc4a' }),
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
  ]], { c: '#7a5a2a', C: '#a8803a', n: '#a8682a', N: '#d8a060', B: '#7a4418' }),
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
  ]], { r: '#e02a3a', R: '#a01424', W: '#ffb0b8', g: '#6cdc4a' }),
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
  ]], { r: '#d8281a', w: '#f4ecd8', W: '#ffffff' }),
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
  ]], { c: '#2a2a2e', C: '#6a6a72' }),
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
  ]], { w: '#f4ecd8', W: '#ffffff', e: '#c8b898' }),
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
  ]], { p: '#3ac8e6', P: '#d8fbff', y: '#ffffff', Y: '#fff6b0', g: '#2f7a3a', G: '#6cdc4a', s: '#fff6b0' }),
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
  ]], { A: '#5ce6e6', W: '#e8ffff', c: '#2a9ab0' }),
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
  ]], { r: '#b8d84a', R: '#7a9a2a', W: '#f0ffb0', g: '#3a8a2a' }),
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
  ]], { w: '#e8d8b0', W: '#fff6e0', y: '#4a2a1a', Y: '#7a4a2a', o: '#2a1810' }),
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
  ]], { w: '#e070b0', W: '#ffb0e0', y: '#a02a6a', Y: '#d04a8a', o: '#6a1440' }),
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
  ]], { w: '#dce8f0', r: '#9a1c3c', R: '#e05a78', o: '#5a0c20' }),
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
  ]], { b: '#4a90c0', B: '#8accf0', w: '#e8f0f4', o: '#2a6090' }),
}
const ASSADA: Record<string, string> = { '#e02a3a': '#a8481e', '#a01424': '#5e2410', '#ffb0b8': '#f0a860', '#6cdc4a': '#5a4a1e' }
ICONES.T = ICONES.a.map((l) => l.map((c) => (c && ASSADA[c]) ?? c)) // Maçã assada: a maçã, tostada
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
]], { k: '#1b1410', i: '#8a8f99', I: '#d8dce4', y: '#e0a82a', Y: '#fff0a0' })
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
]], { k: '#4a2e05', y: '#e0a82a', Y: '#a87418', w: '#fff0a0' })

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
]], { k: '#1b1410', w: '#ffffff', g: '#c0c8d0', G: '#7a8490', r: '#d8402a', y: '#ffd23b', Y: '#b0701a' })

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
]], { y: '#f0c040', Y: '#fff0a0', o: '#a87418' })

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
]], { y: '#f0c040', Y: '#fff0a0', o: '#a87418' })
