// Móveis da taverna desenhados aqui (vistos de cima), usados pelo jogo e pelo guia.
import { compose } from './sprites.ts'

/** Uma madeira só para mesa, cadeira, balcão e porta, num tom perto do piso (#6a4018). */
export const MADEIRA = { n: '#7a4c22', N: '#8c5a2c', d: '#5a3616', L: '#a06a36' }
/** Balcão de servir: frente com corrimão de latão, para não confundir com mesa nem bar. */
const BALCAO_LINHAS = ['................', '................', 'kkkkkkkkkkkkkkkk', 'kLLLLLLLLLLLLLLk', 'kNNNNNNNNNNNNNNk', 'kNNnNNNNNNNNnNNk', 'kNNNNNNNNNNNNNNk', 'kNNNNNNnNNNNNNNk', 'kNNNNNNNNNNNNNNk', 'kNnNNNNNNNNNNNNk', 'kddddddddddddddk', 'kynnynnnnnnynnyk', 'kYYYYYYYYYYYYYYk', 'kkkkkkkkkkkkkkkk', '................', '................'] // visto de cima: tampo grande, frente curta com corrimão
const COR_BALCAO = { ...MADEIRA, Y: '#b8903c', y: '#7a5a24' } // latão fosco: só o corrimão da frente marca o balcão
export const BALCAO_G = compose([BALCAO_LINHAS], COR_BALCAO)
/** Balcão com outro colado à direita: sem a linha da direita, para os dois dividirem uma linha só (a do vizinho). */
export const BALCAO_EMENDADO_G = compose([BALCAO_LINHAS.map((r) => (/^k+$/.test(r) || r[0] === '.' ? r : r.slice(0, 15) + r[14]))], COR_BALCAO)
/** Mesa vista de cima: tampo de tábuas quase do tamanho do tile, emendas escuras e as pernas aparecendo embaixo. */
export const MESA_G = compose([[
  '................', '.kkkkkkkkkkkkkk.', 'kLLLLLLLLLLLLLLk', 'kNNNNNNNNNNNNNNk',
  'kNNnNNNNNNNNNNNk', 'kddddddddddddddk', 'kNNNNNNNnNNNNNNk', 'kNNNNNNNNNNNNNNk',
  'kNNNNnNNNNNNNNNk', 'kddddddddddddddk', 'kNNNNNNNNNNNNnNk', 'kNNNNNNNNNNNNNNk',
  'kNnNNNNNNNNNNNNk', 'kddddddddddddddk', '.kkkkkkkkkkkkkk.', '.kdk........kdk.',
]], MADEIRA)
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
/** Cadeira vista de cima: assento quadrado, encosto escuro à esquerda (olha para a direita; espelha quando a mesa fica à esquerda). */
export const CADEIRA_G = compose([['................', '................', '................', '...kkkkkkkkkk...', '...kdkLLLLLLk...', '...kdkNNNNNNk...', '...kdkNnNNNNk...', '...kdkNNNNNNk...', '...kdkNNNNnNk...', '...kdkNNNNNNk...', '...kdknnnnnnk...', '...kkkkkkkkkk...', '...kdk....kdk...', '...kkk....kkk...', '................', '................']], MADEIRA)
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
export const CURSOR_G = compose([['k...............', 'kk..............', 'kwk.............', 'kwwk............', 'kwwwk...........', 'kwwwwk..........', 'kwwwwwk.........', 'kwwwwwwk........', 'kwwwwkkkk.......', 'kwkwwk..........', 'kk.kwwk.........', 'k..kwwk.........', '....kwwk........', '....kwwk........', '.....kk.........', '................']], { w: '#f4ecd8' })
