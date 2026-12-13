// Regras puras da taverna: o que cozinha, quanto custa e como a fama puxa clientes.

export type Receita = { id: string; nome: string; icone: string; onde: 'forno' | 'barril'; custo: number; tempo: number; porcoes: number; preco: number; dia: number; alcool?: true; fornalha?: true } // fornalha: só sai da fornalha (dia 15)

/** Tempo em segundos de jogo. Cada receita destrava num dia. */
export const RECEITAS: Receita[] = [
  { id: 'maca-crua', nome: 'Apple', icone: 'a', onde: 'forno', custo: 2, tempo: 4, porcoes: 6, preco: 3, dia: 1 }, // a mais barata
  { id: 'cerveja', nome: 'Ale', icone: 'B', onde: 'barril', custo: 5, tempo: 6, porcoes: 6, preco: 4, dia: 1, alcool: true },
  { id: 'cogumelo', nome: 'Mushroom stew', icone: 'g', onde: 'forno', custo: 8, tempo: 10, porcoes: 8, preco: 5, dia: 1 },
  { id: 'torta', nome: 'Berry pie', icone: 'b', onde: 'forno', custo: 25, tempo: 25, porcoes: 10, preco: 7, dia: 2 },
  { id: 'hidromel', nome: 'Honey mead', icone: 'm', onde: 'barril', custo: 20, tempo: 20, porcoes: 8, preco: 7, dia: 3, alcool: true },
  { id: 'maca', nome: 'Roast apple', icone: 'a', onde: 'forno', custo: 40, tempo: 40, porcoes: 12, preco: 10, dia: 4 },
  { id: 'nozes', nome: 'Coal-roasted nuts', icone: 'z', onde: 'forno', custo: 30, tempo: 30, porcoes: 10, preco: 8, dia: 5 },
  { id: 'cerveja-preta', nome: 'Dwarven stout', icone: 'S', onde: 'barril', custo: 35, tempo: 35, porcoes: 10, preco: 10, dia: 5, alcool: true },
  { id: 'ovos', nome: 'Scrambled eggs', icone: 'o', onde: 'forno', custo: 60, tempo: 50, porcoes: 14, preco: 13, dia: 6 },
  { id: 'pera', nome: 'Baked pear', icone: 'P', onde: 'forno', custo: 45, tempo: 35, porcoes: 12, preco: 11, dia: 7 },
  { id: 'suco', nome: 'Berry juice', icone: 'J', onde: 'barril', custo: 30, tempo: 25, porcoes: 10, preco: 9, dia: 7 }, // bebida sem álcool: conta como comida
  { id: 'ensopado-amanita', nome: 'Amanita stew', icone: 'e', onde: 'forno', custo: 80, tempo: 60, porcoes: 14, preco: 15, dia: 8 },
  { id: 'pao-cevada', nome: 'Black barley bread', icone: 'c', onde: 'forno', custo: 100, tempo: 70, porcoes: 16, preco: 17, dia: 9 },
  // pratos da fornalha (dia 15): só se cozinham lá, levam preparo e rendem bem mais por porção do que comprar pronto
  { id: 'bolo', nome: 'Honey cake', icone: 'L', onde: 'forno', custo: 120, tempo: 60, porcoes: 12, preco: 26, dia: 15, fornalha: true },
  { id: 'macarrao', nome: 'Mushroom pasta', icone: 'N', onde: 'forno', custo: 100, tempo: 50, porcoes: 12, preco: 22, dia: 15, fornalha: true },
  { id: 'assado', nome: 'Roast boar', icone: 'Q', onde: 'forno', custo: 160, tempo: 80, porcoes: 14, preco: 30, dia: 15, fornalha: true },
]

/** Barraca da rua: garantida no dia 7, depois aparece 1 dia em 5, sempre com uma especial. */
export const BARRACA_DESDE = 7
export const temBarraca = (dia: number, sorte = Math.random()) => dia === BARRACA_DESDE || (dia > BARRACA_DESDE && sorte < 0.2)
/** Especiais da barraca: só se compram prontas, e cada uma atrai o seu VIP (do dia 8 em diante). */
export const ESPECIAIS: (Receita & { vip: string })[] = [
  { id: 'bolo-carvao', nome: 'Coal cake', icone: 'k', onde: 'forno', custo: 40, tempo: 0, porcoes: 6, preco: 12, dia: BARRACA_DESDE, vip: 'teclados' },
  { id: 'cha-lirio', nome: 'Star-lily tea', icone: 'R', onde: 'barril', custo: 40, tempo: 0, porcoes: 6, preco: 12, dia: BARRACA_DESDE, vip: 'nobre' },
  { id: 'cha-violeta', nome: 'Violet tea', icone: 'r', onde: 'barril', custo: 40, tempo: 0, porcoes: 6, preco: 12, dia: BARRACA_DESDE, vip: 'scarlett' },
  { id: 'bactris', nome: 'Bactris fruit', icone: 't', onde: 'forno', custo: 40, tempo: 0, porcoes: 6, preco: 12, dia: BARRACA_DESDE, vip: 'formigas' },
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
export const VIP_DESDE = 8
export const chanceVip = (fama: number, dia: number) => dia < VIP_DESDE ? 0 : Math.min(0.35, 0.08 + fama / 400)
export const PACIENCIA_VIP = 30
/** Quem chega e vê FILA_CHEIA ou mais anões esperando em pé pode desistir na hora, sem esperar a barra acabar. */
export const FILA_CHEIA = 3
export const FILA_DESDE = 11
/** Do dia FILA_DESDE: 40% com FILA_CHEIA em pé, +15% por anão a mais, até 90%. */
/** Do dia LOTACAO_DESDE, quem passa da porta conta a gente lá dentro: se não cabe nas cadeiras liberadas mais uma fila curta, vai embora na hora. */
export const LOTACAO_DESDE = 10
export const lotado = (pessoas: number, assentos: number, dia: number) => dia >= LOTACAO_DESDE && pessoas >= assentos + FILA_CHEIA
/** Do dia GORJETA_ALHEIA_DESDE, 1 em 3 fregueses senta onde ficou uma gorjeta (sem louça) e embolsa ela. */
export const GORJETA_ALHEIA_DESDE = 11
export const CHANCE_PEGA_GORJETA = 1 / 3
/** Do dia BANCO_DESDE, cadeira sem mesa vira banco de espera: sentado, a paciência dura o dobro. */
export const BANCO_DESDE = 12
export const PACIENCIA_BANCO = 2
export const chanceDesistir = (emPe: number, dia = FILA_DESDE) => dia < FILA_DESDE || emPe < FILA_CHEIA ? 0 : Math.min(0.9, 0.4 + 0.15 * (emPe - FILA_CHEIA))

/** Hora do relógio da taverna: abre às 8, fecha às 22. */
export const hora = (relogio: number) => 8 + Math.min(1, relogio / DIA) * 14

export const DIA = 120 // segundos de jogo por dia
export const PACIENCIA = 20 // quanto o cliente espera comida
export const COMER = 6
export const ESTRAGA = 45 // pronto e esquecido no fogo esse tempo, estraga

/** Decoração, cardápio variado e clientes felizes sobem; sujeira derruba. */
export function fama(o: { decor: number; variedade: number; sat: number; sujeira: number }) {
  return Math.max(0, Math.round(o.decor + 4 * o.variedade + o.sat - 4 * o.sujeira))
}

/** Segundos entre clientes: cai com a fama e com os dias. */
export const intervalo = (fama: number, dia: number) => Math.max(dia <= 4 ? 8 : 1.2, 9 / (1 + fama / 20 + (dia - 1) * 0.15))

/** Móveis vendidos separados. Fornos e barris encarecem a cada um. */
export const MOVEIS = [
  { tipo: 'mesa', nome: 'Table', base: 20, sobe: 0 },
  { tipo: 'cadeira', nome: 'Chair', base: 10, sobe: 0 },
  { tipo: 'balcao', nome: 'Counter (1 dish)', base: 25, sobe: 0 },
  { tipo: 'barril', nome: 'Barrel', base: 40, sobe: 40 },
  { tipo: 'forno', nome: 'Stove', base: 60, sobe: 60 },
  { tipo: 'alquimia', nome: 'Alchemy table', base: 80, sobe: 40 }, // faz as bebidas, menos a cerveja
  { tipo: 'fornalha', nome: 'Furnace', base: 90, sobe: 45 }, // pratos complexos (dia 15), com preparo como a alquimia
  { tipo: 'lareira', nome: 'Fireplace', base: 70, sobe: 70 }, // dia 14: com ela, dia de neve não espanta a freguesia
  { tipo: 'palco', nome: 'Stage', base: 60, sobe: 0 }, // entretenimento (dia 16): o preço de cada palco está em PALCOS
] as const
/** Bebidas que saem da mesa de alquimia (levam o tempo da receita): todas menos a cerveja, que vem pronta da loja. */
/** Porções que cabem num balcão. */
export const MAX_BALCAO = 24
export const ALQUIMIA_DESDE = 13
/** Dias de neve: do dia NEVE_DESDE, 1 dia em 4. Sem lareira, a freguesia cai muito (as chegadas demoram NEVE_SEM_LAREIRA vezes mais). */
export const NEVE_DESDE = 14
export const CHANCE_NEVE = 0.25
export const NEVE_SEM_LAREIRA = 3
/** Fornecedor (aba Supply da equipe): do dia ESTOQUE_DESDE. */
export const ESTOQUE_DESDE = 16
/** Fornalha e cozinheiro: do dia FORNALHA_DESDE. */
export const FORNALHA_DESDE = 15
/** Do dia EMPREGADOS_DESDE dá para contratar um ajudante para limpar o chão e outro para recolher gorjeta e louça. */
export const EMPREGADOS_DESDE = 14
export type Funcao = 'limpeza' | 'coleta' | 'cozinha' | 'estoque'
export type TipoEmpregado = 'goblin' | 'humano' | 'bom' | 'mestre'
/** salario: por dia, cobrado no fim do dia. coleta/limpeza: rapidez (1 = normal). rouba: parte da gorjeta que fica com ele. */
export const EMPREGADOS: Record<TipoEmpregado, { nome: string; salario: number; coleta: number; limpeza: number; cozinha: number; rouba: number }> = {
  goblin: { nome: 'Goblin', salario: 5, coleta: 2.2, limpeza: 1, cozinha: 0.7, rouba: 0.3 },
  humano: { nome: 'Human', salario: 10, coleta: 1, limpeza: 1, cozinha: 1, rouba: 0 },
  bom: { nome: 'Goodbro', salario: 25, coleta: 1.6, limpeza: 1.6, cozinha: 1.6, rouba: 0 },
  mestre: { nome: 'Foreman', salario: 14, coleta: 1, limpeza: 1, cozinha: 1, rouba: 0 }, // não é rápido: escolhe primeiro o serviço perto de quem está esperando
}
/** Do dia ENTRETENIMENTO_DESDE dá para construir palcos (um de cada) e contratar um artista para cada um. */
export const ENTRETENIMENTO_DESDE = 16
export type Palco = 'magia' | 'musica' | 'piadas'
export const PALCOS: { k: Palco; nome: string; preco: number }[] = [
  { k: 'magia', nome: 'Magic stage', preco: 60 },
  { k: 'musica', nome: 'Music stage', preco: 70 },
  { k: 'piadas', nome: 'Comedy stage', preco: 50 },
]
/** Diversão (soma da graça dos artistas, 0 a 9): chance de o anão comprar de novo depois de comer. No máximo 3 compras por visita. */
export const chanceRepetir = (diversao: number, rodada: number) => (rodada >= 2 ? 0 : Math.min(0.6, diversao * 0.07) / (rodada + 1))
/** Cada rodada a mais deixa gorjeta maior: +50% por rodada. */
export const gorjetaRodada = (valor: number, rodada: number) => Math.round(valor * (1 + 0.5 * rodada))
/** Do dia SOZINHO_DESDE, alguns fregueses vêm para ficar sozinhos: só sentam no bar, nunca em mesa. */
export const SOZINHO_DESDE = 13
export const CHANCE_SOZINHO = 0.25
/** Henridu leva este tempo misturando na mesa de alquimia antes de a bebida começar a fermentar. */
export const PREPARO = 4
export const daAlquimia = (r: Receita) => r.onde === 'barril' && r.id !== 'cerveja' && r.id !== 'hidromel' && r.tempo > 0 // cerveja e hidromel seguem prontos; chás da barraca (tempo 0) ficam de fora
export type Tipo = (typeof MOVEIS)[number]['tipo'] | 'decor'

/** Placa na frente da taverna: quanto mais bonita, mais fama. */
export const PLACAS = [
  { nome: 'Wooden board', fama: 0, preco: 0, cor: '#9c6a2f' },
  { nome: 'Painted sign', fama: 5, preco: 100, cor: '#b0302a' },
  { nome: 'Golden sign', fama: 12, preco: 300, cor: '#ffd23b' },
]

/** Quem passa na calçada entra com chance igual à fama: 40% de fama, 40% dos passantes entram. */
export const chanceEntrar = (fama: number) => Math.max(0, Math.min(100, fama)) / 100

/** Estrelas do dia (0 a 3): serviu alguém, quase ninguém saiu com fome, e serviu bastante para o dia. */
export function estrelas(o: { servidos: number; bravos: number }, dia: number) {
  if (!o.servidos) return 0
  return 1 + (o.bravos <= o.servidos / 10 ? 1 : 0) + (o.servidos >= 4 + dia * 2 ? 1 : 0)
}

/** Cada anão comum gosta de dois pratos: o primeiro em rodízio pelas receitas, o segundo meia lista adiante, então nunca repete. */
const BASE_GOSTOS = RECEITAS.filter((r) => !r.fornalha) // pratos da fornalha ficam de fora: os favoritos de quem já existe não mudam
export const gostos = (ids: string[]) => Object.fromEntries(ids.map((id, i) => [id, [BASE_GOSTOS[i % BASE_GOSTOS.length].id, BASE_GOSTOS[(i + Math.ceil(BASE_GOSTOS.length / 2)) % BASE_GOSTOS.length].id]]))
/** Limite diário cresce gradualmente após o tutorial e desaparece no dia 9. */
export const maxClientes = (dia: number) => dia === 1 ? 2 : dia <= 8 ? 4 + dia * 2 : Infinity

/** A limpeza de manchas é liberada neste dia. */
export const SUJEIRA_DESDE = 3
/** Chuva e pegadas de lama começam neste dia. */
export const CHUVA_DESDE = 6

/**
 * O salão é uma grade 3x3 de áreas (índice = linha * 3 + coluna). Começa só com as 4 do canto de cima à esquerda:
 *   U U L
 *   U U L
 *   L L L
 * A partir do dia EXPANSAO_DESDE dá para comprar as trancadas, em qualquer ordem: a primeira custa 50g e cada compra dobra o preço.
 */
export const SALAO: [number, number, number, number] = [176, 32, 464, 192]
export const AREAS_INICIAIS = [0, 1, 3, 4]
export const EXPANSAO_DESDE = 10
/** Preço da próxima área, dado quantas já foram compradas: 50, 100, 200, 400, 800. */
export const precoArea = (compradas: number) => 50 * 2 ** compradas
/** Área da grade onde cai o ponto (x, y); -1 fora do salão. */
export function areaEm(x: number, y: number) {
  const [x0, y0, x1, y1] = SALAO
  if (x < x0 || x >= x1 || y < y0 || y >= y1) return -1
  return Math.floor(((y - y0) / (y1 - y0)) * 3) * 3 + Math.floor(((x - x0) / (x1 - x0)) * 3)
}
/** Retângulo da área k em pixels: [x0, y0, x1, y1]. */
export function caixaArea(k: number): [number, number, number, number] {
  const [x0, y0, x1, y1] = SALAO, w = (x1 - x0) / 3, h = (y1 - y0) / 3
  return [x0 + (k % 3) * w, y0 + Math.floor(k / 3) * h, x0 + ((k % 3) + 1) * w, y0 + (Math.floor(k / 3) + 1) * h]
}

/** Experiência (0 a 5) de um anão, dada quando ele vai embora. Não servido: 0. Servido com tudo limpo: 3.
 * Do dia ESCOLHA_DESDE, ter escolha soma: 2 favoritos no balcão ao mesmo tempo +1, 3 ou mais +1,5. Poças e manchas tiram 1 (1-2) ou 2 (3+).
 * Se a paciência caiu abaixo de 75%, no máximo 2. Sujeira e espera contam pelo pior momento da visita. */
export const ESCOLHA_DESDE = 9
export const bonusEscolha = (opcoes: number) => (opcoes >= 3 ? 1.5 : opcoes >= 2 ? 1 : 0)
/** Do dia DECOR_DESDE a decoração faz mais que dar fama: melhora a visita e faz o anão comprar de novo. */
export const DECOR_DESDE = 15
/** Decoração (soma da fama dos enfeites): salão bonito deixa a visita melhor. */
export const bonusDecor = (decor: number) => (decor >= 40 ? 1 : decor >= 15 ? 0.5 : 0)
/** Decoração também anima: vale como graça extra no show (até 3, como um artista dos bons). */
export const gracaDecor = (decor: number) => Math.min(3, decor / 15)
export function exp(o: { servido: boolean; esperou: boolean; sujeira: number; opcoes: number; dia: number; decor?: number }) {
  if (!o.servido) return 0
  const n = 3 + (o.dia >= ESCOLHA_DESDE ? bonusEscolha(o.opcoes) : 0) + (o.dia >= DECOR_DESDE ? bonusDecor(o.decor ?? 0) : 0) - (o.sujeira >= 3 ? 2 : o.sujeira > 0 ? 1 : 0)
  return Math.max(0, Math.min(o.esperou ? 2 : 5, n))
}

/** Gorjeta só existe a partir deste dia. */
export const GORJETA_DESDE = 4
/** Experiência do cliente (0,25 a 1): cada sujeira à vista (mancha, pegada, mesa suja) tira um quarto. */
export const experiencia = (sujeira: number) => Math.max(0.25, 1 - 0.25 * sujeira)

/** Uma cadeira disponível ao fim da refeição dá um único bônus, antes do multiplicador VIP. */
export const BONUS_CADEIRA = 1
/** Grupos de 2 a 4 anões: do dia GRUPOS_DESDE, parte das chegadas. Só sentam juntos e, juntos, dão gorjeta maior. */
export const GRUPOS_DESDE = 12
export const CHANCE_GRUPO = 0.3
export const BONUS_GRUPO = 1.5
export function gorjeta(o: { dia: number; preco: number; fama: number; sujeira: number; cadeiraLivre: boolean; espera: number; publicoMisturado?: boolean; vip: boolean; grupo?: boolean }) {
  if (o.dia < GORJETA_DESDE) return 0
  const base = Math.round(o.preco * (0.2 + o.fama / 150))
  const valor = Math.max(1, Math.round(base * experiencia(o.sujeira)))
  return Math.max(1, Math.round((valor + (o.cadeiraLivre ? BONUS_CADEIRA : 0)) * Math.max(0, 1 - o.espera / (o.vip ? PACIENCIA_VIP : PACIENCIA)) * (o.dia >= PUBLICO_DESDE && o.publicoMisturado ? 0.5 : 1) * (o.grupo ? BONUS_GRUPO : 1))) * (o.vip ? 3 : 1)
}

/** Comida pronta na loja: mais cara que cozinhar, mas chega na hora. */
export const precoPronto = (r: Receita) => Math.round(r.custo * 1.5) + 5
/** Bar (mesa de balcão, sem cadeira do outro lado): mais barato que a mesa comum. */
export const PRECO_BAR = 14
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

/** Caminho só na horizontal e na vertical, com custo extra por curva: anda pelos catetos, em L, sem escadinha. */
export function caminhoReto(livre: (cx: number, cy: number) => boolean, cols: number, rows: number, de: P, ate: P, C = 8, VIRA = 4): P[] {
  const cel = ([x, y]: P) => Math.min(cols - 1, Math.max(0, Math.floor(x / C))) + Math.min(rows - 1, Math.max(0, Math.floor(y / C))) * cols
  const a = cel(de), b = cel(ate)
  const ok = (cx: number, cy: number) => cx + cy * cols === b || livre(cx, cy)
  const D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]]
  const custo = new Float64Array(cols * rows * 4).fill(Infinity), veio = new Int32Array(cols * rows * 4).fill(-1)
  const filas: number[][] = [] // fila por custo (custos inteiros pequenos)
  const poe = (st: number, c: number) => (filas[c] ??= []).push(st)
  for (let d = 0; d < 4; d++) custo[a * 4 + d] = 0, poe(a * 4 + d, 0)
  let fim = -1
  for (let c = 0; c < filas.length && fim < 0; c++) for (const st of filas[c] ?? []) {
    if (custo[st] !== c) continue
    const i = st >> 2, d = st & 3
    if (i === b) { fim = st; break }
    const x = i % cols, y = (i - x) / cols
    for (let nd = 0; nd < 4; nd++) {
      const nx = x + D4[nd][0], ny = y + D4[nd][1]
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows || !ok(nx, ny)) continue
      const ns = (nx + ny * cols) * 4 + nd, nc = c + 1 + (nd !== d && i !== a ? VIRA : 0)
      if (nc < custo[ns]) custo[ns] = nc, veio[ns] = st, poe(ns, nc)
    }
  }
  if (fim < 0) return [ate]
  const pts: P[] = []
  for (let st = veio[fim]; st >= 0 && st >> 2 !== a; st = veio[st]) pts.unshift([((st >> 2) % cols) * C + C / 2, Math.floor((st >> 2) / cols) * C + C / 2])
  return [...pts, ate]
}

/** A connected group of tables forms one social table. */
export const PUBLICO_DESDE = 5
/** Quem bebe álcool e quem não bebe: bebida sem álcool conta como comida. */
export type Publico = 'alcool' | 'food'
export const publicoDaReceita = (r: Receita): Publico => r.alcool ? 'alcool' : 'food'
export function mesasConectadas(mesas: { id: number; x: number; y: number }[], inicio: number): number[] {
  const grupo = new Set([inicio]), fila = [inicio]
  while (fila.length) {
    const id = fila.shift()!
    const atual = mesas.find((m) => m.id === id)
    if (!atual) continue
    for (const m of mesas) {
      const dx = Math.abs(m.x - atual.x), dy = Math.abs(m.y - atual.y)
      if (!grupo.has(m.id) && ((dx >= 15 && dx <= 20 && dy <= 4) || (dy >= 15 && dy <= 20 && dx <= 4))) {
        grupo.add(m.id)
        fila.push(m.id)
      }
    }
  }
  return [...grupo]
}
