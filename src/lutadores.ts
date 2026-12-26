// Lutadores da arena: raças que não existem entre os fregueses. Cada um tem a sua altura: 1 tile são 16 px.
import type { Grid } from './sprites.ts'

/** Metade esquerda em linhas, espelhada; `extra` pinta por cima dos dois lados (o rabo sai de um só). '.' é transparente. */
function lutador(metade: string[], pal: Record<string, string>, extra: Record<number, [number, string]> = {}): Grid {
  const cor = (c: string) => (c === '.' ? null : (pal[c] ?? '#1b1410'))
  const g: Grid = metade.map((r) => [...r, ...[...r].reverse()].map(cor))
  for (const [y, [x, cores]] of Object.entries(extra)) [...cores].forEach((c, k) => { if (c !== '.') g[Number(y)][x + k] = cor(c) })
  return g
}

/** Halfling: baixinho (13 px), cachos ruivos, colete verde e os pés descalços. */
export const HALFLING_G = lutador([
  '.....k.k', '...kkhkh', '..khhHhh', '..khhhss', '..kssess', '..ksssss', '...kssmm',
  '..kkkwww', '.ksgkgww', '.kskggGw', '..kklllk', '..kssskk', '..kkkkk.',
], { h: '#b8622a', H: '#e08a42', s: '#f0c8a0', e: '#1b1410', m: '#b0503a', w: '#f4ecd8', g: '#3f7d3a', G: '#ffd23b', l: '#6a4a2a' })

/** Tabaxi: gente-gato (21 px), pelo de onça, orelhas em pé, faixa vermelha e rabo. */
export const TABAXI_G = lutador([
  '...k......', '...kok....', '...koikkkk', '...koooooO', '...kOooooo', '...koegooo', '...kooooww', '....kowwwp', '.....kkwww',
  '....kkkkkk', '...kocccco', '..kokkccco', '..kOkkoooo', '..kokkrrrr', '..kokkcccc', '..kwkkcccc', '...k.kookk', '.....kOok.', '.....kook.', '....kwwwk.', '....kkkkk.',
], { o: '#e09a3c', O: '#7a4418', i: '#f0b8a0', e: '#8aff5a', g: '#1b1410', w: '#fbeed0', p: '#c8506a', c: '#5a3a6a', r: '#c03a30' }, {
  8: [17, 'kk'], 9: [16, 'kook'], 10: [17, 'kok'], 11: [17, 'kOk'], 12: [17, 'kok'], 13: [16, 'kOk'], 14: [16, 'kok'], 15: [15, 'kook'], 16: [14, 'kok'],
})

/** Changeling: 1,5 tile, esguio e pálido, cabelo branco, olhos sem pupila e manto roxo. */
export const CHANGELING_G = lutador([
  '.....kkk', '....khhh', '...khhhh', '...khhhH', '...khpph', '...khewp', '...khppp', '...khppP', '...kHkpp', '..kkHkkP',
  '.kcckckp', '.kccccCk', '.kcckccC', '.kckkccC', '.kckkccc', '.kckkyyy', '.kpkkccc', '..kkcccC', '...kcccC', '...kccCk', '...kcck.', '...kddk.', '..kdddk.', '..kkkkk.',
], { h: '#f4f4ff', H: '#c0c4dc', p: '#cfc8dc', P: '#a098b8', e: '#b060ff', w: '#ffffff', c: '#4a3570', C: '#6f55a0', y: '#d8a83c', d: '#2a2038' })

/** Draconato: 1,5 tile, escamas cor de bronze, chifres para trás, focinho, peitoral de aço e rabo. */
export const DRACONATO_G = lutador([
  '...kk......', '...kHk..kkk', '....kHkkrrr', '....kHkrrrR', '.....kkrrrr', '.....krkkrr', '.....kreyrr', '.....krrrrr', '......krrRR', '......krnRR', '......kRRRR', '...kkkkkwkw',
  '..kmMmkkbbb', '.kmMmmkmbbb', '.kkkkkmmmbb', '.krrkkmMmmm', '.krRkkmmmmm', '.krrkkyyyyy', '.kRRkkllkll', '.kwwk.kllkl', '..kk..krrkk', '......krRk.', '.....kRRRk.', '.....kwkwk.',
], { r: '#b8482a', R: '#d8733a', b: '#f0c070', H: '#e8dcc0', e: '#ffe14a', y: '#d8a83c', n: '#4a1a10', w: '#f4ecd8', m: '#7a7f8a', M: '#c4ccd8', l: '#5a3a22' }, {
  17: [19, 'kk'], 18: [18, 'krrk'], 19: [17, 'krRk'], 20: [15, 'krrRk'], 21: [15, 'kRRk'], 22: [15, 'kkk'],
})

/** Minotauro: 2 tiles, chifres enormes, argola no focinho, peito peludo e cascos. */
export const MINOTAURO_G = lutador([
  '.kk..........', '.kHk.........', '.kHHk........', '.kHHHk.kkkkkk', '..kHHHkBBbbBB', '...kHHkbBBBBb', '....kkkbbbbbb', '..kkkkbbbbbbb', '..kbbkbkkbbbb', '...kkkbeebbbb', '......kbbbbbb', '......kbbssss',
  '......kbsssss', '.......ksnsss', '.......ksssyy', '........kksyk', '...kkkkkkkkyy', '..kbbbbkBBBBB', '.kbbBbbbkBBBB', '.kbbbbkbbbbBB', '.kbbbkkbbBbbb', '.krrrkkbbbbBb', '.kbbbkkbbbBBb', '.kbbbkkyyyyyy', '.kBBBkkllllly', '..kkk.kllkllk', '......kllkllk', '......kbbbkk.', '......kbBbk..', '......kbbbk..', '.....kddddk..', '.....kkkkkk..',
], { b: '#7a4a2a', B: '#5a3218', H: '#efe4c8', e: '#ff5a2a', s: '#c89a78', n: '#1b1410', y: '#e0a82a', r: '#a83232', l: '#8a2a2a', d: '#2a1e16' })
