// Móveis da taverna desenhados aqui (vistos de cima), usados pelo jogo e pelo guia.
import { compose } from './sprites.ts'

/** Uma madeira só para mesa, cadeira, balcão e porta, num tom perto do piso (#6a4018). */
export const MADEIRA = { n: '#7a4c22', N: '#8c5a2c', d: '#5a3616', L: '#a06a36' }
/** Balcão liso, sem canecos nem taças: só o prato que estiver em cima. */
export const BALCAO_G = compose([['................', '................', 'kkkkkkkkkkkkkkkk', 'kLLLLLLLLLLLLLLk', 'kNNNNNNNNNNNNNNk', 'kNNnNNNNNNNNnNNk', 'kNNNNNNNNNNNNNNk', 'kNNNNNNnNNNNNNNk', 'kNNNNNNNNNNNNNNk', 'kNnNNNNNNNNNNNNk', 'kddddddddddddddk', 'knnnnnnnnnnnnnnk', 'knnNnnnnnnnnNnnk', 'kkkkkkkkkkkkkkkk', '................', '................']], MADEIRA) // visto de cima: tampo grande, frente curta
/** Mesa vista de cima: tampo de tábuas quase do tamanho do tile, emendas escuras e as pernas aparecendo embaixo. */
export const MESA_G = compose([[
  '................', '.kkkkkkkkkkkkkk.', 'kLLLLLLLLLLLLLLk', 'kNNNNNNNNNNNNNNk',
  'kNNnNNNNNNNNNNNk', 'kddddddddddddddk', 'kNNNNNNNnNNNNNNk', 'kNNNNNNNNNNNNNNk',
  'kNNNNnNNNNNNNNNk', 'kddddddddddddddk', 'kNNNNNNNNNNNNnNk', 'kNNNNNNNNNNNNNNk',
  'kNnNNNNNNNNNNNNk', 'kddddddddddddddk', '.kkkkkkkkkkkkkk.', '.kdk........kdk.',
]], MADEIRA)
/** Cadeira vista de cima: assento quadrado, encosto escuro à esquerda (olha para a direita; espelha quando a mesa fica à esquerda). */
export const CADEIRA_G = compose([['................', '................', '................', '...kkkkkkkkkk...', '...kdkLLLLLLk...', '...kdkNNNNNNk...', '...kdkNnNNNNk...', '...kdkNNNNNNk...', '...kdkNNNNnNk...', '...kdkNNNNNNk...', '...kdknnnnnnk...', '...kkkkkkkkkk...', '...kdk....kdk...', '...kkk....kkk...', '................', '................']], MADEIRA)
/** Mesa redonda vista de cima, com o pé central aparecendo embaixo. */
export const MESA_REDONDA_G = compose([['................', '.....kkkkkk.....', '...kkLLLLLLkk...', '..kLLNNNNNNNNk..', '.kLNNNNnNNNNNNk.', '.kNNNNNNNNNNNNk.', 'kLNNNNNNNNNnNNNk', 'kNNNnNNNNNNNNNNk', 'kNNNNNNNNNNNNNNk', 'kNNNNNNNNnNNNNNk', '.kNNNNNNNNNNNNk.', '.kdNNNNNNNNNNdk.', '..kddNNNNNNddk..', '...kkddddddkk...', '.....kkkkkk.....', '.......kk.......']], MADEIRA)
