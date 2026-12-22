// Tavern Manager: cozinha, serve, limpa e decora. Mais fama, mais anões entrando.
import './style.css'
import './cena.css'
import './jogo.css'
import { ANOES, ARTISTAS_AJUDANTES, GOBLIN, GOBLIN_CLIENTE_DESDE, HENRIDU, deFora, deUniforme, ehGoblin, spriteDe, type Anao } from './anoes.ts'
import { arteTaverna } from './livre.ts'
import { audio, musica, som, tocarMusica, atualizarMusica } from './audio.ts'
import { GOTA_G, velho, APOSTAS_G, BALCAO_EMENDADO_G, BALCAO_G, barG, CADEIRA_G, COPO_VAZIO, MADEIRA, MESA_G, MESA_REDONDA_G, PALCO_G, palcoG, DRUIDA_G, BANCO_G, FORNALHA_G, FORNALHA_ESTADOS, LAREIRA_G } from './arte.ts'
import { ESTRELA, PEPITA, MOEDAS, compose, dwarfSprite, icone, svg, type Expressao, type Grid } from './sprites.ts'
import {
  ANEXO_DESDE, ANEXOS, DOS_ANEXOS, ESTADIA, FOCO_ANEXO, QUARTOS, TILES_ANEXO, caixaAnexo, chanceQuarto, quartoLivre, type Anexo, type Lado,
  FAZENDA_DESDE, PLOT_0, PLOTS, abandonado, precoPlot, proximaAcao, CULTURAS, COLHEITA, CRESCE, type Uso, type Plot,
  ESTILO_DESDE, COR_DESDE, MATERIAL_DESDE, DOIS_ESTILOS_DESDE, TITULO_MAX, escolheEstilo, PISOS, PAREDES, MADEIRAS, type Material, FOCO, PLATEIA_FOCO, atrai, CORES, type Estilo, FINANCAS_DESDE, POLITICAS_DESDE, CHANCE_FAMILIA, bonusPolitica, FILA_PORTA_DESDE, FILA_MAX, PACIENCIA_FILA, CHANCE_PLATEIA, TEMPO_SHOW, moedasDoShow, tempoMesa, CHANCE_ROUBO, CHANCE_TROLL_QUEBRA, implicante, type Politica,
  FUNCAO_DESDE, NIVEL, temEfeito, salarioDe, podeContratar, chanceFlagra,
  perdaFama, BRIGA_TEMPO, CHANCE_BRIGA, podeBrigar, precoConserto, SONO_TEMPO, SONO_DESDE, dormeAoBeber, APOSTAS_DESDE, PRECO_APOSTAS, PARTIDA, COMER_JOGO, CHANCE_BRIGA_JOGO, lucroAposta, BRIGA_DESDE,
  BONUS_CADEIRA, CHUVA_DESDE, PUBLICO_DESDE, mesasConectadas, publicoDaReceita, type Publico, COMER, DECOR, DIA, ESTRAGA, MOVEIS, NIVEIS, PACIENCIA, PACIENCIA_VIP, RECEITAS, VIPS, VIP_DESDE,
  BARRACA_DESDE, ESPECIAIS, PLACAS, PRECO_BAR, ENTRETENIMENTO_DESDE, PALCOS, FORNALHA_DESDE, ESTOQUE_DESDE, NEVE_DESDE, CHANCE_NEVE, NEVE_SEM_LAREIRA, andando, pratosDe, enfileira, semGente, custoVaga, faixaDaPorta, pisavel, seguraPasso, totaisHistorico, type DiaFechado, corpoLivre, contaDoDia, bordaCamera, limitesCameraY, fechamento, emoteDaNota, emoteDaEspera, nomeCurto, travaDia, novidades, type Novidade, chanceRepetir, gorjetaRodada, gracaDecor, DECOR_DESDE, type Palco, daAlquimia, MAX_BALCAO, ALQUIMIA_DESDE, EMPREGADOS_DESDE, EMPREGADOS, type Funcao, SOZINHO_DESDE, CHANCE_SOZINHO, PREPARO, caminho, caminhoReto, chanceEntrar, chanceVip, temBarraca, fama, gostos, GORJETA_DESDE, maxClientes, SUJEIRA_DESDE, AREAS_INICIAIS, SALAO, areaEm, caixaArea, gorjeta, hora, intervalo, exp, ESCOLHA_DESDE, GRUPOS_DESDE, maxGrupo, CHANCE_GRUPO, EXPANSAO_DESDE, precoArea, chanceDesistir, FILA_DESDE, LOTACAO_DESDE, lotado, GORJETA_ALHEIA_DESDE, CHANCE_PEGA_GORJETA, BANCO_DESDE, PACIENCIA_BANCO, precoMovel, precoPronto, type Receita, type Tipo,
} from './regras.ts'

const { props, piso, sprite, arvore } = arteTaverna
type Ponto = [number, number]
type Caixa = [number, number, number, number]
/** Estados do zoom, de perto para longe: largura e altura do mundo na tela, e pixels do canvas por pixel do mundo (sempre inteiro, para não borrar). */
const ZOOMS = [[240, 135, 3], [320, 180, 2], [480, 270, 2], [640, 360, 1]] as const
const ZOOM_NORMAL = 1
let nivelZoom = ZOOM_NORMAL
let W = 320, H = 180 // pedaço do mundo na tela agora
const MW = 480, MH = 208 // mundo: rua (10 tiles) à esquerda + taverna (20 tiles)
const FORA = 192, ALTO = MH + 2 * FORA // cenário acima e abaixo do mundo (12 tiles de cada lado): a câmera chega a 10, o resto esconde quem aparece e some na rua
const LARGO = MW + 240, ESQ = 96, TOTAL = ESQ + LARGO // cenário dos lados: 15 tiles à direita (borda em x = LARGO) e 6 à esquerda (começa em x = -ESQ)

// ---------------------------------------------------------------- estado salvo
type Peca = { tipo: Tipo; k?: string; x: number; y: number; espelho?: boolean; pago?: number; quebrado?: boolean } // quebrado: numa briga, sem uso até consertar // k: chave do prop, só decoração
const CHAVE = 'tavern-manager-5' // -5: rua à esquerda, taverna deslocada 160 px
/** Taverna nova: uma mesa com duas cadeiras e um balcão já com cerveja. */
const INICIO: Peca[] = [
  { tipo: 'balcao', x: 272, y: 60, pago: 25 },
  { tipo: 'mesa', x: 272, y: 124, pago: 20 },
  { tipo: 'cadeira', x: 258, y: 128, pago: 10 },
  { tipo: 'cadeira', x: 286, y: 128, pago: 10 },
  { tipo: 'mesa', k: 'bar', x: 320, y: 84, pago: 14 }, // três balcões de bar emendados, ainda sem banquinho
  { tipo: 'mesa', k: 'bar', x: 336, y: 84, pago: 14 },
  { tipo: 'mesa', k: 'bar', x: 352, y: 84, pago: 14 },
]
const MANCHAS_INICIAIS: Ponto[] = [[208, 72], [228, 116], [324, 104], [344, 68]]
const s = { corPalco: -1, corLuz: -1, manchas: MANCHAS_INICIAIS.map(([x, y]): Ponto => [x, y]), ouro: 45, dia: 1, pecas: INICIO, sat: 10, mudo: false, musica: true, volEfeitos: 1, volMusica: 1, semDicas: false, dicas: [] as string[], placa: 0, chuva: false, barraca: '', fama: 0, famaPerdida: 0, anexos: {} as Partial<Record<Lado, Anexo>>, banidos: [] as Politica[], estilos: [] as Estilo[], titulo: '', cor: 0, piso: 0, parede: 0, madeira: 0, fazenda: {} as Record<number, Plot>, exp: { soma: 0, n: 0 }, recorde: 0, balcao: [] as [number, string, number][], areas: [...AREAS_INICIAIS], bares: 3, equipe: {} as Partial<Record<Funcao, string>>, casas: {} as Partial<Record<Funcao, Ponto>>, servidos: 0, neve: false, artistas: {} as Partial<Record<Palco, string>>, gratis: false, historico: [] as DiaFechado[] } // gratis: trapaça O+P+E, equipe sem salário e com todas as abas // artistas: id do artista contratado em cada palco // casas: onde cada ajudante espera sem serviço (arrastado no modo arrumar) // equipe: id do ajudante contratado em cada função // bares: versão dos balcões de bar iniciais que o save já recebeu // balcao: [peça, receita, porções] no começo do dia
// o save só existe a partir do fim do dia 1; um save "no dia 1" é de versão antiga e conta como taverna nova
let salvo: Partial<typeof s> = {}
try { salvo = JSON.parse(localStorage.getItem(CHAVE) ?? '{}') } catch { /* sem save, começa do zero */ }
const novo = !salvo.dia || salvo.dia <= 1
if (!novo) {
  Object.assign(s, salvo)
  if (s.dia < CHUVA_DESDE) s.chuva = false
  if (s.dia < NEVE_DESDE) s.neve = false
  if (!salvo.manchas && s.dia > SUJEIRA_DESDE) s.manchas = []
  // Saves anteriores podiam ter manchas iniciais em áreas trancadas.
  for (const p of s.manchas) {
    if (p[0] === 244 && p[1] === 164) [p[0], p[1]] = [228, 116]
    if (p[0] === 344 && p[1] === 168) [p[0], p[1]] = [344, 68]
  }
}
/** Salva só no fim do dia: recarregar no meio do dia recomeça o dia do zero, com o que se tinha ao abrir. */
const salvar = (estado = s) => { try { localStorage.setItem(CHAVE, JSON.stringify(estado)) } catch { /* modo privado */ } }
/** Som e música são preferência, não progresso: salvam na hora, numa chave própria. */
const PREFS = 'tavern-manager-prefs'
try { Object.assign(s, JSON.parse(localStorage.getItem(PREFS) ?? '{}')) } catch { /* sem preferências */ }
const salvarPrefs = () => { try { localStorage.setItem(PREFS, JSON.stringify({ mudo: s.mudo, musica: s.musica, volEfeitos: s.volEfeitos, volMusica: s.volMusica, semDicas: s.semDicas })) } catch { /* modo privado */ } }
audio.mudo = s.mudo
audio.musica = s.musica
audio.volEfeitos = s.volEfeitos
audio.volMusica = s.volMusica

// ---------------------------------------------------------------- planta: rua à esquerda, porta no meio da parede esquerda
/** Pontas da rua: os anões chegam e vão embora por cima ou por baixo. */
const pontasRua = (): Ponto[] => s.dia >= FAZENDA_DESDE ? [[56, 2 - FORA], [56, MH + FORA - 2]] : s.dia >= EXPANSAO_DESDE ? [[56, -94], [56, MH + 94]] : [[56, 2], [56, MH - 2]] // com a câmera solta na vertical, a rua vai mais longe
const PORTA: Ponto = [168, 112]
const ENTRADA: Caixa = [176, 92, 204, 132] // ninguém bloqueia a porta por dentro
const CHAO: Caixa = [176, 20, 464, 192] // o pé até 188: a câmera fica 14 px para baixo
const temFazenda = () => Object.keys(s.fazenda).length > 0
/** Casas da vila no extremo esquerdo, vistas de cima e feitas dos mesmos tiles da taverna: 5x6 tiles a partir da coluna -5. `y`: primeira linha; `porta`: linha da porta e do caminho até a rua. */
const CASAS = [{ y: -11, porta: -8 }, { y: -3, porta: 0 }, { y: 5, porta: 9 }, { y: 13, porta: 17 }, { y: 21, porta: 24 }]
const emCasa = (x: number, y: number) => x >= -80 && x < 0 && CASAS.some((c) => y >= c.y * 16 && y < (c.y + 6) * 16)
const LADOS: Lado[] = ['cima', 'baixo']
/** Onde se pisa no salão para ir a cada anexo: em frente à passagem. */
const PASSAGEM: Record<Lado, Ponto> = { cima: [320, 40], baixo: [320, 186] }
/** O lado cujo terreno contém o ponto (com ou sem prédio), do dia ANEXO_DESDE em diante. */
const loteEm = (x: number, y: number) => s.dia < ANEXO_DESDE ? undefined : LADOS.find((l) => { const [a, b, c, d] = caixaAnexo(l); return x >= a && x < c && y >= b && y < d })
/** Dentro de um prédio já comprado: ali não tem árvore, poça nem neve. */
const construido = (x: number, y: number) => !!s.anexos[loteEm(x, y)!]
/** Tile do mundo; `y` pode sair de 0..12 (cenário acima e abaixo da taverna). */
const tile = (x: number, y: number) => {
  if (x < -ESQ / 16 || x >= LARGO / 16) return '#'
  if (x < 2) {
    if (x >= -1 && CASAS.some((c) => c.porta === y)) return 'p' // porta da casa e caminho até a rua
    const casa = x >= -5 && x < 0 && CASAS.find((c) => y >= c.y && y < c.y + 6)
    if (casa) return x === -5 || x === -1 || y < casa.y + 2 || y === casa.y + 5 ? '#' : 'w'
  }
  if (x < 10) return (x >= 2 && x <= 4) || ((y === 6 || y === 7) && x > 4) ? 'p' : ',' // calçada e grama
  if (x === 29 && (y === 6 || y === 7) && temFazenda()) return 'p' // porta dos fundos: abre com o primeiro terreno comprado
  for (const l of LADOS) if (s.anexos[l]) {
    const [a, b, c, d] = TILES_ANEXO[l]
    if (x >= a && x <= c && y >= b && y <= d) return x === a || x === c || (l === 'cima' ? y < b + 2 : y === d) ? '#' : 'w'
    if ((x === 19 || x === 20) && (l === 'cima' ? y === 0 || y === 1 : y === 12)) return 'p' // passagem na parede da taverna
  }
  if (y < 0 || y > 12 || x >= 30) return ',' // grama em volta da taverna
  if (x === 10 && (y === 6 || y === 7)) return 'p' // soleira
  return y < 2 || y === 12 || x === 10 || x === 29 ? '#' : 'w'
}
const fundo = Object.assign(document.createElement('canvas'), { width: TOTAL, height: ALTO }) // começa em x = -ESQ, y = -FORA
function pintaFundo() {
  const mapa = Array.from({ length: ALTO / 16 }, (_, y) => Array.from({ length: TOTAL / 16 }, (_, x) => tile(x - ESQ / 16, y - FORA / 16)))
  const c = fundo.getContext('2d')!, pinta = (cor: string, x: number, y: number, w: number, h: number) => ((c.fillStyle = cor), c.fillRect(x, y, w, h))
  mapa.forEach((linha, y) => linha.forEach((t, x) => {
    const tx = x - ESQ / 16, ty = y - FORA / 16, dentro = (tx >= 10 && tx <= 29 && ty >= 0 && ty <= 12) || LADOS.some((l) => { const [a, b, c, d] = TILES_ANEXO[l]; return s.anexos[l] && tx >= a && tx <= c && ty >= b && ty <= d }) // só a taverna (e os anexos dela) troca de material, as casas não
    const mat = dentro && t === 'w' ? PISOS[s.piso] : dentro && t === '#' ? PAREDES[s.parede] : undefined
    piso(mat ? pincel(mat, pinta) : c, mat?.tile ?? t, x, y, mapa)
  }))
  for (const k of PLOTS) if (s.fazenda[k]?.uso === 'patio') { // pátio: o mesmo piso da taverna, recortado no terreno
    const [x0, y0, x1, y1] = caixaArea(k).map((v, i) => v + (i % 2 ? FORA : ESQ)), mat = PISOS[s.piso]
    c.save()
    c.fillStyle = '#1b1410'
    c.fillRect(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2)
    c.beginPath()
    c.rect(x0, y0, x1 - x0, y1 - y0)
    c.clip()
    for (let y = Math.floor(y0 / 16); y * 16 < y1; y++) for (let x = Math.floor(x0 / 16); x * 16 < x1; x++) piso(pincel(mat, pinta), mat.tile ?? 'w', x, y, mapa)
    c.restore()
  }
}
/** Um "canvas" que troca as cores do desenho original pelas do material. */
function pincel(m: Material, pinta: (cor: string, x: number, y: number, w: number, h: number) => void) {
  let cor = ''
  return { set fillStyle(c: string) { cor = m.cores[c] ?? c }, fillRect: (x: number, y: number, w: number, h: number) => pinta(cor, x, y, w, h) } as unknown as CanvasRenderingContext2D
}
/** Um tile do material, para o botão do painel. */
function amostra(m: Material, t: string): Grid {
  const g: Grid = Array.from({ length: 16 }, () => Array(16).fill(null))
  piso(pincel(m, (cor, x, y, w, h) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (g[j]?.[i] !== undefined) g[j][i] = cor }), m.tile ?? t, 0, 0, [[t], ['w']])
  return g
}
pintaFundo()

const cache = new Map<Grid, HTMLCanvasElement>()
const img = (g: Grid) => cache.get(g) ?? cache.set(g, sprite(g)).get(g)!

const GRADES: Record<Exclude<Tipo, 'decor'>, Grid> = { mesa: MESA_G, cadeira: CADEIRA_G, balcao: BALCAO_G, forno: props.N, barril: props.B, alquimia: props['>'], fornalha: FORNALHA_G, lareira: LAREIRA_G, palco: PALCO_G.magia }
/** Móveis de madeira na madeira escolhida (mesas, cadeiras, balcões, bares e palcos). */
const vestidos = new Map<Grid, Grid[]>()
function naMadeira(g: Grid, k = s.madeira) {
  if (!k) return g
  const v = vestidos.get(g) ?? vestidos.set(g, []).get(g)!
  return (v[k] ??= g.map((l) => l.map((c) => (c && MADEIRAS[k].cores[c]) ?? c)))
}
const gradeDe = (p: Peca) => (['mesa', 'cadeira', 'balcao', 'palco'].includes(p.tipo) ? naMadeira(gradeBase(p)) : gradeBase(p))
/** Uma cor mais escura (f < 1) ou mais clara (f > 1): dobra da cortina, borda da manta. */
const tom = (cor: string, f: number) => '#' + [1, 3, 5].map((i) => Math.min(255, Math.round(parseInt(cor.slice(i, i + 2), 16) * f)).toString(16).padStart(2, '0')).join('')
/** Cortina dos palcos na cor escolhida em Customize; undefined: cada palco fica com a sua. */
const cortina = () => { const c = CORES[s.corPalco]?.cor; return c ? { c, C: tom(c, 0.6), e: '#fff6e0' } : undefined }
const pintados = new Map<string, Grid>()
const palcoPintado = (k: Palco): Grid => { const id = `${k}${s.corPalco}`; return pintados.get(id) ?? pintados.set(id, palcoG(k, cortina())).get(id)! }
const gradeBase = (p: Peca): Grid => (p.tipo === 'cadeira' && p.k === 'banco' ? BANCO_G : p.tipo === 'decor' ? props[p.k!] : p.tipo === 'palco' ? palcoPintado(p.k as Palco) : p.tipo === 'mesa' && p.k === 'redonda' ? MESA_REDONDA_G : p.tipo === 'mesa' && p.k === 'apostas' ? APOSTAS_G : p.tipo === 'mesa' && p.k === 'bar' ? barG(temBar(p, -16), temBar(p, 16)) : p.tipo === 'balcao' && s.pecas.some((o) => o.tipo === 'balcao' && o.y === p.y && o.x === p.x + 16) ? BALCAO_EMENDADO_G : GRADES[p.tipo]) // balcões colados: uma linha só entre eles
/** Outro bar colado deste lado (mesma altura, 16 px ao lado). */
const temBar = (p: Peca, dx: number) => s.pecas.some((o) => o.k === 'bar' && o.y === p.y && o.x === p.x + dx)
/** Balcão de bar: uma mesa fina que só recebe cadeira pela frente (embaixo). */
const ehBar = (i: number) => s.pecas[i].tipo === 'mesa' && s.pecas[i].k === 'bar'

/** Caixa dos pixels pintados do sprite, relativa ao pé (x, y). */
const contornos = new Map<Grid, Caixa>()
function contorno(g: Grid): Caixa {
  let c = contornos.get(g)
  if (c) return c
  const w = g[0].length, h = g.length
  let x0 = w, y0 = h, x1 = 0, y1 = 0
  g.forEach((r, y) => r.forEach((v, x) => { if (v) x0 = Math.min(x0, x), y0 = Math.min(y0, y), x1 = Math.max(x1, x + 1), y1 = Math.max(y1, y + 1) }))
  c = [x0 - Math.round(w / 2), y0 - h, x1 - Math.round(w / 2), y1 - h]
  contornos.set(g, c)
  return c
}
/** Cadeira sempre de frente para a mesa ao lado; o resto obedece ao Flip. */
function espelhado(i: number) {
  const p = s.pecas[i]
  if (p.tipo !== 'cadeira') return !!p.espelho
  const mi = mesaDa(i)
  return mi >= 0 ? s.pecas[mi].x < p.x : !!p.espelho
}
function caixaDe(i: number, [x, y]: Ponto = [s.pecas[i].x, s.pecas[i].y]): Caixa {
  const g = gradeDe(s.pecas[i]), c = contorno(g)
  if (!espelhado(i)) return [x + c[0], y + c[1], x + c[2], y + c[3]]
  const w = g[0].length, m = w - 2 * Math.round(w / 2) // espelhado: a coluna k vira w-1-k
  return [x + m - c[2], y + c[1], x + m - c[0], y + c[3]]
}
const cruza = (a: Caixa, b: Caixa) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]
const dentro = ([x, y]: Ponto, c: Caixa) => x >= c[0] && x <= c[2] && y >= c[1] && y <= c[3]

// ---------------------------------------------------------------- estado vivo de cada peça (mesmo índice de s.pecas)
type Cliente = {
  quem: Anao; x: number; y: number; rota: Ponto[]; estado: 'indo' | 'buscando' | 'levando' | 'esperando' | 'comendo' | 'dormindo' | 'brigando' | 'assistindo' | 'fila' | 'subindo' | 'quarto' | 'saindo' // subindo: a caminho do quarto
  t: number; espera: number; cadeira: number; publico: Publico; publicoMisturado?: boolean; humor: Expressao; prato?: Receita; pedido?: Receita; quer?: Receita; balcao?: number; pacienciaGasta?: number; sujeiraMax?: number; opcoes?: number; reto?: boolean; grupo?: Cliente[]; olhou?: boolean; sozinho?: boolean; rastro?: Ponto[]; solto?: boolean; pegaGorjeta?: boolean; banco?: number; sono?: number; brigas?: number // sono: gorjeta que deixa ao acordar; brigas: quantas viu sem ninguém separar // olhou: já contou a lotação na porta; pegaGorjeta: senta onde há gorjeta e leva; banco: cadeira sem mesa onde espera; grupo: os que chegaram juntos (a mesma lista em todos); pedido: só VIP; quer: qual favorito o comum veio buscar; opcoes: mais favoritos que viu juntos no balcão
  quarto?: number // quarto reservado no anexo de baixo
  palco?: LugarPalco; incomodo?: boolean // palco: veio só pelo show; incomodo: não gostou de quem viu no salão
  rodada?: number; guardada?: number; porcoes?: number; lama?: number; marcas?: number; emote?: Emote; emoteT?: number; vaga?: Ponto // posição reservada enquanto espera
}
type Prato = { receita: Receita; porcoes: number }
type Emote = 'amor' | 'joinha' | 'meh' | 'ruim' | 'bravo' | 'lotado' | 'sono' | 'espera' | 'sozinho'
type Resto = { louca: Grid | null; gorjeta: number; vip: boolean; limpar: boolean }
type Vivo = { receita?: Receita; espera?: Receita; t: number; prato: Prato | null; cliente?: Cliente; resto?: Resto }
const novoVivo = (): Vivo => ({ t: 0, prato: null })
const vivo: Vivo[] = s.pecas.map(novoVivo)
// comida nos balcões ao abrir o dia: taverna nova abre com 5 cervejas; senão, o que sobrou do dia anterior
for (const [i, id, porcoes] of novo ? [[0, 'cerveja', 5] as const] : s.balcao) {
  const receita = [...RECEITAS, ...ESPECIAIS, ...DOS_ANEXOS].find((r) => r.id === id)
  if (receita && vivo[i]) vivo[i].prato = { receita, porcoes }
}
const indices = (tipo: Tipo) => s.pecas.flatMap((p, i) => (p.tipo === tipo ? [i] : []))

/** A cadeira pode estar em qualquer lado da mesa. */
/** Banco de beber: senta sem mesa, só quem pediu bebida. */
const ehBanco = (i: number) => s.pecas[i]?.tipo === 'cadeira' && s.pecas[i].k === 'banco'
/** Especial da barraca ou produto de anexo: não se compra na loja, nem se repõe. */
const semReposicao = (id: string) => [...ESPECIAIS, ...DOS_ANEXOS].some((e) => e.id === id)
const ehBebida = (r?: Receita) => r?.onde === 'barril'
function mesaDa(ci: number) {
  const c = s.pecas[ci]
  if (c.k === 'banco') return -1 // banco não tem mesa
  let melhor = -1, distancia = Infinity
  for (const i of indices('mesa')) {
    const m = s.pecas[i], dx = Math.abs(m.x - c.x), dy = Math.abs(m.y + 4 - c.y)
    if (ehBar(i) ? !(c.y - (m.y + 4) >= 12 && c.y - (m.y + 4) <= 20 && dx <= 6) : !((dx >= 12 && dx <= 20 && dy <= 6) || (dy >= 12 && dy <= 20 && dx <= 6))) continue
    const d = Math.hypot(dx, dy)
    if (d < distancia) melhor = i, distancia = d
  }
  return melhor
}
// saves antigos: tira os bares iniciais das posições velhas e põe os 3 de agora, uma vez, onde couberem
const versao = typeof s.bares === 'number' ? s.bares : 0
if (!novo && versao < 2) {
  const velho = (p: Peca) => p.k === 'bar' && (p.x === 336 || p.x === 352) && (p.y === 68 || p.y === 100)
  for (let i = s.pecas.length - 1; i >= 0; i--) if (velho(s.pecas[i])) s.pecas.splice(i, 1), vivo.splice(i, 1)
  for (const bar of INICIO.filter((p) => p.k === 'bar')) {
    s.pecas.push({ ...bar }), vivo.push(novoVivo())
    const i = s.pecas.length - 1
    if (s.pecas.some((_, j) => j !== i && cruza(caixaDe(i), caixaDe(j)))) s.pecas.pop(), vivo.pop()
  }
}
// versão 3: o balcão inicial foi 1 tile para a esquerda; quem ainda tem ele no lugar antigo leva junto, se couber
if (!novo && versao < 3) for (const [i, p] of s.pecas.entries()) if (p.tipo === 'balcao' && p.x === 288 && p.y === 60) {
  p.x = 272
  if (s.pecas.some((_, j) => j !== i && cruza(caixaDe(i), caixaDe(j)))) p.x = 288
}
s.bares = 3
const grupoMesa = (mi: number) => mesasConectadas(indices('mesa').map((i) => ({ id: i, x: s.pecas[i].x, y: s.pecas[i].y })), mi)
const assentos = (bebe = false) => indices('cadeira').filter((i) => !s.pecas[i].quebrado && (ehBanco(i) ? bebe : mesaDa(i) >= 0 && !s.pecas[mesaDa(i)].quebrado))
/** Cadeira de uma mesa de apostas: só para quem bebe álcool. */
const ehAposta = (ci: number) => s.pecas[mesaDa(ci)]?.k === 'apostas'
function pratoEm(ci: number): Ponto {
  const c = s.pecas[ci], mi = mesaDa(ci)
  if (mi < 0) return [c.x, c.y - 12]
  const m = s.pecas[mi]
  const dx = c.x - m.x, dy = c.y - (m.y + 4)
  return Math.abs(dx) >= Math.abs(dy) ? [m.x + Math.sign(dx) * 5, m.y - 10] : [m.x, m.y - 10 + Math.sign(dy) * 5]
}

const clientes: Cliente[] = []
const sujeira: Ponto[] = s.manchas
const pegadas: Ponto[] = [] // lama da chuva, entra com os anões
const textos: { txt: string; x: number; y: number; t: number; cor: string }[] = []
type Limpeza = { tipo: 'mesa'; cadeira: number } | { tipo: 'mancha'; ponto: Ponto } | { tipo: 'pegada'; ponto: Ponto } | { tipo: 'alquimia'; peca: number } | { tipo: 'goblin'; quem: Ajudante } | { tipo: 'briga'; briga: Briga } | { tipo: 'acorda'; quem: Cliente } | { tipo: 'horta'; k: number } | { tipo: 'anexo' }
/** Dois fregueses brigando dentro da nuvem. `mesa`: a mesa de apostas, quando a briga saiu do jogo. */
type Briga = { a: Cliente; b: Cliente; antes: [Cliente['estado'], Cliente['estado']]; t: number; x: number; y: number; mesa?: Peca }
const brigas: Briga[] = []
const henridu = { x: 310, y: 62, // começa no canto dele, ao lado do balcão
  rota: [] as Ponto[], tarefa: undefined as Limpeza | undefined, mistura: 0 }
/** Do dia ALQUIMIA_DESDE: a bebida só sai da mesa de alquimia (nem loja, nem barril). */
const temLareira = () => s.pecas.some((p) => p.tipo === 'lareira')
const soAlquimia = (r: Receita) => (daAlquimia(r) && s.dia >= ALQUIMIA_DESDE) || !!r.fornalha // bebida da alquimia e prato da fornalha: não se compram prontos
/** Estações com preparo: alguém (Henridu ou o cozinheiro) vai até lá antes de começar a contar. */
const comPreparo = (i: number) => s.pecas[i]?.tipo === 'alquimia' || s.pecas[i]?.tipo === 'fornalha'
const temCozinheiro = () => ajudantes.some((a) => a.funcao === 'cozinha')
const limpezas: Limpeza[] = []
let relogio = s.dia === 1 ? DIA / 2 : 0, chegada = 4.5, // o dia 1 (tutorial) já abre no meio do dia, às 15h
  fimDoDia = false, arrumando = false
let hoje = { servidos: 0, bravos: 0, vendas: 0, gorjetas: 0, custos: 0, vips: 0, chegaram: 0, exp: 0, avaliados: 0, barraca: false, brigas: 0 }
/** Gasto para servir (comida, ingredientes, reposição): sai do ouro e entra nos custos do dia. */
const gasta = (v: number) => ((s.ouro -= v), (hoje.custos += v))

const decorFama = () => s.pecas.reduce((n, p) => n + (DECOR.find((d) => d.k === p.k)?.fama ?? 0), 0)
const variedade = () => new Set(vivo.map((v) => v.prato?.receita.id).filter(Boolean)).size
const sujo = () => s.dia < SUJEIRA_DESDE ? 0 : sujeira.length + pegadas.length / 2 + vivo.filter((v) => v.resto).length / 2
/** Fama em % (0 a 100): durante o dia só sobe (sujeira e clientes bravos só seguram a subida). Só um dia com nota baixa tira, no fechamento.
 * `famaPerdida` desconta do que a taverna vale, senão a decoração devolveria na hora o que o dia tirou. */
const famaAgora = () => (s.fama = Math.max(s.fama, Math.min(100, fama({ decor: decorFama() + PLACAS[s.placa].fama, variedade: variedade(), sat: s.sat, sujeira: sujo() })) - s.famaPerdida))
/** Dica do tutorial: só no dia 1, cada uma uma vez. */
/** Dica do tutorial: sem `desde`, só no dia 1; com `desde`, na primeira vez que acontecer a partir daquele dia. */
function dica(id: string, txt: string, desde?: number) {
  if (s.semDicas || (desde ? s.dia < desde : s.dia !== 1) || s.dicas.includes(id)) return
  s.dicas.push(id)
  filaDicas.push(txt)
}
/** Uma dica por vez, cada uma fica ao menos 3,5 s na tela. */
const filaDicas: string[] = []
let ultimaDica = performance.now() // a mensagem de boas-vindas fica um pouco
function mostraDica(agora: number) {
  if (!filaDicas.length || agora - ultimaDica < 3500) return
  ultimaDica = agora
  avisar(filaDicas.shift()!)
}
const flutua = (txt: string, x: number, y: number, cor = '#ffd23b') => textos.push({ txt, x, y, t: 0, cor })
const sorteia = <T>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)]

// ---------------------------------------------------------------- caminhos: grade de 8px, móveis bloqueiam pela base
/** A faixa de pedra na frente do tablado de um palco grande: ali a plateia pisa. */
const naPlateia = (x: number, y: number) => { const k = areaEm(x, y); return s.fazenda[k]?.uso === 'palco' && y >= caixaArea(k)[3] - 18 }
const colunas = () => (temFazenda() ? MW + 160 : MW) / 8, LINHAS = ALTO / 8
/** `reto`: só anda em L pelos catetos (2 em 3 clientes); senão corta em diagonal. */
function rota(de: Ponto, ate: Ponto, reto = false): Ponto[] {
  if (ate[0] >= SALAO[0] && (ate[0] < MW || areaEm(...ate) >= 0) && !naPlateia(...ate)) ate = pisavel(ate, s.areas) // os corredores da fazenda são livres; destino do lado de dentro nunca cai em área trancada nem na parede (a rua, à esquerda, continua valendo)
  // área ocupada de cada móvel: a base inteira (até 14 px de altura) e 3 px de folga dos lados, para nenhum anão atravessar a mesa
  // lá fora: pé de poste, arbusto, tronco, placa, quadro e a barraca (quando tem) também bloqueiam, como parede
  const fora: Caixa[] = [...POSTES, ...CANTEIROS.map(([, p]) => p), ...ARVORES].filter(([x]) => x > -8 && x < 168) // o resto fica onde ninguém anda
    .map(([x, y]): Caixa => [x - 7, y - 9, x + 7, y + 2])
  fora.push([QUADRO[0] - 11, QUADRO[1] - 9, QUADRO[0] + 11, QUADRO[1] + 2]) // quadro da porta, mais largo
  if (s.barraca) fora.push([BANCA[0] - 18, BANCA[1] - 12, BANCA[0] + 18, BANCA[1] + 2])
  const bases = s.pecas.map((_, i) => { const c = caixaDe(i); return [c[0] - 3, Math.max(c[1], c[3] - 14), c[2] + 3, c[3]] as Caixa })
  const faixa = faixaDaPorta(de[0], ate[0], PORTA[0])
  const parede = (cx: number, cy: number) => {
    const p: Ponto = [cx * 8 + 4, cy * 8 + 4 - FORA]
    if (p[0] >= 176 && (p[1] < 0 || p[1] >= MH) && (p[0] < MW || p[1] < -32 || p[1] >= 240)) return true // grama atrás da taverna e fora da fazenda: ninguém passa, e a busca fica curta
    if (p[0] >= 160 && p[0] < 176 && p[1] !== faixa) return true // na porta só por uma faixa: entrando pela do meio, saindo pela de baixo (mão dupla, sem trombada)
    return tile(Math.floor(p[0] / 16), Math.floor(p[1] / 16)) === '#' || (areaEm(...p) >= 0 && !aberta(...p) && !naPlateia(...p)) || fora.some((b) => dentro(p, b))
  }
  const livre = (cx: number, cy: number) => !parede(cx, cy) && !bases.some((b) => dentro([cx * 8 + 4, cy * 8 + 4 - FORA], b))
  // a grade começa em y = -FORA: entra e sai deslocado
  const desce = ([x, y]: Ponto): Ponto => [x, y + FORA]
  const acha = (l: typeof livre, busca = reto ? caminhoReto : caminho) => busca(l, colunas(), LINHAS, desce(de), desce(ate)).map(([x, y]): Ponto => [x, y - FORA])
  const achou = (r: Ponto[]) => r.length > 1 || Math.hypot(r[0][0] - de[0], r[0][1] - de[1]) < 12 // [ate] sozinho e longe = não achou caminho
  // primeiro contorna quem está parado (esperando, ajudante ocioso); se não der, passa por eles; se nem assim, por cima dos móveis
  const gente = noChao().filter((o) => !o.rota.length && Math.hypot(o.x - de[0], o.y - de[1]) > 4 && Math.hypot(o.x - ate[0], o.y - ate[1]) > 4).map((o): Ponto => [o.x, o.y])
  let r = gente.length ? acha(semGente(livre, gente.map(desce))) : acha(livre)
  if (gente.length && !achou(r)) r = acha(livre)
  // sem caminho (ex.: preso entre móveis): tenta de novo passando por cima dos móveis, mas nunca pelas paredes
  if (!achou(r)) r = acha((cx, cy) => !parede(cx, cy), caminho)
  return achou(r) ? r : Object.assign([] as Ponto[], { ate }) // nem assim: fica parado tentando de novo (anda() refaz a rota); não conta como chegada
}
type Ator = { x: number; y: number; rota: Ponto[]; travado?: number }
// ---------------------------------------------------------------- não atravessar os outros: quem tem alguém logo à frente espera
const ids = new WeakMap<Ator, number>()
let proximoId = 0
const idDe = (a: Ator) => ids.get(a) ?? (ids.set(a, ++proximoId), proximoId)
const ESPACO = 10 // distância mínima entre dois anões andando
const PACIENCIA_PASSO = 40 // px que deixaria de andar esperando; depois passa mesmo assim (ninguém fica preso para sempre)
/** Quem está de pé no chão (sentados comendo não contam). */
const sentou = (c: Cliente) => c.estado === 'comendo' || c.estado === 'dormindo'
const noChao = (): Ator[] => [henridu, ...ajudantes, ...clientes.filter((c) => c.estado !== 'quarto' && !((sentou(c) || c.estado === 'brigando') && !c.rota.length)), ...passantes]
/** Alguém logo à frente no caminho? Parado sempre bloqueia; andando, só quem chegou antes (id menor), para dois de frente não travarem. */
const daEquipe = (a: Ator) => a === henridu || ajudantes.includes(a as Ajudante)
function bloqueado(a: Ator, tx: number, ty: number) {
  const d = Math.hypot(tx - a.x, ty - a.y)
  if (!d || daEquipe(a)) return false // equipe passa por todo mundo
  const dx = (tx - a.x) / d, dy = (ty - a.y) / d
  return noChao().some((o) => {
    if (o === a) return false
    const ga = (a as { grupo?: unknown }).grupo
    if (ga && ga === (o as { grupo?: unknown }).grupo) return false // do mesmo grupo: andam colados
    const ox = o.x - a.x, oy = o.y - a.y, dist = Math.hypot(ox, oy)
    if (dist >= ESPACO || dist === 0) return false
    if (ox * dx + oy * dy < dist * 0.5) return false // não está na frente
    return seguraPasso({ equipe: false }, { equipe: daEquipe(o), andando: o.rota.length > 0, antes: idDe(o) < idDe(a) }) // parado é atravessado: só fila andando segura
  })
}
/** Anda pela rota; true quando chega no fim. */
/** Quantas vezes (uma por segundo, mais ou menos) tenta achar caminho antes de pular para o destino. */
const TENTATIVAS_ROTA = 8
function anda(a: Ator, v: number) {
  const r = a.rota as Ponto[] & { ate?: Ponto; tentou?: number }, sem = r.ate
  if (sem) { // rota impossível: espera e tenta de novo, sem "chegar" de longe
    if ((a.travado = (a.travado ?? 0) + v) < PACIENCIA_PASSO) return false
    a.travado = 0
    const tentou = (r.tentou ?? 0) + 1
    if (tentou >= TENTATIVAS_ROTA) { // desistiu de achar caminho: some numa nuvem e aparece lá, para nenhuma tarefa (nem o fim do dia) travar para sempre
      explode(a.x, a.y, 6, POEIRA, 20)
      ;[a.x, a.y] = sem
      a.rota = []
      return true
    }
    a.rota = Object.assign(rota([a.x, a.y], sem, (a as { reto?: boolean }).reto), { tentou })
    return false
  }
  if (a.rota.length && bloqueado(a, ...a.rota[0])) {
    a.travado = (a.travado ?? 0) + v
    if (a.travado < PACIENCIA_PASSO) return false
  } else a.travado = 0
  while (a.rota.length && v > 0) {
    const [tx, ty] = a.rota[0], d = Math.hypot(tx - a.x, ty - a.y)
    if (d > v) return (a.x += ((tx - a.x) / d) * v), (a.y += ((ty - a.y) / d) * v), false
    ;[a.x, a.y] = a.rota.shift()!
    v -= d
  }
  return !a.rota.length
}

// ---------------------------------------------------------------- arrumar e colocar peças
const aberta = (x: number, y: number) => s.areas.includes(areaEm(x, y))
/** Por que a peça não cabe ali (texto para o jogador), ou undefined se cabe. */
function porQueNao(i: number, pos: Ponto): string | undefined {
  const c = caixaDe(i, pos), plot = areaEm(pos[0], pos[1] - 1)
  if (plot >= PLOT_0) { // terreno da fazenda: a peça inteira dentro dele (só o topo pode passar)
    if (!s.areas.includes(plot)) return s.fazenda[plot] ? 'Only on a patio plot' : 'Buy this plot first'
    const [x0, y0, x1, y1] = caixaArea(plot)
    if (c[0] < x0 || c[2] > x1 || c[3] > y1 || pos[1] - 8 < y0) return 'Keep it inside the plot'
  } else if (cruza(c, ENTRADA)) return 'Too close to the door'
  else if (c[0] < CHAO[0] || c[2] > CHAO[2] || c[1] < CHAO[1] || pos[1] > CHAO[3] - 4) return 'Off the floor'
  const topo = Math.max(c[1], 32) // o topo do sprite pode encostar na parede de trás
  if (plot < PLOT_0 && ![[c[0], topo], [c[2] - 1, topo], [c[0], c[3] - 1], [c[2] - 1, c[3] - 1]].every(([x, y]) => aberta(x, y))) return 'That area is locked: buy it first' // só em área liberada
  if (s.pecas[i].tipo === 'cadeira' && !ehBanco(i) && indices('mesa').some((m) => ehBar(m) && Math.abs(s.pecas[m].x - pos[0]) <= 8 && s.pecas[m].y + 4 - pos[1] >= 6 && s.pecas[m].y + 4 - pos[1] <= 22)) return "Chairs can't go behind a bar"
  const j = s.pecas.findIndex((_, j) => j !== i && cruza(c, caixaDe(j)))
  return j < 0 ? undefined : `Bumps into the ${nomePeca(s.pecas[j]).toLowerCase()}`
}
function cabe(i: number, pos: Ponto) { return porQueNao(i, pos) === undefined }
/** Nome de uma peça para mensagens (sem o "(1 dish)" do balcão). */
function nomePeca(p: Peca) {
  const nome = p.tipo === 'decor' ? DECOR.find((d) => d.k === p.k)!.nome : p.k === 'bar' ? 'Bar' : p.tipo === 'palco' ? PALCOS.find((pl) => pl.k === p.k)!.nome : p.k === 'banco' ? 'Drinking bench' : MOVEIS.find((m) => m.tipo === p.tipo)!.nome
  return nome.replace(/ \(.*\)$/, '')
}
/** Cadeira procura lado livre de mesa, balcão encosta em balcão; o resto varre o salão. */
function lugarLivre(i: number): Ponto | undefined {
  const p = s.pecas[i]
  const perto: Ponto[] = p.tipo === 'cadeira' && p.k !== 'banco'
    ? indices('mesa').flatMap((m) => [14, 15, 16, 17].flatMap((dx): Ponto[] => ehBar(m) ? [[s.pecas[m].x, s.pecas[m].y + 4 + dx]] : [[s.pecas[m].x - dx, s.pecas[m].y + 4], [s.pecas[m].x + dx, s.pecas[m].y + 4], [s.pecas[m].x, s.pecas[m].y + 4 - dx], [s.pecas[m].x, s.pecas[m].y + 4 + dx]]))
    : p.tipo === 'balcao' ? indices('balcao').filter((j) => j !== i).flatMap((j): Ponto[] => [[s.pecas[j].x + 16, s.pecas[j].y], [s.pecas[j].x - 16, s.pecas[j].y]]) : []
  const achou = perto.find((q) => cabe(i, q))
  if (achou) return achou
  // mesa nova deixa espaço para uma cadeira de cada lado e vai para o meio do salão
  const folga = ([x, y]: Ponto) => p.tipo !== 'mesa' ||
    (x - 20 >= CHAO[0] && x + 20 <= CHAO[2] && !cruza([x - 22, y - 12, x + 22, y + 6], ENTRADA) && !s.pecas.some((_, j) => j !== i && cruza([x - 28, y - 12, x + 28, y + 6], caixaDe(j))))
  // o lugar livre mais perto do meio da área liberada (não num canto, atrás do HUD)
  const meios = s.areas.filter((k) => k < PLOT_0).map((k) => { const [x0, y0, x1, y1] = caixaArea(k); return [(x0 + x1) / 2, (y0 + y1) / 2] })
  const [mx, my] = [meios.reduce((n, m) => n + m[0], 0) / meios.length, meios.reduce((n, m) => n + m[1], 0) / meios.length]
  let melhor: Ponto | undefined, d = Infinity
  for (let y = 48; y <= 186; y += 4) for (let x = 184; x <= 456; x += 8) {
    const dd = Math.hypot(x - mx, y - my)
    if (dd < d && cabe(i, [x, y]) && folga([x, y])) (melhor = [x, y]), (d = dd)
  }
  return melhor
}
// saves antigos: o palco era 1 tile mais estreito; se agora encosta em algo, chega para o lado (ou vai para um lugar livre)
for (const i of indices('palco')) {
  const p = s.pecas[i]
  if (cabe(i, [p.x, p.y])) continue
  const q = [-4, 4, -8, 8, -12, 12, -16, 16].map((dx): Ponto => [p.x + dx, p.y]).find((q) => cabe(i, q)) ?? lugarLivre(i)
  if (q) [p.x, p.y] = q
}
/** Cadeira que outro cliente não pode escolher: reservada (alguém a caminho), com gente ou suja. */
const ocupada = (c: number) => !!vivo[c].cliente || !!vivo[c].resto
/** Cadeira em uso para o jogador: só com alguém sentado ou suja. Reservada ainda pode ser movida ou vendida. */
const emUsoCadeira = (c: number) => ['comendo', 'dormindo', 'brigando'].includes(vivo[c].cliente?.estado ?? '') || !!vivo[c].resto
/** Mesa com cliente ou prato sujo em alguma cadeira, ou cadeira ocupada, não sai do lugar. */
function presa(i: number) {
  if (comPreparo(i)) return !!vivo[i].espera || !!vivo[i].receita // mesa de alquimia ou fornalha trabalhando não sai do lugar
  if (s.pecas[i].tipo === 'cadeira') return emUsoCadeira(i) || clientes.some((c) => c.banco === i)
  if (s.pecas[i].tipo === 'balcao') return !!vivo[i].prato || clientes.some((c) => c.estado === 'buscando' && c.balcao === i) // balcão com comida não sai do lugar
  return s.pecas[i].tipo === 'mesa' && indices('cadeira').some((c) => grupoMesa(i).includes(mesaDa(c)) && emUsoCadeira(c))
}

// ---------------------------------------------------------------- HUD
// ---------------------------------------------------------------- ícones do HUD em pixel (nada de símbolo de fonte)
const ic = (rows: string[], pal: Record<string, string> = { w: 'currentColor' }) => compose([[...Array((16 - rows.length) >> 1).fill(''), ...rows]], pal) // currentColor: o ícone pega a cor do botão (amarelo quando ativo)
const ICONE_PAUSA = ic(['....www..www....', '....www..www....', '....www..www....', '....www..www....', '....www..www....', '....www..www....', '....www..www....', '....www..www....'])
const ICONE_PLAY = ic(['.....w..........', '.....ww.........', '.....www........', '.....wwww.......', '.....wwwww......', '.....wwww.......', '.....www........', '.....ww.........', '.....w..........'])
const ICONE_2X = ic(['...w....w.......', '...ww...ww......', '...www..www.....', '...wwww.wwww....', '...wwww.wwww....', '...www..www.....', '...ww...ww......', '...w....w.......'])
const ICONE_3X = ic(['..w...w...w.....', '..ww..ww..ww....', '..www.www.www...', '..www.www.www...', '..ww..ww..ww....', '..w...w...w.....'])
/** Cifrão sozinho, sem a moeda em volta: botão de finanças. */
const ICONE_FINANCAS = ic(['.......ww.......', '....wwwwwwww....', '...ww..ww..ww...', '...ww..ww.......', '....wwwww.......', '......wwwwww....', '.......ww..ww...', '...ww..ww..ww...', '....wwwwwwww....', '.......ww.......']) // traço fino (2 px), mais leve que o de antes
const ICONE_ESTILO = ic(['............ww..', '...........www..', '..........www...', '.........www....', '........www.....', '.......www......', '.....w.ww.......', '....www.........', '...wwwww........', '...wwww.........', '..wwww..........', '..ww............'])
const ICONE_POLITICAS = ic(['..wwwwwwwwww....', '..w........ww...', '..w.wwwww..w.w..', '..w........wwww.', '..w.wwwwwww...w.', '..w...........w.', '..w.wwwwwwww..w.', '..w...........w.', '..w.wwwww.....w.', '..w........ww.w.', '..w.......wwwww.', '..w........ww.w.', '..wwwwwwwwwwwww.'])
const ICONE_EQUIPE = ic(['......wwww......', '.....wwwwww.....', '.....wwwwww.....', '......wwww......', '................', '....wwwwwwww....', '...wwwwwwwwww...', '...wwwwwwwwww...', '...wwwwwwwwww...'])
const ICONE_CONFIG = ic(['.......ww.......', '...w..wwww..w...', '...wwwwwwwwww...', '....ww....ww....', '..www......www..', '..www......www..', '....ww....ww....', '...wwwwwwwwww...', '...w..wwww..w...', '.......ww.......'])
const ICONE_SOL = ic(['.......y........', '..y....y....y...', '...y.......y....', '.....yyyyy......', '....yyyyyyy.....', 'yy..yyyyyyy..yy.', '....yyyyyyy.....', '.....yyyyy......', '...y.......y....', '..y....y....y...', '.......y........'], { y: '#ffd23b' })
const ICONE_NEVE = ic(['.......w........', '.....w.w.w......', '......www.......', '..w....w....w...', '...w...w...w....', 'w..www.w.www..w.', '.w...wwWww...w..', 'wwwwwwWWWwwwwww.', '.w...wwWww...w..', 'w..www.w.www..w.', '...w...w...w....', '..w....w....w...', '......www.......', '.....w.w.w......', '.......w........', '................'], { w: '#bfe0ff', W: '#ffffff' }) // floco de neve
const ICONE_CHUVA = ic(['......kkkk......', '....kbbbbbbk....', '...kbBbbbbBbk...', '..kbbbbbbbbbbk..', '..kkkkkkkkkkkk..', '.......n........', '.......n........', '.......n........', '.....n.n........', '......n.........'], { b: '#3a6ac8', B: '#6a9aea', n: '#8a6438' })
const cena = document.querySelector<HTMLElement>('#cena')!
cena.innerHTML = `
  <canvas width="640" height="360" aria-label="Taverna"></canvas>
  <header class="cena-topo">
    <div class="recursos">
      <div class="painel cena-recursos">
        <span data-rotulo="Fame" aria-label="Fame">${svg(arteTaverna.estatuaAzul, 16)} <b id="fama"></b></span>
        <span data-rotulo="Served all-time" aria-label="Served all-time">${svg(icone('B'), 16)} <b id="servidos"></b></span>
        <span data-rotulo="Average Exp (0-5)" aria-label="Average Exp">${svg(ESTRELA, 16)} <b id="exp"></b></span>
      </div>
      <div class="painel cena-recursos"><span data-rotulo="Gold" aria-label="Gold">${svg(PEPITA, 16)} <b id="ouro"></b></span></div>
    </div>
    <div class="direita">
    <div class="painel cena-tempo">
      <span id="clima" role="img"></span><span id="dia"></span>
      <span class="ceu" id="ceu"><i id="astro"></i></span>
      <button class="btn" data-speed="0" aria-label="Pause">${svg(ICONE_PAUSA, 16)}</button>
      <button class="btn" data-speed="1" aria-label="Normal speed">${svg(ICONE_PLAY, 16)}</button>
      <button class="btn" data-speed="2" aria-label="Double speed">${svg(ICONE_2X, 16)}</button>
      <button class="btn" data-speed="3" aria-label="Triple speed">${svg(ICONE_3X, 16)}</button>
      <span class="ponto-divisor" aria-hidden="true">·</span>
      <button class="btn" id="config" aria-label="Settings">${svg(ICONE_CONFIG, 16)}</button>
    </div>
    <button class="guia-btn" id="equipe" aria-label="Staff" title="Staff">${svg(ICONE_EQUIPE, 16)}</button>
    <button class="guia-btn" id="politicas" aria-label="Policies" title="Policies">${svg(ICONE_POLITICAS, 16)}</button>
    <button class="guia-btn" id="estilo" aria-label="Customize" title="Customize">${svg(ICONE_ESTILO, 16)}</button>
    <button class="guia-btn" id="financas" aria-label="Finances" title="Finances">${svg(ICONE_FINANCAS, 16)}</button>
    <a class="guia-btn" href="/guide" target="_blank" rel="noopener" aria-label="Open the guide">?</a>
    </div>
  </header>
  <aside class="painel cena-rapida" id="rapida" aria-label="Quick shop"></aside>
  <footer class="cena-rodape">
    <div class="painel cena-ficha">${svg(vestir(HENRIDU), 25)}
      <div><span id="aviso"></span></div>
    </div>
    <div class="linha"><span class="linha" id="selecao" hidden><button class="btn" id="girar">Flip</button><button class="btn" id="vender"></button></span><button class="btn" id="vendermodo" aria-pressed="false" title="Sell a piece for half its price (K)">Sell</button><button class="btn" id="arrumar" aria-pressed="false">Arrange</button><span class="loja-pilha"><span class="zooms"><button class="btn" id="zoom-mais" aria-label="Zoom in" title="Zoom in (+)">+</button><button class="btn" id="zoom-menos" aria-label="Zoom out">-</button></span><button class="btn btn-gold" id="loja" aria-label="Shop" title="Shop">${svg(props.J, 32)}</button></span></div>
  </footer>
  <div class="modal" hidden><div class="painel"></div></div>`

const $ = (id: string) => cena.querySelector<HTMLElement>('#' + id)!
const modal = cena.querySelector<HTMLElement>('.modal')!
const caixa = modal.firstElementChild as HTMLElement
/** Mostra o aviso no painel de baixo; o painel some sozinho alguns segundos depois. */
let someAviso: number | undefined
function avisar(txt: string) {
  $('aviso').textContent = txt
  const ficha = cena.querySelector('.cena-ficha')!
  ficha.classList.remove('oculto')
  clearTimeout(someAviso)
  someAviso = window.setTimeout(() => ficha.classList.add('oculto'), 6000)
}
avisar(novo ? 'Day 1: sit back and watch. Your first guest is coming!' : 'Welcome back!')
dica('camera', 'Move the camera with A/D or the arrow keys, by dragging, or by resting the mouse on the left or right edge of the screen.', 1) // desde o dia 1: quem já tem save também vê, uma vez
const DICA_CAMERA_Y = 'You can now move the camera up, down and further right: W/S/D, the arrow keys, dragging, or the edges of the screen.'
dica('camera-y', DICA_CAMERA_Y, EXPANSAO_DESDE) // save que já passou do dia 10 também vê, uma vez
let ouroVisto = s.ouro
function hud() {
  const d = s.ouro - ouroVisto // o ouro conta até o valor novo
  if (d) ouroVisto += Math.sign(d) * Math.max(1, Math.ceil(Math.abs(d) * 0.12))
  $('ouro').textContent = String(ouroVisto)
  $('ouro').classList.toggle('sobe', d > 0)
  $('astro').style.left = `${Math.min(1, relogio / DIA) * 100}%` // ponto cinza andando pela barra
  $('fama').textContent = `${famaAgora()}%`
  $('servidos').textContent = String(s.servidos)
  $('exp').textContent = s.exp.n ? (s.exp.soma / s.exp.n).toFixed(1) : '-'
  const h = hora(relogio)
  const horas = relogio >= DIA ? 'Closed' : `${String(Math.floor(h)).padStart(2, '0')}:${Math.floor((h % 1) * 6)}0`
  $('ceu').dataset.hora = horas // a hora aparece ao passar o mouse na barra
  $('ceu').setAttribute('aria-label', horas)
  $('clima').innerHTML = svg(s.neve ? ICONE_NEVE : s.chuva ? ICONE_CHUVA : ICONE_SOL, 16)
  $('clima').setAttribute('aria-label', s.neve ? 'Snowy weather' : s.chuva ? 'Rainy weather' : 'Clear weather')
  $('clima').title = s.neve ? (temLareira() ? 'Snowy (the fireplace keeps guests coming)' : 'Snowy: few guests without a fireplace') : s.chuva ? 'Rainy' : 'Clear'
  $('dia').textContent = `Day ${s.dia}${relogio >= DIA ? ' · Closed' : ''}`
  const equipeTrancada = s.dia < EMPREGADOS_DESDE && !s.gratis // sempre visível; antes do dia certo fica apagado e só avisa quando abre
  $('equipe').classList.toggle('trancado', equipeTrancada)
  $('equipe').title = equipeTrancada ? `Staff · ${travaDia(EMPREGADOS_DESDE)}` : 'Staff'
  for (const [id, nome, dia] of [['financas', 'Finances', FINANCAS_DESDE], ['politicas', 'Policies', POLITICAS_DESDE], ['estilo', 'Customize', ESTILO_DESDE]] as const) $(id).classList.toggle('trancado', s.dia < dia), $(id).title = s.dia < dia ? `${nome} · ${travaDia(dia)}` : nome
  const zoomTrancado = s.dia < EXPANSAO_DESDE && nivelZoom >= ZOOM_NORMAL // afastar além do normal só do dia da expansão
  ;($('zoom-mais') as HTMLButtonElement).disabled = nivelZoom === 0
  ;($('zoom-menos') as HTMLButtonElement).disabled = nivelZoom === ZOOMS.length - 1 || zoomTrancado
  $('zoom-menos').title = zoomTrancado ? `Zoom out · ${travaDia(EXPANSAO_DESDE)}` : 'Zoom out (-)'
  rapida()
}

function abrir(html: string, acoes: Record<string, () => void> = {}) {
  caixa.className = 'painel' // cada painel começa sem o tamanho fixo da loja
  caixa.innerHTML = (fimDoDia ? '' : '<button class="btn fechar" data-a="fechar" aria-label="Close" title="Close (Esc)">✕</button>') + html // fim do dia só fecha abrindo o próximo
  modal.hidden = false
  caixa.querySelectorAll<HTMLButtonElement>('[data-a]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.a !== 'fechar') acoes[b.dataset.a!]()
    else if (!fimDoDia) modal.hidden = true
  }))
}
modal.addEventListener('click', (e) => { if (e.target === modal && !fimDoDia) modal.hidden = true })

/** Especial vendida hoje na barraca da rua, se houver. */
const especialHoje = () => ESPECIAIS.find((e) => e.id === s.barraca)
function cardapio(i: number) {
  const e = s.pecas[i], v = vivo[i]
  const lista = e.tipo === 'alquimia' ? RECEITAS.filter(daAlquimia) : e.tipo === 'fornalha' ? RECEITAS.filter((r) => r.fornalha) : RECEITAS.filter((r) => r.onde === e.tipo && !soAlquimia(r)) // do dia 13, o barril só faz cerveja
  const acoes = Object.fromEntries(lista.map((r) => [r.id, () => {
    if (s.ouro < r.custo) return
    gasta(r.custo)
    modal.hidden = true
    if (comPreparo(i)) { // alguém vai até lá e prepara; só depois começa a contar
      v.espera = r
      const cozinheiro = ajudantes.find((a) => a.funcao === 'cozinha')
      if (!cozinheiro) enfileira(limpezas, { tipo: 'alquimia', peca: i }) // sem cozinheiro, o Henridu faz
      return avisar(`${cozinheiro ? cozinheiro.quem.nome.split(' ')[0] : 'Henridu'} will prepare the ${r.nome}, then it ${e.tipo === 'fornalha' ? 'cooks' : 'brews'} for ${r.tempo}s`)
    }
    v.receita = r
    v.t = 0
    ;(e.tipo === 'forno' ? som.chiado : som.borbulha)()
    avisar(`${r.nome} cooking: ready in ${r.tempo}s`)
  }]))
  abrir(`<h2 class="painel-titulo">${e.tipo === 'forno' ? 'Stove' : e.tipo === 'alquimia' ? 'Alchemy table' : e.tipo === 'fornalha' ? 'Furnace' : 'Barrel'}</h2><div class="lista">${lista.map((r) =>
    {
    return `<button class="btn" data-a="${r.id}" ${r.dia > s.dia || r.custo > s.ouro ? 'disabled' : ''}>${svg(icone(r.icone), 24)}
      <span><b>${r.nome}</b><br><span class="muted">${r.dia > s.dia ? travaDia(r.dia) : `${r.custo}g · ${r.tempo}s · ${r.porcoes} servings × ${r.preco}g`}</span></span></button>`
  }).join('')}</div>`, acoes)
}


type Aba = 'moveis' | 'oficina' | 'decor' | 'comida' | 'show'
/** Móveis de cada aba: Furniture é onde o freguês fica; Workshop é onde a comida sai. */
type ItemMovel = { id: string; nome: string; peca: Peca }
/** Selo de cada novidade no "Unlocks tomorrow": nome curto e o desenho da peça (a estrela quando é regra nova, não peça). */
const NOVIDADE: Record<Novidade, [string, Grid]> = {
  areas: ['New areas', ESTRELA], grupos: ['Groups (2)', ESTRELA], grupos3: ['Groups (2-3)', ESTRELA], grupos4: ['Groups (2-4)', ESTRELA], banco: ['Drinking bench', BANCO_G], equipe: ['Staff: Cleaner', ESTRELA],
  neve: ['Snow days', ESTRELA], lareira: ['Fireplace', LAREIRA_G], decor: ['Decor', ESTRELA], cozinheiro: ['Staff: Cook', ESTRELA], coleta: ['Staff: Collector', ESTRELA], fazendeiro: ['Staff: Farmer', ESTRELA], seguranca: ['Staff: Security', ESTRELA], conserto: ['Staff: Repairs', ESTRELA], financas: ['Finances', ESTRELA], politicas: ['Policies', ESTRELA], fila: ['A line at the door', ESTRELA], estilo: ['Name and subtitle', ESTRELA], cor: ['Tavern color', ESTRELA], materiais: ['Floor, walls and furniture', ESTRELA], anexos: ['Tavern expansions', ESTRELA], doisEstilos: ['A second subtitle', ESTRELA],
  palcos: ['Stages', PALCO_G.musica], estoque: ['Staff: Supplier', ESTRELA], brigas: ['Tavern fights', ESTRELA], dorminhocos: ['Sleepy drinkers', ESTRELA], fazenda: ['Abandoned farm', ESTRELA], apostas: ['Gambling table', APOSTAS_G], forasteiros: ['Outside guests', ESTRELA],
}
const ITENS_ABA: Record<'moveis' | 'oficina', ItemMovel[]> = {
  moveis: [{ id: 'mesa', nome: 'Table', peca: { tipo: 'mesa', x: 0, y: 0 } }, { id: 'bar', nome: 'Bar', peca: { tipo: 'mesa', k: 'bar', x: 0, y: 0 } }, { id: 'cadeira', nome: 'Chair', peca: { tipo: 'cadeira', x: 0, y: 0 } }, { id: 'banco', nome: 'Drinking bench', peca: { tipo: 'cadeira', k: 'banco', x: 0, y: 0 } }, { id: 'lareira', nome: 'Fireplace', peca: { tipo: 'lareira', x: 0, y: 0 } }, { id: 'apostas', nome: 'Gambling table', peca: { tipo: 'mesa', k: 'apostas', x: 0, y: 0 } }],
  oficina: [{ id: 'balcao', nome: 'Counter', peca: { tipo: 'balcao', x: 0, y: 0 } }, { id: 'alquimia', nome: 'Alchemy table', peca: { tipo: 'alquimia', x: 0, y: 0 } }, { id: 'fornalha', nome: 'Furnace', peca: { tipo: 'fornalha', x: 0, y: 0 } }],
}
/** Itens da aba com preço de agora (o bar tem preço fixo, mais barato que a mesa). */
const itensDa = (aba: 'moveis' | 'oficina') => ITENS_ABA[aba].map((it) => {
  const m = MOVEIS.find((x) => x.tipo === it.peca.tipo)!
  const trava = it.id === 'alquimia' && s.dia < ALQUIMIA_DESDE ? travaDia(ALQUIMIA_DESDE) : it.id === 'fornalha' && s.dia < FORNALHA_DESDE ? travaDia(FORNALHA_DESDE) : it.id === 'lareira' && s.dia < NEVE_DESDE ? travaDia(NEVE_DESDE) : it.id === 'banco' && s.dia < BANCO_DESDE ? travaDia(BANCO_DESDE) : it.id === 'apostas' && s.dia < APOSTAS_DESDE ? travaDia(APOSTAS_DESDE) : undefined // trancado aparece, mas não compra
  return { ...it, g: gradeDe(it.peca), preco: it.id === 'bar' ? PRECO_BAR : it.id === 'apostas' ? PRECO_APOSTAS : precoMovel(m, indices(it.peca.tipo).length), trava }
})
const ABAS: [Aba, string][] = [['comida', 'Food'], ['moveis', 'Furniture'], ['oficina', 'Workshop'], ['decor', 'Decor'], ['show', 'Entertainment']]
let abaLoja: Aba = 'comida'
function loja() {
  const f = famaAgora()
  const botao = (id: string, nome: string, g: Grid, preco: number, trava?: string, quantidade?: number) =>
    `<button class="btn produto${trava ? ' trancado' : ''}" data-a="${id}" ${trava || preco > s.ouro ? 'disabled' : ''}>
      <span class="produto-info"><b>${nome}</b>${quantidade === undefined ? '' : `<span class="muted">×${quantidade} servings</span>`}${trava ? `<span class="muted">${trava}</span>` : ''}</span>
      <span class="produto-preco">${preco}g</span>${svg(g, 24)}</button>`
  const acoes: Record<string, () => void> = {}
  for (const [id] of ABAS) acoes[`aba-${id}`] = () => ((abaLoja = id), loja())
  let corpo = ''
  if (abaLoja === 'moveis' || abaLoja === 'oficina') corpo = `<div class="lista">${itensDa(abaLoja).map((it) => {
    acoes[it.id] = () => segura({ ...it.peca }, it.preco)
    return botao(it.id, it.nome, it.g, it.preco, it.trava)
  }).join('')}</div><p class="muted small">${abaLoja === 'moveis' ? 'Guests sit on chairs beside a table. A Bar takes chairs on its front side only. A chair alone is a waiting bench.' : `Each counter holds one dish.${s.dia >= ALQUIMIA_DESDE ? ' The Alchemy table brews drinks.' : ''}${s.dia >= FORNALHA_DESDE ? ' The Furnace cooks fancy dishes.' : ''}`}</p>`
  if (abaLoja === 'show') corpo = `<div class="lista">${PALCOS.map((pl) => {
    const feito = s.pecas.some((p) => p.tipo === 'palco' && p.k === pl.k) // um palco de cada
    const trava = s.dia < ENTRETENIMENTO_DESDE ? travaDia(ENTRETENIMENTO_DESDE) : feito ? 'Already built' : undefined
    if (!trava) acoes[`palco-${pl.k}`] = () => segura({ tipo: 'palco', k: pl.k, x: 0, y: 0 }, pl.preco)
    return botao(`palco-${pl.k}`, pl.nome, palcoPintado(pl.k), pl.preco, trava)
  }).join('')}</div><p class="muted small">Click a built stage to hire a performer. The more fun the show, the more guests order again and tip.</p>`
  if (abaLoja === 'decor') {
    for (const d of DECOR) acoes[d.k] = () => segura({ tipo: 'decor', k: d.k, x: 0, y: 0 }, d.preco)
    corpo = NIVEIS.map(([n, nome]) => `<h3 class="${f < n ? 'muted' : 'ouro'}">${nome}${f < n ? ` · ${n}% fame` : ''}</h3>
      <div class="lista">${DECOR.filter((d) => d.nivel === n).map((d) => botao(d.k, `${d.nome} +${d.fama}%`, props[d.k], d.preco, f < d.nivel ? `Needs ${d.nivel}% fame` : undefined)).join('')}</div>`).join('') + `<p class="muted small">Decor raises fame.${s.dia >= DECOR_DESDE ? ' A pretty tavern also makes visits nicer and gets guests ordering again.' : ''}</p>`
  }
  if (abaLoja === 'comida') corpo = `<div class="lista">${RECEITAS.filter((r) => r.id !== 'maca').sort((a, b) => Number(a.dia > s.dia || soAlquimia(a)) - Number(b.dia > s.dia || soAlquimia(b))).map((r) => { // trancados no fim
    const trava = r.dia > s.dia ? travaDia(r.dia) : r.fornalha ? 'Ingredients · Furnace' : soAlquimia(r) ? 'Ingredients · Alchemy' : undefined
    if (!trava) acoes[`comida-${r.id}`] = () => colocar(r)
    return botao(`comida-${r.id}`, r.nome, icone(r.icone), r.dia <= s.dia && (r.fornalha || soAlquimia(r)) ? r.custo : precoPronto(r), trava, r.porcoes) // feito em casa: mostra o custo dos ingredientes, não um preço de compra
  }).join('')}</div><p class="muted small">Pick a dish, then click an empty counter to place it. ${s.dia >= ALQUIMIA_DESDE ? 'Other drinks are brewed at an Alchemy table (Workshop).' : ''}</p>`
  abrir(`<h2 class="painel-titulo">Shop · ${s.ouro}g</h2>
    <div class="abas" role="tablist">${ABAS.map(([id, nome]) => `<button class="btn" role="tab" data-a="aba-${id}" aria-selected="${id === abaLoja}">${nome}</button>`).join('')}</div>
    ${corpo}`, acoes)
  caixa.classList.add('loja-painel') // mesmo tamanho e lugar em todas as abas
}
$('loja').addEventListener('click', () => ((balcaoAlvo = undefined), loja()))
/** Balcão vazio clicado: abre a loja na comida e o prato escolhido já vai para ele. */
let balcaoAlvo: number | undefined

// ---------------------------------------------------------------- loja rápida: coluna à esquerda com 4 itens da categoria; Q troca a categoria
const ABAS_RAPIDA: [Aba, string][] = [['moveis', 'Furniture'], ['oficina', 'Workshop'], ['comida', 'Food']] // decoração só na loja grande
let abaRapida = 0, rapidaVista = ''
type ItemRapido = { nome: string; g: Grid; preco: number; trava?: string; faz: () => void }
function itensRapidos(): ItemRapido[] {
  const aba = ABAS_RAPIDA[abaRapida][0]
  if (aba === 'moveis' || aba === 'oficina') return itensDa(aba).slice(0, 5).map((it) => ({ nome: it.nome, g: it.g, preco: it.preco, trava: it.trava, faz: () => segura({ ...it.peca }, it.preco) })) // trancado aparece apagado, com o dia em que abre
  return RECEITAS.filter((r) => r.id !== 'maca' && !soAlquimia(r) && !r.fornalha).sort((a, b) => Number(a.dia > s.dia) - Number(b.dia > s.dia)).slice(0, 5) // liberados primeiro, os trancados completam os 5
    .map((r) => ({ nome: `${r.nome} ×${r.porcoes}`, g: icone(r.icone), preco: precoPronto(r), trava: r.dia > s.dia ? travaDia(r.dia) : undefined, faz: () => ((balcaoAlvo = undefined), colocar(r)) }))
}
/** Redesenha só quando algo visível mudou (ouro, categoria, fama, peças). */
function rapida() {
  const itens = itensRapidos(), chave = `${abaRapida}|${s.ouro}|${itens.map((i) => `${i.preco}${i.trava ?? ''}`).join()}`
  if (chave === rapidaVista) return
  rapidaVista = chave
  $('rapida').innerHTML = `<button class="rapida-aba" data-r="aba" title="Change category (Q)"><span class="rapida-q"><i data-r="ant" aria-label="Previous category">◂</i><kbd>Q</kbd><i data-r="prox" aria-label="Next category">▸</i></span><small>${ABAS_RAPIDA[abaRapida][1]}</small></button>
    ${itens.map((it, k) => `<button class="btn rapida-slot${it.trava ? ' trancado' : ''}" data-r="${k}" title="${it.trava ? `${it.nome} · ${it.trava}` : `${it.nome} · ${it.preco}g (${k + 1})`}" ${it.trava || it.preco > s.ouro ? 'disabled' : ''}><kbd class="rapida-num">${k + 1}</kbd>${svg(it.g, 24)}<span>${it.trava ? it.trava.replace('From day', 'Day') : `${it.preco}g`}</span></button>`).join('')}
    ${'<span class="rapida-slot vazio" aria-hidden="true"></span>'.repeat(Math.max(0, 5 - itens.length))}` // sempre 5 slots: a coluna não muda de tamanho no Q
}
const trocaRapida = (passo = 1) => ((abaRapida = (abaRapida + passo + ABAS_RAPIDA.length) % ABAS_RAPIDA.length), rapida())
$('rapida').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-r]')
  if (!b || b.disabled || fimDoDia) return
  if (b.dataset.r === 'aba' || b.dataset.r === 'prox') return trocaRapida()
  if (b.dataset.r === 'ant') return trocaRapida(-1)
  itensRapidos()[Number(b.dataset.r)]?.faz()
})

/** Cor do líquido de cada bebida da alquimia: [líquido, brilho, bolha]. */
const COR_BEBIDA: Record<string, [string, string, string]> = {
  'cerveja-preta': ['#5a3018', '#8a5a30', '#c89a60'], // escura
  suco: ['#c0304a', '#ff7088', '#ffc0cc'], // frutas vermelhas
}
/** Barra fininha da mesa de alquimia, na cor da bebida: enquanto Henridu mistura (t < 0), listras correm. */
function barraAlquimia(x: number, topo: number, r: Receita, t: number) {
  const L = 24, H = 3, y = topo - 6, x0 = x - L / 2, [cor, brilho, bolha] = COR_BEBIDA[r.id] ?? ['#a050c8', '#d8a0f0', '#f0d0ff']
  rect('#1b1410', x0 - 1, y - 1, L + 2, H + 2) // contorno
  rect('#2a2028', x0, y, L, H) // vidro vazio
  if (t < 0) { // misturando: listras diagonais andando
    for (let k = -4; k < L; k += 4) {
      const sx = k + Math.floor(tempo / 60) % 4
      for (let d = 0; d < H; d++) if (sx + d >= 0 && sx + d < L) rect(cor, x0 + sx + d, y + H - 1 - d, 1, 1)
    }
    return
  }
  const w = Math.round(L * Math.min(1, t / r.tempo))
  rect(cor, x0, y, w, H) // líquido
  rect(brilho, x0, y, w, 1) // brilho em cima
  for (let k = 0; k < 2; k++) { // bolhinhas correndo no líquido
    const bx = Math.floor((tempo / 40 + k * 11) % L)
    if (bx < w - 1) rect(bolha, x0 + bx, y + 1 + (Math.floor(tempo / 150 + k) % 2), 1, 1)
  }
}

/** Modo colocar comida: a loja fecha, os balcões vazios piscam e o clique num deles põe o lote lá. */
let colocando: Receita | undefined
const balcoesVazios = () => indices('balcao').filter((b) => !vivo[b].prato)
function colocar(r: Receita) {
  if (s.ouro < precoPronto(r)) return som.erro()
  if (!balcoesVazios().length) return som.erro(), avisar('No empty counter: buy one in Workshop.')
  colocando = r
  modal.hidden = true
  const b = balcaoAlvo
  balcaoAlvo = undefined
  if (b !== undefined && !vivo[b].prato) { const [x0, y0, x1, y1] = caixaDe(b); return colocaEm((x0 + x1) / 2, (y0 + y1) / 2) }
  avisar(`Click an empty counter to place ${r.nome} (${precoPronto(r)}g, ${r.porcoes} servings).`)
}
function colocaEm(x: number, y: number) {
  const r = colocando!
  colocando = undefined
  const b = balcoesVazios().find((b) => dentro([x, y], caixaDe(b)))
  if (b === undefined) return avisar('Cancelled.')
  gasta(precoPronto(r))
  vivo[b].prato = { receita: r, porcoes: r.porcoes }
  if (r === especialHoje()) hoje.barraca = true
  som.moeda()
  avisar(`${r.nome} on the counter.`)
}

/** Configurações: gerenciar o save. Apagar pede confirmação no próprio painel e recarrega o jogo do zero. */
function config(confirmar = false) {
  const tecla = (k: string, o: string) => `<span><kbd>${k}</kbd> ${o}</span>`
  abrir(`<h2 class="painel-titulo">Settings</h2>
    <h3>Sound</h3>
    <div class="config-sons">
      <label>♪ Effects <input type="range" id="vol-efeitos" min="0" max="100" step="10" value="${s.mudo ? 0 : Math.round(s.volEfeitos * 100)}" style="--v: ${s.mudo ? 0 : Math.round(s.volEfeitos * 100)}%"><b id="vol-efeitos-n">${s.mudo ? 'off' : `${Math.round(s.volEfeitos * 100)}%`}</b></label>
      <label>♫ Music <input type="range" id="vol-musica" min="0" max="100" step="10" value="${s.musica ? Math.round(s.volMusica * 100) : 0}" style="--v: ${s.musica ? Math.round(s.volMusica * 100) : 0}%"><b id="vol-musica-n">${s.musica ? `${Math.round(s.volMusica * 100)}%` : 'off'}</b></label>
    </div>
    <h3>Tips</h3>
    <div class="linha config-dicas"><button class="btn" data-a="dicas" aria-pressed="${!s.semDicas}">Tips <b>${s.semDicas ? 'off' : 'on'}</b></button><button class="btn" data-a="rever">Show all tips again</button></div>
    <h3>Controls</h3>
    <div class="config-teclas">${tecla('E', 'Shop')}${tecla('Q', 'Quick shop category')}${tecla('R', 'Arrange')}${tecla('K', 'Sell')}${tecla('Space', 'Pause')}${tecla('Esc', 'Close / settings')}${tecla('W A S D', 'Move camera (further from day 10)')}${tecla('- +', 'Zoom out / in (from day 10)')}${tecla('Drag', 'Move camera (touch)')}</div>
    <p class="muted small">Arrange mode: arrows/WASD move the selected piece, Space places it, Enter is Done, Esc cancels.</p>
    <h3>Your tavern</h3>
    <div class="config-placar">
      <span><b>${s.dia}</b>day</span><span><b>${s.ouro}g</b>gold</span><span><b>${s.recorde}g</b>best day</span>
      <span><b>${s.exp.n ? (s.exp.soma / s.exp.n).toFixed(1) : '-'}</b>avg rating</span><span><b>${s.fama}%</b>fame</span><span><b>${s.pecas.length}</b>pieces</span>
    </div>
    <h3>Save</h3>
    <p class="muted small">Progress is saved when each day closes.</p>
    ${confirmar
      ? `<p class="vermelho">Delete this tavern forever? This cannot be undone.</p>
        <div class="linha"><button class="btn" data-a="nao">Keep it</button><button class="btn" data-a="apaga">Yes, delete</button></div>`
      : '<div class="linha"><button class="btn perigo" data-a="pergunta">Clear save data</button></div>'}`, {
    dicas: () => {
      s.semDicas = !s.semDicas
      salvarPrefs()
      config(confirmar)
    },
    rever: () => {
      s.dicas = []
      s.semDicas = false
      salvarPrefs()
      config(confirmar)
      avisar('Tips will show again as things happen.')
    },
    pergunta: () => config(true),
    nao: () => config(),
    apaga: () => {
      try { localStorage.removeItem(CHAVE) } catch { /* modo privado: não havia nada salvo */ }
      location.reload()
    },
  })
  ligaVolumes()
}
/** Os sliders de volume mudam na hora, sem redesenhar o painel (senão o arrasto do slider se perde). */
function ligaVolumes() {
  const efeitos = caixa.querySelector<HTMLInputElement>('#vol-efeitos'), mus = caixa.querySelector<HTMLInputElement>('#vol-musica')
  efeitos?.addEventListener('input', () => {
    const v = Number(efeitos.value) / 100
    s.mudo = audio.mudo = v === 0
    if (v) s.volEfeitos = audio.volEfeitos = v
    $('vol-efeitos-n').textContent = v ? `${efeitos.value}%` : 'off'
    efeitos.style.setProperty('--v', `${efeitos.value}%`)
    salvarPrefs()
  })
  efeitos?.addEventListener('change', () => som.serve()) // amostra do volume ao soltar
  mus?.addEventListener('input', () => {
    const v = Number(mus.value) / 100
    s.musica = audio.musica = v > 0
    if (v) s.volMusica = audio.volMusica = v
    $('vol-musica-n').textContent = v ? `${mus.value}%` : 'off'
    mus.style.setProperty('--v', `${mus.value}%`)
    atualizarMusica()
    salvarPrefs()
  })
}
$('config').addEventListener('click', () => config())

// ---------------------------------------------------------------- ajudantes (dia 14): um por função, trabalham sozinhos
const CANDIDATOS = [...ANOES.filter((a) => a.empregado), ...ARTISTAS_AJUDANTES]
/** Um serviço qualquer; `vale` diz se ainda precisa ser feito. */
type Servico = { onde: Ponto; vale: () => boolean; faz: () => void }
type Estoque = { tipo: 'repor'; b: number } | { tipo: 'encomenda'; est: number; r: Receita } | { tipo: 'entrega'; est: number }
type Ajudante = Ator & { servico?: Servico; lembra?: Map<number, Receita>; estoque?: Estoque; roubado?: number; quem: Anao; funcao: Funcao; alvo?: { tipo: 'mancha' | 'pegada'; ponto: Ponto } | { tipo: 'mesa'; cadeira: number } | { tipo: 'palco'; k: LugarPalco }; preparo?: number; trabalho: number } // preparo: estação que o cozinheiro vai preparar
const ajudantes: Ajudante[] = []
const INICIO_AJUDANTE: Ponto = [196, 116] // logo depois da porta, área sempre liberada
const novoAjudante = (id: string, funcao: Funcao): Ajudante => ({ quem: CANDIDATOS.find((a) => a.id === id)!, funcao, x: INICIO_AJUDANTE[0], y: INICIO_AJUDANTE[1], rota: [], trabalho: 0 })
/** Lugar de espera: o escolhido pelo jogador se ainda estiver em chão liberado, senão o padrão encostado na parede. */
const casaDe = (f: Funcao) => { const c = s.casas[f]; return c && corpoLivre(c[0], c[1], s.areas) ? c : casaPadrao(f) }
for (const [f, id] of Object.entries(s.equipe) as [Funcao, string][]) { if (CANDIDATOS.some((c) => c.id === id && (s.gratis || podeContratar(c.empregado!.tipo, f, s.dia)))) ajudantes.push(novoAjudante(id, f)); else delete s.equipe[f] } // save com ajudante que não existe mais, ou que não faz mais essa função: vaga livre
const tipoDe = (a: Ajudante) => EMPREGADOS[a.quem.empregado!.tipo]
const nivelDe = (a: Ajudante) => tipoDe(a).habilidades[a.funcao]
const rapidez = (a: Ajudante) => NIVEL[nivelDe(a)].rapidez
/** Errou o serviço (kobold avoado, mágica que falha): vai ter de refazer. */
function errou(a: Ajudante) {
  if (!temEfeito(a.quem.empregado!.tipo, a.funcao) || Math.random() >= (tipoDe(a).falha ?? 0)) return false
  flutua('Oops!', a.x, a.y - 22, '#ff9a4a')
  return true
}
/** Sem lugar escolhido: espera encostado na parede de cima, livre de móveis (pela esquerda, longe do canto da direita que fica sob os botões do topo; quem recolhe fica logo ao lado de quem limpa). */
function casaPadrao(f: Funcao): Ponto | undefined {
  const xs = Array.from({ length: 34 }, (_, k) => 188 + k * 8), y = 46
  const ok = (x: number) => corpoLivre(x, y, s.areas) && !s.pecas.some((_, i) => { const [x0, y0, x1, y1] = caixaDe(i); return x >= x0 - 14 && x <= x1 + 14 && y >= y0 - 2 && y <= y1 + 14 }) // folga larga: a comida e o número do balcão sobem por cima de quem fica logo atrás
  // um ao lado do outro, na ordem das abas do painel
  let x: number | undefined, antes = -Infinity
  if (f === 'fazenda' && temFazenda()) return [488, 112] // do lado de fora da porta dos fundos
  for (const g of Object.keys(FUNCAO_DESDE) as Funcao[]) { x = xs.find((x) => ok(x) && x >= antes + 16); if (g === f || x === undefined) break; antes = x }
  return x === undefined ? undefined : [x, y]
}
/** Alvo já é de alguém (Henridu na fila dele ou outro ajudante)? */
const jaTem = (ponto?: Ponto, cadeira?: number) => [henridu.tarefa, ...limpezas].some((t) => (ponto && (t?.tipo === 'mancha' || t?.tipo === 'pegada') && t.ponto === ponto) || (cadeira !== undefined && t?.tipo === 'mesa' && t.cadeira === cadeira))
  || ajudantes.some((o) => o.alvo && (ponto ? 'ponto' in o.alvo && o.alvo.ponto === ponto : 'cadeira' in o.alvo && o.alvo.cadeira === cadeira))
/** Cozinheiro (dia 15): prepara na fornalha e na mesa de alquimia no lugar do Henridu. */
function cozinha2(a: Ajudante, dt: number) {
  const k = rapidez(a)
  if (a.preparo !== undefined && !vivo[a.preparo]?.espera) a.preparo = undefined // o Henridu já fez
  if (a.preparo === undefined) {
    const nossa = (i: number) => vivo[i].espera && ![henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'alquimia' && t.peca === i)
    const i = s.pecas.map((_, i) => i).filter((i) => comPreparo(i) && nossa(i)).sort((p, q) => Math.hypot(s.pecas[p].x - a.x, s.pecas[p].y - a.y) - Math.hypot(s.pecas[q].x - a.x, s.pecas[q].y - a.y))[0]
    if (i === undefined) {
      const casa = casaDe('cozinha')
      if (casa && !a.rota.length && !('ate' in a.rota) && Math.hypot(casa[0] - a.x, casa[1] - a.y) > 4) a.rota = rota([a.x, a.y], casa)
      return void anda(a, 40 * dt)
    }
    a.preparo = i
    a.rota = rota([a.x, a.y], [s.pecas[i].x, s.pecas[i].y + 8])
    a.trabalho = 0
  }
  if (!anda(a, 40 * k * dt)) return
  if ((a.trabalho += dt) < 1 / k) return // um instante arrumando os ingredientes
  const i = a.preparo!, v = vivo[i], p = s.pecas[i]
  a.preparo = undefined
  if (!v?.espera) return
  v.receita = v.espera
  v.espera = undefined
  v.t = -PREPARO / k // cozinheiro rápido prepara mais rápido
  som.borbulha()
  flutua(p.tipo === 'fornalha' ? 'Cooking...' : 'Mixing...', p.x, p.y - 30, p.tipo === 'fornalha' ? '#ffb02a' : '#d8a0f0')
}
/** Fornecedor: repõe o balcão perto de acabar (compra pronto), pede ao cozinheiro bebida e prato complexo, e leva o que ficou pronto para o balcão. Balcão vazio: nada. */
const POUCO = 3
function fornece(a: Ajudante, dt: number) {
  const k = rapidez(a), goblin = ehGoblin(a.quem)
  const estacao = (r: Receita) => (r.fornalha ? 'fornalha' : 'alquimia')
  const fazendo = (r: Receita) => s.pecas.some((p, i) => comPreparo(i) && (vivo[i].espera === r || vivo[i].receita === r))
  const longe = (i: number) => Math.hypot(s.pecas[i].x - a.x, s.pecas[i].y - a.y)
  // lembra o prato de cada balcão que viu com comida; balcão que já estava vazio quando foi contratado fica vazio
  a.lembra ??= new Map()
  for (const b of indices('balcao')) { const r = vivo[b].prato?.receita; if (r && !semReposicao(r.id)) a.lembra.set(b, r) }
  const pratoDe = (b: number) => vivo[b].prato?.receita ?? a.lembra!.get(b)
  if (!a.estoque) {
    const pronta = s.pecas.map((_, i) => i).filter((i) => comPreparo(i) && pronto(vivo[i]) && !estragou(vivo[i])).sort((p, q) => longe(p) - longe(q))[0]
    const sobra = (b: number) => vivo[b].prato?.porcoes ?? 0
    const baixo = indices('balcao').filter((b) => pratoDe(b) && sobra(b) <= POUCO && !semReposicao(pratoDe(b)!.id)).sort((p, q) => sobra(p) - sobra(q))
    if (pronta !== undefined) a.estoque = { tipo: 'entrega', est: pronta }
    else for (const b of baixo) {
      const r = pratoDe(b)!
      if (!soAlquimia(r)) { a.estoque = { tipo: 'repor', b }; break }
      if (fazendo(r)) continue // já está sendo feito
      const est = s.pecas.map((_, i) => i).find((i) => s.pecas[i].tipo === estacao(r) && !vivo[i].receita && !vivo[i].espera)
      if (est !== undefined && s.ouro >= r.custo) { a.estoque = { tipo: 'encomenda', est, r }; break }
    }
    if (!a.estoque) {
      const casa = casaDe('estoque')
      if (casa && !a.rota.length && !('ate' in a.rota) && Math.hypot(casa[0] - a.x, casa[1] - a.y) > 4) a.rota = rota([a.x, a.y], casa)
      return void anda(a, 40 * dt)
    }
    const alvo = a.estoque.tipo === 'repor' ? a.estoque.b : a.estoque.est
    a.rota = rota([a.x, a.y], [s.pecas[alvo].x, s.pecas[alvo].y + (a.estoque.tipo === 'repor' ? 18 : 8)])
  }
  if (!anda(a, 40 * k * dt)) return
  const e = a.estoque
  a.estoque = undefined
  if (errou(a)) return
  if (e.tipo === 'repor') {
    const pr = vivo[e.b]?.prato, r = pr?.receita ?? a.lembra.get(e.b)
    if (!r) return
    const n = Math.min(r.porcoes, MAX_BALCAO - (pr?.porcoes ?? 0)), preco = Math.ceil((precoPronto(r) * n) / r.porcoes * (goblin ? 1.3 : 1)) // goblin embolsa o troco
    if (!n || s.ouro < preco) return
    gasta(preco)
    if (pr) pr.porcoes += n
    else vivo[e.b].prato = { receita: r, porcoes: n } // ficou vazio na frente dele: põe de novo
    som.moeda()
    flutua(`+${n} ${r.nome} (-${preco}g)`, s.pecas[e.b].x, s.pecas[e.b].y - 24, '#6cdc4a')
    return
  }
  const v = vivo[e.est], p = s.pecas[e.est]
  if (e.tipo === 'entrega') {
    if (!v?.receita || !pronto(v) || estragou(v)) return
    if (!noBalcao(v.receita, v.receita.porcoes)) return
    flutua(`${v.receita.nome} on the counter!`, p.x, p.y - 30, '#6cdc4a')
    v.receita = undefined
    som.serve()
    return
  }
  if (!v || v.receita || v.espera || s.ouro < e.r.custo) return
  gasta(e.r.custo)
  v.espera = e.r
  if (!temCozinheiro()) enfileira(limpezas, { tipo: 'alquimia', peca: e.est }) // sem cozinheiro, o Henridu prepara
  flutua(`${temCozinheiro() ? 'Cook' : 'Henridu'}, make ${e.r.nome}!`, p.x, p.y - 30, '#ffd23b')
}
/** Fazendeiro, segurança e consertador: vai no serviço mais perto, faz e volta para o lugar de espera. */
function atende(a: Ajudante, dt: number, lista: () => Servico[], passo: number, tempo: number) {
  const k = rapidez(a)
  if (a.servico && !a.servico.vale()) a.servico = undefined, a.rota = [] // alguém já fez
  if (!a.servico) {
    const longe = (x: Servico) => Math.hypot(x.onde[0] - a.x, x.onde[1] - a.y)
    a.servico = lista().sort((p, q) => longe(p) - longe(q))[0]
    if (!a.servico) {
      const casa = casaDe(a.funcao)
      if (casa && !a.rota.length && !('ate' in a.rota) && Math.hypot(casa[0] - a.x, casa[1] - a.y) > 4) a.rota = rota([a.x, a.y], casa)
      return void anda(a, 40 * dt)
    }
    a.rota = rota([a.x, a.y], a.servico.onde)
    a.trabalho = 0
  }
  if (!anda(a, passo * k * dt) || (a.trabalho += dt) < tempo / k) return
  const servico = a.servico
  a.servico = undefined
  if (!errou(a)) servico.faz()
}
/** Rega, colhe e replanta o que o jogador plantou por último em cada campo. O que está na fila do Henridu fica com ele. */
const servicosFazenda = () => PLOTS.flatMap((k): Servico[] => {
  const p = s.fazenda[k]
  if (p?.uso !== 'horta' || [henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'horta' && t.k === k)) return []
  const acao = proximaAcao(p), planta = CULTURAS.find((c) => c.id === p.ultima)
  if (acao === 'esperar' || (acao === 'escolher' && (!planta || s.ouro < planta.custo)) || (acao === 'colher' && balcaoPara(RECEITAS.find((r) => r.id === p.cultura)!, COLHEITA) === undefined)) return []
  return [{ onde: pontoPlot(k), vale: () => proximaAcao(p) === acao, faz: () => {
    if (acao === 'escolher') { if (s.ouro < planta!.custo) return; gasta(planta!.custo), Object.assign(p, { cultura: planta!.id, fase: 'plantar', t: 0 }) }
    cuidaHorta(k)
  } }]
})
/** Brigas primeiro; sem nenhuma, cobra o ajudante goblin que já embolsou um bom punhado. */
function servicosSeguranca(a: Ajudante): Servico[] {
  if (brigas.length) return brigas.map((g) => ({ onde: [g.a.x, g.a.y + 8], vale: () => brigas.includes(g), faz: () => (separa(g), som.pronto(), flutua('Break it up!', a.x, a.y - 22, '#6cdc4a')) }))
  return ajudantes.filter((g) => (g.roubado ?? 0) >= 5).map((g) => ({ onde: [g.x, g.y], vale: () => !brigas.length && ajudantes.includes(g) && !!g.roubado, faz: () => { if (Math.hypot(g.x - a.x, g.y - a.y) < 20) cobra(g) } })) // andou: escolhe de novo e vai atrás
}
const servicosConserto = (a: Ajudante) => s.pecas.flatMap((p): Servico[] => {
  const preco = () => (a.quem.empregado!.tipo === 'mago' ? 0 : consertoDe(p))
  return p.quebrado && s.ouro >= preco() ? [{ onde: [p.x, p.y + 8], vale: () => !!p.quebrado && s.pecas.includes(p), faz: () => { if (s.ouro >= preco()) conserta(p, preco()) } }] : []
})
function conserta(p: Peca, preco: number) {
  s.ouro -= preco
  p.quebrado = undefined
  som.poe()
  flutua(preco ? `Fixed! -${preco}g` : 'Fixed!', p.x, p.y - 18, '#6cdc4a')
}
/** Toma de volta 80% do que o ajudante goblin embolsou. */
function cobra(g: Ajudante) {
  const volta = Math.floor((g.roubado ?? 0) * 0.8)
  g.roubado = 0
  if (volta) s.ouro += volta, hoje.gorjetas += volta, som.moeda(), explode(g.x, g.y - 10, 8, OURO), flutua(`+${volta} recovered!`, g.x, g.y - 22, '#ffd23b')
  else flutua('Nothing on him', g.x, g.y - 22, '#9a8a78')
}
const semBriga = () => ajudantes.some((a) => a.funcao === 'seguranca' && a.quem.empregado!.tipo === 'troll')
function trabalha(a: Ajudante, dt: number) {
  if (!corpoLivre(a.x, a.y, s.areas, 0)) [a.x, a.y] = INICIO_AJUDANTE, a.rota = [] // pé dentro de área trancada (só o pé: andando rente à borda é normal): volta para a entrada
  if (a.funcao === 'cozinha') return cozinha2(a, dt)
  if (a.funcao === 'estoque') return fornece(a, dt)
  if (a.funcao === 'fazenda') return atende(a, dt, servicosFazenda, 40, 0.8)
  if (a.funcao === 'seguranca') return atende(a, dt, () => servicosSeguranca(a), 60, 0) // corre: a briga não espera
  if (a.funcao === 'conserto') return atende(a, dt, () => servicosConserto(a), 40, 3)
  const k = rapidez(a)
  if (a.alvo && (a.alvo.tipo === 'palco' ? !gorjetaPalco[a.alvo.k] || !posPalco(a.alvo.k) : a.alvo.tipo === 'mesa' ? !vivo[a.alvo.cadeira]?.resto || vivo[a.alvo.cadeira].resto!.limpar : !(a.alvo.tipo === 'mancha' ? sujeira : pegadas).includes(a.alvo.ponto))) a.alvo = undefined // sumiu ou o Henridu pegou
  if (!a.alvo) {
    // o capataz (Torvik) lê o salão: serviço perto de quem está esperando vale como se estivesse bem mais perto
    const urgente = (p: Ponto) => a.quem.empregado!.tipo === 'mestre' && clientes.some((c) => (c.estado === 'esperando' || c.estado === 'indo') && Math.hypot(c.x - p[0], c.y - p[1]) < 40) ? 120 : 0
    const custo = (p: Ponto) => Math.hypot(p[0] - a.x, p[1] - a.y) - urgente(p)
    const perto = <T,>(xs: T[], pos: (x: T) => Ponto) => xs.sort((p, q) => custo(pos(p)) - custo(pos(q)))[0]
    if (a.funcao === 'limpeza') {
      const sujos = [...(s.dia >= SUJEIRA_DESDE ? sujeira.map((p) => ({ tipo: 'mancha' as const, ponto: p })) : []), ...pegadas.map((p) => ({ tipo: 'pegada' as const, ponto: p }))].filter((x) => !jaTem(x.ponto))
      a.alvo = perto(sujos, (x) => x.ponto)
    } else {
      const mesas = indices('cadeira').filter((ci) => vivo[ci].resto && !vivo[ci].resto!.limpar && !jaTem(undefined, ci))
      const palcos = (Object.keys(gorjetaPalco) as LugarPalco[]).filter((k) => posPalco(k) && !ajudantes.some((o) => o.alvo?.tipo === 'palco' && o.alvo.k === k)) // moedas no palco
      const ondeE = (x: { tipo: 'mesa'; cadeira: number } | { tipo: 'palco'; k: LugarPalco }): Ponto => x.tipo === 'mesa' ? [s.pecas[x.cadeira].x, s.pecas[x.cadeira].y + 8] : pePalco(x.k)
      a.alvo = perto([...mesas.map((ci) => ({ tipo: 'mesa' as const, cadeira: ci })), ...palcos.map((k) => ({ tipo: 'palco' as const, k }))], ondeE)
    }
    if (!a.alvo) { // sem serviço: volta para o lugar de espera (se tiver um) e fica por ali
      const casa = casaDe(a.funcao)
      if (casa && !a.rota.length && !('ate' in a.rota) && Math.hypot(casa[0] - a.x, casa[1] - a.y) > 4) a.rota = rota([a.x, a.y], casa)
      return void anda(a, 40 * dt)
    }
    a.rota = rota([a.x, a.y], a.alvo.tipo === 'mesa' ? [s.pecas[a.alvo.cadeira].x, s.pecas[a.alvo.cadeira].y + 8] : a.alvo.tipo === 'palco' ? pePalco(a.alvo.k) : a.alvo.ponto)
    a.trabalho = 0
  }
  if (!anda(a, 40 * k * dt)) return
  if ((a.trabalho += dt) < 1.2 / k) return // um tempinho limpando ou recolhendo
  const alvo = a.alvo!
  a.alvo = undefined
  if (errou(a)) return
  if (alvo.tipo === 'palco') {
    const v = gorjetaPalco[alvo.k] ?? 0, leva = Math.round(v * (tipoDe(a).rouba ?? 0))
    gorjetaPalco[alvo.k] = v - leva // o goblin some com a parte dele
    recolhePalco(alvo.k)
    if (leva) (a.roubado = (a.roubado ?? 0) + leva), flutua(`-${leva} pocketed`, a.x, a.y - 24, '#ff5a4a')
  } else if (alvo.tipo === 'mesa') {
    const ci = alvo.cadeira, resto = vivo[ci].resto!, [px, py] = pratoEm(ci)
    vivo[ci].resto = undefined
    som.limpa()
    if (resto.gorjeta) {
      const leva = Math.round(resto.gorjeta * (tipoDe(a).rouba ?? 0)), fica = resto.gorjeta - leva
      s.ouro += fica
      hoje.gorjetas += fica
      flutua(`+${fica} tip`, px, py, '#ffd23b')
      if (leva) flutua(`-${leva} pocketed`, px, py - 8, '#ff5a4a'), (a.roubado = (a.roubado ?? 0) + leva), dica('goblin', 'The goblin pockets part of the tips! Click the goblin and Henridu will get most of it back.')
    } else flutua('Clean!', px, py, '#5ce6e6')
  } else {
    const lista = alvo.tipo === 'mancha' ? sujeira : pegadas, i = lista.indexOf(alvo.ponto)
    if (i >= 0) lista.splice(i, 1), som.limpa(), explode(alvo.ponto[0], alvo.ponto[1], 8, AGUA, 25)
  }
}
const salarios = () => ajudantes.reduce((n, a) => n + (s.gratis ? 0 : salarioDe(a.quem.empregado!.tipo, a.funcao)), 0) + artistasNoPalco().reduce((n, a) => n + a.cache, 0)

// ---------------------------------------------------------------- entretenimento (dia 16): um artista em cada palco; quanto mais graça, mais os anões compram de novo
type Artista = { id: string; palco: Palco; nome: string; tipo: string; desc: string; cache: number; graca: number | 'sorte'; g: () => Grid; vip?: string }
const ARTISTAS: Artista[] = [
  { id: 'fizz', palco: 'magia', nome: 'Fizzwick the Fumbler', tipo: 'Failed dwarf', desc: 'Half the tricks go wrong', cache: 6, graca: 1, g: () => dwarfSprite('Fizzwick', 'Peasant', 'feliz', { cabelo: '#8a6a3a', barba: 'curta', roupa: '#6a5a8a' }) },
  { id: 'aldra', palco: 'magia', nome: 'Aldra Runebeard', tipo: 'Dwarf sorcerer', desc: 'Sparks and vanishing mugs', cache: 14, graca: 2, g: () => dwarfSprite('Aldra', 'Mage', 'feliz', { cabelo: '#e0e0d8', barba: 'cheia', roupa: '#3a2a8a' }) },
  { id: 'oakhart', palco: 'magia', nome: 'Oakhart the Druid', tipo: 'Druid', desc: 'Makes the tables bloom', cache: 22, graca: 3, g: () => DRUIDA_G },
  { id: 'brina', palco: 'musica', nome: 'Brina Off-Key', tipo: 'Failed dwarf', desc: 'Loud, not always in tune', cache: 6, graca: 1, g: () => dwarfSprite('Brina', 'Peasant', 'feliz', { cabelo: '#c8501a', barba: 'nenhuma', longo: true, roupa: '#8a6a3a' }) },
  { id: 'gorrim', palco: 'musica', nome: 'Gorrim Songbeard', tipo: 'Dwarf singer', desc: 'Old mining songs everyone knows', cache: 14, graca: 2, g: () => dwarfSprite('Gorrim', 'Bard', 'feliz', { cabelo: '#3a2a1a', barba: 'cheia', roupa: '#8a2a2a' }) },
  { id: 'scarlett', palco: 'musica', nome: 'Scarlett', tipo: 'Star (VIP)', desc: 'The whole town comes to hear her', cache: 24, graca: 3, vip: 'scarlett', g: () => rosto(ANOES.find((a) => a.id === 'scarlett')!, 'feliz') },
  { id: 'nix', palco: 'piadas', nome: 'Nix the Goblin', tipo: 'Goblin', desc: 'Some days hilarious, some days awful', cache: 5, graca: 'sorte', g: () => GOBLIN },
  { id: 'tikki', palco: 'piadas', nome: 'Tikki the Kobold', tipo: 'Kobold', desc: 'Sharp jokes, good timing', cache: 14, graca: 2, g: () => arteTaverna.kobold },
  { id: 'grumbo', palco: 'piadas', nome: 'Grumbo the Orc', tipo: 'Orc', desc: 'Huge laugh, bigger jokes', cache: 22, graca: 3, g: () => arteTaverna.orc },
]
/** A graça do goblin muda a cada dia (0 a 3). */
let sorteGoblin = Math.floor(Math.random() * 4)
const gracaDe = (a: Artista) => (a.graca === 'sorte' ? sorteGoblin : a.graca)
const palcoDe = (k: Palco) => s.pecas.findIndex((p) => p.tipo === 'palco' && p.k === k)
/** Onde se toca: um palco do salão (pelo tipo) ou o palco grande de um terreno (`g` + número da área). */
type LugarPalco = Palco | `g${number}`
/** Pé do palco, ou undefined se ele não existe mais. */
function posPalco(l: LugarPalco): Ponto | undefined {
  if (l[0] === 'g') { const k = Number(l.slice(1)); if (s.fazenda[k]?.uso !== 'palco') return; const [x0, , x1, y1] = caixaArea(k); return [(x0 + x1) / 2, y1 - 24] }
  const p = s.pecas[palcoDe(l as Palco)]
  return p && [p.x, p.y]
}
/** Onde quem recolhe as moedas fica em pé. */
const pePalco = (l: LugarPalco): Ponto => { const [x, y] = posPalco(l)!; return l[0] === 'g' ? pontoPlot(Number(l.slice(1))) : [x, y + 6] }
/** Artistas em cena, cada um no seu lugar (vendeu o palco: o artista para de contar e de cobrar). No palco grande cabem dois, lado a lado. */
const emCena = () => [
  ...ARTISTAS.filter((a) => s.artistas[a.palco] === a.id && palcoDe(a.palco) >= 0).map((a) => ({ a, l: a.palco as LugarPalco, dx: 0 })),
  ...PLOTS.flatMap((k) => (s.fazenda[k]?.uso === 'palco' ? s.fazenda[k].artistas ?? [] : []).map((id, n, todos) => ({ a: ARTISTAS.find((a) => a.id === id)!, l: `g${k}` as LugarPalco, dx: todos.length < 2 ? 0 : n ? 14 : -14 }))),
]
const artistasNoPalco = () => emCena().map((e) => e.a)
/** Tira a pessoa de onde estiver, palco ou equipe: ninguém está em dois lugares. */
function tiraDeCena(id: string) {
  const i = ajudantes.findIndex((a) => a.quem.id === id)
  if (i >= 0) delete s.equipe[ajudantes[i].funcao], ajudantes.splice(i, 1)
  for (const k of Object.keys(s.artistas) as Palco[]) if (s.artistas[k] === id) delete s.artistas[k]
  for (const p of Object.values(s.fazenda)) if (p.artistas) p.artistas = p.artistas.filter((x) => x !== id)
}
/** Gorjeta jogada no palco pela plateia: só os melhores artistas (graça 3) ganham; o clique no palco recolhe. */
const gorjetaPalco: Partial<Record<LugarPalco, number>> = {}
function plateia(dt: number) {
  const comendo = clientes.filter((c) => c.estado === 'comendo' && !c.rota.length).length
  if (!comendo) return
  for (const { a, l, dx } of emCena()) {
    if (gracaDe(a) < 3 || Math.random() > (dt / 12) * Math.min(3, comendo)) continue // mais gente assistindo, mais moedas
    const [x, y] = posPalco(l)!, v = 1 + Math.floor(Math.random() * 4)
    gorjetaPalco[l] = Math.min(40, (gorjetaPalco[l] ?? 0) + v)
    flutua('+tip!', x + dx + (Math.random() * 16 - 8), y - 26, '#ffd23b'), explode(x + dx, y - 10, 4, OURO, 20)
  }
}
function recolhePalco(k: LugarPalco) {
  const v = gorjetaPalco[k] ?? 0, [x, y] = posPalco(k)!
  delete gorjetaPalco[k]
  s.ouro += v
  hoje.gorjetas += v
  som.moeda(), explode(x, y - 6, 10, OURO), flutua(`+${v} tip`, x, y - 20, '#ffd23b')
}
const diversao = () => artistasNoPalco().reduce((n, a) => n + gracaDe(a), 0) + (s.dia >= DECOR_DESDE ? gracaDecor(decorFama()) : 0) // enfeites também animam (do dia 15)
function painelPalco(k: Palco) {
  const acoes: Record<string, () => void> = {}
  const pl = PALCOS.find((x) => x.k === k)!
  const cartoes = ARTISTAS.filter((a) => a.palco === k).map((a) => {
    const meu = s.artistas[k] === a.id
    acoes[a.id] = () => {
      if (meu) delete s.artistas[k], avisar(`${a.nome} left the stage.`)
      else tiraDeCena(a.id), s.artistas[k] = a.id, som.moeda(), avisar(`${a.nome} is on stage!`)
      painelPalco(k)
    }
    return `<button class="btn produto${meu ? ' contratado' : ''}" ${meu ? 'data-selo="Hired"' : ''} data-a="${a.id}"><span class="produto-info"><b title="${a.nome}">${nomeCurto(a.nome, 13)}</b><span class="muted">${a.tipo}</span></span><span class="produto-preco">${a.cache}g/day</span>${svg(a.g(), 24)}<span class="produto-nota">${a.desc}</span></button>`
  }).join('')
  abrir(`<h2 class="painel-titulo">${pl.nome}</h2><div class="lista">${cartoes}</div>
    <p class="muted small">One performer per stage, paid at the end of each day. A better show makes guests order again and tip more.</p>`, acoes)
}
/** Palco grande da fazenda: até dois artistas, de qualquer tipo. */
function painelPalcoGrande(k: number) {
  const acoes: Record<string, () => void> = {}, meus = (s.fazenda[k].artistas ??= [])
  const cartoes = ARTISTAS.map((a) => {
    const meu = meus.includes(a.id), outro = !meu && artistasNoPalco().includes(a)
    acoes[a.id] = () => {
      if (!meu && meus.length >= 2) return som.erro(), avisar('The big stage fits two performers. Dismiss one first.')
      tiraDeCena(a.id)
      if (meu) avisar(`${a.nome} left the stage.`)
      else s.fazenda[k].artistas!.push(a.id), som.moeda(), avisar(`${a.nome} is on the big stage!`)
      painelPalcoGrande(k)
    }
    return `<button class="btn produto${meu ? ' contratado' : ''}" ${meu ? 'data-selo="Hired"' : ''} data-a="${a.id}"><span class="produto-info"><b title="${a.nome}">${nomeCurto(a.nome, 13)}</b><span class="muted">${outro ? 'On another stage' : a.tipo}</span></span><span class="produto-preco">${a.cache}g/day</span>${svg(a.g(), 24)}</button>`
  }).join('')
  abrir(`<h2 class="painel-titulo">Big stage · ${meus.length}/2</h2><div class="lista">${cartoes}</div>
    <p class="muted small">Two performers at once, of the same kind or not, paid at the end of each day.</p>`, acoes)
  caixa.classList.add('loja-painel')
}

// ---------------------------------------------------------------- fazenda abandonada (dia 18): 6 terrenos à direita, ligados ao salão pela porta dos fundos
/** Onde o Henridu fica em pé para cuidar do terreno: no corredor à esquerda dele. */
const pontoPlot = (k: number): Ponto => { const [x0, y0, , y1] = caixaArea(k); return [x0 - 4, (y0 + y1) / 2] }
const AREA_DA_PORTA = 5 // a porta dos fundos dá nesta área do salão
function comprarPlot(k: number) {
  if (s.dia < FAZENDA_DESDE) return avisar(`An abandoned farm. Its plots go on sale on day ${FAZENDA_DESDE}.`)
  if (!s.areas.includes(AREA_DA_PORTA)) return som.erro(), avisar('No way through yet: unlock the hall area on the middle right first.')
  const n = Object.keys(s.fazenda).length
  const usos: [Uso, string, string, Grid][] = [['horta', 'Crop field', 'Plant, water and harvest food for your counters', icone('g')], ['patio', 'Patio', 'More room for tables, chairs and decor', MESA_G], ['palco', 'Big stage', 'Hire two performers at once', PALCO_G.musica]]
  const acoes = Object.fromEntries(usos.map(([uso, nome]) => [uso, () => {
    const preco = precoPlot(uso, n)
    if (s.ouro < preco) return som.erro()
    s.ouro -= preco
    s.fazenda[k] = { uso }
    if (uso === 'patio') s.areas.push(k)
    pintaFundo() // abre a porta dos fundos na parede
    modal.hidden = true
    som.fanfarra()
    const [x0, y0, x1, y1] = caixaArea(k)
    explode((x0 + x1) / 2, (y0 + y1) / 2, 30, CONFETE, 60)
    avisar(uso === 'horta' ? 'Crop field ready! Click it to plant.' : uso === 'patio' ? 'Patio ready! Put tables, chairs and decor on it.' : `${nome} ready! Click it to hire two performers.`)
  }]))
  abrir(`<h2 class="painel-titulo">Abandoned plot</h2><p class="muted small">Clear it and choose what to build. This choice is final.</p>
    <div class="lista uma-coluna">${usos.map(([uso, nome, desc, g]) => `<button class="btn produto" data-a="${uso}" ${s.ouro < precoPlot(uso, n) ? 'disabled' : ''}><span class="produto-info"><b>${nome}</b><span class="muted">${desc}</span></span><span class="produto-preco">${precoPlot(uso, n)}g</span>${svg(g, 24)}</button>`).join('')}</div>
    <p class="muted small">Each plot you own makes the next one cost 100g more.</p>`, acoes)
}
/** Escolhe a semente: paga agora e o Henridu vai plantar. */
function painelHorta(k: number) {
  const acoes = Object.fromEntries(CULTURAS.map((c) => [c.id, () => {
    if (s.ouro < c.custo) return som.erro()
    gasta(c.custo)
    Object.assign(s.fazenda[k], { cultura: c.id, fase: 'plantar', t: 0 })
    limpezas.push({ tipo: 'horta', k })
    modal.hidden = true
    som.moeda()
    falaHenridu()
  }]))
  abrir(`<h2 class="painel-titulo">What to plant?</h2>
    <div class="lista">${CULTURAS.map((c) => { const r = RECEITAS.find((x) => x.id === c.id)!; return `<button class="btn produto" data-a="${c.id}" ${s.ouro < c.custo ? 'disabled' : ''}><span class="produto-info"><b>${c.nome}</b><span class="muted">${COLHEITA} × ${r.nome}</span></span><span class="produto-preco">${c.custo}g</span>${svg(icone(r.icone), 24)}</button>` }).join('')}</div>
    <p class="muted small">Plant, water, wait ${CRESCE}s and harvest. The food goes to a counter.</p>`, acoes)
}
/** Compra o prédio de cima ou o de baixo: um dos dois usos, para sempre. */
function comprarAnexo(l: Lado) {
  if (!aberta(...PASSAGEM[l])) return som.erro(), avisar('No way through yet: unlock the hall area next to it first.')
  const usos = ANEXOS.filter((a) => a.lado === l), G: Record<Anexo['uso'], Grid> = { vinho: icone('V'), peixe: icone('X'), hospedagem: props.k, casais: PALCO_G.musica }
  const acoes = Object.fromEntries(usos.map((a) => [a.uso, () => {
    if (s.ouro < a.preco) return som.erro()
    s.ouro -= a.preco
    s.anexos[l] = { uso: a.uso, t: 0 }
    pintaFundo()
    modal.hidden = true
    som.fanfarra()
    const [x0, y0, x1, y1] = caixaAnexo(l)
    explode((x0 + x1) / 2, (y0 + y1) / 2, 40, CONFETE, 80)
    avisar(l === 'cima' ? `${a.nome} ready! Click it when a batch is done and Henridu takes it to a counter.` : `${a.nome} ready! Guests go there by themselves after their meal.`)
  }]))
  abrir(`<h2 class="painel-titulo">${l === 'cima' ? 'Build above the tavern' : 'Build below the tavern'}</h2><p class="muted small">Choose one. This choice is final.</p>
    <div class="lista uma-coluna">${usos.map((a) => `<button class="btn produto" data-a="${a.uso}" ${s.ouro < a.preco ? 'disabled' : ''}><span class="produto-info"><b>${a.nome}</b><span class="muted">${a.desc}</span></span><span class="produto-preco">${a.preco}g</span>${svg(G[a.uso], 24)}</button>`).join('')}</div>`, acoes)
}
const produto = () => DOS_ANEXOS.find((r) => r.id === s.anexos.cima?.uso)
const loteAnexo = () => { const r = produto(); return !!r && s.anexos.cima!.t >= r.tempo }
function cliqueAnexo(l: Lado) {
  if (!s.anexos[l]) return comprarAnexo(l)
  if (l === 'baixo') { const { tempo: t, preco } = ESTADIA[s.anexos.baixo!.uso as keyof typeof ESTADIA], livres = QUARTOS - new Set(clientes.flatMap((c) => c.quarto ?? [])).size; return avisar(`${livres} of ${QUARTOS} rooms free. ${preco}g per guest, ${t}s each visit.`) }
  if ([henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'anexo')) return avisar('Henridu is on his way.')
  const r = produto()!
  if (!loteAnexo()) return avisar(`${r.nome}: next batch in ${Math.ceil(r.tempo - s.anexos.cima!.t)}s`)
  limpezas.push({ tipo: 'anexo' })
  som.serve()
  falaHenridu()
}
/** Henridu chegou na passagem de cima: leva o lote para um balcão (sem balcão livre, o lote espera). */
function pegaLote() {
  const r = produto()
  if (!r || !loteAnexo() || !noBalcao(r, r.porcoes)) return
  s.anexos.cima!.t = 0
  som.pronto(), explode(PASSAGEM.cima[0], 20, 16, OURO, 35), flutua(`+${r.porcoes} ${r.nome}`, PASSAGEM.cima[0], 14, '#6cdc4a')
}
/** O clique num terreno; no pátio nada: o que vale é o que está em cima dele. */
function cliquePlot(k: number): (() => void) | undefined {
  const p = s.fazenda[k]
  if (!p) return () => comprarPlot(k)
  if (p.uso === 'patio') return
  if (p.uso === 'palco') return () => (gorjetaPalco[`g${k}`] ? recolhePalco(`g${k}`) : painelPalcoGrande(k))
  return () => {
    const acao = proximaAcao(p)
    if ([henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'horta' && t.k === k)) return avisar('Henridu is on his way to the field.')
    if (acao === 'escolher') return painelHorta(k)
    if (acao === 'esperar') return avisar(`Ready to harvest in ${Math.ceil(CRESCE - (p.t ?? 0))}s`)
    limpezas.push({ tipo: 'horta', k })
    som.serve()
    falaHenridu()
  }
}
/** Henridu chegou no campo: planta, rega ou colhe, o que estiver na vez. */
function cuidaHorta(k: number) {
  const p = s.fazenda[k], acao = proximaAcao(p), [x0, y0, x1, y1] = caixaArea(k), x = (x0 + x1) / 2, y = (y0 + y1) / 2
  if (acao === 'plantar') p.fase = 'seca', som.poe(), explode(x, y, 10, POEIRA, 25), flutua('Planted! Now water it', x, y - 10, '#6cdc4a')
  else if (acao === 'regar') p.fase = 'crescendo', p.t = 0, som.limpa(), explode(x, y, 16, AGUA, 35), flutua('Watered!', x, y - 10, '#5ce6e6')
  else if (acao === 'colher') {
    const r = RECEITAS.find((c) => c.id === p.cultura)!
    if (!noBalcao(r, COLHEITA)) return // sem balcão livre: espera no pé
    p.ultima = p.cultura
    p.cultura = p.fase = p.t = undefined
    som.pronto(), explode(x, y, 16, OURO, 35), flutua(`+${COLHEITA} ${r.nome}`, x, y - 10, '#6cdc4a')
  }
}
function cresce(dt: number) {
  const r = produto()
  if (r && relogio < DIA && !loteAnexo() && (s.anexos.cima!.t += dt) >= r.tempo) som.pronto(), flutua(`${r.nome} ready!`, 320, -40, '#6cdc4a')
  for (const k of PLOTS) {
    const p = s.fazenda[k]
    if (p?.fase !== 'crescendo' || p.t! >= CRESCE) continue
    if ((p.t! += dt) >= CRESCE) { const [x0, y0, x1] = caixaArea(k); som.pronto(), flutua('Ready to harvest!', (x0 + x1) / 2, y0 + 30, '#6cdc4a') }
  }
}
let abaEquipe: Funcao = 'limpeza'
const DICA_FUNCAO: Partial<Record<Funcao, string>> = {
  coleta: 'New job in the Staff panel: a collector picks up tips and empty dishes.', cozinha: 'New job in the Staff panel: a cook prepares at the Furnace and the Alchemy table. Brina can now join the staff too!',
  fazenda: 'New job in the Staff panel: a farmer waters, harvests and replants your crop fields. Tikki can now join the staff too!',
  seguranca: 'New job in the Staff panel: security breaks up fights and gets stolen gold back. With Grumbo at work, no fight even starts!',
  conserto: 'New job in the Staff panel: someone to fix broken furniture. Fizzwick does it for free with magic, when it works.',
}
/** Abas do painel: função, nome, o que a pessoa está fazendo e o que a função faz. */
const ABAS_EQUIPE: [Funcao, string, string][] = [
  ['limpeza', 'Cleaning', 'Mops spills and footprints'], ['coleta', 'Collecting', 'Picks up tips and empty dishes'],
  ['estoque', 'Supply', 'Restocks counters that are running low'], ['cozinha', 'Cooking', 'Prepares at the Furnace and the Alchemy table'],
  ['fazenda', 'Farming', 'Waters, harvests and replants your crop fields'], ['seguranca', 'Security', 'Breaks up fights and gets stolen gold back from goblins'],
  ['conserto', 'Repairs', 'Fixes broken furniture, at the usual price'],
]
const abaAberta = (id: Funcao) => s.gratis || s.dia >= FUNCAO_DESDE[id]
function equipe() {
  const acoes: Record<string, () => void> = {}
  if (!abaAberta(abaEquipe)) abaEquipe = 'limpeza'
  for (const [id] of ABAS_EQUIPE.filter(([id]) => abaAberta(id))) acoes[`aba-${id}`] = () => ((abaEquipe = id), equipe())
  const secao = (funcao: Funcao, titulo: string) => `<p class="muted small">${titulo}</p><div class="lista">${CANDIDATOS.map((c) => {
    const t = EMPREGADOS[c.empregado!.tipo], meu = s.equipe[funcao] === c.id
    const outra = (Object.keys(s.equipe) as Funcao[]).find((f) => f !== funcao && s.equipe[f] === c.id) // já trabalha na outra função
    const nivel = t.habilidades[funcao], desc = `<b class="nivel" aria-label="Skill ${nivel} of 3">${'★'.repeat(nivel)}${'☆'.repeat(3 - nivel)}</b> ${temEfeito(c.empregado!.tipo, funcao) ? t.efeito!.texto : ['Slow', 'Average speed', 'Fast'][nivel - 1]}`
    if (!s.gratis && s.dia < t.desde) return `<button class="btn produto trancado" disabled><span class="produto-info"><b title="${c.nome}">${nomeCurto(c.nome, 13)}</b><span class="muted">${t.nome}</span></span><span class="produto-preco">${salarioDe(c.empregado!.tipo, funcao)}g/day</span>${svg(rosto(c, 'feliz'), 24)}<span class="produto-nota">${travaDia(t.desde)}</span></button>`
    acoes[c.id] = () => {
      const i = ajudantes.findIndex((a) => a.funcao === funcao)
      if (i >= 0) ajudantes.splice(i, 1)
      if (meu) delete s.equipe[funcao], avisar(`${c.nome} was dismissed.`)
      if (meu && funcao === 'cozinha') s.pecas.forEach((_, i) => { if (comPreparo(i) && vivo[i].espera && !limpezas.some((t) => t.tipo === 'alquimia' && t.peca === i)) enfileira(limpezas, { tipo: 'alquimia', peca: i }) }) // o que ficou para preparar volta para o Henridu
      else tiraDeCena(c.id), s.equipe[funcao] = c.id, ajudantes.push(novoAjudante(c.id, funcao)), som.moeda(), avisar(`${c.nome} is hired!`)
      equipe()
    }
    return `<button class="btn produto${meu ? ' contratado' : outra ? ' trancado' : ''}" ${meu || outra ? 'data-selo="Hired"' : ''} data-a="${c.id}" ${outra ? 'disabled' : ''}><span class="produto-info"><b title="${c.nome}">${nomeCurto(c.nome, 13)}</b><span class="muted">${meu || outra ? ABAS_EQUIPE.find(([f]) => f === (outra ?? funcao))![1] : artistasNoPalco().some((a) => a.id === c.id) ? 'On stage' : t.nome}</span></span><span class="produto-preco">${s.gratis ? 'Free' : `${salarioDe(c.empregado!.tipo, funcao)}g/day`}</span>${svg(meu || outra ? uniforme(c) : rosto(c, 'feliz'), 24)}<span class="produto-nota">${desc}</span></button>`
  }).join('')}</div>`
  abrir(`<h2 class="painel-titulo">Staff</h2>
    <div class="abas abas-equipe" role="tablist">${ABAS_EQUIPE.map(([id, nome]) => abaAberta(id)
      ? `<button class="btn" role="tab" data-a="aba-${id}" aria-selected="${id === abaEquipe}">${nome}</button>`
      : `<button class="btn trancado" role="tab" disabled title="Unlocks on day ${FUNCAO_DESDE[id]}">${nome}</button>`).join('')}</div>
    ${secao(abaEquipe, ABAS_EQUIPE.find(([id]) => id === abaEquipe)![2])}
    <p class="muted small">Each one does only one job. ${s.gratis ? 'Cheat on: no wages.' : 'Wages are paid at the end of each day.'} Hiring a performer takes them off the stage.</p>`, acoes)
}
$('equipe').addEventListener('click', () => (s.dia < EMPREGADOS_DESDE && !s.gratis ? (som.erro(), avisar(`Staff unlocks on day ${EMPREGADOS_DESDE}: hire helpers to do the work for you.`)) : equipe()))
$('financas').addEventListener('click', () => (s.dia < FINANCAS_DESDE ? (som.erro(), avisar(`Finances unlocks on day ${FINANCAS_DESDE}: a report of every day you closed.`)) : financas()))
$('politicas').addEventListener('click', () => (s.dia < POLITICAS_DESDE ? (som.erro(), avisar(`Policies unlocks on day ${POLITICAS_DESDE}: choose who your tavern is for.`)) : politicas()))

// ---------------------------------------------------------------- personalizar (dia 22): subtítulo que puxa um público e cor do uniforme
const ESTILOS: Record<Estilo, { nome: string; g: () => Grid; texto: string }> = {
  bar: { nome: 'Bar', g: () => icone('B'), texto: 'More guests who drink alcohol' },
  restaurante: { nome: 'Restaurant', g: () => icone('Q'), texto: 'More guests who come to eat' },
  entretenimento: { nome: 'Entertainment', g: () => PALCO_G.musica, texto: 'More show crowd, if someone performs' },
  apostas: { nome: 'Gambling', g: () => APOSTAS_G, texto: 'Players who bet double at your tables' },
  culturas: { nome: 'Cultures', g: () => uniformeDeFora(), texto: 'More outsiders of every kind' },
}
const uniformeDeFora = () => rosto(ANOES.find((a) => a.raca === 'elfo')!, 'feliz')
type AbaEstilo = 'nome' | 'cor' | 'materiais'
let abaEstilo: AbaEstilo = 'nome'
const ABAS_ESTILO: [AbaEstilo, string, number][] = [['nome', 'Name', ESTILO_DESDE], ['cor', 'Color', COR_DESDE], ['materiais', 'Materials', MATERIAL_DESDE]]
function personalizar() {
  const acoes: Record<string, () => void> = {}
  const troca = (id: string, faz: () => void) => (acoes[id] = () => (faz(), som.poe(), personalizar()))
  for (const [id, , dia] of ABAS_ESTILO) if (s.dia >= dia) acoes[`aba-${id}`] = () => ((abaEstilo = id), personalizar())
  const nome = () => {
    for (const id of Object.keys(ESTILOS) as Estilo[]) troca(id, () => (s.estilos = escolheEstilo(s.estilos, id, s.dia)))
    return `<label class="titulo-campo"><span class="muted small">Title</span><input id="titulo" type="text" maxlength="${TITULO_MAX}" placeholder="Henridu's Tavern" autocomplete="off" spellcheck="false"></label>
    <p class="muted small">${s.dia >= DOIS_ESTILOS_DESDE ? 'Subtitles: pick up to two. Half of your new guests come for them.' : `Subtitle: half of your new guests come for it. A second one from day ${DOIS_ESTILOS_DESDE}.`}</p>
    <div class="lista tres">${(Object.keys(ESTILOS) as Estilo[]).map((id) => `<button class="btn produto estilo${s.estilos.includes(id) ? ' contratado' : ''}" data-a="${id}" aria-pressed="${s.estilos.includes(id)}"><span class="produto-info"><b>${ESTILOS[id].nome}</b></span>${svg(ESTILOS[id].g(), 24)}<span class="produto-nota">${ESTILOS[id].texto}</span></button>`).join('')}</div>`
  }
  const cor = () => {
    // a primeira opção (-1) é Default: sem uniforme, cada palco com a sua cor, lanternas só à noite
    const paleta = (campo: 'cor' | 'corPalco' | 'corLuz') => `<div class="cores">${[{ nome: 'Default', cor: '' }, ...CORES.map((c) => (campo !== 'corLuz' ? c : { nome: c.luz === '#ffffff' ? 'White' : c.nome, cor: c.luz }))].map((c, n) => {
      troca(`${campo}-${n - 1}`, () => {
        s[campo] = n - 1
        if (campo === 'cor') cena.querySelector('.cena-ficha > svg')!.outerHTML = svg(uniforme(HENRIDU), 25)
      })
      return `<button class="btn cor" data-a="${campo}-${n - 1}" aria-pressed="${s[campo] === n - 1}" ${n ? `aria-label="${c.nome}" title="${c.nome}" style="background:${c.cor}"` : ''}>${n ? '' : c.nome}</button>`
    }).join('')}</div>`
    return `<p class="muted small">Uniforms and title. Default: no uniform, everyone wears their own clothes.</p>${paleta('cor')}
    <p class="muted small">Stages. Default: each stage keeps its own color.</p>${paleta('corPalco')}
    <p class="muted small">Lights. Default: lamps only at night. With a color, they stay on all day.</p>${paleta('corLuz')}`
  }
  const materiais = () => ([['piso', 'Floor', PISOS, (m: Material) => amostra(m, 'w')], ['parede', 'Walls', PAREDES, (m: Material) => amostra(m, '#')], ['madeira', 'Furniture', MADEIRAS, (_: Material, i: number) => naMadeira(MESA_G, i)]] as const).map(([campo, titulo, lista, g]) => {
    lista.forEach((_, i) => (acoes[`${campo}-${i}`] = () => (gasta(lista[i].preco), (s[campo] = i), pintaFundo(), som.moeda(), personalizar())))
    return `<p class="muted small">${titulo}</p><div class="lista quatro">${lista.map((m, i) => `<button class="btn material" data-a="${campo}-${i}" aria-pressed="${s[campo] === i}" ${s[campo] === i || s.ouro < m.preco ? 'disabled' : ''}>${svg(g(m, i), 32)}<span>${m.nome}<br><span class="${s[campo] === i ? 'muted' : 'preco'}">${s[campo] === i ? 'In use' : `${m.preco}g`}</span></span></button>`).join('')}</div>`
  }).join('')
  const corpo = { nome, cor, materiais }[abaEstilo]() // antes do abrir: também registra os cliques da aba
  abrir(`<h2 class="painel-titulo">Customize</h2>
    <div class="abas" role="tablist">${ABAS_ESTILO.map(([id, titulo, dia]) => s.dia >= dia
      ? `<button class="btn" role="tab" data-a="aba-${id}" aria-selected="${id === abaEstilo}">${titulo}</button>`
      : `<button class="btn trancado" role="tab" disabled title="${travaDia(dia)}">${titulo}</button>`).join('')}</div>
    ${corpo}`, acoes)
  const campo = caixa.querySelector<HTMLInputElement>('#titulo')
  if (campo) campo.value = s.titulo, campo.addEventListener('input', () => (s.titulo = campo.value.trim()))
}
$('estilo').addEventListener('click', () => (s.dia < ESTILO_DESDE ? (som.erro(), avisar(`Customize unlocks on day ${ESTILO_DESDE}: give your tavern a name and a subtitle.`)) : personalizar()))

// ---------------------------------------------------------------- políticas (dia 20): proibir públicos especializa a taverna
const banido = (p: Politica) => s.dia >= POLITICAS_DESDE && s.banidos.includes(p)
const bonusDe = (c: Cliente) => bonusPolitica(s.dia >= POLITICAS_DESDE ? s.banidos : [], !deFora(c.quem), emCena().length > 0)
function politicas() {
  const acoes: Record<string, () => void> = {}
  const cartao = (id: Politica, nome: string, g: Grid, bom: string, ruim: string, troca: string) => {
    const fora = s.banidos.includes(id)
    acoes[id] = () => {
      s.banidos = fora ? s.banidos.filter((p) => p !== id) : [...s.banidos, id]
      som.poe()
      politicas()
    }
    return `<button class="btn produto politica${fora ? ' banida' : ''}" data-a="${id}" aria-pressed="${fora}"><span class="produto-info"><b>${nome}</b></span><span class="produto-preco">${fora ? 'Banned' : 'Allowed'}</span>${svg(g, 24)}<span class="produto-nota"><span class="bom">+ ${bom}</span><br><span class="ruim">- ${ruim}</span><br><span class="troca">Ban: ${troca}</span></span></button>`
  }
  const de = (raca: string) => spriteDe(ANOES.find((a) => a.raca === raca)!)
  abrir(`<h2 class="painel-titulo">Policies</h2><p class="muted small">Click to ban or allow. It counts for guests who have not arrived yet.</p>
    <div class="lista">${cartao('alcool', 'Alcohol', icone('B'), 'Drinkers, bets and double tips', 'Fights and sleepers', 'more families')}
    ${cartao('show', 'Show crowd', PALCO_G.musica, 'Leave coins on your stages', 'Take up room, buy nothing', 'better tips in a show')}</div>
    <hr class="divisor-painel">
    <div class="lista">${cartao('goblin', 'Goblins', de('goblin'), 'Eat fast and free the table', 'Steal tips, upset some dwarves', 'dwarves tip 50% more')}
    ${cartao('troll', 'Orcs', de('troll'), 'Buy 3 servings at once', 'May break chairs and tables', 'nothing breaks')}
    ${cartao('elfo', 'Elves', de('elfo'), 'Pay 4 times the price', 'Upset some dwarves', 'dwarves buy 2 servings')}
    ${cartao('kobold', 'Kobolds', de('kobold'), 'More guests to serve', 'Stay long, never tip', 'faster tables')}</div>`, acoes)
}

// ---------------------------------------------------------------- finanças: relatório dos dias fechados
/** Barras de um valor por dia (os últimos 14): verde para cima, vermelho quando negativo; `b` empilha uma segunda série em vermelho. */
function barras(h: DiaFechado[], a: (d: DiaFechado) => number, b?: (d: DiaFechado) => number) {
  const dias = h.slice(-14), topo = Math.max(1, ...dias.map((d) => Math.abs(a(d)) + (b ? b(d) : 0)))
  return `<div class="fin-barras">${dias.map((d) => {
    const va = a(d), vb = b ? b(d) : 0, pct = (v: number) => `${Math.round((Math.abs(v) / topo) * 100)}%`
    return `<div class="fin-coluna" title="Day ${d.dia}: ${va}${b ? ` / ${vb}` : ''}"><div class="fin-pilha">${b ? `<i class="fin-b" style="height:${pct(vb)}"></i>` : ''}<i class="${va < 0 ? 'fin-neg' : 'fin-a'}" style="height:${pct(va)}"></i></div><small>${d.dia}</small></div>`
  }).join('')}</div>`
}
function financas() {
  const h = s.historico, t = totaisHistorico(h)
  const cartao = (rotulo: string, valor: string, cls = '') => `<div class="dia-cartao fin-cartao"><span>${rotulo}</span><b class="dia-valor ${cls}">${valor}</b></div>`
  const linhas = [...h].reverse().map((d) => `<tr><td>${d.dia}</td><td>${d.vendas + d.gorjetas}g</td><td class="vermelho">${d.custos + d.salarios}g</td><td class="${d.lucro < 0 ? 'vermelho' : 'ouro'}">${d.lucro}g</td><td>${d.gorjetas}g</td><td>${d.servidos}</td><td class="vermelho">${d.bravos}</td><td>${d.nota ?? '-'}</td></tr>`).join('')
  abrir(`<h2 class="painel-titulo">Finances</h2>${!h.length ? '<p class="muted">Reports start when your next day closes.</p>' : `
    <div class="dia-grade fin-grade">
      ${cartao('Total profit', `${t.lucro}g`, t.lucro < 0 ? 'vermelho' : '')}
      ${cartao('Tips', `${t.gorjetas}g`)}
      ${cartao('Served', String(t.servidos))}
      ${cartao('Left hungry', String(t.bravos), 'vermelho')}
      ${cartao('Best day', t.melhor ? `Day ${t.melhor.dia} · ${t.melhor.lucro}g` : '-')}
      ${cartao('Avg rating', t.nota === null ? '-' : t.nota.toFixed(1))}
    </div>
    <h3 class="fin-titulo">Profit by day</h3>${barras(h, (d) => d.lucro)}
    <h3 class="fin-titulo">Guests by day <small class="muted">served · <span class="vermelho">left hungry</span></small></h3>${barras(h, (d) => d.servidos, (d) => d.bravos)}
    <h3 class="fin-titulo">Tips by day</h3>${barras(h, (d) => d.gorjetas)}
    <h3 class="fin-titulo">Every day</h3>
    <table class="fin-tabela"><thead><tr><th>Day</th><th>Earned</th><th>Costs</th><th>Profit</th><th>Tips</th><th>Served</th><th>Hungry</th><th>Rating</th></tr></thead><tbody>${linhas}</tbody></table>`}`)
  if (h.length) caixa.classList.add('loja-painel') // com relatório: painel alto que rola, como a loja; vazio fica pequeno
}

function resumo() {
  for (const v of vivo) if (v.resto) v.resto.limpar = false // nenhuma seleção passa de dia: a fila do Henridu já está vazia aqui, então a mesa volta a aceitar clique
  fimDoDia = true
  const neve = s.dia + 1 === NEVE_DESDE || (s.dia + 1 > NEVE_DESDE && Math.random() < CHANCE_NEVE) // o primeiro dia de neve é certo
  const amanha = { neve, chuva: !neve && s.dia + 1 >= CHUVA_DESDE && Math.random() < 0.3, barraca: temBarraca(s.dia + 1) ? sorteia(ESPECIAIS).id : '' } // eventos do próximo dia: chuva e barraca na rua
  const novas = RECEITAS.filter((r) => r.dia === s.dia + 1)
  const media = hoje.avaliados ? hoje.exp / hoje.avaliados : 0, n = Math.round(media), total = hoje.vendas + hoje.gorjetas, recorde = total > s.recorde && s.dia > 1
  if (total > s.recorde) s.recorde = total
  const perda = hoje.avaliados ? Math.min(famaAgora(), perdaFama(Math.round(media * 10) / 10)) : 0 // a nota arredondada, a mesma que aparece na tela
  s.fama -= perda
  if (hoje.avaliados) s.famaPerdida = perda ? s.famaPerdida + perda : Math.max(0, s.famaPerdida - 3) // dia bom devolve aos poucos
  const pago = Math.min(s.ouro, salarios()) // salário do dia
  s.ouro -= pago
  const dia = contaDoDia({ vendas: hoje.vendas, gorjetas: hoje.gorjetas, custos: hoje.custos, salarios: pago })
  s.historico = [...s.historico.filter((d) => d.dia !== s.dia), { dia: s.dia, vendas: hoje.vendas, gorjetas: hoje.gorjetas, custos: hoje.custos, salarios: pago, lucro: dia.lucro, servidos: hoje.servidos, bravos: hoje.bravos, vips: hoje.vips, nota: hoje.avaliados ? Math.round(media * 10) / 10 : null, fama: famaAgora() }] // vai para o save junto com o dia fechado
  const conta = (v: number, cls = 'ouro') => `<b class="${cls}" data-n="${v}">0</b>`
  const cartao = (g: Grid, rotulo: string, valor: string) => `<div class="dia-cartao">${svg(g, 24)}<span>${rotulo}</span><b class="dia-valor">${valor}</b></div>`
  // o que destrava amanhã, cada um com o seu sprite
  const destrava = [
    ...novas.map((r) => `<span class="dia-novo">${svg(icone(r.icone), 24)}${r.nome}</span>`),
    ...(s.dia + 1 === ALQUIMIA_DESDE ? [`<span class="dia-novo">${svg(GRADES.alquimia, 24)}Alchemy table</span>`] : []),
    ...(s.dia + 1 === FORNALHA_DESDE ? [`<span class="dia-novo">${svg(FORNALHA_G, 24)}Furnace</span>`] : []),
    ...novidades(s.dia + 1, GOBLIN_CLIENTE_DESDE).map((n) => `<span class="dia-novo">${svg(NOVIDADE[n][1], 24)}${NOVIDADE[n][0]}</span>`),
  ]
  abrir(`<h2 class="painel-titulo">Day ${s.dia} closed</h2>
    <p class="estrelas" aria-label="Day rating ${hoje.avaliados ? media.toFixed(1) : '-'} of 5">${[0, 1, 2, 3, 4].map((k) => `<span class="${k < n ? 'ganhou' : ''}" style="animation-delay:${0.3 + k * 0.35}s">${svg(ESTRELA, 32)}</span>`).join('')}</p>
    <p class="nota-dia">Day rating: <b>${hoje.avaliados ? media.toFixed(1) : '-'}</b> / 5</p>
    <div class="dia-grade">
      ${cartao(PEPITA, 'Profit', `<small>${conta(dia.ganho, '')} - ${conta(dia.custo, 'vermelho')} =</small> ${conta(dia.lucro, dia.lucro < 0 ? 'vermelho' : '')}g`)}
      ${cartao(rosto(COMUNS[0], 'feliz'), 'Served', `${conta(hoje.servidos, '')}${hoje.vips ? ` <small>(${conta(hoje.vips, '')} VIP)</small>` : ''}`)}
    </div>
    <p class="dia-linha">Left hungry ${conta(hoje.bravos, 'vermelho')}${s.dia >= GORJETA_DESDE ? ` · Sales ${conta(hoje.vendas, '')}g · Tips ${conta(hoje.gorjetas, '')}g` : ''}${hoje.custos ? ` · Food -${hoje.custos}g` : ''}${pago ? ` · Wages -${pago}g` : ''} · Fame <b>${famaAgora()}%</b>${perda ? ` <b class="vermelho">(-${perda}%)</b>` : ''}</p>
    ${destrava.length ? `<div class="dia-amanha"><span class="muted">Unlocks tomorrow</span><div>${destrava.join('')}</div></div>` : ''}
    <div class="linha"><button class="btn btn-gold" data-a="abrir">Open day ${s.dia + 1}</button></div>`, {
    abrir: () => {
      s.dia++
      s.chuva = amanha.chuva
      s.neve = amanha.neve
      if (s.neve) avisar(temLareira() ? 'Snowy day! Your fireplace keeps the tavern warm and guests keep coming.' : 'Snowy day! Few guests brave the cold. A fireplace (Furniture) would bring them in.')
      if (s.dia === NEVE_DESDE) dica('neve', 'From now on some days bring snow, and few guests come out in the cold. Build a Fireplace (Furniture) to keep them coming!', NEVE_DESDE)
      s.barraca = amanha.barraca
      if (s.chuva) avisar('Rainy day! Fewer passers-by on the street, but guests hurry in out of the rain more often.')
      if (s.dia === SUJEIRA_DESDE && sujeira.length) dica('mancha', 'You can now clean spills! Click them: dirt spoils the guests\' visit and holds your fame back.', SUJEIRA_DESDE)
      if (s.dia === EXPANSAO_DESDE) dica('expansao', 'You can now expand the tavern! Click a dark locked area to unlock it. Each new area costs more than the last.', EXPANSAO_DESDE), dica('camera-y', DICA_CAMERA_Y, EXPANSAO_DESDE)
      sorteGoblin = Math.floor(Math.random() * 4)
      if (s.dia === BANCO_DESDE) dica('banco-bebida', 'New: the Drinking bench (Furniture). Guests who order a drink can sit there without a table!', BANCO_DESDE)
      if (s.dia === FORNALHA_DESDE) dica('fornalha', 'New: the Furnace (Workshop) cooks fancy dishes!', FORNALHA_DESDE)
      if (s.dia === DECOR_DESDE) dica('decor', 'Decor now does more than fame: a pretty tavern makes visits nicer and guests order one more round!', DECOR_DESDE)
      if (s.dia === ENTRETENIMENTO_DESDE) dica('show', 'You can now build stages! Find them in the Shop, Entertainment tab.', ENTRETENIMENTO_DESDE)
      if (s.dia === EMPREGADOS_DESDE) dica('equipe', 'You can now hire a cleaner! Click the Staff button at the top right. More jobs open every day until day 20.', EMPREGADOS_DESDE)
      for (const [f, txt] of Object.entries(DICA_FUNCAO) as [Funcao, string][]) if (s.dia === FUNCAO_DESDE[f]) dica(`equipe-${f}`, txt, s.dia)
      if (s.dia === FINANCAS_DESDE) dica('financas', 'New: the Finances button at the top right shows a report of every day you closed.', FINANCAS_DESDE)
      if (s.dia === POLITICAS_DESDE) dica('politicas', 'New: the Policies button at the top right. Ban or allow drinks, the show crowd and each kind of outsider to shape your tavern!', POLITICAS_DESDE)
      if (s.dia === ESTILO_DESDE) dica('estilo', 'New: the Customize button at the top right. Name your tavern and pick a subtitle to bring in the guests you want!', ESTILO_DESDE)
      if (s.dia === COR_DESDE) dica('cor', 'New in Customize: pick colors for your staff, your stages and your lights.', COR_DESDE)
      if (s.dia === MATERIAL_DESDE) dica('materiais', 'New in Customize: buy a new floor, new walls and new wood for your furniture.', MATERIAL_DESDE)
      if (s.dia === DOIS_ESTILOS_DESDE) dica('doisEstilos', 'New in Customize: your tavern can now have two subtitles!', DOIS_ESTILOS_DESDE)
      if (s.dia === ANEXO_DESDE) dica('anexos', 'New: build above and below the tavern! Click the empty land: wine or fish above, guest rooms or a couples lounge below.', ANEXO_DESDE)
      if (s.dia === BRIGA_DESDE) dica('briga', 'Drinkers may now start fights! Click the dust cloud fast: Henridu drops everything to break it up.', BRIGA_DESDE)
      if (s.dia === SONO_DESDE) dica('sono', 'Some drinkers now fall asleep at the table. Click to wake them (no tip), or let them nap for a double tip.', SONO_DESDE)
      if (s.dia === FAZENDA_DESDE) dica('fazenda', 'The abandoned farm to the right is for sale! Click a plot to turn it into a crop field, a patio or a big stage. The camera also goes further in every direction.', FAZENDA_DESDE)
      if (s.dia === APOSTAS_DESDE) dica('apostas', 'New: the Gambling table (Shop, Furniture)! Drinkers play while they drink and the house takes a cut. Watch out for fights.', APOSTAS_DESDE)
      if (s.dia === CHUVA_DESDE) dica('chuva', 'Rain can bring muddy footprints. Click each footprint and Henridu will clean it.', CHUVA_DESDE)
      if (especialHoje()) avisar(`A stall is on the street selling ${especialHoje()!.nome}, a special famous guests love!`)
      relogio = chegada = 0
      hoje = { servidos: 0, bravos: 0, vendas: 0, gorjetas: 0, custos: 0, vips: 0, chegaram: 0, exp: 0, avaliados: 0, barraca: false, brigas: 0 }
      fimDoDia = false
      modal.hidden = true
    },
  })
  // números contando, estrelas com moedinha, recorde com fanfarra e confete
  const alvos = [...caixa.querySelectorAll<HTMLElement>('[data-n]')], t0 = performance.now()
  const sobe = (agora: number) => {
    const k = Math.min(1, (agora - t0) / 900)
    for (const el of alvos) el.textContent = String(Math.round(Number(el.dataset.n) * k))
    if (k < 1) requestAnimationFrame(sobe)
  }
  requestAnimationFrame(sobe)
  for (let k = 0; k < n; k++) setTimeout(som.moeda, 300 + k * 350)
  if (recorde) setTimeout(() => (som.fanfarra(), explode(cam.x + W / 2, cam.y + 40, 60, CONFETE, 90)), 300 + n * 350)
  const balcao = vivo.flatMap((v, i): [number, string, number][] => (v.prato ? [[i, v.prato.receita.id, v.prato.porcoes]] : []))
  salvar({ ...s, dia: s.dia + 1, ...amanha, balcao }) // o único save: o dia fechado, com a comida que sobrou, vira o começo do próximo
}

// ---------------------------------------------------------------- simulação
const COMUNS = ANOES.filter((a) => !VIPS.includes(a.id))
/** O prato favorito de cada anão comum: ele espera pelo prato favorito e só come ele. */
const GOSTO = gostos(COMUNS.map((a) => a.id))
const gostosDe = (a: Anao) => (Object.values(s.equipe).includes(a.id) || (deFora(a) && s.dia < GOBLIN_CLIENTE_DESDE) || (a.raca && banido(a.raca)) ? [] : // contratado não vem como freguês; goblin, troll, kobold e elfo só do dia 20
   pratosDe(GOSTO[a.id]).filter((r) => !r.alcool || !banido('alcool'))) // contratado não vem mais como freguês; pratos da fornalha valem para todos
const sentado = (ci: number): Ponto => [s.pecas[ci].x, s.pecas[ci].y - 2]
/** Porções já prometidas a quem está indo buscar nesse balcão: ainda estão lá, mas ninguém mais conta com elas. */
const reservas = (b: number) => clientes.filter((o) => o.estado === 'buscando' && o.balcao === b).length
const serve = (c: Cliente, b: number) => {
  const p = vivo[b].prato, quer = c.pedido ?? c.quer
  return !!p && (!quer || p.receita === quer) && p.porcoes - reservas(b) > 0
}

const temGorjeta = (i: number) => !vivo[i].cliente && !!vivo[i].resto?.gorjeta && !vivo[i].resto!.louca
const livres = (publico?: Publico, pegaGorjeta = false, soBar = false, bebe = false) => {
  const vagas = assentos(bebe).filter((i) => (!ocupada(i) || (pegaGorjeta && temGorjeta(i))) && (!soBar || ehBanco(i) || ehBar(mesaDa(i))) && (!publico || publico === 'alcool' || !ehAposta(i))) // quem quer ficar sozinho só senta no bar
  if (pegaGorjeta) vagas.sort((a, b) => Number(temGorjeta(b)) - Number(temGorjeta(a))) // vai direto na gorjeta
  if (s.dia < PUBLICO_DESDE || !publico) return vagas
  const compativeis = vagas.filter((i) => {
    if (ehBanco(i)) return true // no banco cada um bebe o seu
    const grupo = grupoMesa(mesaDa(i))
    return !indices('cadeira').some((c) => grupo.includes(mesaDa(c)) && vivo[c].cliente && vivo[c].cliente!.publico !== publico)
  })
  const bons = compativeis.length ? compativeis : vagas, jogo = bons.filter(ehAposta)
  return publico === 'alcool' && jogo.length ? jogo : bons // quem bebe prefere a mesa de apostas
}
/** Um anão de pé ali encostaria em algum móvel. */
const colado = ([x, y]: Ponto) => s.pecas.some((_, i) => { const [x0, y0, x1, y1] = caixaDe(i); return x >= x0 - 8 && x <= x1 + 8 && y >= y0 - 4 && y <= y1 + 12 })
/** Escolhe um ponto livre no salão, afastado dos demais clientes que aguardam. */
function esperaEm(c: Cliente): Ponto | undefined {
  if (s.dia >= BANCO_DESDE) { // cadeira sem mesa livre: espera sentado
    const banco = indices('cadeira').find((i) => mesaDa(i) < 0 && !ehBanco(i) && !s.pecas[i].quebrado && !clientes.some((o) => o !== c && o.banco === i) && aberta(s.pecas[i].x, s.pecas[i].y))
    if (banco !== undefined) {
      c.banco = banco
      dica('banco', 'A chair without a table is a waiting bench: guests sitting there wait much longer.', BANCO_DESDE)
      return (c.vaga = sentado(banco))
    }
  }
  c.banco = undefined
  const reservadas = clientes.flatMap((o) => o !== c && o.vaga ? [o.vaga] : [])
  const pontos: Ponto[] = []
  for (let y = 52; y <= 180; y += 24) for (let x = 196; x <= 452; x += 20) {
    const p: Ponto = [x, y]
    if (!aberta(x, y) || naCaixa(p, PORTA, 40, 30) || naCaixa(p, [PORTA[0], PORTA[1] + 30], 40, 30)) continue // longe da porta: quem espera ali tampa a entrada
    if (colado(p)) continue
    if (reservadas.some(([px, py]) => Math.abs(x - px) < 20 && Math.abs(y - py) < 24)) continue
    pontos.push(p)
  }
  const b = indices('balcao')[0], junto = c.grupo?.find((o) => o !== c && o.vaga)?.vaga // grupo espera colado: perto de quem já tem lugar
  const origem: Ponto = junto ?? (b === undefined ? PORTA : [s.pecas[b].x, s.pecas[b].y + 34])
  // fora do corredor: longe da frente dos balcões e encostado em parede ou móvel (o meio do salão é passagem)
  const frentes = indices('balcao').map((i): Ponto => [s.pecas[i].x, s.pecas[i].y + 18])
  const custo = (p: Ponto) => custoVaga({
    distancia: junto ? Math.hypot(p[0] - origem[0], p[1] - origem[1]) : Math.hypot(p[0] - origem[0], p[1] - origem[1]) / 2, // grupo fica colado; sozinho aceita andar mais para sair do caminho
    frenteBalcao: frentes.some(([fx, fy]) => Math.abs(p[0] - fx) < 22 && Math.abs(p[1] - fy) < 26),
    encostado: p[0] - SALAO[0] < 24 || SALAO[2] - p[0] < 24 || p[1] - SALAO[1] < 28 || SALAO[3] - p[1] < 24
      || s.pecas.some((_, i) => { const [x0, y0, x1, y1] = caixaDe(i); return p[0] >= x0 - 18 && p[0] <= x1 + 18 && p[1] >= y0 - 10 && p[1] <= y1 + 22 }),
  })
  pontos.sort((a, b) => custo(a) - custo(b))
  return (c.vaga = pontos[0])
}
/** n cadeiras livres numa mesma mesa (mesas encostadas contam como uma), sem gente do outro público. */
function assentosJuntos(n: number, publico: Publico): number[] | undefined {
  const vistas = new Set<number>()
  for (const mi of indices('mesa')) {
    if (vistas.has(mi)) continue
    const grupo = grupoMesa(mi)
    grupo.forEach((g) => vistas.add(g))
    const cadeiras = assentos().filter((c) => grupo.includes(mesaDa(c)))
    if (s.dia >= PUBLICO_DESDE && cadeiras.some((c) => vivo[c].cliente && vivo[c].cliente!.publico !== publico)) continue
    const vagas = cadeiras.filter((c) => !ocupada(c) && (publico === 'alcool' || !ehAposta(c)))
    if (vagas.length >= n) return vagas.slice(0, n)
  }
}
/** Grupo de 2 até maxGrupo(dia) fregueses do mesmo público (comida ou álcool), cada um com o seu prato favorito. */
function entraGrupo(temGosto: (a: Anao) => Receita[], quarto?: number) {
  const casal = quarto !== undefined && s.anexos.baixo?.uso === 'casais' // casal bebe, família come
  const publicos = (quarto === undefined ? ['food', 'alcool'] as Publico[] : [casal ? 'alcool' : 'food'] as Publico[]).filter((p) => COMUNS.filter((a) => temGosto(a).some((r) => publicoDaReceita(r) === p)).length >= 2)
  if (!publicos.length) return false
  const publico = sorteia(publicos)
  const fas = COMUNS.filter((a) => temGosto(a).some((r) => publicoDaReceita(r) === publico)).sort(() => Math.random() - 0.5)
  const n = casal ? 2 : Math.min(fas.length, 2 + Math.floor(Math.random() * (maxGrupo(s.dia) - 1)))
  const lugares = assentosJuntos(n, publico)
  const [ox, oy] = sorteia(pontasRua()), grupo: Cliente[] = [], reto = Math.random() < 2 / 3 // o grupo anda do mesmo jeito
  for (const quem of fas.slice(0, n)) {
    const quer = sorteia(temGosto(quem).filter((r) => publicoDaReceita(r) === publico))
    const c: Cliente = { quem, x: ox, y: oy, rota: [], estado: 'indo', t: 0, espera: 0, cadeira: lugares?.[grupo.length] ?? -1, publico, humor: 'neutro', quer, grupo, quarto, reto, rastro: grupo.length ? undefined : [], marcas: Math.random() < 0.25 ? 0 : 2 }
    const espera = esperaEm(c)
    if (!espera) { // sem lugar para todos esperarem: o grupo nem entra
      for (const o of grupo) clientes.splice(clientes.indexOf(o), 1), o.cadeira >= 0 && (vivo[o.cadeira].cliente = undefined)
      return false
    }
    c.rota = rota([c.x, c.y], espera, c.reto)
    if (c.cadeira >= 0) vivo[c.cadeira].cliente = c
    grupo.push(c)
    clientes.push(c)
  }
  hoje.chegaram += n
  for (const c of grupo) busca(c)
  flutua(quarto === undefined ? `Group of ${n}!` : casal ? 'A couple!' : `Family of ${n}!`, PORTA[0], PORTA[1] - 16, '#ffd23b')
  return true
}
/** Vem só pelo show: fica em pé perto de um palco, não consome e deixa moedas nele. */
function entraPlateia() {
  const cenas = emCena()
  if (!cenas.length) return false
  const { l } = sorteia(cenas), [px, py] = posPalco(l)!, k = l[0] === 'g' ? Number(l.slice(1)) : -1
  // na frente do palco, em filas: no grande, na faixa de pedra e no corredor logo abaixo; no salão, duas filas (quatro com o subtítulo de entretenimento)
  const [x0, , x1, y1] = k >= 0 ? caixaArea(k) : [0, 0, 0, 0]
  const pontos = k >= 0 ? [-10, 3].flatMap((dy) => [0, -13, 13, -26, 26].map((dx): Ponto => [(x0 + x1) / 2 + dx, y1 + dy])) : (s.estilos.includes('entretenimento') ? [14, 28, 42, 56] : [14, 28]).flatMap((dy) => [0, -14, 14, -28, 28].map((dx): Ponto => [px + dx, py + dy]))
  const vaga = pontos.find((p) => (k >= 0 || (aberta(...p) && !colado(p))) && !clientes.some((c) => c.vaga && Math.hypot(c.vaga[0] - p[0], c.vaga[1] - p[1]) < 11))
  const gente = COMUNS.filter((a) => !Object.values(s.equipe).includes(a.id) && !(a.raca && banido(a.raca)))
  if (!vaga || !gente.length) return false
  const [x, y] = sorteia(pontasRua()), c: Cliente = { quem: sorteia(gente), x, y, rota: [], estado: 'assistindo', t: 0, espera: 0, cadeira: -1, publico: 'food', humor: 'feliz', palco: l, vaga, reto: Math.random() < 2 / 3 }
  c.rota = rota([x, y], vaga, c.reto)
  hoje.chegaram++
  clientes.push(c)
  return true
}
/** Chega pela rua (ou é um passante que gostou do cardápio). Primeiro pega a comida, depois senta. */
function entra(de?: Passante) {
  if (hoje.chegaram >= maxClientes(s.dia)) return false
  // Cada cliente entra apenas se seu prato estiver no balcão.
  const noBalcao = new Set(vivo.flatMap((v) => (v.prato ? [v.prato.receita] : [])))
  const todos = (a: Anao) => gostosDe(a).filter((r) => noBalcao.has(r))
  const estilo = s.estilos.length ? sorteia(s.estilos) : undefined // com dois subtítulos, cada chegada sorteia um
  const doEstilo = (a: Anao) => todos(a).filter((r) => atrai(estilo!, deFora(a), publicoDaReceita(r)))
  // com subtítulo, parte das chegadas sai só do público dele (se houver alguém); no de apostas, só se há mesa de jogo
  const puxa = !!estilo && Math.random() < FOCO && (estilo !== 'apostas' || assentos().some(ehAposta)) && (de ? [de.quem] : COMUNS).some((a) => doEstilo(a).length)
  // parte das chegadas vem pelo vinho ou pelo peixe do anexo, enquanto houver no balcão
  const daCasa = DOS_ANEXOS.find((r) => r.id === s.anexos.cima?.uso), soDaCasa = (a: Anao) => todos(a).filter((r) => r === daCasa)
  const pelaCasa = !puxa && Math.random() < FOCO_ANEXO && (de ? [de.quem] : COMUNS).some((a) => soDaCasa(a).length)
  const temGosto = puxa ? doEstilo : pelaCasa ? soDaCasa : todos, joga = puxa && estilo === 'apostas' // jogador vem sem grupo e direto para a mesa de jogo
  if (!noBalcao.size || (de && !temGosto(de.quem).length)) return false
  // VIP só vem se a especial dele estiver no balcão
  const especialDe = (a: Anao) => ESPECIAIS.find((e) => e.vip === a.id)
  const vipsFora = ANOES.filter((x) => VIPS.includes(x.id) && !artistasNoPalco().some((a) => a.vip === x.id) && noBalcao.has(especialDe(x)!) && !clientes.some((c) => c.quem === x))
  const vip = !de && vipsFora.length > 0 && Math.random() < chanceVip(famaAgora(), s.dia)
  if (!de && !vip && s.dia >= POLITICAS_DESDE && !banido('show') && Math.random() < (estilo === 'entretenimento' ? PLATEIA_FOCO : CHANCE_PLATEIA) && entraPlateia()) return true
  const baixo = s.anexos.baixo?.uso as keyof typeof ESTADIA | undefined, quarto = baixo && quartoLivre(clientes.map((c) => c.quarto))
  if (!de && !vip && quarto !== undefined && Math.random() < chanceQuarto(baixo!, emCena().length > 0) && entraGrupo(todos, quarto)) return true
  const fregueses = COMUNS.filter((a) => temGosto(a).length)
  if (!de && !vip && !fregueses.length) return false
  if (!de && !vip && !joga && s.dia >= GRUPOS_DESDE && Math.random() < (banido('alcool') ? CHANCE_FAMILIA : CHANCE_GRUPO) && entraGrupo(temGosto)) return true
  const quem = de?.quem ?? (vip ? sorteia(vipsFora) : sorteia(fregueses))
  const pedido = vip ? especialDe(quem) : undefined
  const quer = pedido ? undefined : sorteia(temGosto(quem))
  const publico = publicoDaReceita(pedido ?? quer!)
  const sozinho = !pedido && !joga && s.dia >= SOZINHO_DESDE && Math.random() < CHANCE_SOZINHO
  const lugares = livres(publico, false, sozinho, ehBebida(pedido ?? quer))
  const ci = lugares.length ? sorteia(lugares) : -1
  hoje.chegaram++
  const [ox, oy] = de ? [de.x, de.y] : sorteia(pontasRua())
  const c: Cliente = { quem, x: ox, y: oy, rota: [], estado: 'indo', t: 0, espera: 0, cadeira: ci, publico, humor: 'neutro', pedido, quer, sozinho, emote: sozinho ? 'sozinho' : undefined, emoteT: sozinho ? 2.5 : undefined, reto: Math.random() < 2 / 3, marcas: Math.random() < 0.25 ? 0 : 2 } // só 1 em 4 entra com lama, e deixa no máximo 2 marcas
  const espera = esperaEm(c)
  if (!espera) { hoje.chegaram--; return false }
  c.rota = rota([ox, oy], espera, c.reto)
  if (ci >= 0) vivo[ci].cliente = c
  clientes.push(c)
  busca(c)
  if (pedido) avisar(`VIP! ${quem.nome} wants ${pedido.nome}: pays double, tips triple`), flutua('VIP!', PORTA[0], PORTA[1] - 16), som.fanfarra(), explode(PORTA[0], PORTA[1], 16, OURO)
  return true
}

/** O anão vai sozinho ao balcão buscar um prato que sirva; a porção já fica reservada para ele. */
function busca(c: Cliente) {
  if (c.cadeira < 0 && c.grupo) { // grupo só senta junto: reserva lugar para todos de uma vez, ou ninguém senta
    const sem = c.grupo.filter((o) => o.cadeira < 0 && o.estado !== 'saindo')
    const lugares = assentosJuntos(sem.length, c.publico)
    if (!lugares) return false
    sem.forEach((o, k) => { o.cadeira = lugares[k]; vivo[lugares[k]].cliente = o })
  }
  if (c.cadeira < 0) {
    c.pegaGorjeta ??= !c.pedido && s.dia >= GORJETA_ALHEIA_DESDE && Math.random() < CHANCE_PEGA_GORJETA
    const ci = livres(c.publico, c.pegaGorjeta, c.sozinho, ehBebida(c.pedido ?? c.quer))[0]
    if (ci === undefined) return false
    c.cadeira = ci
    vivo[ci].cliente = c
  }
  const b = indices('balcao').find((b) => serve(c, b))
  if (b === undefined) return false
  c.prato = vivo[b].prato!.receita // reserva; a porção só sai do balcão quando ele chegar e pegar
  c.balcao = b
  c.vaga = c.banco = undefined // sai do banco de espera
  c.estado = 'buscando'
  c.rota = rota([c.x, c.y], [s.pecas[b].x, s.pecas[b].y + 18], c.reto) // de frente para o balcão, sem a cabeça por cima dele
  return true
}

/** Móveis mudaram: quem tinha reservado uma cadeira que sumiu ou ficou sem mesa procura outra; quem leva comida segue a cadeira até o lugar novo. */
function refazLugares() {
  for (const c of [...clientes]) {
    if (sentou(c) || c.estado === 'brigando' || c.estado === 'saindo') continue
    const bebe = ehBebida(c.pedido ?? c.quer)
    if (c.cadeira >= 0 && !assentos(bebe).includes(c.cadeira)) vivo[c.cadeira].cliente = undefined, c.cadeira = -1
    if (c.cadeira < 0 && (c.estado === 'buscando' || c.estado === 'levando')) {
      const ci = livres(c.publico, false, c.sozinho, bebe)[0]
      if (ci !== undefined) c.cadeira = ci, vivo[ci].cliente = c
      else if (c.estado === 'levando') { vaiEmboraBravo(c, 'No seat!'); continue }
      else { // ainda não pegou a comida: solta a porção e volta a esperar
        c.estado = 'esperando'
        c.prato = c.balcao = undefined
        const espera = esperaEm(c)
        if (!espera) { vaiEmboraBravo(c, 'No seat!'); continue }
        c.rota = rota([c.x, c.y], espera, c.reto)
      }
    }
    if (c.estado === 'levando') c.rota = rota([c.x, c.y], sentado(c.cadeira), c.reto)
  }
}
/** Sai com fome: cara feia, conta em "left hungry" e vai embora com nota 0 (ou sem nota, com `avalia` falso). `sat`: quanto derruba a satisfação. */
function vaiEmboraBravo(c: Cliente, txt: string, sat = 0, balao: Emote = 'bravo', avalia = true) {
  c.humor = 'bravo'
  c.emote = balao
  c.emoteT = 2.5
  s.sat = Math.max(0, s.sat - sat)
  hoje.bravos++
  flutua(txt, c.x, c.y - 18, '#ff5a4a')
  som.bravo()
  sair(c, false, avalia)
}
/** Ao ir embora, a experiência do anão entra na média geral (que nunca zera), menos com `avalia` falso. */
function sair(c: Cliente, servido = false, avalia = true) {
  if (c.quem.raca === 'goblin' && Math.random() < CHANCE_ROUBO) { // goblin freguês: às vezes leva uma gorjeta de outra mesa na saída
    const ci = indices('cadeira').find((i) => i !== c.cadeira && vivo[i].resto?.gorjeta && !vivo[i].resto!.limpar)
    const guarda = ajudantes.find((a) => a.funcao === 'seguranca')
    if (ci !== undefined && guarda && Math.random() < chanceFlagra(nivelDe(guarda))) flutua('Caught! Tip saved', c.x, c.y - 22, '#6cdc4a')
    else if (ci !== undefined) {
      const r = vivo[ci].resto!, [px, py] = pratoEm(ci)
      flutua(`-${r.gorjeta} tip stolen!`, px, py - 6, '#ff5a4a')
      som.erro()
      if (r.louca) r.gorjeta = 0
      else vivo[ci].resto = undefined
    }
  }
  const nota = exp({ servido, paciencia: c.pacienciaGasta ?? 0, sujeira: c.sujeiraMax ?? 0, opcoes: c.opcoes ?? 0, dia: s.dia, decor: decorFama(), brigas: c.brigas, incomodo: c.incomodo })
  if (avalia) { // quem deu meia-volta na lotação ou saiu porque a taverna fechou não entra na média
    s.exp.soma += nota
    s.exp.n++
    hoje.exp += nota
    hoje.avaliados++
  }
  if (servido) c.emote = emoteDaNota(nota), c.emoteT = 2.5 // sai mostrando o que achou: coração, joinha, mais ou menos ou não gostou
  c.vaga = c.banco = undefined
  if (c.cadeira >= 0) vivo[c.cadeira].cliente = undefined
  if (servido && c.quarto !== undefined) return void ((c.estado = 'subindo'), (c.rota = rota([c.x, c.y], PASSAGEM.baixo, c.reto))) // comeu: agora o quarto
  c.quarto = undefined
  c.estado = 'saindo'
  c.rota = rota([c.x, c.y], sorteia(pontasRua()), c.reto)
}

/** Grupo anda junto, em fila atrás do primeiro, até ele chegar perto do destino; aí cada um segue para o seu (o balcão do seu prato, a sua vaga). */
const PASSO_FILA = 8 // px de caminho entre um e o próximo da fila
function segueGrupo(c: Cliente) {
  const lider = c.grupo?.[0], k = c.grupo?.indexOf(c) ?? 0
  if (!lider || lider === c || !lider.rastro) return false
  const andando = (lider.estado === 'indo' || lider.estado === 'buscando') && lider.rota.length > 1
  if (!andando || !(c.estado === 'indo' || c.estado === 'buscando')) { // chegou perto: separa
    c.rastro = undefined
    if (c.rota.length) c.rota = rota([c.x, c.y], c.rota.at(-1)!, c.reto)
    c.solto = true // daqui em diante anda sozinho
    return false
  }
  const r = lider.rastro, p = r[Math.max(0, r.length - 1 - k * PASSO_FILA)]
  if (p) [c.x, c.y] = p
  return true
}
/** Fim da visita de quem foi servido: deixa copo e gorjeta, avalia e sai. */
function termina(c: Cliente, valor: number, limpo = false) {
  const vip = !!c.pedido
  const louca = !limpo && ['cerveja', 'cerveja-preta', 'hidromel'].includes(c.prato!.id) ? COPO_VAZIO : null // cervejas e hidromel deixam o copo vazio na mesa
  if (louca || valor) vivo[c.cadeira].resto = { louca, gorjeta: valor, vip, limpar: false }
  if (valor) dica('gorjeta', `Click the tip to clear the table. Serve guests quickly and keep the tavern clean for bigger tips.`, GORJETA_DESDE)
  else if (louca) dica('louca', 'Beer and mead leave an empty cup. Click it and Henridu will clear it so another guest can sit.', 1)
  s.sat = Math.min(30, s.sat + (vip ? 3 : 1))
  sair(c, true) // avalia antes de derrubar a própria mancha
  if (c.quem.raca === 'troll' && Math.random() < CHANCE_TROLL_QUEBRA) { // o peso dele quebra a cadeira ou a mesa
    const p = sorteia([c.cadeira, mesaDa(c.cadeira)].filter((i) => i >= 0 && !s.pecas[i].quebrado).map((i) => s.pecas[i]))
    if (p) p.quebrado = true, som.erro(), explode(p.x, p.y - 8, 16, ['#8c5a2c', '#5a3616', '#a06a36']), flutua('Crack!', p.x, p.y - 20, '#ff5a4a'), refazLugares()
  }
  if (s.dia >= SUJEIRA_DESDE && Math.random() < (s.dicas.includes('mancha') ? 0.25 : 0.5)) sujeira.push(pisavel([c.x, c.y + 8], s.areas)), dica('mancha', 'A spill on the floor! Click it to clean: dirt spoils the guests\' visit and holds your fame back.', SUJEIRA_DESDE)
}
/** Começa uma briga: os dois somem na nuvem e ficam congelados até alguém separar. */
function comecaBriga(a: Cliente, b: Cliente, mesa?: Peca) {
  brigas.push({ a, b, antes: [a.estado, b.estado], t: 0, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, mesa })
  a.estado = b.estado = 'brigando'
  som.bravo()
  flutua('Fight!', (a.x + b.x) / 2, (a.y + b.y) / 2 - 22, '#ff5a4a')
  avisar('A fight broke out! Click it so Henridu can break it up.')
}
function separa(g: Briga) {
  brigas.splice(brigas.indexOf(g), 1)
  g.a.estado = g.antes[0]
  g.b.estado = g.antes[1]
  refazLugares()
}
/** Ninguém separou: quebra um móvel dos dois, eles vão embora e o salão inteiro fica com a visita pior. */
function perdeBriga(g: Briga) {
  separa(g)
  const lugares = [g.a, g.b].flatMap((c) => (c.cadeira >= 0 ? [c.cadeira, mesaDa(c.cadeira)] : [])).filter((i) => i >= 0).map((i) => s.pecas[i])
  const perto = s.pecas.filter((p) => (p.tipo === 'mesa' || p.tipo === 'cadeira') && Math.hypot(p.x - g.x, p.y - g.y) < 48)
  const inteiros = (g.mesa && Math.random() < 0.5 ? [g.mesa] : lugares.length ? lugares : perto).filter((p) => !p.quebrado && s.pecas.includes(p))
  for (const c of clientes) if (c !== g.a && c !== g.b && c.estado !== 'saindo' && c.estado !== 'quarto' && c.x >= SALAO[0]) c.brigas = (c.brigas ?? 0) + 1
  vaiEmboraBravo(g.a, 'Out of here!', 3)
  vaiEmboraBravo(g.b, 'Bah!', 3)
  const p = inteiros.length ? sorteia(inteiros) : undefined
  if (p) {
    p.quebrado = true
    explode(p.x, p.y - 8, 20, ['#8c5a2c', '#5a3616', '#a06a36'])
    refazLugares()
  }
  avisar(p ? 'The fight broke some furniture and upset everyone. Click the broken piece to fix it.' : 'Nobody stopped the fight, and it upset everyone.')
}
const bebado = (c: Cliente) => c.publico === 'alcool' && !c.pedido && !c.rota.length && (c.estado === 'comendo' || c.estado === 'esperando')
/** Brigas em andamento, brigas novas e as partidas nas mesas de apostas. */
function confusao(dt: number) {
  for (const g of [...brigas]) if ((g.t += dt) >= BRIGA_TEMPO) perdeBriga(g)
  if (relogio >= DIA) return
  const dentroDaCasa = clientes.filter((c) => c.estado !== 'saindo' && c.estado !== 'quarto' && c.x >= SALAO[0]).length
  if (!semBriga() && podeBrigar(s.dia, dentroDaCasa, hoje.brigas) && Math.random() < CHANCE_BRIGA * dt) {
    const a = sorteia(clientes.filter(bebado)), b = a && clientes.filter((c) => c !== a && bebado(c) && Math.hypot(c.x - a.x, c.y - a.y) < 72)[0]
    if (b) hoje.brigas++, comecaBriga(a, b)
  }
  for (const mi of indices('mesa')) {
    if (s.pecas[mi].k !== 'apostas') continue
    const jogam = clientes.filter((c) => c.estado === 'comendo' && !c.rota.length && mesaDa(c.cadeira) === mi)
    if (jogam.length < 2) { vivo[mi].t = 0; continue }
    if ((vivo[mi].t += dt) < PARTIDA) continue
    vivo[mi].t = 0
    const ganho = lucroAposta(jogam.map(() => (5 + Math.floor(Math.random() * 11)) * (s.estilos.includes('apostas') ? 2 : 1))), p = s.pecas[mi]
    s.ouro += ganho
    hoje.vendas += ganho
    som.moeda()
    flutua(`+${ganho} house`, p.x, p.y - 20)
    if (!semBriga() && Math.random() < CHANCE_BRIGA_JOGO) { const [a, b] = jogam.sort(() => Math.random() - 0.5); comecaBriga(a, b, p) }
  }
}
/** Mais gente do que a casa aguenta, sem contar `c`, quem sai e quem está na fila lá fora. */
const cheia = (c: Cliente) => lotado(clientes.filter((o) => o !== c && !['saindo', 'fila', 'subindo', 'quarto'].includes(o.estado)).length, assentos().length, s.dia)
/** Quem espera do lado de fora, na ordem de chegada. */
const naFila = () => clientes.filter((c) => c.estado === 'fila')
/** Lugar de cada um dentro do quarto: família nas camas, casal lado a lado. */
const noQuarto = (c: Cliente): Ponto => { const n = c.grupo?.indexOf(c) ?? 0, x = 208 + c.quarto! * 56; return s.anexos.baixo?.uso === 'casais' ? [x + 21 + n * 14, 262] : [x + 14 + (n % 2) * 28, n < 2 ? 256 : 290] }
function cliente(c: Cliente, dt: number) {
  if (c.estado === 'quarto') {
    const uso = s.anexos.baixo!.uso as keyof typeof ESTADIA
    if (relogio >= DIA && uso === 'hospedagem') return void clientes.splice(clientes.indexOf(c), 1) // a família dorme ali; amanhã já foi
    if ((c.t += dt) < ESTADIA[uso].tempo && relogio < DIA) return
    ;[c.x, c.y] = PASSAGEM.baixo
    c.quarto = undefined
    c.estado = 'saindo'
    c.emote = 'amor'
    c.emoteT = 2.5
    c.rota = rota([c.x, c.y], sorteia(pontasRua()), c.reto)
    return
  }
  if (c.estado === 'brigando') return
  if (c.estado === 'dormindo') {
    c.t += dt
    if (relogio >= DIA) termina(c, c.sono ?? 0)
    else if (c.t >= SONO_TEMPO) flutua('What a nap!', c.x, c.y - 20, '#6cdc4a'), termina(c, (c.sono ?? 0) * 2)
    return
  }
  if (c.estado === 'assistindo' && !andando(c.rota)) {
    const onde = posPalco(c.palco!), graca = Math.max(0, ...emCena().filter((e) => e.l === c.palco).map((e) => gracaDe(e.a)))
    if (onde && emCena().some((e) => e.l === c.palco) && (c.t += dt) < TEMPO_SHOW && relogio < DIA) return
    if (onde && c.t >= TEMPO_SHOW / 2) { // viu pelo menos metade: deixa moedas
      gorjetaPalco[c.palco!] = Math.min(40, (gorjetaPalco[c.palco!] ?? 0) + moedasDoShow(graca))
      flutua('+tip!', onde[0], onde[1] - 26, '#ffd23b')
    }
    sair(c, false, false)
    return void ((c.emote = 'amor'), (c.emoteT = 2.5))
  }
  if (c.estado === 'fila') {
    if (c.emoteT) c.emoteT = Math.max(0, c.emoteT - dt)
    if (relogio >= DIA) return vaiEmboraBravo(c, 'Closing time!', 0, 'bravo', false)
    if ((c.t += dt) > PACIENCIA_FILA) return vaiEmboraBravo(c, 'Too long!', 0, 'lotado', false) // não chegou a entrar: não avalia
    const onde: Ponto = [148 - naFila().indexOf(c) * 12, 127] // beirada de baixo do calçamento, sem tampar a porta
    if (indices('balcao').some((b) => serve(c, b)) && busca(c)) return void (c.t = 0) // abriu lugar: entra já com cadeira e prato reservados
    if (naFila()[0] === c && !cheia(c)) { // a casa esvaziou um pouco: o primeiro entra e espera lá dentro
      const espera = esperaEm(c)
      if (espera) return void ((c.estado = 'indo'), (c.t = 0), (c.rota = rota([c.x, c.y], espera, c.reto)))
    }
    if (Math.hypot(onde[0] - c.x, onde[1] - c.y) > 1) c.rota = [onde], anda(c, 40 * dt)
    else c.rota = []
    return
  }
  if (c.rota.length && !c.solto && segueGrupo(c)) return
  if (andando(c.rota)) { // rota impossível também entra aqui: anda() tenta de novo, senão o anão fica parado para sempre e o dia não fecha
    const [x0, y0] = [c.x, c.y], chegou = anda(c, 45 * dt)
    if (c.grupo?.[0] === c && c.rastro) { // líder deixa o rastro que os outros pisam (um ponto por px)
      const u = c.rastro.at(-1)
      if (!u || Math.hypot(c.x - u[0], c.y - u[1]) >= 1) c.rastro.push([c.x, c.y])
      if (c.rastro.length > 64) c.rastro.shift()
    }
    if (s.chuva && s.dia >= CHUVA_DESDE && c.x > 190 && (c.estado === 'indo' || c.estado === 'buscando') && (c.marcas ?? 0) < 2) { // pés molhados deixam marca
      c.lama = (c.lama ?? 0) + Math.hypot(c.x - x0, c.y - y0)
      if (c.lama > 30) (c.lama = 0), (c.marcas = (c.marcas ?? 0) + 1), pegadas.push([Math.round(c.x), Math.round(c.y)])
    }
    if (!c.olhou && c.x > (s.dia >= FILA_PORTA_DESDE ? 136 : 184) && (c.estado === 'indo' || c.estado === 'buscando')) { // primeiro passo lá dentro (com fila, já na frente da porta)
      c.olhou = true
      if (!c.grupo && c.cadeira < 0 && (cheia(c) || (s.dia >= FILA_PORTA_DESDE && naFila().length))) { // ninguém fura a fila
        if (s.dia >= FILA_PORTA_DESDE && !c.pedido && naFila().length < FILA_MAX) {
          dica('fila', 'The tavern is full, so guests line up outside. A long line means it is time to add seats!', FILA_PORTA_DESDE)
          c.estado = 'fila'
          c.t = 0
          c.vaga = c.banco = undefined // solta o lugar de espera lá dentro
          return
        }
        dica('lotado', 'Too many guests for your seats: newcomers turn back at the door. Unlock areas and add tables and chairs!', LOTACAO_DESDE)
        return vaiEmboraBravo(c, 'No room!', 0, 'lotado', false)
      }
    }
    if (!chegou) return
    if (c.estado === 'buscando') { // chegou no balcão: pega a porção agora
      const v = vivo[c.balcao!], p = v.prato
      if (!p || p.receita !== c.prato) {
        c.estado = 'esperando'
        c.prato = c.balcao = undefined
        const espera = esperaEm(c)
        if (espera) c.rota = rota([c.x, c.y], espera, c.reto)
        else vaiEmboraBravo(c, 'Hmph!') // o prato acabou e não há onde esperar
        return
      }
      const n = Math.min(p.porcoes, c.quem.raca === 'troll' ? 3 : c.pedido ? 1 : bonusDe(c).porcoes) // o troll leva 3 porções de uma vez (e paga as 3)
      c.porcoes = n
      const preco = p.receita.preco * (c.pedido ? 2 : 1) * n * (c.quem.raca === 'elfo' ? 4 : 1) // elfo paga 4x
      if (n > 1) flutua(`×${n}!`, c.x, c.y - 26, '#ffd23b')
      s.ouro += preco
      hoje.vendas += preco
      flutua(`+${preco}`, c.x, c.y - 18)
      som.pago()
      if ((p.porcoes -= n) <= 0) v.prato = null
      if (p.porcoes <= 4) dica('acabando', 'Food is running low! Open the Shop to restock a counter.')
      return (c.estado = 'levando'), (c.rota = rota([c.x, c.y], sentado(c.cadeira), c.reto)), som.serve()
    }
    if (c.estado === 'levando') {
      const resto = vivo[c.cadeira].resto
      if (resto?.gorjeta) { // sentou onde ficou gorjeta: ela vai para o bolso dele
        vivo[c.cadeira].resto = undefined
        flutua(`-${resto.gorjeta} tip taken!`, c.x, c.y - 22, '#ff5a4a')
        som.erro()
        dica('gorjeta-alheia', 'Some guests sit where a tip was left and pocket it! Have Henridu collect tips quickly.', GORJETA_ALHEIA_DESDE)
      }
      c.estado = 'comendo'
      c.t = 0
      c.humor = 'feliz' // o balão vem na saída, pela nota da visita
      if (s.dia >= PUBLICO_DESDE && mesaDa(c.cadeira) >= 0) {
        const grupo = grupoMesa(mesaDa(c.cadeira))
        for (const outro of clientes) {
          if (outro !== c && outro.estado === 'comendo' && outro.publico !== c.publico && grupo.includes(mesaDa(outro.cadeira))) {
            c.publicoMisturado = outro.publicoMisturado = true
          }
        }
      }
      return
    }
    if (c.estado === 'indo') {
      c.estado = 'esperando'
      c.t = 0
      const emPe = clientes.filter((o) => o !== c && o.estado === 'esperando' && !o.rota.length).length
      const capataz = clientes.some((o) => o !== c && o.quem.id === 'torvik' && o.estado !== 'saindo') // ninguém quer parecer impaciente na frente do velho capataz
      if (Math.random() < chanceDesistir(emPe, s.dia) * (capataz ? 0.5 : 1) && !busca(c)) return vaiEmboraBravo(c, 'Too crowded!', 0, 'lotado', false) // return: senão a linha de baixo vê 'saindo' e apaga o anão aqui mesmo
    }
    if (c.estado === 'subindo') { // paga e entra
      const { preco } = ESTADIA[s.anexos.baixo!.uso as keyof typeof ESTADIA]
      s.ouro += preco
      hoje.vendas += preco
      flutua(`+${preco} room`, c.x, c.y - 18)
      som.pago()
      c.estado = 'quarto'
      c.t = c.emoteT = 0
      ;[c.x, c.y] = noQuarto(c)
      return
    }
    if (c.estado === 'saindo') clientes.splice(clientes.indexOf(c), 1)
    return
  }
  const gasto = c.banco !== undefined && !c.rota.length ? dt / PACIENCIA_BANCO : dt // no banco a paciência dura mais
  c.t += gasto
  if (c.estado === 'esperando') c.espera += dt, c.pacienciaGasta = (c.pacienciaGasta ?? 0) + gasto / (c.pedido ? PACIENCIA_VIP : PACIENCIA) // fração da paciência gasta: pesa na nota, e no banco pesa menos
  // a experiência muda durante a visita: guarda o pior da sujeira, e se viu os dois favoritos juntos
  c.sujeiraMax = Math.max(c.sujeiraMax ?? 0, s.dia < SUJEIRA_DESDE ? 0 : sujeira.length + pegadas.length)
  if (!c.incomodo && s.dia >= GOBLIN_CLIENTE_DESDE && !c.quem.raca && c.x >= SALAO[0] && implicante(c.quem.id) && clientes.some((o) => (o.quem.raca === 'goblin' || o.quem.raca === 'elfo') && o.estado !== 'saindo' && o.estado !== 'quarto' && o.x >= SALAO[0])) c.incomodo = true, c.emote = 'ruim', c.emoteT = 2
  if (!c.pedido && s.dia >= ESCOLHA_DESDE) c.opcoes = Math.max(c.opcoes ?? 0, gostosDe(c.quem).filter((r) => vivo.some((v) => v.prato?.receita === r)).length)
  if (c.estado === 'esperando' && c.vaga && c.banco === undefined && colado(c.vaga)) { // um móvel foi posto em cima de quem espera: ele chega para o lado
    const vaga = esperaEm(c)
    if (vaga) c.rota = rota([c.x, c.y], vaga, c.reto)
  }
  if (c.emoteT) c.emoteT = Math.max(0, c.emoteT - dt)
  if (c.estado === 'esperando' && !busca(c) && c.t > (c.pedido ? PACIENCIA_VIP : PACIENCIA)) {
    vaiEmboraBravo(c, c.pedido ? 'How rude!' : 'Hmph!', c.pedido ? 6 : 3)
  } else if (c.estado === 'comendo' && c.t >= tempoMesa(c.quem.raca, ehAposta(c.cadeira) ? COMER_JOGO : COMER)) {
    const prato = c.prato!, vip = !!c.pedido
    hoje.servidos++
    s.servidos++ // total de todos os dias (salvo no fim do dia, junto com o resto)
    if (vip) hoje.vips++
    // O cliente ainda ocupa sua cadeira. Só outro lugar pronto para receber alguém dá o bônus.
    const rodada = c.rodada ?? 0
    const gorjetaDaVez = gorjetaRodada(gorjeta({ dia: s.dia, preco: prato.preco * (c.porcoes ?? 1), fama: famaAgora(), sujeira: sujo(), cadeiraLivre: livres().length > 0, espera: c.espera, publicoMisturado: !!c.publicoMisturado, vip, grupo: !!c.grupo }), rodada)
    if (!vip && s.dia >= DECOR_DESDE && Math.random() < chanceRepetir(diversao(), rodada)) { // o show anima: compra mais uma (a gorjeta fica guardada e sai no fim, maior)
      c.guardada = (c.guardada ?? 0) + gorjetaDaVez
      c.rodada = rodada + 1
      c.prato = undefined
      c.estado = 'esperando'
      c.t = 0
      s.sat = Math.min(30, s.sat + 1)
      if (busca(c)) return void (flutua('One more!', c.x, c.y - 20, '#6cdc4a'), (c.emote = 'amor'), (c.emoteT = 1.5))
      c.prato = prato // não achou outra: vai embora (ou dorme) pelo que acabou de comer
    }
    const valor = c.quem.raca === 'kobold' || c.incomodo ? 0 : Math.round((gorjetaDaVez + (c.guardada ?? 0)) * bonusDe(c).gorjeta) // kobold não dá gorjeta, nem quem se incomodou
    if (!vip && relogio < DIA && dormeAoBeber(prato, s.dia)) return void ((c.estado = 'dormindo'), (c.t = 0), (c.sono = valor))
    termina(c, valor)
  }
}

/** Lugar do Henridu quando não tem mesa para limpar: ao lado do primeiro balcão. */
function canto(): Ponto {
  const b = indices('balcao')[0]
  return b === undefined ? [440, 60] : [s.pecas[b].x + 22, s.pecas[b].y + 2]
}
/** Depois de limpar, Henridu dá uns passos para o lado e espera ali mesmo: perto, sem colar na mesa nem em quem espera. */
function aoLado([x, y]: Ponto): Ponto {
  const vagas = clientes.flatMap((c) => (c.vaga ? [c.vaga] : []))
  for (const r of [26, 34, 42]) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const p: Ponto = [x + dx * r, y + dy * r]
    if (aberta(...p) && !naCaixa(p, PORTA, 20, 20) && !colado(p) && !vagas.some(([vx, vy]) => Math.abs(p[0] - vx) < 20 && Math.abs(p[1] - vy) < 24)) return p
  }
  return canto()
}
/** Henridu limpa as mesas que o jogador clicou, na ordem dos cliques, e recolhe a gorjeta quando houver. */
function limpador(dt: number) {
  if (henridu.mistura > 0) { // parado na mesa de alquimia, misturando
    henridu.mistura -= dt
    if (henridu.mistura > 0) return
    henridu.rota = rota([henridu.x, henridu.y], aoLado([henridu.x, henridu.y]))
  }
  const chegou = anda(henridu, 70 * dt)
  if (!henridu.tarefa) {
    const tarefa = limpezas.shift()
    if (!tarefa) return
    henridu.tarefa = tarefa
    const destino: Ponto = tarefa.tipo === 'mesa' ? [s.pecas[tarefa.cadeira].x, s.pecas[tarefa.cadeira].y + 8]
      : tarefa.tipo === 'alquimia' ? [s.pecas[tarefa.peca].x, s.pecas[tarefa.peca].y + 8]
      : tarefa.tipo === 'goblin' ? [tarefa.quem.x, tarefa.quem.y]
      : tarefa.tipo === 'horta' ? pontoPlot(tarefa.k)
      : tarefa.tipo === 'anexo' ? PASSAGEM.cima
      : tarefa.tipo === 'briga' ? [tarefa.briga.a.x, tarefa.briga.a.y + 8]
      : tarefa.tipo === 'acorda' ? [tarefa.quem.x, tarefa.quem.y + 10]
      : tarefa.ponto
    henridu.rota = rota([henridu.x, henridu.y], destino)
    return
  }
  if (!chegou) return
  const tarefa = henridu.tarefa
  henridu.tarefa = undefined
  if (tarefa.tipo === 'goblin') { // chegou no goblin: se ele andou, vai atrás; perto, pega 80% do que ele embolsou
    const g = tarefa.quem
    if (!ajudantes.includes(g)) return
    if (Math.hypot(g.x - henridu.x, g.y - henridu.y) > 14) return void ((henridu.tarefa = tarefa), (henridu.rota = rota([henridu.x, henridu.y], [g.x, g.y])))
    return cobra(g)
  }
  if (tarefa.tipo === 'horta' || tarefa.tipo === 'anexo') {
    if (tarefa.tipo === 'anexo') pegaLote()
    else cuidaHorta(tarefa.k)
    if (!limpezas.length) henridu.rota = rota([henridu.x, henridu.y], canto()) // volta para dentro
    return
  }
  if (tarefa.tipo === 'briga') { // chegou a tempo: cada um volta ao que fazia
    if (brigas.includes(tarefa.briga)) separa(tarefa.briga), som.pronto(), flutua('Break it up!', henridu.x, henridu.y - 22, '#6cdc4a')
    return
  }
  if (tarefa.tipo === 'acorda') { // sai sem gorjeta, e Henridu já leva o copo
    if (tarefa.quem.estado === 'dormindo') flutua('Huh? Wha?', tarefa.quem.x, tarefa.quem.y - 20, '#f4ecd8'), termina(tarefa.quem, 0, true)
    if (!limpezas.length) henridu.rota = rota([henridu.x, henridu.y], aoLado([henridu.x, henridu.y]))
    return
  }
  if (tarefa.tipo === 'alquimia') { // chegou: mistura; a barra só começa a encher quando ele termina
    const v = vivo[tarefa.peca], p = s.pecas[tarefa.peca]
    if (!v?.espera) return
    v.receita = v.espera
    v.espera = undefined
    v.t = -PREPARO
    henridu.mistura = PREPARO
    som.borbulha()
    flutua(p.tipo === 'fornalha' ? 'Cooking...' : 'Mixing...', p.x, p.y - 30, p.tipo === 'fornalha' ? '#ffb02a' : '#d8a0f0')
    return
  }
  if (tarefa.tipo === 'pegada') {
    const i = pegadas.indexOf(tarefa.ponto)
    if (i >= 0) pegadas.splice(i, 1), som.limpa(), explode(tarefa.ponto[0], tarefa.ponto[1], 6, AGUA, 25)
    if (!limpezas.length) henridu.rota = rota([henridu.x, henridu.y], aoLado(tarefa.ponto))
    return
  }
  if (tarefa.tipo === 'mancha') {
    const i = sujeira.indexOf(tarefa.ponto)
    if (i >= 0) {
      sujeira.splice(i, 1)
      const [x, y] = tarefa.ponto
      flutua('Clean!', x, y - 6, '#5ce6e6')
      som.limpa()
      explode(x, y, 10, AGUA, 30)
    }
    if (!limpezas.length) henridu.rota = rota([henridu.x, henridu.y], aoLado(tarefa.ponto))
    return
  }
  const ci = tarefa.cadeira, v = vivo[ci], [px, py] = pratoEm(ci)
  const resto = v.resto
  if (!resto) return void (!limpezas.length && (henridu.rota = rota([henridu.x, henridu.y], aoLado([henridu.x, henridu.y])))) // alguém já levou a gorjeta
  v.resto = undefined
  som.limpa()
  if (resto.gorjeta) {
    s.ouro += resto.gorjeta
    hoje.gorjetas += resto.gorjeta
    flutua(`+${resto.gorjeta} tip`, px, py, resto.vip ? '#5ce6e6' : '#ffd23b')
    if (resto.vip) som.diamante(), explode(px, py, 40, CONFETE, 70)
    else som.moeda(), explode(px, py, 8, OURO)
  } else flutua('Clean!', px, py, '#5ce6e6')
  if (!limpezas.length) henridu.rota = rota([henridu.x, henridu.y], aoLado([henridu.x, henridu.y])) // não fica colado na mesa
}

/** Salão parado: fim do dia, painel aberto ou modo arrumar/vender/colocar (vender pausa como arrumar). */
const parado = () => fimDoDia || arrumando || vendendo || !!colocando || !modal.hidden
function passo(dt: number) {
  if (parado()) return
  relogio += dt
  if (relogio < DIA && (chegada += dt) >= intervalo(famaAgora(), s.dia) / (s.chuva && s.dia > 4 ? 1.3 : 1) * (s.neve && !temLareira() ? NEVE_SEM_LAREIRA : 1)) chegada = 0, entra() // neve sem lareira: bem menos gente
  for (const [i, v] of vivo.entries()) if (v.receita) {
    const antes = pronto(v)
    v.t += dt
    if (!antes && pronto(v)) som.pronto(), flutua(`${v.receita.nome} ready!`, s.pecas[i].x, s.pecas[i].y - 30, '#6cdc4a') // aviso visível: senão estraga sem ninguém ver
  }
  for (const c of [...clientes]) cliente(c, dt)
  cresce(dt)
  confusao(dt)
  limpador(dt)
  for (const a of ajudantes) trabalha(a, dt)
  if (relogio < DIA) plateia(dt)
  rua(dt)
  for (const c of clientes) if (c.rota.length && c.emoteT) c.emoteT = Math.max(0, c.emoteT - dt) // quem anda também esquece
  for (const t of textos) t.t += dt
  textos.splice(0, textos.length, ...textos.filter((t) => t.t < 1.2))
  forcaFechar()
  if (relogio >= DIA && !clientes.length && !henridu.tarefa && !limpezas.length && henridu.mistura <= 0) resumo()
}

/** Rede de segurança do fim do dia: se algo prende um cliente (ou o Henridu), o dia fecha mesmo assim, sem travar para sempre. */
function forcaFechar() {
  const fase = fechamento(relogio)
  if (fase >= 2) for (const g of [...brigas]) separa(g)
  if (fase === 2) for (const c of clientes) { // quem ainda come termina agora (conta como servido); o resto vai embora
    if (c.estado === 'comendo') c.t = Math.max(c.t, tempoMesa('kobold', COMER_JOGO))
    else if (c.estado !== 'saindo') vaiEmboraBravo(c, 'Closing time!', 0, 'bravo', false)
  }
  if (fase < 3) return
  for (const c of clientes) if (c.cadeira >= 0 && vivo[c.cadeira]?.cliente === c) vivo[c.cadeira].cliente = undefined
  clientes.length = 0
  for (const t of [henridu.tarefa, ...limpezas]) if (t?.tipo === 'alquimia' && vivo[t.peca]?.espera) { // preparo pago não se perde: começa direto
    const v = vivo[t.peca]
    v.receita = v.espera
    v.espera = undefined
    v.t = 0
  }
  for (const p of Object.values(s.fazenda)) if (p.fase === 'plantar') p.fase = 'seca' // semente paga não se perde
  limpezas.length = 0
  henridu.tarefa = undefined
  henridu.rota = []
  henridu.mistura = 0
}

// ---------------------------------------------------------------- cliques
const pronto = (v: Vivo) => !!v.receita && v.t >= v.receita.tempo
const estragou = (v: Vivo) => !!v.receita && v.t >= v.receita.tempo + ESTRAGA
/** Põe porções no balcão com o mesmo prato, senão no primeiro vazio. */
/** Balcão que recebe essas porções: um com o mesmo prato e espaço, ou um vazio. */
const balcaoPara = (r: Receita, porcoes: number) => indices('balcao').find((b) => vivo[b].prato?.receita === r && vivo[b].prato!.porcoes + porcoes <= MAX_BALCAO) ?? indices('balcao').find((b) => !vivo[b].prato)
function noBalcao(r: Receita, porcoes: number) {
  const balcoes = indices('balcao')
  if (!balcoes.length) return avisar('Buy a counter: guests take food from there'), false
  const b = balcaoPara(r, porcoes)
  if (b === undefined) return avisar('Every counter is full: buy another one'), false
  vivo[b].prato = { receita: r, porcoes: (vivo[b].prato?.porcoes ?? 0) + porcoes }
  return true
}
/** Balcão com comida: painel só com aquele prato, para comprar mais (até MAX_BALCAO porções; o último lote sai proporcional). */
function reabastece(b: number) {
  const pr = vivo[b].prato!, r = pr.receita, cabe = MAX_BALCAO - pr.porcoes
  const n = Math.min(r.porcoes, cabe), preco = Math.ceil((precoPronto(r) * n) / r.porcoes)
  const especial = semReposicao(r.id) // especial da barraca só se compra na barraca
  const ok = n > 0 && preco <= s.ouro && !especial && !soAlquimia(r)
  abrir(`<h2 class="painel-titulo">${r.nome}</h2>
    <p class="muted">${pr.porcoes} / ${MAX_BALCAO} servings on this counter</p>
    <div class="lista"><button class="btn produto" data-a="mais" ${ok ? '' : 'disabled'}>
      <span class="produto-info"><b>+${n} servings</b><span class="muted">${n === 0 ? 'Counter is full' : especial ? 'Only at the street stall' : soAlquimia(r) ? 'Brew more at an Alchemy table' : 'Restock'}</span></span>
      <span class="produto-preco">${n ? `${preco}g` : ''}</span>${svg(icone(r.icone), 24)}</button></div>`, {
    mais: () => {
      if (!vivo[b].prato || vivo[b].prato!.receita !== r || s.ouro < preco) return som.erro()
      gasta(preco)
      vivo[b].prato!.porcoes += n
      som.moeda()
      modal.hidden = true // comprou: fecha o painel
      avisar(`+${n} ${r.nome} on the counter.`)
    },
  })
}
const cozinha = (i: number) => s.pecas[i].tipo === 'forno' || s.pecas[i].tipo === 'barril' || comPreparo(i)

const precoProxArea = () => precoArea(s.areas.filter((k) => k < PLOT_0).length - AREAS_INICIAIS.length)
/** Área trancada do salão: do dia EXPANSAO_DESDE em diante dá para comprar, cada compra custa o dobro da anterior. */
function comprarArea(k: number) {
  if (s.dia < EXPANSAO_DESDE) return avisar('This part of the tavern is still locked.')
  const preco = precoProxArea()
  abrir(`<h2 class="painel-titulo">Unlock this area</h2><p>More room for tables and decor.</p>
    <div class="linha"><button class="btn btn-gold" data-a="comprar" ${s.ouro < preco ? 'disabled' : ''}>Unlock · ${preco}g</button></div>`, {
    comprar: () => {
      if (s.ouro < preco) return som.erro()
      s.ouro -= preco
      s.areas.push(k)
      modal.hidden = true
      som.moeda()
      const [x0, y0, x1, y1] = caixaArea(k)
      explode((x0 + x1) / 2, (y0 + y1) / 2, 24, CONFETE, 60)
      avisar('New area unlocked!')
    },
  })
}
/** Henridu às vezes comenta quando recebe uma tarefa; na maioria das vezes só vai, calado. */
const FALAS_HENRIDU = ['On my way!', 'Got it!', 'Right away!', 'Leave it to me!', 'Coming through!', 'Aye!', 'One moment!']
const CHANCE_FALAR = 0.3
function falaHenridu() {
  if (Math.random() < CHANCE_FALAR) flutua(sorteia(FALAS_HENRIDU), henridu.x, henridu.y - 18, '#f4ecd8')
}
function alvo(x: number, y: number): (() => void) | undefined {
  const perto = ([px, py]: Ponto, r: number) => Math.hypot(px - x, py - y) < r
  const naFila = (g: Briga) => [henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'briga' && t.briga === g)
  const longe = (g: Briga) => Math.hypot(g.x - x, g.y - 8 - y)
  const briga = brigas.filter((g) => longe(g) < 18 && !naFila(g)).sort((a, b) => longe(a) - longe(b))[0] // duas nuvens juntas: a mais perto do clique
  if (briga) return () => { // Henridu larga o que está fazendo; a tarefa dele volta para a fila
    if (henridu.tarefa?.tipo === 'briga') return void limpezas.unshift({ tipo: 'briga', briga }) // já corre para outra: esta é a próxima
    if (henridu.tarefa) limpezas.unshift(henridu.tarefa)
    henridu.tarefa = undefined
    henridu.rota = []
    henridu.mistura = 0
    limpezas.unshift({ tipo: 'briga', briga })
    falaHenridu()
  }
  const dorme = clientes.find((c) => c.estado === 'dormindo' && naCaixa([x, y], [c.x, c.y], 8, 18))
  if (dorme && ![henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'acorda' && t.quem === dorme)) return () => (limpezas.push({ tipo: 'acorda', quem: dorme }), falaHenridu())
  const gob = ajudantes.find((a) => ehGoblin(a.quem) && a.roubado && Math.abs(a.x - x) <= 7 && y >= a.y - 16 && y <= a.y + 2)
  if (gob && ![henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'goblin')) return () => (limpezas.push({ tipo: 'goblin', quem: gob }), falaHenridu())
  const marca = pegadas.find((p) => perto(p, 7))
  if (marca && ![henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'pegada' && t.ponto === marca)) return () => (limpezas.push({ tipo: 'pegada', ponto: marca }), falaHenridu()) // Henridu vai até a pegada
  const mancha = s.dia >= SUJEIRA_DESDE ? sujeira.find((p) => perto(p, 9)) : undefined
  if (mancha && ![henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'mancha' && t.ponto === mancha)) return () => {
    limpezas.push({ tipo: 'mancha', ponto: mancha })
    som.serve()
    falaHenridu()
  }
  const ci = indices('cadeira').find((i) => vivo[i].resto?.limpar === false && perto(pratoEm(i), 9))
  if (ci !== undefined) return () => {
    vivo[ci].resto!.limpar = true
    limpezas.push({ tipo: 'mesa', cadeira: ci })
    som.serve()
    falaHenridu()
  }
  const quebrado = s.pecas.find((p, i) => p.quebrado && dentro([x, y], caixaDe(i)))
  if (quebrado) return () => {
    const preco = consertoDe(quebrado)
    if (s.ouro < preco) return som.erro(), avisar(`Fixing it costs ${preco}g.`)
    conserta(quebrado, preco)
  }
  const lote = loteEm(x, y)
  if (lote) return () => cliqueAnexo(lote)
  const area = areaEm(x, y)
  if (area >= PLOT_0) { const acao = cliquePlot(area); if (acao) return acao }
  if (area >= 0 && !s.areas.includes(area)) return () => comprarArea(area)
  if (naCaixa([x, y], QUADRO, 13, 20)) return () => avisar('Menu board: passers-by read it. The more famous the tavern, the more of them walk in.')
  if (especialHoje() && naCaixa([x, y], BANCA, 16, 30)) return () => hoje.barraca ? (som.erro(), avisar('The stall is sold out for today. Come back next time!')) : ((balcaoAlvo = undefined), colocar(especialHoje()!)) // sem o balcão clicado antes (e desistido) na loja; uma compra por dia
  const palco = s.pecas.findIndex((p, i) => p.tipo === 'palco' && dentro([x, y], caixaDe(i)))
  if (palco >= 0) { const k = s.pecas[palco].k as Palco; return () => (gorjetaPalco[k] ? recolhePalco(k) : painelPalco(k)) } // moedas no palco: o clique recolhe primeiro
  const vazio = balcoesVazios().find((b) => dentro([x, y], caixaDe(b)))
  if (vazio !== undefined) return () => ((balcaoAlvo = vazio), (abaLoja = 'comida'), loja())
  const cheio = indices('balcao').find((b) => vivo[b].prato && dentro([x, y], caixaDe(b)))
  if (cheio !== undefined) return () => reabastece(cheio)
  const i = s.pecas.findIndex((_, i) => cozinha(i) && dentro([x, y], caixaDe(i)))
  if (i < 0) return
  return () => {
    const v = vivo[i], r = v.receita
    if (v.espera) return avisar(`Henridu is on the way to mix the ${v.espera.nome}`)
    if (r && v.t < 0) return avisar(`Henridu is mixing the ${r.nome}`)
    if (!r) return cardapio(i)
    if (estragou(v)) return (v.receita = undefined), som.erro(), avisar(`The ${r.nome} spoiled. Collect food on time!`)
    if (!pronto(v)) return avisar(`${r.nome} ready in ${Math.ceil(r.tempo - v.t)}s`)
    if (!noBalcao(r, r.porcoes)) return
    v.receita = undefined
    som.serve()
    flutua(`${r.nome} on the counter!`, s.pecas[i].x, s.pecas[i].y - 30, '#6cdc4a')
  }
}

const canvas = cena.querySelector('canvas')!
const ponto = (ev: MouseEvent): Ponto => {
  const r = canvas.getBoundingClientRect()
  return [cam.x + ((ev.clientX - r.left) / r.width) * W, cam.y + ((ev.clientY - r.top) / r.height) * H]
}
const pecaEm = (p: Ponto) => s.pecas.map((_, i) => i).reverse().find((i) => dentro(p, caixaDe(i)))
/** `novo`: peça da loja rápida presa no cursor, ainda não paga (o preço sai só ao confirmar o lugar). */
let arrasto: { i: number; dx: number; dy: number; de: Ponto; ok: boolean; novo?: number; sai?: boolean } | undefined // sai: o modo arrumar foi aberto pela compra e fecha depois dela
let ultimoPonto: Ponto | undefined // onde o mouse está no mundo: a peça nova aparece ali
let toque: { cx: number; cy: number; camx: number; camy: number; ponto: Ponto; mexeu: boolean } | undefined
canvas.addEventListener('pointerdown', (ev) => {
  const [x, y] = ponto(ev)
  if (vendendo) { // modo vender: o clique vende a peça embaixo do cursor e sai do modo
    const i = pecaEm([x, y])
    if (i === undefined) return avisar('Click a piece to sell it, or Esc to cancel.')
    modoVender(false)
    escolhida = i
    $('vender').click()
    return escolhe(undefined)
  }
  if (colocando) return colocaEm(x, y)
  if (!arrumando) { // arrastar move a câmera (celular sem teclado); toque sem arrastar é clique
    toque = { cx: ev.clientX, cy: ev.clientY, camx: cam.x, camy: cam.y, ponto: [x, y], mexeu: false }
    return canvas.setPointerCapture(ev.pointerId)
  }
  if (arrasto?.novo !== undefined) { // peça nova no cursor: o clique (ou toque) diz onde ela vai
    const p = s.pecas[arrasto.i]
    ;[p.x, p.y] = [Math.round((x - arrasto.dx) / 4) * 4, Math.round((y - arrasto.dy) / 4) * 4]
    arrasto.ok = cabe(arrasto.i, [p.x, p.y])
    if (!arrasto.ok) return som.erro(), avisar(porQueNao(arrasto.i, [p.x, p.y])!)
    const molde: Peca = { tipo: p.tipo, k: p.k, x: 0, y: 0 }
    solta()
    if (ev.shiftKey && s.pecas.at(-1) === p && p.pago !== undefined && molde.tipo !== 'palco') segura(molde, precoDe(molde)) // Shift: pagou e já pega outro igual (o palco é um de cada)
    return
  }
  solta() // uma peça movida pelo teclado e não confirmada é validada antes de pegar outra
  const aj = ajudanteEm(x, y)
  if (aj) return void ((puxado = { a: aj, de: [aj.x, aj.y] }), (aj.alvo = undefined), (aj.rota = []), canvas.setPointerCapture(ev.pointerId))
  const i = pecaEm([x, y])
  escolhe(i)
  if (i === undefined) return
  if (presa(i)) return avisar(s.pecas[i].tipo === 'balcao' ? 'This counter has food on it: wait until it is empty' : comPreparo(i) ? 'It is busy: collect what it made first' : 'Wait until the table is empty and clean')
  const p = s.pecas[i]
  arrasto = { i, dx: x - p.x, dy: y - p.y, de: [p.x, p.y], ok: true }
  canvas.setPointerCapture(ev.pointerId)
})
canvas.addEventListener('pointermove', (ev) => {
  if (toque) {
    const dx = ev.clientX - toque.cx, dy = s.dia >= EXPANSAO_DESDE ? ev.clientY - toque.cy : 0
    if (Math.hypot(dx, dy) > 8) toque.mexeu = true
    if (toque.mexeu) cam.y = prendeY(toque.camy - (dy / canvas.getBoundingClientRect().height) * H)
    if (toque.mexeu) cam.x = prendeX(toque.camx - (dx / canvas.getBoundingClientRect().width) * W)
    return
  }
  const [x, y] = ponto(ev)
  ultimoPonto = [x, y]
  if (puxado) return void ((puxado.a.x = x), (puxado.a.y = y))
  if (arrumando && !arrasto && ajudanteEm(x, y)) return void (canvas.style.cursor = 'grab')
  if (!arrasto) return void (canvas.style.cursor = vendendo ? (pecaEm([x, y]) !== undefined ? 'pointer' : 'not-allowed') : arrumando ? (pecaEm([x, y]) !== undefined ? 'grab' : '') : alvo(x, y) ? 'pointer' : '')
  const p = s.pecas[arrasto.i]
  ;[p.x, p.y] = [Math.round((x - arrasto.dx) / 4) * 4, Math.round((y - arrasto.dy) / 4) * 4]
  arrasto.ok = cabe(arrasto.i, [p.x, p.y])
})
canvas.addEventListener('pointerup', () => {
  const t = toque
  toque = undefined
  if (t && !t.mexeu) alvo(...t.ponto)?.()
  if (puxado) larga()
  if (arrasto?.novo === undefined) solta() // peça comprada só se põe no clique (senão o Shift, que já pegou a próxima, a soltaria aqui mesmo)
})
canvas.addEventListener('pointercancel', () => ((toque = undefined), soltaAjudante()))
// ajudante arrastado no modo arrumar: onde for solto (chão livre, sem móvel em cima) vira o lugar de espera dele
let puxado: { a: Ajudante; de: Ponto } | undefined
const ajudanteEm = (x: number, y: number) => (arrumando ? ajudantes.find((a) => Math.abs(a.x - x) <= 6 && y >= a.y - 16 && y <= a.y + 2) : undefined)
/** Gesto interrompido ou modo arrumar desligado: o ajudante volta para onde estava. */
function soltaAjudante() {
  if (!puxado) return
  ;[puxado.a.x, puxado.a.y] = puxado.de
  puxado = undefined
}
function larga() {
  const { a, de } = puxado!, p: Ponto = [Math.round(a.x), Math.round(a.y)]
  puxado = undefined
  const chao = p[0] >= 0 && tile(Math.floor(p[0] / 16), Math.floor(p[1] / 16)) !== '#' && (p[0] < 160 || areaEm(...p) >= 0) && corpoLivre(p[0], p[1], s.areas) && pecaEm(p) === undefined
  if (!chao) return void ([a.x, a.y] = de), som.erro(), avisar("They can't wait there")
  s.casas[a.funcao] = p
  som.poe(), avisar(`${a.quem.nome.split(' ')[0]} will wait here`)
}
/** Termina o arrasto (mouse ou teclado): se não cabe, volta para onde estava. */
function solta() {
  if (!arrasto) return
  if (arrasto.novo !== undefined) { // peça da loja rápida: paga só agora; se não cabe ou falta ouro, some sem cobrar
    const i = arrasto.i, preco = arrasto.novo, p = s.pecas[i], sai = arrasto.sai
    arrasto = undefined
    if (sai) modoArrumar(false)
    const motivo = porQueNao(i, [p.x, p.y])
    if (motivo || s.ouro < preco) return tiraNova(i), som.erro(), avisar(s.ouro < preco ? 'Not enough gold' : motivo!)
    s.ouro -= preco
    p.pago = preco
    som.moeda()
    explode(p.x, p.y, 6, POEIRA, 20)
    return avisar('Placed!')
  }
  const p = s.pecas[arrasto.i]
  const mexeu = p.x !== arrasto.de[0] || p.y !== arrasto.de[1]
  if (!arrasto.ok) som.erro(), avisar(porQueNao(arrasto.i, [p.x, p.y]) ?? 'No room there'), [p.x, p.y] = arrasto.de
  else if (mexeu) som.poe(), explode(p.x, p.y, 6, POEIRA, 20), avisar('Placed!')
  arrasto = undefined
}
/** Teclado no modo arrumar: setas/WASD empurram a peça escolhida de 4 em 4 px. */
const EMPURRA: Record<string, Ponto> = { a: [-1, 0], arrowleft: [-1, 0], d: [1, 0], arrowright: [1, 0], w: [0, -1], arrowup: [0, -1], s: [0, 1], arrowdown: [0, 1] }
function empurra([dx, dy]: Ponto) {
  const i = escolhida
  if (i === undefined) return avisar('Click a piece to select it first')
  if (presa(i)) return avisar(s.pecas[i].tipo === 'balcao' ? 'This counter has food on it: wait until it is empty' : comPreparo(i) ? 'It is busy: collect what it made first' : 'Wait until the table is empty and clean')
  const p = s.pecas[i]
  if (arrasto?.i !== i) solta(), (arrasto = { i, dx: 0, dy: 0, de: [p.x, p.y], ok: true })
  p.x += dx * 4
  p.y += dy * 4
  arrasto!.ok = cabe(i, [p.x, p.y])
}
/** Esc no meio de um movimento pelo teclado: a peça volta para onde estava. */
/** Desfaz a peça nova não paga (é sempre a última da lista). */
function tiraNova(i: number) {
  s.pecas.splice(i, 1)
  vivo.splice(i, 1)
  for (const c of clientes) if (c.cadeira === i) c.cadeira = -1 // já tinham escolhido a cadeira que não foi paga
  refazLugares()
  escolhe(undefined)
}
/** Comprou (loja grande ou rápida): a peça fica presa no cursor até o clique que confirma o lugar, e só então é paga. */
/** Preço de agora de uma peça da loja (o próximo fogão, por exemplo, custa mais). */
function precoDe(p: Peca) {
  if (p.tipo === 'decor') return DECOR.find((d) => d.k === p.k)!.preco
  if (p.k === 'bar') return PRECO_BAR
  if (p.k === 'apostas') return PRECO_APOSTAS
  if (p.tipo === 'palco') return PALCOS.find((pl) => pl.k === p.k)!.preco
  return precoMovel(MOVEIS.find((m) => m.tipo === p.tipo)!, indices(p.tipo).length)
}
function segura(nova: Peca, preco: number) {
  if (vendendo) modoVender(false) // não dá para vender e posicionar ao mesmo tempo
  if (arrasto?.novo !== undefined) cancelaArrasto()
  if (s.ouro < preco) return som.erro()
  modal.hidden = true
  s.pecas.push(nova)
  vivo.push(novoVivo())
  const i = s.pecas.length - 1, p = s.pecas[i]
  // o cursor segura a peça pelo meio do desenho (a posição da peça é o pé, embaixo no centro)
  const [x0, y0, x1, y1] = caixaDe(i), dx = Math.round((x0 + x1) / 2 - p.x), dy = Math.round((y0 + y1) / 2 - p.y)
  ;[p.x, p.y] = ultimoPonto ? [Math.round((ultimoPonto[0] - dx) / 4) * 4, Math.round((ultimoPonto[1] - dy) / 4) * 4] : lugarLivre(i) ?? [cam.x + W / 2, cam.y + H / 2]
  const sai = !arrumando
  if (sai) modoArrumar(true, i)
  else escolhe(i)
  arrasto = { i, dx, dy, de: [p.x, p.y], ok: cabe(i, [p.x, p.y]), novo: preco, sai }
  const nome = nomePeca(nova)
  avisar(`Click where the ${nome.toLowerCase()} goes (${preco}g on placing). Hold Shift to place more. Esc cancels.`)
}
function cancelaArrasto() {
  if (!arrasto) return false
  if (arrasto.novo !== undefined) { const { i, sai } = arrasto; arrasto = undefined; tiraNova(i); if (sai) modoArrumar(false); avisar('Cancelled.'); return true }
  ;[s.pecas[arrasto.i].x, s.pecas[arrasto.i].y] = arrasto.de
  arrasto = undefined
  avisar('Cancelled.')
  return true
}
/** Liga ou desliga o modo arrumar; `peca` já entra selecionada (a recém-comprada). */
function modoArrumar(liga: boolean, peca?: number) {
  if (!liga) solta(), soltaAjudante()
  teclas.clear()
  arrumando = liga
  $('arrumar').textContent = arrumando ? 'Done' : 'Arrange'
  $('arrumar').setAttribute('aria-pressed', String(arrumando))
  avisar(peca !== undefined ? 'Drag it or use the arrows/WASD, then Space to place.' : arrumando ? 'Drag anything, or select it and use the arrows/WASD. Space places, Enter is Done, Esc cancels.' : 'Back to work!')
  escolhe(peca)
  if (!arrumando) refazLugares()
  if (!arrumando) for (const a of [...clientes, henridu]) if (a.rota.length) a.rota = rota([a.x, a.y], a.rota.at(-1)!, (a as { reto?: boolean }).reto) // móveis mudaram: refaz o caminho
}
/** Done com a peça comprada ainda vermelha (não cabe ali): não joga a compra fora, avisa e continua segurando. */
const novaSemLugar = () => arrasto?.novo !== undefined && !cabe(arrasto.i, [s.pecas[arrasto.i].x, s.pecas[arrasto.i].y])
const terminaArrumar = () => (novaSemLugar() ? (som.erro(), avisar(`${porQueNao(arrasto!.i, [s.pecas[arrasto!.i].x, s.pecas[arrasto!.i].y])}: click a free spot, or Esc to cancel`)) : modoArrumar(false))
$('arrumar').addEventListener('click', () => (vendendo && modoVender(false), arrumando ? terminaArrumar() : modoArrumar(true)))

// ---------------------------------------------------------------- vender e virar a peça escolhida
let escolhida: number | undefined
const consertoDe = (p: Peca) => precoConserto(p.pago ?? MOVEIS.find((m) => m.tipo === p.tipo)?.base ?? 20)
const reembolso = (p: Peca) => Math.floor((p.pago ?? MOVEIS.find((m) => m.tipo === p.tipo)?.base ?? DECOR.find((d) => d.k === p.k)?.preco ?? 0) / 2)
function escolhe(i: number | undefined) {
  escolhida = i
  $('selecao').hidden = i === undefined
  if (i !== undefined) $('vender').textContent = `Sell +${reembolso(s.pecas[i])}g`
}
$('girar').addEventListener('click', () => {
  const i = escolhida
  if (i === undefined) return
  if (presa(i)) return som.erro(), avisar('It is in use: empty it first')
  const p = s.pecas[i]
  p.espelho = !p.espelho
  if (!cabe(i, [p.x, p.y])) return (p.espelho = !p.espelho), som.erro(), avisar("No room to flip it there")
  som.poe()
})
/** Botão Sell do rodapé: o próximo clique numa peça vende por metade do que ela custou. */
let vendendo = false
function modoVender(liga: boolean) {
  if (liga && arrasto?.novo !== undefined) cancelaArrasto() // peça comprada e ainda não posta: desiste dela antes de vender
  vendendo = liga
  $('vendermodo').setAttribute('aria-pressed', String(liga))
  $('vendermodo').textContent = liga ? 'Cancel' : 'Sell'
  if (liga) avisar('Click a piece to sell it for half its price. Esc cancels.')
}
$('vendermodo').addEventListener('click', () => {
  if (!vendendo && arrumando) modoArrumar(false)
  modoVender(!vendendo)
})
$('vender').addEventListener('click', () => {
  const i = escolhida
  if (i === undefined) return
  if (arrasto?.novo !== undefined && arrasto.i === i) return void cancelaArrasto() // peça ainda não paga: vender só desiste dela
  const p = s.pecas[i], v = vivo[i]
  if (presa(i) || v.prato || v.receita || clientes.some((c) => c.estado === 'buscando' && c.balcao === i)) return som.erro(), avisar('It is in use: empty it before selling')
  s.ouro += reembolso(p)
  flutua(`+${reembolso(p)}g`, p.x, p.y - 14)
  explode(p.x, p.y - 4, 10, OURO)
  som.vende()
  s.pecas.splice(i, 1)
  vivo.splice(i, 1)
  // quem guardava índice depois do vendido anda uma casa
  for (const c of clientes) if (c.cadeira === i) c.cadeira = -1; else if (c.cadeira > i) c.cadeira--
  for (const c of clientes) if (c.balcao !== undefined && c.balcao > i) c.balcao--
  for (const c of clientes) if (c.banco !== undefined && c.banco > i) c.banco--
  for (const tarefa of [henridu.tarefa, ...limpezas]) {
    if (tarefa?.tipo === 'mesa' && tarefa.cadeira > i) tarefa.cadeira--
    if (tarefa?.tipo === 'alquimia' && tarefa.peca > i) tarefa.peca--
  }
  for (const a of ajudantes) if (a.alvo?.tipo === 'mesa') { if (a.alvo.cadeira === i) a.alvo = undefined; else if (a.alvo.cadeira > i) a.alvo.cadeira-- }
  for (const a of ajudantes) a.estoque = undefined, a.lembra = undefined // índices mudaram: o fornecedor escolhe de novo
  for (const a of ajudantes) if (a.preparo !== undefined) { if (a.preparo === i) a.preparo = undefined; else if (a.preparo > i) a.preparo-- }
  refazLugares()
  escolhe(undefined)
})
document.addEventListener('pointerdown', tocarMusica, { once: true })

// ---------------------------------------------------------------- faíscas: moedas, confete, poeira
const OURO = ['#ffd23b', '#fff0a0', '#e0a82a']
const CONFETE = ['#ff6ab0', '#5cc8e6', '#ffd23b', '#6cdc4a', '#c070e0', '#ffffff']
const AGUA = ['#5ce6e6', '#d8f4ff', '#a8e6ff']
const POEIRA = ['#a8977e', '#6a5a4a', '#c8b89e']
const faiscas: { x: number; y: number; vx: number; vy: number; t: number; cor: string }[] = []
function explode(x: number, y: number, n: number, cores: string[], forca = 45) {
  for (let k = 0; k < n; k++) faiscas.push({ x, y, vx: (Math.random() - 0.5) * forca * 2, vy: -Math.random() * forca - 15, t: Math.random() * 0.2, cor: sorteia(cores) })
}

// ---------------------------------------------------------------- desenho
const ctx = canvas.getContext('2d')!
const rostos = new Map<string, Grid>()
const rosto = (a: Anao, h: Expressao) => rostos.get(a.id + h) ?? rostos.set(a.id + h, spriteDe(a, h)).get(a.id + h)!
const uniforme = (a: Anao) => { const id = `${a.id}-cor${s.cor}`; return rostos.get(id) ?? rostos.set(id, vestir(a)).get(id)! }
/** Henridu e equipe na cor da taverna; -1 (Default): sem uniforme, cada um com a própria roupa. */
function vestir(a: Anao): Grid { return s.cor < 0 ? spriteDe(a) : deUniforme(a, CORES[s.cor].cor) }
/** Cor da placa e da roupa de cama; sem uniforme, a primeira da lista. */
const corDaCasa = () => (CORES[s.cor] ?? CORES[0]).cor
/** Tabuleta na parede do fundo com o nome da taverna, na cor dela. O subtítulo só aparece no painel. */
function tabuleta() {
  if (!s.titulo) return
  ctx.font = '10px VT323, monospace'
  const w = 6 + Math.ceil(ctx.measureText(s.titulo).width), x = 221, y = 21 // no vão livre entre os painéis do topo
  ctx.fillStyle = '#1b1410'
  ctx.fillRect(x - 1, y - 1, w + 2, 13)
  ctx.fillStyle = corDaCasa()
  ctx.fillRect(x, y, w, 11)
  ctx.textAlign = 'center'
  ctx.fillStyle = '#fff6e0'
  ctx.fillText(s.titulo, x + w / 2, y + 8)
}

function desenha(g: Grid, x: number, y: number, espelho = false, k = 1) {
  const i = img(g), w = i.width * k, h = i.height * k, l = Math.round(x - w / 2), t = Math.round(y - h)
  if (!espelho) return ctx.drawImage(i, l, t, w, h)
  ctx.save()
  ctx.translate(l + w, t)
  ctx.scale(-1, 1)
  ctx.drawImage(i, 0, 0, w, h)
  ctx.restore()
}
/** Pegada de lama: sola com borda escura, brilho molhado e o calcanhar separado. */
function pe(x: number, y: number) {
  rect('#c97a2a', x, y, 3, 3), rect('#c97a2a', x, y + 4, 3, 2) // sola e calcanhar
  rect('#f3a348', x + 1, y, 1, 2), rect('#f3a348', x + 1, y + 4, 1, 1) // miolo mais claro
  rect('#ffd08a', x, y, 1, 1) // brilho da lama molhada
}
function rect(c: string, x: number, y: number, w: number, h: number) {
  ctx.fillStyle = c
  ctx.fillRect(Math.round(x), Math.round(y), w, h)
}
function texto(txt: string, x: number, y: number, cor: string) {
  const e = W / 320 // com o zoom afastado a letra dobra no mundo e fica do mesmo tamanho na tela, legível
  ctx.font = `${10 * e}px VT323, monospace`
  ctx.textAlign = 'center'
  ctx.fillStyle = '#1b1410'
  ctx.fillText(txt, x + e, y + e)
  ctx.fillStyle = cor
  ctx.fillText(txt, x, y)
}
/** Balão branco com o ícone do prato. */
/** Sem escala fracionada (cada pixel da arte = 1 pixel do jogo). `recorte`: só corta a borda vazia. `pequena`: a única versão pequena de cada sprite, a metade exata do recorte (blocos 2×2). */
const recortes = new Map<Grid, Grid>(), pequenas = new Map<Grid, Grid>()
function recorte(g: Grid): Grid {
  if (recortes.has(g)) return recortes.get(g)!
  const ys = g.flatMap((r, y) => (r.some((c) => c) ? [y] : [])), xs = g[0].flatMap((_, x) => (g.some((r) => r[x]) ? [x] : []))
  const m = g.slice(ys[0], ys.at(-1)! + 1).map((r) => r.slice(xs[0], xs.at(-1)! + 1))
  recortes.set(g, m)
  return m
}
function pequena(g: Grid): Grid {
  if (pequenas.has(g)) return pequenas.get(g)!
  const src = recorte(g)
  const m: Grid = Array.from({ length: Math.ceil(src.length / 2) }, (_, y) => Array.from({ length: Math.ceil(src[0].length / 2) }, (_, x) => {
    const cs = [src[2 * y]?.[2 * x], src[2 * y]?.[2 * x + 1], src[2 * y + 1]?.[2 * x], src[2 * y + 1]?.[2 * x + 1]].filter((c) => c !== undefined)
    const cheios = cs.filter((c): c is string => !!c)
    if (cheios.length * 2 < cs.length) return null // bloco quase vazio fica vazio
    const conta = new Map<string, number>()
    for (const c of cheios) conta.set(c, (conta.get(c) ?? 0) + 1)
    return [...conta].sort((a, b) => b[1] - a[1])[0][0]
  }))
  pequenas.set(g, m)
  return m
}
function balao(g: Grid, x: number, y: number) {
  rect('#1b1410', x - 8, y - 13, 16, 13)
  rect('#f4ecd8', x - 7, y - 12, 14, 11)
  rect('#f4ecd8', x - 1, y, 2, 2)
  desenha(pequena(g), x, y - 2)
}

/** Sombra de pixel: elipse em três linhas. */
function sombra(x: number, y: number, w: number) {
  w = Math.max(6, Math.round(w))
  rect('#00000030', x - w / 2 + 2, y - 2, w - 4, 1)
  rect('#00000038', x - w / 2, y - 1, w, 2)
  rect('#00000030', x - w / 2 + 2, y + 1, w - 4, 1)
}
/** Passinho de 2 quadros: andando, o corpo sobe 1 px a cada passo. `fase` desencontra os anões. */
const passinho = (a: Ator, fase: number) => (a.rota.length && Math.floor(tempo / 110 + fase) % 2 ? 1 : 0)

// ---------------------------------------------------------------- luz: manhã quente, noite azul, lanternas depois das 18h
const LANTERNAS = [208, 272, 368, 432]
const POSTES: Ponto[] = [[92, 70], [92, 170], [92, -30], [92, 270], [92, -130], [92, 370]] // lampiões da rua
/** Postes fortes: dois por terreno comprado, nos cantos de cima; terrenos vizinhos dividem o do meio. */
const postesFazenda = (): Ponto[] => [...new Map(PLOTS.filter((k) => s.fazenda[k]).flatMap((k) => { const [x0, y0, x1] = caixaArea(k); return [[x0 - 4, y0 + 6], [x1 + 4, y0 + 6]] as Ponto[] }).map((p) => [p.join(), p])).values()]
const ACENDE = 18
const corLuz = () => CORES[s.corLuz]?.luz // cor escolhida: tudo aceso o dia inteiro
const acende = (h: number) => h >= ACENDE || !!corLuz()
const noite = Object.assign(document.createElement('canvas'), { width: TOTAL, height: ALTO })
const nctx = noite.getContext('2d')!
nctx.translate(ESQ, FORA)
const chama = (k: number) => Math.sin(tempo / 90 + k * 1.7) * 2
function lanternas(h: number) {
  LANTERNAS.forEach((x, k) => {
    const acesa = acende(h) && aberta(x, 40) // lanterna sobre área trancada fica apagada
    rect('#1b1410', x - 1, 16, 2, 3) // gancho
    rect('#1b1410', x - 4, 19, 8, 9)
    rect(acesa ? (Math.floor(tempo / 140 + k) % 3 ? corLuz() ?? '#ffd23b' : '#fff0a0') : '#5a4e44', x - 3, 20, 6, 7)
    rect('#3d322a', x - 4, 28, 8, 1)
  })
}
function luzes(h: number) {
  escuridao(h)
  const cor = corLuz()
  if (!cor) return
  // luz colorida, dia e noite: banha o salão e brilha em volta de cada lanterna e poste dos terrenos (os da rua não são da taverna)
  ctx.save()
  ctx.globalCompositeOperation = 'overlay'
  ctx.globalAlpha = 0.25
  ctx.fillStyle = cor
  for (const [x0, y0, x1, y1] of iluminadas()) ctx.fillRect(x0, y0, x1 - x0, y1 - y0)
  ctx.globalCompositeOperation = 'screen' // só clareia
  const brilho = (x: number, y: number, r: number, forca: number) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, cor)
    g.addColorStop(1, `${cor}00`)
    ctx.globalAlpha = forca
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  LANTERNAS.forEach((x, k) => { if (aberta(x, 40)) brilho(x, 26, 44 + chama(k), 0.4) })
  for (const [x, y] of postesFazenda()) brilho(x, y - 10, 70, 0.4)
  ctx.restore()
}
/** Áreas liberadas do salão (e a parede acima delas) e os anexos: o que a luz enche. */
const iluminadas = () => s.areas.map((k) => { const [x0, y0, x1, y1] = caixaArea(k); return [x0, y0 === SALAO[1] ? y0 - 16 : y0, x1, y1] }).concat(LADOS.filter((l) => s.anexos[l]).map((l) => caixaAnexo(l)))
/** Entardecer e noite, com os furos de luz. */
function escuridao(h: number) {
  const quente = h < 10 ? ((10 - h) / 2) * 0.12 : h > 16 ? Math.min(1, (h - 16) / 3) * 0.14 : 0
  if (quente) (ctx.fillStyle = `rgba(255,140,40,${quente})`), ctx.fillRect(-ESQ, -FORA, TOTAL, ALTO)
  const escuro = Math.min(1, Math.max(0, (h - ACENDE) / 3.5)) * 0.6
  if (!escuro) return
  nctx.globalCompositeOperation = 'source-over'
  nctx.clearRect(-ESQ, -FORA, TOTAL, ALTO)
  nctx.fillStyle = `rgba(12,8,36,${escuro})`
  nctx.fillRect(-ESQ, -FORA, TOTAL, ALTO)
  nctx.globalCompositeOperation = 'destination-out'
  const furo = (x: number, y: number, r: number) => {
    const g = nctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, 'rgba(0,0,0,1)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    nctx.fillStyle = g
    nctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  // a luz enche só as áreas liberadas do salão (e a parede acima delas); trancadas e rua continuam escuras
  const acesas = iluminadas()
  nctx.fillStyle = 'rgba(0,0,0,0.85)'
  for (const [x0, y0, x1, y1] of acesas) nctx.fillRect(x0, y0, x1 - x0, y1 - y0)
  LANTERNAS.forEach((x, k) => { if (aberta(x, 40)) furo(x, 30, 34 + chama(k)) }) // foco menor
  POSTES.forEach(([x, y], k) => furo(x, y - 18, 44 + chama(k + 4)))
  for (const [x, y] of postesFazenda()) for (let n = 0; n < 2; n++) furo(x, y + 14, 88) // luz forte e firme, dobrada para clarear o terreno todo
  nctx.fillStyle = 'rgba(0,0,0,0.7)'
  for (const c of CASAS) nctx.fillRect(-64, c.y * 16 + 32, 48, 48), furo(-40, c.y * 16 + 50, 34) // casas acesas por dentro
  s.pecas.forEach((p, i) => { if (p.tipo === 'forno' && vivo[i].receita) furo(p.x, p.y - 10, 34 + chama(i)) })
  s.pecas.forEach((p, i) => { if (p.tipo === 'lareira') furo(p.x, p.y - 8, 56 + chama(i)) }) // lareira sempre acesa
  ctx.drawImage(noite, -ESQ, -FORA)
  if (corLuz()) return // a luz colorida entra no lugar do tom de lanterna
  ctx.fillStyle = `rgba(255,150,60,${escuro * 0.12})` // áreas acesas: luz quente de lanterna
  for (const [x0, y0, x1, y1] of acesas) ctx.fillRect(x0, y0, x1 - x0, y1 - y0)
  // brilho quente em volta das lanternas
  LANTERNAS.forEach((x, k) => {
    if (!aberta(x, 40)) return
    const g = ctx.createRadialGradient(x, 24, 0, x, 24, 16 + chama(k))
    g.addColorStop(0, '#ffb04a28')
    g.addColorStop(1, '#ffb04a00')
    ctx.fillStyle = g
    ctx.fillRect(x - 30, 0, 60, 54)
  })
}

// ---------------------------------------------------------------- câmera: WASD ou setas
const CAM_Y = 14 // a taverna inteira na tela; W/S só saem daqui do dia da expansão em diante (limitesCameraY)
const prendeX = (x: number) => Math.max(s.dia >= FAZENDA_DESDE ? -80 : 0, Math.min((s.dia >= FAZENDA_DESDE ? LARGO : s.dia >= EXPANSAO_DESDE ? MW + 80 : MW) - W, x)) // do dia FAZENDA_DESDE anda 5 tiles a mais para cada lado, passando da fazenda; o cenário da direita também só abre no dia da expansão
const prendeY = (y: number) => {
  const [min, fim] = limitesCameraY(s.dia, CAM_Y), max = fim + 180 - H
  return max < min ? (min + max) / 2 : Math.min(max, Math.max(min, y)) // afastado antes do dia FAZENDA_DESDE: a altura toda já está na tela, fica no meio
}
const fimLiberado = Math.max(...s.areas.filter((k) => k < PLOT_0).map((k) => caixaArea(k)[2])) // borda direita da parte já liberada do salão
const cam = { x: Math.min(MW - W, Math.max(0, fimLiberado - W)), y: CAM_Y } // começa com a borda direita no fim do que está liberado: nada trancado à direita. Y no meio da taverna
const DIRECOES: Record<string, Ponto> = { a: [-1, 0], arrowleft: [-1, 0], d: [1, 0], arrowright: [1, 0], w: [0, -1], arrowup: [0, -1], s: [0, 1], arrowdown: [0, 1] }
const teclas = new Set<string>()
addEventListener('keydown', (e) => { const k = e.key.toLowerCase(); if (k in DIRECOES && !arrumando && !(e.target as HTMLElement).closest?.('input')) teclas.add(k), e.preventDefault() }) // arrumando: câmera parada, as setas movem a peça
addEventListener('keyup', (e) => teclas.delete(e.key.toLowerCase()))
addEventListener('blur', () => ((teclas.clear()), (borda = bordaY = 0)))
/** Mouse parado na borda do canvas move a câmera (só mouse: no toque a câmera vem do arrasto). */
let borda = 0, bordaY = 0
canvas.addEventListener('pointermove', (ev) => {
  if (ev.pointerType !== 'mouse') return
  const r = canvas.getBoundingClientRect()
  borda = bordaCamera((ev.clientX - r.left) / r.width)
  bordaY = bordaCamera((ev.clientY - r.top) / r.height, 0.03) // mais fina: os botões ficam em cima e embaixo
})
canvas.addEventListener('pointerleave', () => (borda = bordaY = 0)) // em cima da loja rápida ou de um painel não rola
/** Muda um estado por vez, mantendo o meio da tela no lugar. */
function zoom(afasta: boolean) {
  const novo = nivelZoom + (afasta ? 1 : -1)
  if (!ZOOMS[novo] || (novo > ZOOM_NORMAL && s.dia < EXPANSAO_DESDE)) return
  const meio: Ponto = [cam.x + W / 2, cam.y + H / 2]
  nivelZoom = novo
  ;[W, H] = ZOOMS[novo]
  canvas.width = W * ZOOMS[novo][2]
  canvas.height = H * ZOOMS[novo][2]
  ;[cam.x, cam.y] = [prendeX(meio[0] - W / 2), prendeY(meio[1] - H / 2)]
}
$('zoom-mais').addEventListener('click', () => zoom(false))
$('zoom-menos').addEventListener('click', () => zoom(true))
function moveCamera(seg: number) {
  let dx = modal.hidden ? borda * 0.7 : 0, dy = modal.hidden ? bordaY * 0.7 : 0 // pela borda anda um pouco mais devagar que pelo teclado
  for (const k of teclas) (dx += DIRECOES[k][0]), (dy += DIRECOES[k][1])
  cam.x = prendeX(cam.x + dx * 150 * seg)
  cam.y = prendeY(cam.y + dy * 150 * seg)
}

// ---------------------------------------------------------------- rua: árvores, canteiros, lampiões e quem passa
const naFazenda = ([x, y]: Ponto) => x > MW && x < 648 && y > -32 && y < 264 // árvore, arbusto e poça não nascem em cima dos terrenos
/** Vegetação da orla que a câmera só alcança do dia FAZENDA_DESDE em diante: grade de pontos tremida, fora da rua. */
const ORLA = Array.from({ length: 130 }, (_, k): Ponto => [-84 + (k % 13) * 64 + ((k * 37) % 29) - 14, -160 + Math.floor(k / 13) * 58 + ((k * 53) % 31) - 15])
  .filter(([x, y]) => x > 110 && x < 645 && (y < -104 || y > 322))
/** Móveis de cada casa, em pixels a partir do canto dela: cama e fogo na parede de cima, mesa embaixo. */
const MOVEIS_CASA: [Grid, number, number][][] = [
  [[props.N, 25, 46], [props.k, 48, 46], [MESA_G, 27, 74], [CADEIRA_G, 43, 76]],
  [[props.k, 32, 46], [props.E, 55, 44], [MESA_REDONDA_G, 28, 76], [CADEIRA_G, 44, 77]],
  [[props.B, 24, 46], [props.k, 48, 46], [props.R, 26, 74]],
]
const ARVORES: Ponto[] = ([...ORLA.filter((_, k) => k % 3), [670, -128], [704, -76], [666, -30], [698, 34], [664, 74], [686, 142], [662, 226], [700, 262], [676, 330], [706, 372], // à direita da fazenda
  [14, 44], [118, 30], [14, 134], [124, 200], [140, 176],
  [16, -52], [120, -14], [132, -66], [196, -30], [268, -58], [330, -22], [402, -50], [456, -18], [18, 262], [126, 280], [184, 258], [250, 290], [318, 262], [386, 284], [448, 256],
  [506, -40], [544, -68], [532, 6], [500, 62], [546, 92], [512, 142], [540, 186], [498, 228], [536, 274], [588, -44], [622, -8], [580, 34], [616, 84], [578, 122], [624, 164], [586, 212], [614, 262],
  [500, -62], [614, -60], [498, 294], [560, 300], [618, 292]] as Ponto[]).filter((p) => !naFazenda(p)) // y < 0, y > 208 e x > 480: cenário que a câmera alcança do dia 10
const TRONCOS = ARVORES.map(() => arvore(Math.random() < 0.4))
const CANTEIROS = ([...ORLA.filter((_, k) => k % 3 === 0).map((p, k) => [k % 2 ? 'u' : 'l', p]),
  ['u', [696, -112]], ['l', [660, -70]], ['l', [694, -8]], ['u', [666, 22]], ['u', [706, 92]], ['l', [660, 122]], ['u', [664, 178]], ['l', [698, 200]], ['u', [672, 280]], ['l', [704, 312]], // à direita da fazenda
  ['u', [100, 40]], ['u', [140, 40]], ['l', [104, 178]], ['l', [20, 84]], ['u', [22, 200]], ['l', [112, 156]],
  ['u', [104, -48]], ['l', [226, -12]], ['u', [300, -44]], ['l', [366, -70]], ['u', [430, -72]], ['u', [110, 244]], ['l', [22, 226]], ['l', [214, 236]], ['u', [286, 248]], ['l', [352, 240]], ['u', [418, 238]],
  ['u', [500, -8]], ['l', [528, 44]], ['u', [502, 98]], ['l', [548, 132]], ['u', [502, 180]], ['l', [530, 226]], ['l', [600, 20]], ['u', [598, 142]], ['l', [566, 178]], ['u', [570, 254]]] as [string, Ponto][]).filter(([, p]) => !naFazenda(p))
const BANCA: Ponto = [110, 88] // barraca da especial
const QUADRO: Ponto = [146, 90] // cardápio da porta
const POCAS = ([[40, 30], [70, 150], [124, 116], [20, 176], [60, 80], [96, 136], [44, -40], [150, -50], [240, -70], [380, -24], [66, 240], [160, 232], [290, 270], [420, 262], [524, 76], [520, 206]] as Ponto[]).filter((p) => !naFazenda(p))
const naCaixa = ([x, y]: Ponto, [px, py]: Ponto, w = 10, h = 26) => x >= px - w && x <= px + w && y >= py - h && y <= py
type Passante = Ator & { quem: Anao; viu?: boolean }
const passantes: Passante[] = []
let proximoPassante = 2
function rua(dt: number) {
  if ((proximoPassante -= dt) <= 0) {
    proximoPassante = (4 + Math.random() * 7) * (s.chuva ? 2 : s.neve ? 2.5 : 1)
    const pontas = pontasRua(), [de, ate] = Math.random() < 0.5 ? pontas : [pontas[1], pontas[0]], x = 42 + Math.random() * 28
    // quem passa é alguém com um favorito no balcão (se houver): assim a chance de entrar é a fama, sem barrar ninguém por cardápio
    const noBalcao = vivo.flatMap((v) => (v.prato ? [v.prato.receita] : []))
    const comFavorito = COMUNS.filter((a) => gostosDe(a).some((r) => noBalcao.includes(r))), outros = comFavorito.filter(deFora)
    const fas = s.estilos.includes('culturas') && outros.length && Math.random() < FOCO / s.estilos.length ? outros : comFavorito
    passantes.push({ quem: sorteia(fas.length ? fas : (s.dia >= VIP_DESDE ? ANOES : COMUNS).filter((a) => !deFora(a) || s.dia >= GOBLIN_CLIENTE_DESDE)), x, y: de[1], rota: [[x, ate[1]]] })
  }
  for (const p of [...passantes]) {
    if (!p.viu && Math.abs(p.y - PORTA[1]) < 3) { // passou na frente da porta: lê o cardápio
      p.viu = true
      if (relogio < DIA && Math.random() < chanceEntrar(famaAgora()) && entra(p)) {
        passantes.splice(passantes.indexOf(p), 1)
        flutua('Ooh, food!', p.x, p.y - 18, '#6cdc4a')
        continue
      }
    }
    if (anda(p, 28 * dt)) passantes.splice(passantes.indexOf(p), 1)
  }
}
/** Quadro-negro na porta: os pratos que estão no balcão agora. */
function quadroNegro([x, y]: Ponto) {
  rect('#6a4018', x - 11, y - 5, 2, 5) // mais largo: cabem 3 pratos por linha
  rect('#6a4018', x + 9, y - 5, 2, 5)
  rect('#1b1410', x - 13, y - 20, 26, 16)
  rect('#2a3a2a', x - 12, y - 19, 24, 14)
  const pratos = [...new Set(vivo.flatMap((v) => (v.prato ? [v.prato.receita] : [])))].slice(0, 6)
  if (!pratos.length) rect('#e8e0d0', x - 6, y - 12, 12, 1)
  pratos.forEach((r, k) => desenha(pequena(icone(r.icone)), x - 7 + (k % 3) * 7, y - 12 + Math.floor(k / 3) * 6))
}
/** Porta dupla da rua: abre quando alguém chega perto, com sininho. Aberta, sobra só o batente. */
let portaAberta = false
function porta() {
  const perto = clientes.some((c) => Math.hypot(c.x - PORTA[0], c.y - PORTA[1]) < 22)
  if (perto && !portaAberta) som.sino()
  portaAberta = perto
  rect('#3d322a', 160, 93, 16, 3) // batente de cima, mais grosso; o de baixo foi tirado
  if (portaAberta) { // aberta para dentro: cada folha gira na dobradiça e fica de lado, encostada na parede de dentro
    for (const [y, dy] of [[96, 0]] as const) { // só a folha de cima: a de baixo foi tirada
      rect('#1b1410', 176, y + dy - 1, 14, 5) // contorno
      rect(MADEIRA.n, 177, y + dy, 12, 3) // a folha vista de lado
      rect(MADEIRA.N, 177, y + dy, 12, 1) // luz em cima
      for (const fx of [180, 186]) rect('#5a5a62', fx, y + dy, 1, 3) // cintas de ferro
    }
    rect('#1b1410', 175, 96, 2, 2) // dobradiça
    return
  }
  for (const y of [96, 112]) { // cada folha: moldura, tábuas com veio, duas cintas de ferro com rebites
    rect('#1b1410', 160, y, 16, 16)
    rect(MADEIRA.n, 161, y + 1, 14, 14)
    for (const x of [164, 168, 172]) rect(MADEIRA.d, x, y + 1, 1, 14)
    rect(MADEIRA.N, 161, y + 1, 14, 1)
    for (const fy of [y + 3, y + 11]) {
      rect('#2e2e34', 161, fy, 14, 2)
      rect('#5a5a62', 161, fy, 14, 1)
      rect('#1b1410', 162, fy + 1, 1, 1), rect('#1b1410', 173, fy + 1, 1, 1)
    }
  }
  rect('#1b1410', 160, 111, 16, 2) // fresta entre as folhas
  rect('#ffd23b', 167, 108, 2, 2), rect('#ffd23b', 167, 114, 2, 2) // argolas
  rect('#a87418', 167, 109, 2, 1), rect('#a87418', 167, 115, 2, 1)
}
/** Tudo que é céu aberto: a rua e a grama em volta da taverna. */
function pintaFora(cor: string) {
  ctx.fillStyle = cor
  ctx.beginPath()
  ctx.rect(-ESQ, -FORA, ESQ + 160, ALTO)
  for (const c of CASAS) ctx.rect(-80, c.y * 16, 80, 96) // dentro das casas não
  ctx.rect(160, -FORA, LARGO - 160, FORA)
  ctx.rect(160, MH, LARGO - 160, FORA)
  ctx.rect(MW, 0, LARGO - MW, MH)
  for (const l of LADOS) if (s.anexos[l]) { const [x0, y0, x1, y1] = caixaAnexo(l); ctx.rect(x0, y0, x1 - x0, y1 - y0) } // nem dentro dos anexos
  ctx.fill('evenodd')
}
/** Espalha `n` gotas ou flocos pelo mundo, só onde é céu aberto. Os passos 0.7549 e 0.5698 (sequência R2) espalham sem formar linhas. */
function caindo(n: number, pos: (k: number) => Ponto, desenhaUm: (x: number, y: number, k: number) => void) {
  for (let k = 0; k < n; k++) {
    const [px, py] = pos(k), x = Math.floor(px % TOTAL) - ESQ, y = Math.floor(py % ALTO) - FORA
    if ((x < 160 && !emCasa(x, y)) || x >= MW || (x >= 160 && (y < -4 || y >= MH) && !construido(x, y))) desenhaUm(x, y, k)
  }
}
function chuvaNoChao() {
  if (!s.chuva) return
  POCAS.forEach(([x, y], k) => {
    if (construido(x, y)) return
    rect('#3a5a7a90', x - 6, y - 1, 12, 3)
    rect('#6a9aca80', x - 4, y - 2, 8, 1)
    const t = (tempo / 500 + k * 0.37) % 1 // respingo abrindo
    rect('#c8e0ff', x - 1 - Math.round(t * 4), y, 1, 1), rect('#c8e0ff', x + Math.round(t * 4), y, 1, 1)
  })
}
/** Neve lá fora: chão esbranquiçado e flocos caindo devagar, balançando. */
function neveNoChao() {
  if (!s.neve) return
  pintaFora('rgba(232,240,255,.28)')
}
function neveNoAr() {
  if (!s.neve) return
  pintaFora('rgba(200,215,240,.12)')
  ctx.fillStyle = '#ffffff'
  caindo(890, (k) => [k * 0.7549 * TOTAL + Math.sin(tempo / 900 + k) * 6 + TOTAL, k * 0.5698 * ALTO + tempo * 0.02], (x, y, k) => ctx.fillRect(x, y, k % 3 ? 1 : 2, k % 3 ? 1 : 2))
}
function chuvaNoAr() {
  if (!s.chuva) return
  pintaFora('rgba(30,40,70,.18)')
  ctx.fillStyle = '#a8c8ffa0'
  caindo(1020, (k) => [k * 0.7549 * TOTAL + tempo * 0.02, k * 0.5698 * ALTO + tempo * 0.3], (x, y) => ctx.fillRect(x, y, 1, 4))
}
function poste(x: number, y: number, acesa: boolean, cor = '#ffd23b') {
  rect('#1b1410', x - 1, y - 20, 3, 20)
  rect('#1b1410', x - 4, y - 26, 9, 7)
  rect(acesa ? cor : '#5a4e44', x - 3, y - 25, 7, 5)
}

/** Balão de humor: coração servido, raiva saindo com fome, sono esperando demais. */
const EMOTES: Record<Emote, [string, string[]]> = {
  amor: ['#e02a3a', ['.rr.rr.', 'rrrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...']],
  bravo: ['#e02a3a', ['r..r..r', '.r.r.r.', '..rrr..', 'rrr.rrr', '..rrr..', '.r.r.r.']],
  sono: ['#3a5aa8', ['rrrr...', '..r....', '.r..rrr', 'rrrr..r', '.....r.', '....rrr']],
  sozinho: ['#e02a3a', ['.rrrrr.', 'r.p.rrr', 'rpppr.r', 'r.rp.pr', 'rrr.ppr', '.rrrrr.']], // proibido grupo: gente (p) cortada pela faixa
  joinha: ['#3a9a3a', ['...r...', '..rr...', 'rrrrrr.', 'rrrrrrr', 'rrrrrr.', 'rrrrr..']], // gostou (nota boa, não ótima)
  meh: ['#c8902a', ['.rrrrr.', 'rr.r.rr', 'rrrrrrr', 'r.....r', 'rrrrrrr', '.rrrrr.']], // mais ou menos: boca reta
  ruim: ['#8a3a2a', ['rrrrr..', 'rrrrrr.', 'rrrrrrr', 'rrrrrr.', '..rr...', '...r...']], // não gostou: joinha para baixo
  lotado: ['#e02a3a', ['p.p.p.p', 'ppppppp', 'ppppppp', '.......', 'rrrrrrr', '.......']], // gente demais: multidão riscada
  espera: ['#c8502a', ['rrrrrrr', '.r...r.', '..r.r..', '..r.r..', '.r.r.r.', 'rrrrrrr']], // ampulheta: a paciência está acabando
}
function emote(e: Emote, x: number, base: number) {
  const [cor, linhas] = EMOTES[e]
  rect('#1b1410', x - 6, base - 10, 13, 10)
  rect('#f4ecd8', x - 5, base - 9, 11, 8)
  rect('#f4ecd8', x - 1, base - 1, 2, 2)
  linhas.forEach((l, y) => [...l].forEach((ch, k) => ch !== '.' && rect(ch === 'p' ? '#3d322a' : cor, x - 3 + k, base - 8 + y, 1, 1)))
}

/** Sprites largados nos terrenos de cacareco. */
const LIXO = { barril: velho(props.B, true), mesa: velho(MESA_G), cadeira: velho(CADEIRA_G, true), balcao: velho(BALCAO_G), barrilEmPe: velho(props.B) }
/** Chão e conteúdo de um terreno da fazenda, abandonado ou já comprado. */
function terreno(k: number) {
  const [x0, y0, x1, y1] = caixaArea(k), p = s.fazenda[k], w = x1 - x0, h = y1 - y0
  const sulcos = (terra: string, claro: string, fundo: string) => {
    rect(terra, x0, y0, w, h)
    for (let y = y0 + 4; y + 18 < y1; y += 24) rect(claro, x0 + 3, y + 10, w - 6, 5), rect(fundo, x0 + 3, y + 15, w - 6, 3)
  }
  if (!p) {
    if (abandonado(k) === 'podre') {
      sulcos('#4a3c28', '#5a4a32', '#33281a')
      for (let n = 0; n < 9; n++) {
        const x = x0 + 12 + (n % 3) * 20, y = y0 + 17 + Math.floor(n / 3) * 24, v = (n * 7 + k) % 4
        if (v === 0) rect('#1b1410', x - 6, y - 8, 12, 9), rect('#8a6a24', x - 5, y - 7, 10, 7), rect('#5a4618', x - 2, y - 7, 1, 7), rect('#5a4618', x + 2, y - 7, 1, 7), rect('#2e2810', x - 1, y - 5, 4, 4), rect('#a8b05a', x - 5, y - 7, 3, 2), rect('#5a6a2a', x - 1, y - 10, 2, 3) // abóbora mofada
        else if (v !== 3) { // pé seco, tombado
          rect('#1b1410', x - 1, y - 12, 3, 13), rect('#8a7440', x, y - 11, 1, 12)
          rect('#9a8448', x + 1, y - 12, 5, 2), rect('#7a6434', x + 5, y - 10, 2, 5), rect('#9a8448', x - 5, y - 8, 4, 2), rect('#7a6434', x - 6, y - 6, 2, 4)
        } else rect('#2e2416', x - 5, y - 2, 10, 3), rect('#7a6434', x - 4, y - 2, 6, 1), rect('#7a6434', x + 1, y - 1, 4, 1) // caído no chão
      }
      for (let n = 0; n < 3; n++) rect('#1b1410', x0 + 32 + Math.sin(tempo / 400 + n * 2 + k) * 20, y0 + 40 + Math.cos(tempo / 300 + n * 3) * 26, 1, 1) // moscas
    } else {
      rect('#5a4e38', x0, y0, w, h)
      for (let n = 0; n < 14; n++) rect(n % 2 ? '#4a4030' : '#6a5c44', x0 + 3 + ((n * 23 + k * 5) % (w - 8)), y0 + 4 + ((n * 37 + k * 11) % (h - 8)), 4, 2)
      const lixo = (g: Grid, x: number, y: number) => { sombra(x0 + x, y0 + y, 14); desenha(g, x0 + x, y0 + y) }
      lixo(LIXO.balcao, 18, 24), lixo(LIXO.barril, 46, 30), lixo(LIXO.mesa, 42, 53), lixo(LIXO.cadeira, 16, 48), lixo(LIXO.barrilEmPe, 20, 74)
      rect('#1b1410', x0 + 38, y0 + 62, 18, 5), rect('#6a5c48', x0 + 39, y0 + 63, 16, 3), rect('#1b1410', x0 + 42, y0 + 68, 16, 5), rect('#5a4e3c', x0 + 43, y0 + 69, 14, 3) // tábuas soltas
    }
    for (let x = x0; x < x1; x += 10) if ((x * 3 + k * 7) % 5) rect('#1b1410', x, y0 - 3, 4, 8), rect('#6a5a44', x + 1, y0 - 2, 2, 6) // cerca quebrada
    rect('#6a5a44', x0 + 2, y0, 22, 1), rect('#6a5a44', x0 + 36, y0 + 1, 18, 1)
    return
  }
  if (p.uso === 'patio') return // o piso já está no fundo (pintaFundo)
  if (p.uso === 'palco') {
    rect('#6a5e52', x0, y0, w, h)
    for (let y = y0; y < y1; y += 8) for (let x = x0 + ((y / 8) & 1 ? 0 : 6); x < x1; x += 12) rect('#7a6e62', x, y, Math.min(10, x1 - x), 6)
    const y = y1 - 24 // pé do tablado (posPalco)
    rect('#1b1410', x0 + 1, y - 46, w - 2, 50)
    for (let x = x0 + 2; x < x1 - 2; x += 4) rect(cortina()?.c ?? '#8a1a3a', x, y - 41, 3, 30), rect(cortina()?.C ?? '#5a1026', x + 3, y - 41, 1, 30)
    rect('#d8a83c', x0 + 2, y - 45, w - 4, 2)
    for (let x = x0 + 4; x < x1 - 4; x += 6) rect('#d8a83c', x, y - 43, 4, 2), rect(Math.floor(tempo / 300 + x) % 2 ? '#fff0a0' : '#a87418', x + 1, y - 44, 2, 2) // luzinhas na borda
    rect('#a06a36', x0 + 2, y - 11, w - 4, 6), rect('#7a4c22', x0 + 2, y - 5, w - 4, 7), rect('#5a3616', x0 + 2, y + 2, w - 4, 1)
    return
  }
  const molhada = p.fase === 'crescendo'
  sulcos(molhada ? '#4a2e18' : '#6a4626', molhada ? '#5a3a20' : '#7e5632', molhada ? '#33200f' : '#54361c')
  if (!p.cultura || p.fase === 'plantar') return
  const f = molhada ? Math.min(1, (p.t ?? 0) / CRESCE) : 0, r = RECEITAS.find((c) => c.id === p.cultura)!
  for (let n = 0; n < 9; n++) {
    const x = x0 + 12 + (n % 3) * 20, y = y0 + 17 + Math.floor(n / 3) * 24, alto = Math.round(2 + f * 9)
    if (!molhada) { rect('#d8c08a', x - 2, y - 3, 1, 1), rect('#d8c08a', x + 1, y - 2, 1, 1); continue }
    if (p.cultura === 'pao-cevada') { for (const dx of [-4, -1, 2]) rect(f >= 1 ? '#d8a83c' : '#5a9a3a', x + dx, y - alto - 2, 2, alto + 2), f >= 1 && rect('#ffe08a', x + dx, y - alto - 4, 2, 4); continue }
    rect('#2a6a2a', x - Math.ceil(alto / 2), y - alto, alto, alto), rect('#4a9a3a', x - Math.ceil(alto / 2) + 1, y - alto, Math.max(1, alto - 3), Math.max(1, alto - 3))
    if (f >= 1) desenha(pequena(icone(r.icone)), x, y - 2)
  }
}
/** Avisos por cima dos terrenos (acima da luz da noite): preço, pedido de água, progresso e ponto de colheita. */
function avisosFazenda() {
  for (const k of PLOTS) {
    const [x0, y0, x1, y1] = caixaArea(k), p = s.fazenda[k], x = (x0 + x1) / 2, y = (y0 + y1) / 2
    if (!p) { if (s.dia >= FAZENDA_DESDE) { const preco = precoPlot('horta', Object.keys(s.fazenda).length); texto(`${preco}g`, x, y + 3, s.ouro >= preco ? '#ffd23b' : '#8a7a6a') } continue }
    if (p.uso !== 'horta') continue
    const acao = proximaAcao(p), pula = Math.round(Math.sin(tempo / 200) * 1.5)
    if (acao === 'escolher') texto('Plant', x, y + 3, '#f4ecd8')
    else if (acao === 'regar') balao(GOTA_G, x, y + pula)
    else if (acao === 'colher') balao(icone(RECEITAS.find((r) => r.id === p.cultura)!.icone), x, y + pula)
    else if (acao === 'esperar') rect('#1b1410', x - 13, y - 3, 26, 5), rect('#6cdc4a', x - 12, y - 2, Math.round((24 * (p.t ?? 0)) / CRESCE), 3)
  }
}
/** Da uva à garrafa, da esquerda para a direita: parreira, prensa, duas tinas que enchem com o lote, barris deitados e a mesa de engarrafar. */
function vinicola(cheio: number) {
  const K = '#1b1410', M = '#8c5a2c', E = '#5a3616', C = '#a87440', ferro = '#5a5a64'
  const cacho = (x: number, y: number) => { rect('#3a1450', x, y, 7, 4), rect('#7a3a9a', x, y, 3, 2), rect('#7a3a9a', x + 4, y, 3, 2), rect('#5a2478', x + 1, y + 4, 5, 2), rect('#9a5ac0', x + 1, y, 1, 1), rect('#5a2478', x + 2, y + 6, 3, 2) }
  // prateleiras de garrafas na parede do fundo
  for (const x of [262, 326, 372]) {
    rect(K, x - 1, -97, 48, 18), rect('#3d2814', x, -96, 46, 16), rect(M, x, -81, 46, 2)
    for (let n = 0; n < 9; n++) { const cor = ['#2a5a3a', '#6a1430', '#2a5a3a', '#7a6420'][(n + x) % 4]; rect(cor, x + 2 + n * 5, -89, 3, 8), rect(cor, x + 3 + n * 5, -93, 1, 4), rect('#f4ecd8', x + 2 + n * 5, -86, 3, 2) }
  }
  // parreira em cima da terra
  rect(K, 210, -14, 48, 11), rect('#4a2e18', 211, -13, 46, 9), rect('#5a3a20', 211, -13, 46, 3)
  for (const x of [212, 233, 253]) rect(K, x - 1, -78, 5, 68), rect(M, x, -77, 3, 66)
  for (const y of [-70, -46, -24]) {
    rect(E, 212, y, 44, 1)
    for (let n = 0; n < 11; n++) rect(n % 3 ? '#3a8a2a' : '#2a6a1e', 211 + n * 4, y - 4 + ((n * 5) % 4), 6, 5), rect('#6cdc4a', 212 + n * 4, y - 3 + ((n * 5) % 4), 2, 1)
    for (let n = 0; n < 4; n++) cacho(213 + n * 11, y + 3 + (n % 2) * 2)
  }
  // prensa: rosca, prato que sobe e desce, cesto de ripas e o suco escorrendo no balde
  const aperta = Math.round((Math.sin(tempo / 700) + 1) * 3)
  rect(K, 265, -72, 30, 4), rect(ferro, 266, -71, 28, 2), rect(K, 265, -72, 4, 48), rect(E, 266, -70, 2, 44), rect(K, 291, -72, 4, 48), rect(E, 292, -70, 2, 44)
  rect(K, 278, -76, 4, 22 + aperta), rect('#9a9aa4', 279, -75, 2, 20 + aperta), rect(K, 272, -77, 16, 3), rect(C, 273, -77, 14, 1)
  rect(K, 270, -54 + aperta, 20, 5), rect(C, 271, -53 + aperta, 18, 3)
  rect('#5a2478', 271, -48 + aperta, 18, 8)
  rect(K, 269, -42, 22, 18)
  for (let n = 0; n < 5; n++) rect(n % 2 ? M : C, 270 + n * 4, -41, 3, 16)
  rect(ferro, 270, -37, 20, 1), rect(ferro, 270, -29, 20, 1)
  rect(K, 264, -25, 32, 6), rect(E, 265, -24, 30, 4)
  rect('#9a1c3c', 280, -20, 1, 7), rect('#e05a78', 280, -20 + (Math.floor(tempo / 110) % 6), 1, 2)
  rect(K, 274, -13, 13, 11), rect('#7a7a84', 275, -12, 11, 9), rect('#9a1c3c', 276, -12, 9, 3), rect('#a8a8b4', 275, -8, 11, 1)
  // tinas redondas: ripas, aros, o suco que sobe com o lote e as bolhas da fermentação
  for (const [k, x] of [304, 344].entries()) {
    rect(K, x + 2, -66, 30, 60), rect(K, x, -60, 34, 50)
    for (let n = 0; n < 8; n++) rect(n % 2 ? M : '#7a4c22', x + 1 + n * 4, -46, 4, n === 0 || n === 7 ? 34 : 38)
    for (const y of [-42, -26, -13]) rect(ferro, x + 1, y, 32, 2), rect('#8a8a96', x + 4, y, 6, 1)
    rect(C, x + 3, -65, 28, 20), rect(C, x + 1, -60, 32, 13), rect('#2a0c18', x + 5, -63, 24, 16), rect('#2a0c18', x + 3, -59, 28, 10)
    const a = Math.round(14 * cheio)
    rect('#9a1c3c', x + 5, -48 - a, 24, a), rect('#c03a5c', x + 5, -48 - a, 24, a ? 1 : 0)
    for (let n = 0; n < 6 && a > 3; n++) { const v = (tempo / 1100 + n * 0.17 + k * 0.4) % 1; rect(v > 0.8 ? '#f4c0cc' : '#e05a78', x + 7 + ((n * 7) % 20), -50 - Math.round(v * (a - 3)), v > 0.8 ? 3 : 2, v > 0.8 ? 2 : 1) }
    for (let n = 0; n < 3 && cheio > 0.5; n++) { const v = (tempo / 2200 + n / 3) % 1; ctx.globalAlpha = 0.5 * (1 - v); rect('#f4d8e0', x + 9 + n * 7 + Math.sin(tempo / 400 + n) * 2, -66 - v * 12, 2, 2) } // vapor
    ctx.globalAlpha = 1
    rect(K, x + 14, -22, 6, 5), rect('#d8a83c', x + 15, -21, 4, 3), rect('#d8a83c', x + 16, -18, 2, 2) // torneira
  }
  // escada encostada entre as tinas
  rect(E, 338, -62, 1, 56), rect(E, 343, -62, 1, 56)
  for (let y = -58; y < -8; y += 7) rect(C, 338, y, 6, 1)
  // barris deitados, em pilha, cada um com a torneira
  const deitado = (x: number, y: number) => { rect(K, x + 2, y, 14, 18), rect(K, x, y + 2, 18, 14), rect(M, x + 3, y + 1, 12, 16), rect(M, x + 1, y + 3, 16, 12), rect(ferro, x + 3, y + 1, 12, 1), rect(ferro, x + 3, y + 16, 12, 1), rect(E, x + 6, y + 3, 1, 12), rect(E, x + 11, y + 3, 1, 12), rect(C, x + 4, y + 4, 4, 2), rect('#d8a83c', x + 8, y + 11, 3, 3) }
  for (const [x, y] of [[393, -72], [384, -53], [403, -53]]) deitado(x, y)
  rect(K, 382, -35, 42, 4), rect(E, 383, -34, 40, 2)
  // mesa de engarrafar com garrafas, rolhas e taça; caixote de uvas no chão
  rect(K, 383, -24, 34, 18), rect(C, 384, -23, 32, 8), rect(E, 384, -15, 32, 2), rect(M, 385, -13, 3, 6), rect(M, 412, -13, 3, 6)
  for (let n = 0; n < 4; n++) rect(K, 386 + n * 6, -34, 5, 14), rect('#2a5a3a', 387 + n * 6, -28, 3, 7), rect('#2a5a3a', 388 + n * 6, -33, 1, 5), rect('#d0a06a', 388 + n * 6, -34, 1, 1), rect('#f4ecd8', 387 + n * 6, -26, 3, 2)
  rect('#dce8f0', 411, -26, 4, 1), rect('#9a1c3c', 411, -25, 4, 2), rect('#dce8f0', 412, -23, 2, 2)
  rect(K, 420, -16, 11, 13), cacho(421, -19), rect(M, 421, -12, 9, 8), rect(E, 421, -9, 9, 1)
}
/** O recheio do prédio, por cima do piso do fundo. Antes da compra o lote é só cenário, com o preço em cima (avisosAnexo). */
function anexo(l: Lado) {
  const uso = s.anexos[l]?.uso
  if (!uso) return
  if (l === 'cima') { // interior: x 208 a 432, y -80 a 0
    const cheio = Math.min(1, s.anexos.cima!.t / produto()!.tempo)
    if (uso === 'peixe') {
      rect('#1b1410', 215, -67, 210, 46), rect('#7a7a84', 216, -66, 208, 44), rect('#2a6a9a', 220, -62, 200, 36), rect('#3a86ba', 220, -62, 200, 3)
      for (let n = 0; n < 12; n++) rect('#5aa6d6', 224 + ((n * 53 + Math.floor(tempo / 120)) % 188), -56 + ((n * 17) % 26), 6, 1)
      for (let n = 0; n < Math.ceil(cheio * 12); n++) { // os peixes aparecem conforme o lote cresce
        const v = tempo / (1400 + n * 130) + n * 1.7, x = 320 + Math.sin(v) * 88, y = -52 + (n % 6) * 5
        const d = Math.cos(v) < 0 ? -1 : 1
        rect(n % 3 ? '#f0a040' : '#e8f0f4', x - 3, y, 6, 3), rect(n % 3 ? '#c06a20' : '#a8b8c4', d > 0 ? x - 5 : x + 3, y - 1, 2, 5), rect('#1b1410', d > 0 ? x + 1 : x - 2, y + 1, 1, 1)
      }
    } else vinicola(cheio)
    return
  }
  const manta = corDaCasa(), clara = tom(manta, 1.4) // a roupa de cama acompanha o uniforme
  const casais = uso === 'casais' // quartos: corredor em y 208, camas de y 226 a 304
  for (let k = 0; k < QUARTOS; k++) {
    const x = 208 + k * 56
    rect(cortina()?.C ?? (casais ? '#6a1c34' : '#3a5a4a'), x + 6, 238, 44, 58), rect(cortina()?.c ?? (casais ? '#8a2c48' : '#4c7460'), x + 8, 240, 40, 54) // tapete na cor dos palcos
    if (k) rect('#1b1410', x - 2, 224, 4, 80), rect('#6a5040', x - 1, 225, 2, 79)
    rect('#1b1410', x, 222, 18, 5), rect('#6a5040', x, 223, 17, 3), rect('#1b1410', x + 38, 222, 18, 5), rect('#6a5040', x + 39, 223, 17, 3) // parede com o vão da porta
    const cama = (cx: number, cy: number, w: number) => { rect('#1b1410', cx - w / 2 - 1, cy - 15, w + 2, 30), rect('#8c5a2c', cx - w / 2, cy - 14, w, 28), rect('#f4ecd8', cx - w / 2 + 1, cy - 12, w - 2, 7), rect(manta, cx - w / 2 + 1, cy - 4, w - 2, 16), rect(clara, cx - w / 2 + 1, cy - 4, w - 2, 2) }
    if (casais) {
      cama(x + 28, 258, 32)
      for (const vx of [x + 8, x + 45]) rect('#f4ecd8', vx, 286, 3, 6), rect(Math.floor(tempo / 160 + k) % 2 ? '#ffd23b' : '#ff9a3a', vx + 1, 283, 1, 3) // velas
    } else for (const [cx, cy] of [[14, 252], [42, 252], [14, 286], [42, 286]]) cama(x + cx, cy, 16)
  }
}
function avisosAnexo() {
  if (s.dia < ANEXO_DESDE) return
  for (const l of LADOS) if (!s.anexos[l]) {
    const [x0, y0, x1, y1] = caixaAnexo(l), preco = Math.min(...ANEXOS.filter((a) => a.lado === l).map((a) => a.preco))
    texto(`From ${preco}g`, (x0 + x1) / 2, (y0 + y1) / 2 + 3, s.ouro >= preco ? '#ffd23b' : '#8a7a6a')
  }
  const r = produto()
  if (!r) return
  if (loteAnexo()) balao(icone(r.icone), 320, -66 + Math.round(Math.sin(tempo / 200) * 1.5))
  else rect('#1b1410', 307, -74, 26, 5), rect('#6cdc4a', 308, -73, Math.round(24 * s.anexos.cima!.t / r.tempo), 3)
}
/** Área ainda não comprada: chão escurecido com hachura diagonal; do dia da expansão em diante mostra o preço. */
function areaTrancada(k: number) {
  const [x0, y0, x1, y1] = caixaArea(k).map(Math.round)
  rect('#120d0bd8', x0, y0, x1 - x0, y1 - y0)
  ctx.strokeStyle = '#2a221d'
  for (let d = 0; d < x1 - x0 + y1 - y0; d += 8) {
    ctx.beginPath()
    ctx.moveTo(x0 + Math.max(0, d - (y1 - y0)), y0 + Math.min(d, y1 - y0))
    ctx.lineTo(x0 + Math.min(d, x1 - x0), y0 + Math.max(0, d - (x1 - x0)))
    ctx.stroke()
  }
  if (s.dia >= EXPANSAO_DESDE) texto(`${precoProxArea()}g`, (x0 + x1) / 2, (y0 + y1) / 2 + 3, s.ouro >= precoProxArea() ? '#ffd23b' : '#8a7a6a')
}

/** Nuvem de poeira da briga, com pés, estrelas e quanto tempo falta para dar errado. */
function nuvem(g: Briga) {
  const n = Math.floor(tempo / 120)
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2 + n * 0.4, r = 8 + ((n + k) % 3), x = g.x + Math.cos(a) * 8, y = g.y - 9 + Math.sin(a) * 5
    ctx.fillStyle = k % 2 ? '#d8ccb4' : '#b8a888'
    ctx.fillRect(Math.round(x - r / 2), Math.round(y - r / 2) + 2, r, r - 4) // cruz de dois retângulos: canto arredondado
    ctx.fillRect(Math.round(x - r / 2) + 2, Math.round(y - r / 2), r - 4, r)
  }
  rect('#f4ecd8', g.x - 8, g.y - 12, 16, 7), rect('#f4ecd8', g.x - 6, g.y - 14, 12, 11)
  desenha(pequena(rosto((n % 2 ? g.a : g.b).quem, 'bravo')), g.x + (n % 2 ? -5 : 5), g.y - 5 - (n % 3))
  rect('#ffd23b', g.x - 12 + (n % 4) * 7, g.y - 22 + (n % 2) * 2, 2, 2)
  rect('#1b1410', g.x - 9, g.y - 28, 18, 4)
  rect('#ff5a4a', g.x - 8, g.y - 27, Math.max(1, Math.round(16 * (1 - g.t / BRIGA_TEMPO))), 2)
}
let tempo = 0, anterior = 0, velocidade = 1
function quadro(agora: number) {
  const antes = anterior || agora
  const dt = Math.min(50, agora - antes) * velocidade
  anterior = agora
  tempo += dt
  passo(dt / 1000)
  hud()
  mostraDica(agora)

  moveCamera(Math.min(50, agora - antes) / 1000)
  const k = canvas.width / W // pixels do canvas por pixel do mundo (ver ZOOMS)
  ctx.setTransform(k, 0, 0, k, -Math.round(cam.x) * k, -Math.round(cam.y) * k)
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(fundo, -ESQ, -FORA)
  for (const k of PLOTS) terreno(k)
  for (const l of LADOS) anexo(l)
  for (const [x, y] of sujeira) rect('#6a4a1a', x - 5, y - 2, 10, 4), rect('#8a6a2a', x - 3, y - 3, 6, 2), rect('#a88a4a', x - 1, y - 2, 2, 1)
  for (const [x, y] of pegadas) pe(x - 4, y - 2), pe(x + 1, y - 6) // pé esquerdo e direito, um passo à frente
  const h = hora(relogio)
  chuvaNoChao()
  neveNoChao()
  for (let k = 0; k < 9; k++) if (!s.areas.includes(k)) areaTrancada(k)
  porta()
  lanternas(h)
  tabuleta()
  // sombras: tudo que está no chão
  s.pecas.forEach((p, i) => { if (p.tipo === 'mesa' || p.tipo === 'cadeira' || p.tipo === 'balcao') return; const [x0, , x1] = caixaDe(i); sombra((x0 + x1) / 2, p.y, (x1 - x0) * 0.9) })
  for (const c of clientes) if (!sentou(c) && c.estado !== 'brigando' && c.estado !== 'quarto') sombra(c.x, c.y, 10) // sentado, a cadeira já cobre
  for (const a of [henridu, ...ajudantes, ...passantes]) sombra(a.x, a.y, 10)
  for (const [x, y] of [...ARVORES, ...POSTES, ...postesFazenda(), QUADRO, ...(s.barraca ? [BANCA] : [])]) if (!construido(x, y)) sombra(x, y, 14)

  const objs: [number, () => void][] = []
  // fornalha muda de cara: apagada, cozinhando (fogo) e pronta (brasa)
  const visual = (p: Peca, i: number) => p.tipo !== 'fornalha' ? gradeDe(p) : !vivo[i].receita || vivo[i].t < 0 ? FORNALHA_ESTADOS.vazia : pronto(vivo[i]) ? FORNALHA_ESTADOS.pronta : FORNALHA_ESTADOS.cozinhando
  s.pecas.forEach((p, i) => objs.push([p.y, () => {
    if (p.quebrado) ctx.filter = 'grayscale(.6) brightness(.55)'
    desenha(visual(p, i), p.x, p.y, espelhado(i))
    ctx.filter = 'none'
    if (p.quebrado) for (let k = 0; k < 9; k++) rect('#1b1410', p.x - 4 + k + (k % 3 ? 0 : 1), p.y - 13 + k, 2, 1) // rachadura
  }]))
  for (const g of brigas) objs.push([g.y + 20, () => nuvem(g)])
  for (const { a, l, dx } of emCena()) { // artista no tablado, pulando no ritmo; de vez em quando solta brilho, confete ou risada
    const [px, py] = posPalco(l)!, p = { x: px + dx, y: py }
    objs.push([p.y + 0.05, () => desenha(a.g(), p.x, p.y - 6 - Math.abs(Math.round(Math.sin(tempo / 180) * 2)))])
    if (gorjetaPalco[l] && dx <= 0) objs.push([p.y + 0.06, () => desenha(recorte(MOEDAS), px + (dx ? 0 : 15), p.y - 2)]) // moedas na beira do tablado
    if (velocidade && !parado() && relogio < DIA && Math.random() < 0.004 * Math.max(1, gracaDe(a))) {
      if (a.palco === 'piadas') flutua('Ha!', p.x + (Math.random() * 20 - 10), p.y - 28, '#ffd23b')
      else explode(p.x, p.y - 20, 6, a.palco === 'magia' ? OURO : CONFETE, 30)
    }
  }
  for (const ci of indices('cadeira')) { // prato sendo comido: em cima da mesa, atrás de quem está sentado
    const c = vivo[ci].cliente, mi = mesaDa(ci)
    if (c?.estado !== 'comendo' || c.rota.length || mi < 0) continue
    const [x, y] = pratoEm(ci)
    objs.push([s.pecas[mi].y + 0.2, () => desenha(pequena(icone(c.prato!.icone)), x, y + 2)])
  }
  for (const ci of indices('cadeira')) {
    const resto = vivo[ci].resto, mi = mesaDa(ci)
    if (!resto?.louca || mi < 0) continue
    const [x, y] = pratoEm(ci), louca = resto.louca
    objs.push([s.pecas[mi].y + 0.2, () => desenha(pequena(louca), x, y + 2)])
  }
  for (const c of clientes) {
    if (c.estado === 'brigando') continue // está dentro da nuvem
    const senta = sentou(c) && !c.rota.length, mi = senta ? mesaDa(c.cadeira) : -1
    const esq = c.rota.length ? c.rota[0][0] < c.x : senta ? mi >= 0 && s.pecas[mi].x < c.x : c.x > 336
    const pulo = c.estado === 'dormindo' ? -3 : passinho(c, c.cadeira) // dormindo: debruçado na mesa
    // Desenha o anão à frente de mesas e cadeiras que ocupem o mesmo espaço visual.
    const corpo: Caixa = [c.x - 8, c.y - 16 - pulo, c.x + 8, c.y - pulo]
    const moveisSobrepostos = s.pecas.flatMap((p, i) =>
      (p.tipo === 'mesa' || p.tipo === 'cadeira') && cruza(corpo, caixaDe(i)) ? [p.y + 0.5] : [])
    const banco = c.banco !== undefined && !c.rota.length ? s.pecas[c.banco].y + 0.5 : c.y // sentado no banco: na frente da cadeira
    const profundidade = Math.max(c.y, banco, ...moveisSobrepostos, senta ? s.pecas[c.cadeira].y + 0.5 : c.y)
    objs.push([profundidade, () => {
      desenha(rosto(c.quem, c.humor), c.x, c.y - pulo, esq)
      if (c.estado === 'levando') desenha(pequena(icone(c.prato!.icone)), c.x + (esq ? -5 : 5), c.y - 10 - pulo) // prato na mão
    }])
  }
  for (const a of ajudantes) objs.push([a.y, () => desenha(uniforme(a.quem), a.x, a.y - passinho(a, 3), !!a.rota.length && a.rota[0][0] < a.x)])
  objs.push([henridu.y, () => {
    desenha(uniforme(HENRIDU), henridu.x, henridu.y - passinho(henridu, 7), !!henridu.rota.length && henridu.rota[0][0] < henridu.x)
  }])
  CASAS.forEach((c, k) => { for (const [g, x, y] of MOVEIS_CASA[k % MOVEIS_CASA.length]) objs.push([c.y * 16 + y, () => desenha(g, x - 80, c.y * 16 + y)]) })
  ARVORES.forEach(([x, y], k) => construido(x, y) || objs.push([y, () => ctx.drawImage(TRONCOS[k], x - 16, y - TRONCOS[k].height)]))
  for (const [k, [x, y]] of CANTEIROS) if (!construido(x, y)) objs.push([y, () => desenha(props[k], x, y)])
  for (const [x, y] of POSTES) objs.push([y, () => poste(x, y, h >= ACENDE)])
  for (const [x, y] of postesFazenda()) objs.push([y, () => poste(x, y, acende(h), corLuz())])
  const especial = especialHoje()
  if (especial) objs.push([BANCA[1], () => {
    desenha(arteTaverna.barraca, ...BANCA)
    if (!hoje.barraca) balao(icone(especial.icone), BANCA[0], BANCA[1] - 34 + Math.round(Math.sin(tempo / 300))) // esgotou: sem balão
  }])
  objs.push([QUADRO[1], () => quadroNegro(QUADRO)])
  for (const p of passantes) objs.push([p.y, () => desenha(rosto(p.quem, 'neutro'), p.x, p.y - passinho(p, p.x), p.rota[0]?.[1] < p.y)])
  // comida, bebida e gorjeta são coisas do mundo: ficam embaixo da luz/sombra da noite
  s.pecas.forEach((p, i) => {
    const v = vivo[i], r = v.receita
    if (p.tipo === 'balcao' && v.prato) { const g = icone(v.prato.receita.icone); objs.push([p.y + 0.1, () => desenha(recorte(g), p.x, p.y - 8)]) }
    if (!r || !pronto(v)) return
    const topo = caixaDe(i)[1] - 2
    objs.push([p.y + 0.1, () => { // pronto em cima do fogão/barril/mesa de alquimia
      const pula = estragou(v) ? 0 : Math.round(Math.sin(tempo / 150) * 2)
      rect(estragou(v) ? '#4a3c30' : '#f4ecd8', p.x - 9, topo - 18 + pula, 18, 16)
      if (estragou(v)) ctx.filter = 'grayscale(1) brightness(.6)'
      desenha(recorte(icone(r.icone)), p.x, topo - 3 + pula)
      ctx.filter = 'none'
      if (!estragou(v)) rect('#ffd23b', p.x - 9, topo - 19 + pula, 18, 1)
    }])
  })
  for (const ci of indices('cadeira')) {
    const resto = vivo[ci].resto, mi = mesaDa(ci)
    if (!resto?.gorjeta) continue
    const [x, y] = pratoEm(ci)
    objs.push([(mi >= 0 ? s.pecas[mi].y : y) + 0.3, () => {
      const bob = Math.round(Math.sin(tempo / 200 + x) * 1.5)
      desenha(recorte(resto.vip ? icone('d') : MOEDAS), x + 1, y - 1 + bob)
      if (resto.vip && Math.floor(tempo / 200) % 3 === 0) rect('#ffffff', x + 5, y - 11 + bob, 1, 1)
    }])
  }
  objs.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f())
  chuvaNoAr()
  neveNoAr()
  luzes(h)
  avisosAnexo()
  avisosFazenda()

  s.pecas.forEach((p, i) => {
    const v = vivo[i]
    if (p.tipo === 'balcao' && v.prato) {
      const n = String(v.prato.porcoes), e = W / 320, bw = (n.length * 4 + 3) * e, y = p.y - 14 - 8 * e // selo com as porções, no tamanho da letra
      rect('#1b1410', p.x + 3, y, bw, 8 * e)
      rect('#b0302a', p.x + 3 + e, y + e, bw - 2 * e, 6 * e)
      texto(n, p.x + 3 + bw / 2, y + 6.5 * e, '#fff0a0')
    }
    const r = v.receita
    if (!r) return
    const topo = caixaDe(i)[1] - 2
    if ((p.tipo === 'forno' || p.tipo === 'fornalha') && !pronto(v) && v.t >= 0) { // fogo aceso
      const luz = ctx.createRadialGradient(p.x, p.y - 10, 0, p.x, p.y - 10, 22)
      luz.addColorStop(0, '#ff8a2a' + ['36', '48', '40', '30'][Math.floor(tempo / 125) % 4])
      luz.addColorStop(1, '#ff8a2a00')
      ctx.fillStyle = luz
      ctx.fillRect(p.x - 22, p.y - 32, 44, 44)
    }
    if (!pronto(v) && p.tipo === 'alquimia') return barraAlquimia(p.x, topo, r, v.t)
    if (!pronto(v)) {
      rect('#1b1410', p.x - 11, topo - 5, 22, 5)
      rect('#6cdc4a', p.x - 10, topo - 4, Math.round(20 * Math.max(0, v.t / r.tempo)), 3)
      return
    }
  })
  if (Math.floor(tempo / 250) % 2) for (const tarefa of [henridu.tarefa, ...limpezas]) { // mancha e pegada na fila do Henridu piscam como a mesa
    if (tarefa?.tipo !== 'mancha' && tarefa?.tipo !== 'pegada') continue
    const [x, y] = tarefa.ponto
    ctx.strokeStyle = '#5ce6e6'
    if (tarefa.tipo === 'mancha') ctx.strokeRect(x - 7.5, y - 5.5, 15, 9) // mancha: x-5..x+5, y-3..y+2
    else ctx.strokeRect(x - 6.5, y - 8.5, 13, 15) // pegadas: x-4..x+4, y-6..y+4
  }
  for (const ci of indices('cadeira')) {
    const resto = vivo[ci].resto
    if (!resto) continue
    const [x, y] = pratoEm(ci)
    if (resto.limpar && Math.floor(tempo / 250) % 2) ctx.strokeStyle = '#5ce6e6', ctx.strokeRect(x - 6.5, y - 9.5, 14, 13) // na fila do Henridu
  }
  for (const c of clientes) {
    if (c.pedido) rect('#ffd23b', c.x - 2, c.y - 17, 5, 1), rect('#ffd23b', c.x - 2, c.y - 19, 1, 2), rect('#ffd23b', c.x, c.y - 19, 1, 2), rect('#ffd23b', c.x + 2, c.y - 19, 1, 2) // coroa na cabeça
    if (c.estado === 'brigando') continue
    if (c.estado === 'quarto' && s.anexos.baixo?.uso === 'casais') { if (c.grupo?.[0] === c) emote('amor', c.x + 7, c.y - 17); continue }
    if (c.estado === 'dormindo' || c.estado === 'quarto') texto('Zzz'.slice(0, 1 + Math.floor(tempo / 500) % 3), c.x + 6, c.y - 16 - Math.floor(tempo / 250) % 3, '#9ad0ff')
    const limite = c.estado === 'fila' ? PACIENCIA_FILA : c.pedido ? PACIENCIA_VIP : PACIENCIA
    const espera = (c.estado === 'esperando' || c.estado === 'fila') && !c.rota.length
    const humor: Emote | undefined = c.emoteT ? c.emote : espera && c.sozinho ? 'sozinho' : espera ? emoteDaEspera(c.t, limite) : undefined // quem quer ficar sozinho mostra isso enquanto espera
    const alto = Math.max(0, recorte(rosto(c.quem, 'neutro')).length - 16) // troll e elfo são mais altos: tudo sobe junto com a cabeça
    if (humor) emote(humor, c.x, c.y - (espera ? 28 : 19) - alto)
    if (!espera) continue
    const resta = 1 - c.t / limite
    // de baixo para cima, sem encostar: coroa, paciência, balão do pedido
    rect('#1b1410', c.x - 7, c.y - 25 - alto, 14, 4)
    rect(resta > 0.5 ? '#6cdc4a' : resta > 0.25 ? '#ffd23b' : '#ff5a4a', c.x - 6, c.y - 24 - alto, Math.max(1, Math.round(12 * resta)), 2)
    if (c.pedido) balao(icone(c.pedido.icone), c.x, c.y - 29 - alto)
  }
  if (colocando && Math.floor(tempo / 300) % 2) { // modo colocar: balcões vazios piscando em dourado
    ctx.lineWidth = 1
    ctx.strokeStyle = '#ffd23b'
    for (const b of balcoesVazios()) { const [x0, y0, x1, y1] = caixaDe(b); ctx.strokeRect(x0 - 1.5, y0 - 1.5, x1 - x0 + 3, y1 - y0 + 3) }
  }
  if (arrumando) {
    ctx.lineWidth = 1
    s.pecas.forEach((_, i) => {
      const [x0, y0, x1, y1] = caixaDe(i), solto = arrasto?.i === i
      ctx.strokeStyle = solto ? (arrasto!.ok ? '#6cdc4a' : '#ff5a4a') : i === escolhida ? '#ffffff' : presa(i) ? '#ff5a4a60' : '#ffd23b80'
      ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0 - 1, y1 - y0 - 1)
    })
    for (const a of ajudantes) { // ajudantes contratados também se arrastam: mesmo contorno (verde enquanto segura)
      ctx.strokeStyle = puxado?.a === a ? '#6cdc4a' : '#ffd23b80'
      ctx.strokeRect(Math.round(a.x) - 7.5, Math.round(a.y) - 16.5, 15, 18)
    }
    // cadeira sem mesa do lado não recebe ninguém
    for (const ci of indices('cadeira')) if (mesaDa(ci) < 0 && !ehBanco(ci)) texto('?', s.pecas[ci].x, s.pecas[ci].y - 12, '#ff5a4a')
    texto('Arrange: drag anything', cam.x + W / 2, cam.y + H * 0.13, '#ffd23b') // no alto, entre os painéis do topo: o painel de dicas fica embaixo
  }
  if (vendendo) { // modo vender: contorno em tudo que dá para vender, o preço em cima da peça sob o cursor
    ctx.lineWidth = 1
    const sob = ultimoPonto ? pecaEm(ultimoPonto) : undefined
    s.pecas.forEach((p, i) => {
      const [x0, y0, x1, y1] = caixaDe(i), emUso = presa(i) || !!vivo[i].prato || !!vivo[i].receita
      ctx.strokeStyle = emUso ? '#ff5a4a40' : i === sob ? '#6cdc4a' : '#6cdc4a80' // verde é a cor do modo vender (amarelo é do arrumar)
      ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0 - 1, y1 - y0 - 1)
      if (i === sob) texto(emUso ? 'In use' : `+${reembolso(p)}g`, (x0 + x1) / 2, y0 - 3, emUso ? '#ff5a4a' : '#6cdc4a')
    })
    texto('Sell: click a piece for half its price', cam.x + W / 2, cam.y + H * 0.13, '#6cdc4a')
  }
  const seg = Math.min(50, agora - antes) / 1000
  for (const f of faiscas) (f.t += seg), (f.vy += 160 * seg), (f.x += f.vx * seg), (f.y += f.vy * seg), rect(f.cor, f.x, f.y, f.t < 0.3 ? 2 : 1, 1)
  faiscas.splice(0, faiscas.length, ...faiscas.filter((f) => f.t < 0.9))
  for (const t of textos) texto(t.txt, t.x, t.y - t.t * 14, t.cor)
  if (cam.x > 40 && s.dia <= 2) texto('◄ A', cam.x + 12, cam.y + 58, '#f4ecd8') // acima da porta
  if (relogio >= DIA && !fimDoDia) texto('Closed: finishing the last guests', cam.x + W / 2, cam.y + H - 4, '#ffd23b')
  requestAnimationFrame(quadro)
}

const controles = cena.querySelectorAll<HTMLButtonElement>('[data-speed]')
const marca = () => controles.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.speed) === velocidade)))
controles.forEach((b) => b.addEventListener('click', () => {
  velocidade = Number(b.dataset.speed)
  musica.pausada = velocidade === 0
  atualizarMusica()
  marca()
}))
marca()
// trapaças de teste: segurar O e P e apertar = (mais um dia), M (+1000 de ouro) ou E (equipe de graça, todas as abas)
const seguradas = new Set<string>()
addEventListener('keyup', (e) => seguradas.delete(e.key.toLowerCase()))
addEventListener('blur', () => seguradas.clear())
addEventListener('keydown', (e) => {
  if ((e.target as HTMLElement).closest?.('input')) return // escrevendo o nome da taverna
  const k = e.key.toLowerCase()
  seguradas.add(k)
  if (!seguradas.has('o') || !seguradas.has('p') || e.repeat) return
  if (k === '=' || k === '+' || k === 'm' || k === 'e') e.stopImmediatePropagation() // não abre a loja (E) nem outro atalho
  if (k === '=' || k === '+') s.dia++, avisar(`Cheat: day ${s.dia}`), hud()
  if (k === 'm') s.ouro += 1000, som.moeda(), avisar('Cheat: +1000 gold'), hud()
  if (k === 'e') s.gratis = !s.gratis, avisar(s.gratis ? 'Cheat: free staff' : 'Cheat off: staff wages are back'), hud(), equipe()
})
// atalhos: E loja, R arrumar, Espaço pausa/volta, Esc fecha a janela aberta ou abre a configuração
let antesDaPausa = 1
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest?.('input, textarea, select')) return
  const k = e.key.toLowerCase(), aberto = !modal.hidden
  if (arrumando && !aberto) { // modo arrumar: setas/WASD movem, Espaço/Enter confirma, Esc cancela (ou sai do modo)
    if (k in EMPURRA) return e.preventDefault(), empurra(EMPURRA[k]) // segurar a tecla repete
  }
  if (e.repeat) return
  if (arrumando && !aberto) {
    if (k === ' ') return e.preventDefault(), solta()
    if (k === 'enter') return e.preventDefault(), terminaArrumar() // Enter = Done (confirma a peça e sai)
    if (k === 'escape') return e.preventDefault(), cancelaArrasto() || modoArrumar(false)
  }
  if (k === 'escape' && vendendo && !aberto) return e.preventDefault(), modoVender(false), avisar('Cancelled.')
  if (k === 'escape') return e.preventDefault(), aberto ? (fimDoDia || (modal.hidden = true)) : $('config').click()
  if (fimDoDia) return
  if (k === ' ') {
    e.preventDefault()
    if (velocidade) antesDaPausa = velocidade
    return cena.querySelector<HTMLButtonElement>(`[data-speed="${velocidade ? 0 : antesDaPausa}"]`)?.click()
  }
  if (aberto) return
  if (k === 'e') $('loja').click()
  if (k === '-') zoom(true)
  if (k === '+' || k === '=') zoom(false)
  if (k === 'q') trocaRapida()
  if (k >= '1' && k <= '5') $('rapida').querySelector<HTMLButtonElement>(`[data-r="${Number(k) - 1}"]`)?.click() // 1 a 5: compra o slot da loja rápida (desabilitado não faz nada)
  if (k === 'r') $('arrumar').click()
  if (k === 'k') $('vendermodo').click() // K liga/desliga o modo vender
})
requestAnimationFrame(quadro)
// peças fora da área liberada (saves de antes da grade 3x3) vão para o lugar livre mais próximo dentro dela:
// mesas primeiro, depois cadeiras (que procuram o lado de uma mesa) e o resto
const ordem = (t: Tipo) => (t === 'mesa' ? 0 : t === 'cadeira' ? 1 : 2)
for (const i of s.pecas.map((_, i) => i).sort((a, b) => ordem(s.pecas[a].tipo) - ordem(s.pecas[b].tipo))) {
  const p = s.pecas[i]
  if (cabe(i, [p.x, p.y])) continue
  const antes: Ponto = [p.x, p.y]
  ;[p.x, p.y] = [-999, -999] // sai do caminho enquanto procura
  ;[p.x, p.y] = lugarLivre(i) ?? antes // sem lugar livre, fica onde estava
}
