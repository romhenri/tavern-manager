/** Gestos curtos no lugar de falas e números flutuantes: moeda jogada, caneca batida, aceno, brilho. */
export type TipoGesto = 'moeda' | 'bate' | 'brinde' | 'aceno' | 'susto' | 'impacto' | 'brilho' | 'fumaca' | 'riso' | 'livro' | 'grupo' | 'item'
export type Gesto = { tipo: TipoGesto; x: number; y: number; t: number; ate?: [number, number]; cor?: string; n?: number; segue?: { x: number; y: number }; icone?: (string | null)[][] } // segue: o gesto anda junto, acima da cabeça de quem é
export const DURA_GESTO: Record<TipoGesto, number> = { moeda: 0.8, bate: 0.9, brinde: 0.9, aceno: 0.8, susto: 0.8, impacto: 0.5, brilho: 0.7, fumaca: 1, riso: 0.8, livro: 1.2, grupo: 2.5, item: 2 }

type Ret = (cor: string, x: number, y: number, w: number, h: number) => void
const SOMBRA = '#2c1e1b'

/** Onde está a moeda no instante `f` (0 a 1): sai de (x, y), faz um arco e cai em `ate` (sem ele, cai onde saiu). */
export function arco(x: number, y: number, f: number, ate: [number, number] = [x, y]): [number, number] {
  return [x + (ate[0] - x) * f, y + (ate[1] - y) * f - Math.sin(Math.PI * f) * 14]
}

// k contorno, h elmo, s pele, e olho, b barba
const ANAO = ['..kkkkk..', '.khhhhhk.', 'khhhhhhhk', 'kssssssk.', 'ksessesk.', 'kbsssssbk', 'kbbbbbbbk', '.kbbbbbk.', '..kbbbk..']
const TINTA: Record<string, string> = { k: SOMBRA, h: '#8aaeba', s: '#ecc29f', e: SOMBRA, b: '#c2874b' }
const DIGITOS = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001001001001', '111101111101111', '111101111001111']

/** Balão de chegada: cabeça de anão e quantos são. */
function chegada(rect: Ret, x: number, y: number, n: number) {
  const num = String(n), w = 14 + num.length * 4, e = x - (w >> 1)
  rect(SOMBRA, e, y - 13, w, 13)
  rect('#fdf5dc', e + 1, y - 12, w - 2, 11)
  rect('#fdf5dc', x - 1, y - 1, 2, 2)
  ANAO.forEach((l, j) => [...l].forEach((ch, i) => ch !== '.' && rect(TINTA[ch], e + 2 + i, y - 11 + j, 1, 1)))
  ;[...num].forEach((d, k) => [...DIGITOS[+d]].forEach((v, i) => v === '1' && rect(SOMBRA, e + 12 + k * 4 + (i % 3), y - 9 + Math.floor(i / 3), 1, 1)))
}

function caneca(rect: Ret, x: number, y: number) {
  rect(SOMBRA, x - 1, y - 1, 7, 9)
  rect('#c2874b', x, y + 1, 5, 6)
  rect('#fdf5dc', x, y, 5, 2) // espuma
  rect(SOMBRA, x + 6, y + 2, 2, 4)
  rect('#ae7740', x + 5, y + 3, 2, 2)
}

/** `t` negativo: o gesto ainda não começou (moedas em fila). */
export function desenhaGesto(rect: Ret, g: Gesto) {
  if (g.t < 0 || g.tipo === 'item') return // 'item' é o balão do main.ts
  const f = Math.min(1, g.t / DURA_GESTO[g.tipo]), x = Math.round(g.segue?.x ?? g.x), y = Math.round(g.segue ? g.segue.y + g.y : g.y), // com `segue`, g.y é a altura acima dele
    passo = Math.floor(g.t * 10)
  if (g.tipo === 'grupo') chegada(rect, x, y - (passo < 2 ? passo : 2), g.n ?? 2) // dá um pulinho ao surgir
  else if (g.tipo === 'moeda') {
    const [mx, my] = arco(g.x, g.y, f, g.ate).map(Math.round), w = [5, 3, 1, 3][passo % 4], e = mx - (w >> 1) // gira
    rect(SOMBRA, e - 1, my - 1, w + 2, 7)
    rect('#e4b64c', e, my, w, 5)
    if (w > 1) rect(g.cor ?? '#f6da89', e + 1, my + 1, 1, 3)
  } else if (g.tipo === 'bate') { // ergue, bate duas vezes e espirra
    const baixo = f > 0.2 && f < 0.4 || f > 0.6, topo = y + (baixo ? 0 : -7)
    caneca(rect, x + 6, topo)
    if (!baixo) return
    for (const [dx, dy] of [[2, 7], [13, 7], [3, 3], [15, 3]]) rect('#f6da89', x + dx, y + dy, 2, 1)
    rect(SOMBRA, x + 3, y + 9, 13, 1)
  } else if (g.tipo === 'brinde') {
    const topo = y - Math.round(Math.sin(Math.PI * f) * 6)
    caneca(rect, x + 6, topo)
    if (f > 0.3 && f < 0.7) for (const dx of [6, 9, 12]) rect('#f6da89', x + dx, topo - 4, 1, 2)
  } else if (g.tipo === 'aceno') { // a mão erguida balança
    const mx = x + 7 + (passo % 2)
    rect(SOMBRA, mx - 1, y - 1, 6, 8)
    rect('#ecc29f', mx, y + 2, 4, 4)
    for (const dx of [0, 2]) rect('#ecc29f', mx + dx, y, 1, 2)
    rect('#fdf5dc', mx + 6, y + (passo % 2), 1, 3)
  } else if (g.tipo === 'susto') { // gota de suor escorrendo
    const dy = y + Math.round(f * 5)
    rect(SOMBRA, x + 5, dy - 1, 5, 7)
    rect('#8aaebb', x + 7, dy, 1, 2)
    rect('#8aaeba', x + 6, dy + 2, 3, 3)
  } else if (g.tipo === 'impacto') {
    const r = 3 + Math.round(f * 7)
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      const d = dx && dy ? r * 0.7 : r
      rect(SOMBRA, x + Math.round(dx * d) - 1, y + Math.round(dy * d) - 1, 4, 4)
      rect(g.cor ?? '#f6da89', x + Math.round(dx * d), y + Math.round(dy * d), 2, 2)
    }
  } else if (g.tipo === 'brilho') {
    for (const [dx, dy, atraso] of [[-7, 2, 0], [6, -3, 1], [1, 6, 2]]) {
      const b = (passo + atraso) % 3
      rect(g.cor ?? '#fcf3db', x + dx - b, y + dy, 2 * b + 1, 1)
      rect(g.cor ?? '#fcf3db', x + dx, y + dy - b, 1, 2 * b + 1)
    }
  } else if (g.tipo === 'fumaca') {
    for (let k = 0; k < 3; k++) {
      const p = (f + k / 3) % 1, lado = 2 + Math.round(p * 3)
      rect(g.cor ?? '#b9a689', x - 6 + k * 5 + (passo % 2), y - Math.round(p * 14), lado, lado)
    }
  } else if (g.tipo === 'riso') { // risquinhos de gargalhada dos dois lados
    const d = passo % 2
    for (const lado of [-1, 1]) for (const dy of [0, 4]) rect('#e5b74b', x + lado * (8 + d) - 1, y + dy - d, 3, 1)
  } else { // livro aberto que sobe
    const topo = y - Math.round(f * 8)
    rect(SOMBRA, x - 6, topo - 1, 13, 8)
    rect('#fdf5dc', x - 5, topo, 5, 6)
    rect('#fdf5dc', x + 1, topo, 5, 6)
    for (const dy of [1, 3]) rect('#927a62', x - 4, topo + dy, 3, 1), rect('#927a62', x + 2, topo + dy, 3, 1)
  }
}
