// Regras puras da taverna: o que cozinha, quanto custa e como a fama puxa clientes.

export type Receita = { id: string; nome: string; icone: string; onde: 'forno' | 'barril'; custo: number; tempo: number; porcoes: number; preco: number; dia: number; alcool?: true; fornalha?: true; usa?: Partial<Record<Insumo, number>>; todos?: true; cervejaria?: true } // fornalha: só sai da fornalha (dia 15) // usa: matéria-prima que, se houver na despensa, barateia o preparo // todos: qualquer freguês aceita // cervejaria: sai também da cervejaria

/** Matéria-prima da fazenda: fica na despensa até virar prato ou bebida. */
export const INSUMOS = { cevada: 'Barley', trigo: 'Wheat', uva: 'Grapes', mel: 'Honey', ovo: 'Eggs' } as const
export type Insumo = keyof typeof INSUMOS
export type Despensa = Partial<Record<Insumo, number>>
/** Cabem DESPENSA de cada matéria-prima, e mais MAX_DEPOSITO por estoque de comida. */
export const DESPENSA = 24
export const capacidadeDespensa = (estoques: number) => DESPENSA + MAX_DEPOSITO * estoques
/** Quanto do custo do lote se poupa usando a própria matéria-prima. */
export const DESCONTO_INSUMO = 0.6
/** A despensa tem tudo para `lotes` lotes desta receita? */
export const temInsumos = (r: Receita, despensa: Despensa, lotes = 1) => !!r.usa && Object.entries(r.usa).every(([k, n]) => (despensa[k as Insumo] ?? 0) >= n * lotes)
export const custoCom = (r: Receita, despensa: Despensa, lotes = 1) => temInsumos(r, despensa, lotes) ? Math.ceil(r.custo * lotes * (1 - DESCONTO_INSUMO)) : r.custo * lotes
/** Tira a matéria-prima de um preparo, só quando há toda ela. */
export const gastaInsumos = (r: Receita, despensa: Despensa, lotes = 1): Despensa => temInsumos(r, despensa, lotes) ? { ...despensa, ...Object.fromEntries(Object.entries(r.usa!).map(([k, n]) => [k, despensa[k as Insumo]! - n * lotes])) } : despensa

/** Tempo em segundos de jogo. Cada receita destrava num dia. */
export const RECEITAS: Receita[] = [
  { id: 'maca-crua', nome: 'Apple', icone: 'a', onde: 'forno', custo: 2, tempo: 4, porcoes: 6, preco: 3, dia: 1 }, // a mais barata
  { id: 'cerveja', nome: 'Ale', icone: 'B', onde: 'barril', custo: 5, tempo: 6, porcoes: 6, preco: 4, dia: 1, alcool: true, usa: { cevada: 2 }, cervejaria: true },
  { id: 'cogumelo', nome: 'Mushroom stew', icone: 'g', onde: 'forno', custo: 8, tempo: 10, porcoes: 8, preco: 5, dia: 1 },
  { id: 'torta', nome: 'Berry pie', icone: 'b', onde: 'forno', custo: 25, tempo: 25, porcoes: 10, preco: 7, dia: 2 },
  { id: 'hidromel', nome: 'Honey mead', icone: 'm', onde: 'barril', custo: 20, tempo: 20, porcoes: 8, preco: 7, dia: 3, alcool: true, usa: { mel: 3 } },
  { id: 'maca', nome: 'Roast apple', icone: 'T', onde: 'forno', custo: 40, tempo: 40, porcoes: 12, preco: 10, dia: 4 },
  { id: 'nozes', nome: 'Coal-roasted nuts', icone: 'z', onde: 'forno', custo: 30, tempo: 30, porcoes: 10, preco: 8, dia: 5 },
  { id: 'cerveja-preta', nome: 'Dwarven stout', icone: 'S', onde: 'barril', custo: 35, tempo: 35, porcoes: 10, preco: 10, dia: 5, alcool: true, usa: { cevada: 4 }, cervejaria: true },
  { id: 'ovos', nome: 'Scrambled eggs', icone: 'o', onde: 'forno', custo: 60, tempo: 50, porcoes: 14, preco: 13, dia: 6, usa: { ovo: 4 } },
  { id: 'pera', nome: 'Baked pear', icone: 'P', onde: 'forno', custo: 45, tempo: 35, porcoes: 12, preco: 11, dia: 7 },
  { id: 'suco', nome: 'Berry juice', icone: 'J', onde: 'barril', custo: 30, tempo: 25, porcoes: 10, preco: 9, dia: 7 }, // bebida sem álcool: conta como comida
  { id: 'ensopado-amanita', nome: 'Amanita stew', icone: 'e', onde: 'forno', custo: 80, tempo: 60, porcoes: 14, preco: 15, dia: 8 },
  { id: 'pao-cevada', nome: 'Black barley bread', icone: 'c', onde: 'forno', custo: 100, tempo: 70, porcoes: 16, preco: 17, dia: 9, usa: { cevada: 4 } },
  // pratos da fornalha (dia 15): só se cozinham lá, levam preparo e rendem bem mais por porção do que comprar pronto
  { id: 'bolo', nome: 'Honey cake', icone: 'L', onde: 'forno', custo: 120, tempo: 60, porcoes: 12, preco: 26, dia: 15, fornalha: true, usa: { trigo: 2, mel: 2, ovo: 2 } },
  { id: 'macarrao', nome: 'Mushroom pasta', icone: 'N', onde: 'forno', custo: 100, tempo: 50, porcoes: 12, preco: 22, dia: 15, fornalha: true, usa: { trigo: 3, ovo: 2 } },
  { id: 'assado', nome: 'Roast boar', icone: 'Q', onde: 'forno', custo: 160, tempo: 80, porcoes: 14, preco: 30, dia: 15, fornalha: true },
  // da fazenda (dia 18): todo freguês aceita, e a própria matéria-prima barateia
  { id: 'pao', nome: 'Wheat bread', icone: 'pao', onde: 'forno', custo: 30, tempo: 20, porcoes: 12, preco: 8, dia: 18, usa: { trigo: 4 }, todos: true },
  { id: 'omelete', nome: 'Omelette', icone: 'omelete', onde: 'forno', custo: 45, tempo: 30, porcoes: 10, preco: 12, dia: 18, usa: { ovo: 4 }, todos: true },
  { id: 'panqueca', nome: 'Honey pancakes', icone: 'panqueca', onde: 'forno', custo: 60, tempo: 35, porcoes: 12, preco: 14, dia: 18, usa: { trigo: 3, mel: 2, ovo: 2 }, todos: true },
  { id: 'pudim', nome: 'Egg custard', icone: 'pudim', onde: 'forno', custo: 100, tempo: 55, porcoes: 12, preco: 24, dia: 18, fornalha: true, usa: { ovo: 4, mel: 2 } },
  { id: 'cerveja-trigo', nome: 'Wheat beer', icone: 'cerveja-trigo', onde: 'barril', custo: 70, tempo: 40, porcoes: 10, preco: 18, dia: 19, alcool: true, usa: { trigo: 4 }, todos: true, cervejaria: true },
  { id: 'cerveja-mel', nome: 'Honey ale', icone: 'cerveja-mel', onde: 'barril', custo: 50, tempo: 35, porcoes: 10, preco: 14, dia: 19, alcool: true, usa: { cevada: 2, mel: 2 }, todos: true, cervejaria: true },
  { id: 'gemada', nome: 'Honey eggnog', icone: 'gemada', onde: 'barril', custo: 40, tempo: 25, porcoes: 8, preco: 13, dia: 19, usa: { mel: 2, ovo: 2 }, todos: true },
]

/** Receitas que saíram do jogo e o que ocupa o lugar delas num save antigo: comida guardada, no fogo e encomendas. */
const TROCADAS: Record<string, string> = { 'vinho-uva': 'cerveja-trigo' }
export function trocaReceitas(save: { balcao?: unknown; sobras?: unknown; encomendas?: unknown }) {
  const novo = (id: unknown) => typeof id === 'string' && Object.hasOwn(TROCADAS, id) ? TROCADAS[id] : id
  const linhas = (v: unknown) => Array.isArray(v) ? v : []
  for (const l of [...linhas(save.balcao), ...linhas((save.sobras as { fogo?: unknown } | undefined)?.fogo)]) if (Array.isArray(l)) l[1] = novo(l[1])
  for (const e of linhas(save.encomendas)) if (e) e.id = novo(e.id)
}
/** Com uvas na despensa, o lote da vinícola sai em dobro: UVAS_POR_LOTE por lote de terreno. */
export const UVAS_POR_LOTE = 4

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
export const DECOR: { k: string; nome: string; preco: number; fama: number; nivel: number; festa?: boolean }[] = [
  { k: 'u', nome: 'Bush', preco: 30, fama: 2, nivel: 0 },
  { k: 'l', nome: 'Flowers', preco: 50, fama: 3, nivel: 0 },
  { k: 'H', nome: 'Shield', preco: 70, fama: 4, nivel: 0 },
  { k: 'X', nome: 'Axe rack', preco: 90, fama: 5, nivel: 0 },
  { k: 'braseiro', nome: 'Brazier', preco: 40, fama: 3, nivel: 0 }, // lareira regional: ver demoraNaNeve
  { k: 'E', nome: 'Bookshelf', preco: 120, fama: 6, nivel: 25 },
  { k: 'R', nome: 'Bottle shelf', preco: 160, fama: 8, nivel: 25 },
  { k: 'O', nome: 'Wine shelf', preco: 180, fama: 9, nivel: 25 },
  { k: 'q', nome: 'Gem display', preco: 250, fama: 12, nivel: 25 },
  { k: '`', nome: 'Stone statue', preco: 300, fama: 14, nivel: 50 },
  { k: '!', nome: 'Bard stage', preco: 400, fama: 18, nivel: 50 },
  { k: '^', nome: 'Golden statue', preco: 600, fama: 25, nivel: 50 },
  // só de festa: não está na loja, compra-se no painel Parties e some no fim do dia
  { k: 'arvore-natal', nome: 'Christmas tree', preco: 120, fama: 4, nivel: 0, festa: true },
  { k: 'presente', nome: 'Gift box', preco: 40, fama: 1, nivel: 0, festa: true },
  { k: 'boneco-neve', nome: 'Snowman', preco: 60, fama: 2, nivel: 0, festa: true },
  { k: 'estandarte', nome: 'Fire banner', preco: 60, fama: 2, nivel: 0, festa: true },
  { k: 'baloes', nome: 'Balloons', preco: 40, fama: 1, nivel: 0, festa: true },
]
/** Festas: abrem na véspera do Natal, para dar tempo de preparar. */
export const FESTAS_DESDE = 24
export const NATAL = 25, NATAL_CADA = 75 // dias 25, 100, 175...; sempre com neve
/** `decor`: quantas peças de cada grupo o salão precisa ter. `comidas`: `n` pratos diferentes da lista nos balcões. */
export type Festa = { id: string; nome: string; texto: string; decor: { ks: string[]; n: number }[]; comidas: string[]; n: number; chapeu?: string } // chapeu: a equipe toda precisa estar com ele
const FESTA_NATAL: Festa = { id: 'natal', nome: 'Christmas', chapeu: 'natal', texto: 'Trees, gifts, Santa hats and something warm to eat.', decor: [{ ks: ['arvore-natal'], n: 2 }, { ks: ['presente', 'boneco-neve'], n: 3 }], comidas: ['bolo', 'assado', 'nozes', 'hidromel'], n: 1 }
const FESTA_FOGO: Festa = { id: 'fogo', nome: 'Fire Day', texto: 'Every 10 days the dwarves honor the forge.', decor: [{ ks: ['braseiro'], n: 2 }, { ks: ['estandarte'], n: 2 }], comidas: ['assado', 'nozes', 'ensopado-amanita', 'cerveja-preta'], n: 2 }
/** Festas que o jogador provoca quando quiser. */
export const FESTAS: Festa[] = [
  { id: 'aniversario', nome: 'Birthday', texto: 'Somebody is one year older.', decor: [{ ks: ['baloes'], n: 3 }, { ks: ['presente'], n: 2 }], comidas: ['bolo', 'torta'], n: 1 },
  { id: 'colheita', nome: 'Harvest feast', texto: 'A full table after the harvest.', decor: [{ ks: ['l'], n: 4 }, { ks: ['u'], n: 2 }], comidas: ['maca-crua', 'cogumelo', 'torta', 'pao-cevada'], n: 3 },
  { id: 'cervejada', nome: 'Ale festival', texto: 'Mugs up until closing time.', decor: [{ ks: ['H'], n: 2 }, { ks: ['baloes'], n: 2 }], comidas: ['cerveja', 'cerveja-preta', 'hidromel'], n: 2 },
]
/** Feriado do dia, se houver: Natal no dia 25 e a cada 75 dias, e Dia do Fogo em todo múltiplo de 10 daí em diante (se cair no Natal, vale o Natal). */
export const feriado = (dia: number): Festa | undefined => dia >= NATAL && (dia - NATAL) % NATAL_CADA === 0 ? FESTA_NATAL : dia > NATAL && dia % 10 === 0 ? FESTA_FOGO : undefined
/** Próximos feriados, um de cada, do dia de hoje em diante. */
export const proximosFeriados = (dia: number) => [FESTA_NATAL, FESTA_FOGO].map((festa) => { let d = dia; while (feriado(d) !== festa) d++; return { dia: d, festa } }).sort((a, b) => a.dia - b.dia)
/** Festas que já passaram, da mais nova para a mais antiga: os feriados, comemorados ou não, e as provocadas. Só as 8 últimas, mas o Natal fica sempre. */
export function historicoFestas(dia: number, feitas: [number, string][]) {
  const todas = Array.from({ length: Math.max(0, dia - 1) }, (_, k) => dia - 1 - k).flatMap((d) => {
    const festa = feriado(d) ?? FESTAS.find((f) => feitas.some(([x, id]) => x === d && id === f.id))
    return festa ? [{ dia: d, festa, feita: feitas.some(([x]) => x === d) }] : []
  })
  return todas.filter((f, k) => k < 8 || f.festa === FESTA_NATAL)
}
export const contaDecor = (ks: string[], pecas: { tipo: string; k?: string }[]) => pecas.filter((p) => p.tipo === 'decor' && ks.includes(p.k!)).length
export const contaComida = (f: Festa, pratos: string[]) => f.comidas.filter((c) => pratos.includes(c)).length
export const cumpre = (f: Festa, pecas: { tipo: string; k?: string }[], pratos: string[], chapeu = '') => (!f.chapeu || f.chapeu === chapeu) && f.decor.every((d) => contaDecor(d.ks, pecas) >= d.n) && contaComida(f, pratos) >= f.n
/** Entre uma festa provocada e a próxima; em feriado não se provoca outra. */
export const DESCANSO_FESTA = 3
export const podeFestejar = (dia: number, ultima: number) => !feriado(dia) && (!ultima || dia - ultima >= DESCANSO_FESTA)
/** Gorjeta em dia de festa: metade a mais em qualquer uma, o dobro no Natal. `festa`: id da que está acontecendo. */
export const bonusFesta = (festa?: string) => (festa === 'natal' ? 2 : festa ? 1.5 : 1)
/** Quanto a festa muda o tempo entre chegadas: em festa vem o dobro; feriado sem festa, bem menos gente. */
export const ritmoFesta = (emFesta: boolean, dia: number) => emFesta ? 0.5 : feriado(dia) ? 2 : 1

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
/** Alvo de dardos: até 2 fregueses em pé jogam enquanto esperam. A paciência dura mais, e quem joga não conta na fila que faz os outros desistirem. */
export const DARDOS_DESDE = 13
export const PACIENCIA_DARDOS = 2
/** Onde os jogadores ficam: lado a lado, na frente do alvo. */
export const lugaresDardos = ({ x, y }: { x: number; y: number }): [number, number][] => [[x - 9, y + 24], [x + 9, y + 24]]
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

/** A fama (na tela, Popularity) nunca fica abaixo disto. */
export const FAMA_MINIMA = 20
/** Fama depois de desfazer a compra de decoração que valia `decor`: nunca abaixo da de antes da compra. O que subiu por outro motivo fica. */
export const semDecor = (agora: number, antes: number, decor: number) => Math.max(Math.min(agora, antes), agora - decor)
/** Quanto de fama (em %) o dia tira pela nota dele: só 1, e só abaixo de 1 estrela. */
export const perdaFama = (nota: number, fama: number) => nota < 1 && fama > FAMA_MINIMA ? 1 : 0

/** O que acontece no dia também mexe na fama, na hora: gente que desiste, briga e roubo tiram; VIP contente, festa e plateia cheia dão. */
export const FOME_POR_PONTO = 5 // a cada tantos que desistem, 1%
export const QUEDA_MAX = 5 // o máximo que um dia tira, contando a nota do fim
export const PLATEIA_CHEIA = 6 // gente em pé vendo o mesmo palco ou a arena
export const FAMA_BOA = { vip: 1, festa: 3, plateia: 2 } // cada um vale uma vez por dia
/** Quanto da queda pedida vale de fato: respeita o máximo do dia e a fama mínima. */
export const quedaFama = (pedida: number, jaCaiu: number, fama: number) => Math.max(0, Math.min(pedida, QUEDA_MAX - jaCaiu, fama - FAMA_MINIMA))

/** Quanto do que a fama perdeu volta no fim do dia, pela nota dele (null: ninguém avaliou). Um dia bom devolve mais do que um dia consegue tirar; um dia ruim, nada. */
export const voltaFama = (nota: number | null) => nota === null ? 3 : nota >= 3 ? QUEDA_MAX + 1 : nota >= 2 ? 3 : 0

/** Segundos entre clientes: cai com a fama e com os dias. O mínimo desce aos poucos do dia 5 ao 8 e, na rampa, espalha o limite do dia por uns 100 s. */
export const intervalo = (fama: number, dia: number) => Math.max(dia <= 4 ? 8 : dia <= 8 ? 11 - dia : dia < 9 + RAMPA.length ? Math.min(3, 100 / maxClientes(dia)) : 1.2, 9 / (1 + fama / 20 + (dia - 1) * 0.15))

/** Móveis vendidos separados. Fornos e barris encarecem a cada um. */
export const MOVEIS = [
  { tipo: 'mesa', nome: 'Table', base: 20, sobe: 0 },
  { tipo: 'cadeira', nome: 'Chair', base: 10, sobe: 0 },
  { tipo: 'balcao', nome: 'Counter (1 dish)', base: 25, sobe: 0 },
  { tipo: 'tapete', nome: 'Rug', base: 15, sobe: 0 }, // na porta, limpa o pé de quem entra na chuva
  { tipo: 'barril', nome: 'Barrel', base: 40, sobe: 40 },
  { tipo: 'forno', nome: 'Stove', base: 60, sobe: 60 },
  { tipo: 'alquimia', nome: 'Alchemy table', base: 80, sobe: 40 }, // faz as bebidas, menos a cerveja
  { tipo: 'fornalha', nome: 'Furnace', base: 90, sobe: 45 }, // pratos complexos (dia 15), com preparo como a alquimia
  { tipo: 'cervejaria', nome: 'Brewing vat', base: 100, sobe: 50 }, // só bebidas de cevada (dia 19), em lotes de LOTE_CERVEJARIA
  { tipo: 'lareira', nome: 'Fireplace', base: 70, sobe: 70 }, // dia 14: com ela, dia de neve não espanta a freguesia
  { tipo: 'rede', nome: 'Hammock', base: 40, sobe: 0 }, // dia 21: quem dorme de tanto beber vai para ela e libera a cadeira
  { tipo: 'dardos', nome: 'Dart board', base: 45, sobe: 0 }, // dia 13: quem espera em pé joga
  { tipo: 'pote', nome: 'Tip jar', base: 50, sobe: 25 }, // guarda as gorjetas dos assentos por perto (dia 9)
  { tipo: 'deposito', nome: 'Food storage', base: 60, sobe: 30 }, // guarda a produção que sobra dos balcões (dia 19)
  { tipo: 'palco', nome: 'Stage', base: 60, sobe: 0 }, // entretenimento (dia 16): o preço de cada palco está em PALCOS
] as const
/** Bebidas que saem da mesa de alquimia (levam o tempo da receita): todas menos a cerveja, que vem pronta da loja. */
/** Porções que cabem num balcão. */
export const MAX_BALCAO = 24
/** Balcão com isto ou menos (metade) já pede reposição: o fornecedor e o cozinheiro começam com folga, e um lote inteiro cabe mesmo passando um pouco do máximo. */
export const POUCO = 12
/** Estoque de comida: até MAX_DEPOSITO porções de um prato só. Freguês não pega dali. Abre no dia seguinte ao da fazenda, a primeira produção que se acumula. */
export const DEPOSITO_DESDE = 19
export const MAX_DEPOSITO = 64
/** Um balcão ou estoque (`deposito`), com o prato que tem agora. */
export type Lugar = { i: number; deposito?: boolean; id?: string; porcoes: number }
/** Onde pôr um lote inteiro: primeiro o balcão que já serve o prato. Com ele cheio, só o estoque (um com o prato, depois um vazio): o mesmo prato nunca abre outro balcão, e sem lugar o lote espera.
 * Sem nenhum balcão servindo o prato, um balcão vazio vem antes, para dar para vender. `semBalcaoVazio`: o fazendeiro deixa os balcões vazios para o fornecedor. */
export function lugarDaProducao(lugares: Lugar[], id: string, n: number, semBalcaoVazio = false): number | undefined {
  const balcoes = lugares.filter((l) => !l.deposito), depositos = lugares.filter((l) => l.deposito)
  const mesmo = balcoes.find((l) => l.id === id && (l.porcoes + n <= MAX_BALCAO || l.porcoes <= POUCO))
  const vazio = semBalcaoVazio ? undefined : balcoes.find((l) => !l.id)
  const guarda = depositos.find((l) => l.id === id && l.porcoes + n <= MAX_DEPOSITO) ?? depositos.find((l) => !l.id)
  return (mesmo ?? (balcoes.some((l) => l.id === id) ? guarda : vazio ?? guarda))?.i
}
export const ALQUIMIA_DESDE = 13
/** Dias de neve: do dia NEVE_DESDE, 1 dia em 4. Sem lareira, a freguesia cai muito (as chegadas demoram NEVE_SEM_LAREIRA vezes mais). */
export const NEVE_DESDE = 14
export const CHANCE_NEVE = 0.25
export const NEVE_SEM_LAREIRA = 3
/** Braseiro: esquenta só os assentos até esta distância. */
export const CALOR_BRASEIRO = 60
type NoSalao = { tipo: string; k?: string; x: number; y: number }
export const aquecido = (c: { x: number; y: number }, pecas: NoSalao[]) => pecas.some((p) => p.k === 'braseiro' && Math.hypot(p.x - c.x, p.y - c.y) <= CALOR_BRASEIRO)
/** Pote de gorjetas: do dia 9, calmo e antes do coletor (dia 15). Junta as gorjetas dos assentos num quadrado de 7 x 7 tiles (POTE_ALCANCE para cada lado); com POTE_MAX ou mais está cheio e elas voltam a ficar na mesa. */
export const POTE_DESDE = 9
export const POTE_ALCANCE = 56
export const noPote = (c: { x: number; y: number }, p: { x: number; y: number }) => Math.max(Math.abs(p.x - c.x), Math.abs(p.y - c.y)) <= POTE_ALCANCE
export const POTE_MAX = 40
/** O pote mais perto do assento que ainda aceita gorjeta. */
export function poteDe<T extends { x: number; y: number }>(c: { x: number; y: number }, potes: T[], tem: (p: T) => number): T | undefined {
  const longe = (p: T) => Math.hypot(p.x - c.x, p.y - c.y)
  return potes.filter((p) => noPote(c, p) && tem(p) < POTE_MAX).sort((a, b) => longe(a) - longe(b))[0]
}
/** Quanto a neve demora as chegadas: a lareira anula em toda a taverna; o braseiro, só na parte dos assentos que ele esquenta. */
export function demoraNaNeve(pecas: NoSalao[]) {
  if (pecas.some((p) => p.tipo === 'lareira')) return 1
  const assentos = pecas.filter((p) => p.tipo === 'cadeira')
  const quentes = assentos.length ? assentos.filter((c) => aquecido(c, pecas)).length / assentos.length : 0
  return 1 / (quentes + (1 - quentes) / NEVE_SEM_LAREIRA)
}
/** Fornecedor (aba Supply da equipe): do dia ESTOQUE_DESDE. */
export const ESTOQUE_DESDE = 16
/** Fornalha: do dia FORNALHA_DESDE. */
export const FORNALHA_DESDE = 15
/** Cervejaria: do dia CERVEJARIA_DESDE, um dia depois da fazenda. Faz LOTE_CERVEJARIA vezes a receita de uma só vez, pelo mesmo custo por porção e no mesmo tempo. */
export const CERVEJARIA_DESDE = 19
export const LOTE_CERVEJARIA = 2
/** Do dia EMPREGADOS_DESDE dá para contratar ajudantes, um para cada função (ver FUNCAO_DESDE). */
export const EMPREGADOS_DESDE = 14
/** Vários ajudantes na mesma função, e quatro candidatos novos. */
export const VARIOS_DESDE = 30
export type Funcao = 'limpeza' | 'coleta' | 'estoque' | 'cozinha' | 'fazenda' | 'seguranca' | 'conserto'
/** Cada função abre num dia, na ordem das abas do painel. */
export const FUNCAO_DESDE: Record<Funcao, number> = { limpeza: EMPREGADOS_DESDE, coleta: 15, estoque: ESTOQUE_DESDE, cozinha: 17, fazenda: 18, seguranca: 19, conserto: 20 }
export type TipoEmpregado = 'goblin' | 'humano' | 'bom' | 'mestre' | 'kobold' | 'troll' | 'mago' | 'cantora' | 'cervejeiro' | 'engenheira' | 'guarda' | 'elfa'
export type Nivel = 1 | 2 | 3
/** Rapidez (1 = normal) e salário por dia de cada nível de habilidade. */
export const NIVEL: Record<Nivel, { rapidez: number; salario: number }> = { 1: { rapidez: 0.7, salario: 10 }, 2: { rapidez: 1, salario: 25 }, 3: { rapidez: 1.6, salario: 45 } }
/** Todos os 12 fazem todas as funções, uns melhor que outros; 4 chegam no dia 14, do 17 ao 20 vem um por dia, bom na função que abre nesse dia, e os 4 últimos no VARIOS_DESDE (`desde`).
 * `efeito`: o que muda além da rapidez, nas funções listadas, e quanto isso soma no salário.
 * rouba: parte da gorjeta que fica com ele. falha: chance de errar o serviço e ter de refazer. */
export type Empregado = { nome: string; desde: number; habilidades: Record<Funcao, Nivel>; rouba?: number; falha?: number; efeito?: { em: Funcao[]; salario: number; texto: string } }
export const EMPREGADOS: Record<TipoEmpregado, Empregado> = {
  goblin: { nome: 'Goblin', desde: 14, habilidades: { limpeza: 1, coleta: 3, estoque: 3, cozinha: 1, fazenda: 1, seguranca: 1, conserto: 1 }, rouba: 0.3, efeito: { em: ['coleta', 'estoque'], salario: -15, texto: 'Pockets part of the gold' } },
  humano: { nome: 'Human', desde: 14, habilidades: { limpeza: 2, coleta: 2, estoque: 2, cozinha: 2, fazenda: 2, seguranca: 1, conserto: 1 } },
  bom: { nome: 'Goodbro', desde: 14, habilidades: { limpeza: 3, coleta: 2, estoque: 3, cozinha: 3, fazenda: 2, seguranca: 2, conserto: 2 } },
  mestre: { nome: 'Foreman', desde: 14, habilidades: { limpeza: 2, coleta: 2, estoque: 1, cozinha: 1, fazenda: 1, seguranca: 2, conserto: 3 }, efeito: { em: ['limpeza', 'coleta'], salario: 5, texto: 'Starts near waiting guests' } },
  kobold: { nome: 'Kobold', desde: 18, habilidades: { limpeza: 3, coleta: 3, estoque: 3, cozinha: 1, fazenda: 3, seguranca: 1, conserto: 2 }, falha: 0.25, efeito: { em: ['limpeza', 'coleta', 'estoque', 'fazenda', 'conserto'], salario: -15, texto: 'Dumb: 1 in 4 jobs goes wrong' } },
  cantora: { nome: 'Failed dwarf', desde: 17, habilidades: { limpeza: 1, coleta: 1, estoque: 1, cozinha: 2, fazenda: 3, seguranca: 1, conserto: 1 } },
  troll: { nome: 'Orc', desde: 19, habilidades: { limpeza: 1, coleta: 1, estoque: 2, cozinha: 1, fazenda: 2, seguranca: 3, conserto: 1 }, efeito: { em: ['seguranca'], salario: 25, texto: 'So scary that no fight starts' } },
  mago: { nome: 'Failed dwarf', desde: 20, habilidades: { limpeza: 1, coleta: 1, estoque: 1, cozinha: 1, fazenda: 1, seguranca: 1, conserto: 2 }, falha: 0.25, efeito: { em: ['conserto'], salario: 10, texto: 'Free magic repairs, 1 in 4 fails' } },
  cervejeiro: { nome: 'Brewer', desde: VARIOS_DESDE, habilidades: { limpeza: 1, coleta: 1, estoque: 2, cozinha: 3, fazenda: 2, seguranca: 1, conserto: 1 } },
  engenheira: { nome: 'Engineer', desde: VARIOS_DESDE, habilidades: { limpeza: 2, coleta: 1, estoque: 2, cozinha: 1, fazenda: 2, seguranca: 1, conserto: 3 } },
  guarda: { nome: 'Guard', desde: VARIOS_DESDE, habilidades: { limpeza: 1, coleta: 2, estoque: 1, cozinha: 1, fazenda: 1, seguranca: 3, conserto: 2 } },
  elfa: { nome: 'Elf', desde: VARIOS_DESDE, habilidades: { limpeza: 2, coleta: 3, estoque: 2, cozinha: 2, fazenda: 3, seguranca: 1, conserto: 1 } },
}
export const temEfeito = (t: TipoEmpregado, f: Funcao) => !!EMPREGADOS[t].efeito?.em.includes(f)
export const salarioDe = (t: TipoEmpregado, f: Funcao) => NIVEL[EMPREGADOS[t].habilidades[f]].salario + (temEfeito(t, f) ? EMPREGADOS[t].efeito!.salario : 0)
/** Pode ser contratado para a função neste dia? */
export const podeContratar = (t: TipoEmpregado, f: Funcao, dia: number) => dia >= EMPREGADOS[t].desde && dia >= FUNCAO_DESDE[f]
/** Chance de o segurança pegar o goblin freguês que tenta levar uma gorjeta da mesa. O pote ele sempre protege: ver goblinFlagrado. */
export const chanceFlagra = (n: Nivel) => ({ 1: 0.5, 2: 0.8, 3: 1 })[n]
/** O goblin é pego? Indo ao pote, sempre que há segurança; indo à gorjeta de uma mesa, conforme o nível. */
export const goblinFlagrado = (noPote: boolean, segurancas: Nivel[], sorte = Math.random) => segurancas.some((n) => noPote || sorte() < chanceFlagra(n))
/** O relatório de finanças abre neste dia (os dias anteriores já entram nele). */
export const FINANCAS_DESDE = 8
/** Políticas: do dia POLITICAS_DESDE dá para proibir públicos e especializar a taverna. Vale para quem ainda vai chegar. */
export const POLITICAS_DESDE = 20
/** Regras da casa (aba House rules de Policies), do dia REGRAS_DESDE. Gorjeta: livre, uma taxa fixa em cada conta (ninguém rouba) ou nenhuma, e aí vem mais gente. Nas duas últimas fica louça no lugar da gorjeta: recolher dá o mesmo trabalho nas três. */
export const REGRAS_DESDE = 31
export type RegraGorjeta = 'livre' | 'taxa' | 'sem'
export const TAXA_SERVICO = 0.1
export const SEM_GORJETA = 1.15
export type Raca = 'goblin' | 'troll' | 'kobold' | 'elfo'
export type Politica = 'alcool' | 'show' | Raca
/** Personalizar, uma aba por vez: nome e subtítulo (que puxa um público), equipe (uniforme e, no dia seguinte, chapéus), cores, materiais; por fim, um segundo subtítulo. */
export const ESTILO_DESDE = 22
export const UNIFORME_DESDE = 24
export const CHAPEU_DESDE = 25 // o Natal pede o gorro
export const COR_DESDE = 26
export const MATERIAL_DESDE = 27
export const DOIS_ESTILOS_DESDE = 28
export const TITULO_MAX = 18
/** Clique num subtítulo: tira se já estava; senão põe, e o mais antigo sai quando passa do limite do dia. */
export const escolheEstilo = (atuais: Estilo[], id: Estilo, dia: number): Estilo[] =>
  atuais.includes(id) ? atuais.filter((e) => e !== id) : [...atuais, id].slice(dia >= DOIS_ESTILOS_DESDE ? -2 : -1)
/** Materiais: cada troca custa `preco`, até para voltar ao original. `cores` troca as cores originais do desenho; o primeiro de cada lista é o de sempre. `tile`: desenha outro piso. */
export type Material = { nome: string; preco: number; cores: Record<string, string>; tile?: string }
const tabuas = (a: string, b: string, c: string, veio: string, no: string, luz: string) => ({ '#8a5b2c': a, '#8c5d2e': b, '#885b2b': c, '#734c27': veio, '#684422': no, '#9b6836': luz })
const blocos = (base: string, mancha: string, face: string, luz: string) => ({ '#4c3933': base, '#70594c': mancha, '#715a4c': face, '#927a62': luz })
const madeira = (d: string, n: string, N: string, L: string) => ({ '#795129': d, '#9b6836': n, '#ae7740': N, '#c2874b': L, '#794f2b': d, '#9b6636': n, '#cb8e4f': L })
const lajes = (a: string, b: string, c: string, luz: string, junta: string) => ({ '#755d50': a, '#755e50': b, '#755e51': c, '#907c65': luz, '#503c37': junta })
export const PISOS: Material[] = [
  { nome: 'Oak', preco: 100, cores: {} }, { nome: 'Walnut', preco: 200, cores: tabuas('#4d3523', '#503725', '#4a3321', '#3e291b', '#342215', '#604432') },
  { nome: 'Birch', preco: 200, cores: tabuas('#a88557', '#ab885b', '#a48154', '#8f6e44', '#7e5d37', '#be9b70') }, { nome: 'Cherry', preco: 250, cores: tabuas('#793c29', '#7d402d', '#753a27', '#602f1e', '#512718', '#93533b') },
  { nome: 'Stone', preco: 300, cores: {}, tile: 's' }, { nome: 'Carved', preco: 450, cores: {}, tile: 'x' },
  { nome: 'Marble', preco: 600, cores: lajes('#b0aaa1', '#b7b2a8', '#a8a39a', '#cac4bb', '#868178'), tile: 's' }, { nome: 'Carpet', preco: 800, cores: { '#ba3e3d': '#a83639' }, tile: 'r' },
]
export const PAREDES: Material[] = [
  { nome: 'Stone', preco: 100, cores: {} }, { nome: 'Brick', preco: 200, cores: blocos('#42251c', '#552f23', '#844735', '#a2604a') },
  { nome: 'Timber', preco: 200, cores: blocos('#3a2717', '#4d351c', '#714e29', '#936a3d') }, { nome: 'Slate', preco: 250, cores: blocos('#2b2f36', '#393f47', '#515a65', '#707d8c') },
  { nome: 'Sand', preco: 250, cores: blocos('#57462b', '#685536', '#a28657', '#c2a675') }, { nome: 'Mossy', preco: 300, cores: blocos('#293321', '#35422a', '#4f6242', '#6f8859') },
  { nome: 'Obsidian', preco: 500, cores: blocos('#201b23', '#2c2638', '#3d3451', '#60517f') }, { nome: 'Marble', preco: 600, cores: blocos('#68635a', '#777269', '#b0aaa1', '#d5cfc6') },
]
export const MADEIRAS: Material[] = [
  { nome: 'Oak', preco: 100, cores: {} }, { nome: 'Walnut', preco: 200, cores: madeira('#3a2719', '#503725', '#5e422e', '#75553e') },
  { nome: 'Birch', preco: 200, cores: madeira('#93744a', '#b79464', '#c9a675', '#e0c18f') }, { nome: 'Cherry', preco: 250, cores: madeira('#57291d', '#793929', '#8e4432', '#aa5942') },
  { nome: 'Ash', preco: 300, cores: madeira('#57554f', '#75746b', '#86857c', '#a3a196') }, { nome: 'Ebony', preco: 350, cores: madeira('#221d17', '#302923', '#3c332c', '#53483f') },
  { nome: 'Painted', preco: 400, cores: madeira('#2f504f', '#3f6e6d', '#49817f', '#60a19d') }, { nome: 'Gilded', preco: 900, cores: madeira('#845f22', '#b6892f', '#d0a13c', '#f2cc5c') },
]
export type Estilo = 'bar' | 'restaurante' | 'entretenimento' | 'apostas' | 'culturas'
/** Com subtítulo, esta parte das chegadas é escolhida só entre o público dele (com dois, metade para cada); o resto vem como sempre. */
export const FOCO = 0.5
/** No subtítulo de entretenimento, parte das chegadas que vem só pelo show (sem ele, CHANCE_PLATEIA). */
export const PLATEIA_FOCO = 0.5
/** Este freguês, com este pedido, é do público do subtítulo? Entretenimento puxa plateia, não freguês. */
export const atrai = (e: Estilo, estrangeiro: boolean, publico: Publico) =>
  e === 'culturas' ? estrangeiro : e === 'restaurante' ? publico === 'food' : e === 'entretenimento' ? false : publico === 'alcool'
/** Cores do uniforme do Henridu e da equipe (a primeira é a de sempre) e dos palcos. `luz`: a versão viva, para as lanternas (a do carvão é luz branca). */
export const CORES = [
  { nome: 'Blue', cor: '#4c748c', luz: '#4aa8ff' }, { nome: 'Red', cor: '#af443b', luz: '#ff4a3a' }, { nome: 'Green', cor: '#4d8242', luz: '#5aff6a' }, { nome: 'Purple', cor: '#744e91', luz: '#b060ff' },
  { nome: 'Gold', cor: '#c59838', luz: '#ffc83a' }, { nome: 'Teal', cor: '#46968a', luz: '#3affe8' }, { nome: 'Pink', cor: '#cd688d', luz: '#ff70c0' }, { nome: 'Charcoal', cor: '#4a484f', luz: '#ffffff' },
] as const
/** O que cada proibição traz no lugar. Sem álcool: famílias, ou seja, mais grupos. Sem plateia: quem come aproveita o show e dá mais gorjeta.
 * Sem goblins (nem furtos), todo anão dá 50% a mais de gorjeta; sem elfos, todo anão compra 2 porções. Orc e kobold já compensam sozinhos (nada quebra, mesa livre antes). */
export const CHANCE_FAMILIA = 0.55
export const GORJETA_SEM_PLATEIA = 1.3
export const bonusPolitica = (banidos: Politica[], anao: boolean, comShow: boolean) => ({
  porcoes: anao && banidos.includes('elfo') ? 2 : 1,
  gorjeta: (anao && banidos.includes('goblin') ? 1.5 : 1) * (comShow && banidos.includes('show') ? GORJETA_SEM_PLATEIA : 1),
})
/** Fila na porta: do dia FILA_PORTA_DESDE, quem encontra a taverna cheia espera do lado de fora, até FILA_MAX pessoas, por PACIENCIA_FILA segundos. */
export const FILA_PORTA_DESDE = 21
export const FILA_MAX = 6
export const PACIENCIA_FILA = 30
/** Parte das chegadas, com artista em cena, que vem só pelo show: não consome, ocupa espaço e deixa moedas no palco. */
export const CHANCE_PLATEIA = 0.2
export const TEMPO_SHOW = 25
export const moedasDoShow = (graca: number, sorte = Math.random()) => 2 + graca * 2 + Math.floor(sorte * 3)
/** Chance de quem espera ir assistir: quanto melhor o artista, mais atrai, mas nunca todos. */
export const chanceAtrair = (graca: number) => Math.min(0.9, 0.3 + 0.2 * graca)
/** Quanto tempo de mesa cada público usa: goblin come correndo, kobold fica enrolando depois de comer. */
export const tempoMesa = (raca: Raca | undefined, base: number) => base * (raca === 'goblin' ? 0.5 : raca === 'kobold' ? 2.5 : 1)
/** Goblin freguês que leva uma gorjeta alheia na saída; troll que quebra a cadeira ou a mesa com o peso. */
export const CHANCE_ROUBO = 0.2
export const CHANCE_TROLL_QUEBRA = 0.25
/** Um em cada três anões não gosta de dividir o salão com goblins e elfos: a visita perde 1 ponto e não deixa gorjeta. Sempre os mesmos anões. */
export const implicante = (id: string) => [...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7) % 3 === 0
/** Do dia ENTRETENIMENTO_DESDE dá para construir palcos (um de cada) e contratar um artista para cada um. */
export const ENTRETENIMENTO_DESDE = 16
export type Palco = 'magia' | 'musica' | 'piadas' | 'ensino' | 'arena'
/** Arena: do dia ARENA_DESDE, o primeiro depois dos palcos em que nada mais abre. */
export const ARENA_DESDE = 33
export const PALCOS: { k: Palco; nome: string; preco: number; dia?: number }[] = [ // dia: quando não abre com os outros
  { k: 'magia', nome: 'Magic stage', preco: 60 },
  { k: 'musica', nome: 'Music stage', preco: 70 },
  { k: 'piadas', nome: 'Comedy stage', preco: 50 },
  { k: 'ensino', nome: 'Teaching stage', preco: 80 },
  { k: 'arena', nome: 'Arena', preco: 300, dia: ARENA_DESDE },
]
/** Luta: `vida` dos dois (0 a 1), `vez` de quem golpeou por último, `golpe` segundos desde então; com `ganhou`, a pausa até a próxima. */
export type Luta = { vida: [number, number]; vez: 0 | 1; golpe: number; t: number; n: number; ganhou?: 0 | 1 }
export const novaLuta = (n = 0): Luta => ({ vida: [1, 1], vez: 0, golpe: 0, t: 0, n })
export const GOLPE_CADA = 0.9
export const DESCANSO_LUTA = 5
/** Avança a luta. Quem tem mais força acerta mais vezes e mais forte, mas qualquer um pode ganhar. Devolve o que aconteceu neste passo. */
export function passoLuta(l: Luta, dt: number, forca: [number, number], sorte = Math.random): 'golpe' | 'nocaute' | 'recomeca' | undefined {
  l.t += dt
  l.golpe += dt
  if (l.ganhou !== undefined) {
    if (l.golpe < DESCANSO_LUTA) return
    Object.assign(l, novaLuta(l.n + 1), { ganhou: undefined })
    return 'recomeca'
  }
  if (l.golpe < GOLPE_CADA) return
  l.golpe = 0
  l.vez = sorte() < forca[0] / (forca[0] + forca[1]) ? 0 : 1
  const outro = l.vez ? 0 : 1
  l.vida[outro] = Math.max(0, l.vida[outro] - (0.1 + 0.02 * forca[l.vez] + 0.06 * sorte()))
  if (l.vida[outro] > 0) return 'golpe'
  l.ganhou = l.vez
  return 'nocaute'
}
/** Moedas que chovem na arena a cada nocaute: cada um que assiste paga pela graça dos dois lutadores somada. */
export const PUBLICO_ARENA = 12
export const bolsaDaLuta = (publico: number, graca: number) => Math.round(Math.min(PUBLICO_ARENA, publico) * graca * 0.35)
/** Com luta, chega um curioso a mais a cada tantos segundos, além da freguesia de sempre. */
export const PLATEIA_ARENA = 7
/** Quantas moedas cabem no tablado antes de alguém recolher. */
export const cabeNoPalco = (l: string) => (l === 'arena' ? 150 : 40)
/** Lições do palco de ensino, uma por professor: a comida fica pronta antes, a equipe trabalha mais rápido, o freguês espera mais. */
export type Licao = 'cozinha' | 'trabalho' | 'modos'
export const LICAO: Record<Licao, number> = { cozinha: 1.25, trabalho: 1.25, modos: 1.25 }
/** Quanto a lição multiplica agora: 1 sem o professor dela em cena. */
export const efeitoLicao = (l: Licao, emAula: (Licao | undefined)[]) => (emAula.includes(l) ? LICAO[l] : 1)
/** Tempo de fogo depois de `dt` segundos: a aula só apressa o cozimento, nunca o preparo (t < 0) nem o tempo até estragar. */
export const avancaFogo = (t: number, dt: number, tempo: number, ritmo: number) => {
  if (t < 0 || t >= tempo) return t + dt
  const falta = (tempo - t) / ritmo
  return dt <= falta ? t + dt * ritmo : tempo + dt - falta
}
/** Diversão (soma da graça dos artistas e professores): chance de o anão comprar de novo depois de comer. No máximo 3 compras por visita. */
export const chanceRepetir = (diversao: number, rodada: number) => (rodada >= 2 ? 0 : Math.min(0.6, diversao * 0.07) / (rodada + 1))
/** Cada rodada a mais deixa gorjeta maior: +50% por rodada. */
export const gorjetaRodada = (valor: number, rodada: number) => Math.round(valor * (1 + 0.5 * rodada))
/** Do dia SOZINHO_DESDE, alguns fregueses vêm para ficar sozinhos: preferem a poltrona de leitura, depois o bar ou o banco; sem lugar lá, aceitam mesa, com a nota um pouco menor. */
export const PENA_MESA = 0.5
export const SOZINHO_DESDE = 13
export const CHANCE_SOZINHO = 0.15
/** Henridu leva este tempo misturando na mesa de alquimia antes de a bebida começar a fermentar. */
export const PREPARO = 4
export const daAlquimia = (r: Receita) => r.onde === 'barril' && r.id !== 'cerveja' && r.id !== 'hidromel' && r.tempo > 0 // cerveja e hidromel seguem prontos; chás da barraca (tempo 0) ficam de fora
/** Brigas: só entre quem bebe álcool. Demorou BRIGA_QUEBRA segundos, um móvel quebra; se ninguém separar até BRIGA_TEMPO, quebra outro e o salão inteiro fica com a visita pior. */
export const BRIGA_DESDE = 17
export const BRIGA_TEMPO = 8 // segundos para separar
export const BRIGA_QUEBRA = 4 // segundos até quebrar o primeiro móvel
export const CHANCE_BRIGA = 0.012 // por segundo, com a casa cheia o bastante
export const podeBrigar = (dia: number, pessoas: number, jaHoje: number) => dia >= BRIGA_DESDE && pessoas >= 6 && jaHoje < 2
/** Consertar um móvel quebrado: metade do que ele custou. */
export const precoConserto = (pago: number) => Math.max(1, Math.round(pago / 2))
/** Dorminhocos: quem bebeu álcool pode dormir na mesa. Acordado a clique sai sem gorjeta; deixado em paz, dá o dobro. */
export const SONO_DESDE = 18
export const SONO_TEMPO = 20
export const dormeAoBeber = (r: Receita, dia: number, sorte = Math.random()) => dia >= SONO_DESDE && !!r.alcool && sorte < 0.15
/** Mesa de apostas: quem bebe álcool joga enquanto bebe (fica COMER_JOGO segundos). A cada PARTIDA com 2 ou mais, a casa ganha 20% e pode sair briga. */
export const APOSTAS_DESDE = 19
export const PRECO_APOSTAS = 120
export const PARTIDA = 6
export const COMER_JOGO = 12
export const CHANCE_BRIGA_JOGO = 0.12
export const lucroAposta = (apostas: number[]) => Math.round(apostas.reduce((n, a) => n + a, 0) * 0.2)
export type Tipo = (typeof MOVEIS)[number]['tipo'] | 'decor'

/** Placa na frente da taverna: quanto mais bonita, mais fama. */
export const PLACAS = [
  { nome: 'Wooden board', fama: 0, preco: 0, cor: '#91691e' },
  { nome: 'Painted sign', fama: 5, preco: 100, cor: '#ba3e3d' },
  { nome: 'Golden sign', fama: 12, preco: 300, cor: '#e5b74b' },
]

/** Quem passa na calçada entra com chance igual à fama: 40% de fama, 40% dos passantes entram. */
export const chanceEntrar = (fama: number) => Math.max(0, Math.min(100, fama)) / 100

/** Estrelas do dia (0 a 3): serviu alguém, quase ninguém saiu com fome, e serviu bastante para o dia. */
/** Quanto cada uma das 5 estrelas do fim do dia acende (0 a 1), de quarto em quarto e sempre para baixo: 2,7 dá 2 e meia. */
export const luzEstrelas = (nota: number) => [0, 1, 2, 3, 4].map((k) => Math.floor(Math.min(1, Math.max(0, nota - k)) * 4 + 1e-9) / 4) // 1e-9: 4,3 - 4 não chega a 0,3 na conta do computador
export function estrelas(o: { servidos: number; bravos: number }, dia: number) {
  if (!o.servidos) return 0
  return 1 + (o.bravos <= o.servidos / 10 ? 1 : 0) + (o.servidos >= 4 + dia * 2 ? 1 : 0)
}

/** Cada anão comum gosta de dois pratos: o primeiro em rodízio pelas receitas, o segundo meia lista adiante, então nunca repete. */
const BASE_GOSTOS = RECEITAS.filter((r) => !r.fornalha && !r.todos) // pratos da fornalha e da fazenda ficam de fora: os favoritos de quem já existe não mudam
export const gostos = (ids: string[]) => Object.fromEntries(ids.map((id, i) => [id, [BASE_GOSTOS[i % BASE_GOSTOS.length].id, BASE_GOSTOS[(i + Math.ceil(BASE_GOSTOS.length / 2)) % BASE_GOSTOS.length].id]]))
/** O que um freguês aceita comer: os favoritos dele, o que vem da fazenda, qualquer prato da fornalha e o que sai dos anexos (ninguém recusa um prato fino). */
export const pratosDe = (favoritos: string[]): Receita[] => [...RECEITAS.filter((r) => favoritos.includes(r.id) || r.fornalha || r.todos), ...DOS_ANEXOS]
/** Limite diário do dia 9 em diante: sobe aos poucos até sumir. */
const RAMPA = [28, 38, 50, 65, 80]
/** Limite diário cresce gradualmente após o tutorial, segue a RAMPA a partir do dia 9 e desaparece depois dela. */
export const maxClientes = (dia: number) => dia === 1 ? 2 : dia <= 8 ? 4 + dia * 2 : RAMPA[dia - 9] ?? Infinity

/** A limpeza de manchas é liberada neste dia. */
export const SUJEIRA_DESDE = 3
/** Chuva e pegadas de lama começam neste dia. */
export const CHUVA_DESDE = 6
/** O tapete vem dias depois da primeira chuva: primeiro o problema, depois a solução. */
export const TAPETE_DESDE = 11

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
/** Anexos (dia 32): três lotes em cima da taverna (produção) e três embaixo (quartos), comprados um a um. Qualquer um também pode ser só mais chão. O uso é para sempre. */
export const ANEXO_DESDE = 32
/** Do dia 45, as cinco casas do outro lado da rua viram um prédio de cinco lotes empilhados ('oeste'), cada um com porta para a rua. */
export const PREDIO_DESDE = 45
/** Do dia FILEIRA_DESDE, uma segunda fileira de três lotes atrás de cada uma. Cada lote só se compra atrás de um que já é seu: é por ele que se entra. */
export const FILEIRA_DESDE = 42
export type Lado = 'cima' | 'baixo' | 'oeste' | 'cima2' | 'baixo2'
/** A fileira que fica na frente de cada uma das de trás. */
export const FRENTE: Partial<Record<Lado, Lado>> = { cima2: 'cima', baixo2: 'baixo' }
export const emCima = (l: Lado) => l === 'cima' || l === 'cima2'
/** Dá para fazer `uso` atrás de um lote com o uso `frente`? Produção e quartos só precisam que ele exista; sala vazia, de chão para andar até a porta; o salão principal só cresce a partir dele mesmo. */
export const passaPor = (frente: UsoAnexo | undefined, uso: UsoAnexo) => !!frente && (uso === 'principal' ? frente === 'principal' : uso !== 'salao' || frente === 'salao' || frente === 'principal')
export type UsoAnexo = 'vinho' | 'peixe' | 'hospedagem' | 'casais' | 'salao' | 'principal' // salao: sala vazia, com porta; principal: sem parede, é o salão que cresce
/** Uma sala: um ou mais lotes vizinhos sem parede entre eles. `t`: segundos de produção do lote atual (vinho e peixe); `portas`: os lotes por onde ela tem porta para a taverna. */
/** `portas`: o lote de cada porta. `vaos`: a coluna de cada uma, na mesma ordem, se o modo Doors mexeu (sem ele, a de sempre do lote). `extras`: quantas foram abertas a mais. */
export type Sala = { uso: UsoAnexo; t: number; slots: number[]; portas: number[]; vaos?: number[]; extras?: number; fechada?: boolean }
/** Colunas das paredes: o lote k vai de SLOTS[k] a SLOTS[k + 1], e vizinhos dividem a do meio. A primeira fica a 2 tiles da rua; a última, rente à ponta direita da taverna. */
export const SLOTS = [7, 14, 21, 29]
export const PORTA_SLOT = [11, 17, 24] // a primeira das 2 colunas da porta de cada lote
/** A primeira coluna de cada porta da sala. */
export const colunasDe = (a: Sala) => a.vaos ?? a.portas.map((k) => PORTA_SLOT[k])
/** As portas que a sala mostra: `fechada` é a que ficou sem nenhuma (`portas` e `vaos` guardam a última, por onde ela se liga ao resto). */
export const vaosDe = (a: Sala) => (a.fechada ? [] : colunasDe(a))
/** O lote da porta que começa na coluna x; -1 fora dos lotes. */
export const loteDaPorta = (x: number) => (x > SLOTS[0] && x < SLOTS[3] - 1 ? [2, 1, 0].find((k) => x >= SLOTS[k])! : -1)
/** Cabe uma porta na coluna x no chão de uma sala com esses lotes? Entre lotes da mesma sala não há parede. */
export const cabeNaSala = (x: number, slots: number[]) => x > SLOTS[slots[0]] && x + 1 < SLOTS[slots.at(-1)! + 1]
/** Uma porta na parede entre duas salas vizinhas da mesma fileira: a parede `b` (entre os lotes b - 1 e b), na linha `y`. */
export type Passagem = { lado: Lado; b: number; y: number }
/** Uma porta numa parede de fora, do salão ou de uma sala: o primeiro tile dela na parede; `v`: parede de pé (o vão tem 2 de altura), senão deitada (2 de largura). */
export type PortaFora = { x: number; y: number; v: boolean }
const LINHAS_ANEXO = { cima: [-7, -1], baixo: [13, 19], cima2: [-14, -8], baixo2: [20, 26] }
/** Os lotes de cada lado. No prédio do oeste contam de cima para baixo a partir de -1: os do meio, 0 a 2, vieram antes. */
export const lotesDe = (lado: Lado) => lado === 'oeste' ? [-1, 0, 1, 2, 3] : [0, 1, 2]
/** Preço por lote. */
type Anexo = { uso: UsoAnexo; lado: Lado; nome: string; desc: string; preco: number }
const DA_TAVERNA: Anexo[] = [
  { uso: 'vinho', lado: 'cima', nome: 'Winery', desc: 'Expensive wine that brings in drinkers', preco: 4000 },
  { uso: 'peixe', lado: 'cima', nome: 'Fish farm', desc: 'Fish that brings in food lovers', preco: 3500 },
  { uso: 'hospedagem', lado: 'baixo', nome: 'Guest rooms', desc: 'Families eat, then pay for a long stay', preco: 2000 },
  { uso: 'casais', lado: 'baixo', nome: 'Couples lounge', desc: 'Couples drink, then pay more for a short stay', preco: 2500 },
  ...(['cima', 'baixo'] as const).flatMap((lado) => [
    { uso: 'salao' as const, lado, nome: 'Empty room', desc: 'Walls and its own door', preco: 2000 },
    { uso: 'principal' as const, lado, nome: 'Main room', desc: 'No wall: a bigger tavern', preco: 2000 },
  ]),
]
/** O prédio do outro lado da rua aceita todos os usos, pelo mesmo preço; só não dá para crescer o salão até lá. */
// as fileiras de trás são como as da frente
export const ANEXOS: Anexo[] = [...DA_TAVERNA, ...(['vinho', 'peixe', 'hospedagem', 'casais', 'salao'] as const).map((uso) => ({ ...DA_TAVERNA.find((a) => a.uso === uso)!, lado: 'oeste' as const })), ...DA_TAVERNA.map((a) => ({ ...a, lado: a.lado === 'cima' ? 'cima2' as const : 'baixo2' as const }))]
/** As salas do mesmo uso coladas no lote k: é com elas que ele se junta quando expande. */
export const vizinhas = (salas: Sala[], k: number, uso: UsoAnexo) => salas.filter((a) => a.uso === uso && a.slots.some((n) => Math.abs(n - k) === 1))
/** Compra o lote k. Expandir tira a parede para as vizinhas do mesmo uso (as duas viram uma, se for o do meio) e usa a porta delas; novo é sala à parte, com porta. O salão principal sempre se junta e não tem porta. */
export function compraSlot(salas: Sala[], k: number, uso: UsoAnexo, expande: boolean): Sala[] {
  const [dona, outra] = expande || uso === 'principal' ? vizinhas(salas, k, uso) : []
  if (!dona) return [...salas, { uso, t: 0, slots: [k], portas: uso === 'principal' ? [] : [k] }]
  const abertas = [...vaosDe(dona), ...(outra ? vaosDe(outra) : [])], emendadas = !!(dona.fechada || outra?.fechada)
  if (emendadas && abertas.length) delete dona.fechada, (dona.vaos = abertas), (dona.portas = abertas.map(loteDaPorta)) // uma das duas estava sem porta: valem as da outra
  else if (dona.vaos || outra?.vaos) dona.vaos = [...colunasDe(dona), ...(outra ? colunasDe(outra) : [])]
  if (outra?.extras) dona.extras = (dona.extras ?? 0) + outra.extras
  dona.slots = [...dona.slots, k, ...(outra?.slots ?? [])].sort()
  if (!emendadas || !abertas.length) dona.portas = [...dona.portas, ...(outra?.portas ?? [])]
  return salas.filter((a) => a !== outra)
}
/** Tira o lote k da sala dele, para virar outra coisa. O que sobra de cada lado vira sala à parte, e a que ficou sem porta ganha uma no primeiro lote que `abre` deixar; se nenhum deixar, undefined: não dá para mexer. */
export function tiraSlot(salas: Sala[], k: number, abre: (slot: number) => boolean): Sala[] | undefined {
  const dona = salas.find((a) => a.slots.includes(k))!
  const partes = [dona.slots.filter((n) => n < k), dona.slots.filter((n) => n > k)].filter((p) => p.length).map((slots): Sala => {
    const ficam = dona.portas.flatMap((n, i) => (slots.includes(n) && (!dona.vaos || cabeNaSala(dona.vaos[i], slots)) ? [i] : [])), portas = ficam.map((i) => dona.portas[i])
    const parte: Sala = { ...dona, slots, portas: portas.length || dona.uso === 'principal' ? portas : slots.filter(abre).slice(0, 1) }
    delete parte.vaos, delete parte.extras
    if (dona.vaos && ficam.length) parte.vaos = ficam.map((i) => dona.vaos![i])
    const extras = Math.min(dona.extras ?? 0, portas.length - 1)
    if (extras > 0) parte.extras = extras
    return parte
  })
  return partes.every((p) => p.portas.length || p.uso === 'principal') ? [...salas.filter((a) => a !== dona), ...partes] : undefined
}
/** Trocar o uso de uma sala ou de um terreno (botão Zone) custa metade do preço de um novo; o que havia ali se perde. */
export const precoTroca = (preco: number) => Math.ceil(preco / 2)
/** Save de antes dos lotes: o prédio ocupava os dois da direita, e a ala (true: com o mesmo uso), o da esquerda. */
export function salasDeAntes(a: { uso: UsoAnexo; t: number; ala?: true | { uso: UsoAnexo; t: number } }): Sala[] {
  const ala = a.ala === true ? { uso: a.uso, t: 0 } : a.ala, junta = ala?.uso === a.uso
  return [{ uso: a.uso, t: a.t, slots: junta ? [0, 1, 2] : [1, 2], portas: [1] }, ...(ala && !junta ? [{ ...ala, slots: [0], portas: [0] }] : [])]
}
type Retangulo = [number, number, number, number]
/** Uma sala no mapa: `tiles` com as paredes, `caixa` o mesmo em pixels, `chao` o piso, `vao` onde a parede da taverna foi aberta (salão principal), `porta` a linha da porta da rua (prédio do oeste). */
export type Comodo = { lado: Lado; uso: UsoAnexo; sala: Sala; tiles: Retangulo; caixa: Retangulo; chao: Retangulo; vao?: Retangulo; porta?: number; quartos: number[] }
/** Números dos quartos do lote k: os de baixo, os do meio do prédio do oeste, os da segunda fileira de baixo e os das pontas do prédio, nessa ordem. */
export const quartosDoLote = (lado: Lado, k: number) => Array.from({ length: QUARTOS }, (_, n) => (lado === 'oeste' ? (k < 0 ? 9 : k > 2 ? 10 : k + 3) : lado === 'baixo2' ? k + 6 : k) * QUARTOS + n)
export const caixaSlot = (lado: Lado, de: number, ate = de): Retangulo => { if (lado === 'oeste') return [-144, (7 * de - 3) * 16, 0, (7 * ate + 5) * 16]; const [y0, y1] = LINHAS_ANEXO[lado]; return [SLOTS[de] * 16, y0 * 16, (SLOTS[ate + 1] + 1) * 16, (y1 + 1) * 16] }
export const comodos = (lado: Lado, salas: Sala[] = []): Comodo[] => salas.map((sala) => {
  const { uso, slots } = sala, caixa = caixaSlot(lado, slots[0], slots.at(-1)), [x0, topo, x1] = caixa, cima = emCima(lado), quartos = uso in ESTADIA ? slots.flatMap((k) => quartosDoLote(lado, k)) : []
  if (lado === 'oeste') { // 7 linhas por lote, e a parede de baixo é a de cima do próximo; quartos têm uma linha a mais de chão, com o corredor no alto. A porta fica sempre na primeira linha de chão: nos quartos, a do corredor
    const y = topo / 16, alto = quartos.length ? 1 : 2
    return { lado, uso, sala, caixa, tiles: [x0 / 16, y, x1 / 16 - 1, y + 7], chao: [x0 + 16, (y + alto) * 16, x1 - 16, (y + 7) * 16], porta: y + alto, quartos }
  }
  const [y0, y1] = LINHAS_ANEXO[lado]
  return {
    lado, uso, sala, caixa, tiles: [x0 / 16, y0, x1 / 16 - 1, y1],
    chao: [x0 + 16, (cima ? y0 + 2 : y0) * 16, x1 - 16, (cima ? y1 + 2 : y1) * 16], // em cima a parede do fundo tem 2 tiles, e a da porta, 1: o chão toma a outra linha
    vao: uso === 'principal' ? [lado in FRENTE ? x0 + 16 : Math.max(SALAO[0], x0 + 16), cima ? (y1 + 1) * 16 : y0 * 16 - 16, x1 - 16, cima ? (y1 + 3) * 16 : y0 * 16] : undefined,
    quartos,
  }
})
/** O que as salas de cima produzem: `porcoes` por lote de terreno a cada `tempo`, sem custo. Não se vende na loja nem é favorito de ninguém em especial: todos aceitam. */
export const DOS_ANEXOS: Receita[] = [
  { id: 'vinho', nome: 'Wine', icone: 'V', onde: 'barril', custo: 0, tempo: 40, porcoes: 4, preco: 50, dia: ANEXO_DESDE, alcool: true },
  { id: 'peixe', nome: 'Grilled fish', icone: 'X', onde: 'forno', custo: 0, tempo: 30, porcoes: 6, preco: 24, dia: ANEXO_DESDE },
]
/** Inventário (dia 22): a comida que há e a que dá para recolher. Do dia 28, também as encomendas. */
export const INVENTARIO_DESDE = 22
export const ENCOMENDAS_DESDE = 28
/** Comida para viagem: `n` porções do prato por `paga`; vale só no dia. */
export type Encomenda = { id: string; n: number; paga: number }
export const MAX_ENCOMENDAS = 3
/** Prato caro de fazer: fornalha, alquimia, vinho e peixe. A encomenda dele paga bem mais. */
export const ehFino = (r: Receita) => !!r.fornalha || daAlquimia(r) || DOS_ANEXOS.includes(r)
export const bonusEncomenda = (r: Receita) => ehFino(r) ? 2.5 : 1.5
/** Encomendas do dia: toda manhã o quadro troca inteiro, com MAX_ENCOMENDAS novas. No máximo uma é de prato simples; com 0,63 por sorteio, ela aparece em 75% dos quadros, e os finos ficam com 75% das encomendas. Vinho ou peixe só para quem produz; o que é barato demais ninguém encomenda. */
export function novasEncomendas(nivel: number, usos: (UsoAnexo | undefined)[] = [], sorte: () => number = Math.random): Encomenda[] { // nivel: até que dia os pratos estão liberados (no modo avançado, todos)
  const lista: Encomenda[] = [], um = <T,>(l: T[]) => l[Math.floor(sorte() * l.length)]
  const pratos = [...RECEITAS.filter((r) => r.dia <= nivel && r.id !== 'maca' && r.preco >= 7), ...DOS_ANEXOS.filter((r) => usos.includes(r.id as UsoAnexo))]
  while (lista.length < MAX_ENCOMENDAS) {
    const livres = pratos.filter((r) => !lista.some((e) => e.id === r.id)), fino = lista.some((e) => RECEITAS.some((r) => r.id === e.id && !ehFino(r))) || sorte() < 0.63
    const r = um(livres.filter((r) => ehFino(r) === fino)) ?? um(livres), n = Math.min(MAX_BALCAO, Math.round(r.porcoes * um([1, 1.5, 2]) * (DOS_ANEXOS.includes(r) ? 2 : 1)))
    lista.push({ id: r.id, n, paga: Math.round(n * r.preco * bonusEncomenda(r) / 5) * 5 })
  }
  return lista
}
/** Encomendas da safra (dia 38): matéria-prima crua da despensa, sem cozinhar. */
export const SAFRA_DESDE = 38
export const MAX_SAFRA = 3
export type EncomendaSafra = { id: Insumo; n: number; paga: number }
/** Ouro por unidade de cada matéria-prima numa encomenda da safra. */
export const PRECO_SAFRA: Record<Insumo, number> = { cevada: 10, trigo: 8, uva: 15, mel: 12, ovo: 10 }
/** Toda manhã, MAX_SAFRA matérias-primas diferentes. De 2 a 4 colheitas ou lotes: as maiores pedem um estoque de comida para caber na despensa. */
export function novasSafras(sorte: () => number = Math.random): EncomendaSafra[] {
  const livres = Object.keys(INSUMOS) as Insumo[]
  return Array.from({ length: MAX_SAFRA }, () => {
    const id = livres.splice(Math.floor(sorte() * livres.length), 1)[0]
    const tamanhos = id === 'mel' || id === 'ovo' ? [2 * LOTE_CRIACAO, 3 * LOTE_CRIACAO, 4 * LOTE_CRIACAO] : [2 * COLHEITA, 3 * COLHEITA, 4 * COLHEITA]
    const n = tamanhos[Math.floor(sorte() * tamanhos.length)]
    return { id, n, paga: n * PRECO_SAFRA[id] }
  })
}
/** Parte das chegadas que vem só pelo que o prédio de cima produz, enquanto houver no balcão. */
export const FOCO_ANEXO = 0.25
/** Quartos por lote: o lote k tem os de número 2k e 2k + 1. */
export const QUARTOS = 2
/** Segundos no quarto e preço por pessoa: a família fica muito, o casal pouco e paga mais. */
export const ESTADIA = { hospedagem: { tempo: 40, preco: 30 }, casais: { tempo: 12, preco: 45 } }
/** Chance de a próxima chegada vir pelo quarto livre, por lote que a sala ocupa; o casal vem mais quando há show. */
export const chanceQuarto = (uso: 'hospedagem' | 'casais', comShow: boolean, lotes = 1) => (uso === 'casais' && comShow ? 0.2 : 0.1) * lotes
/** Primeiro destes quartos sem ninguém com reserva. */
export const quartoLivre = (ocupados: (number | undefined)[], quartos: number[]) => quartos.find((k) => !ocupados.includes(k))
/** Fazenda abandonada à direita da taverna: 6 terrenos (áreas 9 a 14) em 3 linhas e 2 colunas, com corredores entre eles.
 * De alto a baixo: a altura da taverna (0 a 208) mais um quarto do espaço acima e um quarto do de baixo (24 de cada). */
export const FAZENDA_DESDE = 18
export const PLOT_0 = 9
/** Do dia MAIS_PLOTS_DESDE, mais uma linha em cima (15 e 16), uma embaixo (17 e 18) e duas colunas à direita, nas 5 linhas (19 a 28). Do dia LINHAS_DESDE, outra linha de 4 em cima de tudo (29 a 32), outra embaixo (33 a 36) e uma coluna de 7 junto da estrada (37 a 43). Não são abandonados: até a compra é o mato de sempre, só com o preço escrito. */
export const MAIS_PLOTS_DESDE = 22
export const LINHAS_DESDE = 44
export const PLOTS = Array.from({ length: 35 }, (_, n) => PLOT_0 + n)
/** Estrada na ponta direita, depois da fazenda: a plateia dos shows passa a chegar e ir embora por ela. Não traz mais gente. */
export const ESTRADA_DESDE = 23
export const PRECO_ESTRADA = 1500
export const plotDesde = (k: number) => (k < 15 ? FAZENDA_DESDE : k < 29 ? MAIS_PLOTS_DESDE : LINHAS_DESDE)
export type Uso = 'horta' | 'patio' | 'palco' | 'apiario' | 'galinheiro' | 'arena' | 'cogumelos'
export const CHAOS = ['areia', 'grama', 'pedra'] as const // chão da arena grande
export type Chao = typeof CHAOS[number]
/** Canteiros que se plantam: a horta e o de cogumelos, que só dá cogumelo. */
export const ehCanteiro = (uso: Uso) => uso === 'horta' || uso === 'cogumelos'
export type Plot = { uso: Uso; cultura?: string; fase?: 'plantar' | 'seca' | 'crescendo'; t?: number; ultima?: string; artistas?: string[]; chao?: Chao } // chao: só a arena // ultima: o que o fazendeiro replanta
/** Colmeias e galinheiro produzem sozinhos: LOTE_CRIACAO a cada TEMPO_CRIACAO segundos de dia aberto, à espera de quem recolha. */
export const CRIACOES: Partial<Record<Uso, Insumo>> = { apiario: 'mel', galinheiro: 'ovo' }
export const LOTE_CRIACAO = 8
export const TEMPO_CRIACAO = 80
/** O que há no terreno antes de comprar: plantação podre e cacareco, alternados. */
export const abandonado = (k: number): 'podre' | 'cacareco' => [9, 12, 13].includes(k) ? 'podre' : 'cacareco'
export const precoPlot = (uso: Uso, comprados: number) => ({ horta: 300, cogumelos: 300, patio: 300, palco: 650, arena: 850, apiario: 450, galinheiro: 450 })[uso] + 150 * comprados
/** O que se planta: vira COLHEITA porções do prato, por muito menos do que comprar pronto, ou, com `da`, matéria-prima para a despensa. */
export const CULTURAS: { id: string; nome: string; custo: number; da?: Insumo }[] = [
  { id: 'maca-crua', nome: 'Apples', custo: 5 },
  { id: 'cogumelo', nome: 'Mushrooms', custo: 9 },
  { id: 'torta', nome: 'Berries', custo: 16 },
  { id: 'pao-cevada', nome: 'Barley', custo: 20, da: 'cevada' }, // o id é o de antes: os campos já plantados continuam valendo
  { id: 'trigo', nome: 'Wheat', custo: 15, da: 'trigo' },
  { id: 'uva', nome: 'Grapes', custo: 30, da: 'uva' },
]
export const COLHEITA = 12
export const CRESCE = 45 // segundos depois de regar
export const proximaAcao = (p: Plot) => CRIACOES[p.uso] ? (p.t ?? 0) < TEMPO_CRIACAO ? 'esperar' as const : 'colher' as const : !p.cultura ? 'escolher' as const : p.fase === 'plantar' ? 'plantar' as const : p.fase === 'seca' ? 'regar' as const : (p.t ?? 0) < CRESCE ? 'esperar' as const : 'colher' as const
/** Área onde cai o ponto (x, y): 0 a 8 no salão, 9 a 43 na fazenda; -1 fora delas. */
export function areaEm(x: number, y: number) {
  if (x >= 480) return PLOTS.find((k) => { const [a, b, c, d] = caixaArea(k); return x >= a && x < c && y >= b && y < d }) ?? -1
  const [x0, y0, x1, y1] = SALAO
  if (x < x0 || x >= x1 || y < y0 || y >= y1) return -1
  return Math.floor(((y - y0) / (y1 - y0)) * 3) * 3 + Math.floor(((x - x0) / (x1 - x0)) * 3)
}
/** Retângulo da área k em pixels: [x0, y0, x1, y1]. */
export function caixaArea(k: number): [number, number, number, number] {
  if (k >= PLOT_0) {
    const n = k - PLOT_0, [coluna, linha] = k >= 37 ? [4, k - 39] : k >= 29 ? [(k - 29) % 4, k < 33 ? -2 : 4] : [(n % 2) + (k >= 19 ? 2 : 0), [0, 1, 2, -1, 3, -1, 0, 1, 2, 3][Math.floor(n / 2)]]
    const x = 496 + coluna * 72, y = -24 + linha * 88
    return [x, y, x + 64, y + 80]
  }
  const [x0, y0, x1, y1] = SALAO, w = (x1 - x0) / 3, h = (y1 - y0) / 3
  return [x0 + (k % 3) * w, y0 + Math.floor(k / 3) * h, x0 + ((k % 3) + 1) * w, y0 + (Math.floor(k / 3) + 1) * h]
}

/** Terrenos lado a lado, na mesma linha da fazenda. */
export const terrenoVizinho = (a: number, b: number) => { const [ax, ay] = caixaArea(a), [bx, by] = caixaArea(b); return ay === by && Math.abs(ax - bx) === 72 }
/** Os palcos grandes, dados os terrenos deles: dois lado a lado viram um só (no máximo dois), da esquerda para a direita. */
export function juntaPalcos(plots: readonly number[]): number[][] {
  const grupos: number[][] = []
  for (const k of [...plots].sort((a, b) => caixaArea(a)[1] - caixaArea(b)[1] || caixaArea(a)[0] - caixaArea(b)[0])) {
    const g = grupos.at(-1)
    if (g?.length === 1 && terrenoVizinho(g[0], k)) g.push(k)
    else grupos.push([k])
  }
  return grupos
}

/** Experiência (0 a 5) de um anão, dada quando ele vai embora. Não servido: 0. Servido com tudo limpo: 3, e 3,5 se esperou pouco.
 * Do dia ESCOLHA_DESDE, ter escolha soma: 2 favoritos no balcão ao mesmo tempo +1, 3 ou mais +1,5. Bom show no salão: +0,5.
 * A espera desconta aos poucos (ver descontoEspera). A sujeira que ficou no chão conta pelo pior momento da visita; a espera, pela visita inteira. Cada briga que ninguém separou tira 1. */
export const ESCOLHA_DESDE = 9
export const bonusEscolha = (opcoes: number) => (opcoes >= 3 ? 1.5 : opcoes >= 2 ? 1 : 0)
/** Cardápio variado: comidas e bebidas diferentes nos balcões ao mesmo tempo. Vale desde o dia 1 e para todos: 5 ou mais +0,5, 9 ou mais +1, 12 ou mais +1,5. */
export const bonusVariedade = (n: number) => (n >= 12 ? 1.5 : n >= 9 ? 1 : n >= 5 ? 0.5 : 0)
/** Do dia DECOR_DESDE a decoração faz mais que dar fama: melhora a visita e faz o anão comprar de novo. */
export const DECOR_DESDE = 15
/** Decoração (soma da fama dos enfeites): salão bonito deixa a visita melhor, +0,25 a cada 10, até +1,5. */
export const bonusDecor = (decor: number) => Math.min(1.5, Math.floor(decor / 10) * 0.25)
/** Decoração também anima: vale como graça extra no show (até 3, como um artista dos bons). */
export const gracaDecor = (decor: number) => Math.min(3, decor / 15)
/** Quanto a espera tira da nota. `paciencia`: fração da paciência gasta na visita. Até metade não tira nada. */
export const descontoEspera = (paciencia: number) => (paciencia > 0.9 ? 1.5 : paciencia > 0.7 ? 1 : paciencia > 0.5 ? 0.5 : 0)
/** Quem esperou menos de um quarto da paciência sai mais contente. */
export const bonusRapidez = (paciencia: number) => (paciencia < 0.25 ? 0.5 : 0)
/** Segundos que uma mancha ou pegada fica no chão antes de incomodar: quem limpa logo não perde nada. */
export const SUJEIRA_TOLERA = 10
export const descontoSujeira = (n: number) => Math.min(1, n * 0.25)
/** Graça mínima do artista no salão para o show contar na nota de quem come. */
export const SHOW_BOM = 2
export const BONUS_SHOW = 0.5
/** Comeu algo fora do gosto dele porque o que queria não estava no balcão. */
export const PENA_PRATO = 0.5
export function exp(o: { servido: boolean; paciencia: number; sujeira: number; opcoes: number; variedade?: number; dia: number; decor?: number; brigas?: number; incomodo?: boolean; acompanhado?: boolean; show?: boolean; outroPrato?: boolean }) { // acompanhado: queria ficar sozinho e acabou numa mesa
  if (!o.servido) return 0
  const n = 3 + (o.dia >= ESCOLHA_DESDE ? bonusEscolha(o.opcoes) : 0) + bonusVariedade(o.variedade ?? 0) + (o.dia >= DECOR_DESDE ? bonusDecor(o.decor ?? 0) : 0) + bonusRapidez(o.paciencia) + (o.show ? BONUS_SHOW : 0) - descontoSujeira(o.sujeira) - descontoEspera(o.paciencia) - (o.brigas ?? 0) - (o.incomodo ? 1 : 0) - (o.acompanhado ? PENA_MESA : 0) - (o.outroPrato ? PENA_PRATO : 0)
  return Math.max(0, Math.min(5, n))
}

/** Gorjeta só existe a partir deste dia. */
export const GORJETA_DESDE = 4
/** Experiência do cliente (0,25 a 1): cada sujeira à vista (mancha, pegada, mesa suja) tira um quarto. */
export const experiencia = (sujeira: number) => Math.max(0.25, 1 - 0.25 * sujeira)

/** Uma cadeira disponível ao fim da refeição dá um único bônus, antes do multiplicador VIP. */
export const BONUS_CADEIRA = 1
/** Grupos de anões: do dia GRUPOS_DESDE (só duplas; até 3 e até 4 nos dias seguintes), parte das chegadas. Só sentam juntos e, juntos, dão gorjeta maior. */
export const GRUPOS_DESDE = 12
export const GRUPOS_3_DESDE = 14
export const GRUPOS_4_DESDE = 16
/** Maior grupo que pode chegar no dia; o menor é sempre 2. */
export const maxGrupo = (dia: number) => dia >= GRUPOS_4_DESDE ? 4 : dia >= GRUPOS_3_DESDE ? 3 : 2
export const CHANCE_GRUPO = 0.3
/** A maioria dos grupos é dupla: só esta parte vem com 3 ou mais (quando o dia já deixa). */
export const CHANCE_GRUPO_GRANDE = 0.25
/** Tamanho do grupo que chega; `grande` e `qual` são sorteios de 0 a 1. */
export const tamanhoGrupo = (dia: number, grande: number, qual: number) => maxGrupo(dia) > 2 && grande < CHANCE_GRUPO_GRANDE ? 3 + Math.floor(qual * (maxGrupo(dia) - 2)) : 2
export const BONUS_GRUPO = 1.5
/** Grupo sentado a uma mesa comprida: em cima do bônus de grupo. */
export const BONUS_LONGA = 1.5
export function gorjeta(o: { dia: number; preco: number; fama: number; sujeira: number; cadeiraLivre: boolean; espera: number; publicoMisturado?: boolean; vip: boolean; grupo?: boolean; longa?: boolean }) {
  if (o.dia < GORJETA_DESDE) return 0
  const base = Math.round(o.preco * (0.2 + o.fama / 150))
  const valor = Math.max(1, Math.round(base * experiencia(o.sujeira)))
  return Math.max(1, Math.round((valor + (o.cadeiraLivre ? BONUS_CADEIRA : 0)) * Math.max(0, 1 - o.espera / (o.vip ? PACIENCIA_VIP : PACIENCIA)) * (o.dia >= PUBLICO_DESDE && o.publicoMisturado ? 0.5 : 1) * (o.grupo ? BONUS_GRUPO * (o.longa ? BONUS_LONGA : 1) : 1))) * (o.vip ? 3 : 1)
}

/** Comida pronta na loja: mais cara que cozinhar, mas chega na hora. */
export const precoPronto = (r: Receita) => Math.round(r.custo * 1.5) + 5
/** Bar (mesa de balcão, sem cadeira do outro lado): mais barato que a mesa comum. */
export const PRECO_BAR = 14
/** Balcão triplo: 3 pratos no espaço de 2 balcões. Custa mais que 3 balcões: o que ele poupa é chão. */
export const TRIPLO_DESDE = 26
export const PRECO_TRIPLO = 90
/** Mesa comprida: 2 tiles de largura, os mesmos 6 lugares de duas mesas coladas. Os grupos preferem ela e dão mais gorjeta (BONUS_LONGA). */
/** Mesa com quatro cadeiras numa compra só (o 5º móvel a abrir): custa o mesmo que as cinco peças separadas. */
export const CONJUNTO_DESDE = 15
export const PRECO_CONJUNTO = 60
export const LONGA_DESDE = 17
export const PRECO_LONGA = 35
/** Poltrona de leitura: lugar sem mesa, só para quem veio ficar sozinho, com comida ou bebida. */
export const LEITURA_DESDE = 15
export const PRECO_LEITURA = 35
/** Rede: um dia calmo, quando a fila na porta começa e cadeira presa por dorminhoco passa a fazer falta. */
export const REDE_DESDE = 21
/** Canto de bar: vira o bar para cima, com um lugar na frente e dois do lado de fora. */
export const CANTO_DESDE = 23
export const PRECO_CANTO = 28
export const precoMovel = (m: (typeof MOVEIS)[number], tem: number) => m.base + m.sobe * tem

type P = [number, number]
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]
/** Quem tem rota anda; rota impossível (vazia, com `ate`) também conta: `anda()` tenta de novo e, por fim, teletransporta. */
export const andando = (rota: P[] & { ate?: P }) => rota.length > 0 || rota.ate !== undefined

/** Tira da fila a próxima tarefa do Henridu: a mais perto dele. Briga passa na frente de tudo e preparo (alquimia/fornalha) na frente da limpeza, senão a poção espera o salão inteiro ficar limpo. */
export function proximaTarefa<T extends { tipo: string }>(fila: T[], longe: (t: T) => number): T | undefined {
  const vez = ['briga', 'alquimia'].map((tipo) => fila.filter((t) => t.tipo === tipo)).find((g) => g.length) ?? fila
  if (!vez.length) return
  return fila.splice(fila.indexOf(vez.reduce((a, b) => (longe(b) < longe(a) ? b : a))), 1)[0]
}

/** Nome que cabe numa linha: curto fica inteiro; longo vira primeiro nome e inicial ("Grikk Quickfingers" vira "Grikk Q."; "Tikki the Kobold", "Tikki"). */
export const nomeCurto = (nome: string, max = 14) => {
  if (nome.length <= max) return nome
  const [primeiro, segundo] = nome.split(' ')
  return segundo && /^[A-Z]/.test(segundo) ? `${primeiro} ${segundo[0]}.` : primeiro
}
/** Card trancado: curto para caber numa linha sem perder o número do dia. */
export const travaDia = (dia: number) => `From day ${dia}`

/** O que abre num dia, para o "Unlocks tomorrow" do fim do dia (pratos, alquimia e fornalha já são anunciados à parte). Só nomes, sem números (menos o tamanho dos grupos). */
export const NOVIDADES = ['areas', 'grupos', 'grupos3', 'grupos4', 'banco', 'equipe', 'neve', 'lareira', 'decor', 'coleta', 'palcos', 'estoque', 'brigas', 'cozinheiro', 'dorminhocos', 'fazenda', 'fazendeiro', 'apostas', 'seguranca', 'conserto', 'financas', 'politicas', 'forasteiros', 'fila', 'estilo', 'uniforme', 'chapeus', 'cor', 'materiais', 'doisEstilos', 'anexos', 'maisPlots', 'estrada', 'festas', 'inventario', 'encomendas', 'safra', 'tapete', 'triplo', 'predio', 'entrada', 'fileira', 'linhas', 'taxas', 'varios', 'regras', 'pote', 'longa', 'rede', 'canto', 'cervejaria', 'deposito', 'dardos', 'leitura', 'arena', 'conjunto'] as const
export type Novidade = (typeof NOVIDADES)[number]
/** No modo avançado as ferramentas e os painéis já estão todos abertos no dia 1: só isto, o público e os problemas, ainda chega com os dias. */
export const CHEGA_COM_O_DIA: readonly Novidade[] = ['grupos', 'grupos3', 'grupos4', 'neve', 'brigas', 'dorminhocos', 'forasteiros', 'fila']
export const novidades = (dia: number, forasteirosDesde: number): Novidade[] => {
  const quando: Record<Novidade, number> = {
    arena: ARENA_DESDE, conjunto: CONJUNTO_DESDE, areas: EXPANSAO_DESDE, grupos: GRUPOS_DESDE, grupos3: GRUPOS_3_DESDE, grupos4: GRUPOS_4_DESDE, banco: BANCO_DESDE, equipe: EMPREGADOS_DESDE, neve: NEVE_DESDE, lareira: NEVE_DESDE,
    decor: DECOR_DESDE, coleta: FUNCAO_DESDE.coleta, cozinheiro: FUNCAO_DESDE.cozinha, fazendeiro: FUNCAO_DESDE.fazenda, seguranca: FUNCAO_DESDE.seguranca, conserto: FUNCAO_DESDE.conserto, financas: FINANCAS_DESDE, politicas: POLITICAS_DESDE, fila: FILA_PORTA_DESDE, estilo: ESTILO_DESDE, uniforme: UNIFORME_DESDE, chapeus: CHAPEU_DESDE, cor: COR_DESDE, materiais: MATERIAL_DESDE, doisEstilos: DOIS_ESTILOS_DESDE, anexos: ANEXO_DESDE, palcos: ENTRETENIMENTO_DESDE, estoque: ESTOQUE_DESDE, brigas: BRIGA_DESDE, dorminhocos: SONO_DESDE, fazenda: FAZENDA_DESDE, maisPlots: MAIS_PLOTS_DESDE, estrada: ESTRADA_DESDE, festas: FESTAS_DESDE, inventario: INVENTARIO_DESDE, encomendas: ENCOMENDAS_DESDE, safra: SAFRA_DESDE, tapete: TAPETE_DESDE, pote: POTE_DESDE, longa: LONGA_DESDE, rede: REDE_DESDE, canto: CANTO_DESDE, cervejaria: CERVEJARIA_DESDE, deposito: DEPOSITO_DESDE, dardos: DARDOS_DESDE, leitura: LEITURA_DESDE, triplo: TRIPLO_DESDE, predio: PREDIO_DESDE, fileira: FILEIRA_DESDE, taxas: TAXAS_DESDE, varios: VARIOS_DESDE, regras: REGRAS_DESDE, linhas: LINHAS_DESDE, entrada: ENTRADA_DESDE, apostas: APOSTAS_DESDE, forasteiros: forasteirosDesde,
  }
  return NOVIDADES.filter((n) => quando[n] === dia)
}

/** Balão ao sair depois de comer, pela nota da visita: amou (coração), gostou (joinha), mais ou menos, não gostou. */
export type EmoteNota = 'amor' | 'joinha' | 'meh' | 'ruim'
export const emoteDaNota = (nota: number): EmoteNota => nota >= 4 ? 'amor' : nota >= 3 ? 'joinha' : nota >= 2 ? 'meh' : 'ruim'
/** Balão de quem espera: ampulheta (vai embora logo) nos últimos 25% da paciência. */
export const emoteDaEspera = (t: number, paciencia: number) => t > paciencia * 0.75 ? 'espera' as const : undefined

/** Depois de fechar: quantos segundos de jogo esperar os últimos clientes antes de mandar todos embora, e de novo antes de esvaziar à força. */
export const FECHA_FORCADO = 20
/** Salário de quem é dispensado: a parte do dia que trabalhou, mais o que já tinha ganhado hoje, até um dia inteiro. */
export const salarioParcial = (valor: number, desde: number, agora: number, antes = 0) => Math.max(antes, Math.min(valor, antes + valor * Math.min(1, Math.max(0, agora - desde) / DIA)))
/** 0 aberto, 1 fechando (espera os últimos), 2 manda quem sobrou embora, 3 esvazia tudo para o dia fechar de qualquer jeito. */
export const fechamento = (relogio: number) => relogio < DIA ? 0 : relogio < DIA + FECHA_FORCADO ? 1 : relogio < DIA + 2 * FECHA_FORCADO ? 2 : 3

/** Rolagem pela borda: mouse a menos de `margem` (fração da largura do canvas) de um lado empurra a câmera para lá. */
export const bordaCamera = (frac: number, margem = 0.05) => frac < margem ? -1 : frac > 1 - margem ? 1 : 0

/** Do dia da expansão em diante a câmera também sobe e desce: 5 tiles para cada lado a partir de `meio`, 10 do dia da fazenda. Antes, fica travada. */
export const limitesCameraY = (dia: number, meio: number): [number, number] => dia >= FAZENDA_DESDE ? [meio - 160, meio + 160] : dia >= EXPANSAO_DESDE ? [meio - 80, meio + 80] : [meio, meio]

/** Conta do dia: o que entrou (vendas e gorjetas) menos o que saiu para servir (comida, ingredientes, reposição) e os salários. Móveis e áreas são investimento e ficam de fora. */
export const contaDoDia = (o: { vendas: number; gorjetas: number; custos: number; salarios: number }) => {
  const ganho = o.vendas + o.gorjetas, custo = o.custos + o.salarios
  return { ganho, custo, lucro: ganho - custo }
}

/** O corpo inteiro (o ponto e `folga` px para cada lado) está em chão liberado? Fora do salão (rua, porta) conta como livre. */
export const corpoLivre = (x: number, y: number, areas: number[], folga = 6) => [x - folga, x, x + folga].every((px) => { const k = areaEm(px, y); return k < 0 || areas.includes(k) })

/** O ponto, se está em chão liberado; senão o ponto liberado mais perto (4 px para dentro da borda, o meio de uma célula da grade). */
export function pisavel([x, y]: [number, number], areas: number[]): [number, number] {
  if (areas.includes(areaEm(x, y))) return [x, y]
  const longe = ([px, py]: [number, number]) => Math.hypot(px - x, py - y)
  return areas.map((k): [number, number] => {
    const [x0, y0, x1, y1] = caixaArea(k)
    return [Math.min(x1 - 4, Math.max(x0 + 4, x)), Math.min(y1 - 4, Math.max(y0 + 4, y))]
  }).reduce((a, b) => (longe(b) < longe(a) ? b : a))
}

/** Um dia fechado, guardado no save para o painel de finanças. */
export type DiaFechado = { dia: number; vendas: number; gorjetas: number; custos: number; salarios: number; lucro: number; servidos: number; bravos: number; vips: number; nota: number | null; avaliados?: number; fama: number; taxas?: Record<Margem, { margem: number; n: number; g: number }> }
/** A nota da taverna: PESO_RECENTE é a média das visitas dos últimos 7 dias (hoje incluso), o resto a de todas. Save antigo não tem `avaliados`: vale quem foi servido. */
export const PESO_RECENTE = 0.6
export function notaDaTaverna(todas: { soma: number; n: number }, h: DiaFechado[], dia: number, hoje: { soma: number; n: number }): number | undefined {
  if (!todas.n) return
  let { soma, n } = hoje
  for (const d of h) if (d.dia > dia - 7 && d.dia < dia && d.nota !== null) { const k = d.avaliados ?? d.servidos; soma += d.nota * k; n += k }
  const geral = todas.soma / todas.n
  return n ? PESO_RECENTE * (soma / n) + (1 - PESO_RECENTE) * geral : geral
}
/** Margens (dia 29, aba Taxes): o lucro (em %) que se soma ao preço normal de comida, bebida e entretenimento (quartos, apostas e moedas do palco). Nunca abaixo do normal. */
export const TAXAS_DESDE = 29
export const MARGEM = { min: 0, max: 100, passo: 10 }
export type Margem = Publico | 'show'
/** O segredo da aba Taxes: o preço (1 = o normal) que mais rende em cada uma. O jogador nunca o vê, e ele anda um pouco por dia. */
export const PICO = [1.1, 1.7] as const
export const novoPico = (antes?: number, sorte: () => number = Math.random) => antes === undefined ? PICO[0] + (PICO[1] - PICO[0]) * sorte() : Math.max(PICO[0], Math.min(PICO[1], antes + (sorte() - 0.5) * 0.16))
/** O bolso de quem vem de fora: elfo mal olha o preço, goblin e kobold contam as moedas. */
export const BOLSO: Record<string, number> = { elfo: 1.25, goblin: 0.85, kobold: 0.85 }
/** Curva de Laffer: quantos aceitam o preço, em relação ao normal (1). Cai em linha reta, então preço x procura tem um topo só, em `pico`. */
export const procura = (margem: number, pico: number) => Math.max(0, (2 * pico - 1 - margem / 100) / (2 * pico - 1))
/** Quanto a equipe de hoje pesa na média dos últimos 7 dias: o que sobra antes dos salários, o lucro com ela e a parte que ela leva (undefined se não sobra nada para comparar). */
export function pesoDaEquipe(h: DiaFechado[], custo: number) {
  const dias = h.slice(-7), antes = dias.length ? Math.round(dias.reduce((t, d) => t + d.lucro + d.salarios, 0) / dias.length) : 0
  return { antes, lucro: antes - custo, parte: antes > 0 ? custo / antes : undefined }
}
/** Somas de todos os dias fechados, o melhor dia (maior lucro) e a nota média dos dias que tiveram avaliação. */
export function totaisHistorico(h: DiaFechado[]) {
  const soma = (f: (d: DiaFechado) => number) => h.reduce((t, d) => t + f(d), 0)
  const notas = h.filter((d) => d.nota !== null)
  const melhor = h.reduce<DiaFechado | undefined>((m, d) => (!m || d.lucro > m.lucro ? d : m), undefined)
  return {
    ganho: soma((d) => d.vendas + d.gorjetas), custo: soma((d) => d.custos + d.salarios), lucro: soma((d) => d.lucro), gorjetas: soma((d) => d.gorjetas),
    servidos: soma((d) => d.servidos), bravos: soma((d) => d.bravos), melhor, nota: notas.length ? notas.reduce((t, d) => t + d.nota!, 0) / notas.length : null,
  }
}

/** Recordes e conquistas valem para todas as tavernas deste navegador: ficam fora do save e sobrevivem a um New game. */
export type Recordes = { dia: number; ganho: number; nota: number; cheio: number; servidos: number; conquistas: string[] }
export const SEM_RECORDES: Recordes = { dia: 1, ganho: 0, nota: 0, cheio: 0, servidos: 0, conquistas: [] }
/** O que se sabe da taverna de agora. `dia`: o dia a que ela já chegou. */
export type Fatos = { dia: number; servidos: number; fama: number; areas: number; equipe: Partial<Record<Funcao, string[]>>; historico: DiaFechado[] }
/** Nota de dia só conta com gente bastante: um cliente contente sozinho não faz recorde. */
export const MIN_AVALIACOES = 10
const notaQueVale = (d: DiaFechado) => ((d.avaliados ?? d.servidos) >= MIN_AVALIACOES ? d.nota ?? 0 : 0)
const maiorDia = (f: Fatos, valor: (d: DiaFechado) => number) => Math.max(0, ...f.historico.map(valor))
export const CONQUISTAS: { id: string; nome: string; desc: string; vale: (f: Fatos) => boolean }[] = [
  { id: 'primeiro', nome: 'Open for business', desc: 'Close your first day', vale: (f) => f.dia >= 2 },
  { id: 'semana', nome: 'Still standing', desc: 'Reach day 8', vale: (f) => f.dia >= 8 },
  { id: 'mes', nome: 'A month of ale', desc: 'Reach day 31', vale: (f) => f.dia >= 31 },
  { id: 'cem', nome: 'Regulars', desc: 'Serve 100 guests', vale: (f) => f.servidos >= 100 },
  { id: 'mil', nome: 'Word gets around', desc: 'Serve 1,000 guests', vale: (f) => f.servidos >= 1000 },
  { id: 'cheio', nome: 'Full house', desc: 'Serve 100 guests in one day', vale: (f) => maiorDia(f, (d) => d.servidos) >= 100 },
  { id: 'ouro', nome: 'Good business', desc: 'Earn 500g in one day', vale: (f) => maiorDia(f, (d) => d.vendas + d.gorjetas) >= 500 },
  { id: 'fortuna', nome: 'Gold rush', desc: 'Earn 5,000g in one day', vale: (f) => maiorDia(f, (d) => d.vendas + d.gorjetas) >= 5000 },
  { id: 'estrelas', nome: 'Four stars', desc: `Close a day rated 4.0, with ${MIN_AVALIACOES} ratings or more`, vale: (f) => maiorDia(f, notaQueVale) >= 4 },
  { id: 'feliz', nome: 'Nobody left hungry', desc: 'Serve 20 guests in a day without losing one', vale: (f) => f.historico.some((d) => d.servidos >= 20 && !d.bravos) },
  { id: 'vips', nome: 'Royal guests', desc: 'Serve 10 VIPs', vale: (f) => f.historico.reduce((n, d) => n + d.vips, 0) >= 10 },
  { id: 'fama', nome: 'Talk of the town', desc: 'Reach 100% popularity', vale: (f) => f.fama >= 100 },
  { id: 'salao', nome: 'Room for everyone', desc: 'Buy the whole hall', vale: (f) => f.areas >= PLOT_0 },
  { id: 'equipe', nome: 'Full team', desc: 'Fill every job in the Staff panel', vale: (f) => (Object.keys(FUNCAO_DESDE) as Funcao[]).every((k) => f.equipe[k]?.length) },
]
/** Junta os recordes guardados com os da taverna de agora: nenhum diminui e conquista não se perde. */
export const juntaRecordes = (r: Recordes, f: Fatos): Recordes => ({
  dia: Math.max(r.dia, f.dia), ganho: Math.max(r.ganho, maiorDia(f, (d) => d.vendas + d.gorjetas)), nota: Math.max(r.nota, maiorDia(f, notaQueVale)), cheio: Math.max(r.cheio, maiorDia(f, (d) => d.servidos)), servidos: Math.max(r.servidos, f.servidos),
  conquistas: [...r.conquistas, ...CONQUISTAS.filter((c) => !r.conquistas.includes(c.id) && c.vale(f)).map((c) => c.id)],
})
/** Luz do menu principal: a hora de verdade no relógio do jogo, que vai das 8 às 22. De madrugada continua noite. */
export const horaReal = (h: number) => (h < 6 ? 22 : Math.min(22, Math.max(8, h)))

/** Quem segura quem no caminho: só cliente andando, que chegou antes, segura outro cliente. Parado é atravessado; equipe (Henridu e ajudantes) nunca segura nem é segurada. */
export const seguraPasso = (eu: { equipe: boolean }, outro: { equipe: boolean; andando: boolean; antes: boolean }) => !eu.equipe && !outro.equipe && outro.andando && outro.antes

/** Entrada da taverna, do dia 24: a porta dupla de sempre, duas portas duplas (uma só para entrar, outra só para sair) ou uma grande de quatro folhas.
 * `portas`: as linhas de cada uma; o modo Doors pode mudá-las de lugar (ver `faixaDasPortas`). */
export const ENTRADA_DESDE = 24
export type Entrada = 'dupla' | 'duas' | 'grande'
export const ENTRADAS: Record<Entrada, { nome: string; desc: string; preco: number; portas: number[][]}> = {
  dupla: { nome: 'Double door', desc: 'One door to come in and go out', preco: 0, portas: [[6, 7]] },
  duas: { nome: 'Two double doors', desc: 'One to come in, one to go out', preco: 800, portas: [[6, 7], [9, 10]] },
  grande: { nome: 'Big door', desc: 'Four leaves: wide, both ways at once', preco: 800, portas: [[6, 7, 8, 9]] },
}

/** Uma porta da rua: linha do alto, altura em tiles e quem passa por ela. */
export type PortaRua = { y: number; n: number; modo: 'both' | 'in' | 'out' }
export const PRECO_PORTA_RUA = 800, PRECO_PORTA = 300
/** Modo Walls: o que mudou nas paredes, em tiles. true: parede erguida num chão; false: parede da planta derrubada. */
export type Obra = [x: number, y: number, erguida: boolean]
export const PRECO_PAREDE = 25
type Ladrilho = [number, number]
/** Uma parede inteira, de canto a canto. `nova`: não está na planta, o jogador é quem ergue (com um vão no meio). */
export type Trecho = { tiles: Ladrilho[]; nova: boolean }
/** Corta as linhas entre salas e zonas em paredes inteiras. Cada passo de uma linha tem 1 tile (2 na parede do fundo, que é alta); tile de uma parede não entra em outra. */
export function trechos(linhas: Ladrilho[][][], planta: (x: number, y: number) => string): Trecho[] {
  const usados = new Set<string>()
  return linhas.flatMap((linha): Trecho[] => {
    const so = (t: string) => linha.map((passo) => passo.filter(([x, y]) => planta(x, y) === t && !usados.has(`${x},${y}`))).filter((p) => p.length)
    let passos = so('#')
    const nova = !linha.some((passo) => passo.some(([x, y]) => planta(x, y) === '#')) // parede já contada noutra não vira linha nova ao lado
    if (nova) {
      passos = so('w')
      if (passos.length < 2) return []
      const vao = passos.length > 2 ? 2 : 1, de = Math.floor((passos.length - vao) / 2)
      passos = passos.filter((_, i) => i < de || i >= de + vao)
    }
    const tiles = passos.flat()
    for (const t of tiles) usados.add(t.join())
    return tiles.length ? [{ tiles, nova }] : []
  })
}
/** Deixa as obras só em paredes inteiras, sem sobras: parede da planta com um tile no chão cai toda; erguida pela metade (save antigo) sai e devolve o ouro.
 * `pontos`: cantos e cruzamentos. O da planta cai quando nenhuma parede encosta nele; o do chão sobe quando duas erguidas se encontram ali. */
export function acertaObras(obras: Obra[], paredes: Trecho[], pontos: Ladrilho[], planta: (x: number, y: number) => string): { obras: Obra[]; devolve: number } {
  const antes = new Map(obras.map(([x, y, e]) => [`${x},${y}`, e])), agora = new Map<string, boolean>(), doTrecho = new Set<string>()
  for (const { tiles, nova } of paredes) {
    for (const t of tiles) doTrecho.add(t.join())
    if (nova ? tiles.every((t) => antes.get(t.join()) === true) : tiles.some((t) => antes.get(t.join()) === false)) for (const t of tiles) agora.set(t.join(), nova)
  }
  const cantos = new Map(pontos.filter((p) => !doTrecho.has(p.join()) && ['#', 'w'].includes(planta(...p))).map((p) => [p.join(), p]))
  const devolve = obras.filter(([x, y, e]) => e && !cantos.has(`${x},${y}`) && !agora.has(`${x},${y}`)).length * PRECO_PAREDE
  const emPe = (k: string, x: number, y: number) => agora.get(k) ?? planta(x, y) === '#'
  const vistos = new Set<string>()
  for (const [chave, ponto] of cantos) {
    if (vistos.has(chave)) continue
    vistos.add(chave)
    const tipo = planta(...ponto), grupo = [ponto], encosta = new Set<string>()
    for (let i = 0; i < grupo.length; i++) {
      const [x, y] = grupo[i]
      for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
        const k = `${a},${b}`
        if (cantos.has(k) && planta(a, b) === tipo) { if (!vistos.has(k)) vistos.add(k), grupo.push([a, b]) }
        else if (emPe(k, a, b)) encosta.add(k)
      }
    }
    if (tipo === '#' ? !encosta.size : encosta.size >= 2) for (const p of grupo) agora.set(p.join(), tipo === 'w')
  }
  return { obras: [...agora].map(([k, e]): Obra => { const [x, y] = k.split(',').map(Number); return [x, y, e] }), devolve }
}
/** Erguer paredes em `novas` deixaria algum chão, que hoje se alcança de `inicio`, sem caminho? Vizinhos são os 4 do lado. */
export function isolaChao(andavel: (x: number, y: number) => boolean, inicio: [number, number], novas: [number, number][]): boolean {
  const alcance = (livre: typeof andavel) => {
    const visto = new Set([inicio.join()]), fila = [inicio]
    for (let i = 0; i < fila.length; i++) {
      const [x, y] = fila[i]
      for (const v of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]] as [number, number][]) if (!visto.has(v.join()) && livre(...v)) visto.add(v.join()), fila.push(v)
    }
    return visto
  }
  const nova = new Set(novas.map((n) => n.join())), antes = alcance(andavel), depois = alcance((x, y) => !nova.has(`${x},${y}`) && andavel(x, y))
  return [...antes].some((k) => !nova.has(k) && !depois.has(k))
}
/** As portas da rua como cada entrada vem. */
export const portasPadrao = (e: Entrada): PortaRua[] => ENTRADAS[e].portas.map((v, i) => ({ y: v[0], n: v.length, modo: e === 'duas' ? (i ? 'out' : 'in') : 'both' }))
/** Cabe uma porta de `n` tiles na linha `y` da parede da rua, com pelo menos um tile de parede entre ela e as `outras`? */
export const cabePorta = (y: number, n: number, outras: { y: number; n: number }[]) => y >= 2 && y + n <= 12 && outras.every((o) => y + n < o.y || o.y + o.n < y)
/** Faixa da porta (y do pé) para ir de `de` até `ate`: entre as portas que deixam passar nesse sentido, a de caminho mais curto. Nela, quem entra passa pela faixa do meio e quem sai pela de baixo, e não trombam. */
export const faixaDasPortas = (portas: PortaRua[], de: P, ate: P, meio = 168) => {
  const sai = de[0] >= meio && ate[0] < meio, y = de[0] >= meio ? de[1] : ate[1] // y: o do lado de dentro
  if (!portas.length) return de[1]
  const servem = portas.filter((p) => p.modo !== (sai ? 'in' : 'out'))
  const volta = (p: PortaRua) => Math.abs((p.y + p.n / 2) * 16 - de[1]) + Math.abs((p.y + p.n / 2) * 16 - ate[1])
  const p = (servem.length ? servem : portas).reduce((a, b) => (volta(b) < volta(a) ? b : a))
  if (p.n === 2 && p.modo === 'both') return p.y * 16 + (sai ? 28 : 20)
  return p.y * 16 + (p.n > 2 && sai ? 44 : 12) + (y < (p.y + p.n / 2) * 16 ? 0 : 8)
}

/** Custo de um lugar para esperar em pé: perto é melhor, mas a frente de balcão (onde todos passam para pegar comida) e o meio do salão longe de parede e móvel custam caro. */
export const custoVaga = (o: { distancia: number; frenteBalcao: boolean; encostado: boolean }) => o.distancia + (o.frenteBalcao ? 80 : 0) + (o.encostado ? 0 : 40)

/** Grade sem as células onde há gente parada: a primeira tentativa de caminho contorna quem espera em vez de passar no meio. */
export const semGente = (livre: (cx: number, cy: number) => boolean, gente: P[], C = 8) =>
  (cx: number, cy: number) => livre(cx, cy) && !gente.some(([x, y]) => Math.abs(cx * C + C / 2 - x) < 6 && Math.abs(cy * C + C / 2 - y) < 6)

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
/** Guia ao pôr uma mesa, num eixo (posições em px): o vizinho de cada lado até ALCANCE_GUIA tiles e, se dali para trás já há um vão entre duas mesas, onde a nova repete esse vão. Mesas encostadas contam como uma só. */
export const ALCANCE_GUIA = 10
export function espacos(eu: number, outras: number[]): { vizinho: number; igual?: { par: [number, number]; alvo: number } }[] {
  const max = (ALCANCE_GUIA + 1) * 16 // a mesa ocupa 1 tile
  return [-1, 1].flatMap((lado) => {
    const fila = [...new Set(outras)].filter((o) => (o - eu) * lado > 0).sort((a, b) => (a - b) * lado)
    if (!fila.length || Math.abs(fila[0] - eu) > max) return []
    const par = fila.slice(1).map((o, k): [number, number] => [fila[k], o]).find(([a, b]) => Math.abs(b - a) > 20)
    const vao = par ? Math.abs(par[1] - par[0]) : Infinity
    return [{ vizinho: fila[0], igual: par && vao <= max ? { par, alvo: fila[0] - vao * lado } : undefined }]
  })
}
type MesaNoChao = { k?: string; x: number; y: number; espelho?: boolean }
/** Os tampos de 1 tile de uma mesa: a comprida vale por duas mesas lado a lado. */
export const tampos = ({ k, x, y }: MesaNoChao): P[] => (k === 'longa' ? [[x - 8, y], [x + 8, y]] : [[x, y]])
/** A que distância a cadeira está encostada nesta mesa; Infinity se não está. Bar: só pela frente. Canto de bar: pela frente e pelo lado de fora (o esquerdo quando virado). */
export function encosta(m: MesaNoChao, c: { x: number; y: number }): number {
  const frente = c.y - (m.y + 4)
  if (m.k === 'bar' || m.k === 'canto') {
    if (frente >= 12 && frente <= 20 && Math.abs(c.x - m.x) <= 6) return Math.hypot(c.x - m.x, frente)
    const fora = (c.x - m.x) * (m.espelho ? -1 : 1)
    return m.k === 'canto' && fora >= 12 && fora <= 20 && c.y >= m.y - 20 && c.y <= m.y ? fora : Infinity
  }
  const meia = m.k === 'longa' ? 8 : 0, dx = Math.max(0, Math.abs(c.x - m.x) - meia), dy = Math.abs(frente) // da comprida, conta a partir do tampo mais perto
  return (dx >= 12 && dx <= 20 && dy <= 6) || (dy >= 12 && dy <= 20 && dx <= 6) ? Math.hypot(dx, dy) : Infinity
}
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
