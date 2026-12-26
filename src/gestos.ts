/** Gestos curtos no lugar de falas e números flutuantes: moeda jogada, caneca batida, aceno, brilho. */
export type TipoGesto = 'moeda' | 'bate' | 'brinde' | 'aceno' | 'susto' | 'impacto' | 'brilho' | 'fumaca' | 'riso' | 'livro'
export type Gesto = { tipo: TipoGesto; x: number; y: number; t: number; ate?: [number, number]; cor?: string }
export const DURA_GESTO: Record<TipoGesto, number> = { moeda: 0.8, bate: 0.9, brinde: 0.9, aceno: 0.8, susto: 0.8, impacto: 0.5, brilho: 0.7, fumaca: 1, riso: 0.8, livro: 1.2 }

type Ret = (cor: string, x: number, y: number, w: number, h: number) => void
const SOMBRA = '#1b1410'

/** Onde está a moeda no instante `f` (0 a 1): sai de (x, y), faz um arco e cai em `ate` (sem ele, cai onde saiu). */
export function arco(x: number, y: number, f: number, ate: [number, number] = [x, y]): [number, number] {
  return [x + (ate[0] - x) * f, y + (ate[1] - y) * f - Math.sin(Math.PI * f) * 14]
}

function caneca(rect: Ret, x: number, y: number) {
  rect(SOMBRA, x - 1, y - 1, 7, 9)
  rect('#a06a36', x, y + 1, 5, 6)
  rect('#f4ecd8', x, y, 5, 2) // espuma
  rect(SOMBRA, x + 6, y + 2, 2, 4)
  rect('#8c5a2c', x + 5, y + 3, 2, 2)
}

/** `t` negativo: o gesto ainda não começou (moedas em fila). */
export function desenhaGesto(rect: Ret, g: Gesto) {
  if (g.t < 0) return
  const f = Math.min(1, g.t / DURA_GESTO[g.tipo]), x = Math.round(g.x), y = Math.round(g.y), passo = Math.floor(g.t * 10)
  if (g.tipo === 'moeda') {
    const [mx, my] = arco(g.x, g.y, f, g.ate).map(Math.round), w = [5, 3, 1, 3][passo % 4], e = mx - (w >> 1) // gira
    rect(SOMBRA, e - 1, my - 1, w + 2, 7)
    rect('#e0a82a', e, my, w, 5)
    if (w > 1) rect(g.cor ?? '#fff0a0', e + 1, my + 1, 1, 3)
  } else if (g.tipo === 'bate') { // ergue, bate duas vezes e espirra
    const baixo = f > 0.2 && f < 0.4 || f > 0.6, topo = y + (baixo ? 0 : -7)
    caneca(rect, x + 6, topo)
    if (!baixo) return
    for (const [dx, dy] of [[2, 7], [13, 7], [3, 3], [15, 3]]) rect('#fff0a0', x + dx, y + dy, 2, 1)
    rect(SOMBRA, x + 3, y + 9, 13, 1)
  } else if (g.tipo === 'brinde') {
    const topo = y - Math.round(Math.sin(Math.PI * f) * 6)
    caneca(rect, x + 6, topo)
    if (f > 0.3 && f < 0.7) for (const dx of [6, 9, 12]) rect('#fff0a0', x + dx, topo - 4, 1, 2)
  } else if (g.tipo === 'aceno') { // a mão erguida balança
    const mx = x + 7 + (passo % 2)
    rect(SOMBRA, mx - 1, y - 1, 6, 8)
    rect('#e8b088', mx, y + 2, 4, 4)
    for (const dx of [0, 2]) rect('#e8b088', mx + dx, y, 1, 2)
    rect('#f4ecd8', mx + 6, y + (passo % 2), 1, 3)
  } else if (g.tipo === 'susto') { // gota de suor escorrendo
    const dy = y + Math.round(f * 5)
    rect(SOMBRA, x + 5, dy - 1, 5, 7)
    rect('#a8e6ff', x + 7, dy, 1, 2)
    rect('#5ce6e6', x + 6, dy + 2, 3, 3)
  } else if (g.tipo === 'impacto') {
    const r = 3 + Math.round(f * 7)
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      const d = dx && dy ? r * 0.7 : r
      rect(SOMBRA, x + Math.round(dx * d) - 1, y + Math.round(dy * d) - 1, 4, 4)
      rect(g.cor ?? '#fff0a0', x + Math.round(dx * d), y + Math.round(dy * d), 2, 2)
    }
  } else if (g.tipo === 'brilho') {
    for (const [dx, dy, atraso] of [[-7, 2, 0], [6, -3, 1], [1, 6, 2]]) {
      const b = (passo + atraso) % 3
      rect(g.cor ?? '#d8f4ff', x + dx - b, y + dy, 2 * b + 1, 1)
      rect(g.cor ?? '#d8f4ff', x + dx, y + dy - b, 1, 2 * b + 1)
    }
  } else if (g.tipo === 'fumaca') {
    for (let k = 0; k < 3; k++) {
      const p = (f + k / 3) % 1, lado = 2 + Math.round(p * 3)
      rect(g.cor ?? '#c8b89e', x - 6 + k * 5 + (passo % 2), y - Math.round(p * 14), lado, lado)
    }
  } else if (g.tipo === 'riso') { // risquinhos de gargalhada dos dois lados
    const d = passo % 2
    for (const lado of [-1, 1]) for (const dy of [0, 4]) rect('#ffd23b', x + lado * (8 + d) - 1, y + dy - d, 3, 1)
  } else { // livro aberto que sobe
    const topo = y - Math.round(f * 8)
    rect(SOMBRA, x - 6, topo - 1, 13, 8)
    rect('#f4ecd8', x - 5, topo, 5, 6)
    rect('#f4ecd8', x + 1, topo, 5, 6)
    for (const dy of [1, 3]) rect('#6a5a4a', x - 4, topo + dy, 3, 1), rect('#6a5a4a', x + 2, topo + dy, 3, 1)
  }
}
