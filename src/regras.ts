// Regras puras da taverna: o que cozinha, quanto custa e como a fama puxa clientes.

export type Receita = { id: string; nome: string; icone: string; onde: 'forno' | 'barril'; custo: number; tempo: number; porcoes: number; preco: number; dia: number }

/** Tempo em segundos de jogo. Cada receita destrava num dia. */
export const RECEITAS: Receita[] = [
  { id: 'cerveja', nome: 'Ale', icone: 'B', onde: 'barril', custo: 5, tempo: 6, porcoes: 6, preco: 3, dia: 1 },
  { id: 'cogumelo', nome: 'Mushroom stew', icone: 'g', onde: 'forno', custo: 8, tempo: 10, porcoes: 8, preco: 4, dia: 1 },
  { id: 'torta', nome: 'Berry pie', icone: 'b', onde: 'forno', custo: 25, tempo: 25, porcoes: 10, preco: 7, dia: 2 },
  { id: 'hidromel', nome: 'Honey mead', icone: 'm', onde: 'barril', custo: 20, tempo: 20, porcoes: 8, preco: 7, dia: 3 },
  { id: 'maca', nome: 'Roast apple', icone: 'a', onde: 'forno', custo: 40, tempo: 40, porcoes: 12, preco: 10, dia: 4 },
  { id: 'ovos', nome: 'Scrambled eggs', icone: 'o', onde: 'forno', custo: 60, tempo: 50, porcoes: 14, preco: 13, dia: 6 },
]

/** `k` é a chave do prop na arte da taverna. `nivel` é a fama mínima: rústico, fino e real. */
export const DECOR = [
  { k: 'u', nome: 'Bush', preco: 30, fama: 2, nivel: 0 },
  { k: 'l', nome: 'Flowers', preco: 50, fama: 3, nivel: 0 },
  { k: 'H', nome: 'Shield', preco: 70, fama: 4, nivel: 0 },
  { k: 'X', nome: 'Axe rack', preco: 90, fama: 5, nivel: 0 },
  { k: 'E', nome: 'Bookshelf', preco: 120, fama: 6, nivel: 25 },
  { k: 'R', nome: 'Bottle shelf', preco: 160, fama: 8, nivel: 25 },
  { k: 'O', nome: 'Wine shelf', preco: 180, fama: 9, nivel: 25 },
  { k: 'q', nome: 'Gem display', preco: 250, fama: 12, nivel: 25 },
  { k: '`', nome: 'Stone statue', preco: 300, fama: 14, nivel: 50 },
  { k: '!', nome: 'Bard stage', preco: 400, fama: 18, nivel: 50 },
  { k: '^', nome: 'Golden statue', preco: 600, fama: 25, nivel: 50 },
]
export const NIVEIS: [number, string][] = [[0, 'Rustic'], [25, 'Fine'], [50, 'Royal']]

/** Anões famosos: pedem um prato certo, pagam o dobro e dão gorjeta tripla. */
export const VIPS = ['teclados', 'nobre', 'formigas', 'scarlett']
export const chanceVip = (fama: number) => Math.min(0.35, 0.08 + fama / 400)
export const PACIENCIA_VIP = 30

/** Hora do relógio da taverna: abre às 8, fecha às 22. */
export const hora = (relogio: number) => 8 + Math.min(1, relogio / DIA) * 14
/** Almoço e jantar: a taverna lota. */
export const pico = (h: number) => (h >= 12 && h < 13.5) || (h >= 18.5 && h < 20)

export const DIA = 120 // segundos de jogo por dia
export const PACIENCIA = 20 // quanto o cliente espera comida
export const COMER = 6
export const ESTRAGA = 45 // pronto e esquecido no fogo esse tempo, estraga

/** Decoração, cardápio variado e clientes felizes sobem; sujeira derruba. */
export function fama(o: { decor: number; variedade: number; sat: number; sujeira: number }) {
  return Math.max(0, Math.round(o.decor + 4 * o.variedade + o.sat - 4 * o.sujeira))
}

/** Segundos entre clientes: cai com a fama e com os dias. */
export const intervalo = (fama: number, dia: number, lotado = false) =>
  lotado ? Math.max(0.8, 9 / (1 + fama / 20 + (dia - 1) * 0.15) / 2.5) : Math.max(1.2, 9 / (1 + fama / 20 + (dia - 1) * 0.15))

/** Gorjeta além do pagamento: cresce com a fama. */
export const gorjeta = (preco: number, fama: number) => Math.max(1, Math.round(preco * (0.2 + fama / 150)))

/** Móveis vendidos separados. Fornos e barris encarecem a cada um. */
export const MOVEIS = [
  { tipo: 'mesa', nome: 'Table', base: 20, sobe: 0 },
  { tipo: 'cadeira', nome: 'Chair', base: 10, sobe: 0 },
  { tipo: 'balcao', nome: 'Counter (1 dish)', base: 25, sobe: 0 },
  { tipo: 'barril', nome: 'Barrel', base: 40, sobe: 40 },
  { tipo: 'forno', nome: 'Stove', base: 60, sobe: 60 },
] as const
export type Tipo = (typeof MOVEIS)[number]['tipo'] | 'decor'
/** Feira da rua: até as 11h os ingredientes saem 30% mais baratos. */
export const FEIRA_ATE = 11
export const custoCozinha = (custo: number, h: number) => (h < FEIRA_ATE ? Math.round(custo * 0.7) : custo)

/** Placa na frente da taverna: quanto mais bonita, mais fama. */
export const PLACAS = [
  { nome: 'Wooden board', fama: 0, preco: 0, cor: '#9c6a2f' },
  { nome: 'Painted sign', fama: 5, preco: 100, cor: '#b0302a' },
  { nome: 'Golden sign', fama: 12, preco: 300, cor: '#ffd23b' },
]

/** Quem passa na rua olha o cardápio da porta: cada prato diferente no balcão puxa mais gente. */
export const chanceEntrar = (pratos: number, chuva: boolean) => Math.min(0.8, 0.08 + 0.12 * pratos + (chuva ? 0.25 : 0))

/** Estrelas do dia (0 a 3): serviu alguém, quase ninguém saiu com fome, e serviu bastante para o dia. */
export function estrelas(o: { servidos: number; bravos: number }, dia: number) {
  if (!o.servidos) return 0
  return 1 + (o.bravos <= o.servidos / 10 ? 1 : 0) + (o.servidos >= 4 + dia * 2 ? 1 : 0)
}

/** Comida pronta na loja: mais cara que cozinhar, mas chega na hora. */
export const precoPronto = (r: Receita) => Math.round(r.custo * 1.5) + 5
export const precoMovel = (m: (typeof MOVEIS)[number], tem: number) => m.base + m.sobe * tem

type P = [number, number]
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]
/**
 * BFS numa grade de células CxC, 8 vizinhos sem cortar quina. A célula de destino conta como livre
 * (o destino é a cadeira, que é móvel). Devolve os centros das células e termina exatamente em `ate`.
 * Sem caminho, vai reto.
 */
export function caminho(livre: (cx: number, cy: number) => boolean, cols: number, rows: number, de: P, ate: P, C = 8): P[] {
  const cel = ([x, y]: P) => Math.min(cols - 1, Math.max(0, Math.floor(x / C))) + Math.min(rows - 1, Math.max(0, Math.floor(y / C))) * cols
  const a = cel(de), b = cel(ate)
  const ok = (cx: number, cy: number) => cx + cy * cols === b || livre(cx, cy)
  const veio = new Int32Array(cols * rows).fill(-1)
  veio[a] = a
  const fila = [a]
  for (let k = 0; k < fila.length && veio[b] < 0; k++) {
    const i = fila[k], x = i % cols, y = (i - x) / cols
    for (const [dx, dy] of DIRS) {
      const nx = x + dx, ny = y + dy, n = nx + ny * cols
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows || veio[n] >= 0 || !ok(nx, ny)) continue
      if (dx && dy && (!ok(x + dx, y) || !ok(x, y + dy))) continue
      veio[n] = i
      fila.push(n)
    }
  }
  if (veio[b] < 0) return [ate]
  const pts: P[] = []
  for (let i = veio[b]; i !== a; i = veio[i]) pts.unshift([(i % cols) * C + C / 2, Math.floor(i / cols) * C + C / 2])
  return [...pts, ate]
}
