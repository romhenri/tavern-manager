// Lutadores da arena: raças que não existem entre os fregueses. Cada um tem a sua altura: 1 tile são 16 px.
import type { Grid } from './sprites.ts'

/** Metade esquerda em linhas, espelhada; `extra` pinta por cima dos dois lados (o rabo sai de um só). '.' é transparente. */
function lutador(metade: string[], pal: Record<string, string>, extra: Record<number, [number, string]> = {}): Grid {
  const cor = (c: string) => (c === '.' ? null : (pal[c] ?? '#2c1e1b'))
  const g: Grid = metade.map((r) => [...r, ...[...r].reverse()].map(cor))
  for (const [y, [x, cores]] of Object.entries(extra)) [...cores].forEach((c, k) => { if (c !== '.') g[Number(y)][x + k] = cor(c) })
  return g
}

/** Halfling: baixinho (13 px), cachos ruivos, colete verde e os pés descalços. */
export const HALFLING_G = lutador([
  '.....k.k', '...kkhkh', '..khhHhh', '..khhhss', '..kssess', '..ksssss', '...kssmm',
  '..kkkwww', '.ksgkgww', '.kskggGw', '..kklllk', '..kssskk', '..kkkkk.',
], { h: '#a55c38', H: '#c57f4f', s: '#edc3a0', e: '#2c1e1b', m: '#a55d38', w: '#fdf5dc', g: '#546c3e', G: '#e5b74b', l: '#70584b' })

/** Tabaxi: gente-gato (21 px), pelo de onça, orelhas em pé, faixa vermelha e rabo. */
export const TABAXI_G = lutador([
  '...k......', '...kok....', '...koikkkk', '...koooooO', '...kOooooo', '...koegooo', '...kooooww', '....kowwwp', '.....kkwww',
  '....kkkkkk', '...kocccco', '..kokkccco', '..kOkkoooo', '..kokkrrrr', '..kokkcccc', '..kwkkcccc', '...k.kookk', '.....kOok.', '.....kook.', '....kwwwk.', '....kkkkk.',
], { o: '#c18e2e', O: '#89412a', i: '#e9c09c', e: '#f4d887', g: '#2c1e1b', w: '#f6eed5', p: '#b64141', c: '#5f365a', r: '#b8403f' }, {
  8: [17, 'kk'], 9: [16, 'kook'], 10: [17, 'kok'], 11: [17, 'kOk'], 12: [17, 'kok'], 13: [16, 'kOk'], 14: [16, 'kok'], 15: [15, 'kook'], 16: [14, 'kok'],
})

/** Changeling: 1,5 tile, esguio e pálido, cabelo branco, olhos sem pupila e manto roxo. */
export const CHANGELING_G = lutador([
  '.....kkk', '....khhh', '...khhhh', '...khhhH', '...khpph', '...khewp', '...khppp', '...khppP', '...kHkpp', '..kkHkkP',
  '.kcckckp', '.kccccCk', '.kcckccC', '.kckkccC', '.kckkccc', '.kckkyyy', '.kpkkccc', '..kkcccC', '...kcccC', '...kccCk', '...kcck.', '...kddk.', '..kdddk.', '..kkkkk.',
], { h: '#f6edd5', H: '#86aab6', p: '#85aab6', P: '#85a9b6', e: '#8a5b7d', w: '#fbf3da', c: '#5f375a', C: '#8a5c7d', y: '#e2b54d', d: '#352623' })

/** Draconato: 1,5 tile, escamas cor de bronze, chifres para trás, focinho, peitoral de aço e rabo. */
export const DRACONATO_G = lutador([
  '...kk......', '...kHk..kkk', '....kHkkrrr', '....kHkrrrR', '.....kkrrrr', '.....krkkrr', '.....kreyrr', '.....krrrrr', '......krrRR', '......krnRR', '......kRRRR', '...kkkkkwkw',
  '..kmMmkkbbb', '.kmMmmkmbbb', '.kkkkkmmmbb', '.krrkkmMmmm', '.krRkkmmmmm', '.krrkkyyyyy', '.kRRkkllkll', '.kwwk.kllkl', '..kk..krrkk', '......krRk.', '.....kRRRk.', '.....kwkwk.',
], { r: '#b64241', R: '#c47f4f', b: '#e1b34f', H: '#fcf4db', e: '#f7db89', y: '#e2b54d', n: '#4c211d', w: '#fdf5dc', m: '#937962', M: '#baa68a', l: '#503d38' }, {
  17: [19, 'kk'], 18: [18, 'krrk'], 19: [17, 'krRk'], 20: [15, 'krrRk'], 21: [15, 'kRRk'], 22: [15, 'kkk'],
})

/** Vermelho em brasa dos olhos do minotauro: o jogo acha os pixels por esta cor para acender o clarão. */
export const OLHO_MINOTAURO = '#ff2a1a'

/** Minotauro: 2 tiles, chifres enormes, argola no focinho, peito peludo e cascos. */
export const MINOTAURO_G = lutador([
  '.kk..........', '.kHk.........', '.kHHk........', '.kHHHk.kkkkkk', '..kHHHkBBbbBB', '...kHHkbBBBBb', '....kkkbbbbbb', '..kkkkbbbbbbb', '..kbbkbkkbbbb', '...kkkbeebbbb', '......kbbbbbb', '......kbbssss',
  '......kbsssss', '.......ksnsss', '.......ksssyy', '........kksyk', '...kkkkkkkkyy', '..kbbbbkBBBBB', '.kbbBbbbkBBBB', '.kbbbbkbbbbBB', '.kbbbkkbbBbbb', '.krrrkkbbbbBb', '.kbbbkkbbbBBb', '.kbbbkkyyyyyy', '.kBBBkkllllly', '..kkk.kllkllk', '......kllkllk', '......kbbbkk.', '......kbBbk..', '......kbbbk..', '.....kddddk..', '.....kkkkkk..',
], { b: '#8a402a', B: '#6e3024', H: '#f6edd4', e: OLHO_MINOTAURO, s: '#b39f83', n: '#2c1e1b', y: '#e4b64c', r: '#b83f3f', l: '#892732', d: '#352723' })

// ---------------------------------------------------------------- nocauteados: sentados no chão, pernas para os lados, olhos fechados
const HALFLING_CAIDO = lutador([
  '.....k.k', '...kkhkh', '..khhHhh', '..khhhss', '..ksskks', '..ksssss', '...kssmm',
  '..kkkwww', '.ksgkgww', '.kskggGw', 'kkklllll', 'kssskllk', 'kkkkkkkk',
], { h: '#a55c38', H: '#c57f4f', s: '#edc3a0', m: '#a55d38', w: '#fdf5dc', g: '#546c3e', G: '#e5b74b', l: '#70584b' })

const TABAXI_CAIDO = lutador([
  '...k......', '...kok....', '...koikkkk', '...koooooO', '...kOooooo', '...kokkkoo', '...kooooww', '....kowwwp', '.....kkwww',
  '....kkkkkk', '...kocccco', '..kokkccco', '..kOkkoooo', '..kwkkrrrr', '..kkkocccc', '.kwwkooooo', '.kwwwkkooo', '.kkkkk.kkk',
], { o: '#c18e2e', O: '#89412a', i: '#e9c09c', w: '#f6eed5', p: '#b64141', c: '#5f365a', r: '#b8403f' }, {
  15: [15, 'kkkk'], 16: [15, 'kook'], 17: [15, 'kkkk'],
})

const CHANGELING_CAIDO = lutador([
  '.....kkk', '....khhh', '...khhhh', '...khhhH', '...khpph', '...khkkp', '...khppp', '...khppP', '...kHkpp', '..kkHkkP',
  '.kcckckp', '.kccccCk', '.kcckccC', '.kckkccC', '.kckkyyy', '.kpkkccc', 'kkccccCc', 'kddkkccc', 'kkkkkkkk',
], { h: '#f6edd5', H: '#86aab6', p: '#85aab6', P: '#85a9b6', w: '#fbf3da', c: '#5f375a', C: '#8a5c7d', y: '#e2b54d', d: '#352623' })

const DRACONATO_CAIDO = lutador([
  '...kk......', '...kHk..kkk', '....kHkkrrr', '....kHkrrrR', '.....kkrrrr', '.....krkkrr', '.....krkkrr', '.....krrrrr', '......krrRR', '......krnRR', '......kRRRR', '...kkkkkwkw',
  '..kmMmkkbbb', '.kmMmmkmbbb', '.kkkkkmmmbb', '.krrkkmMmmm', '.krRkkyyyyy', '.kwwkkllkll', 'kkkkkrrkkll', 'kwwkrRRrrkk', 'kkkkkkkkkkk',
], { r: '#b64241', R: '#c47f4f', b: '#e1b34f', H: '#fcf4db', y: '#e2b54d', n: '#4c211d', w: '#fdf5dc', m: '#937962', M: '#baa68a', l: '#503d38' })

const MINOTAURO_CAIDO = lutador([
  '.kk..........', '.kHk.........', '.kHHk........', '.kHHHk.kkkkkk', '..kHHHkBBbbBB', '...kHHkbBBBBb', '....kkkbbbbbb', '..kkkkbbbbbbb', '..kbbkbbbbbbb', '...kkkbkkbbbb', '......kbbbbbb', '......kbbssss',
  '......kbsssss', '.......ksnsss', '.......ksssyy', '........kksyk', '...kkkkkkkkyy', '..kbbbbkBBBBB', '.kbbBbbbkBBBB', '.kbbbbkbbbbBB', '.kbbbkkbbBbbb', '.krrrkkbbbbBb', '.kbbbkkyyyyyy', '.kBBBkkllllly',
  '..kkkkkkkklll', '.kddkbbbbbkll', 'kddddkbbbbBkk', 'kkkkkkkkkkkk.',
], { b: '#8a402a', B: '#6e3024', H: '#f6edd4', s: '#b39f83', n: '#2c1e1b', y: '#e4b64c', r: '#b83f3f', l: '#892732', d: '#352723' })

/** Sprite de nocauteado dos que não são anões (os anões saem do próprio sprite de olhos fechados). */
export const CAIDOS: Partial<Record<string, Grid>> = { pip: HALFLING_CAIDO, sable: TABAXI_CAIDO, vex: CHANGELING_CAIDO, rhazek: DRACONATO_CAIDO, morgath: MINOTAURO_CAIDO }
/** Senta um anão: tira as canelas e põe as botas para os lados. `g` já recortado. */
export function derrubado(g: Grid): Grid {
  const corpo = g.slice(0, -3).map((l) => [null, null, null, ...l, null, null, null]), w = corpo[0].length, K = '#2c1e1b', B = '#4a3732'
  const pernas = ['..kkkkk', '.kBBBBk', '.kkkkkk'].map((m) => Array.from({ length: w }, (_, x) => { const c = m[x < w / 2 ? x : w - 1 - x]; return c === 'k' ? K : c === 'B' ? B : null }))
  return [...corpo, ...pernas.map((l, y) => l.map((c, x) => c ?? (y === 0 && x >= 5 && x < w - 5 ? B : null)))]
}
