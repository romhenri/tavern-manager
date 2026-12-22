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

/** Quanto de fama (em %) o dia tira pela nota dele: nada com 2 ou mais, senão de 1 a 3. */
export const perdaFama = (nota: number) => Math.max(0, Math.min(3, Math.ceil((2 - nota) * 2)))

/** Segundos entre clientes: cai com a fama e com os dias. O mínimo desce aos poucos do dia 5 ao 8. */
export const intervalo = (fama: number, dia: number) => Math.max(dia <= 4 ? 8 : dia <= 8 ? 11 - dia : 1.2, 9 / (1 + fama / 20 + (dia - 1) * 0.15))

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
/** Fornalha: do dia FORNALHA_DESDE. */
export const FORNALHA_DESDE = 15
/** Do dia EMPREGADOS_DESDE dá para contratar ajudantes, um para cada função (ver FUNCAO_DESDE). */
export const EMPREGADOS_DESDE = 14
export type Funcao = 'limpeza' | 'coleta' | 'estoque' | 'cozinha' | 'fazenda' | 'seguranca' | 'conserto'
/** Cada função abre num dia, na ordem das abas do painel. */
export const FUNCAO_DESDE: Record<Funcao, number> = { limpeza: EMPREGADOS_DESDE, coleta: 15, estoque: ESTOQUE_DESDE, cozinha: 17, fazenda: 18, seguranca: 19, conserto: 20 }
export type TipoEmpregado = 'goblin' | 'humano' | 'bom' | 'mestre' | 'kobold' | 'troll' | 'mago' | 'cantora'
export type Nivel = 1 | 2 | 3
/** Rapidez (1 = normal) e salário por dia de cada nível de habilidade. */
export const NIVEL: Record<Nivel, { rapidez: number; salario: number }> = { 1: { rapidez: 0.7, salario: 10 }, 2: { rapidez: 1, salario: 25 }, 3: { rapidez: 1.6, salario: 45 } }
/** Todos os 8 fazem todas as funções, uns melhor que outros; 4 chegam no dia 14 e, do 17 ao 20, um por dia, bom na função que abre nesse dia (`desde`).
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
}
export const temEfeito = (t: TipoEmpregado, f: Funcao) => !!EMPREGADOS[t].efeito?.em.includes(f)
export const salarioDe = (t: TipoEmpregado, f: Funcao) => NIVEL[EMPREGADOS[t].habilidades[f]].salario + (temEfeito(t, f) ? EMPREGADOS[t].efeito!.salario : 0)
/** Pode ser contratado para a função neste dia? */
export const podeContratar = (t: TipoEmpregado, f: Funcao, dia: number) => dia >= EMPREGADOS[t].desde && dia >= FUNCAO_DESDE[f]
/** Chance de o segurança pegar o goblin freguês que tenta levar uma gorjeta. */
export const chanceFlagra = (n: Nivel) => ({ 1: 0.5, 2: 0.8, 3: 1 })[n]
/** O relatório de finanças abre neste dia (os dias anteriores já entram nele). */
export const FINANCAS_DESDE = 8
/** Políticas: do dia POLITICAS_DESDE dá para proibir públicos e especializar a taverna. Vale para quem ainda vai chegar. */
export const POLITICAS_DESDE = 20
export type Raca = 'goblin' | 'troll' | 'kobold' | 'elfo'
export type Politica = 'alcool' | 'show' | Raca
/** Personalizar, uma aba por vez: nome e subtítulo (que puxa um público), cor do uniforme, materiais; por fim, um segundo subtítulo. */
export const ESTILO_DESDE = 22
export const COR_DESDE = 24
export const MATERIAL_DESDE = 26
export const DOIS_ESTILOS_DESDE = 28
export const TITULO_MAX = 18
/** Clique num subtítulo: tira se já estava; senão põe, e o mais antigo sai quando passa do limite do dia. */
export const escolheEstilo = (atuais: Estilo[], id: Estilo, dia: number): Estilo[] =>
  atuais.includes(id) ? atuais.filter((e) => e !== id) : [...atuais, id].slice(dia >= DOIS_ESTILOS_DESDE ? -2 : -1)
/** Materiais: cada troca custa `preco`, até para voltar ao original. `cores` troca as cores originais do desenho; o primeiro de cada lista é o de sempre. `tile`: desenha outro piso. */
export type Material = { nome: string; preco: number; cores: Record<string, string>; tile?: string }
const tabuas = (a: string, b: string, c: string, veio: string, no: string, luz: string) => ({ '#6a4018': a, '#6c421a': b, '#684017': c, '#543214': veio, '#4a2a10': no, '#7a4c22': luz })
const blocos = (base: string, mancha: string, face: string, luz: string) => ({ '#2a221d': base, '#3d322a': mancha, '#4a3c30': face, '#6a5a4a': luz })
const madeira = (d: string, n: string, N: string, L: string) => ({ '#5a3616': d, '#7a4c22': n, '#8c5a2c': N, '#a06a36': L, '#5a3418': d, '#7a4a22': n, '#a8703a': L })
const lajes = (a: string, b: string, c: string, luz: string, junta: string) => ({ '#5e5652': a, '#665e5a': b, '#56504c': c, '#7a706a': luz, '#3e3834': junta })
export const PISOS: Material[] = [
  { nome: 'Oak', preco: 100, cores: {} }, { nome: 'Walnut', preco: 200, cores: tabuas('#40281a', '#432a1c', '#3d2618', '#301c12', '#26150c', '#54382a') },
  { nome: 'Birch', preco: 200, cores: tabuas('#a07c50', '#a48054', '#9c784c', '#86643c', '#74522e', '#b8946a') }, { nome: 'Cherry', preco: 250, cores: tabuas('#6e2e20', '#723224', '#6a2c1e', '#542014', '#44180e', '#8a4632') },
  { nome: 'Stone', preco: 300, cores: {}, tile: 's' }, { nome: 'Carved', preco: 450, cores: {}, tile: 'x' },
  { nome: 'Marble', preco: 600, cores: lajes('#a8a4a0', '#b0aca8', '#a09c98', '#c4c0bc', '#7c7874'), tile: 's' }, { nome: 'Carpet', preco: 800, cores: { '#b0302a': '#a02030' }, tile: 'r' },
]
export const PAREDES: Material[] = [
  { nome: 'Stone', preco: 100, cores: {} }, { nome: 'Brick', preco: 200, cores: blocos('#341713', '#48211a', '#7a3a2c', '#9a5442') },
  { nome: 'Timber', preco: 200, cores: blocos('#2c1a0e', '#402812', '#66421f', '#8a6034') }, { nome: 'Slate', preco: 250, cores: blocos('#1c222e', '#2a3240', '#434f60', '#64748a') },
  { nome: 'Sand', preco: 250, cores: blocos('#4a3a22', '#5c4a2e', '#9a7e50', '#bca070') }, { nome: 'Mossy', preco: 300, cores: blocos('#1a2618', '#263622', '#40583a', '#628052') },
  { nome: 'Obsidian', preco: 500, cores: blocos('#120e1a', '#1e1830', '#30264a', '#54447c') }, { nome: 'Marble', preco: 600, cores: blocos('#5c5854', '#6c6864', '#a8a4a0', '#d0ccc8') },
]
export const MADEIRAS: Material[] = [
  { nome: 'Oak', preco: 100, cores: {} }, { nome: 'Walnut', preco: 200, cores: madeira('#2c1a10', '#432a1c', '#523626', '#6a4a36') },
  { nome: 'Birch', preco: 200, cores: madeira('#8a6a42', '#b08c5e', '#c4a070', '#dcbc8c') }, { nome: 'Cherry', preco: 250, cores: madeira('#4a1a14', '#6e2a20', '#843629', '#a34c3a') },
  { nome: 'Ash', preco: 300, cores: madeira('#4a4a48', '#6a6a66', '#7c7c78', '#9a9a94') }, { nome: 'Ebony', preco: 350, cores: madeira('#14100e', '#221c1a', '#2e2624', '#463c38') },
  { nome: 'Painted', preco: 400, cores: madeira('#1c4448', '#2a6468', '#34787c', '#4c9a9c') }, { nome: 'Gilded', preco: 900, cores: madeira('#7a5414', '#b0801e', '#cc9a2c', '#f0c850') },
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
  { nome: 'Blue', cor: '#3a6a8a', luz: '#4aa8ff' }, { nome: 'Red', cor: '#a83232', luz: '#ff4a3a' }, { nome: 'Green', cor: '#3a7a3a', luz: '#5aff6a' }, { nome: 'Purple', cor: '#6a3f8f', luz: '#b060ff' },
  { nome: 'Gold', cor: '#c09028', luz: '#ffc83a' }, { nome: 'Teal', cor: '#2a8f88', luz: '#3affe8' }, { nome: 'Pink', cor: '#c85a8a', luz: '#ff70c0' }, { nome: 'Charcoal', cor: '#3c3c48', luz: '#ffffff' },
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
/** Quanto tempo de mesa cada público usa: goblin come correndo, kobold fica enrolando depois de comer. */
export const tempoMesa = (raca: Raca | undefined, base: number) => base * (raca === 'goblin' ? 0.5 : raca === 'kobold' ? 2.5 : 1)
/** Goblin freguês que leva uma gorjeta alheia na saída; troll que quebra a cadeira ou a mesa com o peso. */
export const CHANCE_ROUBO = 0.2
export const CHANCE_TROLL_QUEBRA = 0.25
/** Um em cada três anões não gosta de dividir o salão com goblins e elfos: a visita perde 1 ponto e não deixa gorjeta. Sempre os mesmos anões. */
export const implicante = (id: string) => [...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7) % 3 === 0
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
/** Brigas: só entre quem bebe álcool. Clicou a tempo, Henridu separa; senão algo quebra e o salão inteiro fica com a visita pior. */
export const BRIGA_DESDE = 17
export const BRIGA_TEMPO = 8 // segundos para separar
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
/** O que um freguês aceita comer: os favoritos dele, qualquer prato da fornalha e o que sai dos anexos (ninguém recusa um prato fino). */
export const pratosDe = (favoritos: string[]): Receita[] => [...RECEITAS.filter((r) => favoritos.includes(r.id) || r.fornalha), ...DOS_ANEXOS]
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
/** Anexos (dia 32): um prédio em cima da taverna (produz) e um embaixo (quartos). Cada lado aceita um uso só, para sempre. */
export const ANEXO_DESDE = 32
export type Lado = 'cima' | 'baixo'
export type UsoAnexo = 'vinho' | 'peixe' | 'hospedagem' | 'casais'
export type Anexo = { uso: UsoAnexo; t: number } // t: segundos de produção do lote atual (só em cima)
/** O terreno de cada um, em tiles: colunas 12 a 27, encostado na parede da taverna. */
export const TILES_ANEXO: Record<Lado, [number, number, number, number]> = { cima: [12, -7, 27, -1], baixo: [12, 13, 27, 19] }
export const caixaAnexo = (l: Lado): [number, number, number, number] => { const [a, b, c, d] = TILES_ANEXO[l]; return [a * 16, b * 16, (c + 1) * 16, (d + 1) * 16] }
export const ANEXOS: { uso: UsoAnexo; lado: Lado; nome: string; desc: string; preco: number }[] = [
  { uso: 'vinho', lado: 'cima', nome: 'Winery', desc: 'Ferments grapes into expensive wine. Brings in drinkers', preco: 8000 },
  { uso: 'peixe', lado: 'cima', nome: 'Fish farm', desc: 'Raises fish for your counters. Brings in food lovers', preco: 7000 },
  { uso: 'hospedagem', lado: 'baixo', nome: 'Guest rooms', desc: 'Families eat, then pay for a long stay', preco: 4000 },
  { uso: 'casais', lado: 'baixo', nome: 'Couples lounge', desc: 'Couples drink, then pay more for a short stay', preco: 5000 },
]
/** O que os prédios de cima produzem: `tempo` por lote, sem custo. Não se vende na loja nem é favorito de ninguém em especial: todos aceitam. */
export const DOS_ANEXOS: Receita[] = [
  { id: 'vinho', nome: 'Wine', icone: 'V', onde: 'barril', custo: 0, tempo: 40, porcoes: 8, preco: 50, dia: ANEXO_DESDE, alcool: true },
  { id: 'peixe', nome: 'Grilled fish', icone: 'X', onde: 'forno', custo: 0, tempo: 30, porcoes: 12, preco: 24, dia: ANEXO_DESDE },
]
/** Parte das chegadas que vem só pelo que o prédio de cima produz, enquanto houver no balcão. */
export const FOCO_ANEXO = 0.25
export const QUARTOS = 4
/** Segundos no quarto e preço por pessoa: a família fica muito, o casal pouco e paga mais. */
export const ESTADIA = { hospedagem: { tempo: 40, preco: 30 }, casais: { tempo: 12, preco: 45 } }
/** Chance de a próxima chegada vir pelo quarto livre; o casal vem mais quando há show. */
export const chanceQuarto = (uso: 'hospedagem' | 'casais', comShow: boolean) => uso === 'casais' && comShow ? 0.4 : 0.2
/** Primeiro quarto sem ninguém com reserva. */
export const quartoLivre = (ocupados: (number | undefined)[]) => Array.from({ length: QUARTOS }, (_, k) => k).find((k) => !ocupados.includes(k))
/** Fazenda abandonada à direita da taverna: 6 terrenos (áreas 9 a 14) em 3 linhas e 2 colunas, com corredores entre eles.
 * De alto a baixo: a altura da taverna (0 a 208) mais um quarto do espaço acima e um quarto do de baixo (24 de cada). */
export const FAZENDA_DESDE = 18
export const PLOT_0 = 9
export const PLOTS = [9, 10, 11, 12, 13, 14]
export type Uso = 'horta' | 'patio' | 'palco'
export type Plot = { uso: Uso; cultura?: string; fase?: 'plantar' | 'seca' | 'crescendo'; t?: number; ultima?: string; artistas?: string[] } // ultima: o que o fazendeiro replanta
/** O que há no terreno antes de comprar: plantação podre e cacareco, alternados. */
export const abandonado = (k: number): 'podre' | 'cacareco' => [9, 12, 13].includes(k) ? 'podre' : 'cacareco'
export const precoPlot = (uso: Uso, comprados: number) => ({ horta: 200, patio: 200, palco: 450 })[uso] + 100 * comprados
/** O que se planta: vira COLHEITA porções do prato, por muito menos do que comprar pronto. */
export const CULTURAS = [
  { id: 'maca-crua', nome: 'Apples', custo: 5 },
  { id: 'cogumelo', nome: 'Mushrooms', custo: 9 },
  { id: 'torta', nome: 'Berries', custo: 16 },
  { id: 'pao-cevada', nome: 'Barley', custo: 40 },
]
export const COLHEITA = 12
export const CRESCE = 45 // segundos depois de regar
export const proximaAcao = (p: Plot) => !p.cultura ? 'escolher' as const : p.fase === 'plantar' ? 'plantar' as const : p.fase === 'seca' ? 'regar' as const : (p.t ?? 0) < CRESCE ? 'esperar' as const : 'colher' as const
/** Área onde cai o ponto (x, y): 0 a 8 no salão, 9 a 14 na fazenda; -1 fora delas. */
export function areaEm(x: number, y: number) {
  if (x >= 480) return PLOTS.find((k) => { const [a, b, c, d] = caixaArea(k); return x >= a && x < c && y >= b && y < d }) ?? -1
  const [x0, y0, x1, y1] = SALAO
  if (x < x0 || x >= x1 || y < y0 || y >= y1) return -1
  return Math.floor(((y - y0) / (y1 - y0)) * 3) * 3 + Math.floor(((x - x0) / (x1 - x0)) * 3)
}
/** Retângulo da área k em pixels: [x0, y0, x1, y1]. */
export function caixaArea(k: number): [number, number, number, number] {
  if (k >= PLOT_0) { const x = 496 + ((k - PLOT_0) % 2) * 72, y = -24 + Math.floor((k - PLOT_0) / 2) * 88; return [x, y, x + 64, y + 80] }
  const [x0, y0, x1, y1] = SALAO, w = (x1 - x0) / 3, h = (y1 - y0) / 3
  return [x0 + (k % 3) * w, y0 + Math.floor(k / 3) * h, x0 + ((k % 3) + 1) * w, y0 + (Math.floor(k / 3) + 1) * h]
}

/** Experiência (0 a 5) de um anão, dada quando ele vai embora. Não servido: 0. Servido com tudo limpo: 3.
 * Do dia ESCOLHA_DESDE, ter escolha soma: 2 favoritos no balcão ao mesmo tempo +1, 3 ou mais +1,5. Cada poça ou mancha tira 0,5, até 1,5.
 * A espera desconta aos poucos (ver descontoEspera). A sujeira conta pelo pior momento da visita; a espera, pela visita inteira. Cada briga que ninguém separou tira 1. */
export const ESCOLHA_DESDE = 9
export const bonusEscolha = (opcoes: number) => (opcoes >= 3 ? 1.5 : opcoes >= 2 ? 1 : 0)
/** Do dia DECOR_DESDE a decoração faz mais que dar fama: melhora a visita e faz o anão comprar de novo. */
export const DECOR_DESDE = 15
/** Decoração (soma da fama dos enfeites): salão bonito deixa a visita melhor. */
export const bonusDecor = (decor: number) => (decor >= 40 ? 1 : decor >= 15 ? 0.5 : 0)
/** Decoração também anima: vale como graça extra no show (até 3, como um artista dos bons). */
export const gracaDecor = (decor: number) => Math.min(3, decor / 15)
/** Quanto a espera tira da nota. `paciencia`: fração da paciência gasta na visita. Até metade não tira nada. */
export const descontoEspera = (paciencia: number) => (paciencia > 0.9 ? 1.5 : paciencia > 0.7 ? 1 : paciencia > 0.5 ? 0.5 : 0)
export function exp(o: { servido: boolean; paciencia: number; sujeira: number; opcoes: number; dia: number; decor?: number; brigas?: number; incomodo?: boolean }) {
  if (!o.servido) return 0
  const n = 3 + (o.dia >= ESCOLHA_DESDE ? bonusEscolha(o.opcoes) : 0) + (o.dia >= DECOR_DESDE ? bonusDecor(o.decor ?? 0) : 0) - Math.min(1.5, o.sujeira * 0.5) - descontoEspera(o.paciencia) - (o.brigas ?? 0) - (o.incomodo ? 1 : 0)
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
/** Quem tem rota anda; rota impossível (vazia, com `ate`) também conta: `anda()` tenta de novo e, por fim, teletransporta. */
export const andando = (rota: P[] & { ate?: P }) => rota.length > 0 || rota.ate !== undefined

/** Fila do Henridu: preparo (alquimia/fornalha) passa na frente da limpeza, senão a poção espera o salão inteiro ficar limpo. */
export function enfileira<T extends { tipo: string }>(fila: T[], tarefa: T) {
  if (tarefa.tipo !== 'alquimia') return void fila.push(tarefa)
  const k = fila.findIndex((t) => t.tipo !== 'alquimia')
  fila.splice(k < 0 ? fila.length : k, 0, tarefa)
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
export const NOVIDADES = ['areas', 'grupos', 'grupos3', 'grupos4', 'banco', 'equipe', 'neve', 'lareira', 'decor', 'coleta', 'palcos', 'estoque', 'brigas', 'cozinheiro', 'dorminhocos', 'fazenda', 'fazendeiro', 'apostas', 'seguranca', 'conserto', 'financas', 'politicas', 'forasteiros', 'fila', 'estilo', 'cor', 'materiais', 'doisEstilos', 'anexos'] as const
export type Novidade = (typeof NOVIDADES)[number]
export const novidades = (dia: number, forasteirosDesde: number): Novidade[] => {
  const quando: Record<Novidade, number> = {
    areas: EXPANSAO_DESDE, grupos: GRUPOS_DESDE, grupos3: GRUPOS_3_DESDE, grupos4: GRUPOS_4_DESDE, banco: BANCO_DESDE, equipe: EMPREGADOS_DESDE, neve: NEVE_DESDE, lareira: NEVE_DESDE,
    decor: DECOR_DESDE, coleta: FUNCAO_DESDE.coleta, cozinheiro: FUNCAO_DESDE.cozinha, fazendeiro: FUNCAO_DESDE.fazenda, seguranca: FUNCAO_DESDE.seguranca, conserto: FUNCAO_DESDE.conserto, financas: FINANCAS_DESDE, politicas: POLITICAS_DESDE, fila: FILA_PORTA_DESDE, estilo: ESTILO_DESDE, cor: COR_DESDE, materiais: MATERIAL_DESDE, doisEstilos: DOIS_ESTILOS_DESDE, anexos: ANEXO_DESDE, palcos: ENTRETENIMENTO_DESDE, estoque: ESTOQUE_DESDE, brigas: BRIGA_DESDE, dorminhocos: SONO_DESDE, fazenda: FAZENDA_DESDE, apostas: APOSTAS_DESDE, forasteiros: forasteirosDesde,
  }
  return NOVIDADES.filter((n) => quando[n] === dia)
}

/** Balão ao sair depois de comer, pela nota da visita: amou (coração), gostou (joinha), mais ou menos, não gostou. */
export type EmoteNota = 'amor' | 'joinha' | 'meh' | 'ruim'
export const emoteDaNota = (nota: number): EmoteNota => nota >= 4 ? 'amor' : nota >= 3 ? 'joinha' : nota >= 2 ? 'meh' : 'ruim'
/** Balão de quem espera: tédio passada a metade da paciência, ampulheta (vai embora logo) nos últimos 25%. */
export const emoteDaEspera = (t: number, paciencia: number) => t > paciencia * 0.75 ? 'espera' as const : t > paciencia / 2 ? 'sono' as const : undefined

/** Depois de fechar: quantos segundos de jogo esperar os últimos clientes antes de mandar todos embora, e de novo antes de esvaziar à força. */
export const FECHA_FORCADO = 20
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
export type DiaFechado = { dia: number; vendas: number; gorjetas: number; custos: number; salarios: number; lucro: number; servidos: number; bravos: number; vips: number; nota: number | null; fama: number }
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

/** Quem segura quem no caminho: só cliente andando, que chegou antes, segura outro cliente. Parado é atravessado; equipe (Henridu e ajudantes) nunca segura nem é segurada. */
export const seguraPasso = (eu: { equipe: boolean }, outro: { equipe: boolean; andando: boolean; antes: boolean }) => !eu.equipe && !outro.equipe && outro.andando && outro.antes

/** Faixa da porta (y do pé): quem entra passa pela do meio, quem sai pela de baixo, e não trombam. `meio` é o x do meio da porta. */
export const faixaDaPorta = (deX: number, ateX: number, meio = 168) => deX >= meio && ateX < meio ? 124 : 116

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
