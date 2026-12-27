// Tavern Manager: cozinha, serve, limpa e decora. Mais fama, mais anões entrando.
import { desenhaGesto, DURA_GESTO, type Gesto, type TipoGesto } from './gestos'
import { CAMADA, fila, type Fila } from './profundidade'
import { PARADO, posar, quadroDe, riNaHora, type Acao, type Raca } from './animacao.ts'
import './style.css'
import './cena.css'
import './jogo.css'
import { HALFLING_G, TABAXI_G, CHANGELING_G, DRACONATO_G, MINOTAURO_G, OLHO_MINOTAURO, CAIDOS, derrubado } from './lutadores.ts'
import { ANOES, SO_AJUDANTES, GOBLIN, GOBLIN_CLIENTE_DESDE, HENRIDU, deFora, deUniforme, CHAPEUS, comChapeu, ehGoblin, spriteDe, trajeLivre, vestido, type Anao } from './anoes.ts'
import { arteTaverna } from './livre.ts'
import { ARQUIVO_MAX, deArquivo, nomeDoArquivo, paraArquivo } from './arquivo.ts'
import { ambiente, audio, musica, som, tocarMusica, atualizarMusica, trocaMusica, climaMusica } from './audio.ts'
import { DEPOSITO_G, POTES_G, rachado, VENDER_G, ARRUMAR_G, ZONA_G, PORTA_G, PAREDE_G, BALCAO_TRIPLO_G, CERVEJARIA_G, CERVEJARIA_ESTADOS, tapeteG, BAU_G, FESTA_G, BROTO_G, GOTA_G, COLMEIA_G, ABELHA_VOA_G, GALINHA_G, GALINHA_BICA_G, GALINHEIRO_G, NINHOS_G, velho, APOSTAS_G, BALCAO_EMENDADO_G, BALCAO_G, barG, CADEIRA_G, COPO_VAZIO, PRATO_VAZIO, MADEIRA, MESA_G, MESA_REDONDA_G, PALCO_G, palcoG, arenaG, DRUIDA_G, BANCO_G, FORNALHA_G, FORNALHA_ESTADOS, LAREIRA_G, LAREIRA_QUADROS, cantoG, MESA_LONGA_G, CONJUNTO_G, MESA_ARREDONDADA_G, REDE_G, REDE_FRENTE_G, DARDOS_G, LEITURA_G, LIVRO_G } from './arte.ts'
import { ESTRELA, MARTELOS, PEPITA, MOEDAS, compose, dwarfSprite, icone, svg, type Expressao, type Grid } from './sprites.ts'
import {
  ANEXO_DESDE, ENTRADA_DESDE, ENTRADAS, type Entrada, colunasDe, vaosDe, loteDaPorta, cabeNaSala, type Passagem, type PortaFora, cabePorta, portasPadrao, faixaDasPortas, PRECO_PORTA, PRECO_PAREDE, isolaChao, trechos, acertaObras, type Trecho, type Obra, PRECO_PORTA_RUA, type PortaRua, PREDIO_DESDE, TAXAS_DESDE, MARGEM, PICO, BOLSO, novoPico, procura, pesoDaEquipe, type Margem, REGRAS_DESDE, VARIOS_DESDE, TAXA_SERVICO, SEM_GORJETA, type RegraGorjeta, FILEIRA_DESDE, LINHAS_DESDE, FRENTE, emCima, passaPor, quartosDoLote, ANEXOS, DOS_ANEXOS, ESTADIA, FOCO_ANEXO, QUARTOS, SLOTS, PORTA_SLOT, lotesDe, caixaSlot, comodos, compraSlot, tiraSlot, precoTroca, vizinhas, salasDeAntes, chanceQuarto, quartoLivre, type Comodo, type Lado, type Sala, type UsoAnexo,
  INSUMOS, type Insumo, type Despensa, capacidadeDespensa, temInsumos, custoCom, gastaInsumos, CRIACOES, LOTE_CRIACAO, TEMPO_CRIACAO,
  FAZENDA_DESDE, PLOT_0, PLOTS, MAIS_PLOTS_DESDE, plotDesde, ESTRADA_DESDE, PRECO_ESTRADA, INVENTARIO_DESDE, ENCOMENDAS_DESDE, novasEncomendas, MAX_ENCOMENDAS, type Encomenda, SAFRA_DESDE, novasSafras, type EncomendaSafra, FESTAS_DESDE, FESTAS, bonusFesta, DESCANSO_FESTA, type Festa, feriado, proximosFeriados, historicoFestas, contaDecor, contaComida, cumpre, podeFestejar, ritmoFesta, abandonado, precoPlot, ehCanteiro, CHAOS, type Chao, proximaAcao, CULTURAS, CERVEJARIA_DESDE, LOTE_CERVEJARIA, COLHEITA, CRESCE, type Uso, type Plot,
  ESTILO_DESDE, UNIFORME_DESDE, CHAPEU_DESDE, COR_DESDE, MATERIAL_DESDE, DOIS_ESTILOS_DESDE, TITULO_MAX, escolheEstilo, PISOS, PAREDES, MADEIRAS, type Material, FOCO, PLATEIA_FOCO, atrai, CORES, type Estilo, FINANCAS_DESDE, POLITICAS_DESDE, CHANCE_FAMILIA, bonusPolitica, FILA_PORTA_DESDE, FILA_MAX, PACIENCIA_FILA, CHANCE_PLATEIA, TEMPO_SHOW, moedasDoShow, chanceAtrair, tempoMesa, CHANCE_ROUBO, CHANCE_TROLL_QUEBRA, implicante, type Politica,
  FUNCAO_DESDE, NIVEL, temEfeito, salarioDe, podeContratar, goblinFlagrado,
  FAMA_MINIMA, FOME_POR_PONTO, PLATEIA_CHEIA, FAMA_BOA, quedaFama, voltaFama, luzEstrelas, perdaFama, notaDaTaverna, BRIGA_TEMPO, BRIGA_QUEBRA, CHANCE_BRIGA, podeBrigar, precoConserto, SONO_TEMPO, SONO_DESDE, dormeAoBeber, APOSTAS_DESDE, PRECO_APOSTAS, PARTIDA, COMER_JOGO, CHANCE_BRIGA_JOGO, lucroAposta, BRIGA_DESDE,
  BONUS_CADEIRA, CHUVA_DESDE, TAPETE_DESDE, SUJEIRA_TOLERA, SHOW_BOM, PUBLICO_DESDE, mesasConectadas, publicoDaReceita, type Publico, COMER, DECOR, DIA, ESTRAGA, MOVEIS, PACIENCIA, PACIENCIA_VIP, RECEITAS, VIPS, VIP_DESDE,
  POUCO, DEPOSITO_DESDE, MAX_DEPOSITO, lugarDaProducao, semDecor, salarioParcial, POTE_DESDE, POTE_ALCANCE, POTE_MAX, poteDe, noPote, BARRACA_DESDE, ESPECIAIS, PLACAS, PRECO_BAR, PRECO_TRIPLO, TRIPLO_DESDE, LONGA_DESDE, PRECO_LONGA, CONJUNTO_DESDE, PRECO_CONJUNTO, REDE_DESDE, DARDOS_DESDE, PACIENCIA_DARDOS, lugaresDardos, LEITURA_DESDE, PRECO_LEITURA, CANTO_DESDE, PRECO_CANTO, tampos, encosta, ENTRETENIMENTO_DESDE, PALCOS, ARENA_DESDE, novaLuta, passoLuta, bolsaDaLuta, PLATEIA_ARENA, cabeNoPalco, type Licao, efeitoLicao, avancaFogo, FORNALHA_DESDE, ESTOQUE_DESDE, NEVE_DESDE, CHANCE_NEVE, demoraNaNeve, aquecido, CALOR_BRASEIRO, andando, pratosDe, proximaTarefa, espacos, CHEGA_COM_O_DIA, CONQUISTAS, SEM_RECORDES, juntaRecordes, horaReal, type Recordes, semGente, custoVaga, pisavel, seguraPasso, totaisHistorico, type DiaFechado, corpoLivre, contaDoDia, bordaCamera, limitesCameraY, fechamento, emoteDaNota, emoteDaEspera, nomeCurto, travaDia, novidades, type Novidade, chanceRepetir, gorjetaRodada, gracaDecor, DECOR_DESDE, type Palco, daAlquimia, MAX_BALCAO, ALQUIMIA_DESDE, EMPREGADOS_DESDE, EMPREGADOS, type Funcao, SOZINHO_DESDE, CHANCE_SOZINHO, PREPARO, caminho, caminhoReto, chanceEntrar, chanceVip, temBarraca, fama, gostos, GORJETA_DESDE, maxClientes, SUJEIRA_DESDE, AREAS_INICIAIS, SALAO, areaEm, caixaArea, juntaPalcos, terrenoVizinho, gorjeta, hora, intervalo, exp, ESCOLHA_DESDE, GRUPOS_DESDE, tamanhoGrupo, CHANCE_GRUPO, EXPANSAO_DESDE, precoArea, chanceDesistir, FILA_DESDE, LOTACAO_DESDE, lotado, GORJETA_ALHEIA_DESDE, CHANCE_PEGA_GORJETA, BANCO_DESDE, PACIENCIA_BANCO, precoMovel, precoPronto, type Receita, type Tipo,
  trocaReceitas, UVAS_POR_LOTE } from './regras.ts'

const { props, piso, sprite, arvore } = arteTaverna
Object.assign(props, FESTA_G)
type Ponto = [number, number]
type Caixa = [number, number, number, number]
/** Estados do zoom, de perto para longe: largura e altura do mundo na tela, pixels do canvas por pixel do mundo (sempre inteiro, para não borrar) e o dia em que abre. O último mostra o mapa inteiro, sem câmera para mover (ver `prendeX`): só os 2 últimos tiles de mato da esquerda ficam de fora, e a altura cabe em `FORA`. */
const ZOOMS = [[240, 135, 3, 1], [320, 180, 2, 1], [480, 270, 2, EXPANSAO_DESDE], [640, 360, 1, EXPANSAO_DESDE], [960, 540, 1, FAZENDA_DESDE], [1216, 684, 1, MAIS_PLOTS_DESDE]] as const
const ZOOM_NORMAL = 1
let nivelZoom = ZOOM_NORMAL
let W = 320, H = 180 // pedaço do mundo na tela agora
const MW = 480, MH = 208 // mundo: rua (10 tiles) à esquerda + taverna (20 tiles)
const FORA = 272, ALTO = MH + 2 * FORA // cenário acima e abaixo do mundo (17 tiles de cada lado): a câmera chega a 15 no zoom do mapa todo, o resto esconde quem aparece e some na rua
const LARGO = MW + 528, ESQ = 256, TOTAL = ESQ + LARGO // cenário dos lados: 33 tiles à direita (borda em x = LARGO) e 16 à esquerda (começa em x = -ESQ)

// ---------------------------------------------------------------- estado salvo
type Peca = { tipo: Tipo; k?: string; x: number; y: number; espelho?: boolean; pago?: number; quebrado?: boolean } // quebrado: numa briga, sem uso até consertar // k: chave do prop, só decoração
const BASE = 'tavern-manager-5' // -5: rua à esquerda, taverna deslocada 160 px
const SAVES = [1, 2, 3], chaveDo = (n: number) => (n === 1 ? BASE : `${BASE}-slot${n}`) // o slot 1 é o save de antes dos slots
const SLOT = 'tavern-manager-slot', PULA_MENU = 'tavern-manager-pula-menu' // o último slot jogado; e o modo ('normal' ou 'avancado') de quem recarregou a página para entrar direto num slot
/** O save guardado numa chave, se houver: ele só existe a partir do fim do dia 1. */
function lerSave(chave: string): Partial<typeof s> | undefined {
  try { const v = JSON.parse(localStorage.getItem(chave) ?? 'null'); return v?.dia > 1 ? v : undefined } catch { return }
}
let slotAtual = 1, modo = ''
try {
  modo = sessionStorage.getItem(PULA_MENU) ?? ''
  sessionStorage.removeItem(PULA_MENU)
  slotAtual = SAVES.find((n) => n === Number(localStorage.getItem(SLOT))) ?? 1
} catch { /* modo privado: começa do zero, com o menu */ }
if (!modo && !lerSave(chaveDo(slotAtual))) slotAtual = SAVES.find((n) => lerSave(chaveDo(n))) ?? slotAtual // o último jogado não passou do dia 1 ou foi apagado: o menu oferece outro
const CHAVE = chaveDo(slotAtual)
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
/** O que fica na taverna de um dia para o outro além dos balcões. fogo: [peça, receita, segundos no fogo]; mesas: [cadeira, louça (0 nada, 1 copo, 2 prato), gorjeta, é de VIP, é leve]; palcos: moedas no tablado. */
type Sobras = { fogo: [number, string, number][]; mesas: [number, number, number, boolean, boolean][]; palcos: Record<string, number> }
const s = { semRua: false, paredes: [] as Obra[], portasRua: [] as PortaRua[], portasFundos: [6], passagens: [] as Passagem[], portasFora: [] as PortaFora[], regraGorjeta: 'livre' as RegraGorjeta, margens: { food: 0, alcool: 0, show: 0 } as Record<Margem, number>, picos: { food: novoPico(), alcool: novoPico(), show: novoPico() } as Record<Margem, number>, corPalco: -1, corTapete: -1, corCama: -1, corLuz: -1, chapeu: '', chapeus: [] as string[], manchas: MANCHAS_INICIAIS.map(([x, y]): Ponto => [x, y]), ouro: 45, dia: 1, pecas: INICIO, sat: 10, mudo: false, musica: true, volEfeitos: 1, volMusica: 1, semDicas: false, dicas: [] as string[], avisos: [] as [number, string][], placa: 0, chuva: false, barraca: '', fama: 0, famaDesconto: 0, anexos: {} as Partial<Record<Lado, Sala[]>>, entrada: 'dupla' as Entrada, banidos: [] as Politica[], estilos: [] as Estilo[], titulo: '', cor: 0, piso: 0, parede: 0, madeira: 0, fazenda: {} as Record<number, Plot>, insumos: {} as Despensa, estrada: false, ultimaFesta: 0, encomendas: [] as Encomenda[], safras: [] as EncomendaSafra[], festas: [] as [number, string][], exp: { soma: 0, n: 0 }, recorde: 0, avancado: false, foto: [] as string[], balcao: [] as [number, string, number][], areas: [...AREAS_INICIAIS], bares: 3, equipe: {} as Partial<Record<Funcao, string[]>>, casas: {} as Partial<Record<string, Ponto>>, servidos: 0, neve: false, artistas: {} as Partial<Record<Palco, string>>, lutadores: [] as string[], devido: 0, sobras: { fogo: [], mesas: [], palcos: {} } as Sobras, gratis: false, historico: [] as DiaFechado[] } // gratis: trapaça O+P+E, equipe sem salário e com todas as abas // artistas: id do artista contratado em cada palco // lutadores: os dois da arena // casas: onde o primeiro de cada função (ou, pelo id, cada um dos outros) espera sem serviço (arrastado no modo arrumar) // equipe: ids dos ajudantes contratados em cada função // bares: versão dos balcões de bar iniciais que o save já recebeu // balcao: [peça, receita, porções] no começo do dia
/** O dia que vale para ferramentas, pratos e painéis: no modo avançado estão todos abertos desde o começo. Os problemas e o público seguem s.dia. */
const diaAberto = (dia = s.dia) => (s.avancado ? Infinity : dia)
// o save só existe a partir do fim do dia 1; um save "no dia 1" é de versão antiga e conta como taverna nova
let salvo: Partial<typeof s> = {}
try { salvo = JSON.parse(localStorage.getItem(CHAVE) ?? '{}') } catch { /* sem save, começa do zero */ }
const novo = !salvo.dia || salvo.dia <= 1
if (!novo) {
  Object.assign(s, salvo)
  trocaReceitas(s)
  for (const l of ['cima', 'baixo'] as const) if (s.anexos[l] && !Array.isArray(s.anexos[l])) s.anexos[l] = salasDeAntes(s.anexos[l] as never) // save de antes dos lotes
  if (diaAberto() >= ENCOMENDAS_DESDE && (!s.encomendas.length || s.encomendas.length > MAX_ENCOMENDAS)) s.encomendas = novasEncomendas(diaAberto(), usosAnexos()) // save de antes das encomendas, ou de quando eram 4
  if (diaAberto() >= SAFRA_DESDE && !s.safras.length) s.safras = novasSafras()
  if (salvo.corTapete === undefined) s.corTapete = s.corPalco // antes os tapetes seguiam a cor dos palcos
  if (salvo.corCama === undefined) s.corCama = s.cor // e as camas, a do uniforme
  if (s.chapeu && !s.chapeus.includes(s.chapeu)) s.chapeus.push(s.chapeu) // vestido quando ainda era grátis
  if (s.dia < CHUVA_DESDE) s.chuva = false
  if (s.dia < NEVE_DESDE) s.neve = false
  if (!salvo.manchas && s.dia > SUJEIRA_DESDE) s.manchas = []
  // Saves anteriores podiam ter manchas iniciais em áreas trancadas.
  for (const p of s.manchas) {
    if (p[0] === 244 && p[1] === 164) [p[0], p[1]] = [228, 116]
    if (p[0] === 344 && p[1] === 168) [p[0], p[1]] = [344, 68]
  }
}
else if (modo === 'avancado') {
  s.avancado = true
  s.encomendas = novasEncomendas(diaAberto())
  s.safras = novasSafras()
}
/** Salva só no fim do dia: recarregar no meio do dia recomeça o dia do zero, com o que se tinha ao abrir. */
const salvar = (estado = s) => { try { localStorage.setItem(CHAVE, JSON.stringify(estado)); return true } catch { return false } } // false: modo privado ou sem espaço
/** O que há num slot: a taverna de agora (mesmo no dia 1, que ainda não tem save) ou a guardada. */
const noSlot = (n: number) => (n === slotAtual && (!novo || jogando) ? s : lerSave(chaveDo(n)))
/** A última taverna apagada fica aqui em vez de sumir, e as Settings trazem de volta. */
const ANTERIOR = `${BASE}-anterior`
function apagaTaverna(n: number) {
  try {
    const v = localStorage.getItem(chaveDo(n))
    if (v) localStorage.setItem(ANTERIOR, v) // guarda primeiro: se não couber, nada se perde
    localStorage.removeItem(chaveDo(n))
  } catch { /* modo privado: não havia nada salvo */ }
}
/** A última apagada volta para um slot vazio ou, com os 3 cheios, troca de lugar com a de agora. Quem chama recarrega a página. */
function recuperaTaverna() {
  try {
    const velha = localStorage.getItem(ANTERIOR)!, livre = SAVES.find((n) => !noSlot(n)), atual = livre ? null : localStorage.getItem(CHAVE)
    localStorage.setItem(chaveDo(livre ?? slotAtual), velha)
    localStorage.setItem(SLOT, String(livre ?? slotAtual))
    if (atual) localStorage.setItem(ANTERIOR, atual)
    else localStorage.removeItem(ANTERIOR)
  } catch { /* modo privado: não há o que recuperar */ }
}
/** Baixa a taverna guardada no slot `n`, como ela ficou no fim do último dia fechado. */
function exportaTaverna(n: number) {
  const v = lerSave(chaveDo(n))
  if (!v) return
  const a = document.createElement('a'), url = URL.createObjectURL(new Blob([paraArquivo(v)], { type: 'application/json' }))
  a.href = url
  a.download = nomeDoArquivo(v)
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000) // o navegador ainda pode estar lendo
}
/** Guarda a taverna importada no slot `n`; a que estava lá vira a última apagada. Se não couber, volta tudo como era e devolve false. */
function guardaImportada(n: number, v: object) {
  let anterior: string | null = null, trocou = false
  try {
    const antes = lerSave(chaveDo(n)) && localStorage.getItem(chaveDo(n))
    anterior = localStorage.getItem(ANTERIOR)
    if (antes) localStorage.setItem(ANTERIOR, antes), trocou = true
    localStorage.setItem(chaveDo(n), JSON.stringify(v)) // se falhar, o que estava no slot continua lá
    return true
  } catch {
    try { if (trocou) anterior === null ? localStorage.removeItem(ANTERIOR) : localStorage.setItem(ANTERIOR, anterior) } catch { /* modo privado */ }
    return false
  }
}
/** Dia, ouro e nome de um save, em uma linha. É texto do jogador: vai sempre por textContent. */
const resumoDoSave = (v: Partial<typeof s>) => `Day ${v.dia} · ${v.ouro}g${v.titulo ? ` · ${v.titulo}` : ''}${v.avancado ? ' · Advanced' : ''}`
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
const pontasRua = (): Ponto[] => diaAberto() >= FAZENDA_DESDE ? [[56, 2 - FORA], [56, MH + FORA - 2]] : diaAberto() >= EXPANSAO_DESDE ? [[56, -94], [56, MH + 94]] : [[56, 2], [56, MH - 2]] // com a câmera solta na vertical, a rua vai mais longe
/** Estrada da direita (3 tiles): por ela chega e vai embora só a plateia dos shows. */
const ESTRADA: [number, number] = [880, 928], MEIO_ESTRADA = 904
const pontasDe = (plateia: boolean): Ponto[] => (plateia && s.estrada ? [[MEIO_ESTRADA, 2 - FORA], [MEIO_ESTRADA, MH + FORA - 2]] : pontasRua())
/** Da porta da frente até o fim da fazenda; as duas ruas ficam de fora. */
const naCasa = (c: { x: number; y: number }) => (c.x >= SALAO[0] && c.x < 856) || !!salaoEm(c.x, c.y)
const PORTA: Ponto = [168, 112] // a porta de entrada: refazMapa a leva para onde ela estiver
const QUADRO: Ponto = [146, 90] // cardápio da porta, logo acima dela
/** As portas da rua: as da entrada comprada, onde o modo Doors as deixou. */
const portasRua = (e = s.entrada) => (e === s.entrada && s.semRua ? [] : e === s.entrada && s.portasRua.length ? s.portasRua : portasPadrao(e))
/** As portas da rua, em pixels, e o chão logo depois delas, que ninguém bloqueia. */
const portasDaRua = (e = s.entrada) => portasRua(e).map(({ y, n }): Caixa => [160, y * 16, 176, (y + n) * 16])
/** A porta dos fundos só dá em algum lugar com um terreno da fazenda ou com a estrada. */
const temFundos = () => temFazenda() || s.estrada
/** O chão em frente às portas dos fundos que saíram do lugar. */
const frentesDosFundos = () => (temFundos() ? s.portasFundos.filter((y) => y !== 6).map((y): Caixa => [436, y * 16 - 4, 464, y * 16 + 36]) : [])
const frentes = (e = s.entrada) => portasDaRua(e).map(([, y0, , y1]): Caixa => [176, y0 - 4, 204, y1 + 4])
const CHAO: Caixa = [176, 20, 464, 192] // o pé até 188: a câmera fica 14 px para baixo
const temFazenda = () => Object.keys(s.fazenda).length > 0
/** Casas da vila no extremo esquerdo, vistas de cima e feitas dos mesmos tiles da taverna: 5x6 tiles a partir da coluna -5. `y`: primeira linha; `porta`: linha da porta e do caminho até a rua. */
const CASAS = [{ y: -11, porta: -8 }, { y: -3, porta: 0 }, { y: 5, porta: 9 }, { y: 13, porta: 17 }, { y: 21, porta: 24 }]
/** As que ainda estão de pé: elas dão lugar ao prédio do dia PREDIO_DESDE, uma a uma. */
let casas = CASAS
const emCasa = (x: number, y: number) => x >= -80 && x < 0 && casas.some((c) => y >= c.y * 16 && y < (c.y + 6) * 16)
const LADOS: Lado[] = ['cima2', 'baixo2', 'cima', 'baixo', 'oeste'] // as de trás primeiro: em `tile`, a porta delas vem antes da parede da frente
function usosAnexos() { return Object.values(s.anexos).flatMap((l) => l.map((a) => a.uso)) }
/** Todas as salas dos anexos no mapa, com paredes e portas (ver `comodos`). Refeito em pintaFundo, a cada compra. */
let salas: Comodo[] = []
/** As obras do modo Walls por tile (`x,y`). Refeito em refazMapa. */
let obras = new Map<string, boolean>()
/** O chão que as paredes em pé deixaram. Refeito em pintaFundo. */
let meiasAcesas: Caixa[] = []
/** Quanto a segunda fileira fica deslocada da primeira. */
const DESLOCA: Partial<Record<Lado, number>> = { cima2: -112, baixo2: 112 }
/** A sala que fica entre o lote k de uma fileira de trás e a taverna. */
const daFrente = (l: Lado, k: number) => salas.find((c) => c.lado === FRENTE[l] && c.sala.slots.includes(k))
/** Onde se pisa para ir a uma sala: em frente à porta do lote. */
const naPorta = (l: Lado, slot: number): Ponto => [(PORTA_SLOT[slot] + 1) * 16, (emCima(l) ? 40 : 186) + (DESLOCA[l] ?? 0)]
const passagem = (c: Comodo): Ponto => {
  if (c.porta !== undefined) return [8, c.porta * 16 + 10] // no prédio do oeste, na calçada em frente à porta
  const x = colunasDe(c.sala)[0], k = c.sala.portas[0], frente = daFrente(c.lado, k)
  return frente && !ehSalao(frente) ? passagem(frente) : [(x + 1) * 16, naPorta(c.lado, k)[1]] // atrás de vinho, peixe ou quartos não se anda: entra-se pela porta da sala da frente
}
const salaEm = (x: number, y: number) => salas.find((c) => dentro([x, y], c.caixa))
/** Sala vazia ou parte nova do salão principal: lá o piso é da taverna, com móveis e clientes. */
const ehSalao = (c: Comodo) => c.uso === 'salao' || c.uso === 'principal'
const salaoEm = (x: number, y: number) => salas.find((c) => ehSalao(c) && [c.chao, c.vao].some((q) => q && x >= q[0] && x < q[2] && y >= q[1] && y < q[3]))
const doQuarto = (k: number) => salas.find((c) => c.quartos.includes(k))!
/** Quarto apertado, de 48 px: os lotes da rua e do meio têm um tile a menos que o da ponta. */
const noOeste = (k: number) => (k >= 3 * QUARTOS && k < 6 * QUARTOS) || k >= 9 * QUARTOS, loteDo = (k: number) => Math.floor(k / QUARTOS) % 3
const estreito = (k: number) => !noOeste(k) && loteDo(k) < 2
/** Esquerda do quarto k, que se desenha com 56 px de largura: no estreito, 4 de cada lado ficam para fora. */
const quartoX = (k: number) => noOeste(k) ? -128 + (k % QUARTOS) * 56 : (SLOTS[loteDo(k)] + 1) * 16 + (k % QUARTOS) * (estreito(k) ? 48 : 56) - (estreito(k) ? 4 : 0)
/** Quanto o quarto k desce em relação aos da primeira fileira de baixo. */
const quartoY = (k: number) => k >= 3 * QUARTOS ? doQuarto(k).chao[1] - 208 : 0
const ladoDesde = (l: Lado) => (l === 'oeste' ? PREDIO_DESDE : l in FRENTE ? FILEIRA_DESDE : ANEXO_DESDE)
/** Os lotes ainda à venda; os de trás, só depois do da frente. */
const slotsAVenda = () => LADOS.flatMap((lado) => diaAberto() < ladoDesde(lado) ? [] : lotesDe(lado).flatMap((slot) => (s.anexos[lado]?.some((a) => a.slots.includes(slot)) || (lado in FRENTE && !daFrente(lado, slot)) ? [] : [{ lado, slot, caixa: caixaSlot(lado, slot) }])))
/** As caixas das salas (com as paredes) sem repetir a parede que duas vizinhas dividem. */
const semSobra = () => salas.map(({ lado, caixa: [x0, y0, x1, y1] }): Caixa => [x0, y0, salas.some((o) => o.lado === lado && o.caixa[0] === x1 - 16) ? x1 - 16 : x1, salas.some((o) => lado === 'oeste' && o.lado === lado && o.caixa[1] === y1 - 16) ? y1 - 16 : y1])
/** A parede que fecha o lote da rua onde ele passa da ponta da taverna (ver tile): fica fora da caixa da sala, mas não é céu aberto. */
const fechos = () => salas.filter((c) => c.lado !== 'oeste' && !(c.lado in FRENTE) && c.caixa[0] < 160).map(({ lado, caixa: [x0, y0, , y1] }): Caixa => (emCima(lado) ? [x0, y1, 160, y1 + 32] : [x0, y0 - 16, 160, y0]))
/** A parede do fundo em x: onde o salão principal cresceu para cima, ela fica 112 px mais longe por fileira. É nela que vão as lanternas e a tabuleta. */
const fundoEm = (x: number) => (['#', 'p'].includes(tileDaPlanta(Math.floor(x / 16), 1)) ? 0 : tileDaPlanta(Math.floor(x / 16), -6) === '#' ? -112 : -224)
/** A caixa de cada terreno com folga para a copa e o tronco: fixa, para `construido` não criar listas (a chuva a chama milhares de vezes por quadro). */
const FOLGA_PLOT = PLOTS.map((k): Caixa => ((c) => [c[0] - 16, c[1], c[2] + 16, c[3] + 36])(caixaArea(k)))
/** Dentro de um prédio já comprado, ou em cima de um terreno novo da fazenda já comprado (com folga para a copa e o tronco), ou na parede que fecha a ala de baixo: ali não tem árvore, poça nem neve. */
const construido = (x: number, y: number) => foraAtivas.some((p) => frentesDeFora(p).some(([x0, y0, x1, y1]) => x > x0 - 16 && x < x1 + 16 && y > y0 - 8 && y < y1 + 32)) || !!salaEm(x, y) || (x < 160 && !!salaEm(x, y + 16)) || (x > 72 && x < 168 && portasRua().some((p) => !(p.y === 6 && p.n === 2) && y > p.y * 16 && y < (p.y + p.n) * 16 + 32)) || (x > -8 && x < 48 && salas.some(({ porta: p }) => p !== undefined && y > p * 16 + 4 && y < p * 16 + 48)) || (s.estrada && x > ESTRADA[0] - 36 && x < ESTRADA[1] + 26) || PLOTS.some((k) => k >= 15 && s.fazenda[k] && dentro([x, y], FOLGA_PLOT[k - PLOT_0]))
/** O que já está de pé: a taverna, as salas e a parede que fecha o lote da rua. */
const predios = (): Caixa[] => [[160, 0, MW, MH], ...salas.map((c) => c.caixa), ...fechos()]
/** Onde não nasce árvore: além do que já é construído, o pé logo abaixo ou ao lado de uma parede, que a copa (32x36) cobriria. */
const semArvore = (x: number, y: number) => construido(x, y) || predios().some(([x0, y0, x1, y1]) => x > x0 - 14 && x < x1 + 14 && y > y0 && y < y1 + 36)
const naEntrada = (y: number) => portasRua().some((p) => y >= p.y && y < p.y + p.n)
/** Tile do mundo, já com as obras do modo Walls. Obra que não combina mais com a planta (sala comprada, porta mudada) não vale. */
const tile = (x: number, y: number) => {
  const t = tileDaPlanta(x, y), obra = obras.get(`${x},${y}`)
  return obra === true && t === 'w' ? '#' : obra === false && t === '#' ? 'w' : t
}
const derrubada = (x: number, y: number) => obras.get(`${x},${y}`) === false && tileDaPlanta(x, y) === '#'
const erguida = (x: number, y: number) => obras.get(`${x},${y}`) === true && tileDaPlanta(x, y) === 'w'
/** Sala do prédio do oeste cuja parede de cima ocupava 2 linhas (os quartos, com o corredor no alto, já tinham uma). */
const paredeDupla = (c: Comodo) => c.lado === 'oeste' && c.chao[1] / 16 === c.tiles[1] + 2
/** A linha de cima dessa parede, onde há outra sala acima: agora é o chão dela. */
const sobraDeParede = (x: number, y: number) => salas.some((o) => paredeDupla(o) && y === o.tiles[1] && x > o.tiles[0] && x < o.tiles[2] && salas.some((c) => c.lado === 'oeste' && c.tiles[3] === y))
/** A parede do fundo que dá para fora tem um tile só, como as outras: a linha de cima dela é grama. */
const aparado = (x: number, y: number) => ((y === 0 && x >= 10 && x <= 29) || salas.some((o) => { const [a, b, c] = o.tiles; return (emCima(o.lado) || paredeDupla(o)) && y === b && x >= a && x <= c }))
  && tileInteiro(x, y) === '#' && tileInteiro(x, y - 1) === ','
/** Tile do mundo como a planta manda; `y` pode sair de 0..12 (cenário acima e abaixo da taverna). */
const tileDaPlanta = (x: number, y: number) => (aparado(x, y) ? ',' : tileInteiro(x, y))
const tileInteiro = (x: number, y: number) => {
  if (x < -ESQ / 16 || x >= LARGO / 16) return '#'
  if (sobraDeParede(x, y)) return 'w'
  if (foraAtivas.some((p) => (p.v ? x === p.x && (y === p.y || y === p.y + 1) : (x === p.x || x === p.x + 1) && y >= p.y && y < p.y + p.d))) return 'p'
  if (laterais.some((p) => x === SLOTS[p.b] && (y === p.y || y === p.y + 1))) return 'p'
  for (const { lado: l, uso, sala, tiles: [a, b, c, d], chao, porta } of salas) {
    if (l === 'oeste') {
      if (x >= c && x < 2 && y === porta) return 'p' // a porta e o caminho até a rua
      if (x >= a && x <= c && y >= b && y <= d) return x > a && x < c && y * 16 >= chao[1] && y < d ? 'w' : '#'
      continue
    }
    if (x >= a && x <= c && y >= b && y <= d) return x === a || x === c || (emCima(l) ? y < b + 2 : y === d) ? '#' : 'w'
    if (emCima(l) ? y === d + 1 || y === d + 2 : y === b - 1) { // a parede entre a sala e a taverna, ou a sala da frente
      if (uso === 'principal' && x > (l in FRENTE ? a : Math.max(a, 10)) && x < c) return 'w' // saiu inteira
      if (emCima(l) && y === d + 1 && x >= a && x <= c) return x === a || x === c ? '#' : 'w' // em cima, a parede com as portas é só a linha de baixo: a outra é chão da sala
      if (vaosDe(sala).some((k) => x === k || x === k + 1)) return 'p'
      if (!(l in FRENTE) && x >= a && x < 10) return '#' // o lote da rua passa da ponta da taverna: fecha a parede dele
    }
  }
  if (x < 2) {
    if (x >= -1 && casas.some((c) => c.porta === y)) return 'p' // porta da casa e caminho até a rua
    const casa = x >= -5 && x < 0 && casas.find((c) => y >= c.y && y < c.y + 6)
    if (casa) return x === -5 || x === -1 || y < casa.y + 2 || y === casa.y + 5 ? '#' : 'w'
  }
  if (x < 10) return (x >= 2 && x <= 4) || (x > 4 && naEntrada(y)) ? 'p' : ',' // calçada e grama
  if (x === 29 && s.portasFundos.some((k) => y === k || y === k + 1) && temFundos()) return 'p' // porta dos fundos: abre com o primeiro terreno comprado ou com a estrada
  if (s.estrada && x >= ESTRADA[0] / 16 && x < ESTRADA[1] / 16) return 'p' // a estrada da direita; dela até a porta dos fundos anda-se pela grama
  if (y < 0 || y > 12 || x >= 30) return ',' // grama em volta da taverna
  if (x === 10 && naEntrada(y)) return 'p' // soleira
  return y < 2 || y === 12 || x === 10 || x === 29 ? '#' : 'w'
}
/** Chão de pátio: cada terreno e, entre dois pátios vizinhos (lado a lado ou um embaixo do outro), o vão entre eles. */
let patio: Caixa[] = [] // refeito em pintaFundo, a cada compra
function pisosDePatio(): Caixa[] {
  const ehPatio = (x: number, y: number) => s.fazenda[areaEm(x, y)]?.uso === 'patio'
  return PLOTS.filter((k) => s.fazenda[k]?.uso === 'patio').flatMap((k) => {
    const [x0, y0, x1, y1] = caixaArea(k), lado = ehPatio(x1 + 12, y0 + 4), baixo = ehPatio(x0 + 4, y1 + 12), caixas: Caixa[] = [[x0, y0, x1, y1]]
    if (lado) caixas.push([x1, y0, x1 + 8, y1])
    if (baixo) caixas.push([x0, y1, x1, y1 + 8])
    if (lado && baixo && ehPatio(x1 + 12, y1 + 12)) caixas.push([x1, y1, x1 + 8, y1 + 8]) // o miolo dos quatro
    return caixas
  })
}
/** Chão para móveis fora do salão: pátio ou sala vazia. */
const noPatio = (x: number, y: number) => patio.some(([x0, y0, x1, y1]) => x >= x0 && x < x1 && y >= y0 && y < y1) || !!salaoEm(x, y)
/** O ponto no chão liberado mais perto. */
const pisa = (p: Ponto): Ponto => { if (salaoEm(...p)) return p; const c = areaEm(...p) < 0 && salaoEm(p[0], p[1] - 12); return c ? [p[0], c.chao[3] - 4] : pisavel(p, s.areas) }
/** Uma cor mais escura (f < 1) ou mais clara (f > 1): dobra da cortina, borda da manta. */
const tom = (cor: string, f: number) => '#' + [1, 3, 5].map((i) => Math.min(255, Math.round(parseInt(cor.slice(i, i + 2), 16) * f)).toString(16).padStart(2, '0')).join('')
/** O piso escolhido; o Carpet segue a cor dos tapetes. */
const pisoAtual = (): Material => { const m = PISOS[s.piso], c = CORES[s.corTapete]?.cor; return c && m.tile === 'r' ? { ...m, cores: { '#ba3e3d': c, '#8c2430': tom(c, 0.7) } } : m }
const fundo = Object.assign(document.createElement('canvas'), { width: TOTAL, height: ALTO }) // começa em x = -ESQ, y = -FORA
/** O que se pisa fora do salão, conforme o que foi comprado. */
const POSTES: Ponto[] = [[92, 70], [92, 170], [92, -30], [92, 270], [92, -130], [92, 370], [92, -230]] // lampiões da rua
/** As linhas onde há (ou cabe) parede, entre salas e zonas, cortadas em paredes inteiras; `pontos`: onde elas se encontram. As das salas vêm antes: são as mais compridas. */
function paredesDoMapa(): { paredes: Trecho[]; pontos: Ponto[] } {
  const linhas: Ponto[][][] = [], pontos: Ponto[] = []
  const faixa = (de: number, ate: number) => Array.from({ length: ate - de + 1 }, (_, i) => de + i)
  const deitada = (x0: number, x1: number, ...ys: number[]) => linhas.push(faixa(x0, x1).map((x) => ys.map((y): Ponto => [x, y])))
  const empe = (x: number, y0: number, y1: number) => linhas.push(faixa(y0, y1).map((y): Ponto[] => [[x, y]]))
  const cantos = (xs: number[], ys: number[]) => xs.forEach((x) => ys.forEach((y) => pontos.push([x, y])))
  for (const comodo of salas) {
    const { lado, sala, tiles: [a, b, c, d] } = comodo
    if (lado === 'oeste') {
      const alto = paredeDupla(comodo) ? b + 1 : b // a parede de cima ficou só na linha de baixo das duas
      deitada(a + 1, c - 1, alto)
      if (!sobraDeParede(a + 1, d)) deitada(a + 1, c - 1, d) // a de baixo é a de cima da próxima
      empe(a, alto + 1, d - 1), empe(c, alto + 1, d - 1), cantos([a, c], [b, alto, d])
      continue
    }
    for (const k of sala.slots) {
      const x0 = SLOTS[k], x1 = SLOTS[k + 1], cima = emCima(lado)
      if (cima) deitada(x0 + 1, x1 - 1, b, b + 1), deitada(x0 + 1, x1 - 1, d + 2)
      else deitada(x0 + 1, x1 - 1, b - 1), deitada(x0 + 1, x1 - 1, d)
      for (const x of [x0, x1]) empe(x, cima ? b + 2 : b, cima ? d + 1 : d - 1)
      cantos([x0, x1], cima ? [b, b + 1, d + 2] : [b - 1, d])
    }
  }
  // a taverna: as quatro paredes, e por dentro as linhas que continuam as dos lotes, mais uma no meio
  for (const [x0, x1] of [[11, 13], [15, 20], [22, 28]]) deitada(x0, x1, 0, 1), deitada(x0, x1, 7), deitada(x0, x1, 12)
  for (const x of [10, 29]) empe(x, 2, 11)
  for (const x of [14, 21]) empe(x, 2, 6), empe(x, 8, 11)
  cantos([10, 14, 21, 29], [0, 1, 12]), cantos([14, 21], [7])
  return { paredes: trechos(linhas, tileDaPlanta), pontos }
}
/** A sala que tem o lote k nesse lado. */
const salaDoLote = (l: Lado, k: number) => salas.find((c) => c.lado === l && c.sala.slots.includes(k))
/** A parede `b` divide duas salas em que se anda? Só nelas há porta de lado. */
const divide = (l: Lado, b: number) => { const a = salaDoLote(l, b - 1), d = salaDoLote(l, b); return !!a && !!d && a !== d }
/** As portas de lado que valem hoje (as de uma parede que sumiu esperam ela voltar). Refeito em refazMapa. */
let laterais: Passagem[] = []
/** O vão de uma porta de lado, em pixels. */
const vaoLateral = ({ b, y }: Passagem): Caixa => [SLOTS[b] * 16, y * 16, SLOTS[b] * 16 + 16, y * 16 + 32]
const frentesLaterais = (p: Passagem): Caixa[] => { const [x0, y0, x1, y1] = vaoLateral(p); return [[x0 - 12, y0, x0, y1], [x1, y0, x1 + 12, y1]] }
/** As portas de fora que valem hoje (uma sala construída ali as engole). Refeito em refazMapa. */
let foraAtivas: (PortaFora & { d: number })[] = []
const vaoDeFora = ({ x, y, v, d }: PortaFora & { d: number }): Caixa => [x * 16, y * 16, (x + (v ? 1 : 2)) * 16, (y + (v ? 2 : d)) * 16]
/** O chão dos dois lados de uma porta de fora. */
const frentesDeFora = (p: PortaFora & { d: number }): Caixa[] => { const [x0, y0, x1, y1] = vaoDeFora(p); return p.v ? [[x0 - 12, y0, x0, y1], [x1, y0, x1 + 12, y1]] : [[x0, y0 - 12, x1, y0], [x0, y1, x1, y1 + 12]] }
/** Cabe uma porta ali: parede com chão liberado de um lado, chão ou o lado de fora do outro e um tile de parede de cada ponta. Devolve a grossura da parede. */
function grossura({ x, y, v }: PortaFora): number | undefined {
  const centro = (i: number, j: number): Ponto => [i * 16 + 8, j * 16 + 8]
  const chao = (i: number, j: number) => tile(i, j) === 'w' && (!!salaEm(...centro(i, j)) || derrubada(i, j) || aberta(...centro(i, j)))
  const fora = (i: number, j: number) => i >= 2 && (aparado(i, j) || (!(i >= 10 && i <= 29 && j >= 0 && j <= 12) && !salaEm(...centro(i, j)))) && [',', 'p'].includes(tile(i, j)) && (areaEm(...centro(i, j)) < 0 || aberta(...centro(i, j)))
  const liga = (a: [number, number][], b: [number, number][]) => { const de = (c: [number, number]) => chao(...c), la = (c: [number, number]) => fora(...c); return (a.every(de) && (b.every(de) || b.every(la))) || (a.every(la) && b.every(de)) } // chão dos dois lados, ou de um lado e a rua do outro
  if (v) {
    if (x === 10 && y >= 1 && y <= 11) return // a parede da rua é das portas da rua
    if (x === 29 && y >= 1 && y <= 11 && temFundos()) return // e esta, das dos fundos
    return [-1, 0, 1, 2].every((j) => tile(x, y + j) === '#') && liga([[x - 1, y], [x - 1, y + 1]], [[x + 1, y], [x + 1, y + 1]]) ? 1 : undefined
  }
  return [1, 2].find((d) => Array.from({ length: d }, (_, k) => k).every((k) => [-1, 0, 1, 2].every((i) => tile(x + i, y + k) === '#')) && liga([[x, y - 1], [x + 1, y - 1]], [[x, y + d], [x + 1, y + d]]))
}
/** Os ícones de porta nova, guardados até o mapa mudar: varrer as paredes de fora a cada quadro pesaria. */
let lugares: { w: Vago; x: number; y: number }[] | undefined
/** Os tiles a que se chega a partir do salão, passando pelas portas que há. Refeito em refazMapa. */
let alcancados: Set<string> | undefined
/** Chão a que nenhuma porta leva: ninguém vai lá, e o que está lá fica de fora. */
function isolado([x, y]: Ponto) {
  const i = Math.floor(x / 16), j = Math.floor(y / 16)
  return !!alcancados && chaoDeObra(i, j) && !alcancados.has(`${i},${j}`)
}
function refazAlcance() {
  const fila: [number, number][] = []
  alcancados = new Set()
  // como em `rota`: com porta de fora aberta, não se atravessa uma sala de produção ou de quartos
  const vedado = (i: number, j: number) => { const p: Ponto = [i * 16 + 8, j * 16 + 8]; return !!foraAtivas.length && !!salaEm(...p) && !salaoEm(...p) && tile(i, j) !== 'p' }
  const visita = (i: number, j: number) => { if (chaoDeObra(i, j) && !vedado(i, j) && !alcancados!.has(`${i},${j}`)) alcancados!.add(`${i},${j}`), fila.push([i, j]) }
  for (let i = 11; i <= 28; i++) for (let j = 2; j <= 11; j++) visita(i, j)
  for (let k = 0; k < fila.length; k++) { const [i, j] = fila[k]; visita(i + 1, j), visita(i - 1, j), visita(i, j + 1), visita(i, j - 1) }
}
function refazMapa() {
  lugares = undefined
  salas = LADOS.flatMap((l) => comodos(l, s.anexos[l]))
  // no prédio do oeste a parede entre duas salas vazias ou oficinas tinha 2 tiles: agora tem 1, e a linha de cima é chão da sala de cima
  for (const c of salas) if (c.lado === 'oeste' && ehSalao(c) && salas.some((o) => paredeDupla(o) && o.tiles[1] === c.tiles[3])) c.chao[3] += 16
  laterais = s.passagens.filter((p) => divide(p.lado, p.b))
  obras = new Map(s.paredes.map(([x, y, erguida]) => [`${x},${y}`, erguida]))
  s.portasFora = s.portasFora.map((p) => (!p.v && aparado(p.x, p.y) ? { ...p, y: p.y + 1 } : p)) // porta aberta quando a parede do fundo tinha 2 tiles: desce junto com ela
  const portasDeFora = () => ((foraAtivas = []), (foraAtivas = s.portasFora.flatMap((p) => { const d = grossura(p); return d ? [{ ...p, d }] : [] })))
  portasDeFora()
  // paredes sempre inteiras: derrubar pode desligar uma porta de fora, que volta a ser parede e cai junto, por isso duas voltas
  for (let volta = 0; volta < 2 && s.paredes.length; volta++) {
    const { paredes, pontos } = paredesDoMapa(), { obras: certas, devolve } = acertaObras(s.paredes, paredes, pontos, tileDaPlanta)
    s.paredes = certas
    s.ouro += devolve
    obras = new Map(certas.map(([x, y, erguida]) => [`${x},${y}`, erguida]))
    portasDeFora()
  }
  patio = pisosDePatio()
  POSTES[1][1] = [170, 196, 140, 220].find((y) => portasRua().every((p) => y < p.y * 16 - 4 || y > (p.y + p.n) * 16 + 8)) ?? 220 // o lampião sai do caminho das portas
  const entra = portasRua().find((p) => p.modo !== 'out')
  if (entra) PORTA[1] = entra.y * 16 + 16, QUADRO[1] = entra.y * 16 - 6
  casas = CASAS.filter((_, k) => !s.anexos.oeste?.some((a) => a.slots.includes(k - 1)))
  refazAlcance()
}
/** O tile é parte de uma parede da taverna ou de um anexo? Um 'p' ali é o vão de uma porta, não a calçada. */
const naParede = (x: number, y: number) => (x >= 10 && x <= 29 && y >= 0 && y <= 12) || salas.some(({ lado, porta, tiles: [a, b, c, d] }) => (lado === 'oeste' ? x === c && y === porta : x >= a && x <= c && y >= b - 1 && y <= d + 2))
/** Parede em pé da taverna ou de um anexo ocupa só meia largura do tile, do lado de fora (entre dois pisos, o mais longe do meio do salão). -1: a metade esquerda; 1: a direita. */
function meia(x: number, y: number): -1 | 1 | undefined {
  const k = (i: number, j: number) => { const v = tile(i, j); return v === 'p' && naParede(i, j) ? 'w' : v }
  const noOesteDe = salas.some(({ lado, tiles: [a, b, c, d] }) => lado === 'oeste' && x >= a && x <= c && y >= b && y <= d)
  if (!(naParede(x, y) || noOesteDe) || k(x, y) !== '#' || (k(x, y - 1) !== '#' && k(x, y + 1) !== '#')) return
  const e = k(x - 1, y), d = k(x + 1, y)
  if (e === '#' || d === '#') return // cantos e encontros com paredes deitadas seguem cheios
  if (e === 'w' && d === 'w') return x <= 19 ? -1 : 1
  return d === 'w' ? -1 : e === 'w' ? 1 : undefined
}
function pintaFundo() {
  refazMapa()
  meiasAcesas = []
  const mapa = Array.from({ length: ALTO / 16 }, (_, y) => Array.from({ length: TOTAL / 16 }, (_, x) => { const tx = x - ESQ / 16, ty = y - FORA / 16, t = tile(tx, ty); return t === 'p' && naParede(tx, ty) ? 'w' : t })) // todo vão numa parede tem o piso da taverna; pedra só no chão de fora
  const c = fundo.getContext('2d')!, pinta = (cor: string, x: number, y: number, w: number, h: number) => ((c.fillStyle = cor), c.fillRect(x, y, w, h))
  const semSombra = mapa.map((linha, y) => linha.map((t, x) => (meia(x - ESQ / 16, y - FORA / 16) ? 'w' : t))) // a parede encolhida não faz sombra no chão que deixou, tile abaixo de tile
  mapa.forEach((linha, y) => linha.forEach((t, x) => {
    const tx = x - ESQ / 16, ty = y - FORA / 16, dentro = (tx >= 10 && tx <= 29 && ty >= 0 && ty <= 12) || salas.some(({ lado, tiles: [a, b, c, d] }) => { const f = lado === 'oeste' ? 0 : 1; return tx >= a && tx <= c && ty >= b - f && ty <= d + f }) // só a taverna (e os anexos dela) troca de material, as casas não
    const mat = dentro && t === 'w' ? pisoAtual() : dentro && t === '#' ? PAREDES[s.parede] : undefined
    const sobre = t !== '#' ? meia(tx, ty - 1) : undefined // embaixo da ponta de uma meia parede a sombra tem a largura dela, não a do tile
    piso(mat ? pincel(mat, pinta) : c, mat?.tile ?? t, x, y, sobre ? semSombra : mapa)
    if (sobre) pinta('#2e1f1c50', x * 16 + (sobre < 0 ? 0 : 8), y * 16, 8, 3)
    const lado = meia(tx, ty)
    const desce = meia(tx, ty + 1)
    if (!lado && desce && (tile(tx - 1, ty) === '#' || tile(tx + 1, ty) === '#')) { // encontro em T ou +: a parede deitada segue inteira e só a meia parede desce por ela
      const px = x * 16 + (desce < 0 ? 0 : 8), py = y * 16, meio = c.getImageData(px, py, 8, 16)
      piso(mat ? pincel(mat, pinta) : c, mat?.tile ?? t, x, y, semSombra)
      c.putImageData(meio, px, py)
      pinta('#2c1e1b', desce < 0 ? px + 7 : px, py + 4, 1, 12)
    }
    if (!lado) return
    // a parede encolhe para 8 px do lado de fora; o resto do tile vira piso
    const px = x * 16, py = y * 16, parede = c.getImageData(lado < 0 ? px : px + 8, py, 8, 16), chao = pisoAtual()
    piso(pincel(chao, pinta), chao.tile ?? 'w', x, y, semSombra)
    c.putImageData(parede, lado < 0 ? px : px + 8, py)
    pinta('#2c1e1b', lado < 0 ? px + 7 : px + 8, py, 1, 16)
    const chaoX = tx * 16 + (lado < 0 ? 8 : 0), vizinho: Ponto = [(tx - lado) * 16 + 8, ty * 16 + 8]
    // qualquer anexo tem penumbra, não só o salão: a mesma conta de `iluminadas`
    if (!(aberta(...vizinho) || derrubada(tx - lado, ty) || sobraDeParede(tx - lado, ty) || salas.some(({ chao: q, vao }) => [q, vao].some((r) => r && vizinho[0] >= r[0] && vizinho[0] < r[2] && vizinho[1] >= r[1] && vizinho[1] < r[3])))) return
    meiasAcesas.push([chaoX, ty * 16, chaoX + 8, ty * 16 + 16])
    // o canto da parede do fundo, logo acima: sem isto a face dele fica sem a penumbra, mais clara que o resto
    if (tile(tx, ty - 1) === '#' && !meia(tx, ty - 1)) meiasAcesas.push([chaoX, ty * 16 - 12, chaoX + 8, ty * 16])
  }))
  // a linha que a parede dupla deixou nas salas que não esticam o chão (o salão estica, em refazMapa) também tem penumbra
  for (const c of salas) if (c.lado === 'oeste' && !ehSalao(c) && sobraDeParede(c.tiles[0] + 1, c.tiles[3])) meiasAcesas.push([c.chao[0], c.tiles[3] * 16, c.chao[2], c.tiles[3] * 16 + 16])
  // pátios: o mesmo piso da taverna, recortado nos terrenos; vizinhos viram um só, sem borda no meio
  const caixas = patio.map((cx) => cx.map((v, i) => v + (i % 2 ? FORA : ESQ))), mat = pisoAtual()
  c.fillStyle = '#2c1e1b'
  for (const [x0, y0, x1, y1] of caixas) c.fillRect(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2)
  for (const [x0, y0, x1, y1] of caixas) {
    c.save()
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

const GRADES: Record<Exclude<Tipo, 'decor'>, Grid> = { mesa: MESA_G, cadeira: CADEIRA_G, balcao: BALCAO_G, tapete: tapeteG(), forno: props.N, barril: props.B, alquimia: props['>'], fornalha: FORNALHA_G, cervejaria: CERVEJARIA_G, lareira: LAREIRA_G, rede: REDE_G, dardos: DARDOS_G, pote: POTES_G[0], deposito: DEPOSITO_G, palco: PALCO_G.magia }
/** Móveis de madeira na madeira escolhida (mesas, cadeiras, balcões, bares e palcos). */
const vestidos = new Map<Grid, Grid[]>()
function naMadeira(g: Grid, k = s.madeira) {
  if (!k) return g
  const v = vestidos.get(g) ?? vestidos.set(g, []).get(g)!
  return (v[k] ??= g.map((l) => l.map((c) => (c && MADEIRAS[k].cores[c]) ?? c)))
}
const gradeDe = (p: Peca) => (['mesa', 'cadeira', 'balcao', 'palco', 'rede', 'dardos', 'deposito'].includes(p.tipo) ? naMadeira(gradeBase(p)) : gradeBase(p))
/** Cortina dos palcos na cor escolhida em Customize; undefined: cada palco fica com a sua. */
const cortina = () => { const c = CORES[s.corPalco]?.cor; return c ? { c, C: tom(c, 0.6), e: '#f8f0d7' } : undefined }
const pintados = new Map<string, Grid>()
const palcoPintado = (k: Palco): Grid => { const id = `${k}${s.corPalco}`; return pintados.get(id) ?? pintados.set(id, palcoG(k, cortina())).get(id)! }
const cordasPintadas = (): Grid => { const id = `cordas${s.corPalco}`; return naMadeira(pintados.get(id) ?? pintados.set(id, arenaG(true, cortina())).get(id)!) }
const gradeTapete = (): Grid => { const c = CORES[s.corTapete]?.cor, id = `tapete${s.corTapete}`; return pintados.get(id) ?? pintados.set(id, c ? tapeteG(c, tom(c, 0.6), tom(c, 0.87), tom(c, 1.3)) : tapeteG()).get(id)! }
const SEM_DESENHO: Grid = [[null]]
const gradeBase = (p: Peca): Grid => (p.tipo === 'tapete' ? gradeTapete() : p.k === 'vaga' ? SEM_DESENHO : p.k === 'triplo' ? BALCAO_TRIPLO_G : p.tipo === 'cadeira' && p.k === 'banco' ? BANCO_G : p.k === 'leitura' ? LEITURA_G : p.tipo === 'decor' ? props[p.k!] : p.tipo === 'palco' ? palcoPintado(p.k as Palco) : p.k === 'conjunto' ? CONJUNTO_G : p.k === 'toalha' ? MESA_ARREDONDADA_G : p.tipo === 'mesa' && p.k === 'redonda' ? MESA_REDONDA_G : p.tipo === 'mesa' && p.k === 'apostas' ? APOSTAS_G : p.tipo === 'mesa' && p.k === 'longa' ? MESA_LONGA_G : p.tipo === 'mesa' && p.k === 'canto' ? cantoG(temBar(p, p.espelho ? 16 : -16)) : p.tipo === 'mesa' && p.k === 'bar' ? barG(temBar(p, -16), temBar(p, 16)) : p.tipo === 'balcao' && s.pecas.some((o) => o.tipo === 'balcao' && o.y === p.y && o.x === p.x + 16) ? BALCAO_EMENDADO_G : GRADES[p.tipo]) // balcões colados: uma linha só entre eles
/** Outro bar colado deste lado (mesma altura, 16 px ao lado), ou um canto de bar com o lado aberto virado para cá. */
const temBar = (p: Peca, dx: number) => s.pecas.some((o) => (o.k === 'bar' || (o.k === 'canto' && !!o.espelho === dx < 0)) && o.y === p.y && o.x === p.x + dx)
/** Balcão de bar: uma mesa fina que não recebe cadeira por trás. O canto também conta. */
const ehBar = (i: number) => s.pecas[i].tipo === 'mesa' && (s.pecas[i].k === 'bar' || s.pecas[i].k === 'canto')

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
/** Ponto de base de um desenho ancorado em `y`: a linha logo abaixo do último pixel pintado, onde ele toca o chão. */
const pisoDe = (g: Grid, y: number) => y + contorno(g)[3]
/** Ponto de base de uma peça. As vagas do balcão triplo não têm desenho: valem a do balcão. */
function baseDe(i: number): number {
  return s.pecas[i].k === 'vaga' ? baseDe(i - (s.pecas[i - 1].k === 'vaga' ? 2 : 1)) : pisoDe(gradeDe(s.pecas[i]), s.pecas[i].y)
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
function dentro([x, y]: Ponto, c: Caixa) { return x >= c[0] && x <= c[2] && y >= c[1] && y <= c[3] }
/** Peça que não ocupa chão: tapete (anda-se por cima) e as 2 vagas extras do balcão triplo (o corpo é o da peça principal). */
const rasa = (p: Peca) => p.tipo === 'tapete' || p.k === 'vaga'
/** O balcão triplo é uma peça com 2 balcões invisíveis logo depois dela na lista: cada um guarda um prato, como qualquer balcão. */
const VAGAS_TRIPLO = [0, -10, 10]
const partesDe = (i: number) => (s.pecas[i].k === 'triplo' ? VAGAS_TRIPLO.map((_, n) => i + n) : [i])
/** As vagas acompanham o balcão triplo para onde ele for. */
const alinhaVagas = () => s.pecas.forEach((p, i) => { if (p.k === 'triplo') for (const n of [1, 2]) if (s.pecas[i + n]?.k === 'vaga') (s.pecas[i + n].x = p.x + VAGAS_TRIPLO[n]), (s.pecas[i + n].y = p.y) })
/** Onde se clica para mexer no prato deste balcão: no triplo, só o terço dele. */
const caixaBalcao = (b: number): Caixa => { const p = s.pecas[b]; return p.k ? [p.x - 5, p.y - 16, p.x + 5, p.y] : caixaDe(b) }

// ---------------------------------------------------------------- estado vivo de cada peça (mesmo índice de s.pecas)
type Cliente = {
  quem: Anao; traje: number; rede?: Peca; dardos?: Peca; deitado?: boolean; x: number; y: number; rota: Ponto[]; estado: 'indo' | 'buscando' | 'levando' | 'esperando' | 'comendo' | 'dormindo' | 'brigando' | 'assistindo' | 'fila' | 'subindo' | 'quarto' | 'saindo' // subindo: a caminho do quarto
  t: number; espera: number; cadeira: number; publico: Publico; publicoMisturado?: boolean; humor: Expressao; prato?: Receita; pedido?: Receita; quer?: Receita; balcao?: number; pacienciaGasta?: number; sujeiraMax?: number; opcoes?: number; variedade?: number; reto?: boolean; grupo?: Cliente[]; olhou?: boolean; sozinho?: boolean; rastro?: Ponto[]; solto?: boolean; pegaGorjeta?: boolean; banco?: number; sono?: number; brigas?: number; outroPrato?: boolean // sono: gorjeta que deixa ao acordar; brigas: quantas viu sem ninguém separar // olhou: já contou a lotação na porta; pegaGorjeta: senta onde há gorjeta e leva; banco: cadeira sem mesa onde espera; grupo: os que chegaram juntos (a mesma lista em todos); pedido: só VIP; quer: qual favorito o comum veio buscar; opcoes: mais favoritos que viu juntos no balcão
  furia?: number; furiaT?: number // orc expulso: quantos móveis ainda vai quebrar
  quarto?: number // quarto reservado no anexo de baixo
  palco?: LugarPalco; vendo?: { l: LugarPalco; em: Ponto }; pagouShow?: boolean; viu?: number; curiosidade?: number; incomodo?: boolean // palco: veio só pelo show; incomodo: não gostou de quem viu no salão
  anuncia?: () => void // grito de chegada (grupo, VIP), dado só quando entra na taverna; no grupo fica com o primeiro
  rodada?: number; comeu?: Receita; guardada?: number; porcoes?: number; lama?: number; marcas?: number; emote?: Emote; emoteT?: number; vaga?: Ponto // posição reservada enquanto espera
}
type Prato = { receita: Receita; porcoes: number }
type Emote = 'amor' | 'joinha' | 'meh' | 'ruim' | 'bravo' | 'lotado' | 'espera' | 'sozinho'
type Resto = { louca: Grid | null; gorjeta: number; vip: boolean; limpar: boolean; leve?: boolean } // leve: louça no lugar da gorjeta (outras regras da casa), que o próximo cliente pode afastar
type Vivo = { receita?: Receita; espera?: Receita; t: number; prato: Prato | null; guardado?: Prato; // prato: no balcão, para os fregueses; guardado: no estoque, que eles não alcançam
  cliente?: Cliente; resto?: Resto }
const novoVivo = (): Vivo => ({ t: 0, prato: null })
const vivo: Vivo[] = s.pecas.map(novoVivo)
// comida nos balcões e nos estoques ao abrir o dia: taverna nova abre com 5 cervejas; senão, o que sobrou do dia anterior
for (const [i, id, porcoes] of novo ? [[0, 'cerveja', 5] as const] : s.balcao) {
  const receita = [...RECEITAS, ...ESPECIAIS, ...DOS_ANEXOS].find((r) => r.id === id)
  if (receita && vivo[i]) vivo[i][s.pecas[i].tipo === 'deposito' ? 'guardado' : 'prato'] = { receita, porcoes }
}
for (const [i, id, t] of novo ? [] : s.sobras.fogo) { const receita = RECEITAS.find((r) => r.id === id); if (receita && vivo[i]) vivo[i].receita = receita, vivo[i].t = t }
for (const [i, louca, gorjeta, vip, leve] of novo ? [] : s.sobras.mesas) if (vivo[i]) vivo[i].resto = { louca: [null, COPO_VAZIO, PRATO_VAZIO][louca] ?? null, gorjeta, vip, leve, limpar: false }
const indices = (tipo: Tipo) => s.pecas.flatMap((p, i) => (p.tipo === tipo && !isolado([p.x, p.y - 4]) ? [i] : []))

/** A cadeira pode estar em qualquer lado da mesa. */
/** Banco de beber: senta sem mesa, só quem pediu bebida. */
const ehBanco = (i: number) => s.pecas[i]?.tipo === 'cadeira' && s.pecas[i].k === 'banco'
/** Poltrona de leitura: também sem mesa, só para quem veio ficar sozinho. */
const ehLeitura = (i: number) => s.pecas[i]?.tipo === 'cadeira' && s.pecas[i].k === 'leitura'
/** Assento que funciona sem mesa: banco de beber ou poltrona de leitura. */
const semMesa = (p: Peca) => p.tipo === 'cadeira' && (p.k === 'banco' || p.k === 'leitura')
/** A mesa de cada cadeira, guardada só durante um desenho: ali nenhuma peça se mexe. */
let mesasDoQuadro: Map<number, number> | undefined
/** Especial da barraca ou produto de anexo: não se compra na loja, nem se repõe. */
const semReposicao = (id: string) => [...ESPECIAIS, ...DOS_ANEXOS].some((e) => e.id === id)
const ehBebida = (r?: Receita) => r?.onde === 'barril'
function mesaDa(ci: number) {
  const guardada = mesasDoQuadro?.get(ci)
  if (guardada !== undefined) return guardada
  const c = s.pecas[ci]
  if (semMesa(c)) return -1
  let melhor = -1, distancia = Infinity
  for (let i = 0; i < s.pecas.length; i++) { // sem indices(): roda centenas de vezes por quadro, não pode criar listas
    const m = s.pecas[i]
    if (m.tipo !== 'mesa') continue
    const d = encosta(m, c)
    if (d < distancia) melhor = i, distancia = d
  }
  mesasDoQuadro?.set(ci, melhor)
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
/** As mesas encostadas nesta, contando com ela. A comprida entra com os dois tampos (2i e 2i+1), sempre ligados. */
const grupoMesa = (mi: number) => [...new Set(mesasConectadas(indices('mesa').flatMap((i) => tampos(s.pecas[i]).map(([x, y], n) => ({ id: 2 * i + n, x, y }))), 2 * mi).map((id) => id >> 1))]
const assentos = (bebe = false, sozinho = false) => indices('cadeira').filter((i) => !s.pecas[i].quebrado && (ehBanco(i) ? bebe : ehLeitura(i) ? sozinho : mesaDa(i) >= 0 && !s.pecas[mesaDa(i)].quebrado))
/** Cadeira de uma mesa de apostas: só para quem bebe álcool. */
const ehAposta = (ci: number) => s.pecas[mesaDa(ci)]?.k === 'apostas'
function pratoEm(ci: number): Ponto {
  const c = s.pecas[ci], mi = mesaDa(ci)
  if (mi < 0) return [c.x, c.y - 5] // sem mesa: no assento
  const p = s.pecas[mi]
  if (p.k === 'canto' && Math.abs(c.x - p.x) >= 12) return [p.x + (p.espelho ? -3 : 3), c.y - 5] // do lado de fora: em cima do braço
  const [x, y] = tampos(p).reduce((a, b) => (Math.abs(b[0] - c.x) < Math.abs(a[0] - c.x) ? b : a)), m = { x, y } // na comprida, a metade mais perto
  const dx = c.x - m.x, dy = c.y - (m.y + 4)
  return Math.abs(dx) >= Math.abs(dy) ? [m.x + Math.sign(dx) * 5, m.y - 10] : [m.x, m.y - 10 + Math.sign(dy) * 5]
}

const clientes: Cliente[] = []
const sujeira: Ponto[] = s.manchas
const pegadas: Ponto[] = [] // lama da chuva, entra com os anões
const idade = new WeakMap<Ponto, number>() // há quantos segundos cada mancha ou pegada está no chão
let incomoda = 0 // quantas já passaram de SUJEIRA_TOLERA: só essas pesam na nota
const textos: { txt: string; x: number; y: number; t: number; cor: string }[] = []
type Limpeza = { tipo: 'mesa'; cadeira: number } | { tipo: 'mancha'; ponto: Ponto } | { tipo: 'pegada'; ponto: Ponto } | { tipo: 'alquimia'; peca: number } | { tipo: 'goblin'; quem: Ajudante } | { tipo: 'briga'; briga: Briga } | { tipo: 'acorda'; quem: Cliente } | { tipo: 'horta'; k: number } | { tipo: 'maca'; k: number } | { tipo: 'pote'; pote: Peca } | { tipo: 'anexo'; sala: Comodo }
/** Dois fregueses brigando dentro da nuvem. `mesa`: a mesa de apostas, quando a briga saiu do jogo. */
type Briga = { a: Cliente; b: Cliente; antes: [Cliente['estado'], Cliente['estado']]; t: number; x: number; y: number; mesa?: Peca }
const brigas: Briga[] = []
const henridu = { x: 310, y: 62, // começa no canto dele, ao lado do balcão
  rota: [] as Ponto[], tarefa: undefined as Limpeza | undefined, mistura: 0 }
/** Do dia ALQUIMIA_DESDE: a bebida só sai da mesa de alquimia (nem loja, nem barril). */
const assentosQuentes = () => s.pecas.filter((p) => p.tipo === 'cadeira' && aquecido(p, s.pecas)).length
const temLareira = () => s.pecas.some((p) => p.tipo === 'lareira')
const soAlquimia = (r: Receita) => (daAlquimia(r) && diaAberto() >= ALQUIMIA_DESDE) || !!r.fornalha // bebida da alquimia e prato da fornalha: não se compram prontos
/** Estações com preparo: alguém (Henridu ou o cozinheiro) vai até lá antes de começar a contar. */
const comPreparo = (i: number) => ['alquimia', 'fornalha', 'cervejaria'].includes(s.pecas[i]?.tipo)
/** Preço da comida pronta. */
const precoLoja = (r: Receita) => precoPronto(r)
/** Ingredientes e porções de um lote nesta estação: a cervejaria faz mais de uma receita por vez. */
const lotesEm = (tipo: string) => (tipo === 'cervejaria' ? LOTE_CERVEJARIA : 1)
const custoEm = (tipo: string, r: Receita) => custoCom(r, s.insumos, lotesEm(tipo))
/** Paga um preparo: o ouro (menor com a própria matéria-prima) e o que sai da despensa. */
const pagaPreparo = (tipo: string, r: Receita) => { gasta(custoEm(tipo, r)); s.insumos = gastaInsumos(r, s.insumos, lotesEm(tipo)) }
const cabeNaDespensa = (k: Insumo) => Math.max(0, capacidadeDespensa(indices('deposito').length) - (s.insumos[k] ?? 0))
const despensaTxt = () => (Object.keys(INSUMOS) as Insumo[]).filter((k) => s.insumos[k]).map((k) => `${s.insumos[k]} ${INSUMOS[k]}`).join(' · ')
/** Matéria-prima da receita, para o cartão: "4 Barley". */
const usaTxt = (r: Receita, lotes = 1) => Object.entries(r.usa ?? {}).map(([k, n]) => `${n * lotes} ${INSUMOS[k as Insumo]}`).join(', ')
const rende = (i: number) => vivo[i].receita!.porcoes * lotesEm(s.pecas[i].tipo)
const temCozinheiro = () => ajudantes.some((a) => a.funcao === 'cozinha')
const limpezas: Limpeza[] = []
let relogio = s.dia === 1 && !s.avancado ? DIA / 2 : 0, chegada = 4.5, // o dia 1 (tutorial) já abre no meio do dia, às 15h
  fimDoDia = false, arrumando = false, fechada = false, vazia = 0 // fechada: a placa da porta; vazia: há quantos segundos não sobra cliente depois disso
/** Entra gente: ainda é dia e a placa está em Open. */
const aberto = () => relogio < DIA && !fechada
const novoHoje = () => ({ servidos: 0, bravos: 0, vendas: 0, gorjetas: 0, custos: 0, vips: 0, chegaram: 0, fomeu: 0, caiu: 0, bons: [] as string[], exp: 0, avaliados: 0, barraca: false, brigas: 0, caros: 0, festa: '', devidos: {} as Record<string, number>, taxas: { food: { n: 0, g: 0 }, alcool: { n: 0, g: 0 }, show: { n: 0, g: 0 } } as Record<Margem, { n: number; g: number }> }) // festa: id da que está acontecendo; caros: quem não veio pelo preço; taxas: vendas e ouro de cada margem
let hoje = novoHoje()
/** Quantos topam o preço de hoje, em relação ao preço normal. */
const topam = (m: Margem, quem?: Anao) => procura(s.margens[m], s.picos[m] * (BOLSO[quem?.raca ?? ''] ?? 1))
/** Sem gorjeta para pagar, mais gente se anima a vir. */
const movimento = () => (s.regraGorjeta === 'sem' ? SEM_GORJETA : 1)
/** Cobra com a margem de hoje e anota para a aba Taxes. O preço quebrado vira 1g a mais de vez em quando: na média, sai exato. */
function fatura(m: Margem, preco: number, n = 1) {
  const v = Math.floor(preco * (1 + s.margens[m] / 100) + Math.random())
  hoje.taxas[m].n += n
  hoje.taxas[m].g += v
  return v
}
/** Gasto para servir (comida, ingredientes, reposição): sai do ouro e entra nos custos do dia. */
const gasta = (v: number) => ((s.ouro -= v), (hoje.custos += v))

const famaDe = (p: Peca) => DECOR.find((d) => d.k === p.k)?.fama ?? 0
/** Peças no cursor, ainda não pagas: não enfeitam nem contam para festa. */
const naMao = new WeakSet<Peca>()
const decorFama = () => s.pecas.reduce((n, p) => n + (naMao.has(p) ? 0 : famaDe(p)), 0)
const variedade = () => new Set(vivo.map((v) => v.prato?.receita.id).filter(Boolean)).size
const sujo = () => s.dia < SUJEIRA_DESDE ? 0 : sujeira.length + pegadas.length / 2 + vivo.filter((v) => v.resto).length / 2
/** Fama em % (0 a 100): a base só sobe durante o dia (sujeira e sat baixa só seguram a subida). Tiram dela os acontecimentos (perdeFama) e, no fechamento, um dia com nota baixa.
 * `famaDesconto` desconta do que a taverna vale, senão a decoração devolveria na hora o que o dia tirou. */
const famaAgora = () => (s.fama = Math.max(FAMA_MINIMA, s.fama, Math.min(100, fama({ decor: decorFama() + PLACAS[s.placa].fama, variedade: variedade(), sat: s.sat, sujeira: sujo() })) - s.famaDesconto))
/** Perde fama na hora, sem aviso na tela. */
function perdeFama() {
  const n = quedaFama(1, hoje.caiu, famaAgora())
  if (!n) return
  hoje.caiu += n
  s.fama -= n
  s.famaDesconto += n
}
/** Uma boa noite vira assunto: cada tipo dá fama uma vez por dia. */
function ganhaFama(tipo: keyof typeof FAMA_BOA, motivo: string, x: number, y: number) {
  if (hoje.bons.includes(tipo)) return
  hoje.bons.push(tipo)
  const antes = famaAgora()
  s.fama = Math.min(100, antes + FAMA_BOA[tipo])
  if (s.fama > antes) flutua(`+${s.fama - antes}% ${motivo}`, x, y, '#a8b46a')
}
/** Dica do tutorial: só no dia 1, cada uma uma vez. */
/** Dica do tutorial: sem `desde`, só no dia 1; com `desde`, na primeira vez que acontecer a partir daquele dia. */
function dica(id: string, txt: string, desde?: number) {
  if (s.semDicas || (desde ? diaAberto() < desde : s.dia !== 1 || s.avancado) || s.dicas.includes(id)) return
  s.dicas.push(id)
  filaDicas.push(txt)
  if (/^(New|You can now|Drinkers may now|Some drinkers now|From now on|More farm)/.test(txt) && !id.startsWith('camera')) anota(txt) // novidade: fica também no painel do Henridu
}
/** Uma dica por vez, cada uma fica ao menos 3,5 s na tela. */
const filaDicas: string[] = []
let ultimaDica = performance.now() // a mensagem de boas-vindas fica um pouco
function mostraDica(agora: number) {
  if (!menu.hidden || fimDoDia || !filaDicas.length || agora - ultimaDica < 3500) return
  ultimaDica = agora
  avisar(filaDicas.shift()!)
}
const flutua = (txt: string, x: number, y: number, cor = '#e5b74b') => textos.push({ txt, x, y, t: 0, cor })
const gestos: Gesto[] = []
const gesto = (tipo: TipoGesto, x: number, y: number, extra?: Partial<Gesto>) => gestos.push({ tipo, x, y, t: 0, ...extra })
const levando = (a: Ajudante, r: Receita) => gesto('item', 0, -29 - aMais(a.quem), { segue: a, icone: icone(r.icone) })
/** Joga `n` moedas (até 3), uma atrás da outra: de (x, y) até `ate`, ou para o alto. */
const moedas = (x: number, y: number, n = 1, ate?: [number, number]) => { for (let k = 0; k < Math.min(3, n); k++) gesto('moeda', x + k * 5, y, { t: -k * 0.12, ate }) }
const sorteia = <T>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)]

// ---------------------------------------------------------------- caminhos: grade de 8px, móveis bloqueiam pela base
/** A faixa de pedra na frente do tablado de um palco grande: ali a plateia pisa. */
const naPlateia = (x: number, y: number) => { const k = areaEm(x, y); return (s.fazenda[k]?.uso === 'palco' || s.fazenda[k]?.uso === 'arena') && y >= caixaArea(k)[3] - 18 }
/** Quanto a grade anda para a esquerda de x = 0: só quando há sala do outro lado da rua. */
const oeste = () => (s.anexos.oeste?.length ? 160 : 0)
const colunas = () => (s.estrada ? LARGO : temFazenda() ? Math.max(MW + 160, ...PLOTS.filter((k) => s.fazenda[k]).map((k) => caixaArea(k)[2] + 8)) : MW) / 8 + oeste() / 8, LINHAS = ALTO / 8
/** Guarda a resposta de cada célula da grade: a busca pergunta pela mesma várias vezes. */
function umaVez(f: (cx: number, cy: number) => boolean) {
  const visto = new Uint8Array(colunas() * LINHAS), cols = colunas() // 0: ainda não perguntou, 1: não, 2: sim
  return (cx: number, cy: number) => (visto[cy * cols + cx] ||= f(cx, cy) ? 2 : 1) === 2
}
/** `reto`: só anda em L pelos catetos (2 em 3 clientes); senão corta em diagonal. */
function rota(de: Ponto, ate: Ponto, reto = false): Ponto[] {
  if (salaoEm(ate[0], ate[1] - 12) || (ate[0] >= SALAO[0] && (ate[0] < MW || areaEm(...ate) >= 0) && !naPlateia(...ate))) ate = pisa(ate) // os corredores da fazenda são livres; destino do lado de dentro nunca cai em área trancada nem na parede (a rua, à esquerda, continua valendo)
  // área ocupada de cada móvel: a base inteira (até 14 px de altura) e 3 px de folga dos lados, para nenhum anão atravessar a mesa
  // lá fora: pé de poste, arbusto, tronco, placa, quadro e a barraca (quando tem) também bloqueiam, como parede
  const fora: Caixa[] = [...POSTES, ...canteiros().map(([, p]) => p), ...ARVORES.filter(([x, y]) => !semArvore(x, y))].filter(([x, y]) => x > -8 && (x < 168 || foraAtivas.length > 0) && !construido(x, y)) // o resto fica onde ninguém anda
    .map(([x, y]): Caixa => [x - 7, y - 9, x + 7, y + 2])
  fora.push([QUADRO[0] - 11, QUADRO[1] - 9, QUADRO[0] + 11, QUADRO[1] + 2]) // quadro da porta, mais largo
  if (s.barraca) fora.push([BANCA[0] - 18, BANCA[1] - 12, BANCA[0] + 18, BANCA[1] + 2])
  const bases = s.pecas.flatMap((p, i) => { if (rasa(p)) return []; const c = caixaDe(i), base: Caixa = [c[0] - 3, p.k === 'arena' ? c[1] + 6 : Math.max(c[1], c[3] - 14), c[2] + 3, c[3]]; return p.k === 'canto' ? [base, [p.x - (p.espelho ? 11 : 5), c[1] + 4, p.x + (p.espelho ? 5 : 11), c[3]] as Caixa] : [base] }) // o braço do canto de bar também é chão ocupado
  const oe = oeste(), faixa = faixaDasPortas(portasRua(), [(salaoEm(...de)?.lado ?? 'oeste') !== 'oeste' ? MW : de[0], de[1]], ate, PORTA[0]) // a sala da esquerda passa da porta, mas quem sai dela sai de dentro
  const meus = PLOTS.filter((k) => s.fazenda[k]), cima = Math.min(-32, ...meus.map((k) => caixaArea(k)[1] - 8)), baixo = Math.max(240, ...meus.map((k) => caixaArea(k)[3] + 8)) // até onde se anda na fazenda
  const parede = umaVez((cx, cy) => {
    let p: Ponto = [cx * 8 + 4 - oe, cy * 8 + 4 - FORA]
    let tx = Math.floor(p[0] / 16)
    const ty = Math.floor(p[1] / 16)
    const lado = meia(tx, ty)
    if (lado && (lado < 0) === p[0] - tx * 16 >= 8) { // a metade de dentro vale como o piso ao lado
      tx -= lado
      p = [p[0] - lado * 8, p[1]]
    }
    if (erguida(tx, ty)) return true
    if (derrubada(tx, ty)) return areaEm(...p) >= 0 && !aberta(...p) // parede derrubada: passa, até para a rua
    if (salaoEm(...p)) return false
    if (p[0] < 0 && !salaEm(...p)) return true // o quintal das casas
    if (foraAtivas.length && salaEm(...p) && tile(Math.floor(p[0] / 16), Math.floor(p[1] / 16)) !== 'p') return true // dando a volta por fora não se atravessa uma sala de produção
    if (!foraAtivas.length && p[0] >= 176 && (p[1] < 0 || p[1] >= MH) && (p[0] < MW || p[1] < cima || p[1] >= baixo) && !(s.estrada && p[0] >= ESTRADA[0]) && tile(Math.floor(p[0] / 16), Math.floor(p[1] / 16)) !== 'p') return true // grama atrás da taverna e fora da fazenda (menos a porta entre duas fileiras de salas): ninguém passa, e a busca fica curta
    if (p[0] >= 160 && p[0] < 176 && p[1] !== faixa && (!foraAtivas.length || (p[1] >= 0 && p[1] < MH))) return true // na porta só por uma faixa: entrando pela do meio, saindo pela de baixo (mão dupla, sem trombada)
    return tile(Math.floor(p[0] / 16), Math.floor(p[1] / 16)) === '#' || (areaEm(...p) >= 0 && !aberta(...p) && !naPlateia(...p)) || noVao(p) || fora.some((b) => dentro(p, b))
  })
  const livre = umaVez((cx, cy) => !parede(cx, cy) && !bases.some((b) => dentro([cx * 8 + 4 - oe, cy * 8 + 4 - FORA], b)))
  // a grade começa em y = -FORA (e em x = -oe): entra e sai deslocado
  const desce = ([x, y]: Ponto): Ponto => [x + oe, y + FORA]
  const acha = (l: typeof livre, busca = reto ? caminhoReto : caminho) => busca(l, colunas(), LINHAS, desce(de), desce(ate)).map(([x, y]): Ponto => [x - oe, y - FORA])
  const achou = (r: Ponto[]) => r.length > 1 || Math.hypot(r[0][0] - de[0], r[0][1] - de[1]) < 12 // [ate] sozinho e longe = não achou caminho
  // primeiro contorna quem está parado (esperando, ajudante ocioso); se não der, passa por eles; se nem assim, por cima dos móveis
  const gente = noChao().filter((o) => !o.rota.length && Math.hypot(o.x - de[0], o.y - de[1]) > 4 && Math.hypot(o.x - ate[0], o.y - ate[1]) > 4).map((o): Ponto => [o.x, o.y])
  let r = gente.length ? acha(umaVez(semGente(livre, gente.map(desce)))) : acha(livre)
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
function aberta(x: number, y: number) { return s.areas.includes(areaEm(x, y)) || noPatio(x, y) } // declarada como função: pintaFundo já a usa
/** O chão em frente às portas de uma sala, por dentro: as dela e as da fileira de trás, que abrem na parede oposta. */
const frentesDaSala = ({ lado, porta, chao: [, y0, , y1], sala }: Comodo): Caixa[] => {
  if (porta !== undefined) return [[-32, porta * 16 - 2, -16, porta * 16 + 18]]
  const faixa = (x: number, noAlto: boolean): Caixa => [x * 16, noAlto ? y0 : y1 - 12, x * 16 + 32, noAlto ? y0 + 12 : y1]
  const atras = salas.filter((o) => FRENTE[o.lado] === lado).flatMap((o) => vaosDe(o.sala).filter((x) => sala.slots.includes(loteDaPorta(x))))
  const dosLados = laterais.filter((p) => p.lado === lado && (sala.slots.includes(p.b - 1) || sala.slots.includes(p.b))).flatMap(frentesLaterais)
  return [...vaosDe(sala).map((x) => faixa(x, !emCima(lado))), ...atras.map((x) => faixa(x, emCima(lado))), ...dosLados, ...foraAtivas.flatMap(frentesDeFora)]
}
/** O pé de uma peça: o que dela ocupa chão. */
const peDaPeca = (c: Caixa): Caixa => [c[0], Math.max(c[1], c[3] - 14), c[2], c[3]]
/** De 4 em 4 px, com as duas pontas: nenhum vão de 8 px escapa. */
function* faixaDePontos(de: number, ate: number) { for (let v = de; v < ate; v += 4) yield v; yield ate }
/** Por que a peça não cabe ali (texto para o jogador), ou undefined se cabe. */
function porQueNao(i: number, pos: Ponto): string | undefined {
  const c = caixaDe(i, pos), plot = areaEm(pos[0], pos[1] - 1), sala = salaoEm(pos[0], pos[1] - 1)
  const aberto = (x: number, y: number) => !!salaoEm(x, y) || derrubada(Math.floor(x / 16), Math.floor(y / 16))
  const semParede = (y: number) => aberto(c[0], y) && aberto(c[2] - 1, y) // ali o salão principal cresceu, ou a parede foi derrubada
  if (s.pecas[i].tipo !== 'tapete' && s.paredes.some(([x, y]) => erguida(x, y) && cruza(peDaPeca(c), [x * 16, y * 16, x * 16 + 16, y * 16 + 16]))) return 'There is a wall there'
  // peça com o pé (todo ou parte) onde uma parede saiu: ali é chão como outro qualquer, então vale ponto a ponto em vez das regras de cada área
  const chaoDeParede = (x: number, y: number) => derrubada(Math.floor(x / 16), Math.floor(y / 16))
  const pe = peDaPeca(c), xs = [...faixaDePontos(pe[0], pe[2] - 1)], ys = [...faixaDePontos(pe[1], pe[3] - 1)]
  if (xs.some((x) => ys.some((y) => chaoDeParede(x, y)))) {
    if (!xs.every((x) => ys.every((y) => chaoDeParede(x, y) || aberta(x, y)))) return 'Off the floor'
    if (s.pecas[i].tipo !== 'tapete' && [...frentes(), ...frentesDosFundos(), ...salas.flatMap(frentesDaSala), ...foraAtivas.flatMap(frentesDeFora)].some((f) => cruza(c, f))) return 'Too close to the door'
  } else if (plot >= PLOT_0 || noPatio(pos[0], pos[1] - 1)) { // fazenda e sala vazia: a peça inteira no chão (só o topo pode passar)
    if (plot >= PLOT_0 && !s.areas.includes(plot)) return diaAberto() < plotDesde(plot) ? 'Off the floor' : s.fazenda[plot] ? 'Only on a patio plot' : 'Buy this plot first'
    for (let x = c[0]; ; x = Math.min(x + 4, c[2] - 1)) { // de 4 em 4 px: nenhum vão (8 px) escapa
      for (let y = pos[1] - 8; ; y = Math.min(y + 4, c[3] - 1)) { if (!aberta(x, y)) return `Keep it inside the ${sala ? 'room' : 'patio'}`; if (y >= c[3] - 1) break }
      if (x >= c[2] - 1) break
    }
    if (sala && !(sala.vao && !emCima(sala.lado)) && c[1] < sala.chao[1] - 12 && !semParede(c[1])) return 'Off the floor' // como no salão: pouca coisa por cima da parede
    if (sala && s.pecas[i].tipo !== 'tapete' && frentesDaSala(sala).some((f) => cruza(c, f))) return 'Too close to the door'
  } else if (s.pecas[i].tipo !== 'tapete' && [...frentes(), ...frentesDosFundos(), ...foraAtivas.flatMap(frentesDeFora)].some((f) => cruza(c, f))) return 'Too close to the door'
  else if (c[0] < CHAO[0] || c[2] > CHAO[2] || (c[1] < CHAO[1] && !semParede(24)) || (pos[1] > CHAO[3] - 4 && !semParede(196))) return 'Off the floor'
  const topo = Math.max(c[1], 32) // o topo do sprite pode encostar na parede de trás
  if (!sala && pos[0] < MW && !xs.some((x) => ys.some((y) => chaoDeParede(x, y))) && ![[c[0], topo], [c[2] - 1, topo], [c[0], c[3] - 1], [c[2] - 1, c[3] - 1]].every(([x, y]) => aberta(x, y))) return 'That area is locked: buy it first' // só em área liberada
  if (s.pecas[i].tipo === 'cadeira' && !semMesa(s.pecas[i]) && indices('mesa').some((m) => ehBar(m) && Math.abs(s.pecas[m].x - pos[0]) <= 8 && s.pecas[m].y + 4 - pos[1] >= 6 && s.pecas[m].y + 4 - pos[1] <= 22)) return "Chairs can't go behind a bar"
  const tapete = s.pecas[i].tipo === 'tapete' // tapete só esbarra em tapete: os móveis ficam por cima dele
  const j = s.pecas.findIndex((o, j) => j !== i && o.k !== 'vaga' && (o.tipo === 'tapete') === tapete && cruza(c, caixaDe(j)))
  return j < 0 ? undefined : `Bumps into the ${nomePeca(s.pecas[j]).toLowerCase()}`
}
function cabe(i: number, pos: Ponto) { return porQueNao(i, pos) === undefined }
/** Nome de uma peça para mensagens (sem o "(1 dish)" do balcão). */
function nomePeca(p: Peca) {
  const nome = p.tipo === 'decor' ? DECOR.find((d) => d.k === p.k)!.nome : p.k === 'bar' ? 'Bar' : p.k === 'longa' ? 'Long table' : p.k === 'conjunto' ? 'Table set' : p.k === 'canto' ? 'Corner bar' : p.k === 'triplo' ? 'Triple counter' : p.tipo === 'palco' ? PALCOS.find((pl) => pl.k === p.k)!.nome : p.k === 'banco' ? 'Drinking bench' : p.k === 'leitura' ? 'Reading chair' : MOVEIS.find((m) => m.tipo === p.tipo)!.nome
  return nome.replace(/ \(.*\)$/, '')
}
/** Pontos em volta das mesas onde uma cadeira encosta, um grupo por lado (bar: só na frente), do melhor para o pior: centrada, depois mais colada e por fim um pouco para o lado, que é o que cabe rente à parede. */
const ladosDeMesa = () => indices('mesa').flatMap((m) => {
  const p = s.pecas[m], perto = [0, -2, 2, -4, 4].flatMap((d) => [14, 15, 16, 17, 12, 13].map((n): Ponto => [n, d]))
  if (p.k === 'canto') return [perto.map(([n, d]): Ponto => [p.x + d, p.y + 4 + n]), ...[-4, -16].map((dy) => perto.map(([n, d]): Ponto => [p.x + (p.espelho ? -n : n), p.y + dy + d]))]
  return tampos(p).flatMap(([x, y]) => {
    const lados = [perto.map(([n, d]): Ponto => [x - n, y + 4 + d]), perto.map(([n, d]): Ponto => [x + n, y + 4 + d]), perto.map(([n, d]): Ponto => [x + d, y + 4 - n]), perto.map(([n, d]): Ponto => [x + d, y + 4 + n])]
    return ehBar(m) ? lados.slice(3) : lados
  })
})
/** Todos os lugares onde ainda cabe uma cadeira de mesa, um por lado, cada um já contando com os anteriores ocupados. */
function lugaresDeCadeira(): Ponto[] {
  const n = s.pecas.length
  for (const lado of ladosDeMesa()) {
    s.pecas.push({ tipo: 'cadeira', x: 0, y: 0 })
    const i = s.pecas.length - 1, p = s.pecas[i]
    if (!lado.some(([x, y]) => ((p.x = x), (p.y = y), mesaDa(i) >= 0 && cabe(i, [x, y])))) s.pecas.pop()
  }
  return s.pecas.splice(n).map((p) => [p.x, p.y]) // só simula: tira todas de volta
}
/** Cadeira procura lado livre de mesa, balcão encosta em balcão; o resto varre o salão. */
function lugarLivre(i: number): Ponto | undefined {
  const p = s.pecas[i]
  const perto: Ponto[] = p.tipo === 'cadeira' && !semMesa(p)
    ? ladosDeMesa().flat()
    : p.tipo === 'balcao' ? indices('balcao').filter((j) => j !== i).flatMap((j): Ponto[] => [[s.pecas[j].x + 16, s.pecas[j].y], [s.pecas[j].x - 16, s.pecas[j].y]]) : p.tipo === 'tapete' ? [[184, 126]] : [] // tapete: bem na porta
  const achou = perto.find((q) => cabe(i, q))
  if (achou) return achou
  // mesa nova deixa espaço para uma cadeira de cada lado e vai para o meio do salão
  const meia = p.k === 'longa' ? 8 : 0
  const folga = ([x, y]: Ponto) => p.tipo !== 'mesa' ||
    (x - 20 - meia >= CHAO[0] && x + 20 + meia <= CHAO[2] && !frentes().some((f) => cruza([x - 22 - meia, y - 12, x + 22 + meia, y + 6], f)) && !s.pecas.some((o, j) => j !== i && !rasa(o) && cruza([x - 28 - meia, y - 12, x + 28 + meia, y + 6], caixaDe(j))))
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
  if (s.pecas[i].tipo === 'rede') return clientes.some((c) => c.rede === s.pecas[i]) // alguém dormindo nela, ou indo para lá
  if (s.pecas[i].tipo === 'dardos') return clientes.some((c) => c.dardos === s.pecas[i])
  if (s.pecas[i].tipo === 'cadeira') return emUsoCadeira(i) || clientes.some((c) => c.banco === i)
  if (s.pecas[i].tipo === 'balcao') return partesDe(i).some((b) => !!vivo[b]?.prato || clientes.some((c) => c.estado === 'buscando' && c.balcao === b)) // balcão com comida não sai do lugar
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
/** Chapéu de festa. */
const ICONE_FESTAS = ic(['.......ww.......', '......wwww......', '.......ww.......', '......wwww......', '......w..w......', '.....wwwwww.....', '.....w....w.....', '....wwwwwwww....', '....w......w....', '...wwwwwwwwww...', '..wwwwwwwwwwww..'])
const ICONE_FINANCAS = ic(['.......ww.......', '....wwwwwwww....', '...ww..ww..ww...', '...ww..ww.......', '....wwwww.......', '......wwwwww....', '.......ww..ww...', '...ww..ww..ww...', '....wwwwwwww....', '.......ww.......']) // traço fino (2 px), mais leve que o de antes
const ICONE_ESTILO = ic(['............ww..', '...........www..', '..........www...', '.........www....', '........www.....', '.......www......', '.....w.ww.......', '....www.........', '...wwwww........', '...wwww.........', '..wwww..........', '..ww............'])
const ICONE_POLITICAS = ic(['..wwwwwwwwww....', '..w........ww...', '..w.wwwww..w.w..', '..w........wwww.', '..w.wwwwwww...w.', '..w...........w.', '..w.wwwwwwww..w.', '..w...........w.', '..w.wwwww.....w.', '..w........ww.w.', '..w.......wwwww.', '..w........ww.w.', '..wwwwwwwwwwwww.'])
const ICONE_EQUIPE = ic(['......wwww......', '.....wwwwww.....', '.....wwwwww.....', '......wwww......', '................', '....wwwwwwww....', '...wwwwwwwwww...', '...wwwwwwwwww...', '...wwwwwwwwww...'])
const ICONE_CONFIG = ic(['.......ww.......', '...w..wwww..w...', '...wwwwwwwwww...', '....ww....ww....', '..www......www..', '..www......www..', '....ww....ww....', '...wwwwwwwwww...', '...w..wwww..w...', '.......ww.......'])
const ICONE_TROFEU = ic(['....wwwwwwww....', '..wwwwwwwwwwww..', '..w.wwwwwwww.w..', '..w.wwwwwwww.w..', '..ww.wwwwww.ww..', '.....wwwwww.....', '......wwww......', '.......ww.......', '.......ww.......', '.....wwwwww.....', '....wwwwwwww....'])
const ICONE_LIVRO = ic(['..wwwww..wwwww..', '.w.....ww.....w.', '.w.www.ww.www.w.', '.w.....ww.....w.', '.w.www.ww.www.w.', '.w.....ww.....w.', '.w.www.ww.www.w.', '.w.....ww.....w.', '.wwwwwwwwwwwwww.', '.......ww.......'])
const SETA_VOLTA = ['.....w..........', '....w...........', '...wwwwwwww.....', '....w......w....', '.....w......w...', '............w...', '............w...', '...........w....', '.....wwwwww.....'] // traço fino, de 1 px
const ICONE_DESFAZ = ic(SETA_VOLTA), ICONE_REFAZ = ic(SETA_VOLTA.map((l) => [...l].reverse().join('')))
const ICONE_EXPORTA = ic(['.......ww.......', '.......ww.......', '.......ww.......', '...ww..ww..ww...', '....wwwwwwww....', '.....wwwwww.....', '......wwww......', '..w....ww....w..', '..w..........w..', '..wwwwwwwwwwww..']) // seta para baixo, numa bandeja
const ICONE_TELA = ic(['wwww....wwww', 'w..........w', 'w..........w', 'w..........w', '............', '............', 'w..........w', 'w..........w', 'w..........w', 'wwww....wwww'].map((r) => `..${r}..`))
const ICONE_SOL = ic(['.......y........', '..y....y....y...', '...y.......y....', '.....yyyyy......', '....yyyyyyy.....', 'yy..yyyyyyy..yy.', '....yyyyyyy.....', '.....yyyyy......', '...y.......y....', '..y....y....y...', '.......y........'], { y: '#e5b74b' })
const ICONE_NEVE = ic(['.......w........', '.....w.w.w......', '......www.......', '..w....w....w...', '...w...w...w....', 'w..www.w.www..w.', '.w...wwWww...w..', 'wwwwwwWWWwwwwww.', '.w...wwWww...w..', 'w..www.w.www..w.', '...w...w...w....', '..w....w....w...', '......www.......', '.....w.w.w......', '.......w........', '................'], { w: '#f2ead1', W: '#fbf3da' }) // floco de neve
const ICONE_CHUVA = ic(['......kkkk......', '....kbbbbbbk....', '...kbBbbbbBbk...', '..kbbbbbbbbbbk..', '..kkkkkkkkkkkk..', '.......n........', '.......n........', '.......n........', '.....n.n........', '......n.........'], { b: '#52748b', B: '#83a7b3', n: '#8f6b21' })
const cena = document.querySelector<HTMLElement>('#cena')!
cena.innerHTML = `
  <canvas width="640" height="360" aria-label="Taverna"></canvas>
  <header class="cena-topo">
    <div class="recursos">
      <div class="painel cena-recursos">
        <span data-rotulo="Popularity" aria-label="Popularity">${svg(arteTaverna.estatuaAzul, 16)} <b id="fama"></b></span>
        <span data-rotulo="Served all-time" aria-label="Served all-time">${svg(icone('B'), 16)} <b id="servidos"></b></span>
        <span data-rotulo="Rating (0-5)" aria-label="Rating">${svg(ESTRELA, 16)} <b id="exp"></b></span>
      </div>
      <div class="linha-ouro"><div class="painel cena-recursos"><span data-rotulo="Gold" aria-label="Gold">${svg(PEPITA, 16)} <b id="ouro"></b></span></div><button class="painel cena-recursos tabua" id="aberto"></button></div>
      <button class="btn inv-btn" id="inventario" aria-label="Inventory" title="Inventory">${svg(BAU_G, 24)}<b id="inv-n" hidden></b></button>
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
      <button class="btn" id="tela" aria-label="Fullscreen">${svg(ICONE_TELA, 16)}</button>
      <button class="btn" id="config" aria-label="Settings">${svg(ICONE_CONFIG, 16)}</button>
    </div>
    <button class="guia-btn" id="equipe" aria-label="Staff" title="Staff">${svg(ICONE_EQUIPE, 16)}</button>
    <button class="guia-btn" id="politicas" aria-label="Policies" title="Policies">${svg(ICONE_POLITICAS, 16)}</button>
    <button class="guia-btn" id="estilo" aria-label="Customize" title="Customize">${svg(ICONE_ESTILO, 16)}</button>
    <button class="guia-btn" id="festas" aria-label="Parties" title="Parties">${svg(ICONE_FESTAS, 16)}</button>
    <button class="guia-btn" id="financas" aria-label="Finances" title="Finances">${svg(ICONE_FINANCAS, 16)}</button>
    </div>
  </header>
  <div class="cena-lateral">
    <aside class="painel cena-rapida" id="rapida" aria-label="Quick shop"></aside>
    <a class="painel tabua" href="/guide" target="_blank" rel="noopener" title="Open the guide">Guide</a>
  </div>
  <footer class="cena-rodape">
    <div class="cena-falas">
      <button class="btn inv-btn" id="henridu" aria-label="Important notices" title="Important notices">${svg(vestir(HENRIDU), 25)}<b id="henridu-n" hidden></b></button>
      <div class="painel cena-ficha oculto"><span id="aviso"></span></div>
    </div>
    <div class="linha"><span class="linha" id="selecao" hidden><button class="btn" id="encher" hidden></button><button class="btn" id="girar">Flip</button><button class="btn" id="vender"></button></span><button class="btn" id="portas" aria-pressed="false" aria-label="Doors" title="Doors: move or add them (F)" hidden>${svg(PORTA_G, 11)}<span hidden>Done</span></button><button class="btn" id="paredes" aria-pressed="false" aria-label="Walls" title="Walls: knock down or build walls (B)" hidden>${svg(PAREDE_G, 11)}<span hidden>Done</span></button><button class="btn" id="vendermodo" aria-pressed="false" title="Sell a piece for half its price (K)">${svg(VENDER_G, 11)}<span>Sell</span></button><button class="btn" id="arrumar" aria-pressed="false">${svg(ARRUMAR_G, 11)}<span>Arrange</span></button><button class="btn" id="zonas" aria-pressed="false" title="Change or buy rooms, farm plots and the main entry (Z)" hidden>${svg(ZONA_G, 11)}<span>Zone</span></button><span class="loja-pilha"><span class="zooms"><button class="btn" id="zoom-mais" aria-label="Zoom in" title="Zoom in (+)">+</button><button class="btn" id="zoom-menos" aria-label="Zoom out">-</button><button class="btn" id="desfazer" aria-label="Undo" title="Undo the last furniture change (Ctrl+Z)" disabled>${svg(ICONE_DESFAZ, 16)}</button><button class="btn" id="refazer" aria-label="Redo" title="Redo what you undid (Ctrl+Shift+Z)" disabled>${svg(ICONE_REFAZ, 16)}</button></span><button class="btn btn-gold" id="loja" aria-label="Shop" title="Shop">${svg(props.J, 32)}</button></span></div>
  </footer>
  <div class="menu" id="menu" hidden></div>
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
/** Avisos importantes: acumulam no painel do Henridu, o mais novo em cima, um de cada por dia. */
const MAX_AVISOS = 30
let naoLidos = 0
function anota(txt: string) {
  if (s.avisos.some(([dia, t]) => dia === s.dia && t === txt)) return
  s.avisos = [[s.dia, txt] as [number, string], ...s.avisos].slice(0, MAX_AVISOS)
  naoLidos++
  mostraNaoLidos()
}
function mostraNaoLidos() {
  const n = $('henridu-n')
  n.hidden = !naoLidos
  n.textContent = naoLidos > 9 ? '9+' : String(naoLidos)
}
const avisarImportante = (txt: string) => (anota(txt), avisar(txt))
/** Ícone de cada aviso do painel: vale o primeiro que casar com o texto. */
const ICONES_AVISO: [RegExp, () => Grid][] = [
  [/^Achievement|^VIP/, () => ESTRELA], [/fight broke|The fight|stopped the fight|may now start fights/, () => MARTELOS], [/robbed/, () => PEPITA],
  [/Snowy|bring snow/, () => ICONE_NEVE], [/Rain/, () => ICONE_CHUVA], [/asleep/, () => REDE_G], [/Parties|party|Christmas/i, () => ICONE_FESTAS],
  [/Customize/, () => ICONE_ESTILO], [/Finances|Taxes/, () => ICONE_FINANCAS], [/Policies/, () => ICONE_POLITICAS], [/hire|Staff/i, () => ICONE_EQUIPE],
  [/Tip jar/, () => POTES_G[4]], [/Fireplace/, () => LAREIRA_G], [/Furnace/, () => FORNALHA_G], [/Brewing vat/, () => CERVEJARIA_G], [/Food storage/, () => DEPOSITO_G],
  [/the chest/, () => BAU_G], [/Rug/, () => tapeteG()], [/Dart board/, () => DARDOS_G], [/Reading chair/, () => LEITURA_G], [/Hammock/, () => REDE_G],
  [/Long table/, () => MESA_LONGA_G], [/Corner bar/, () => cantoG()], [/Triple counter/, () => BALCAO_TRIPLO_G], [/Gambling/, () => APOSTAS_G],
  [/farm|crop|hives|coop/i, () => BROTO_G], [/stage|Arena/, () => PALCO_G.magia], [/stall/, () => MOEDAS], [/bench|Decor/, () => MESA_G],
]
const iconeAviso = (txt: string) => ICONES_AVISO.find(([re]) => re.test(txt))?.[1]() ?? ICONE_LIVRO
function painelAvisos() {
  const lista = s.avisos // apaga pelo próprio aviso: um novo pode chegar com o painel aberto
  const acoes = Object.fromEntries(lista.map((a, i) => [`x${i}`, () => { s.avisos = s.avisos.filter((o) => o !== a); painelAvisos() }]))
  acoes.limpar = () => { s.avisos = []; painelAvisos() }
  abrir(`<h2 class="painel-titulo">Important notices</h2>${lista.length ? '<ul class="avisos">' + lista.map(([, t], i) => `<li>${svg(iconeAviso(t), 24)}<small class="muted"></small><span></span><button class="btn" data-a="x${i}" title="Mark as read and clear it">Read</button></li>`).join('') + '</ul><button class="btn" data-a="limpar">Clear all</button>' : '<p>Nothing important yet.</p>'}`, acoes)
  caixa.querySelectorAll('.avisos li').forEach((li, i) => { // texto pode vir de um save importado: sempre por textContent
    li.querySelector('small')!.textContent = `Day ${lista[i][0]}`
    li.querySelector('span')!.textContent = lista[i][1]
  })
  naoLidos = 0
  mostraNaoLidos()
}
$('henridu').addEventListener('click', painelAvisos)
dica('camera', 'Move the camera with A/D or the arrow keys, by dragging, or by resting the mouse on the left or right edge of the screen.', 1) // desde o dia 1: quem já tem save também vê, uma vez
const DICA_CAMERA_Y = 'You can now move the camera up, down and further right: W/S/D, the arrow keys, dragging, or the edges of the screen.'
dica('camera-y', DICA_CAMERA_Y, EXPANSAO_DESDE) // save que já passou do dia 10 também vê, uma vez
let ouroVisto = s.ouro
/** Troca o texto só quando muda: mexer no DOM todo quadro obriga o navegador a refazer o layout. */
const escreve = (id: string, txt: string) => { const e = $(id); if (e.textContent !== txt) e.textContent = txt }
let climaVisto: Grid | undefined
function hud() {
  const d = s.ouro - ouroVisto // o ouro conta até o valor novo
  if (d) ouroVisto += Math.sign(d) * Math.max(1, Math.ceil(Math.abs(d) * 0.12))
  escreve('ouro', String(ouroVisto))
  $('ouro').classList.toggle('sobe', d > 0)
  $('astro').style.left = `${Math.min(1, relogio / DIA) * 100}%` // ponto cinza andando pela barra
  escreve('fama', `${famaAgora()}%`)
  escreve('servidos', String(s.servidos))
  escreve('exp', rating())
  const h = hora(relogio)
  const horas = relogio >= DIA ? 'Closed' : `${String(Math.floor(h)).padStart(2, '0')}:${Math.floor((h % 1) * 6)}0`
  $('ceu').dataset.hora = horas // a hora aparece ao passar o mouse na barra
  $('ceu').setAttribute('aria-label', horas)
  const clima = s.neve ? ICONE_NEVE : s.chuva ? ICONE_CHUVA : ICONE_SOL
  if (clima !== climaVisto) $('clima').innerHTML = svg((climaVisto = clima), 16)
  $('clima').setAttribute('aria-label', s.neve ? 'Snowy weather' : s.chuva ? 'Rainy weather' : 'Clear weather')
  $('clima').title = s.neve ? (temLareira() ? 'Snowy (the fireplace keeps guests coming)' : `Snowy: ${assentosQuentes()} of ${s.pecas.filter((p) => p.tipo === 'cadeira').length} seats warm. Braziers warm nearby seats, a fireplace warms them all`) : s.chuva ? 'Rainy' : 'Clear'
  $('zonas').hidden = arrumando || vendendo || portando || murando || !zonas().length // só com o que mudar
  $('portas').hidden = !portando && (arrumando || vendendo || zonando || murando || diaAberto() < ENTRADA_DESDE)
  $('paredes').hidden = !murando && (arrumando || vendendo || zonando || portando || arrasto?.novo !== undefined || diaAberto() < ENTRADA_DESDE)
  escreve('aberto', aberto() ? 'Open' : 'Closed')
  $('aberto').classList.toggle('fechado', !aberto())
  ;($('aberto') as HTMLButtonElement).disabled = relogio >= DIA
  $('aberto').title = aberto() ? 'Close early: no new guests, and the day ends when the last one leaves' : 'Open again'
  escreve('dia', `Day ${s.dia}${relogio >= DIA ? ' · Closed' : ''}`)
  const equipeTrancada = diaAberto() < EMPREGADOS_DESDE && !s.gratis // sempre visível; antes do dia certo fica apagado e só avisa quando abre
  $('equipe').classList.toggle('trancado', equipeTrancada)
  $('equipe').title = equipeTrancada ? `Staff · ${travaDia(EMPREGADOS_DESDE)}` : 'Staff'
  for (const [id, nome, dia] of [['financas', 'Finances', FINANCAS_DESDE], ['politicas', 'Policies', POLITICAS_DESDE], ['estilo', 'Customize', ESTILO_DESDE], ['festas', 'Parties', FESTAS_DESDE], ['inventario', 'Inventory', INVENTARIO_DESDE]] as const) $(id).classList.toggle('trancado', diaAberto() < dia), $(id).title = diaAberto() < dia ? `${nome} · ${travaDia(dia)}` : nome
  const prontas = diaAberto() < ENCOMENDAS_DESDE ? 0 : s.encomendas.filter((e) => porcoesDe(pratoDe(e.id)) >= e.n).length + (diaAberto() < SAFRA_DESDE ? 0 : s.safras.filter((e) => (s.insumos[e.id] ?? 0) >= e.n).length) // selo: encomendas que já dá para entregar
  escreve('inv-n', String(prontas))
  $('inv-n').hidden = !prontas
  const maisLonge = ZOOMS[nivelZoom + 1]?.[3] ?? 0, zoomTrancado = diaAberto() < maisLonge
  ;($('zoom-mais') as HTMLButtonElement).disabled = nivelZoom === 0
  ;($('zoom-menos') as HTMLButtonElement).disabled = !maisLonge || zoomTrancado
  $('zoom-menos').title = zoomTrancado ? `Zoom out · ${travaDia(maisLonge)}` : 'Zoom out (-)'
  rapida()
}

function abrir(html: string, acoes: Record<string, () => void> = {}) {
  if (fimDoDia && !acoes.abrir) return // por cima do resumo não abre nada: o botão do próximo dia sumiria e o jogo ficaria parado para sempre
  caixa.className = 'painel' // cada painel começa sem o tamanho fixo da loja
  caixa.innerHTML = (fimDoDia ? '' : '<button class="btn fechar" data-a="fechar" aria-label="Close" title="Close (Esc)">✕</button>') + html // fim do dia só fecha abrindo o próximo
  const reabriu = modal.hidden
  modal.hidden = false
  if (reabriu) caixa.scrollTop = 0 // só depois de visível; redesenhar um painel já aberto mantém a rolagem
  caixa.querySelectorAll<HTMLButtonElement>('[data-a]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.a !== 'fechar') acoes[b.dataset.a!]()
    else if (!fimDoDia) modal.hidden = true
  }))
}
modal.addEventListener('click', (e) => { if (e.target === modal && !fimDoDia) modal.hidden = true })

/** Especial vendida hoje na barraca da rua, se houver. */
const especialHoje = () => ESPECIAIS.find((e) => e.id === s.barraca)
/** O que um freguês comum paga por porção, já com a margem de Finances. */
const precoVenda = (r: Receita) => +(r.preco * (1 + s.margens[publicoDaReceita(r)] / 100)).toFixed(1)
function cardapio(i: number) {
  const e = s.pecas[i], v = vivo[i]
  const lista = e.tipo === 'alquimia' ? RECEITAS.filter(daAlquimia) : e.tipo === 'fornalha' ? RECEITAS.filter((r) => r.fornalha) : e.tipo === 'cervejaria' ? RECEITAS.filter((r) => r.cervejaria) : RECEITAS.filter((r) => r.onde === e.tipo && !soAlquimia(r)) // do dia 13, o barril só faz cerveja
  const acoes = Object.fromEntries(lista.map((r) => [r.id, () => {
    if (s.ouro < custoEm(e.tipo, r)) return
    pagaPreparo(e.tipo, r)
    modal.hidden = true
    if (comPreparo(i)) { // alguém vai até lá e prepara; só depois começa a contar
      v.espera = r
      const [cozinheiro, outro] = ajudantes.filter((a) => a.funcao === 'cozinha')
      if (!cozinheiro) limpezas.push({ tipo: 'alquimia', peca: i }) // sem cozinheiro, o Henridu faz
      return avisar(`${outro ? 'A cook' : cozinheiro ? cozinheiro.quem.nome.split(' ')[0] : 'Henridu'} will prepare the ${r.nome}, then it ${e.tipo === 'fornalha' ? 'cooks' : 'brews'} for ${noFogo(r.tempo)}s`)
    }
    v.receita = r
    v.t = 0
    ;(e.tipo === 'forno' ? som.chiado : som.borbulha)()
    avisar(`${r.nome} cooking: ready in ${noFogo(r.tempo)}s`)
  }]))
  abrir(`<h2 class="painel-titulo">${e.tipo === 'forno' ? 'Stove' : e.tipo === 'alquimia' ? 'Alchemy table' : e.tipo === 'fornalha' ? 'Furnace' : e.tipo === 'cervejaria' ? 'Brewing vat' : 'Barrel'}</h2><div class="lista">${lista.map((r) =>
    {
    return `<button class="btn" data-a="${r.id}" ${r.dia > diaAberto() || custoEm(e.tipo, r) > s.ouro ? 'disabled' : ''}>${svg(icone(r.icone), 24)}
      <span><b>${r.nome}</b><br><span class="muted">${r.dia > diaAberto() ? travaDia(r.dia) : `${custoEm(e.tipo, r)}g · ${noFogo(r.tempo)}s · ${r.porcoes * lotesEm(e.tipo)} servings × ${precoVenda(r)}g`}</span>${r.usa && r.dia <= diaAberto() ? `<br><span class="muted">${temInsumos(r, s.insumos, lotesEm(e.tipo)) ? 'Uses your' : 'Cheaper with'} ${usaTxt(r, lotesEm(e.tipo))}</span>` : ''}</span></button>`
  }).join('')}</div>${temFazenda() ? `<p class="muted small">In storage: ${despensaTxt() || 'no farm goods'}.</p>` : ''}`, acoes)
}


type AbaMovel = 'moveis' | 'oficina' | 'utilidades' | 'atividades'
type Aba = AbaMovel | 'decor' | 'comida' | 'show'
/** Móveis de cada aba: Furniture é onde o freguês fica; Workshop é onde a comida sai; Utility são as peças que ajudam o salão sozinhas; Activities é o que o freguês faz além de comer e beber. */
type ItemMovel = { id: string; nome: string; peca: Peca }
/** Selo de cada novidade no "Unlocks tomorrow": nome curto e o desenho da peça (a estrela quando é regra nova, não peça). */
const NOVIDADE: Record<Novidade, [string, Grid]> = {
  areas: ['New areas', ESTRELA], grupos: ['Groups (2)', ESTRELA], grupos3: ['Groups (2-3)', ESTRELA], grupos4: ['Groups (2-4)', ESTRELA], banco: ['Drinking bench', BANCO_G], equipe: ['Staff: Cleaner', ESTRELA],
  neve: ['Snow days', ESTRELA], lareira: ['Fireplace', LAREIRA_G], decor: ['Decor', ESTRELA], cozinheiro: ['Staff: Cook', ESTRELA], coleta: ['Staff: Collector', ESTRELA], fazendeiro: ['Staff: Farmer', ESTRELA], seguranca: ['Staff: Security', ESTRELA], conserto: ['Staff: Repairs', ESTRELA], financas: ['Finances', ESTRELA], politicas: ['Policies', ESTRELA], fila: ['A line at the door', ESTRELA], estilo: ['Name and subtitle', ESTRELA], uniforme: ['Staff uniform', ESTRELA], chapeus: ['Staff hats', CHAPEUS[0].g], cor: ['Tavern colors', ESTRELA], materiais: ['Floor, walls and furniture', ESTRELA], anexos: ['Tavern expansions', ESTRELA], predio: ['Houses for sale', ESTRELA], entrada: ['Bigger main entry', ESTRELA], fileira: ['A second row of rooms', ESTRELA], linhas: ['Even more farm plots', ESTRELA], taxas: ['Taxes: set your prices', PEPITA], varios: ['Several helpers per job', ESTRELA], regras: ['House rules: tips', ESTRELA], doisEstilos: ['A second subtitle', ESTRELA],
  palcos: ['Stages', PALCO_G.musica], arena: ['Arena', PALCO_G.arena], estoque: ['Staff: Supplier', ESTRELA], brigas: ['Tavern fights', ESTRELA], dorminhocos: ['Sleepy drinkers', ESTRELA], fazenda: ['Abandoned farm', ESTRELA], maisPlots: ['More farm plots', ESTRELA], estrada: ['East road', ESTRELA], festas: ['Parties', FESTA_G.baloes], inventario: ['Inventory', BAU_G], encomendas: ['Food orders', BAU_G], safra: ['Harvest orders', BAU_G], tapete: ['Rug', tapeteG()], deposito: ['Food storage', DEPOSITO_G], pote: ['Tip jar', POTES_G[3]], triplo: ['Triple counter', BALCAO_TRIPLO_G], longa: ['Long table', MESA_LONGA_G], rede: ['Hammock', REDE_G], dardos: ['Dart board', DARDOS_G], leitura: ['Reading chair', LEITURA_G], canto: ['Corner bar', cantoG()], cervejaria: ['Brewing vat', CERVEJARIA_G], apostas: ['Gambling table', APOSTAS_G], forasteiros: ['Outside guests', ESTRELA], conjunto: ['Table set', CONJUNTO_G],
}
const ITENS_ABA: Record<AbaMovel, ItemMovel[]> = {
  moveis: [{ id: 'mesa', nome: 'Table', peca: { tipo: 'mesa', x: 0, y: 0 } }, { id: 'bar', nome: 'Bar', peca: { tipo: 'mesa', k: 'bar', x: 0, y: 0 } }, { id: 'cadeira', nome: 'Chair', peca: { tipo: 'cadeira', x: 0, y: 0 } }, { id: 'banco', nome: 'Drinking bench', peca: { tipo: 'cadeira', k: 'banco', x: 0, y: 0 } }, { id: 'conjunto', nome: 'Table set', peca: { tipo: 'mesa', k: 'conjunto', x: 0, y: 0 } }, { id: 'longa', nome: 'Long table', peca: { tipo: 'mesa', k: 'longa', x: 0, y: 0 } }, { id: 'canto', nome: 'Corner bar', peca: { tipo: 'mesa', k: 'canto', x: 0, y: 0 } }],
  oficina: [{ id: 'balcao', nome: 'Counter', peca: { tipo: 'balcao', x: 0, y: 0 } }, { id: 'triplo', nome: 'Triple counter', peca: { tipo: 'balcao', k: 'triplo', x: 0, y: 0 } }, { id: 'alquimia', nome: 'Alchemy table', peca: { tipo: 'alquimia', x: 0, y: 0 } }, { id: 'fornalha', nome: 'Furnace', peca: { tipo: 'fornalha', x: 0, y: 0 } }, { id: 'cervejaria', nome: 'Brewing vat', peca: { tipo: 'cervejaria', x: 0, y: 0 } }],
  utilidades: [{ id: 'pote', nome: 'Tip jar', peca: { tipo: 'pote', x: 0, y: 0 } }, { id: 'tapete', nome: 'Rug', peca: { tipo: 'tapete', x: 0, y: 0 } }, { id: 'lareira', nome: 'Fireplace', peca: { tipo: 'lareira', x: 0, y: 0 } }, { id: 'deposito', nome: 'Food storage', peca: { tipo: 'deposito', x: 0, y: 0 } }],
  atividades: [{ id: 'dardos', nome: 'Dart board', peca: { tipo: 'dardos', x: 0, y: 0 } }, { id: 'leitura', nome: 'Reading chair', peca: { tipo: 'cadeira', k: 'leitura', x: 0, y: 0 } }, { id: 'apostas', nome: 'Gambling table', peca: { tipo: 'mesa', k: 'apostas', x: 0, y: 0 } }, { id: 'rede', nome: 'Hammock', peca: { tipo: 'rede', x: 0, y: 0 } }],
}
/** Dia em que cada item abre; quem não está aqui vende desde o começo. */
const ABRE: Record<string, number | undefined> = { alquimia: ALQUIMIA_DESDE, fornalha: FORNALHA_DESDE, cervejaria: CERVEJARIA_DESDE, lareira: NEVE_DESDE, banco: BANCO_DESDE, apostas: APOSTAS_DESDE, tapete: TAPETE_DESDE, triplo: TRIPLO_DESDE, pote: POTE_DESDE, conjunto: CONJUNTO_DESDE, longa: LONGA_DESDE, rede: REDE_DESDE, dardos: DARDOS_DESDE, leitura: LEITURA_DESDE, canto: CANTO_DESDE, deposito: DEPOSITO_DESDE }
const ehAbaMovel = (aba: Aba): aba is AbaMovel => aba in ITENS_ABA
/** Itens da aba com preço de agora (o bar tem preço fixo, mais barato que a mesa). */
const itensDa = (aba: AbaMovel) => ITENS_ABA[aba].map((it) => {
  const abre = ABRE[it.id], trava = abre && diaAberto() < abre ? travaDia(abre) : undefined // trancado aparece, mas não compra
  return { ...it, g: gradeDe(it.peca), preco: precoDe(it.peca), trava }
})
const ABAS: [Aba, string][] = [['comida', 'Food'], ['moveis', 'Furniture'], ['oficina', 'Workshop'], ['utilidades', 'Utility'], ['atividades', 'Activities'], ['decor', 'Decor'], ['show', 'Entertainment']]
let abaLoja: Aba = 'comida'
function loja() {
  const f = famaAgora()
  const botao = (id: string, nome: string, g: Grid, preco: number, trava?: string, quantidade?: number, venda?: number) =>
    `<button class="btn produto${trava ? ' trancado' : ''}" data-a="${id}" ${trava || preco > s.ouro ? 'disabled' : ''}>
      <span class="produto-info"><b>${nome}</b>${quantidade === undefined ? '' : `<span class="muted">×${quantidade} servings</span>`}${venda === undefined ? '' : `<span class="muted">Sells for <span class="venda">${venda}g</span></span>`}${trava ? `<span class="muted">${trava}</span>` : ''}</span>
      <span class="produto-preco">${preco}g</span>${svg(g, 24)}</button>`
  const acoes: Record<string, () => void> = {}
  for (const [id] of ABAS) acoes[`aba-${id}`] = () => ((abaLoja = id), loja())
  let corpo = ''
  if (ehAbaMovel(abaLoja)) corpo = `<div class="lista pecas">${itensDa(abaLoja).map((it) => {
    acoes[it.id] = () => segura({ ...it.peca }, it.preco)
    return botao(it.id, it.nome, it.g, it.preco, it.trava)
  }).join('')}</div>`
  if (abaLoja === 'show') corpo = `<div class="lista pecas">${PALCOS.map((pl) => {
    const feito = s.pecas.some((p) => p.tipo === 'palco' && p.k === pl.k) // um palco de cada
    const abre = pl.dia ?? ENTRETENIMENTO_DESDE, trava = diaAberto() < abre ? travaDia(abre) : feito ? 'Already built' : undefined
    if (!trava) acoes[`palco-${pl.k}`] = () => segura({ tipo: 'palco', k: pl.k, x: 0, y: 0 }, pl.preco)
    return botao(`palco-${pl.k}`, pl.nome, palcoPintado(pl.k), pl.preco, trava)
  }).join('')}</div>`
  if (abaLoja === 'decor') {
    for (const d of DECOR) acoes[d.k] = () => segura({ tipo: 'decor', k: d.k, x: 0, y: 0 }, d.preco)
    corpo = `<div class="lista">${DECOR.filter((d) => !d.festa).map((d) => botao(d.k, `${d.nome} +${d.fama}%`, props[d.k], d.preco, f < d.nivel ? `Needs ${d.nivel}% popularity` : undefined)).join('')}</div>`
  }
  if (abaLoja === 'comida') corpo = `<div class="lista">${[...RECEITAS].sort((a, b) => Number(a.dia > diaAberto() || soAlquimia(a)) - Number(b.dia > diaAberto() || soAlquimia(b))).map((r) => { // trancados no fim
    const trava = r.dia > diaAberto() ? travaDia(r.dia) : r.fornalha ? 'Ingredients · Furnace' : soAlquimia(r) ? 'Ingredients · Alchemy' : undefined
    if (!trava) acoes[`comida-${r.id}`] = () => colocar(r)
    return botao(`comida-${r.id}`, r.nome, icone(r.icone), r.dia <= diaAberto() && (r.fornalha || soAlquimia(r)) ? custoEm('', r) : precoLoja(r), trava, r.porcoes, precoVenda(r)) // feito em casa: mostra o custo dos ingredientes, não um preço de compra
  }).join('')}</div>`
  abrir(`<h2 class="painel-titulo">Shop · ${s.ouro}g</h2>
    <div class="abas abas-loja" role="tablist">${ABAS.map(([id, nome]) => `<button class="btn" role="tab" data-a="aba-${id}" aria-selected="${id === abaLoja}">${nome}</button>`).join('')}</div>
    ${corpo}`, acoes)
  caixa.classList.add('loja-painel') // mesmo tamanho e lugar em todas as abas
}
$('loja').addEventListener('click', () => ((balcaoAlvo = undefined), loja()))
/** Balcão vazio clicado: abre a loja na comida e o prato escolhido já vai para ele. */
let balcaoAlvo: number | undefined

// ---------------------------------------------------------------- loja rápida: coluna à esquerda com 4 itens da categoria; Q troca a categoria
const ABAS_RAPIDA: [Aba, string][] = [['moveis', 'Furniture'], ['oficina', 'Workshop'], ['utilidades', 'Utility'], ['atividades', 'Activities'], ['comida', 'Food']] // decoração só na loja grande
let abaRapida = 0, rapidaVista = ''
type ItemRapido = { nome: string; g: Grid; preco: number; venda?: number; trava?: string; faz: () => void }
function itensRapidos(): ItemRapido[] {
  const aba = ABAS_RAPIDA[abaRapida][0]
  if (ehAbaMovel(aba)) return itensDa(aba).slice(0, 5).map((it) => ({ nome: it.nome, g: it.g, preco: it.preco, trava: it.trava, faz: () => segura({ ...it.peca }, it.preco) })) // trancado aparece apagado, com o dia em que abre
  return RECEITAS.filter((r) => !soAlquimia(r) && !r.fornalha).sort((a, b) => Number(a.dia > diaAberto()) - Number(b.dia > diaAberto())).slice(0, 5) // liberados primeiro, os trancados completam os 5
    .map((r) => ({ nome: `${r.nome} ×${r.porcoes}`, g: icone(r.icone), preco: precoLoja(r), venda: precoVenda(r), trava: r.dia > diaAberto() ? travaDia(r.dia) : undefined, faz: () => ((balcaoAlvo = undefined), colocar(r)) }))
}
/** Redesenha só quando algo visível mudou (ouro, categoria, fama, peças, cor do tapete, madeira). */
function rapida() {
  const itens = itensRapidos(), chave = `${abaRapida}|${s.ouro}|${s.corTapete}|${s.madeira}|${itens.map((i) => `${i.preco}/${i.venda ?? ''}${i.trava ?? ''}`).join()}`
  if (chave === rapidaVista) return
  rapidaVista = chave
  $('rapida').innerHTML = `<button class="rapida-aba" data-r="aba" title="Change category (Q)"><span class="rapida-q"><i data-r="ant" aria-label="Previous category">◂</i><kbd>Q</kbd><i data-r="prox" aria-label="Next category">▸</i></span><small>${ABAS_RAPIDA[abaRapida][1]}</small></button>
    ${itens.map((it, k) => `<button class="btn rapida-slot${it.trava ? ' trancado' : ''}" data-r="${k}" title="${it.trava ? `${it.nome} · ${it.trava}` : `${it.nome} · ${it.preco}g${it.venda === undefined ? '' : ` · sells for ${it.venda}g each`} (${k + 1})`}" ${it.trava || it.preco > s.ouro ? 'disabled' : ''}><kbd class="rapida-num">${k + 1}</kbd>${svg(it.g, 24)}<span>${it.trava ? it.trava.replace('From day', 'Day') : `${it.preco}g`}</span></button>`).join('')}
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
  cerveja: ['#bf8c30', '#e0b250', '#f2e9d1'], // âmbar
  'cerveja-preta': ['#6f3025', '#8d6c22', '#bf8b30'], // escura
  suco: ['#b54343', '#d66f59', '#e8bf9b'], // frutas vermelhas
}
/** Barra fininha da mesa de alquimia, na cor da bebida: enquanto Henridu mistura (t < 0), listras correm. */
function barraAlquimia(x: number, topo: number, r: Receita, t: number) {
  const L = 24, H = 3, y = topo - 6, x0 = x - L / 2, [cor, brilho, bolha] = COR_BEBIDA[r.id] ?? ['#8a5c7e', '#85a9b5', '#f2e9d0']
  rect('#2c1e1b', x0 - 1, y - 1, L + 2, H + 2) // contorno
  rect('#382a26', x0, y, L, H) // vidro vazio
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
  if (s.ouro < precoLoja(r)) return som.erro()
  if (!balcoesVazios().length) return som.erro(), avisar('No empty counter: buy one in Workshop.')
  colocando = r
  modal.hidden = true
  const b = balcaoAlvo
  balcaoAlvo = undefined
  if (b !== undefined && !vivo[b].prato) { const [x0, y0, x1, y1] = caixaBalcao(b); return colocaEm((x0 + x1) / 2, (y0 + y1) / 2) }
  avisar(`Click an empty counter to place ${r.nome} (${precoLoja(r)}g, ${r.porcoes} servings).`)
}
function colocaEm(x: number, y: number) {
  const r = colocando!
  colocando = undefined
  const b = balcoesVazios().find((b) => dentro([x, y], caixaBalcao(b)))
  if (b === undefined) return avisar('Cancelled.')
  if (s.ouro < precoLoja(r)) return som.erro(), avisar('Not enough gold') // gastou em outro painel depois de escolher o prato
  gasta(precoLoja(r))
  vivo[b].prato = { receita: r, porcoes: r.porcoes }
  if (r === especialHoje()) hoje.barraca = true
  som.moeda()
  avisar(`${r.nome} on the counter.`)
}

/** Configurações: gerenciar o save. Apagar pede confirmação no próprio painel e recarrega o jogo do zero. */
function config(confirmar = false) {
  const velha = lerSave(ANTERIOR), livre = SAVES.find((n) => !noSlot(n)), tecla = (k: string, o: string) => `<span><kbd>${k}</kbd> ${o}</span>`
  abrir(`<h2 class="painel-titulo">Settings</h2>
    ${menu.hidden ? '<div class="linha"><button class="btn" data-a="menu">Main menu</button></div>' : ''}
    <h3>Sound</h3>
    <div class="config-sons">
      <label>♪ Effects <input type="range" id="vol-efeitos" min="0" max="100" step="10" value="${s.mudo ? 0 : Math.round(s.volEfeitos * 100)}" style="--v: ${s.mudo ? 0 : Math.round(s.volEfeitos * 100)}%"><b id="vol-efeitos-n">${s.mudo ? 'off' : `${Math.round(s.volEfeitos * 100)}%`}</b></label>
      <label>♫ Music <input type="range" id="vol-musica" min="0" max="100" step="10" value="${s.musica ? Math.round(s.volMusica * 100) : 0}" style="--v: ${s.musica ? Math.round(s.volMusica * 100) : 0}%"><b id="vol-musica-n">${s.musica ? `${Math.round(s.volMusica * 100)}%` : 'off'}</b></label>
    </div>
    <h3>Tips</h3>
    <div class="linha config-dicas"><button class="btn" data-a="dicas" aria-pressed="${!s.semDicas}">Tips <b>${s.semDicas ? 'off' : 'on'}</b></button><button class="btn" data-a="rever">Show all tips again</button></div>
    <h3>Controls</h3>
    <div class="config-teclas">${tecla('E', 'Shop')}${tecla('Q', 'Quick shop category')}${tecla('R', 'Arrange')}${tecla('K', 'Sell')}${tecla('Z', 'Zone')}${tecla('Ctrl Z', 'Undo')}${tecla('Ctrl Shift Z', 'Redo')}${tecla('Shift click', 'Copy a piece')}${tecla('Space', 'Pause')}${tecla('Esc', 'Close / settings')}${tecla('W A S D', 'Move camera (further from day 10)')}${tecla('- +', 'Zoom out / in (from day 10)')}${tecla('Drag', 'Move camera (touch)')}</div>
    <p class="muted small">Arrange mode: drag over the floor to select several pieces and move them together. Arrows/WASD move what is selected, Space places it, Enter is Done, Esc cancels.</p>
    <h3>Your tavern</h3>
    <div class="config-placar">
      <span><b>${s.dia}</b>day</span><span><b>${s.ouro}g</b>gold</span><span><b>${s.recorde}g</b>best day</span>
      <span><b>${rating()}</b>rating</span><span><b>${s.fama}%</b>popularity</span><span><b>${s.pecas.filter((p) => p.k !== 'vaga').length}</b>pieces</span>
    </div>
    <h3>Save</h3>
    <p class="muted small">Progress is saved in this browser when each day closes. Export it to a file to keep a copy or move it to another device.</p>
    ${velha ? `<div class="config-anterior">${fotoDe(velha) && '<img alt="">'}<span><small class="muted">Last deleted tavern</small><b></b><small class="muted">${livre ? `It goes to slot ${livre}, which is empty.` : lerSave(CHAVE) ? 'All slots are full: it swaps places with the one you have now.' : 'All slots are full: it takes the place of the one you have now, which is on day 1 and not saved yet, so that one will be lost.'}</small></span><button class="btn" data-a="traz">Bring it back</button></div>` : ''}
    ${confirmar
      ? `<p class="vermelho">Delete this tavern? ${lerSave(CHAVE) ? 'You can bring it back from here, until you delete another one.' : 'Day 1 is not saved yet, so it will be lost.'}</p>
        <div class="linha"><button class="btn" data-a="nao">Keep it</button><button class="btn" data-a="apaga">Yes, delete</button></div>`
      : `<div class="linha">${lerSave(CHAVE) ? '<button class="btn" data-a="exporta">Export to file</button>' : ''}<button class="btn" data-a="importa">Import from file</button><button class="btn perigo" data-a="pergunta">Delete this tavern</button></div>`}`, {
    exporta: () => exportaTaverna(slotAtual),
    importa: escolheArquivo,
    menu: () => {
      modal.hidden = true
      mostraMenu(true)
    },
    traz: () => {
      recuperaTaverna()
      location.reload()
    },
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
      apagaTaverna(slotAtual)
      location.reload()
    },
  })
  if (velha) {
    caixa.querySelector('.config-anterior b')!.textContent = resumoDoSave(velha)
    caixa.querySelector('.config-anterior img')?.setAttribute('src', fotoDe(velha))
  }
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
/** Tela cheia no celular, já deitada. O iPhone não deixa um site fazer isso: lá o caminho é a Tela de Início (ver manifest). */
const SEM_TELA_CHEIA = 'This browser has no fullscreen button. Tap Share, then Add to Home Screen, and open the game from there: it fills the screen. It starts a new save, apart from this one.'
async function telaCheia() {
  const deitar = document.querySelector('.girar-celular p')!
  try {
    await document.documentElement.requestFullscreen({ navigationUI: 'hide' })
  } catch { // sem suporte (iPhone) ou recusado
    if (matchMedia('(orientation: portrait)').matches) deitar.textContent = SEM_TELA_CHEIA
    else abrir(`<h2 class="painel-titulo">Fullscreen</h2><p>${SEM_TELA_CHEIA}</p>`, {})
    return
  }
  await (screen.orientation as unknown as { lock?: (o: string) => Promise<void> }).lock?.('landscape').catch(() => {}) // o iPad não trava: basta virar
}
$('tela').addEventListener('click', telaCheia)
document.querySelector('#deitar')!.addEventListener('click', telaCheia)

// ---------------------------------------------------------------- ajudantes (dia 14): um por função até o dia VARIOS_DESDE, trabalham sozinhos
const CANDIDATOS = [...ANOES.filter((a) => a.empregado), ...SO_AJUDANTES]
/** Um serviço qualquer; `vale` diz se ainda precisa ser feito. */
type Servico = { onde: Ponto; vale: () => boolean; faz: () => void }
type Estoque = { tipo: 'repor'; b: number } | { tipo: 'encomenda'; est: number; r: Receita } | { tipo: 'entrega'; est: number } | { tipo: 'lote'; sala: Comodo } | { tipo: 'guardado'; de: number; b: number } // guardado: do estoque `de` para o balcão `b`
type Ajudante = Ator & { servico?: Servico; lembra?: Map<number, Receita>; estoque?: Estoque; roubado?: number; quem: Anao; funcao: Funcao; alvo?: { tipo: 'mancha' | 'pegada'; ponto: Ponto } | { tipo: 'mesa'; cadeira: number } | { tipo: 'palco'; k: LugarPalco } | { tipo: 'pote'; pote: Peca }; preparo?: number; trabalho: number } // preparo: estação que o cozinheiro vai preparar
const ajudantes: Ajudante[] = []
const inicioAjudante = (): Ponto => [196, PORTA[1] + 4] // logo depois da porta de entrada
const novoAjudante = (id: string, funcao: Funcao): Ajudante => ({ quem: CANDIDATOS.find((a) => a.id === id)!, funcao, x: inicioAjudante()[0], y: inicioAjudante()[1], rota: [], trabalho: 0 })
/** Lugar de espera: o escolhido pelo jogador se ainda estiver em chão liberado, senão o padrão encostado na parede. */
const contratado = (id: string) => ajudantes.some((a) => a.quem.id === id)
/** Os que não são o primeiro da função deles (do dia VARIOS_DESDE): esperam depois dos primeiros. */
const extras = () => ajudantes.filter((a, i) => ajudantes.findIndex((o) => o.funcao === a.funcao) < i)
const chaveCasa = (a: Ajudante) => (extras().includes(a) ? a.quem.id : a.funcao)
const casaDe = (a: Ajudante) => { const c = s.casas[chaveCasa(a)], casa = c && corpoLivre(c[0], c[1], s.areas) ? c : casaPadrao(a); return casa && !isolado(casa) ? casa : undefined }
for (const m of Object.keys(s.margens) as Margem[]) s.margens[m] = Math.max(MARGEM.min, s.margens[m]), s.picos[m] = Math.max(PICO[0], s.picos[m]) // save antigo tinha desconto
for (const [f, v] of Object.entries(s.equipe) as [Funcao, string | string[]][]) { // save antigo: um id só; ajudante que não existe mais, ou que não faz mais essa função: vaga livre
  s.equipe[f] = [v].flat().filter((id) => CANDIDATOS.some((c) => c.id === id && (s.gratis || podeContratar(c.empregado!.tipo, f, diaAberto()))))
  for (const id of s.equipe[f]!) ajudantes.push(novoAjudante(id, f))
}
const tipoDe = (a: Ajudante) => EMPREGADOS[a.quem.empregado!.tipo]
const nivelDe = (a: Ajudante) => tipoDe(a).habilidades[a.funcao]
const rapidez = (a: Ajudante) => NIVEL[nivelDe(a)].rapidez * aula('trabalho')
/** Errou o serviço (kobold avoado, mágica que falha): vai ter de refazer. */
function errou(a: Ajudante) {
  if (!temEfeito(a.quem.empregado!.tipo, a.funcao) || Math.random() >= (tipoDe(a).falha ?? 0)) return false
  gesto('susto', a.x, a.y - 22)
  return true
}
/** Sem lugar escolhido: espera encostado na parede de cima, livre de móveis (pela esquerda, longe do canto da direita que fica sob os botões do topo), um ao lado do outro na ordem das abas do painel. */
function casaPadrao(a: Ajudante): Ponto | undefined {
  const f = a.funcao, funcoes = Object.keys(FUNCAO_DESDE) as Funcao[], iguais = ajudantes.filter((o) => o.funcao === f).indexOf(a)
  if (f === 'fazenda' && temFazenda()) { const [, y0, x1, y1] = caixaArea(PLOTS.find((k) => s.fazenda[k]?.uso === 'horta') ?? PLOTS.find((k) => s.fazenda[k])!); return [x1 + 4, (y0 + y1) / 2 + 12 * iguais] } // ao lado de um campo, do lado de lá da porta dos fundos
  const ok = (x: number, y: number) => corpoLivre(x, y, s.areas) && !s.pecas.some((p, i) => { if (rasa(p)) return false; const [x0, y0, x1, y1] = caixaDe(i); return x >= x0 - 14 && x <= x1 + 14 && y >= y0 - 2 && y <= y1 + 14 }) // folga larga: a comida e o número do balcão sobem por cima de quem fica logo atrás
  // parede de cima; cheia de balcões, a da direita, um embaixo do outro
  const lugares: Ponto[] = [...Array.from({ length: 34 }, (_, k): Ponto => [188 + k * 8, 46]), ...Array.from({ length: 8 }, (_, k): Ponto => [468, 76 + k * 16])]
  let antes: Ponto | undefined, falta = ajudantes.filter((o) => funcoes.indexOf(o.funcao) < funcoes.indexOf(f) && !(o.funcao === 'fazenda' && temFazenda())).length + iguais // quantos ficam antes dele
  for (const p of lugares) if (!(antes?.[1] === p[1] && p[0] < antes[0] + 16) && ok(...p)) { if (!falta--) return p; antes = p }
}
/** Alvo já é de alguém (Henridu na fila dele ou outro ajudante)? */
const jaTem = (ponto?: Ponto, cadeira?: number) => [henridu.tarefa, ...limpezas].some((t) => (ponto && (t?.tipo === 'mancha' || t?.tipo === 'pegada') && t.ponto === ponto) || (cadeira !== undefined && t?.tipo === 'mesa' && t.cadeira === cadeira))
  || ajudantes.some((o) => o.alvo && (ponto ? 'ponto' in o.alvo && o.alvo.ponto === ponto : 'cadeira' in o.alvo && o.alvo.cadeira === cadeira))
/** Sem fornecedor, o cozinheiro cuida sozinho da cerveja da cervejaria: quando a de um balcão está no fim, traz a do estoque ou começa outro lote, e leva o lote pronto para o balcão ou para o estoque. */
function cuidaCerveja(a: Ajudante): Servico[] {
  if (!indices('cervejaria').length || ajudantes.some((o) => o.funcao === 'estoque')) return []
  a.lembra ??= new Map()
  for (const b of indices('balcao')) { const r = vivo[b].prato?.receita; if (r) a.lembra.set(b, r) } // o balcão que esvaziou na frente dele continua com a mesma bebida
  const lista = indices('cervejaria').filter((i) => pronto(vivo[i]) && !estragou(vivo[i]) && lugarPara(vivo[i].receita!, rende(i)) !== undefined).map((i): Servico => {
    const p = s.pecas[i]
    return { onde: [p.x, p.y + 8], vale: () => s.pecas.includes(p) && pronto(vivo[s.pecas.indexOf(p)]) && !estragou(vivo[s.pecas.indexOf(p)]), faz: () => recolhe(s.pecas.indexOf(p)) }
  })
  for (const b of indices('balcao')) {
    const r = vivo[b].prato?.receita ?? a.lembra.get(b)
    if (!r || !r.cervejaria || (vivo[b].prato?.porcoes ?? 0) > POUCO || repetiria(b, r)) continue
    const de = depositoCom(r), balcao = s.pecas[b]
    if (de !== undefined) {
      const p = s.pecas[de], onde = () => [s.pecas.indexOf(p), s.pecas.indexOf(balcao)]
      lista.push({ onde: [p.x, p.y + 8], vale: () => onde().every((i) => i >= 0) && vivo[onde()[0]].guardado?.receita === r && (vivo[onde()[1]].prato?.receita ?? r) === r, faz: () => {
        const n = tiraDoDeposito(onde()[0], onde()[1])
        if (n) som.serve(), levando(a, r)
      } })
      continue
    }
    const livre = indices('cervejaria').find((i) => !vivo[i].receita && !vivo[i].espera), fazendo = s.pecas.some((_, i) => comPreparo(i) && (vivo[i].espera === r || vivo[i].receita === r))
    if (!aberto() || fazendo || livre === undefined || s.ouro < custoEm('cervejaria', r)) continue
    pagaPreparo('cervejaria', r)
    vivo[livre].espera = r // na próxima volta ele vai até lá preparar
  }
  return lista
}
/** Cozinheiro: prepara na fornalha e na mesa de alquimia no lugar do Henridu e joga fora o que estragou em qualquer estação. */
function cozinha2(a: Ajudante, dt: number) {
  const k = rapidez(a)
  const temServico = (i: number) => !!vivo[i] && (!!vivo[i].espera || estragou(vivo[i]))
  if (a.preparo !== undefined && !temServico(a.preparo)) a.preparo = undefined // o Henridu ou o jogador já fez
  if (a.servico) return atende(a, dt, () => [], 40, 1) // levando cerveja
  if (a.preparo === undefined) {
    const nossa = (i: number) => temServico(i) && !ajudantes.some((o) => o !== a && o.preparo === i) && ![henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'alquimia' && t.peca === i)
    const i = s.pecas.map((_, i) => i).filter((i) => cozinha(i) && nossa(i)).sort((p, q) => Math.hypot(s.pecas[p].x - a.x, s.pecas[p].y - a.y) - Math.hypot(s.pecas[q].x - a.x, s.pecas[q].y - a.y))[0]
    if (i === undefined) return atende(a, dt, () => cuidaCerveja(a), 40, 1) // sem preparo pendente: cuida da cerveja ou volta para o lugar de espera
    a.preparo = i
    a.rota = rota([a.x, a.y], [s.pecas[i].x, s.pecas[i].y + 8])
    a.trabalho = 0
  }
  if (!anda(a, 40 * k * dt)) return
  if ((a.trabalho += dt) < 1 / k) return // um instante arrumando os ingredientes
  const i = a.preparo!, v = vivo[i], p = s.pecas[i]
  a.preparo = undefined
  if (estragou(v)) return (v.receita = undefined), som.limpa(), flutua('Spoiled! Thrown out', p.x, p.y - 30, '#dfb250')
  if (!v.espera) return
  v.receita = v.espera
  v.espera = undefined
  v.t = -PREPARO / k // cozinheiro rápido prepara mais rápido
  som.borbulha()
  gesto('fumaca', p.x, p.y - 18, { cor: p.tipo === 'fornalha' ? '#b9a689' : '#85a9b5' })
}
/** Fornecedor: repõe o balcão perto de acabar (do estoque, se tiver o prato; senão compra pronto), pede ao cozinheiro bebida e prato complexo, e leva o que ficou pronto (vinho e peixe do prédio de cima também) para o balcão. Balcão vazio: só recebe do estoque um prato que nenhum balcão serve. */
function fornece(a: Ajudante, dt: number) {
  const k = rapidez(a), goblin = ehGoblin(a.quem)
  const estacoes = (r: Receita): Tipo[] => (r.fornalha ? ['fornalha'] : [...(r.cervejaria ? ['cervejaria' as const] : []), ...(daAlquimia(r) ? ['alquimia' as const] : []), ...(temInsumos(r, s.insumos) && !daAlquimia(r) ? [r.onde] : [])]) // na ordem de preferência; com matéria-prima na despensa, forno e barril também
  const fazendo = (r: Receita) => s.pecas.some((_, i) => vivo[i].espera === r || vivo[i].receita === r)
  const longe = (i: number) => Math.hypot(s.pecas[i].x - a.x, s.pecas[i].y - a.y)
  // lembra o prato de cada balcão que viu com comida; balcão que já estava vazio quando foi contratado fica vazio
  a.lembra ??= new Map()
  for (const b of indices('balcao')) { const r = vivo[b].prato?.receita; if (r) semReposicao(r.id) && depositoCom(r) === undefined ? a.lembra.delete(b) : a.lembra.set(b, r) } // balcão que passou a servir vinho ou peixe fica vago para o próximo lote, a não ser que haja mais no estoque
  for (const [b, r] of a.lembra) if (repetiria(b, r)) a.lembra.delete(b) // outro balcão já serve o prato: este fica vago
  const pratoDe = (b: number) => vivo[b].prato?.receita ?? a.lembra!.get(b)
  if (!a.estoque) {
    const outros = ajudantes.flatMap((o) => (o !== a && o.estoque ? [o.estoque] : [])) // o que outro fornecedor já foi buscar
    const pronta = s.pecas.map((_, i) => i).filter((i) => !outros.some((e) => e.tipo === 'entrega' && e.est === i) && pronto(vivo[i]) && !estragou(vivo[i]) && (comPreparo(i) || !!vivo[i].receita!.usa) && lugarPara(vivo[i].receita!, rende(i)) !== undefined).sort((p, q) => longe(p) - longe(q))[0]
    const sobra = (b: number) => vivo[b].prato?.porcoes ?? 0
    const baixo = indices('balcao').filter((b) => pratoDe(b) && sobra(b) <= POUCO && !outros.some((e) => (e.tipo === 'repor' || e.tipo === 'guardado') && e.b === b) && (!semReposicao(pratoDe(b)!.id) || depositoCom(pratoDe(b)!) !== undefined)).sort((p, q) => sobra(p) - sobra(q))
    const lote = salas.find((c) => lotePronto(c) && !outros.some((e) => e.tipo === 'lote' && e.sala.sala === c.sala) && !(henridu.tarefa?.tipo === 'anexo' && henridu.tarefa.sala.sala === c.sala) && lugarPara(produto(c)!, porcoesLote(c)) !== undefined) // vinho ou peixe pronto e com lugar que caiba
    // vinho ou peixe pronto e sem balcão nenhum: deixa acabar os que estão no fim, um por produto, em vez de repor
    const semBalcao = new Set(salas.filter(lotePronto).map((c) => produto(c)!).filter((r) => lugarPara(r, r.porcoes) === undefined && !indices('balcao').some((b) => vivo[b].prato?.receita === r))).size
    if (pronta !== undefined) a.estoque = { tipo: 'entrega', est: pronta }
    else if (lote) a.estoque = { tipo: 'lote', sala: lote }
    else for (const b of baixo.slice(semBalcao)) {
      const r = pratoDe(b)!, de = depositoCom(r)
      if (de !== undefined) { a.estoque = { tipo: 'guardado', de, b }; break } // já está feito e pago: não compra nem cozinha
      const caseiro = (r.cervejaria && indices('cervejaria').length > 0) || temInsumos(r, s.insumos) // com cervejaria ou matéria-prima, é feito em casa
      if (!soAlquimia(r) && !caseiro) { a.estoque = { tipo: 'repor', b }; break }
      if (fazendo(r) || outros.some((e) => e.tipo === 'encomenda' && e.r === r)) continue // já está sendo feito
      const est = estacoes(r).flatMap((tipo) => s.pecas.flatMap((p, i) => (p.tipo === tipo ? [i] : []))).find((i) => !vivo[i].receita && !vivo[i].espera && !outros.some((e) => e.tipo === 'encomenda' && e.est === i))
      if (est !== undefined && s.ouro >= custoEm(s.pecas[est].tipo, r)) { a.estoque = { tipo: 'encomenda', est, r }; break }
      if (!soAlquimia(r)) { a.estoque = { tipo: 'repor', b }; break } // estação ocupada ou não há: compra pronta
    }
    if (!a.estoque) { // prato do estoque que nenhum balcão serve: vai para um balcão que está vazio desde antes
      const b = balcoesVazios().find((b) => !a.lembra!.has(b) && !outros.some((e) => (e.tipo === 'repor' || e.tipo === 'guardado') && e.b === b))
      const de = indices('deposito').find((d) => { const r = vivo[d].guardado?.receita; return !!r && !indices('balcao').some((i) => pratoDe(i) === r) && !outros.some((e) => e.tipo === 'guardado' && vivo[e.de]?.guardado?.receita === r) })
      if (b !== undefined && de !== undefined) a.estoque = { tipo: 'guardado', de, b }
    }
    if (!a.estoque) {
      const casa = casaDe(a)
      if (casa && !a.rota.length && !('ate' in a.rota) && Math.hypot(casa[0] - a.x, casa[1] - a.y) > 4) a.rota = rota([a.x, a.y], casa)
      return void anda(a, 40 * dt)
    }
    const e = a.estoque, frente = (i: number, d: number): Ponto => [s.pecas[i].x, s.pecas[i].y + d]
    a.rota = rota([a.x, a.y], e.tipo === 'lote' ? passagem(e.sala) : e.tipo === 'repor' ? frente(e.b, 18) : frente(e.tipo === 'guardado' ? e.de : e.est, 8))
    if (e.tipo === 'guardado' && a.rota.length) a.rota.push(...rota(a.rota.at(-1)!, frente(e.b, 18))) // passa no estoque e segue para o balcão
  }
  if (!anda(a, 40 * k * dt)) return
  const e = a.estoque
  a.estoque = undefined
  if (errou(a)) return
  if (e.tipo === 'lote') return pegaLote(e.sala)
  if (e.tipo === 'guardado') {
    const r = vivo[e.de]?.guardado?.receita, n = r ? tiraDoDeposito(e.de, e.b) : 0
    if (n) som.serve(), levando(a, r!)
    return
  }
  if (e.tipo === 'repor') {
    const pr = vivo[e.b]?.prato, r = pr?.receita ?? a.lembra.get(e.b)
    if (!r || semReposicao(r.id) || soAlquimia(r) || repetiria(e.b, r)) return // no caminho, outro prato ocupou o balcão (este não se compra pronto) ou outro balcão recebeu o prato
    const n = Math.max(0, Math.min(r.porcoes, MAX_BALCAO - (pr?.porcoes ?? 0))), custa = (precoLoja(r) * n) / r.porcoes, preco = Math.ceil(custa * (goblin ? 1.3 : 1)) // goblin embolsa o troco
    if (!n || s.ouro < preco) return
    gasta(preco)
    if (goblin) a.roubado = (a.roubado ?? 0) + preco - Math.ceil(custa) // dá para cobrar dele, como nas gorjetas
    if (pr) pr.porcoes += n
    else vivo[e.b].prato = { receita: r, porcoes: n } // ficou vazio na frente dele: põe de novo
    som.moeda(), levando(a, r)
    return
  }
  const v = vivo[e.est], p = s.pecas[e.est]
  if (e.tipo === 'entrega') {
    if (!v?.receita || !pronto(v) || estragou(v)) return
    const onde = guarda(v.receita, rende(e.est))
    if (!onde) return
    flutua(`${v.receita.nome} ${onde}!`, p.x, p.y - 30, '#a8b46a')
    v.receita = undefined
    som.serve()
    return
  }
  if (!v || v.receita || v.espera || s.ouro < custoEm(p.tipo, e.r)) return
  pagaPreparo(p.tipo, e.r)
  if (!comPreparo(e.est)) { // forno e barril não pedem preparo: já vai ao fogo
    v.receita = e.r, v.t = 0, som.chiado()
    return
  }
  v.espera = e.r
  if (!temCozinheiro()) limpezas.push({ tipo: 'alquimia', peca: e.est }) // sem cozinheiro, o Henridu prepara
  flutua(`${temCozinheiro() ? 'Cook' : 'Henridu'}, make ${e.r.nome}!`, p.x, p.y - 30, '#e5b74b')
}
/** Fazendeiro, segurança e consertador: vai no serviço mais perto, faz e volta para o lugar de espera. */
function atende(a: Ajudante, dt: number, lista: () => Servico[], passo: number, tempo: number) {
  const k = rapidez(a)
  if (a.servico && !a.servico.vale()) a.servico = undefined, a.rota = [] // alguém já fez
  if (!a.servico) {
    const longe = (x: Servico) => Math.hypot(x.onde[0] - a.x, x.onde[1] - a.y)
    a.servico = lista().filter((x) => !ajudantes.some((o) => o !== a && o.servico?.onde[0] === x.onde[0] && o.servico.onde[1] === x.onde[1])).sort((p, q) => longe(p) - longe(q))[0] // cada um no seu
    if (!a.servico) {
      const casa = casaDe(a)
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
/** O fazendeiro só colhe para um balcão que já tem o prato ou para o estoque: os balcões vazios ficam para o fornecedor. */
const temOnde = (r: Receita, porcoes: number) => lugarPara(r, porcoes, true) !== undefined
/** A matéria-prima que sai deste terreno, se é o que sai dele. */
const insumoDe = (p: Plot) => CRIACOES[p.uso] ?? CULTURAS.find((c) => c.id === p.cultura)?.da
const cabeColheita = (p: Plot) => { const k = insumoDe(p); return k ? cabeNaDespensa(k) > 0 : temOnde(RECEITAS.find((r) => r.id === p.cultura)!, COLHEITA) }
const iconeColheita = (p: Plot) => { const k = insumoDe(p); return icone(k ?? RECEITAS.find((r) => r.id === p.cultura)!.icone) }
/** Rega, colhe e replanta o que o jogador plantou por último em cada campo. O que está na fila do Henridu fica com ele. */
const servicosFazenda = () => PLOTS.flatMap((k): Servico[] => {
  const p = s.fazenda[k]
  if (!p || (!ehCanteiro(p.uso) && !CRIACOES[p.uso]) || [henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'horta' && t.k === k)) return []
  const acao = proximaAcao(p), planta = CULTURAS.find((c) => c.id === p.ultima)
  const cabe = () => acao !== 'colher' || cabeColheita(p)
  if (acao === 'esperar' || (acao === 'escolher' && (!planta || s.ouro < planta.custo)) || !cabe()) return []
  return [{ onde: pontoPlot(k), vale: () => proximaAcao(p) === acao && cabe(), faz: () => {
    if (acao === 'escolher') { if (s.ouro < planta!.custo) return; gasta(planta!.custo), Object.assign(p, { cultura: planta!.id, fase: 'plantar', t: 0 }) }
    cuidaHorta(k, true)
  } }]
})
/** Sem nada nas hortas, o fazendeiro colhe as macieiras perto da rua, também só para onde já tem maçãs: não gasta um estoque vazio com elas. */
const servicosMaca = () => ARVORES.flatMap(([x, y], k): Servico[] => {
  const vale = () => { const b = temMaca(k) && !indoColher(k) ? lugarPara(MACA, MACAS_POR_ARVORE, true) : undefined; return b !== undefined && !!(vivo[b].prato ?? vivo[b].guardado) }
  return x > 0 && x < 160 && y > -70 && y < 290 && vale() ? [{ onde: peDaArvore(k), vale, faz: () => colheMaca(k, true) }] : []
})
/** Acorda o dorminhoco (sai sem gorjeta e o copo já vai junto) e tira o pedido da fila, para o outro não ir à toa. */
function acorda(c: Cliente) {
  if (henridu.tarefa?.tipo === 'acorda' && henridu.tarefa.quem === c) henridu.tarefa = undefined, henridu.rota = []
  const k = limpezas.findIndex((t) => t.tipo === 'acorda' && t.quem === c)
  if (k >= 0) limpezas.splice(k, 1)
  if (c.estado === 'dormindo') gesto('susto', c.x, c.y - 20), termina(c, 0, true)
}
/** O lugar deste dorminhoco faz falta: alguém espera, já tem prato para ele, não há outro lugar e o deste serve. */
function requisitado(d: Cliente) {
  if (d.estado !== 'dormindo' || d.cadeira < 0) return false
  const senta = (c: Cliente) => c.grupo ? !!assentosJuntos(c.grupo.filter((o) => o.cadeira < 0 && o.estado !== 'saindo').length, c.publico) : livres(c.publico, false, c.sozinho, ehBebida(c.pedido ?? c.quer)).length > 0
  const semLugar = clientes.filter((c) => (c.estado === 'esperando' || c.estado === 'fila') && c.cadeira < 0 && indices('balcao').some((b) => serve(c, b)) && !senta(c))
  if (!semLugar.length) return false
  vivo[d.cadeira].cliente = undefined // só experimenta: como ficaria sem ele
  const serviria = semLugar.some(senta)
  vivo[d.cadeira].cliente = d
  return serviria
}
/** Brigas primeiro; depois quem o jogador mandou acordar (Henridu ou ele, quem chegar antes) e quem dorme num lugar que faz falta; sem nada disso, cobra o ajudante goblin que já embolsou um bom punhado. */
function servicosSeguranca(a: Ajudante): Servico[] {
  if (brigas.length) return brigas.map((g) => ({ onde: [g.a.x, g.a.y + 8], vale: () => brigas.includes(g), faz: () => (separa(g), som.pronto(), gesto('impacto', a.x, a.y - 22)) }))
  const sono = [henridu.tarefa, ...limpezas].flatMap((t) => (t?.tipo === 'acorda' && t.quem.estado === 'dormindo' ? [t.quem] : [])) // só quem o jogador mandou acordar: a soneca inteira dá gorjeta dobrada, e só perde para um lugar que faz falta
  if (sono.length) return sono.map((c) => ({ onde: [c.x, c.y + 10], vale: () => !brigas.length && c.estado === 'dormindo', faz: () => acorda(c) }))
  const falta = clientes.filter(requisitado)
  if (falta.length) return falta.map((c) => ({ onde: [c.x, c.y + 10], vale: () => !brigas.length && requisitado(c), faz: () => acorda(c) }))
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
  preco ? flutua(`-${preco}g`, p.x, p.y - 18, '#dfb250') : undefined
  gesto('brilho', p.x, p.y - 8)
}
/** Toma de volta 80% do que o ajudante goblin embolsou. */
function cobra(g: Ajudante) {
  const volta = Math.floor((g.roubado ?? 0) * 0.8)
  g.roubado = 0
  if (volta) s.ouro += volta, hoje.gorjetas += volta, som.moeda(), explode(g.x, g.y - 10, 8, OURO), moedas(g.x, g.y - 18, volta)
  else flutua('Nothing on him', g.x, g.y - 22, '#8e7d66')
}
/** As cadeiras da mesma mesa (banco e cadeira sem mesa: só ela). */
const daMesa = (ci: number) => { const mi = mesaDa(ci); return mi < 0 ? [ci] : indices('cadeira').filter((c) => mesaDa(c) === mi) }
const semBriga = () => ajudantes.some((a) => a.funcao === 'seguranca' && a.quem.empregado!.tipo === 'troll')
function trabalha(a: Ajudante, dt: number) {
  if (!corpoLivre(a.x, a.y, s.areas, 0)) [a.x, a.y] = inicioAjudante(), a.rota = [] // pé dentro de área trancada (só o pé: andando rente à borda é normal): volta para a entrada
  if (a.funcao === 'cozinha') return cozinha2(a, dt)
  if (a.funcao === 'estoque') return fornece(a, dt)
  if (a.funcao === 'fazenda') return atende(a, dt, () => { const horta = servicosFazenda(); return horta.length ? horta : servicosMaca() }, 40, 0.8)
  if (a.funcao === 'seguranca') return atende(a, dt, () => servicosSeguranca(a), 60, 0) // corre: a briga não espera
  if (a.funcao === 'conserto') return atende(a, dt, () => servicosConserto(a), 40, 3)
  const k = rapidez(a)
  if (a.alvo && (a.alvo.tipo === 'pote' ? !potes.get(a.alvo.pote) || indoAoPote(a.alvo.pote) : a.alvo.tipo === 'palco' ? !gorjetaPalco[a.alvo.k] || !posPalco(a.alvo.k) : a.alvo.tipo === 'mesa' ? !vivo[a.alvo.cadeira]?.resto || vivo[a.alvo.cadeira].resto!.limpar : !(a.alvo.tipo === 'mancha' ? sujeira : pegadas).includes(a.alvo.ponto))) a.alvo = undefined // sumiu ou o Henridu pegou
  if (!a.alvo) {
    // o capataz (Torvik) lê o salão: serviço perto de quem está esperando vale como se estivesse bem mais perto
    const urgente = (p: Ponto) => a.quem.empregado!.tipo === 'mestre' && clientes.some((c) => (c.estado === 'esperando' || c.estado === 'indo') && Math.hypot(c.x - p[0], c.y - p[1]) < 40) ? 120 : 0
    const custo = (p: Ponto) => Math.hypot(p[0] - a.x, p[1] - a.y) - urgente(p)
    const perto = <T,>(xs: T[], pos: (x: T) => Ponto) => xs.sort((p, q) => custo(pos(p)) - custo(pos(q)))[0]
    if (a.funcao === 'limpeza') {
      const sujos = [...(s.dia >= SUJEIRA_DESDE ? sujeira.map((p) => ({ tipo: 'mancha' as const, ponto: p })) : []), ...pegadas.map((p) => ({ tipo: 'pegada' as const, ponto: p }))].filter((x) => !jaTem(x.ponto) && !isolado(x.ponto))
      a.alvo = perto(sujos, (x) => x.ponto)
    } else {
      const deOutro = ajudantes.flatMap((o) => (o.alvo?.tipo === 'mesa' ? daMesa(o.alvo.cadeira) : [])) // outro coletor já vai levar a mesa inteira
      const mesas = indices('cadeira').filter((ci) => vivo[ci].resto && !vivo[ci].resto!.limpar && !jaTem(undefined, ci) && !deOutro.includes(ci))
      const palcos = (Object.keys(gorjetaPalco) as LugarPalco[]).filter((k) => posPalco(k) && !ajudantes.some((o) => o.alvo?.tipo === 'palco' && o.alvo.k === k)) // moedas no palco
      const cheios = [...potes].filter(([p, v]) => v >= POTE_MAX / 2 && !indoAoPote(p) && !ajudantes.some((o) => o.alvo?.tipo === 'pote' && o.alvo.pote === p)).map(([p]) => p) // pote pela metade já vale a viagem
      const ondeE = (x: { tipo: 'mesa'; cadeira: number } | { tipo: 'palco'; k: LugarPalco } | { tipo: 'pote'; pote: Peca }): Ponto => x.tipo === 'pote' ? peDoPote(x.pote) : x.tipo === 'mesa' ? [s.pecas[x.cadeira].x, s.pecas[x.cadeira].y + 8] : pePalco(x.k)
      a.alvo = perto([...mesas.map((ci) => ({ tipo: 'mesa' as const, cadeira: ci })), ...palcos.map((k) => ({ tipo: 'palco' as const, k })), ...cheios.map((pote) => ({ tipo: 'pote' as const, pote }))], ondeE)
    }
    if (!a.alvo) { // sem serviço: volta para o lugar de espera (se tiver um) e fica por ali
      const casa = casaDe(a)
      if (casa && !a.rota.length && !('ate' in a.rota) && Math.hypot(casa[0] - a.x, casa[1] - a.y) > 4) a.rota = rota([a.x, a.y], casa)
      return void anda(a, 40 * dt)
    }
    a.rota = rota([a.x, a.y], a.alvo.tipo === 'mesa' ? [s.pecas[a.alvo.cadeira].x, s.pecas[a.alvo.cadeira].y + 8] : a.alvo.tipo === 'palco' ? pePalco(a.alvo.k) : a.alvo.tipo === 'pote' ? peDoPote(a.alvo.pote) : a.alvo.ponto)
    a.trabalho = 0
  }
  if (!anda(a, 40 * k * dt)) return
  if ((a.trabalho += dt) < 1.2 / k) return // um tempinho limpando ou recolhendo
  const alvo = a.alvo!
  a.alvo = undefined
  if (errou(a)) return
  if (alvo.tipo === 'pote') {
    const v = potes.get(alvo.pote) ?? 0, leva = Math.round(v * (tipoDe(a).rouba ?? 0))
    potes.set(alvo.pote, v - leva)
    esvaziaPote(alvo.pote)
    if (leva) a.roubado = (a.roubado ?? 0) + leva
  } else if (alvo.tipo === 'palco') {
    const v = gorjetaPalco[alvo.k] ?? 0, leva = Math.round(v * (tipoDe(a).rouba ?? 0))
    gorjetaPalco[alvo.k] = v - leva // o goblin some com a parte dele
    recolhePalco(alvo.k)
    if (leva) a.roubado = (a.roubado ?? 0) + leva
  } else if (alvo.tipo === 'mesa') {
    som.limpa()
    for (const ci of daMesa(alvo.cadeira)) { // leva tudo da mesa de uma vez, menos o que o jogador deixou para o Henridu
      const resto = vivo[ci].resto, [px, py] = pratoEm(ci)
      if (!resto || resto.limpar) continue
      vivo[ci].resto = undefined
      if (resto.gorjeta) {
        const leva = Math.round(resto.gorjeta * (tipoDe(a).rouba ?? 0)), fica = resto.gorjeta - leva
        s.ouro += fica
        hoje.gorjetas += fica
        moedas(px, py - 6, fica)
        if (leva) (a.roubado = (a.roubado ?? 0) + leva), dica('goblin', 'The goblin pockets part of the tips! Click the goblin and Henridu will get most of it back.')
      } else gesto('brilho', px, py - 4)
    }
  } else {
    const lista = alvo.tipo === 'mancha' ? sujeira : pegadas, i = lista.indexOf(alvo.ponto)
    if (i >= 0) lista.splice(i, 1), som.limpa(), explode(alvo.ponto[0], alvo.ponto[1], 8, AGUA, 25)
  }
}
/** Quando cada um foi contratado hoje; quem não está aqui trabalha desde a abertura. */
const contratadoEm = new Map<string, number>()
/** Dispensado: fica anotado o salário da parte do dia que trabalhou, pago no fechamento. */
function acerta(id: string) {
  const f = folha().find((f) => f.id === id)
  if (f) hoje.devidos[id] = salarioParcial(f.valor, contratadoEm.get(id) ?? 0, relogio, hoje.devidos[id])
}
/** Todo mundo que recebe no fim do dia: ajudantes e artistas em cena. */
const folha = () => [
  ...ajudantes.map((a) => ({ id: a.quem.id, nome: a.quem.nome, funcao: a.funcao as Funcao | undefined, g: rosto(a.quem, 'neutro'), valor: s.gratis ? 0 : salarioDe(a.quem.empregado!.tipo, a.funcao) })),
  ...artistasNoPalco().map((a) => ({ id: a.id, nome: a.nome, funcao: undefined, g: a.g(), valor: a.cache })),
]
const salarios = () => folha().reduce((n, a) => n + a.valor, 0)
/** O que falta pagar a quem foi dispensado hoje. Recontratado, recebe o dia inteiro: só conta o que passar disso. */
const acertos = () => { const f = folha(); return Object.entries(hoje.devidos).reduce((n, [id, v]) => n + Math.max(0, Math.round(v) - (f.find((a) => a.id === id)?.valor ?? 0)), 0) }

// ---------------------------------------------------------------- entretenimento (dia 16): um artista em cada palco; quanto mais graça, mais os anões compram de novo
type Artista = { id: string; palco: Palco; nome: string; tipo: string; desc: string; cache: number; graca: number | 'sorte' | 'copia'; g: (h?: Expressao) => Grid; vip?: string; licao?: Licao; forca?: number } // licao: professor, no palco de ensino; forca: lutador da arena, de 1 a 5
const ARTISTAS: Artista[] = [
  { id: 'fizz', palco: 'magia', nome: 'Fizzwick the Fumbler', tipo: 'Failed dwarf', desc: 'Half the tricks go wrong', cache: 6, graca: 1, g: () => dwarfSprite('Fizzwick', 'Peasant', 'neutro', { cabelo: '#94661c', barba: 'curta', roupa: '#8b5a7c' }) },
  { id: 'aldra', palco: 'magia', nome: 'Aldra Runebeard', tipo: 'Dwarf sorcerer', desc: 'Sparks and vanishing mugs', cache: 14, graca: 2, g: () => dwarfSprite('Aldra', 'Mage', 'neutro', { cabelo: '#fef5dc', barba: 'cheia', roupa: '#304666' }) },
  { id: 'oakhart', palco: 'magia', nome: 'Oakhart the Druid', tipo: 'Druid', desc: 'Makes the tables bloom', cache: 22, graca: 3, g: () => DRUIDA_G },
  { id: 'brina', palco: 'musica', nome: 'Brina Off-Key', tipo: 'Failed dwarf', desc: 'Loud, not always in tune', cache: 6, graca: 1, g: () => dwarfSprite('Brina', 'Peasant', 'neutro', { cabelo: '#bb3c3c', barba: 'nenhuma', longo: true, roupa: '#94661c' }) },
  { id: 'gorrim', palco: 'musica', nome: 'Gorrim Songbeard', tipo: 'Dwarf singer', desc: 'Old mining songs everyone knows', cache: 14, graca: 2, g: () => dwarfSprite('Gorrim', 'Bard', 'neutro', { cabelo: '#382a27', barba: 'cheia', roupa: '#892732' }) },
  { id: 'scarlett', palco: 'musica', nome: 'Scarlett', tipo: 'Star (VIP)', desc: 'The whole town comes to hear her', cache: 24, graca: 3, vip: 'scarlett', g: () => rosto(ANOES.find((a) => a.id === 'scarlett')!, 'neutro') },
  { id: 'nix', palco: 'piadas', nome: 'Nix the Goblin', tipo: 'Goblin', desc: 'Some days hilarious, some days awful', cache: 5, graca: 'sorte', g: () => GOBLIN },
  { id: 'tikki', palco: 'piadas', nome: 'Tikki the Kobold', tipo: 'Kobold', desc: 'Sharp jokes, good timing', cache: 14, graca: 2, g: () => arteTaverna.kobold },
  { id: 'grumbo', palco: 'piadas', nome: 'Grumbo the Orc', tipo: 'Orc', desc: 'Huge laugh, bigger jokes', cache: 22, graca: 3, g: () => arteTaverna.orc },
  { id: 'orsik', palco: 'ensino', nome: 'Orsik Chalkbeard', tipo: 'Manners teacher', desc: 'Guests wait 25% longer for food', cache: 14, graca: 1, licao: 'modos', g: () => dwarfSprite('Orsik', 'Scholar', 'neutro', { cabelo: '#fef6dd', pele: '#eec4a0', barba: 'longa', cabeca: 'aba', detalhe: '#e2b54d', roupa: '#314666' }) },
  { id: 'maela', palco: 'ensino', nome: 'Maela Ladlewise', tipo: 'Cooking teacher', desc: 'Food and drinks cook 25% faster', cache: 18, graca: 1, licao: 'cozinha', g: () => dwarfSprite('Maela', 'Cook', 'neutro', { cabelo: '#8b2430', pele: '#a86a50', barba: 'nenhuma', longo: true, cabeca: 'lenco', detalhe: '#b44343', roupa: '#f1e9d0' }) },
  { id: 'brunhild', palco: 'ensino', nome: 'Brunhild Drillhammer', tipo: 'Work teacher', desc: 'Your staff works 25% faster', cache: 22, graca: 1, licao: 'trabalho', g: () => dwarfSprite('Brunhild', 'Hammerdwarf', 'neutro', { cabelo: '#e6b84a', pele: '#edc3a0', barba: 'nenhuma', trancas: true, roupa: '#88412b' }) },
  { id: 'pip', palco: 'arena', nome: 'Pip Underfoot', tipo: 'Halfling', desc: 'Small, cheap and stubborn', cache: 25, graca: 1, forca: 2, g: () => HALFLING_G },
  { id: 'brokk', palco: 'arena', nome: 'Brokk Stonefist', tipo: 'Dwarf brawler', desc: 'Bare hands, hard head', cache: 30, graca: 1, forca: 3, g: (h = 'neutro') => dwarfSprite('Brokk', 'Peasant', h, { cabelo: '#ba3d3d', pele: '#bba78a', barba: 'trancas', careca: true, tapaOlho: true, roupa: '#93661c' }) },
  { id: 'vex', palco: 'arena', nome: 'Vex Manyfaces', tipo: 'Changeling', desc: 'Turns into its rival', cache: 40, graca: 'copia', forca: 2, g: () => CHANGELING_G },
  { id: 'sable', palco: 'arena', nome: 'Sable Nineclaw', tipo: 'Tabaxi', desc: 'Lands on all fours', cache: 45, graca: 2, forca: 3, g: () => TABAXI_G },
  { id: 'sigrun', palco: 'arena', nome: 'Sigrun Axebraid', tipo: 'Dwarf axe fighter', desc: 'Quick with an axe', cache: 50, graca: 2, forca: 4, g: (h = 'neutro') => dwarfSprite('Sigrun', 'Axedwarf', h, { cabelo: '#e5b74a', pele: '#edc3a0', barba: 'nenhuma', trancas: true, roupa: '#52748a' }) },
  { id: 'hargrim', palco: 'arena', nome: 'Hargrim Ironwall', tipo: 'Dwarf champion', desc: 'The crowd knows every scar', cache: 60, graca: 3, forca: 3, g: (h = 'neutro') => dwarfSprite('Hargrim', 'Hammerdwarf', h, { cabelo: '#fef5dc', pele: '#a86a50', barba: 'longa', roupa: '#882733' }) },
  { id: 'rhazek', palco: 'arena', nome: 'Rhazek Bronzemaw', tipo: 'Dragonborn', desc: 'Bronze scales, hot temper', cache: 65, graca: 3, forca: 4, g: () => DRACONATO_G },
  { id: 'morgath', palco: 'arena', nome: 'Morgath Ironhorn', tipo: 'Minotaur', desc: 'The strongest of them all', cache: 80, graca: 3, forca: 5, g: () => MINOTAURO_G },
]
const artistaDe = (id: string) => ARTISTAS.find((a) => a.id === id)!
/** Os contratados da arena, na ordem: o primeiro luta à esquerda. */
const naArena = () => (posPalco('arena') ? s.lutadores.map(artistaDe) : [])
const temLuta = () => naArena().length === 2
const rivalDe = (a: Artista) => naArena().find((o) => o !== a)
/** O changeling vira o rival depois do primeiro golpe: vale a força e a graça dele. */
const forcaDe = (a: Artista) => (a.graca === 'copia' ? rivalDe(a)?.forca : a.forca) ?? 1
/** A graça do goblin muda a cada dia (0 a 3). */
let sorteGoblin = Math.floor(Math.random() * 4)
const gracaDe = (a: Artista): number => (a.palco === 'arena' && !temLuta() ? 0 : a.graca === 'copia' ? gracaDe(rivalDe(a)!) : a.graca === 'sorte' ? sorteGoblin : a.graca) // um lutador sozinho não dá show
const palcoDe = (k: Palco) => s.pecas.findIndex((p) => p.tipo === 'palco' && p.k === k)
/** Onde se toca: um palco do salão (pelo tipo) ou o palco grande de um terreno (`g` + número da área). */
type LugarPalco = Palco | `g${number}`
/** Pé do palco, ou undefined se ele não existe mais. */
function posPalco(l: LugarPalco): Ponto | undefined {
  if (l[0] === 'g') { const k = Number(l.slice(1)); if (s.fazenda[k]?.uso !== 'palco' || palcoGrandeDe(k)[0] !== k) return; const [x0, , x1, y1] = caixaGrande(k); return [(x0 + x1) / 2, y1 - 24] }
  const g = l === 'arena' ? arenaGrande() : undefined // com a arena grande, é lá que se luta, não na do salão
  if (g !== undefined) { const [x0, , x1, y1] = caixaArena()!; return [(x0 + x1) / 2, y1 - 29] }
  const p = s.pecas[palcoDe(l as Palco)]
  return p && [p.x, p.y]
}
/** Os terrenos da arena grande (um, ou dois lado a lado, que viram um ringue só), da esquerda para a direita. */
const arenas = () => PLOTS.filter((k) => s.fazenda[k]?.uso === 'arena').sort((a, b) => caixaArea(a)[0] - caixaArea(b)[0])
/** O terreno da arena grande (o da esquerda), se houver. */
const arenaGrande = () => arenas()[0]
const arenaDupla = () => arenas().length > 1
/** Os palcos grandes da fazenda: cada um é um terreno ou dois lado a lado (o palco gigante). */
const palcosGrandes = () => juntaPalcos(PLOTS.filter((k) => s.fazenda[k]?.uso === 'palco'))
/** Os terrenos do palco grande em que `k` está; o primeiro é o que responde por ele (`g` + número). */
const palcoGrandeDe = (k: number) => palcosGrandes().find((g) => g.includes(k)) ?? [k]
const artistasDoGrande = (g: number[]) => g.flatMap((k) => s.fazenda[k].artistas ?? [])
function caixaGrande(k: number): Caixa {
  const g = palcoGrandeDe(k), [x0, y0, , y1] = caixaArea(g[0])
  return [x0, y0, caixaArea(g.at(-1)!)[2], y1]
}
/** O ringue inteiro: do terreno da esquerda ao da direita. */
function caixaArena(): Caixa | undefined {
  const a = arenas()
  if (!a.length) return
  const [x0, y0, , y1] = caixaArea(a[0])
  return [x0, y0, caixaArea(a.at(-1)!)[2], y1]
}
/** O corredor entre os dois terrenos de um ringue ou palco juntados, que agora faz parte dele: ninguém passa. */
const noVao = (p: Ponto) => [arenas(), ...palcosGrandes()].some((g) => { if (g.length < 2) return false; const [, y0, x1, y1] = caixaArea(g[0]); return dentro(p, [x1, y0, caixaArea(g[1])[0], y1 - 18]) })
/** O relógio dos passos: no nocaute ele para, e quem caiu não sai do lugar. */
const tempoDaLuta = () => (luta.ganhou === undefined ? luta.t : luta.t - luta.golpe)
/** Na arena dupla os lutadores andam pelo ringue; no nocaute, param onde estão. */
function passeio(): Ponto {
  if (!arenaDupla() || !temLuta() || relogio >= DIA) return [0, 0]
  const t = tempoDaLuta()
  return [Math.round(Math.sin(t * 0.9) * 30), Math.round(Math.sin(t * 1.7) * 5)]
}
const afastados = () => (arenaGrande() === undefined ? 15 : arenaDupla() ? 20 + Math.round(Math.sin(tempoDaLuta() * 1.3) * 6) : 18)
/** O terreno deste palco; -1 se ele fica no salão. */
const plotDoPalco = (l: LugarPalco) => (l[0] === 'g' ? Number(l.slice(1)) : (l === 'arena' ? arenaGrande() : undefined) ?? -1)
/** Onde quem recolhe as moedas fica em pé. */
const pePalco = (l: LugarPalco): Ponto => { const [x, y] = posPalco(l)!, k = plotDoPalco(l); return k >= 0 ? pontoPlot(k) : [x, y + 6] }
/** Artistas em cena, cada um no seu lugar (vendeu o palco: o artista para de contar e de cobrar). No palco grande cabem dois, lado a lado; no gigante, quatro. */
const emCena = () => [
  ...ARTISTAS.filter((a) => s.artistas[a.palco] === a.id && palcoDe(a.palco) >= 0).map((a) => ({ a, l: a.palco as LugarPalco, dx: 0 })),
  ...naArena().map((a, n) => ({ a, l: 'arena' as LugarPalco, dx: n ? 14 : -14 })),
  ...palcosGrandes().flatMap((g) => artistasDoGrande(g).map((id, n, todos) => ({ a: ARTISTAS.find((a) => a.id === id)!, l: `g${g[0]}` as LugarPalco, dx: (n - (todos.length - 1) / 2) * 28 }))),
]
/** Um bom artista toca no salão agora (o palco grande só tem plateia em pé). */
const bomShow = () => emCena().some(({ a, l }) => l[0] !== 'g' && gracaDe(a) >= SHOW_BOM)
const artistasNoPalco = () => emCena().map((e) => e.a)
/** O professor desta lição está em cena, no palco de ensino ou no grande? Quanto ela multiplica agora. */
const aula = (l: Licao) => efeitoLicao(l, artistasNoPalco().map((a) => a.licao))
/** Segundos de fogo que faltam, já com a aula de cozinha. */
const noFogo = (t: number) => Math.ceil(t / aula('cozinha'))
/** Tira a pessoa de onde estiver, palco ou equipe: ninguém está em dois lugares. */
function tiraDeCena(id: string) {
  acerta(id)
  const i = ajudantes.findIndex((a) => a.quem.id === id)
  if (i >= 0) s.equipe[ajudantes[i].funcao] = s.equipe[ajudantes[i].funcao]!.filter((x) => x !== id), ajudantes.splice(i, 1)
  for (const k of Object.keys(s.artistas) as Palco[]) if (s.artistas[k] === id) delete s.artistas[k]
  s.lutadores = s.lutadores.filter((x) => x !== id)
  for (const p of Object.values(s.fazenda)) if (p.artistas) p.artistas = p.artistas.filter((x) => x !== id)
}
/** Quantos veem este palco: a plateia em pé na frente dele e, no salão, quem está comendo. */
const publicoDe = (l: LugarPalco) => clientes.filter((c) => !c.rota.length && (c.estado === 'assistindo' ? c.palco === l : c.estado === 'esperando' && c.vendo ? c.vendo.l === l : plotDoPalco(l) < 0 && c.estado === 'comendo')).length
/** Gorjeta jogada no palco pela plateia: só os melhores artistas (graça 3) ganham; o clique no palco recolhe. */
const gorjetaPalco: Partial<Record<LugarPalco, number>> = novo ? {} : { ...s.sobras.palcos }
/** Dois palcos que se juntaram: as moedas do da direita passam para o gigante. */
function juntaGorjetas() {
  for (const g of palcosGrandes()) for (const k of g.slice(1)) {
    const v = gorjetaPalco[`g${k}`]
    if (v) gorjetaPalco[`g${g[0]}`] = (gorjetaPalco[`g${g[0]}`] ?? 0) + v
    delete gorjetaPalco[`g${k}`]
  }
}
juntaGorjetas()
function plateia(dt: number) {
  for (const { a, l, dx } of emCena()) {
    if (l === 'arena') continue // ali a plateia paga no fim de cada luta
    if (gracaDe(a) < 3 || Math.random() >= (dt / 12) * Math.min(3, publicoDe(l)) * (l[0] === 'g' ? 1 : topam('show'))) continue // mais gente assistindo, mais moedas; no salão quem vê é quem já veio comer, e o preço do show pesa aqui
    const [x, y] = posPalco(l)!, v = fatura('show', 1 + Math.floor(Math.random() * 4))
    if (!v) continue
    gorjetaPalco[l] = Math.min(40, (gorjetaPalco[l] ?? 0) + v)
    moedas(x + dx + (Math.random() * 40 - 20), y + 18, 1, [x + dx, y - 4])
  }
}
// ---------------------------------------------------------------- arena (dia 33): dois lutadores, uma luta atrás da outra. A plateia vem só por ela e paga a cada nocaute
let luta = novaLuta(), curiosos = 0
function arena(dt: number) {
  if (!temLuta()) return void ((luta = novaLuta()), (curiosos = 0))
  if (!fechada && !banido('show') && (curiosos += dt * topam('show')) >= PLATEIA_ARENA) curiosos = 0, entraPlateia('arena')
  const dupla = naArena(), [x, y] = posPalco('arena')!, houve = passoLuta(luta, dt, [forcaDe(dupla[0]), forcaDe(dupla[1])])
  if (!houve || houve === 'recomeca') return
  const lado = passeio()[0] + (luta.vez ? -14 : 14) // quem apanhou está do outro lado
  explode(x + lado, y - 24, houve === 'golpe' ? 5 : 16, OURO, 30)
  const perto = menu.hidden ? 1 - Math.hypot(x - cam.x - W / 2, y - cam.y - H / 2) / 260 : 0 // longe da câmera, não se ouve
  if (perto > 0) som[houve](perto)
  if (houve === 'golpe') return
  const v = fatura('show', bolsaDaLuta(publicoDe('arena'), gracaDe(dupla[0]) + gracaDe(dupla[1])))
  gesto('impacto', x + lado, y - 36, { cor: '#db6b54' })
  if (!v) return
  const antes = gorjetaPalco.arena ?? 0
  gorjetaPalco.arena = Math.min(cabeNoPalco('arena'), antes + v)
  moedas(x - lado, y + 20, gorjetaPalco.arena - antes, [x, y - 6]), explode(x, y - 14, 14, OURO, 30)
}
/** Escolhe os dois da arena. */
function painelArena() {
  const acoes: Record<string, () => void> = {}, n = s.lutadores.length
  const cartoes = ARTISTAS.filter((a) => a.palco === 'arena').map((a) => {
    const meu = s.lutadores.includes(a.id)
    acoes[a.id] = () => {
      if (!meu && s.lutadores.length >= 2) return som.erro(), avisar('The arena fits two fighters. Dismiss one first.')
      if (meu) tiraDeCena(a.id), avisar(`${a.nome} left the arena.`)
      else s.lutadores = [...s.lutadores, a.id], contratadoEm.set(a.id, relogio), som.moeda(), avisar(temLuta() ? `${artistaDe(s.lutadores[0]).nome} vs ${a.nome}: fight!` : `${a.nome} is waiting for a rival.`)
      luta = novaLuta()
      painelArena()
    }
    return `<button class="btn produto${meu ? ' contratado' : ''}" ${meu ? 'data-selo="Hired"' : ''} data-a="${a.id}"><span class="produto-info"><b title="${a.nome}">${nomeCurto(a.nome, 13)}</b><span class="muted">${a.tipo}</span></span><span class="produto-preco">${a.cache}g/day</span>${svg(a.g(), 32)}<span class="produto-nota">${a.desc}</span></button>`
  }).join('')
  const g = arenaGrande(), chaos = g === undefined ? '' : `<div class="lista uma-coluna"><div class="dupla">${CHAOS.map((c) => {
    acoes[`chao-${c}`] = () => { for (const k of arenas()) s.fazenda[k].chao = c; som.poe(); painelArena() }
    const usa = (s.fazenda[g].chao ?? 'areia') === c
    return `<button class="btn produto${usa ? ' contratado' : ''}" aria-pressed="${usa}" data-a="chao-${c}"><span class="produto-info"><b>${NOME_CHAO[c]}</b></span><span class="produto-preco"></span>${svg(amostraChao(c), 24)}</button>`
  }).join('')}</div></div>`
  abrir(`<h2 class="painel-titulo">Arena · ${n}/2</h2>${chaos}<div class="lista">${cartoes}</div>
    <p class="muted small">${n === 1 ? 'Hire one more fighter to start the show. ' : ''}A crowd comes just to watch and throws coins after every knockout. Click the arena to collect them. Fighters are paid each day.</p>`, acoes)
}
// ---------------------------------------------------------------- pote de gorjetas (dia 9): quanto cada um tem agora; o que sobrar entra no caixa ao fechar o dia
const potes = new Map<Peca, number>()
const peDoPote = (p: Peca): Ponto => [p.x, p.y + 8]
const indoAoPote = (p: Peca) => [henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'pote' && t.pote === p)
function esvaziaPote(p: Peca) {
  const v = potes.get(p)
  potes.delete(p)
  if (!v) return
  s.ouro += v
  hoje.gorjetas += v
  som.moeda(), explode(p.x, p.y - 8, 10, OURO), moedas(p.x, p.y - 16, v)
}
function recolhePalco(k: LugarPalco) {
  const v = gorjetaPalco[k] ?? 0, [x, y] = posPalco(k)!
  delete gorjetaPalco[k]
  s.ouro += v
  hoje.gorjetas += v
  som.moeda(), explode(x, y - 6, 10, OURO), moedas(x, y - 16, v)
}
const diversao = () => artistasNoPalco().reduce((n, a) => n + gracaDe(a) / (a.palco === 'arena' ? 2 : 1), 0) + (diaAberto() >= DECOR_DESDE ? gracaDecor(decorFama()) : 0) // enfeites também animam (do dia 15)
function painelPalco(k: Palco) {
  if (k === 'arena') return painelArena()
  const acoes: Record<string, () => void> = {}
  const pl = PALCOS.find((x) => x.k === k)!
  const cartoes = ARTISTAS.filter((a) => a.palco === k).map((a) => {
    const meu = s.artistas[k] === a.id
    acoes[a.id] = () => {
      if (meu) tiraDeCena(a.id), avisar(`${a.nome} left the stage.`)
      else tiraDeCena(a.id), s.artistas[k] && tiraDeCena(s.artistas[k]), s.artistas[k] = a.id, contratadoEm.set(a.id, relogio), som.moeda(), avisar(`${a.nome} is on stage!`)
      painelPalco(k)
    }
    return `<button class="btn produto${meu ? ' contratado' : ''}" ${meu ? 'data-selo="Hired"' : ''} data-a="${a.id}"><span class="produto-info"><b title="${a.nome}">${nomeCurto(a.nome, 13)}</b><span class="muted">${a.tipo}</span></span><span class="produto-preco">${a.cache}g/day</span>${svg(a.g(), 24)}<span class="produto-nota">${a.desc}</span></button>`
  }).join('')
  abrir(`<h2 class="painel-titulo">${pl.nome}</h2><div class="lista">${cartoes}</div>
    <p class="muted small">${k === 'ensino' ? 'One teacher at a time, paid at the end of each day. The lesson works while the teacher is on stage.' : 'One performer per stage, paid at the end of each day. A better show makes guests order again, tip more and rate you higher.'}</p>`, acoes)
}
/** Palco grande da fazenda: até dois artistas, de qualquer tipo. */
function painelPalcoGrande(k: number) {
  const grupo = palcoGrandeDe(k), meus = artistasDoGrande(grupo), cabe = grupo.length * 2, nome = grupo.length > 1 ? 'Giant stage' : 'Big stage'
  const acoes: Record<string, () => void> = {}
  const cartoes = ARTISTAS.filter((a) => a.palco !== 'arena').map((a) => {
    const meu = meus.includes(a.id), outro = !meu && artistasNoPalco().includes(a)
    acoes[a.id] = () => {
      if (!meu && meus.length >= cabe) return som.erro(), avisar(`The ${nome.toLowerCase()} fits ${cabe} performers. Dismiss one first.`)
      tiraDeCena(a.id)
      if (meu) avisar(`${a.nome} left the stage.`)
      else (s.fazenda[grupo.find((p) => (s.fazenda[p].artistas?.length ?? 0) < 2)!].artistas ??= []).push(a.id), contratadoEm.set(a.id, relogio), som.moeda(), avisar(`${a.nome} is on the ${nome.toLowerCase()}!`)
      painelPalcoGrande(k)
    }
    return `<button class="btn produto${meu ? ' contratado' : ''}" ${meu ? 'data-selo="Hired"' : ''} data-a="${a.id}"><span class="produto-info"><b title="${a.nome}">${nomeCurto(a.nome, 13)}</b><span class="muted">${outro ? 'On another stage' : a.tipo}</span></span><span class="produto-preco">${a.cache}g/day</span>${svg(a.g(), 24)}</button>`
  }).join('')
  abrir(`<h2 class="painel-titulo">${nome} · ${meus.length}/${cabe}</h2><div class="lista">${cartoes}</div>
    <p class="muted small">${cabe === 2 ? 'Two' : 'Four'} performers at once, of the same kind or not, paid at the end of each day. Teachers give their lessons here too.</p>`, acoes)
  caixa.classList.add('loja-painel')
}

// ---------------------------------------------------------------- fazenda abandonada (dia 18): 6 terrenos à direita, ligados ao salão pela porta dos fundos
/** Onde o Henridu fica em pé para cuidar do terreno: no corredor à esquerda dele. */
const pontoPlot = (k: number): Ponto => { const [x0, y0, , y1] = caixaArea(k); return [x0 - 4, (y0 + y1) / 2] }
/** Alguma porta dos fundos dá em chão liberado? */
const temSaidaNosFundos = () => s.portasFundos.some((y) => aberta(456, y * 16 + 16))
function comprarEstrada() {
  if (!temSaidaNosFundos()) return som.erro(), avisar('No way through yet: unlock the hall area on the middle right first.')
  abrir(`<h2 class="painel-titulo">East road</h2><p>Guests who come for the show arrive and leave by it, through your back door.</p><p class="muted small">It does not bring more guests.</p>
    <div class="linha"><button class="btn btn-gold" data-a="comprar" ${s.ouro < PRECO_ESTRADA ? 'disabled' : ''}>Build · ${PRECO_ESTRADA}g</button></div>`, {
    comprar: () => {
      if (s.ouro < PRECO_ESTRADA) return som.erro()
      s.ouro -= PRECO_ESTRADA
      s.estrada = true
      pintaFundo()
      modal.hidden = true
      som.fanfarra()
      explode(MEIO_ESTRADA, 104, 30, CONFETE, 60)
      avisar('The east road is open! The show crowd now comes that way.')
    },
  })
}
const USOS: [Uso, string, string, Grid][] = [['patio', 'Patio', 'More room for tables, chairs and decor', MESA_G], ['palco', 'Big stage', 'Hire two performers at once', PALCO_G.musica], ['arena', 'Big arena', 'A wide ring for your fighters', PALCO_G.arena], ['horta', 'Crops', 'Food and grain', icone('trigo')], ['cogumelos', 'Mushrooms', 'Only grows mushrooms', icone('g')], ['apiario', 'Bees', 'Makes honey', icone('abelha')], ['galinheiro', 'Chickens', 'Lay eggs', icone('galinha')]]
/** As linhas do menu do terreno: usos na mesma linha dividem o botão. */
const LINHAS_USO: Uso[][] = [['patio'], ['palco', 'arena'], ['horta', 'cogumelos'], ['apiario', 'galinheiro']]
const NOME_CHAO: Record<Chao, string> = { areia: 'Sand', grama: 'Grass', pedra: 'Stone' }
/** Cor do chão e dos grãos (escuro e claro) de cada arena. */
const COR_CHAO: Record<Chao, [string, string, string]> = { areia: ['#b6a386', '#917a63', '#ebc19d'], grama: ['#566e40', '#354b2e', '#7a844d'], pedra: ['#8f7d65', '#765f52', '#b6a386'] }
const amostraChao = (c: Chao): Grid => { const [base, escuro, claro] = COR_CHAO[c]; return Array.from({ length: 12 }, (_, y) => Array.from({ length: 16 }, (_, x) => (!x || !y || x === 15 || y === 11 ? '#2c1e1b' : c === 'pedra' && (y % 4 === 0 || (x + (y > 4 && y < 8 ? 3 : 0)) % 6 === 0) ? escuro : (x * 7 + y * 5) % 11 === 0 ? escuro : (x * 5 + y * 3) % 13 === 0 ? claro : base))) }
/** Compra um terreno ou, se ele já é seu (botão Zone), troca o uso pela metade do preço. */
function comprarPlot(k: number) {
  if (diaAberto() < FAZENDA_DESDE) return avisar(`An abandoned farm. Its plots go on sale on day ${FAZENDA_DESDE}.`)
  if (!temSaidaNosFundos()) return som.erro(), avisar('No way through yet: unlock the hall area on the middle right first.')
  const n = Object.keys(s.fazenda).length, atual = s.fazenda[k]?.uso, caixa = caixaArea(k)
  const podeJuntar = arenas().length === 1 && terrenoVizinho(k, arenaGrande())
  const comEste = juntaPalcos([...PLOTS.filter((p) => p !== k && s.fazenda[p]?.uso === 'palco'), k])
  const juntaPalco = atual !== 'palco' && comEste.some((g) => g.length > 1 && g.includes(k))
  const palcoCheio = atual !== 'palco' && palcosGrandes().some((g) => g.length > 1 && g.some((p) => terrenoVizinho(p, k)))
  const opcoes = USOS.map(([uso, nome, desc, g]) => {
    const aplica = (chao?: Chao) => { s.fazenda = { ...s.fazenda, [k]: chao ? { uso, chao } : { uso } }; s.areas = uso === 'patio' ? [...s.areas, k] : s.areas.filter((a) => a !== k) }
    const trava = uso === 'arena' && atual !== uso && diaAberto() < ARENA_DESDE ? `Opens on day ${ARENA_DESDE}` : uso === 'arena' && atual !== uso && arenas().length && !podeJuntar ? (arenaDupla() ? 'Two plots at most' : 'Only right beside your arena') : uso === 'palco' && palcoCheio ? 'Two plots at most' : atual ? travaZona(uso === atual, caixa, () => aplica()) : ''
    return { uso, nome, g, aplica, trava, desc: trava || (uso === 'arena' && podeJuntar ? 'Joins yours into one wide ring' : uso === 'palco' && juntaPalco ? 'Joins the one beside it into a giant stage' : desc), preco: atual ? precoTroca(precoPlot(uso, n)) : precoPlot(uso, n) }
  })
  const constroi = ({ uso, nome, aplica, trava, preco }: typeof opcoes[number], chao?: Chao) => {
    if (s.ouro < preco || trava) return som.erro()
    s.ouro -= preco
    mudaZona(caixa, () => aplica(chao), k) // também abre a porta dos fundos na parede
    modal.hidden = true
    som.fanfarra()
    const [x0, y0, x1, y1] = caixa
    explode((x0 + x1) / 2, (y0 + y1) / 2, 30, CONFETE, 60)
    avisar(uso === 'palco' && juntaPalco ? 'Giant stage ready! Click it to hire up to four performers.' : uso === 'horta' ? 'Crop field ready! Click it to plant.' : uso === 'cogumelos' ? 'Mushroom bed ready! Click it to plant.' : uso === 'apiario' ? 'The hives are up! Click them when the honey is ready.' : uso === 'galinheiro' ? 'The coop is ready! Click it when there are eggs.' : uso === 'patio' ? 'Patio ready! Put tables, chairs and decor on it.' : `${nome} ready! Click it to hire ${uso === 'arena' ? 'your fighters' : 'two performers'}.`)
  }
  const escolheChao = (o: typeof opcoes[number]) => abrir(`<h2 class="painel-titulo">Arena floor</h2><p class="muted small">Pick the ground your fighters stand on. You can change it later for free.</p>
    <div class="lista uma-coluna">${CHAOS.map((c) => `<button class="btn produto" data-a="${c}"><span class="produto-info"><b>${NOME_CHAO[c]}</b></span><span class="produto-preco">${o.preco}g</span>${svg(amostraChao(c), 24)}</button>`).join('')}</div>`,
    Object.fromEntries(CHAOS.map((c) => [c, () => void constroi(o, c)])))
  const acoes = Object.fromEntries(opcoes.map((o) => [o.uso, () => void (o.uso !== 'arena' ? constroi(o) : s.ouro < o.preco || o.trava ? som.erro() : podeJuntar ? constroi(o, s.fazenda[arenaGrande()].chao ?? 'areia') : escolheChao(o))]))
  abrir(`<h2 class="painel-titulo">${atual ? 'Change this' : k < 15 ? 'Abandoned' : 'Empty'} plot</h2><p class="muted small">${atual ? TROCA_TXT : 'Clear it and choose what to build.'}</p>
    <div class="lista uma-coluna">${LINHAS_USO.map((linha) => `<div class="dupla">${linha.map((u) => { const { uso, nome, desc, g, trava, preco } = opcoes.find((o) => o.uso === u)!; return `<button class="btn produto" data-a="${uso}" ${s.ouro < preco || trava ? 'disabled' : ''}><span class="produto-info"><b>${nome}</b><span class="muted">${desc}</span></span><span class="produto-preco">${uso === atual ? '' : `${preco}g`}</span>${svg(g, 24)}</button>` }).join('')}</div>`).join('')}</div>
    `, acoes)
}
const E_ISSO = 'What it is now', TROCA_TXT = 'Changing costs half the price of a new one. What is there now is lost.', DEPOIS_TXT = 'The Zone button changes it later for half the price.'
/** Escolhe a semente: paga agora e o Henridu vai plantar. */
function painelHorta(k: number) {
  const planta = (c: typeof CULTURAS[number]) => {
    if (s.ouro < c.custo) return som.erro()
    gasta(c.custo)
    Object.assign(s.fazenda[k], { cultura: c.id, fase: 'plantar', t: 0 })
    limpezas.push({ tipo: 'horta', k })
    modal.hidden = true
    som.moeda()
    acenaHenridu()
  }
  if (s.fazenda[k].uso === 'cogumelos') return planta(CULTURAS.find((c) => c.id === 'cogumelo')!) // nada a escolher
  const acoes = Object.fromEntries(CULTURAS.map((c) => [c.id, () => planta(c)]))
  abrir(`<h2 class="painel-titulo">What to plant?</h2>
    <div class="lista">${CULTURAS.map((c) => { const r = RECEITAS.find((x) => x.id === c.id); return `<button class="btn produto" data-a="${c.id}" ${s.ouro < c.custo ? 'disabled' : ''}><span class="produto-info"><b>${c.nome}</b><span class="muted">${COLHEITA} × ${c.da ? "to storage" : r!.nome}</span></span><span class="produto-preco">${c.custo}g</span>${svg(icone(c.da ?? r!.icone), 24)}</button>` }).join('')}</div>
    <p class="muted small">Plant, water, wait ${CRESCE}s and harvest. Food goes to a counter; barley, wheat and grapes go to storage and make cooking cheaper. In storage: ${despensaTxt() || 'no farm goods'}.</p>`, acoes)
}
type Hospeda = keyof typeof ESTADIA
const ICONE_ANEXO: Record<UsoAnexo, Grid> = { vinho: icone('V'), peixe: icone('X'), hospedagem: props.k, casais: PALCO_G.musica, salao: MESA_G, principal: LAREIRA_G }
/** O painel de um lote, para comprar ou, se já é seu (botão Zone), trocar o uso pela metade do preço: uma linha por atividade e a última só de chão. Com vizinha da mesma atividade a linha tem dois botões, expandir ou fazer outra; sem ela, um só. */
function comprarSlot(l: Lado, k: number) {
  const tinha = (s.anexos[l] ??= []), dona = tinha.find((a) => a.slots.includes(k)), rua = l === 'oeste', tras = l in FRENTE
  const serve = (n: number, uso: UsoAnexo) => rua || (tras ? passaPor(daFrente(l, n)?.uso, uso) : aberta(...naPorta(l, n))), minhas = dona ? tiraSlot(tinha, k, (n) => serve(n, dona.uso)) : tinha
  if (!minhas) return som.erro(), avisar('The rest of this room would have no door: unlock the hall area next to it first.')
  const semPorta = (uso: UsoAnexo) => !serve(k, uso), so = (uso: UsoAnexo) => !tras ? 'Unlock the hall area next to it first' : uso === 'principal' ? 'The plot in front must be main room too' : 'The plot in front must be an empty or main room'
  type Botao = { id: string; uso: UsoAnexo; expande: boolean; nome: string; desc: string; trancado: boolean }
  const dados = ANEXOS.filter((a) => a.lado === l), de = (uso: UsoAnexo) => dados.find((a) => a.uso === uso)!, preco = (uso: UsoAnexo) => (dona ? precoTroca(de(uso).preco) : de(uso).preco)
  const linhas: Botao[][] = dados.filter((a) => a.uso !== 'salao' && a.uso !== 'principal').map(({ uso, nome, desc }) => {
    const n = DOS_ANEXOS.find((r) => r.id === uso)?.porcoes ?? QUARTOS, oQue = uso in ESTADIA ? 'rooms' : 'servings per batch', tem = rua ? 0 : vizinhas(minhas, k, uso).reduce((t, a) => t + a.slots.length, 0), curto = nome.split(' ').at(uso === 'casais' ? -1 : 0)!.toLowerCase()
    const nova = { id: uso, uso, expande: false, nome: tem ? `New ${nome.toLowerCase()}` : nome, desc: semPorta(uso) ? so(uso) : tem ? `${n} ${oQue}, own door` : `${desc}. ${n} ${oQue}`, trancado: semPorta(uso) }
    return tem ? [{ id: `${uso}+`, uso, expande: true, nome: `Expand ${uso === 'hospedagem' ? 'rooms' : uso === 'peixe' ? 'fish farm' : curto}`, desc: `${(tem + 1) * n} ${oQue}, not ${tem * n}`, trancado: false }, nova] : [nova]
  })
  linhas.push((rua ? ['salao' as const] : ['salao' as const, 'principal' as const]).map((uso) => ({ id: uso, uso, expande: uso === 'principal', nome: uso === 'salao' ? 'Empty room' : 'Expand main room', desc: semPorta(uso) ? so(uso) : de(uso).desc, trancado: semPorta(uso) })))
  if (linhas.flat().every((b) => b.trancado)) return som.erro(), avisar('No way through yet: unlock the hall area next to it first.')
  const [x0, y0, x1, y1] = caixaSlot(l, k), caixa: Caixa = rua ? [x0, y0, x1, y1] : emCima(l) ? [x0, y0, x1, y1 + 32] : [x0, y0 - 16, x1, y1] // com a parede da taverna (ou da sala da frente), que o salão principal abre
  const atras = salas.filter((c) => FRENTE[c.lado] === l && (c.uso === 'principal' ? c.sala.slots : c.sala.portas).includes(k)) // quem entra por este lote
  const planta = (a: Sala[]) => a.map((x) => x.uso + x.slots).sort().join()
  const aplica = (b: Botao) => () => { s.anexos = { ...s.anexos, [l]: compraSlot(structuredClone(minhas), k, b.uso, b.expande) } }
  if (dona) for (const b of linhas.flat()) if (!b.trancado) { const nova = compraSlot(structuredClone(minhas), k, b.uso, b.expande), t = atras.some((c) => !passaPor(b.uso, c.uso)) ? 'The room behind it needs this way in' : salas.some((c) => FRENTE[c.lado] === l && colunasDe(c.sala).some((x) => !nova.some((a) => cabeNaSala(x, a.slots)))) ? 'A new wall would cut a door behind: move it first' : travaZona(planta(nova) === planta(tinha), caixa, aplica(b)); if (t) b.trancado = true, b.desc = t }
  abrir(`<h2 class="painel-titulo">${dona ? 'Change this room' : rua ? 'Build across the street' : emCima(l) ? 'Build above the tavern' : 'Build below the tavern'}</h2><p class="muted small">${dona ? TROCA_TXT : `Choose one for this plot. ${DEPOIS_TXT}`}</p>
    <div class="lista uma-coluna">${linhas.map((bs) => `<div class="dupla">${bs.map((b) => `<button class="btn produto" data-a="${b.id}" ${s.ouro < preco(b.uso) || b.trancado ? 'disabled' : ''}><span class="produto-info"><b>${b.nome}</b><span class="muted">${b.desc}</span></span><span class="produto-preco">${b.desc === E_ISSO ? '' : `${preco(b.uso)}g`}</span>${svg(ICONE_ANEXO[b.uso], 24)}</button>`).join('')}</div>`).join('')}</div>`,
  Object.fromEntries(linhas.flat().map((b) => [b.id, () => {
    if (s.ouro < preco(b.uso) || b.trancado) return som.erro()
    s.ouro -= preco(b.uso)
    if (dona) mudaZona(caixa, aplica(b), -1, dona.uso in ESTADIA ? quartosDoLote(l, k) : [])
    else s.anexos[l] = compraSlot(minhas, k, b.uso, b.expande), pintaFundo()
    modal.hidden = true
    som.fanfarra()
    explode((x0 + x1) / 2, (y0 + y1) / 2, 40, CONFETE, 80)
    avisar(b.uso === 'principal' ? 'The tavern is bigger! Put tables, chairs and decor there.' : b.expande ? `Done! ${b.desc}.` : `${de(b.uso).nome} ready! ${b.uso === 'salao' ? 'Put tables, chairs and decor in it.' : !(b.uso in ESTADIA) ? 'Click it when a batch is done and Henridu takes it to a counter.' : 'Guests go there by themselves after their meal.'}`)
  }])))
}
const nomeSala = (c: Comodo) => ANEXOS.find((a) => a.uso === c.uso)!.nome
/** O que o cômodo produz, quanto sai por lote, se o lote está pronto e se o Henridu já vai buscar. */
const produto = (c: Comodo) => DOS_ANEXOS.find((r) => r.id === c.uso)
/** As uvas que o lote desta sala usa, se a despensa tem todas: aí o vinho sai em dobro. */
const uvasDoLote = (c: Comodo) => c.uso === 'vinho' && (s.insumos.uva ?? 0) >= UVAS_POR_LOTE * c.sala.slots.length ? UVAS_POR_LOTE * c.sala.slots.length : 0
const porcoesLote = (c: Comodo) => produto(c)!.porcoes * c.sala.slots.length * (uvasDoLote(c) ? 2 : 1)
/** Dá para chegar à porta da sala? As do outro lado da rua têm a delas na calçada. */
const acessivel = (c: Comodo) => c.porta !== undefined || (!c.sala.fechada && !isolado(passagem(c)))
const lotePronto = (c: Comodo) => c.sala.t >= (produto(c)?.tempo ?? Infinity) && acessivel(c)
const buscando = (c: Comodo) => [henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'anexo' && t.sala.sala === c.sala)
function cliqueSala(c: Comodo) {
  if (c.quartos.length) { const { tempo: t, preco: cheio } = ESTADIA[c.uso as Hospeda], preco = Math.round(cheio * (1 + s.margens.show / 100)), livres = c.quartos.filter((k) => !clientes.some((o) => o.quarto === k)).length; return avisar(`${livres} of ${c.quartos.length} rooms free. ${preco}g per guest, ${t}s each visit.`) }
  if (buscando(c)) return avisar('Henridu is on his way.')
  const r = produto(c)!
  if (!acessivel(c)) return avisar('No door leads there.')
  if (!lotePronto(c)) return avisar(`${r.nome}: next batch in ${Math.ceil(r.tempo - c.sala.t)}s`)
  limpezas.push({ tipo: 'anexo', sala: c })
  som.serve()
  acenaHenridu()
}
/** Henridu (ou o fornecedor) chegou na porta: leva o lote para um balcão ou estoque (sem lugar, o lote espera). */
function pegaLote(c: Comodo) {
  const r = produto(c)!, n = porcoesLote(c), [x, y] = passagem(c)
  const uvas = uvasDoLote(c)
  if (!lotePronto(c) || !guarda(r, n)) return
  if (uvas) s.insumos.uva! -= uvas
  c.sala.t = 0
  som.pronto(), explode(x, y - 20, 16, OURO, 35), flutua(`+${n} ${r.nome}`, x, y - 26, '#a8b46a')
}
/** O clique num terreno; no pátio nada: o que vale é o que está em cima dele. */
function cliquePlot(k: number): (() => void) | undefined {
  const p = s.fazenda[k]
  if (!p) return () => comprarPlot(k)
  if (p.uso === 'patio') return
  if (p.uso === 'arena') return () => (gorjetaPalco.arena ? recolhePalco('arena') : painelArena())
  if (p.uso === 'palco') { const c = palcoGrandeDe(k)[0]; return () => (gorjetaPalco[`g${c}`] ? recolhePalco(`g${c}`) : painelPalcoGrande(c)) }
  return () => {
    const acao = proximaAcao(p)
    if ([henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'horta' && t.k === k)) return avisar('Henridu is on his way to the field.')
    if (acao === 'escolher') return painelHorta(k)
    if (acao === 'esperar') return avisar(`${CRIACOES[p.uso] ? INSUMOS[CRIACOES[p.uso]!] : 'Harvest'} ready in ${Math.ceil((CRIACOES[p.uso] ? TEMPO_CRIACAO : CRESCE) - (p.t ?? 0))}s. In storage: ${despensaTxt() || 'no farm goods'}`)
    limpezas.push({ tipo: 'horta', k })
    som.serve()
    acenaHenridu()
  }
}
/** Henridu chegou no campo: planta, rega ou colhe, o que estiver na vez. */
function cuidaHorta(k: number, fazendeiro = false) {
  const p = s.fazenda[k], acao = proximaAcao(p), [x0, y0, x1, y1] = caixaArea(k), x = (x0 + x1) / 2, y = (y0 + y1) / 2
  if (acao === 'plantar') p.fase = 'seca', som.poe(), explode(x, y, 10, POEIRA, 25)
  else if (acao === 'regar') p.fase = 'crescendo', p.t = 0, som.limpa(), explode(x, y, 16, AGUA, 35), gesto('brilho', x, y - 8, { cor: '#8aaeba' })
  else if (acao === 'colher') {
    const k = insumoDe(p)
    const colhido = iconeColheita(p)
    let n: number
    if (k) {
      n = Math.min(CRIACOES[p.uso] ? LOTE_CRIACAO : COLHEITA, cabeNaDespensa(k))
      if (!n) return void avisar(`No room for more ${INSUMOS[k]}: cook some or buy a Food storage`) // espera no pé
      s.insumos[k] = (s.insumos[k] ?? 0) + n
    } else {
      const r = RECEITAS.find((c) => c.id === p.cultura)!
      n = COLHEITA
      if (!guarda(r, n, fazendeiro)) return // sem lugar: espera no pé
    }
    if (p.cultura) p.ultima = p.cultura
    p.cultura = p.fase = p.t = undefined
    som.pronto(), explode(x, y, 16, OURO, 35), gesto('item', 0, 0, { segue: { x, y }, icone: colhido }) // o que saiu do campo, num balão
  }
}
function cresce(dt: number) {
  for (const c of salas) {
    const r = produto(c)
    if (r && relogio < DIA && c.sala.t < r.tempo && (c.sala.t += dt) >= r.tempo) som.pronto(), flutua(`${r.nome} ready!`, avisoX(c), c.chao[3] - 40, '#a8b46a')
  }
  for (const k of PLOTS) {
    const p = s.fazenda[k]
    if (!p) continue
    const k2 = CRIACOES[p.uso], meta = k2 ? TEMPO_CRIACAO : CRESCE
    if (k2 ? relogio >= DIA || (p.t ?? 0) >= meta : p.fase !== 'crescendo' || p.t! >= meta) continue
    if ((p.t = (p.t ?? 0) + dt) >= meta) som.pronto() // o balão do terreno já mostra o que está pronto
  }
}
let abaEquipe: Funcao = 'limpeza'
const DICA_FUNCAO: Partial<Record<Funcao, string>> = {
  coleta: 'New job in the Staff panel: a collector picks up tips and empty dishes.', cozinha: 'New job in the Staff panel: a cook prepares at the Furnace and the Alchemy table. Brina can now join the staff too!',
  fazenda: 'New job in the Staff panel: a farmer waters, harvests and replants your crop fields. Tikki can now join the staff too!',
  seguranca: 'New job in the Staff panel: security breaks up fights, wakes sleepers when you click them or when a guest needs the seat, and gets stolen gold back. With Grumbo at work, no fight even starts!',
  conserto: 'New job in the Staff panel: someone to fix broken furniture. Fizzwick does it for free with magic, when it works.',
}
/** Abas do painel: função, nome, o que a pessoa está fazendo e o que a função faz. */
const ABAS_EQUIPE: [Funcao, string, string][] = [
  ['limpeza', 'Cleaning', 'Mops spills and footprints'], ['coleta', 'Collecting', 'Picks up tips and empty dishes'],
  ['estoque', 'Supply', 'Restocks counters that are running low and collects wine and fish'], ['cozinha', 'Cooking', 'Prepares at the Furnace, Alchemy table and Brewing vat, and throws out spoiled food'],
  ['fazenda', 'Farming', 'Waters, harvests and replants your crop fields'], ['seguranca', 'Security', 'Breaks up fights, wakes sleepers when a guest needs the seat and gets stolen gold back'],
  ['conserto', 'Repairs', 'Fixes broken furniture, at the usual price'],
]
const abaAberta = (id: Funcao) => s.gratis || diaAberto() >= FUNCAO_DESDE[id]
function equipe() {
  const acoes: Record<string, () => void> = {}
  if (!abaAberta(abaEquipe)) abaEquipe = 'limpeza'
  for (const [id] of ABAS_EQUIPE.filter(([id]) => abaAberta(id))) acoes[`aba-${id}`] = () => ((abaEquipe = id), equipe())
  const secao = (funcao: Funcao, titulo: string) => `<p class="muted small">${titulo}</p><div class="lista">${CANDIDATOS.map((c) => {
    const t = EMPREGADOS[c.empregado!.tipo], meu = !!s.equipe[funcao]?.includes(c.id)
    const outra = (Object.keys(s.equipe) as Funcao[]).find((f) => f !== funcao && s.equipe[f]!.includes(c.id)) // já trabalha na outra função
    const nivel = t.habilidades[funcao], desc = `<b class="nivel" aria-label="Skill ${nivel} of 3">${'★'.repeat(nivel)}${'☆'.repeat(3 - nivel)}</b> ${temEfeito(c.empregado!.tipo, funcao) ? t.efeito!.texto : ['Slow', 'Average speed', 'Fast'][nivel - 1]}`
    if (!s.gratis && diaAberto() < t.desde) return `<button class="btn produto trancado" disabled><span class="produto-info"><b title="${c.nome}">${nomeCurto(c.nome, 13)}</b><span class="muted">${t.nome}</span></span><span class="produto-preco">${salarioDe(c.empregado!.tipo, funcao)}g/day</span>${svg(rosto(c, 'neutro'), 24)}<span class="produto-nota">${travaDia(t.desde)}</span></button>`
    acoes[c.id] = () => {
      if (!meu && diaAberto() < VARIOS_DESDE) for (const id of s.equipe[funcao] ?? []) tiraDeCena(id) // até lá, um por função: o novo troca de lugar com o antigo
      tiraDeCena(c.id)
      if (!meu) s.equipe[funcao] = [...(s.equipe[funcao] ?? []), c.id], ajudantes.push(novoAjudante(c.id, funcao)), contratadoEm.set(c.id, relogio), som.moeda(), avisar(`${c.nome} is hired!`)
      else avisar(`${c.nome} was dismissed.`)
      if (funcao === 'cozinha' && !temCozinheiro()) s.pecas.forEach((_, i) => { if (comPreparo(i) && vivo[i].espera && !limpezas.some((t) => t.tipo === 'alquimia' && t.peca === i)) limpezas.push({ tipo: 'alquimia', peca: i }) }) // o que ficou para preparar volta para o Henridu
      equipe()
    }
    return `<button class="btn produto${meu ? ' contratado' : outra ? ' trancado' : ''}" ${meu || outra ? 'data-selo="Hired"' : ''} data-a="${c.id}" ${outra ? 'disabled' : ''}><span class="produto-info"><b title="${c.nome}">${nomeCurto(c.nome, 13)}</b><span class="muted">${meu || outra ? ABAS_EQUIPE.find(([f]) => f === (outra ?? funcao))![1] : artistasNoPalco().some((a) => a.id === c.id) ? 'On stage' : t.nome}</span></span><span class="produto-preco">${s.gratis ? 'Free' : `${salarioDe(c.empregado!.tipo, funcao)}g/day`}</span>${svg(meu || outra ? uniforme(c) : rosto(c, 'neutro'), 24)}<span class="produto-nota">${desc}</span></button>`
  }).join('')}</div>`
  const pontos = (id: Funcao) => { const n = s.equipe[id]?.length ?? 0; return n ? `<span class="pontos" role="img" aria-label="${n} hired">${'<i></i>'.repeat(Math.min(n, 3))}</span>` : '' } // um por contratado; 3 é o que cabe na altura da aba
  abrir(`<h2 class="painel-titulo">Staff</h2>
    <div class="abas abas-equipe" role="tablist">${ABAS_EQUIPE.map(([id, nome]) => abaAberta(id)
      ? `<button class="btn" role="tab" data-a="aba-${id}" aria-selected="${id === abaEquipe}">${nome}${pontos(id)}</button>`
      : `<button class="btn trancado" role="tab" disabled title="Unlocks on day ${FUNCAO_DESDE[id]}">${nome}</button>`).join('')}</div>
    ${secao(abaEquipe, ABAS_EQUIPE.find(([id]) => id === abaEquipe)![2])}
    <p class="muted small">Each one does only one job. ${diaAberto() >= VARIOS_DESDE ? 'You can hire several for the same job. ' : ''}${s.gratis ? 'Cheat on: no wages.' : `Wages are paid at the end of each day, and who you dismiss gets their part of it.${s.devido ? ` You still owe ${s.devido}g.` : ''}`} Hiring a performer takes them off the stage.</p>`, acoes)
}
$('equipe').addEventListener('click', () => (diaAberto() < EMPREGADOS_DESDE && !s.gratis ? (som.erro(), avisar(`Staff unlocks on day ${EMPREGADOS_DESDE}: hire helpers to do the work for you.`)) : equipe()))
$('financas').addEventListener('click', () => (diaAberto() < FINANCAS_DESDE ? (som.erro(), avisar(`Finances unlocks on day ${FINANCAS_DESDE}: a report of every day you closed.`)) : financas()))
$('politicas').addEventListener('click', () => (diaAberto() < POLITICAS_DESDE ? (som.erro(), avisar(`Policies unlocks on day ${POLITICAS_DESDE}: choose who your tavern is for.`)) : politicas()))

// ---------------------------------------------------------------- personalizar (dia 22): subtítulo que puxa um público e cor do uniforme
const ESTILOS: Record<Estilo, { nome: string; g: () => Grid; texto: string }> = {
  bar: { nome: 'Bar', g: () => icone('B'), texto: 'More guests who drink alcohol' },
  restaurante: { nome: 'Restaurant', g: () => icone('Q'), texto: 'More guests who come to eat' },
  entretenimento: { nome: 'Entertainment', g: () => PALCO_G.musica, texto: 'More show crowd, if someone performs' },
  apostas: { nome: 'Gambling', g: () => APOSTAS_G, texto: 'Players who bet double at your tables' },
  culturas: { nome: 'Cultures', g: () => uniformeDeFora(), texto: 'More outsiders of every kind' },
}
const uniformeDeFora = () => rosto(ANOES.find((a) => a.raca === 'elfo')!, 'neutro')
type AbaEstilo = 'nome' | 'equipe' | 'cor' | 'materiais'
let abaEstilo: AbaEstilo = 'nome'
const ABAS_ESTILO: [AbaEstilo, string, number][] = [['nome', 'Name', ESTILO_DESDE], ['equipe', 'Employees', UNIFORME_DESDE], ['cor', 'Colors', COR_DESDE], ['materiais', 'Materials', MATERIAL_DESDE]]
const trocaRetrato = () => (cena.querySelector('#henridu > svg')!.outerHTML = svg(uniforme(HENRIDU), 25))
/** Veste a equipe toda; na primeira vez, paga o chapéu. */
function poeChapeu(id: string) {
  const c = CHAPEUS.find((c) => c.id === id)
  if (c && !s.chapeus.includes(id)) {
    if (s.ouro < c.preco) return som.erro()
    s.ouro -= c.preco // enfeite, como os móveis: não é gasto do dia
    s.chapeus.push(id)
    som.moeda()
  } else som.poe()
  s.chapeu = id
  trocaRetrato()
}
function personalizar() {
  const acoes: Record<string, () => void> = {}
  const troca = (id: string, faz: () => void) => (acoes[id] = () => (faz(), som.poe(), rapida(), personalizar()))
  for (const [id, , dia] of ABAS_ESTILO) if (diaAberto() >= dia) acoes[`aba-${id}`] = () => ((abaEstilo = id), personalizar())
  const nome = () => {
    for (const id of Object.keys(ESTILOS) as Estilo[]) troca(id, () => (s.estilos = escolheEstilo(s.estilos, id, diaAberto())))
    return `<label class="titulo-campo"><span class="muted small">Title</span><input id="titulo" type="text" maxlength="${TITULO_MAX}" placeholder="Henridu's Tavern" autocomplete="off" spellcheck="false"></label>
    <p class="muted small">${diaAberto() >= DOIS_ESTILOS_DESDE ? 'Subtitles: pick up to two. Half of your new guests come for them.' : `Subtitle: half of your new guests come for it. A second one from day ${DOIS_ESTILOS_DESDE}.`}</p>
    <div class="lista tres">${(Object.keys(ESTILOS) as Estilo[]).map((id) => `<button class="btn produto estilo${s.estilos.includes(id) ? ' contratado' : ''}" data-a="${id}" aria-pressed="${s.estilos.includes(id)}"><span class="produto-info"><b>${ESTILOS[id].nome}</b></span>${svg(ESTILOS[id].g(), 24)}<span class="produto-nota">${ESTILOS[id].texto}</span></button>`).join('')}</div>`
  }
  // a primeira opção (-1) é Default: sem uniforme, cada palco, tapete e cama com a sua cor, lanternas só à noite
  const paleta = (campo: 'cor' | 'corPalco' | 'corTapete' | 'corCama' | 'corLuz') => `<div class="cores">${[{ nome: 'Default', cor: '' }, ...CORES.map((c) => (campo !== 'corLuz' ? c : { nome: c.luz === '#ffffff' ? 'White' : c.nome, cor: c.luz }))].map((c, n) => {
      troca(`${campo}-${n - 1}`, () => {
        s[campo] = n - 1
        if (campo === 'cor') trocaRetrato()
        if (campo === 'corTapete') pintaFundo()
      })
      return `<button class="btn cor" data-a="${campo}-${n - 1}" aria-pressed="${s[campo] === n - 1}" ${n ? `aria-label="${c.nome}" title="${c.nome}" style="background:${c.cor}"` : ''}>${n ? '' : c.nome}</button>`
    }).join('')}</div>`
  const secao = (titulo: string, texto: string, corpo: string) => `<h3 class="ouro">${titulo} <span class="muted small">${texto}</span></h3>${corpo}`
  const equipe = () => secao('Uniform', 'Clothes and the sign', paleta('cor')) + (diaAberto() < CHAPEU_DESDE
    ? `<h3 class="muted">Hats · ${travaDia(CHAPEU_DESDE)}</h3>`
    : secao('Hats', 'One for everybody. Buy once, keep it forever', `<div class="lista quatro">${[{ id: '', nome: 'No hat', preco: 0 }, ...CHAPEUS].map((c) => {
      const usa = s.chapeu === c.id, tem = !c.id || s.chapeus.includes(c.id)
      acoes[`chapeu-${c.id}`] = () => (poeChapeu(c.id), personalizar())
      return `<button class="btn material" data-a="chapeu-${c.id}" aria-pressed="${usa}" ${!tem && s.ouro < c.preco ? 'disabled' : ''}>${svg(vestir(HENRIDU, c.id), 32)}<span>${c.nome}<br><span class="${tem ? 'muted' : 'preco'}">${usa ? 'In use' : !c.id ? 'Free' : tem ? 'Owned' : `${c.preco}g`}</span></span></button>`
    }).join('')}</div>`))
  const cor = () => [
    secao('Stages', 'All the curtains', paleta('corPalco')),
    secao('Carpets', 'Carpet floor and rugs in the rooms', paleta('corTapete')),
    secao('Beds', 'Blankets in the rooms', paleta('corCama')),
    secao('Light', 'With a color, lamps stay on all day', paleta('corLuz')),
  ].join('')
  const materiais = () => ([['piso', 'Floor', PISOS, (m: Material) => amostra(m, 'w')], ['parede', 'Walls', PAREDES, (m: Material) => amostra(m, '#')], ['madeira', 'Furniture', MADEIRAS, (_: Material, i: number) => naMadeira(MESA_G, i)]] as const).map(([campo, titulo, lista, g]) => {
    lista.forEach((_, i) => (acoes[`${campo}-${i}`] = () => ((s.ouro -= lista[i].preco), (s[campo] = i), pintaFundo(), som.moeda(), personalizar())))
    return `<p class="muted small">${titulo}</p><div class="lista quatro">${lista.map((m, i) => `<button class="btn material" data-a="${campo}-${i}" aria-pressed="${s[campo] === i}" ${s[campo] === i || s.ouro < m.preco ? 'disabled' : ''}>${svg(g(m, i), 32)}<span>${m.nome}<br><span class="${s[campo] === i ? 'muted' : 'preco'}">${s[campo] === i ? 'In use' : `${m.preco}g`}</span></span></button>`).join('')}</div>`
  }).join('')
  const corpo = { nome, equipe, cor, materiais }[abaEstilo]() // antes do abrir: também registra os cliques da aba
  abrir(`<h2 class="painel-titulo">Customize</h2>
    <div class="abas" role="tablist">${ABAS_ESTILO.map(([id, titulo, dia]) => diaAberto() >= dia
      ? `<button class="btn" role="tab" data-a="aba-${id}" aria-selected="${id === abaEstilo}">${titulo}</button>`
      : `<button class="btn trancado" role="tab" disabled title="${travaDia(dia)}">${titulo}</button>`).join('')}</div>
    ${corpo}`, acoes)
  caixa.classList.add('loja-painel') // mesmo tamanho em todas as abas, como na loja
  const campo = caixa.querySelector<HTMLInputElement>('#titulo')
  if (campo) campo.value = s.titulo, campo.addEventListener('input', () => (s.titulo = campo.value.trim()))
}
$('estilo').addEventListener('click', () => (diaAberto() < ESTILO_DESDE ? (som.erro(), avisar(`Customize unlocks on day ${ESTILO_DESDE}: give your tavern a name and a subtitle.`)) : personalizar()))

// ---------------------------------------------------------------- políticas (dia 20): proibir públicos especializa a taverna
const banido = (p: Politica) => diaAberto() >= POLITICAS_DESDE && s.banidos.includes(p)
const bonusDe = (c: Cliente) => bonusPolitica(diaAberto() >= POLITICAS_DESDE ? s.banidos : [], !deFora(c.quem), emCena().length > 0)
/** Baniu: quem é desse grupo e já está na taverna sai agora, sem dar nota. O que já pagou fica pago; a gorjeta se perde. */
function expulsa(id: Politica) {
  const alvo = (c: Cliente) => c.estado !== 'saindo' && !c.pedido && (id === 'alcool' ? c.publico === 'alcool' : id === 'show' ? c.estado === 'assistindo' : c.quem.raca === id) // VIP vem por convite: as políticas nunca valeram para ele
  for (const g of [...brigas]) if (alvo(g.a) || alvo(g.b)) separa(g)
  for (const c of clientes.filter(alvo)) {
    if (c.estado === 'quarto') [c.x, c.y] = passagem(doQuarto(c.quarto!)) // sai do quarto pela porta
    c.humor = c.emote = 'bravo'
    c.emoteT = 2.5
    const dentro = naCasa(c)
    gesto(id === 'troll' && dentro ? 'impacto' : 'bate', c.x, c.y - 14, { cor: '#db6b54' })
    sair(c, false, false)
    if (id === 'troll' && dentro) c.furia = 3 + Math.floor(Math.random() * 3) // o orc não aceita calado: 3 a 5 móveis
  }
}
/** Os botões de aba de um painel; a que ainda não abriu fica apagada, com o dia. */
const abas = (lista: readonly (readonly [id: string, nome: string, dia: number])[], atual: string) => `<div class="abas" role="tablist">${lista.map(([id, nome, dia]) => diaAberto() >= dia
  ? `<button class="btn" role="tab" data-a="aba-${id}" aria-selected="${id === atual}">${nome}</button>`
  : `<button class="btn trancado" role="tab" disabled title="${travaDia(dia)}">${nome}</button>`).join('')}</div>`
let abaPoliticas: 'publico' | 'regras' = 'publico'
function politicas() {
  const vai = (id: typeof abaPoliticas) => () => { abaPoliticas = id; politicas() }
  const acoes: Record<string, () => void> = { 'aba-publico': vai('publico'), 'aba-regras': vai('regras') }
  const corpo = abaPoliticas === 'regras' ? regrasDaCasa(acoes) : publicos(acoes)
  abrir(`<h2 class="painel-titulo">Policies</h2>${abas([['publico', 'Guests', POLITICAS_DESDE], ['regras', 'House rules', REGRAS_DESDE]], abaPoliticas)}${corpo}`, acoes)
  caixa.classList.add('loja-painel') // mesmo tamanho nas duas abas
}
/** Aba House rules: uma escolha por regra, que vale na hora. */
function regrasDaCasa(acoes: Record<string, () => void>) {
  const opcoes: { id: RegraGorjeta; nome: string; desc: string; mais: string; g: Grid }[] = [
    { id: 'livre', nome: 'Free tips', desc: 'Guests leave what they like on the table', mais: 'Best when guests wait little and someone collects. Other guests and goblins may take it.', g: PEPITA },
    { id: 'taxa', nome: 'Service charge', desc: `${TAXA_SERVICO * 100}% on every bill, straight to you`, mais: 'The same from everyone and nothing to steal, but no big tips. Someone still clears the tables.', g: BAU_G },
    { id: 'sem', nome: 'No tipping', desc: `Nobody tips, and ${Math.round((SEM_GORJETA - 1) * 100)}% more guests come`, mais: 'Only worth it with seats to spare. Someone still clears the tables.', g: rosto(COMUNS[0], 'neutro') },
  ]
  for (const { id } of opcoes) acoes[id] = () => ((s.regraGorjeta = id), som.poe(), politicas())
  return `<p class="muted small">Pick one. It takes effect right away. Coins thrown on the stages stay the same.</p>
    <h3>Tips</h3>
    <div class="lista uma-coluna">${opcoes.map(({ id, nome, desc, mais, g }) => { const usa = s.regraGorjeta === id; return `<button class="btn produto politica${usa ? ' contratado' : ''}" data-a="${id}" aria-pressed="${usa}" title="${mais}"><span class="produto-info"><b>${nome}</b><span class="muted">${desc}</span></span><span class="produto-preco">${usa ? 'Active' : ''}</span>${svg(g, 24)}</button>` }).join('')}</div>`
}
/** Aba Guests: quem pode entrar. */
function publicos(acoes: Record<string, () => void>) {
  const cartao = (id: Politica, nome: string, g: Grid, bom: string, ruim: string, troca: string) => {
    const fora = s.banidos.includes(id)
    acoes[id] = () => {
      s.banidos = fora ? s.banidos.filter((p) => p !== id) : [...s.banidos, id]
      if (!fora) expulsa(id)
      som.poe()
      politicas()
    }
    return `<button class="btn produto politica${fora ? ' banida' : ''}" data-a="${id}" aria-pressed="${fora}" title="+ ${bom}&#10;- ${ruim}&#10;Ban: ${troca}"><span class="produto-info"><b>${nome}</b></span><span class="produto-preco">${fora ? 'Banned' : 'Allowed'}</span>${svg(g, 24)}</button>`
  }
  const de = (raca: string) => spriteDe(ANOES.find((a) => a.raca === raca)!)
  return `<p class="muted small">Click to ban or allow. It takes effect right away: banned guests inside are sent out.</p>
    <div class="lista">${cartao('alcool', 'Alcohol', icone('B'), 'Drinkers, bets and double tips', 'Fights and sleepers', 'more families')}
    ${cartao('show', 'Show crowd', PALCO_G.musica, 'Leave coins on your stages', 'Take up room, buy nothing', 'better tips in a show')}</div>
    <hr class="divisor-painel">
    <div class="lista">${cartao('goblin', 'Goblins', de('goblin'), 'Eat fast and free the table', 'Steal tips, upset some dwarves', 'dwarves tip 50% more')}
    ${cartao('troll', 'Orcs', de('troll'), 'Buy 3 servings at once', 'May break chairs and tables', 'nothing breaks, but each orc inside smashes 3 to 5 tables or chairs before leaving')}
    ${cartao('elfo', 'Elves', de('elfo'), 'Pay 4 times the price', 'Upset some dwarves', 'dwarves buy 2 servings')}
    ${cartao('kobold', 'Kobolds', de('kobold'), 'More guests to serve', 'Stay long, never tip', 'faster tables')}</div>`
}

// ---------------------------------------------------------------- festas (dia 24): feriados com data e festas provocadas, pedindo decoração e comida
const pratosNoBalcao = () => vivo.flatMap((v) => (v.prato ? [v.prato.receita.id] : []))
const pronta = (f: Festa) => cumpre(f, s.pecas.filter((p) => !naMao.has(p)), pratosNoBalcao(), s.chapeu)
const maisGorjeta = (f: Festa) => (bonusFesta(f.id) === 2 ? 'tips are doubled' : `tips are ${Math.round((bonusFesta(f.id) - 1) * 100)}% bigger`)
/** Vale até o fim do dia, mesmo que a comida acabe. */
function comecaFesta(f: Festa) {
  hoje.festa = f.id
  ganhaFama('festa', 'great party', cam.x + W / 2, cam.y + 56)
  feitos = feitos.filter((x) => !x.pecas.some((p) => p.tipo === 'decor')) // a decoração já serviu: não volta mais ao preço cheio
  s.festas = [...s.festas, [s.dia, f.id]]
  som.fanfarra()
  explode(cam.x + W / 2, cam.y + 40, 60, CONFETE, 90)
  avisarImportante(`${f.nome}! The party is on: a lot of guests are coming until closing time, and ${maisGorjeta(f)}.`)
}
let abaFesta: 'feriados' | 'fazer' = 'feriados'
function festas() {
  const acoes: Record<string, () => void> = { 'aba-feriados': () => ((abaFesta = 'feriados'), festas()), 'aba-fazer': () => ((abaFesta = 'fazer'), festas()) }
  const pratos = pratosNoBalcao()
  /** O chapéu que a festa pede: o clique leva à aba Employees do Customize, onde se escolhe. */
  const gorro = (id: string) => {
    const c = CHAPEUS.find((c) => c.id === id)!, usa = s.chapeu === id, tem = s.chapeus.includes(id)
    acoes.gorro = () => ((abaEstilo = 'equipe'), personalizar())
    return `<button class="btn produto${usa ? ' contratado' : ''}" data-a="gorro" ${diaAberto() < CHAPEU_DESDE ? 'disabled' : ''}><span class="produto-info"><b>${c.nome}</b><span class="muted">${diaAberto() < CHAPEU_DESDE ? travaDia(CHAPEU_DESDE) : usa ? 'Staff wearing it' : 'Pick the hat'}</span></span><span class="produto-preco">${tem ? 'Owned' : `${c.preco}g`}</span>${svg(c.g, 24)}</button>`
  }
  const cartao = (f: Festa, quando: string, vende: boolean, botao = '', temComida = contaComida(f, pratos)) => `<div class="festa-titulo"><h3 class="ouro">${f.nome} · ${quando}</h3>${botao}</div><p class="muted small">${f.texto} During the party, <b class="ouro">${maisGorjeta(f)}</b>.</p>
    <div class="lista">${f.decor.flatMap(({ ks, n }) => ks.map((k) => {
      const d = DECOR.find((d) => d.k === k)!, tem = contaDecor(ks, s.pecas), trava = !!d.festa && !vende // só dura o dia: fora da hora seria ouro jogado fora
      acoes[`decor-${k}`] = () => segura({ tipo: 'decor', k, x: 0, y: 0 }, d.preco)
      return `<button class="btn produto${tem >= n ? ' contratado' : ''}" data-a="decor-${k}" ${trava || d.preco > s.ouro ? 'disabled' : ''}><span class="produto-info"><b>${d.nome}</b><span class="muted">${tem} / ${n}${ks.length > 1 ? ', any mix' : ''}</span></span><span class="produto-preco">${d.preco}g</span>${svg(props[k], 24)}</button>`
    })).join('')}${f.chapeu ? gorro(f.chapeu) : ''}</div>
    <div class="festa-comida${temComida >= f.n ? ' ok' : ''}">
      <div class="festa-comida-topo"><b>Food on your counters</b><span>${temComida >= f.n ? 'Ready' : `${temComida} / ${f.n}`}</span></div>
      <p class="muted small">Any ${f.n} of these ${f.comidas.length}</p>
      <ul>${f.comidas.map((id) => { const r = RECEITAS.find((r) => r.id === id)!, tem = pratos.includes(id); return `<li class="${tem ? 'tem' : ''}">${svg(icone(r.icone), 24)}<span>${r.nome}</span>${tem ? '<i aria-label="on a counter">✓</i>' : ''}</li>` }).join('')}</ul>
    </div>`
  const quando = (dia: number) => dia === s.dia ? (hoje.festa ? 'Happening now' : 'Today') : dia === s.dia + 1 ? 'Tomorrow' : `Day ${dia}`
  const espera = s.ultimaFesta + DESCANSO_FESTA, passadas = historicoFestas(s.dia, s.festas)
  const corpo = abaFesta === 'feriados'
    ? `<p class="muted small">Have everything ready on the day and the tavern fills up. If not, few guests come. Party decor is sold on the day and is gone when it ends.</p>${proximosFeriados(s.dia).map((p) => cartao(p.festa, quando(p.dia), p.dia === s.dia)).join('<hr class="divisor-painel">')}${passadas.length ? `<hr class="divisor-painel"><h3 class="muted">History</h3><div class="festa-historico">${passadas.map((p) => `<span>${svg(props[p.festa.decor[0].ks[0]], 24)}</span><b>${p.festa.nome}</b><span class="muted">Day ${p.dia}</span><span class="${p.feita ? 'feita' : 'muted'}">${p.feita ? 'Celebrated' : 'Not celebrated'}</span>`).join('')}</div>` : ''}`
    : `<p class="muted small">Gather what a party asks for, then start it. It lasts until closing time, and so does party decor like balloons and gifts. One every ${DESCANSO_FESTA} days, and never on a holiday.</p>${FESTAS.map((f) => {
      const livre = !hoje.festa && aberto() && podeFestejar(s.dia, s.ultimaFesta)
      acoes[`festa-${f.id}`] = () => {
        if (!livre || !pronta(f)) return som.erro()
        s.ultimaFesta = s.dia
        modal.hidden = true
        comecaFesta(f)
      }
      return cartao(f, hoje.festa === f.id ? 'Happening now' : livre ? (pronta(f) ? 'Ready' : 'Not ready') : feriado(s.dia) ? 'Not on a holiday' : s.dia < espera && s.ultimaFesta ? `From day ${espera}` : 'Not now', livre, `<button class="btn btn-gold" data-a="festa-${f.id}" ${livre && pronta(f) ? '' : 'disabled'}>Start</button>`)
    }).join('<hr class="divisor-painel">')}`
  abrir(`<h2 class="painel-titulo">Parties</h2>
    <div class="abas" role="tablist">${([['feriados', 'Holidays'], ['fazer', 'Make a party']] as const).map(([id, nome]) => `<button class="btn" role="tab" data-a="aba-${id}" aria-selected="${id === abaFesta}">${nome}</button>`).join('')}</div>
    ${corpo}`, acoes)
}
$('festas').addEventListener('click', () => (diaAberto() < FESTAS_DESDE ? (som.erro(), avisar(`Parties unlocks on day ${FESTAS_DESDE}: holidays and parties that fill the tavern.`)) : festas()))

// ---------------------------------------------------------------- inventário (dia 22): comida nos balcões e a recolher; do dia 28, encomendas
const pratoDe = (id: string) => [...RECEITAS, ...DOS_ANEXOS].find((r) => r.id === id)!
/** Porções livres nos balcões e nos estoques, sem as que alguém já vem buscar. */
const porcoesDe = (r: Receita) => indices('balcao').reduce((n, b) => n + (vivo[b].prato?.receita === r ? Math.max(0, vivo[b].prato!.porcoes - reservas(b)) : 0), 0) + indices('deposito').reduce((n, d) => n + (vivo[d].guardado?.receita === r ? vivo[d].guardado!.porcoes : 0), 0)
type Coleta = { r: Receita; n: number; onde: string; indo?: boolean; faz: () => void }
/** Comida pronta fora dos balcões. Da estação ela vai na hora; o lote do prédio e a colheita, o Henridu busca. */
const paraRecolher = (): Coleta[] => {
  const fila = [henridu.tarefa, ...limpezas]
  return [
    ...s.pecas.flatMap((p, i): Coleta[] => (cozinha(i) && pronto(vivo[i]) && !estragou(vivo[i]) ? [{ r: vivo[i].receita!, n: rende(i), onde: { forno: 'Oven', barril: 'Barrel', alquimia: 'Alchemy', fornalha: 'Furnace', cervejaria: 'Brewing vat' }[p.tipo as string] ?? '', faz: () => recolhe(i) }] : [])),
    ...salas.filter(lotePronto).map((c): Coleta => ({ r: produto(c)!, n: porcoesLote(c), onde: nomeSala(c), indo: buscando(c), faz: () => cliqueSala(c) })),
    ...PLOTS.flatMap((k): Coleta[] => (s.fazenda[k] && ehCanteiro(s.fazenda[k].uso) && !insumoDe(s.fazenda[k]) && proximaAcao(s.fazenda[k]) === 'colher' ? [{ r: pratoDe(s.fazenda[k].cultura!), n: COLHEITA, onde: 'Farm', indo: fila.some((t) => t?.tipo === 'horta' && t.k === k), faz: () => cliquePlot(k)?.() }] : [])),
  ]
}
/** Entrega a encomenda: tira as porções dos estoques, depois dos balcões (do mais vazio ao mais cheio), e recebe. */
function entrega(e: Encomenda) {
  const r = pratoDe(e.id)
  if (porcoesDe(r) < e.n) return som.erro()
  let falta = e.n
  for (const d of indices('deposito').filter((d) => vivo[d].guardado?.receita === r)) {
    const g = vivo[d].guardado!, tira = Math.min(falta, g.porcoes)
    falta -= tira
    if ((g.porcoes -= tira) <= 0) vivo[d].guardado = undefined
  }
  for (const b of indices('balcao').filter((b) => vivo[b].prato?.receita === r).sort((a, b) => vivo[a].prato!.porcoes - vivo[b].prato!.porcoes)) {
    const tira = Math.min(falta, Math.max(0, vivo[b].prato!.porcoes - reservas(b)))
    falta -= tira
    if ((vivo[b].prato!.porcoes -= tira) <= 0) vivo[b].prato = null
  }
  s.encomendas = s.encomendas.filter((x) => x !== e)
  s.ouro += e.paga
  hoje.vendas += e.paga
  som.moeda()
  explode(cam.x + W / 2, cam.y + 40, 30, OURO, 70)
  avisar(`Order delivered: ${e.n} ${r.nome} for ${e.paga}g!`)
}
/** Entrega a encomenda da safra: a matéria-prima sai da despensa. */
function entregaSafra(e: EncomendaSafra) {
  if ((s.insumos[e.id] ?? 0) < e.n) return som.erro()
  s.insumos[e.id]! -= e.n
  s.safras = s.safras.filter((x) => x !== e)
  s.ouro += e.paga
  hoje.vendas += e.paga
  som.moeda()
  explode(cam.x + W / 2, cam.y + 40, 30, OURO, 70)
  avisar(`Order delivered: ${e.n} ${INSUMOS[e.id]} for ${e.paga}g!`)
}
let abaInventario: 'comida' | 'encomendas' | 'safra' = 'comida'
function inventario() {
  const acoes: Record<string, () => void> = { 'aba-comida': () => ((abaInventario = 'comida'), inventario()), 'aba-encomendas': () => ((abaInventario = 'encomendas'), inventario()), 'aba-safra': () => ((abaInventario = 'safra'), inventario()) }
  const comida = () => {
    const lugares = indices('balcao').map((b) => vivo[b].prato).sort((a, b) => (b?.receita.preco ?? 0) - (a?.receita.preco ?? 0)) // um cartão por lugar de balcão (o triplo tem três), os vazios no fim
    const colher = paraRecolher()
    return `<h3 class="ouro">On your counters</h3>${lugares.length ? `<div class="inv-grade">${lugares.map((p) => p ? `<div class="inv-slot">${svg(icone(p.receita.icone), 32)}<b>${p.porcoes}</b><span>${p.receita.nome}</span></div>` : '<div class="inv-slot vazio" role="img" aria-label="Empty counter"></div>').join('')}</div>` : '<p class="muted small">No counters yet.</p>'}
    ${indices('deposito').length || despensaTxt() ? `<h3 class="ouro">In storage</h3><div class="inv-grade">${indices('deposito').map((d) => vivo[d].guardado).map((p) => p ? `<div class="inv-slot">${svg(icone(p.receita.icone), 32)}<b>${p.porcoes}</b><span>${p.receita.nome}</span></div>` : '<div class="inv-slot vazio" role="img" aria-label="Empty storage"></div>').join('')}${(Object.keys(INSUMOS) as Insumo[]).filter((k) => s.insumos[k]).map((k) => `<div class="inv-slot">${svg(icone(k), 32)}<b>${s.insumos[k]}</b><span>${INSUMOS[k]}</span></div>`).join('')}</div>` : ''}
    <h3 class="ouro">Ready to collect</h3>${colher.length ? `<div class="inv-grade">${colher.map(({ r, n, onde, indo, faz }, k) => {
      const cabe = lugarPara(r, n) !== undefined
      acoes[`colhe-${k}`] = () => (faz(), inventario())
      return `<button class="btn inv-slot" data-a="colhe-${k}" ${indo || !cabe ? 'disabled' : ''}>${svg(icone(r.icone), 32)}<b>${n}</b><span>${r.nome}</span><span class="muted">${indo ? 'On the way' : cabe ? onde : 'No room for it'}</span></button>`
    }).join('')}</div>` : '<p class="muted small">Nothing is ready right now.</p>'}`
  }
  const encomendas = () => `<p class="muted small">Deliver before closing time. New orders come every morning.</p>
    ${s.encomendas.length ? `<div class="lista uma-coluna">${s.encomendas.map((e, k) => {
      const r = pratoDe(e.id), tem = porcoesDe(r), ok = tem >= e.n
      acoes[`entrega-${k}`] = () => (entrega(e), inventario())
      return `<button class="btn produto encomenda${ok ? ' contratado' : ''}" data-a="entrega-${k}" ${ok ? '' : 'disabled'}><span class="produto-info"><b>${e.n} ${r.nome}</b><span class="muted">${ok ? 'Click to deliver' : `You have ${tem}`}</span></span><span class="produto-preco">${e.paga}g</span>${svg(icone(r.icone), 24)}</button>`
    }).join('')}</div>` : '<p>All orders delivered! New ones come tomorrow morning.</p>'}`
  const safra = () => `<p class="muted small">Raw goods straight from your storage. Deliver before closing time: new orders come every morning.</p>
    ${s.safras.length ? `<div class="lista uma-coluna">${s.safras.map((e, k) => {
      const tem = s.insumos[e.id] ?? 0, ok = tem >= e.n
      acoes[`safra-${k}`] = () => (entregaSafra(e), inventario())
      return `<button class="btn produto encomenda${ok ? ' contratado' : ''}" data-a="safra-${k}" ${ok ? '' : 'disabled'}><span class="produto-info"><b>${e.n} ${INSUMOS[e.id]}</b><span class="muted">${ok ? 'Click to deliver' : `You have ${tem}`}</span></span><span class="produto-preco">${e.paga}g</span>${svg(icone(e.id), 24)}</button>`
    }).join('')}</div>` : '<p>All orders delivered! New ones come tomorrow morning.</p>'}`
  if (diaAberto() < ENCOMENDAS_DESDE || (abaInventario === 'safra' && diaAberto() < SAFRA_DESDE)) abaInventario = 'comida'
  const corpo = { comida, encomendas, safra }[abaInventario]()
  abrir(`<h2 class="painel-titulo">Inventory</h2>
    ${abas([['comida', 'Food', INVENTARIO_DESDE], ['encomendas', 'Orders', ENCOMENDAS_DESDE], ['safra', 'Harvest orders', SAFRA_DESDE]], abaInventario)}
    ${corpo}`, acoes)
  caixa.classList.add('loja-painel')
}
$('inventario').addEventListener('click', () => (diaAberto() < INVENTARIO_DESDE ? (som.erro(), avisar(`The inventory unlocks on day ${INVENTARIO_DESDE}: all your food in one place.`)) : inventario()))

// ---------------------------------------------------------------- finanças: relatório dos dias fechados
/** Barras de um valor por dia (os últimos 14): verde para cima, vermelho quando negativo; `b` empilha uma segunda série em vermelho. */
function barras(h: DiaFechado[], a: (d: DiaFechado) => number, b?: (d: DiaFechado) => number) {
  const dias = h.slice(-14), topo = Math.max(1, ...dias.map((d) => Math.abs(a(d)) + (b ? b(d) : 0)))
  return `<div class="fin-barras">${dias.map((d) => {
    const va = a(d), vb = b ? b(d) : 0, pct = (v: number) => `${Math.round((Math.abs(v) / topo) * 100)}%`
    return `<div class="fin-coluna" title="Day ${d.dia}: ${va}${b ? ` / ${vb}` : ''}"><div class="fin-pilha">${b ? `<i class="fin-b" style="height:${pct(vb)}"></i>` : ''}<i class="${va < 0 ? 'fin-neg' : 'fin-a'}" style="height:${pct(va)}"></i></div><small>${d.dia}</small></div>`
  }).join('')}</div>`
}
let abaFinancas: 'geral' | 'equipe' | 'taxas' = 'geral'
const taxasDeHoje = () => { const de = (m: Margem) => ({ margem: s.margens[m], ...hoje.taxas[m] }); return { food: de('food'), alcool: de('alcool'), show: de('show') } }
const MARGENS: [Margem, string, Grid][] = [['food', 'Food', icone('Q')], ['alcool', 'Drinks', icone('B')], ['show', 'Entertainment', PALCO_G.musica]]
const comSinal = (v: number) => `${v > 0 ? '+' : ''}${v}%`
/** Aba Taxes: um slider por margem e o que cada dia rendeu com ela. O preço que mais rende (`picos`) nunca aparece: é para achar tentando. */
function taxas() {
  const cheio = (m: number) => `${((m - MARGEM.min) / (MARGEM.max - MARGEM.min)) * 100}%`
  const dias = [{ dia: 0, taxas: taxasDeHoje() }, ...s.historico.filter((d) => d.taxas && d.dia !== s.dia).slice(-7).reverse()]
  return `<p class="muted small">The profit you add on top of the usual price. The more you add, the fewer people buy. Somewhere in between is the margin that earns the most: watch your sales to find it. It moves a little every day.</p>
    <div class="config-sons taxas">${MARGENS.map(([m, nome, g]) => `<label>${svg(g, 24)}<span>${nome}</span><input type="range" data-m="${m}" min="${MARGEM.min}" max="${MARGEM.max}" step="${MARGEM.passo}" value="${s.margens[m]}" style="--v: ${cheio(s.margens[m])}"><b>${comSinal(s.margens[m])}</b></label>`).join('')}</div>
    <p class="muted small">Entertainment: rooms, betting and coins for the show. <b class="vermelho">${hoje.caros}</b> stayed away because of the prices today.</p>
    <table class="fin-tabela"><thead><tr><th>Day</th>${MARGENS.map(([, nome]) => `<th colspan="3">${nome}</th>`).join('')}</tr></thead><tbody>${dias.map((d) => `<tr><td>${d.dia || 'Today'}</td>${MARGENS.map(([m]) => { const t = d.taxas![m]; return `<td class="muted"${d.dia ? '' : ` data-hoje="${m}"`}>${comSinal(t.margem)}</td><td>${t.n} sold</td><td class="ouro">${t.g}g</td>` }).join('')}</tr>`).join('')}</tbody></table>`
}
/** Como os de volume: mudam na hora, sem redesenhar o painel. */
function ligaMargens() {
  for (const i of caixa.querySelectorAll<HTMLInputElement>('[data-m]')) {
    i.addEventListener('input', () => {
      const v = (s.margens[i.dataset.m as Margem] = Number(i.value))
      i.nextElementSibling!.textContent = caixa.querySelector(`[data-hoje="${i.dataset.m}"]`)!.textContent = comSinal(v)
      i.style.setProperty('--v', `${((v - MARGEM.min) / (MARGEM.max - MARGEM.min)) * 100}%`)
    })
  }
}
const cartaoFin = (rotulo: string, valor: string, cls = '') => `<div class="dia-cartao fin-cartao"><span>${rotulo}</span><b class="dia-valor ${cls}">${valor}</b></div>`
/** Aba Employees: quanto a equipe de hoje custa por dia, por pessoa, e se o que a taverna rende paga por ela. */
function custoDaEquipe() {
  const gente = folha().sort((a, b) => b.valor - a.valor), custo = salarios(), h = s.historico, { antes, lucro, parte } = pesoDaEquipe(h, custo), pct = (v: number) => (antes > 0 ? `${Math.round((v / antes) * 100)}%` : '-')
  const [nota, cor] = parte === undefined ? ['-', ''] : !custo ? ['Free', 'verde'] : parte <= 0.25 ? ['Cheap', 'verde'] : parte <= 0.5 ? ['Fair', ''] : ['Expensive', 'vermelho']
  const ouro = (v: number) => `<td class="${v < 0 ? 'vermelho' : 'ouro'}">${v}g</td>`
  return `<div class="dia-grade fin-grade">
      ${cartaoFin('Team cost', `${custo}g / day`)}
      ${cartaoFin('Profit with this team', h.length ? `${lucro}g / day` : '-', lucro < 0 ? 'vermelho' : '')}
      ${cartaoFin('This team is', `${nota}${custo && parte !== undefined ? ` · ${pct(custo)}` : ''}`, cor)}
    </div>
    <p class="muted small">${h.length ? `${h.length > 1 ? `Your last ${Math.min(7, h.length)} days` : 'Your last day'} made ${antes}g${h.length > 1 ? ' a day' : ''} before wages. The % is the part of it that goes to the team.` : 'Close a day to compare the team with what the tavern makes.'}</p>
    <h3 class="fin-titulo">Today's team</h3>
    ${gente.length ? `<table class="fin-tabela fin-equipe"><thead><tr><th>Name</th><th>Job</th><th>Per day</th><th>Share</th></tr></thead><tbody>${gente.map((a) => `<tr><td>${svg(a.g, 24)}${a.nome}</td><td>${a.funcao ? ABAS_EQUIPE.find(([f]) => f === a.funcao)![1] : 'Stage'}</td><td>${a.valor}g</td><td>${pct(a.valor)}</td></tr>`).join('')}</tbody></table>` : '<p class="muted">Nobody works for you yet. Hire helpers with the Staff button.</p>'}
    ${h.length ? `<h3 class="fin-titulo">By day <small class="muted">profit · <span class="vermelho">wages</span></small></h3>${barras(h, (d) => d.lucro, (d) => d.salarios)}
    <table class="fin-tabela"><thead><tr><th>Day</th><th>Before wages</th><th>Wages</th><th>Profit</th><th>With today's team</th></tr></thead><tbody>${[...h].reverse().map((d) => `<tr><td>${d.dia}</td><td>${d.lucro + d.salarios}g</td><td class="vermelho">${d.salarios}g</td>${ouro(d.lucro)}${ouro(d.lucro + d.salarios - custo)}</tr>`).join('')}</tbody></table>` : ''}`
}
function financas() {
  const vai = (id: typeof abaFinancas) => () => { abaFinancas = id; financas() }
  abrir(`<h2 class="painel-titulo">Finances</h2>
    ${abas([['geral', 'Overview', FINANCAS_DESDE], ['equipe', 'Employees', s.gratis ? 0 : EMPREGADOS_DESDE], ['taxas', 'Taxes', TAXAS_DESDE]], abaFinancas)}
    ${{ geral: relatorio, equipe: custoDaEquipe, taxas }[abaFinancas]()}`, { 'aba-geral': vai('geral'), 'aba-equipe': vai('equipe'), 'aba-taxas': vai('taxas') })
  caixa.classList.add('loja-painel') // mesmo tamanho em todas as abas
  ligaMargens()
}
function relatorio() {
  const h = s.historico, t = totaisHistorico(h)
  const linhas = [...h].reverse().map((d) => `<tr><td>${d.dia}</td><td>${d.vendas + d.gorjetas}g</td><td class="vermelho">${d.custos + d.salarios}g</td><td class="${d.lucro < 0 ? 'vermelho' : 'ouro'}">${d.lucro}g</td><td>${d.gorjetas}g</td><td>${d.servidos}</td><td class="vermelho">${d.bravos}</td><td>${d.nota ?? '-'}</td></tr>`).join('')
  return !h.length ? '<p class="muted">Reports start when your next day closes.</p>' : `
    <div class="dia-grade fin-grade">
      ${cartaoFin('Total profit', `${t.lucro}g`, t.lucro < 0 ? 'vermelho' : '')}
      ${cartaoFin('Tips', `${t.gorjetas}g`)}
      ${cartaoFin('Served', String(t.servidos))}
      ${cartaoFin('Left hungry', String(t.bravos), 'vermelho')}
      ${cartaoFin('Best day', t.melhor ? `Day ${t.melhor.dia} · ${t.melhor.lucro}g` : '-')}
      ${cartaoFin('Avg rating', t.nota === null ? '-' : t.nota.toFixed(1))}
    </div>
    <h3 class="fin-titulo">Profit by day</h3>${barras(h, (d) => d.lucro)}
    <h3 class="fin-titulo">Guests by day <small class="muted">served · <span class="vermelho">left hungry</span></small></h3>${barras(h, (d) => d.servidos, (d) => d.bravos)}
    <h3 class="fin-titulo">Tips by day</h3>${barras(h, (d) => d.gorjetas)}
    <h3 class="fin-titulo">Every day</h3>
    <table class="fin-tabela"><thead><tr><th>Day</th><th>Earned</th><th>Costs</th><th>Profit</th><th>Tips</th><th>Served</th><th>Hungry</th><th>Rating</th></tr></thead><tbody>${linhas}</tbody></table>`
}

const CINZA: Record<string, string> = { '#4c3934': '#392a27', '#e4b64c': '#523f39', '#93671d': '#392b27', '#f6da89': '#786053' }
const ESTRELA_APAGADA: Grid = ESTRELA.map((l) => l.map((c) => c && CINZA[c])) // cor no desenho, sem filtro CSS
const estrelaAte = (parte: number): Grid => ESTRELA.map((l, y) => l.map((c, x) => (x < l.length * parte ? c : ESTRELA_APAGADA[y][x]))) // acesa da esquerda até `parte`
/** O que há de novo no dia que começa: clima, barraca, feriado e as dicas do que abriu. Vale ao abrir o dia e ao voltar para um save. */
function anunciaDia() {
  if (s.neve) avisarImportante(temLareira() ? 'Snowy day! Your fireplace keeps the tavern warm and guests keep coming.' : 'Snowy day! Few guests brave the cold. A fireplace (Utility) warms the whole tavern, a brazier (Decor) only the seats near it.')
  if (s.dia === NEVE_DESDE) dica('neve', 'From now on some days bring snow, and few guests come out in the cold. Build a Fireplace (Shop, Utility) to keep them coming!', NEVE_DESDE)
  if (s.chuva) avisarImportante('Rainy day! Fewer passers-by on the street, but guests hurry in out of the rain more often.')
  if (!s.avancado && s.dia === SUJEIRA_DESDE && sujeira.length) dica('mancha', 'You can now clean spills! Click them: dirt that stays on the floor spoils the guests\' visit and holds your popularity back.', SUJEIRA_DESDE)
  if (diaAberto() === EXPANSAO_DESDE) dica('expansao', 'You can now expand the tavern! Click a dark locked area to unlock it. Each new area costs more than the last.', EXPANSAO_DESDE), dica('camera-y', DICA_CAMERA_Y, EXPANSAO_DESDE)
  if (diaAberto() === BANCO_DESDE) dica('banco-bebida', 'New: the Drinking bench (Furniture). Guests who order a drink can sit there without a table!', BANCO_DESDE)
  if (diaAberto() === POTE_DESDE) dica('pote', 'New: the Tip jar (Shop, Utility). Put it near your tables and guests drop their tips in it. Click it to collect them all at once.', POTE_DESDE)
  if (diaAberto() === FORNALHA_DESDE) dica('fornalha', 'New: the Furnace (Workshop) cooks fancy dishes!', FORNALHA_DESDE)
  if (diaAberto() === DECOR_DESDE) dica('decor', 'Decor now does more than raise popularity: a pretty tavern makes visits nicer and guests order one more round!', DECOR_DESDE)
  if (diaAberto() === ENTRETENIMENTO_DESDE) dica('show', 'You can now build stages! Find them in the Shop, Entertainment tab.', ENTRETENIMENTO_DESDE)
  if (diaAberto() === ARENA_DESDE) dica('arena', 'New: the Arena (Shop, Entertainment, or a big one on a farm plot)! Hire two fighters and a crowd comes to watch and tip. They are expensive, so keep them fighting.', ARENA_DESDE)
  if (diaAberto() === EMPREGADOS_DESDE) dica('equipe', 'You can now hire a cleaner! Click the Staff button at the top right. More jobs open every day until day 20.', EMPREGADOS_DESDE)
  for (const [f, txt] of Object.entries(DICA_FUNCAO) as [Funcao, string][]) if (diaAberto() === FUNCAO_DESDE[f]) dica(`equipe-${f}`, txt, s.dia)
  if (diaAberto() === FINANCAS_DESDE) dica('financas', 'New: the Finances button at the top right shows a report of every day you closed.', FINANCAS_DESDE)
  if (diaAberto() === POLITICAS_DESDE) dica('politicas', 'New: the Policies button at the top right. Ban or allow drinks, the show crowd and each kind of outsider to shape your tavern!', POLITICAS_DESDE)
  if (diaAberto() === ESTILO_DESDE) dica('estilo', 'New: the Customize button at the top right. Name your tavern and pick a subtitle to bring in the guests you want!', ESTILO_DESDE)
  if (diaAberto() === UNIFORME_DESDE) dica('uniforme', 'New in Customize: the Employees tab. Pick a uniform color for your staff.', UNIFORME_DESDE)
  if (diaAberto() === CHAPEU_DESDE) dica('chapeus', 'New in Customize, Employees: hats for your staff! Christmas asks for the Santa hat.', CHAPEU_DESDE)
  if (diaAberto() === COR_DESDE) dica('cores', 'New in Customize: the Colors tab. Pick colors for your stages, carpets, beds and lights.', COR_DESDE)
  if (diaAberto() === TRIPLO_DESDE) dica('triplo', 'New: the Triple counter (Shop, Workshop). It holds three different dishes in the room of two counters.', TRIPLO_DESDE)
  if (diaAberto() === LONGA_DESDE) dica('longa', 'New: the Long table (Shop, Furniture). Groups pick it first, and they tip 50% more there.', LONGA_DESDE)
  if (diaAberto() === DARDOS_DESDE) dica('dardos', 'New: the Dart board (Shop, Activities). Up to 2 waiting guests play at it, and they wait twice as long.', DARDOS_DESDE)
  if (diaAberto() === LEITURA_DESDE) dica('leitura', 'New: the Reading chair (Shop, Activities). Guests who want to be alone eat and drink there, with no table.', LEITURA_DESDE)
  if (diaAberto() === REDE_DESDE) dica('rede', 'New: the Hammock (Shop, Activities). Guests who fall asleep move to it, so their seat is free for someone else.', REDE_DESDE)
  if (diaAberto() === CANTO_DESDE) dica('canto', 'New: the Corner bar (Shop, Furniture). Put it at the end of a Bar to turn the corner, with two more seats on its side.', CANTO_DESDE)
  if (diaAberto() === DEPOSITO_DESDE) dica('deposito', `New: the Food storage (Shop, Utility). It keeps up to ${MAX_DEPOSITO} servings of one dish when its counter is full, so your harvest can pile up.`, DEPOSITO_DESDE)
  if (diaAberto() === MATERIAL_DESDE) dica('materiais', 'New in Customize: buy a new floor, new walls and new wood for your furniture.', MATERIAL_DESDE)
  if (diaAberto() === DOIS_ESTILOS_DESDE) dica('doisEstilos', 'New in Customize: your tavern can now have two subtitles!', DOIS_ESTILOS_DESDE)
  if (diaAberto() === INVENTARIO_DESDE) dica('inventario', 'New: the chest at the left, below your gold. It shows all the food you have and what is ready to collect.', INVENTARIO_DESDE)
  if (diaAberto() === ENCOMENDAS_DESDE) dica('encomendas', 'New: food orders, in the chest at the left! Hand over a batch of servings for a lot of gold. Fine food pays best.', ENCOMENDAS_DESDE)
  if (diaAberto() === SAFRA_DESDE) dica('safra', 'New: harvest orders, a new tab in the chest at the left! Sell barley, wheat, grapes, honey and eggs straight from your storage.', SAFRA_DESDE)
  if (diaAberto() === ANEXO_DESDE) dica('anexos', 'New: build above and below the tavern! Click the empty land: wine or fish above, guest rooms or a couples lounge below, or just more tavern floor. Three plots on each side.', ANEXO_DESDE)
  if (s.dia === BRIGA_DESDE) dica('briga', 'Drinkers may now start fights! Click the dust cloud fast, before they break your furniture: Henridu drops everything to break it up.', BRIGA_DESDE)
  if (s.dia === SONO_DESDE) dica('sono', 'Some drinkers now fall asleep at the table. Click to wake them (no tip), or let them nap for a double tip.', SONO_DESDE)
  if (diaAberto() === ENTRADA_DESDE) dica('entrada', 'New: click the front door to make the main entry bigger: two double doors, one to come in and one to go out, or a big one with four leaves.', ENTRADA_DESDE)
  if (diaAberto() === TAXAS_DESDE) dica('taxas', 'New: the Taxes tab in Finances! Add a profit margin to food, drinks and entertainment. Raise it when the tavern is packed, lower it to fill it again.', TAXAS_DESDE)
  if (diaAberto() === VARIOS_DESDE) dica('varios', 'New: hire more than one helper for the same job! Two cleaners or two collectors split the work. Four new people are looking for a job, too.', VARIOS_DESDE)
  if (diaAberto() === REGRAS_DESDE) dica('regras', 'New: House rules, a second tab in Policies! Choose how tips work: free, a fixed service charge or none at all.', REGRAS_DESDE)
  if (diaAberto() === FILEIRA_DESDE) dica('fileira', 'New: a second row of rooms! Behind each plot you built above or below the tavern there is one more for sale.', FILEIRA_DESDE)
  if (diaAberto() === LINHAS_DESDE) dica('linhas', 'New: 15 more farm plots! A row at the very top, one at the very bottom and a column on the right. Click a price to buy one.', LINHAS_DESDE)
  if (diaAberto() === PREDIO_DESDE) dica('predio', 'New: the five houses across the street are for sale! Together they make a new building. Each one can be a winery, a fish farm, guest rooms, a couples lounge or an empty room.', PREDIO_DESDE)
  if (diaAberto() === FAZENDA_DESDE) dica('fazenda', 'The abandoned farm to the right is for sale! Click a plot to turn it into a crop field, a patio or a big stage. The camera also goes further in every direction.', FAZENDA_DESDE)
  if (diaAberto() === MAIS_PLOTS_DESDE) dica('maisPlots', 'More farm plots for sale: a row above, a row below and two new columns to the right. Click a price to buy one. Zoom out once more to see the whole map.', MAIS_PLOTS_DESDE)
  if (diaAberto() === ESTRADA_DESDE) dica('estrada', 'New: build a road at the far right, past the farm. The show crowd will come and go by it.', ESTRADA_DESDE)
  if (diaAberto() === APOSTAS_DESDE) dica('apostas', 'New: the Gambling table (Shop, Activities)! Drinkers play while they drink and the house takes a cut. Watch out for fights.', APOSTAS_DESDE)
  if (diaAberto() === CERVEJARIA_DESDE) dica('cervejaria', 'New: the Brewing vat (Shop, Workshop). It makes big batches of ale and stout, and wheat beer and honey ale too. Your own barley, wheat and honey make them cheaper.', CERVEJARIA_DESDE)
  if (s.dia === CHUVA_DESDE) dica('chuva', 'Rain can bring muddy footprints. Click each one and Henridu will clean it.', CHUVA_DESDE)
  if (diaAberto() === TAPETE_DESDE) dica('tapete', 'New: the Rug (Shop, Utility). Put it at the door to keep the mud out on rainy days.', TAPETE_DESDE)
  if (especialHoje()) avisarImportante(`A stall is on the street selling ${especialHoje()!.nome}, a special famous guests love!`)
  if (diaAberto() === FESTAS_DESDE) dica('festas', 'New: the Parties button at the right. Christmas is tomorrow! Save gold and have the food ready: its decor is sold on the day and lasts only that day.', FESTAS_DESDE)
  const hojeE = feriado(s.dia)
  if (hojeE && !pronta(hojeE)) avisarImportante(`${hojeE.nome} is today, but the party is not ready: few guests will come. See Parties.`)
}
function resumo() {
  for (const p of [...potes.keys()]) esvaziaPote(p) // o pote não passa de dia
  for (const v of vivo) if (v.resto) v.resto.limpar = false // nenhuma seleção passa de dia: a fila do Henridu já está vazia aqui, então a mesa volta a aceitar clique
  fimDoDia = true
  toque = undefined // clique que começou antes do fim não vale mais
  for (const e of cena.children) (e as HTMLElement).inert = e !== modal // nem o teclado aciona um botão que ficou focado
  feitos = [], refeitos = []
  const neve = s.dia + 1 === NEVE_DESDE || feriado(s.dia + 1)?.id === 'natal' || (s.dia + 1 > NEVE_DESDE && Math.random() < CHANCE_NEVE) // o primeiro dia de neve e o Natal são certos
  const amanha = { neve, chuva: !neve && (s.dia + 1 === CHUVA_DESDE || (s.dia + 1 > CHUVA_DESDE && Math.random() < 0.3)), barraca: temBarraca(s.dia + 1) ? sorteia(ESPECIAIS).id : '', encomendas: diaAberto(s.dia + 1) >= ENCOMENDAS_DESDE ? novasEncomendas(diaAberto(s.dia + 1), usosAnexos()) : [], safras: diaAberto(s.dia + 1) >= SAFRA_DESDE ? novasSafras() : [] } // eventos do próximo dia: chuva (certa no primeiro dia dela) e barraca na rua
  const novas = RECEITAS.filter((r) => r.dia === diaAberto(s.dia + 1))
  const media = hoje.avaliados ? hoje.exp / hoje.avaliados : 0, acesas = luzEstrelas(Math.round(media * 10) / 10), n = acesas.filter(Boolean).length, total = hoje.vendas + hoje.gorjetas, recorde = total > s.recorde && s.dia > 1
  if (total > s.recorde) s.recorde = total
  const perda = hoje.avaliados ? quedaFama(perdaFama(Math.round(media * 10) / 10, famaAgora()), hoje.caiu, famaAgora()) : 0 // a nota arredondada, a mesma que aparece na tela
  s.fama -= perda
  s.famaDesconto = Math.max(0, s.famaDesconto + perda - voltaFama(hoje.avaliados ? Math.round(media * 10) / 10 : null))
  const aPagar = salarios() + acertos() + s.devido, pago = Math.max(0, Math.min(s.ouro, aPagar)) // salário do dia, dos dispensados hoje e o atrasado
  s.ouro -= pago
  s.devido = aPagar - pago // faltou ouro: fica para o próximo fechamento
  const dia = contaDoDia({ vendas: hoje.vendas, gorjetas: hoje.gorjetas, custos: hoje.custos, salarios: pago })
  s.historico = [...s.historico.filter((d) => d.dia !== s.dia), { dia: s.dia, vendas: hoje.vendas, gorjetas: hoje.gorjetas, custos: hoje.custos, salarios: pago, lucro: dia.lucro, servidos: hoje.servidos, bravos: hoje.bravos, vips: hoje.vips, nota: hoje.avaliados ? Math.round(media * 10) / 10 : null, avaliados: hoje.avaliados, fama: famaAgora(), ...(diaAberto() >= TAXAS_DESDE && { taxas: taxasDeHoje() }) }] // vai para o save junto com o dia fechado
  s.foto = fotografa()
  anunciaConquistas(atualizaRecordes(s.dia + 1))
  famaAgora() // a fama que o dia devolveu entra no save, antes de sair a decoração de festa
  const conta = (v: number, cls = 'ouro') => `<b class="${cls}" data-n="${v}">0</b>`
  const cartao = (g: Grid, rotulo: string, valor: string) => `<div class="dia-cartao">${svg(g, 24)}<span>${rotulo}</span><b class="dia-valor">${valor}</b></div>`
  // o que destrava amanhã, cada um com o seu sprite
  const destrava = [
    ...novas.map((r) => `<span class="dia-novo">${svg(icone(r.icone), 24)}${r.nome}</span>`),
    ...(diaAberto(s.dia + 1) === ALQUIMIA_DESDE ? [`<span class="dia-novo">${svg(GRADES.alquimia, 24)}Alchemy table</span>`] : []),
    ...(diaAberto(s.dia + 1) === FORNALHA_DESDE ? [`<span class="dia-novo">${svg(FORNALHA_G, 24)}Furnace</span>`] : []),
    ...(feriado(s.dia + 1) ? [`<span class="dia-novo">${svg(props[feriado(s.dia + 1)!.decor[0].ks[0]], 24)}${feriado(s.dia + 1)!.nome}</span>`] : []),
    ...novidades(s.dia + 1, GOBLIN_CLIENTE_DESDE).filter((n) => !s.avancado || CHEGA_COM_O_DIA.includes(n)).map((n) => `<span class="dia-novo">${svg(NOVIDADE[n][1], 24)}${NOVIDADE[n][0]}</span>`),
  ]
  const stats: [string, string, string?][] = [ // só o que houve no dia
    ['Left hungry', conta(hoje.bravos, 'vermelho')],
    ...(diaAberto() >= GORJETA_DESDE ? [['Sales', `${conta(hoje.vendas, '')}g`], ['Tips', `${conta(hoje.gorjetas, '')}g`]] as [string, string][] : []),
    ...(hoje.custos ? [['Food', `-${hoje.custos}g`]] as [string, string][] : []),
    ...(pago || s.devido ? [['Wages', `-${pago}g`, s.devido ? `${s.devido}g owed` : '']] as [string, string, string][] : []),
  ]
  abrir(`<h2 class="painel-titulo">Day ${s.dia} closed</h2>
    <p class="estrelas" aria-label="Day rating ${hoje.avaliados ? media.toFixed(1) : '-'} of 5">${acesas.map((parte, k) => `<span class="${parte ? 'ganhou' : ''}" style="animation-delay:${0.3 + k * 0.35}s">${svg(estrelaAte(parte), 32)}</span>`).join('')}</p>
    <p class="nota-dia">Day rating: <b>${hoje.avaliados ? media.toFixed(1) : '-'}</b> / 5</p>
    <div class="dia-grade">
      ${cartao(PEPITA, 'Profit', `<small>${conta(dia.ganho, '')} - ${conta(dia.custo, 'vermelho')} =</small> ${conta(dia.lucro, dia.lucro < 0 ? 'vermelho' : '')}g`)}
      ${cartao(rosto(COMUNS[0], 'neutro'), 'Served', `${conta(hoje.servidos, '')}${hoje.vips ? ` <small>(${conta(hoje.vips, '')} VIP)</small>` : ''}`)}
    </div>
    <dl class="dia-stats">${stats.map(([nome, valor, extra]) => `<div><dt>${nome}</dt><dd>${valor}${extra ? `<small class="vermelho">${extra}</small>` : ''}</dd></div>`).join('')}</dl>
    ${destrava.length ? `<div class="dia-amanha"><span class="muted">Unlocks tomorrow</span><div>${destrava.join('')}</div></div>` : ''}
    <div class="linha"><button class="btn btn-gold" data-a="abrir">Open day ${s.dia + 1}</button></div>`, {
    abrir: () => {
      s.dia++
      s.chuva = amanha.chuva
      s.neve = amanha.neve
      s.barraca = amanha.barraca
      s.encomendas = amanha.encomendas
      s.safras = amanha.safras
      sorteGoblin = Math.floor(Math.random() * 4)
      anunciaDia()
      colhidas.clear()
      contratadoEm.clear()
      relogio = chegada = vazia = 0
      fechada = false
      hoje = novoHoje()
      for (const m of Object.keys(s.picos) as Margem[]) s.picos[m] = novoPico(s.picos[m]) // o gosto do público anda: o preço bom de ontem não é para sempre
      fimDoDia = false
      for (const e of cena.children) (e as HTMLElement).inert = false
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
  for (let i = s.pecas.length - 1; i >= 0; i--) if (DECOR.find((d) => d.k === s.pecas[i].k)?.festa) removePeca(i) // decoração de festa só dura o dia
  const balcao = vivo.flatMap((v, i): [number, string, number][] => { const p = v.prato ?? v.guardado; return p ? [[i, p.receita.id, p.porcoes]] : [] })
  const sobras: Sobras = {
    fogo: vivo.flatMap((v, i): Sobras['fogo'] => (v.receita ? [[i, v.receita.id, v.t]] : v.espera ? [[i, v.espera.id, 0]] : [])),
    mesas: vivo.flatMap((v, i): Sobras['mesas'] => (v.resto ? [[i, v.resto.louca === COPO_VAZIO ? 1 : v.resto.louca ? 2 : 0, v.resto.gorjeta, v.resto.vip, !!v.resto.leve]] : [])),
    palcos: Object.fromEntries((Object.entries(gorjetaPalco) as [LugarPalco, number][]).filter(([l]) => posPalco(l))),
  }
  if (!salvar({ ...s, dia: s.dia + 1, ...amanha, balcao, sobras })) caixa.querySelector('.painel-titulo')!.insertAdjacentHTML('afterend', '<p class="vermelho" role="alert">This day could not be saved: the browser is out of space or blocks storage. If you leave now, you lose it.</p>') // o único save: o dia fechado, com a comida que sobrou, vira o começo do próximo
}

// ---------------------------------------------------------------- simulação
const COMUNS = ANOES.filter((a) => !VIPS.includes(a.id))
/** O prato favorito de cada anão comum: ele espera pelo prato favorito e só come ele. */
const GOSTO = gostos(COMUNS.map((a) => a.id))
const gostosDe = (a: Anao) => (!GOSTO[a.id] || contratado(a.id) || (deFora(a) && s.dia < GOBLIN_CLIENTE_DESDE) || (a.raca && banido(a.raca)) ? [] : // VIP que passa na rua não entra como freguês comum (tem a entrada dele); contratado não vem como freguês; goblin, troll, kobold e elfo só do dia 20
   pratosDe(GOSTO[a.id]).filter((r) => !r.alcool || !banido('alcool'))) // contratado não vem mais como freguês; pratos da fornalha valem para todos
const sentado = (ci: number): Ponto => [s.pecas[ci].x, s.pecas[ci].y - 2]
/** Porções já prometidas a quem está indo buscar nesse balcão: ainda estão lá, mas ninguém mais conta com elas. */
const reservas = (b: number) => clientes.filter((o) => o.estado === 'buscando' && o.balcao === b).length
/** VIP só quer a especial. Os outros preferem o que vieram buscar, mas aceitam outra comida (ou outra bebida) do mesmo público. */
const aceita = (c: Cliente, r: Receita) => {
  const quer = c.pedido ?? c.quer
  return !quer || r === quer || (!c.pedido && ehBebida(r) === ehBebida(quer) && publicoDaReceita(r) === c.publico && !(r.alcool && banido('alcool')) && !ESPECIAIS.some((e) => e === r))
}
const serve = (c: Cliente, b: number) => {
  const p = vivo[b].prato
  return !!p && aceita(c, p.receita) && p.porcoes - reservas(b) > 0
}
const temPrato = (c: Cliente) => indices('balcao').some((b) => serve(c, b))
/** O melhor balcão para ele: o que veio buscar, senão outro do gosto dele, senão qualquer um que sirva. */
const balcaoPara = (c: Cliente) => {
  const servem = indices('balcao').filter((b) => serve(c, b))
  return servem.find((b) => vivo[b].prato!.receita === (c.pedido ?? c.quer)) ?? servem.find((b) => gostosDe(c.quem).includes(vivo[b].prato!.receita)) ?? servem[0]
}

const temGorjeta = (i: number) => !vivo[i].cliente && !!vivo[i].resto && (!!vivo[i].resto!.leve || (!!vivo[i].resto!.gorjeta && !vivo[i].resto!.louca))
const livres = (publico?: Publico, pegaGorjeta = false, soBar = false, bebe = false): number[] => {
  const vagas = assentos(bebe, soBar).filter((i) => (!ocupada(i) || (pegaGorjeta && temGorjeta(i))) && (!soBar || semMesa(s.pecas[i]) || ehBar(mesaDa(i))) && (!publico || publico === 'alcool' || !ehAposta(i))) // quem quer ficar sozinho procura a poltrona de leitura, depois o bar
  const poltronas = vagas.filter(ehLeitura)
  if (poltronas.length) return poltronas
  if (soBar && !vagas.length) { // bar cheio: aceita mesa, de preferência uma sem ninguém
    const mesas = livres(publico, pegaGorjeta, false, bebe), vazias = mesas.filter((i) => !indices('cadeira').some((c) => vivo[c].cliente && mesaDa(c) === mesaDa(i)))
    return vazias.length ? vazias : mesas
  }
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
/** Em cima de um tapete, ou passando rente a ele. */
const noTapete = (q: Ponto) => s.pecas.some((p, i) => { if (p.tipo !== 'tapete') return false; const [x0, y0, x1, y1] = caixaDe(i); return dentro(q, [x0 - 12, y0 - 12, x1 + 12, y1 + 12]) })
/** Um anão de pé ali encostaria em algum móvel. */
const colado = ([x, y]: Ponto) => s.pecas.some((p, i) => { if (rasa(p)) return false; const [x0, y0, x1, y1] = caixaDe(i); return x >= x0 - 8 && x <= x1 + 8 && y >= y0 - 4 && y <= y1 + 12 })
/** Escolhe um ponto livre no salão, afastado dos demais clientes que aguardam. */
function esperaEm(c: Cliente): Ponto | undefined {
  c.banco = c.dardos = c.vendo = undefined
  const show = vaiAoShow(c) // com artista em cena, espera assistindo
  if (show) return show
  for (const alvo of s.pecas) { // alvo com lugar: espera jogando
    if (alvo.tipo !== 'dardos' || alvo.quebrado || naMao.has(alvo)) continue
    const lugar = lugaresDardos(alvo).find((p) => aberta(...p) && !colado(p) && !clientes.some((o) => o !== c && o.vaga && Math.hypot(o.vaga[0] - p[0], o.vaga[1] - p[1]) < 16))
    if (lugar) return (c.dardos = alvo), (c.vaga = lugar)
  }
  if (diaAberto() >= BANCO_DESDE) { // cadeira sem mesa livre: espera sentado
    const banco = indices('cadeira').find((i) => mesaDa(i) < 0 && !semMesa(s.pecas[i]) && !s.pecas[i].quebrado && !clientes.some((o) => o !== c && o.banco === i) && aberta(s.pecas[i].x, s.pecas[i].y))
    if (banco !== undefined) {
      c.banco = banco
      dica('banco', 'A chair without a table is a waiting bench: guests sitting there wait much longer.', BANCO_DESDE)
      return (c.vaga = sentado(banco))
    }
  }
  const reservadas = clientes.flatMap((o) => o !== c && o.vaga ? [o.vaga] : [])
  const pontos: Ponto[] = []
  for (let y = 52; y <= 180; y += 24) for (let x = 196; x <= 452; x += 20) {
    const p: Ponto = [x, y]
    if (!aberta(x, y) || portasDaRua().some(([, y0, , y1]) => p[0] <= PORTA[0] + 40 && p[1] >= y0 - 14 && p[1] <= y1 + 14)) continue // longe da porta: quem espera ali tampa a entrada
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
      || s.pecas.some((o, i) => { if (rasa(o)) return false; const [x0, y0, x1, y1] = caixaDe(i); return p[0] >= x0 - 18 && p[0] <= x1 + 18 && p[1] >= y0 - 10 && p[1] <= y1 + 22 }),
  })
  pontos.sort((a, b) => custo(a) - custo(b))
  return (c.vaga = pontos[0])
}
/** Quantos cabem juntos na maior mesa (mesas encostadas contam como uma), livre ou não. */
function maiorMesa(publico: Publico) {
  const cadeiras = assentos().filter((c) => publico === 'alcool' || !ehAposta(c)).map(mesaDa)
  return Math.max(0, ...indices('mesa').map((mi) => { const grupo = grupoMesa(mi); return cadeiras.filter((m) => grupo.includes(m)).length }))
}
/** n cadeiras livres numa mesma mesa (mesas encostadas contam como uma), sem gente do outro público. */
function assentosJuntos(n: number, publico: Publico): number[] | undefined {
  const vistas = new Set<number>(), todas = assentos().map((c) => [c, mesaDa(c)])
  const longa = (mi: number) => Number(s.pecas[mi].k === 'longa')
  for (const mi of indices('mesa').sort((a, b) => longa(b) - longa(a))) { // grupo escolhe primeiro a mesa comprida
    if (vistas.has(mi)) continue
    const grupo = grupoMesa(mi)
    grupo.forEach((g) => vistas.add(g))
    const cadeiras = todas.flatMap(([c, m]) => (grupo.includes(m) ? [c] : []))
    if (s.dia >= PUBLICO_DESDE && cadeiras.some((c) => vivo[c].cliente && vivo[c].cliente!.publico !== publico)) continue
    const vagas = cadeiras.filter((c) => !ocupada(c) && (publico === 'alcool' || !ehAposta(c))).sort((a, b) => longa(mesaDa(b)) - longa(mesaDa(a)))
    if (vagas.length >= n) return vagas.slice(0, n)
  }
}
/** Roupa para quem está chegando: diferente da de todo mundo igual a ele, no salão, na rua, na equipe e no palco. */
const veste = (a: Anao) => trajeLivre(a, [
  ...[...clientes, ...passantes].flatMap((o) => (o.quem === a ? [o.traje] : [])),
  ...(contratado(a.id) || artistasNoPalco().some((x) => x.vip === a.id) ? [0] : []),
]) ?? 0
/** Grupo de 2 até maxGrupo(dia) fregueses do mesmo público (comida ou álcool), cada um com o seu prato favorito. */
function entraGrupo(temGosto: (a: Anao) => Receita[], recusa: (m: Margem, quem: Anao) => boolean, quarto?: number) {
  const casal = quarto !== undefined && doQuarto(quarto).uso === 'casais' // casal bebe, família come
  const publicos = (quarto === undefined ? ['food', 'alcool'] as Publico[] : [casal ? 'alcool' : 'food'] as Publico[]).filter((p) => COMUNS.filter((a) => temGosto(a).some((r) => publicoDaReceita(r) === p)).length >= 2)
  if (!publicos.length) return false
  const publico = sorteia(publicos)
  const fas = COMUNS.filter((a) => temGosto(a).some((r) => publicoDaReceita(r) === publico)).sort(() => Math.random() - 0.5)
  const cabe = maiorMesa(publico)
  if (cabe < 2) return false // nenhuma mesa senta nem uma dupla: ninguém vem em grupo
  if (recusa(quarto === undefined ? publico : 'show', fas[0])) return false
  const n = casal ? 2 : Math.min(fas.length, cabe, tamanhoGrupo(s.dia, Math.random(), Math.random()))
  const lugares = assentosJuntos(n, publico)
  const [ox, oy] = sorteia(pontasRua()), grupo: Cliente[] = [], reto = Math.random() < 2 / 3 // o grupo anda do mesmo jeito
  for (const quem of fas.slice(0, n)) {
    const quer = sorteia(temGosto(quem).filter((r) => publicoDaReceita(r) === publico))
    const c: Cliente = { quem, traje: veste(quem), x: ox, y: oy, rota: [], estado: 'indo', t: 0, espera: 0, cadeira: -1, publico, humor: 'neutro', quer, grupo, quarto, reto, rastro: grupo.length ? undefined : [], marcas: Math.random() < 0.25 ? 0 : 2 }
    const espera = esperaEm(c)
    if (!espera) { // sem lugar para todos esperarem: o grupo nem entra
      for (const o of grupo) clientes.splice(clientes.indexOf(o), 1)
      return false
    }
    c.rota = rota([c.x, c.y], espera, c.reto)
    grupo.push(c)
    clientes.push(c)
  }
  hoje.chegaram += n
  if (lugares && grupo.every(temPrato)) grupo.forEach((c, k) => { c.cadeira = lugares[k]; vivo[lugares[k]].cliente = c })
  for (const c of grupo) busca(c)
  grupo[0].anuncia = () => gesto('grupo', 0, -19 - aMais(grupo[0].quem), { n, segue: grupo[0] })
  return true
}
/** Um artista (ou uma luta) está em cena neste palco. */
const temShow = (l: LugarPalco) => emCena().some((e) => e.l === l && (l !== 'arena' || temLuta()))
/** Ponto livre para `quem` assistir a este palco, sem contar o lugar que `eu` já ocupa. */
function vagaNoShow(l: LugarPalco, quem: Anao, eu?: Cliente): Ponto | undefined {
  const cenas = emCena(), [px, py] = posPalco(l)!, k = plotDoPalco(l)
  // na frente do palco, em filas: no grande, na faixa de pedra e no corredor logo abaixo; no salão, duas filas (quatro com o subtítulo de entretenimento)
  const [x0, , x1, y1] = k < 0 ? [0, 0, 0, 0] : l === 'arena' ? caixaArena()! : caixaGrande(k)
  const pontos = k >= 0 ? (l === 'arena' ? [-16, -6, 4] : [-10, 3]).flatMap((dy) => (x1 - x0 > 64 ? [0, -13, 13, -26, 26, -39, 39, -52, 52] : [0, -13, 13, -26, 26]).map((dx): Ponto => [(x0 + x1) / 2 + dx, y1 + dy])) : (s.estilos.includes('entretenimento') ? [14, 28, 42, 56] : [14, 28]).flatMap((dy) => (l === 'arena' ? [0, -14, 14, -28, 28, -42, 42] : [0, -14, 14, -28, 28]).map((dx): Ponto => [px + dx, py + dy]))
  const altura = recorte(rosto(quem, 'neutro')).length
  const tampa = ([x, y]: Ponto) => altura > 16 && y - altura < py - 6 && cenas.some((e) => e.l === l && Math.abs(px + e.dx - x) < 12) // alto (humano, elfo, orc) bem na frente cobriria o artista: fica de lado ou na fila de trás
  return pontos.find((p) => !tampa(p) && (k >= 0 || (aberta(...p) && !colado(p))) && !clientes.some((c) => c !== eu && c.vaga && Math.hypot(c.vaga[0] - p[0], c.vaga[1] - p[1]) < 11))
}
/** A melhor graça em cena neste palco. */
const gracaEm = (l: LugarPalco) => Math.max(0, ...emCena().filter((e) => e.l === l).map((e) => gracaDe(e.a)))
/** O entretenimento atrai quem espera: reserva um lugar na frente de um palco em cena, se houver. Depois de fechar, não. */
function vaiAoShow(c: Cliente): Ponto | undefined {
  if (relogio >= DIA) return
  c.curiosidade ??= Math.random() // sorteada uma vez: quem não se interessou pelo show não muda de ideia a cada quadro
  for (const { l } of emCena().sort(() => Math.random() - 0.5)) {
    const vaga = temShow(l) && c.curiosidade < chanceAtrair(gracaEm(l)) ? vagaNoShow(l, c.quem, c) : undefined
    if (vaga) return (c.vendo = { l, em: posPalco(l)! }), (c.vaga = vaga)
  }
}
/** Vem só pelo show: fica em pé perto de um palco, não consome e deixa moedas nele. */
function entraPlateia(so?: LugarPalco) {
  const cenas = emCena().filter((e) => (so ? e.l === so : e.l !== 'arena' || temLuta()))
  if (!cenas.length) return false
  const gente = COMUNS.filter((a) => !contratado(a.id) && !(a.raca && banido(a.raca)))
  if (!gente.length) return false
  const { l } = sorteia(cenas), quem = sorteia(gente), vaga = vagaNoShow(l, quem)
  if (!vaga) return false
  const [x, y] = sorteia(pontasDe(true)), c: Cliente = { quem, traje: veste(quem), x, y, rota: [], estado: 'assistindo', t: 0, espera: 0, cadeira: -1, publico: 'food', humor: 'feliz', palco: l, vaga, reto: Math.random() < 2 / 3 }
  c.rota = rota([x, y], vaga, c.reto)
  hoje.chegaram++
  clientes.push(c)
  return true
}
/** Chega pela rua (ou é um passante que gostou do cardápio). Primeiro pega a comida, depois senta. */
function entra(de?: Passante) {
  if (!portasRua().some((p) => p.modo !== 'out') || isolado([56, 2])) return false // sem porta para a rua, ninguém entra
  if (hoje.chegaram >= maxClientes(s.avancado ? Math.max(2, s.dia) : s.dia)) return false
  // Cada cliente entra apenas se seu prato estiver no balcão.
  const noBalcao = new Set(vivo.flatMap((v) => (v.prato ? [v.prato.receita] : [])))
  const todos = (a: Anao) => gostosDe(a).filter((r) => noBalcao.has(r))
  const estilo = s.estilos.length ? sorteia(s.estilos) : undefined // com dois subtítulos, cada chegada sorteia um
  const doEstilo = (a: Anao) => todos(a).filter((r) => atrai(estilo!, deFora(a), publicoDaReceita(r)))
  // com subtítulo, parte das chegadas sai só do público dele (se houver alguém); no de apostas, só se há mesa de jogo
  const puxa = !!estilo && Math.random() < FOCO && (estilo !== 'apostas' || assentos().some(ehAposta)) && (de ? [de.quem] : COMUNS).some((a) => doEstilo(a).length)
  // parte das chegadas vem pelo vinho ou pelo peixe do anexo, enquanto houver no balcão
  const soDaCasa = (a: Anao) => todos(a).filter((r) => salas.some((c) => produto(c) === r))
  const pelaCasa = !puxa && Math.random() < FOCO_ANEXO && (de ? [de.quem] : COMUNS).some((a) => soDaCasa(a).length)
  const temGosto = puxa ? doEstilo : pelaCasa ? soDaCasa : todos, joga = puxa && estilo === 'apostas' // jogador vem sem grupo e direto para a mesa de jogo
  if (!noBalcao.size || (de && !temGosto(de.quem).length)) return false
  // cada chegada tem um bolso: quanto mais cara a casa, menos deles aceitam
  const bolso = Math.random()
  const recusa = (m: Margem, quem?: Anao) => {
    if (bolso < topam(m, quem)) return false
    hoje.caros++, de && flutua('Too pricey!', de.x, de.y - 18, '#db6b54') // sem margem teria vindo
    return true
  }
  // VIP só vem se a especial dele estiver no balcão
  const especialDe = (a: Anao) => ESPECIAIS.find((e) => e.vip === a.id)
  const vipsFora = ANOES.filter((x) => VIPS.includes(x.id) && !artistasNoPalco().some((a) => a.vip === x.id) && noBalcao.has(especialDe(x)!) && !clientes.some((c) => c.quem === x))
  const vip = !de && vipsFora.length > 0 && Math.random() < chanceVip(famaAgora(), s.dia)
  if (!de && !vip && diaAberto() >= POLITICAS_DESDE && !banido('show') && Math.random() < (estilo === 'entretenimento' ? PLATEIA_FOCO : CHANCE_PLATEIA) && emCena().length) {
    if (recusa('show')) return false
    if (entraPlateia()) return true
  }
  if (!de && !vip) for (const sala of salas) {
    const quarto = acessivel(sala) ? quartoLivre(clientes.map((c) => c.quarto), sala.quartos) : undefined
    if (quarto !== undefined && Math.random() < chanceQuarto(sala.uso as Hospeda, emCena().length > 0, sala.sala.slots.length) && entraGrupo(todos, recusa, quarto)) return true
  }
  const fregueses = COMUNS.filter((a) => temGosto(a).length)
  if (!de && !vip && !fregueses.length) return false
  if (!de && !vip && !joga && s.dia >= GRUPOS_DESDE && Math.random() < (banido('alcool') ? CHANCE_FAMILIA : CHANCE_GRUPO) && entraGrupo(temGosto, recusa)) return true
  const quem = de?.quem ?? (vip ? sorteia(vipsFora) : sorteia(fregueses))
  const pedido = vip ? especialDe(quem) : undefined
  const quer = pedido ? undefined : sorteia(temGosto(quem))
  const publico = publicoDaReceita(pedido ?? quer!)
  if (!vip && recusa(publico, quem)) return false // VIP não olha o preço
  const sozinho = !pedido && !joga && s.dia >= SOZINHO_DESDE && Math.random() < CHANCE_SOZINHO
  const lugares = livres(publico, false, sozinho, ehBebida(pedido ?? quer))
  hoje.chegaram++
  const [ox, oy] = de ? [de.x, de.y] : sorteia(pontasRua())
  const c: Cliente = { quem, traje: de?.traje ?? veste(quem), x: ox, y: oy, rota: [], estado: 'indo', t: 0, espera: 0, cadeira: -1, publico, humor: 'neutro', pedido, quer, sozinho, emote: sozinho ? 'sozinho' : undefined, emoteT: sozinho ? 2.5 : undefined, reto: Math.random() < 2 / 3, marcas: Math.random() < 0.25 ? 0 : 2 } // só 1 em 4 entra com lama, e deixa no máximo 2 marcas
  const espera = esperaEm(c)
  if (!espera) { hoje.chegaram--; return false }
  c.rota = rota([ox, oy], espera, c.reto)
  if (lugares.length && temPrato(c)) c.cadeira = sorteia(lugares), vivo[c.cadeira].cliente = c
  clientes.push(c)
  busca(c)
  if (pedido) c.anuncia = () => { avisarImportante(`VIP! ${quem.nome} wants ${pedido.nome}: pays double, tips triple`), flutua('VIP!', PORTA[0], PORTA[1] - 16), som.fanfarra(), explode(PORTA[0], PORTA[1], 16, OURO) }
  return true
}

/** O anão vai sozinho ao balcão buscar um prato que sirva; a porção já fica reservada para ele. */
function busca(c: Cliente) {
  const b = balcaoPara(c)
  if (b === undefined) return false // sem prato não reserva cadeira: ela fica livre para quem já pode comer
  if (c.cadeira < 0 && c.grupo) { // grupo só senta junto: reserva lugar para todos de uma vez, ou ninguém senta
    const sem = c.grupo.filter((o) => o.cadeira < 0 && o.estado !== 'saindo')
    if (!sem.every(temPrato)) return false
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
  c.prato = vivo[b].prato!.receita // reserva; a porção só sai do balcão quando ele chegar e pegar
  c.balcao = b
  c.vaga = c.banco = c.dardos = c.vendo = undefined // sai do banco de espera ou do alvo
  c.estado = 'buscando'
  c.rota = rota([c.x, c.y], [s.pecas[b].x, s.pecas[b].y + 18], c.reto) // de frente para o balcão, sem a cabeça por cima dele
  return true
}

/** Móveis mudaram: quem tinha reservado uma cadeira que sumiu ou ficou sem mesa procura outra; quem leva comida segue a cadeira até o lugar novo. */
function refazLugares() {
  for (const c of [...clientes]) {
    if (sentou(c) || c.estado === 'brigando' || c.estado === 'saindo') continue
    const bebe = ehBebida(c.pedido ?? c.quer)
    if (c.cadeira >= 0 && !assentos(bebe, c.sozinho).includes(c.cadeira)) vivo[c.cadeira].cliente = undefined, c.cadeira = -1
    if (c.cadeira < 0 && (c.estado === 'buscando' || c.estado === 'levando')) {
      const ci = livres(c.publico, false, c.sozinho, bebe)[0]
      if (ci !== undefined) c.cadeira = ci, vivo[ci].cliente = c
      else if (c.estado === 'levando') { vaiEmboraBravo(c, 0, 'lotado'); continue }
      else { // ainda não pegou a comida: solta a porção e volta a esperar
        c.estado = 'esperando'
        c.prato = c.balcao = undefined
        const espera = esperaEm(c)
        if (!espera) { vaiEmboraBravo(c, 0, 'lotado'); continue }
        c.rota = rota([c.x, c.y], espera, c.reto)
      }
    }
    if (c.estado === 'levando') c.rota = rota([c.x, c.y], sentado(c.cadeira), c.reto)
  }
}
/** Já comeu e a rodada seguinte não deu certo: vai embora pelo que comeu, com a gorjeta guardada. Sem lugar à mesa, paga no caixa. */
function satisfeito(c: Cliente) {
  const valor = gorjetaFinal(c, c.guardada ?? 0)
  c.prato = c.comeu
  c.balcao = undefined
  if (c.cadeira >= 0 && !vivo[c.cadeira].resto) return termina(c, valor)
  if (valor && s.regraGorjeta === 'livre') s.ouro += valor, hoje.gorjetas += valor, moedas(c.x, c.y - 18, valor)
  sair(c, true)
}
/** Kobold não dá gorjeta, nem quem se incomodou. */
const gorjetaFinal = (c: Cliente, valor: number) => (c.quem.raca === 'kobold' || c.incomodo ? 0 : Math.round(valor * bonusDe(c).gorjeta))
/** Sai com fome: cara feia, conta em "left hungry" e vai embora com nota 0 (ou sem nota, com `avalia` falso). `sat`: quanto derruba a satisfação. */
function vaiEmboraBravo(c: Cliente, sat = 0, balao: Emote = 'bravo', avalia = true, fome = true) {
  if (c.rodada) return satisfeito(c)
  c.humor = 'bravo'
  c.emote = balao
  c.emoteT = 2.5
  s.sat = Math.max(0, s.sat - sat)
  hoje.bravos++
  gesto('bate', c.x, c.y - 14)
  if (fome && ++hoje.fomeu % FOME_POR_PONTO === 0) perdeFama()
  som.bravo()
  sair(c, false, avalia)
}
/** Queria ficar sozinho, mas só achou lugar em mesa. */
const contrariado = (c: Cliente) => !!c.sozinho && c.cadeira >= 0 && mesaDa(c.cadeira) >= 0 && !ehBar(mesaDa(c.cadeira))
/** A nota da taverna no HUD: ver notaDaTaverna. */
const rating = () => notaDaTaverna(s.exp, s.historico, s.dia, { soma: hoje.exp, n: hoje.avaliados })?.toFixed(1) ?? '-'
/** Ao ir embora, a experiência do anão entra na média geral (que nunca zera), menos com `avalia` falso. */
function sair(c: Cliente, servido = false, avalia = true) {
  if (c.quem.raca === 'goblin' && c.estado !== 'fila' && naCasa(c) && Math.random() < CHANCE_ROUBO) { // goblin freguês: às vezes leva uma gorjeta de outra mesa na saída
    const pote = [...potes].sort((a, b) => b[1] - a[1])[0]?.[0] // o pote mais cheio tenta mais que uma gorjeta na mesa
    const ci = indices('cadeira').find((i) => i !== c.cadeira && vivo[i].resto?.gorjeta && !vivo[i].resto!.limpar)
    if ((pote || ci !== undefined) && goblinFlagrado(!!pote, ajudantes.filter((a) => a.funcao === 'seguranca').map(nivelDe))) flutua('Caught! Tip saved', c.x, c.y - 22, '#a8b46a')
    else if (pote) flutua(`-${potes.get(pote)} tip jar robbed!`, pote.x, pote.y - 20, '#db6b54'), som.erro(), perdeFama(), potes.delete(pote), anota('A goblin robbed the tip jar!'), dica('pote-roubado', 'A goblin robbed the tip jar! Empty it often, or hire security.')
    else if (ci !== undefined) {
      const r = vivo[ci].resto!, [px, py] = pratoEm(ci)
      flutua(`-${r.gorjeta} tip stolen!`, px, py - 6, '#db6b54')
      som.erro()
      perdeFama()
      if (r.louca) r.gorjeta = 0
      else vivo[ci].resto = undefined
    }
  }
  const nota = exp({ servido, paciencia: c.pacienciaGasta ?? 0, sujeira: c.sujeiraMax ?? 0, opcoes: c.opcoes ?? 0, variedade: c.variedade, dia: diaAberto(), decor: decorFama(), brigas: c.brigas, incomodo: c.incomodo, acompanhado: contrariado(c), show: bomShow(), outroPrato: c.outroPrato })
  if (avalia) { // quem deu meia-volta na lotação ou saiu porque a taverna fechou não entra na média
    s.exp.soma += nota
    s.exp.n++
    hoje.exp += nota
    hoje.avaliados++
  }
  if (servido && c.pedido && nota >= 4) ganhaFama('vip', 'happy VIP', c.x, c.y - 32)
  if (servido) c.emote = emoteDaNota(nota), c.emoteT = 2.5 // sai mostrando o que achou: coração, joinha, mais ou menos ou não gostou
  c.vaga = c.banco = c.dardos = c.vendo = undefined
  if (c.cadeira >= 0) vivo[c.cadeira].cliente = undefined
  if (servido && c.quarto !== undefined) return void ((c.estado = 'subindo'), (c.rota = rota([c.x, c.y], passagem(doQuarto(c.quarto)), c.reto))) // comeu: agora o quarto
  c.quarto = undefined
  c.estado = 'saindo'
  c.rota = rota([c.x, c.y], sorteia(pontasDe(!!c.palco)), c.reto)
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
function quebra(p: Peca) {
  p.quebrado = true
  som.erro()
  explode(p.x, p.y - 8, 16, ['#ae7740', '#795129', '#c2874b'])
  gesto('impacto', p.x, p.y - 12, { cor: '#dfb250' })
  refazLugares()
}
/** Orc expulso: para onde está e quebra o móvel inteiro mais perto, um a cada FURIA_RITMO; true enquanto ainda tem raiva. */
const FURIA_RITMO = 0.5
function enfurecido(c: Cliente, dt: number) {
  if (!c.furia) return false
  if ((c.furiaT = (c.furiaT ?? FURIA_RITMO) - dt) > 0) return true
  c.furiaT = FURIA_RITMO
  c.furia--
  const longe = (p: Peca) => Math.hypot(p.x - c.x, p.y - c.y), p = s.pecas.filter((p) => (p.tipo === 'mesa' || p.tipo === 'cadeira') && !p.quebrado).sort((a, b) => longe(a) - longe(b))[0]
  if (p) quebra(p)
  else c.furia = 0
  return true
}
/** Dorminhoco com uma rede livre: vai dormir nela e deixa a cadeira, só com o copo para recolher. */
function vaiParaRede(c: Cliente) {
  const longe = (p: Peca) => Math.hypot(p.x - c.x, p.y - c.y)
  const rede = s.pecas.filter((p) => p.tipo === 'rede' && aberta(p.x, p.y - 1) && !clientes.some((o) => o.rede === p)).sort((a, b) => longe(a) - longe(b))[0]
  if (!rede) return
  vivo[c.cadeira].cliente = undefined
  vivo[c.cadeira].resto = { louca: COPO_VAZIO, gorjeta: 0, vip: false, limpar: false }
  c.cadeira = -1
  c.rede = rede
  c.rota = rota([c.x, c.y], [rede.x, rede.y + 6], c.reto)
}
/** Levantou da rede: a gorjeta vai direto para o caixa, porque não tem mesa onde deixar. */
function saiDaRede(c: Cliente, valor: number) {
  if (c.deitado) c.y += 6 // fica de pé na frente dela
  c.rede = c.deitado = undefined
  if (valor && s.regraGorjeta === 'livre') s.ouro += valor, hoje.gorjetas += valor, som.moeda(), explode(c.x, c.y - 10, 8, OURO), moedas(c.x, c.y - 34, valor)
  s.sat = Math.min(30, s.sat + 1)
  sair(c, true)
}
/** Fim da visita de quem foi servido: deixa copo e gorjeta, avalia e sai. */
function termina(c: Cliente, valor: number, limpo = false) {
  if (c.rede) return saiDaRede(c, valor)
  const vip = !!c.pedido
  const copo = !limpo && ['cerveja', 'cerveja-preta', 'hidromel'].includes(c.prato!.id) // cervejas e hidromel deixam o copo vazio na mesa
  const leve = !!valor && !copo && s.regraGorjeta !== 'livre' // nas outras regras da casa, louça no lugar da gorjeta: o lugar dá o mesmo trabalho
  const louca = copo || (leve && ehBebida(c.prato!)) ? COPO_VAZIO : leve ? PRATO_VAZIO : null
  if (s.regraGorjeta !== 'livre') valor = 0
  const pote = valor && !vip ? poteDe(s.pecas[c.cadeira], s.pecas.filter((p) => p.tipo === 'pote'), (p) => potes.get(p) ?? 0) : undefined // a do VIP fica na mesa, com a festa dela
  if (pote) potes.set(pote, (potes.get(pote) ?? 0) + valor), som.moeda(), explode(pote.x, pote.y - 10, 4, OURO, 20), (valor = 0)
  if (louca || valor) vivo[c.cadeira].resto = { louca, gorjeta: valor, vip, limpar: false, leve }
  if (valor) dica('gorjeta', `Click the tip to clear the table. Serve guests quickly and keep the tavern clean for bigger tips.`, GORJETA_DESDE)
  else if (louca) dica('louca', 'Beer and mead leave an empty cup. Click it and Henridu will clear it so another guest can sit.', 1)
  s.sat = Math.min(30, s.sat + (vip ? 3 : 1))
  sair(c, true) // avalia antes de derrubar a própria mancha
  if (c.quem.raca === 'troll' && Math.random() < CHANCE_TROLL_QUEBRA) { // o peso dele quebra a cadeira ou a mesa
    const p = sorteia([c.cadeira, mesaDa(c.cadeira)].filter((i) => i >= 0 && !s.pecas[i].quebrado).map((i) => s.pecas[i]))
    if (p) quebra(p)
  }
  if (s.dia >= SUJEIRA_DESDE && Math.random() < (s.dicas.includes('mancha') ? 0.25 : 0.5) && !erguida(Math.floor(c.x / 16), Math.floor((c.y + 8) / 16))) sujeira.push(pisa([c.x, c.y + 8])), dica('mancha', 'A spill on the floor! Click it to clean: dirt that stays on the floor spoils the guests\' visit and holds your popularity back.', SUJEIRA_DESDE)
}
/** Começa uma briga: os dois somem na nuvem e ficam congelados até alguém separar. */
function comecaBriga(a: Cliente, b: Cliente, mesa?: Peca) {
  brigas.push({ a, b, antes: [a.estado, b.estado], t: 0, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, mesa })
  a.estado = b.estado = 'brigando'
  som.briga()
  gesto('impacto', (a.x + b.x) / 2, (a.y + b.y) / 2 - 36, { cor: '#db6b54' })
  avisarImportante('A fight broke out! Click it so Henridu can break it up.')
}
function separa(g: Briga) {
  brigas.splice(brigas.indexOf(g), 1)
  g.a.estado = g.antes[0]
  g.b.estado = g.antes[1]
  refazLugares()
}
/** Quebra um móvel da briga: a mesa do jogo, o lugar de um dos dois ou, se já não sobrou nenhum inteiro, o que estiver perto. */
function quebraNaBriga(g: Briga) {
  const inteiro = (p?: Peca): p is Peca => !!p && !p.quebrado && s.pecas.includes(p)
  const lugares = [g.a, g.b].flatMap((c) => (c.cadeira >= 0 ? [s.pecas[c.cadeira], s.pecas[mesaDa(c.cadeira)]] : [])).filter(inteiro)
  const perto = s.pecas.filter((p) => (p.tipo === 'mesa' || p.tipo === 'cadeira') && inteiro(p) && Math.hypot(p.x - g.x, p.y - g.y) < 48)
  const p = inteiro(g.mesa) && Math.random() < 0.5 ? g.mesa : lugares.length ? sorteia(lugares) : perto.length ? sorteia(perto) : undefined
  if (p) quebra(p)
  return !!p
}
/** Ninguém separou: quebra mais um móvel, eles vão embora e o salão inteiro fica com a visita pior. */
function perdeBriga(g: Briga) {
  const quebrou = quebraNaBriga(g) // antes de separar: os dois ainda têm lugar marcado
  separa(g)
  for (const c of clientes) if (c !== g.a && c !== g.b && c.estado !== 'saindo' && c.estado !== 'quarto' && naCasa(c)) c.brigas = (c.brigas ?? 0) + 1
  g.a.rodada = g.b.rodada = undefined // expulsos: aqui não importa se já comeram
  vaiEmboraBravo(g.a, 3, 'bravo', true, false)
  vaiEmboraBravo(g.b, 3, 'bravo', true, false)
  avisarImportante(quebrou ? 'The fight broke some furniture and upset everyone. Click the broken pieces to fix them.' : 'Nobody stopped the fight, and it upset everyone.')
}
const bebado = (c: Cliente) => c.publico === 'alcool' && !c.pedido && !c.rota.length && (c.estado === 'comendo' || c.estado === 'esperando')
/** Brigas em andamento, brigas novas e as partidas nas mesas de apostas. */
function confusao(dt: number) {
  for (const g of [...brigas]) {
    const antes = g.t
    g.t += dt
    if (antes < BRIGA_QUEBRA && g.t >= BRIGA_QUEBRA) quebraNaBriga(g), perdeFama() // separou antes: ninguém fica sabendo
    if (g.t >= BRIGA_TEMPO) perdeBriga(g)
  }
  if (relogio >= DIA) return
  const dentroDaCasa = clientes.filter((c) => c.estado !== 'saindo' && c.estado !== 'quarto' && naCasa(c)).length
  if (!semBriga() && podeBrigar(s.dia, dentroDaCasa, hoje.brigas) && Math.random() < CHANCE_BRIGA * dt) {
    const a = sorteia(clientes.filter(bebado)), b = a && clientes.filter((c) => c !== a && bebado(c) && Math.hypot(c.x - a.x, c.y - a.y) < 72)[0]
    if (b) hoje.brigas++, comecaBriga(a, b)
  }
  for (const mi of indices('mesa')) {
    if (s.pecas[mi].k !== 'apostas') continue
    const jogam = clientes.filter((c) => c.estado === 'comendo' && !c.rota.length && mesaDa(c.cadeira) === mi)
    if (jogam.length < 2) { vivo[mi].t = 0; continue }
    if ((vivo[mi].t += dt * topam('show')) < PARTIDA) continue // casa que morde muito: joga-se menos
    vivo[mi].t = 0
    const ganho = fatura('show', lucroAposta(jogam.map(() => (5 + Math.floor(Math.random() * 11)) * (s.estilos.includes('apostas') ? 2 : 1)))), p = s.pecas[mi]
    s.ouro += ganho
    hoje.vendas += ganho
    som.moeda()
    moedas(p.x, p.y - 16, ganho)
    if (!semBriga() && Math.random() < CHANCE_BRIGA_JOGO) { const [a, b] = jogam.sort(() => Math.random() - 0.5); comecaBriga(a, b, p) }
  }
}
/** Mais gente do que a casa aguenta, sem contar `c`, quem sai e quem está na fila lá fora. */
const cheia = (c: Cliente) => lotado(clientes.filter((o) => o !== c && !['saindo', 'fila', 'subindo', 'quarto'].includes(o.estado) && !o.rede).length, assentos().length, s.dia)
/** Quem espera do lado de fora, na ordem de chegada. */
const naFila = () => clientes.filter((c) => c.estado === 'fila')
/** Lugar de cada um dentro do quarto: família nas camas, casal lado a lado. */
const noQuarto = (c: Cliente): Ponto => { const n = c.grupo?.indexOf(c) ?? 0, x = quartoX(c.quarto!); return doQuarto(c.quarto!).uso === 'casais' ? [x + 21 + n * 14, 262 + quartoY(c.quarto!)] : [x + 14 + (n % 2) * 28, (n < 2 ? 256 : 290) + quartoY(c.quarto!)] }
/** O primeiro a passar pela porta (ou a entrar no salão do outro lado da rua) grita a chegada, uma vez só. */
function anunciaChegada(c: Cliente) {
  const dono = c.grupo?.[0] ?? c
  if (!dono.anuncia || c.estado === 'saindo' || (c.x < PORTA[0] && !salaoEm(c.x, c.y))) return
  dono.anuncia()
  dono.anuncia = undefined
}
function cliente(c: Cliente, dt: number) {
  if (enfurecido(c, dt)) return
  anunciaChegada(c)
  if (c.estado === 'quarto') {
    const sala = doQuarto(c.quarto!), uso = sala.uso as Hospeda
    if (relogio >= DIA && uso === 'hospedagem') return void clientes.splice(clientes.indexOf(c), 1) // a família dorme ali; amanhã já foi
    if ((c.t += dt) < ESTADIA[uso].tempo && relogio < DIA) return
    ;[c.x, c.y] = passagem(sala)
    c.quarto = undefined
    c.estado = 'saindo'
    c.emote = 'amor'
    c.emoteT = 2.5
    c.rota = rota([c.x, c.y], sorteia(pontasDe(!!c.palco)), c.reto)
    return
  }
  if (c.estado === 'brigando') return
  if (c.estado === 'dormindo') {
    if (c.rede && !c.deitado && relogio < DIA) { // ainda a caminho da rede
      if (anda(c, 30 * dt)) c.deitado = true, c.x = c.rede.x, c.y = c.rede.y
      return
    }
    c.t += dt
    if (relogio >= DIA) termina(c, c.sono ?? 0)
    else if (c.t >= SONO_TEMPO) termina(c, (c.sono ?? 0) * 2)
    return
  }
  if (c.estado === 'assistindo' && !andando(c.rota)) {
    const onde = posPalco(c.palco!), graca = Math.max(0, ...emCena().filter((e) => e.l === c.palco).map((e) => gracaDe(e.a)))
    if (onde && emCena().some((e) => e.l === c.palco && (e.l !== 'arena' || temLuta())) && (c.t += dt) < TEMPO_SHOW && relogio < DIA) {
      if (clientes.filter((o) => o.estado === 'assistindo' && o.palco === c.palco && !o.rota.length).length >= PLATEIA_CHEIA) ganhaFama('plateia', 'packed show', onde[0], onde[1] - 40)
      return
    }
    if (onde && c.t >= TEMPO_SHOW / 2) { // viu pelo menos metade: deixa moedas
      gorjetaPalco[c.palco!] = Math.min(cabeNoPalco(c.palco!), (gorjetaPalco[c.palco!] ?? 0) + moedasDoShow(graca))
      moedas(c.x, c.y - 14, 1, [onde[0], onde[1] - 6])
    }
    sair(c, false, false)
    return void ((c.emote = 'amor'), (c.emoteT = 2.5))
  }
  if (c.estado === 'fila') {
    if (c.emoteT) c.emoteT = Math.max(0, c.emoteT - dt)
    if (relogio >= DIA) return vaiEmboraBravo(c, 0, 'bravo', false, false)
    if ((c.t += dt) > PACIENCIA_FILA) return vaiEmboraBravo(c, 0, 'lotado', false) // não chegou a entrar: não avalia
    const onde: Ponto = [148 - naFila().indexOf(c) * 12, PORTA[1] + 15] // beirada de baixo do calçamento, sem tampar a porta
    if (indices('balcao').some((b) => serve(c, b)) && busca(c)) return void (c.t = 0) // abriu lugar: entra já com cadeira e prato reservados
    if (naFila()[0] === c) { // o primeiro entra se a casa esvaziou um pouco, ou se há lugar para ver o show
      const espera = cheia(c) ? vaiAoShow(c) : esperaEm(c)
      if (espera) return void ((c.estado = 'indo'), (c.t = 0), (c.rota = rota([c.x, c.y], espera, c.reto)))
    }
    if (Math.hypot(onde[0] - c.x, onde[1] - c.y) > 1) c.rota = [onde], anda(c, 40 * dt)
    else c.rota = []
    return
  }
  if (s.chuva && (c.marcas ?? 0) < 2 && c.x > PORTA[0] && noTapete([c.x, c.y])) (c.marcas = 2), explode(c.x, c.y, 4, POEIRA, 12) // limpou o pé: não suja mais
  if (c.rota.length && !c.solto && segueGrupo(c)) return
  if (andando(c.rota)) { // rota impossível também entra aqui: anda() tenta de novo, senão o anão fica parado para sempre e o dia não fecha
    const [x0, y0] = [c.x, c.y], chegou = anda(c, 45 * dt)
    if (c.grupo?.[0] === c && c.rastro) { // líder deixa o rastro que os outros pisam (um ponto por px)
      const u = c.rastro.at(-1)
      if (!u || Math.hypot(c.x - u[0], c.y - u[1]) >= 1) c.rastro.push([c.x, c.y])
      if (c.rastro.length > 64) c.rastro.shift()
    }
    if (s.chuva && s.dia >= CHUVA_DESDE && c.x > 190 && c.x < CHAO[2] && (c.estado === 'indo' || c.estado === 'buscando') && (c.marcas ?? 0) < 2) { // pés molhados deixam marca
      c.lama = (c.lama ?? 0) + Math.hypot(c.x - x0, c.y - y0)
      if (c.lama > 30) (c.lama = 0), (c.marcas = (c.marcas ?? 0) + 1), pegadas.push([Math.round(c.x), Math.round(c.y)])
    }
    if (!c.olhou && c.x > (s.dia >= FILA_PORTA_DESDE ? 136 : 184) && (c.estado === 'indo' || c.estado === 'buscando')) { // primeiro passo lá dentro (com fila, já na frente da porta)
      c.olhou = true
      if (!c.grupo && !c.vendo && c.cadeira < 0 && (cheia(c) || (s.dia >= FILA_PORTA_DESDE && naFila().length))) { // ninguém fura a fila
        if (s.dia >= FILA_PORTA_DESDE && !c.pedido && naFila().length < FILA_MAX) {
          dica('fila', 'The tavern is full, so guests line up outside. A long line means it is time to add seats!', FILA_PORTA_DESDE)
          c.estado = 'fila'
          c.t = 0
          c.vaga = c.banco = c.dardos = c.vendo = undefined // solta o lugar de espera lá dentro
          return
        }
        dica('lotado', 'Too many guests for your seats: newcomers turn back at the door. Unlock areas and add tables and chairs!', LOTACAO_DESDE)
        return vaiEmboraBravo(c, 0, 'lotado', false)
      }
    }
    if (!chegou) return
    if (c.estado === 'buscando') { // chegou no balcão: pega a porção agora
      const v = vivo[c.balcao!], p = v.prato
      if (!p || p.receita !== c.prato) {
        if (c.rodada) return satisfeito(c) // a segunda rodada acabou antes de ele chegar
        c.estado = 'esperando'
        c.prato = c.balcao = undefined
        if (!c.grupo && c.cadeira >= 0) vivo[c.cadeira].cliente = undefined, c.cadeira = -1
        if (busca(c)) return // há outro prato que ele aceita
        const espera = esperaEm(c)
        if (espera) c.rota = rota([c.x, c.y], espera, c.reto)
        else vaiEmboraBravo(c) // o prato acabou e não há onde esperar
        return
      }
      if (!c.pedido && !gostosDe(c.quem).includes(p.receita)) c.outroPrato = true
      const n = Math.min(p.porcoes, c.quem.raca === 'troll' ? 3 : c.pedido ? 1 : bonusDe(c).porcoes) // o troll leva 3 porções de uma vez (e paga as 3)
      c.porcoes = n
      const preco = fatura(publicoDaReceita(p.receita), p.receita.preco * (c.pedido ? 2 : 1) * n * (c.quem.raca === 'elfo' ? 4 : 1), n) // elfo paga 4x
      s.ouro += preco
      hoje.vendas += preco
      moedas(c.x, c.y - 16, n)
      if (s.regraGorjeta === 'taxa') { // a taxa entra na conta, direto no caixa
        const taxa = Math.floor(preco * TAXA_SERVICO + Math.random())
        s.ouro += taxa
        hoje.gorjetas += taxa
      }
      som.pago()
      if ((p.porcoes -= n) <= 0) v.prato = null
      if (p.porcoes <= 4) dica('acabando', 'Food is running low! Open the Shop to restock a counter.')
      return (c.estado = 'levando'), (c.rota = rota([c.x, c.y], sentado(c.cadeira), c.reto)), som.serve()
    }
    if (c.estado === 'levando') {
      const resto = vivo[c.cadeira].resto
      if (resto?.leve) vivo[c.cadeira].resto = undefined // afasta o prato
      else if (resto?.gorjeta) { // sentou onde ficou gorjeta: ela vai para o bolso dele
        vivo[c.cadeira].resto = undefined
        som.erro()
        dica('gorjeta-alheia', 'Some guests sit where a tip was left and pocket it! Have Henridu collect tips quickly.', GORJETA_ALHEIA_DESDE)
      }
      c.estado = 'comendo'
      c.t = 0
      c.humor = 'feliz' // o balão vem na saída, pela nota da visita
      if (contrariado(c)) c.humor = 'neutro', c.emote = 'sozinho', c.emoteT = 2 // sentou em mesa: mostra por que a nota vai cair um pouco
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
      const emPe = clientes.filter((o) => o !== c && o.estado === 'esperando' && !o.rota.length && !o.dardos && !o.vendo).length
      const capataz = clientes.some((o) => o !== c && o.quem.id === 'torvik' && o.estado !== 'saindo') // ninguém quer parecer impaciente na frente do velho capataz
      if (Math.random() < chanceDesistir(c.vendo ? 0 : emPe, s.dia) * (capataz ? 0.5 : 1) && !busca(c)) return vaiEmboraBravo(c, 0, 'lotado', false) // return: senão a linha de baixo vê 'saindo' e apaga o anão aqui mesmo
    }
    if (c.estado === 'subindo') { // paga e entra
      const preco = fatura('show', ESTADIA[doQuarto(c.quarto!).uso as Hospeda].preco)
      s.ouro += preco
      hoje.vendas += preco
      moedas(c.x, c.y - 16, preco)
      som.pago()
      c.estado = 'quarto'
      c.t = c.emoteT = 0
      ;[c.x, c.y] = noQuarto(c)
      return
    }
    if (c.estado === 'saindo') clientes.splice(clientes.indexOf(c), 1)
    return
  }
  const vendo = c.estado === 'esperando' && c.vendo && !c.rota.length && relogio < DIA ? c.vendo : undefined // assistindo: não se importa de esperar
  if (vendo && !c.pagouShow && vendo.l !== 'arena' && (c.viu = (c.viu ?? 0) + dt) >= TEMPO_SHOW / 2) { // viu o bastante: deixa moedas no palco (na arena paga-se por nocaute)
    c.pagouShow = true
    gorjetaPalco[vendo.l] = Math.min(cabeNoPalco(vendo.l), (gorjetaPalco[vendo.l] ?? 0) + moedasDoShow(gracaEm(vendo.l)))
    moedas(c.x, c.y - 14, 1, [vendo.em[0], vendo.em[1] - 6])
  }
  const gasto = vendo ? 0 : (c.banco !== undefined && !c.rota.length ? dt / PACIENCIA_BANCO : c.dardos && !c.rota.length ? dt / PACIENCIA_DARDOS : dt) / (c.estado === 'esperando' ? aula('modos') : 1) // no banco, no alvo e com aula de modos a paciência dura mais
  c.t += gasto
  if (c.estado === 'esperando' && !vendo) c.espera += dt, c.pacienciaGasta = (c.pacienciaGasta ?? 0) + gasto / (c.pedido ? PACIENCIA_VIP : PACIENCIA) // fração da paciência gasta: pesa na nota, e no banco ou no alvo pesa menos
  // a experiência muda durante a visita: guarda o pior da sujeira, e se viu os dois favoritos juntos
  c.sujeiraMax = Math.max(c.sujeiraMax ?? 0, s.dia < SUJEIRA_DESDE ? 0 : incomoda)
  if (!c.incomodo && s.dia >= GOBLIN_CLIENTE_DESDE && !c.quem.raca && naCasa(c) && implicante(c.quem.id) && clientes.some((o) => (o.quem.raca === 'goblin' || o.quem.raca === 'elfo') && o.estado !== 'saindo' && o.estado !== 'quarto' && naCasa(o))) c.incomodo = true, c.emote = 'ruim', c.emoteT = 2
  c.variedade = Math.max(c.variedade ?? 0, variedade()) // o cardápio mais cheio que viu na visita
  if (!c.pedido && diaAberto() >= ESCOLHA_DESDE) c.opcoes = Math.max(c.opcoes ?? 0, gostosDe(c.quem).filter((r) => vivo.some((v) => v.prato?.receita === r)).length)
  if (c.estado === 'esperando' && c.vaga && ((c.banco === undefined && colado(c.vaga)) || (c.dardos && !lugaresDardos(c.dardos).some(([x, y]) => x === c.vaga![0] && y === c.vaga![1])))) { // um móvel foi posto em cima de quem espera, ou o alvo mudou de lugar: ele vai para outro ponto
    const vaga = esperaEm(c)
    if (vaga) c.rota = rota([c.x, c.y], vaga, c.reto)
  }
  if (c.estado === 'esperando' && (c.vendo ? relogio >= DIA || !temShow(c.vendo.l) || posPalco(c.vendo.l)!.join() !== c.vendo.em.join() : !c.dardos && !andando(c.rota) && emCena().length)) { // o show começou, acabou ou mudou de lugar
    const tinha = c.vendo, vaga = tinha ? esperaEm(c) : vaiAoShow(c)
    if (vaga) { if (!tinha) c.banco = undefined; c.rota = rota([c.x, c.y], vaga, c.reto) }
  }
  if (c.emoteT) c.emoteT = Math.max(0, c.emoteT - dt)
  if (c.estado === 'esperando' && !busca(c) && c.t > (c.pedido ? PACIENCIA_VIP : PACIENCIA)) {
    vaiEmboraBravo(c, c.pedido ? 6 : 3)
  } else if (c.estado === 'comendo' && c.t >= tempoMesa(c.quem.raca, ehAposta(c.cadeira) ? COMER_JOGO : COMER)) {
    const prato = c.prato!, vip = !!c.pedido
    hoje.servidos++
    s.servidos++ // total de todos os dias (salvo no fim do dia, junto com o resto)
    if (vip) hoje.vips++
    // O cliente ainda ocupa sua cadeira. Só outro lugar pronto para receber alguém dá o bônus.
    const rodada = c.rodada ?? 0
    const gorjetaDaVez = Math.round(bonusFesta(hoje.festa) * gorjetaRodada(gorjeta({ dia: diaAberto(), preco: prato.preco * (c.porcoes ?? 1), fama: famaAgora(), sujeira: sujo(), cadeiraLivre: livres().length > 0, espera: c.espera, publicoMisturado: !!c.publicoMisturado, vip, grupo: !!c.grupo, longa: s.pecas[mesaDa(c.cadeira)]?.k === 'longa' }), rodada))
    if (!vip && diaAberto() >= DECOR_DESDE && Math.random() < chanceRepetir(diversao(), rodada)) { // o show anima: compra mais uma (a gorjeta fica guardada e sai no fim, maior)
      c.guardada = (c.guardada ?? 0) + gorjetaDaVez
      c.rodada = rodada + 1
      c.comeu = prato
      c.prato = undefined
      c.estado = 'esperando'
      c.t = 0
      s.sat = Math.min(30, s.sat + 1)
      if (busca(c)) return void (gesto('brinde', c.x, c.y - 14), (c.emote = 'amor'), (c.emoteT = 1.5))
      c.prato = prato // não achou outra: vai embora (ou dorme) pelo que acabou de comer
    }
    const valor = gorjetaFinal(c, gorjetaDaVez + (c.guardada ?? 0))
    if (!vip && relogio < DIA && dormeAoBeber(prato, s.dia)) return void ((c.estado = 'dormindo'), (c.t = 0), (c.sono = valor), vaiParaRede(c))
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
/** Onde Henridu fica em pé para fazer a tarefa. */
const destinoDe = (t: Limpeza): Ponto =>
  t.tipo === 'mesa' ? [s.pecas[t.cadeira].x, s.pecas[t.cadeira].y + 8]
    : t.tipo === 'alquimia' ? [s.pecas[t.peca].x, s.pecas[t.peca].y + 8]
    : t.tipo === 'goblin' ? [t.quem.x, t.quem.y]
    : t.tipo === 'horta' ? pontoPlot(t.k)
    : t.tipo === 'maca' ? peDaArvore(t.k)
    : t.tipo === 'pote' ? peDoPote(t.pote)
    : t.tipo === 'anexo' ? passagem(t.sala)
    : t.tipo === 'briga' ? [t.briga.a.x, t.briga.a.y + 8]
    : t.tipo === 'acorda' ? [t.quem.x, t.quem.y + 10]
    : t.ponto
/** Henridu faz o que o jogador clicou, sempre o mais perto primeiro, e recolhe a gorjeta quando houver. */
function limpador(dt: number) {
  if (henridu.mistura > 0) { // parado na mesa de alquimia, misturando
    henridu.mistura -= dt
    if (henridu.mistura > 0) return
    henridu.rota = rota([henridu.x, henridu.y], aoLado([henridu.x, henridu.y]))
  }
  const chegou = anda(henridu, 70 * dt)
  if (!henridu.tarefa) {
    const tarefa = proximaTarefa(limpezas, (t) => { const [x, y] = destinoDe(t); return Math.hypot(x - henridu.x, y - henridu.y) })
    if (!tarefa) return
    henridu.tarefa = tarefa
    if (isolado(destinoDe(tarefa))) return void (som.erro(), avisar('No door leads there.'))
    henridu.rota = rota([henridu.x, henridu.y], destinoDe(tarefa))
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
  if (tarefa.tipo === 'pote') {
    esvaziaPote(tarefa.pote)
    if (!limpezas.length) henridu.rota = rota([henridu.x, henridu.y], aoLado([henridu.x, henridu.y]))
    return
  }
  if (tarefa.tipo === 'horta' || tarefa.tipo === 'anexo' || tarefa.tipo === 'maca') {
    if (tarefa.tipo === 'anexo') pegaLote(tarefa.sala)
    else if (tarefa.tipo === 'maca') colheMaca(tarefa.k)
    else cuidaHorta(tarefa.k)
    if (!limpezas.length) henridu.rota = rota([henridu.x, henridu.y], canto()) // volta para dentro
    return
  }
  if (tarefa.tipo === 'briga') { // chegou a tempo: cada um volta ao que fazia
    if (brigas.includes(tarefa.briga)) separa(tarefa.briga), som.pronto(), gesto('impacto', henridu.x, henridu.y - 22)
    return
  }
  if (tarefa.tipo === 'acorda') {
    acorda(tarefa.quem)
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
    gesto('fumaca', p.x, p.y - 18, { cor: p.tipo === 'fornalha' ? '#b9a689' : '#85a9b5' })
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
      gesto('brilho', x, y - 6)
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
    moedas(px, py - 6, resto.gorjeta)
    if (resto.vip) som.diamante(), explode(px, py, 40, CONFETE, 70)
    else som.moeda(), explode(px, py, 8, OURO)
  } else gesto('brilho', px, py - 4)
  if (!limpezas.length) henridu.rota = rota([henridu.x, henridu.y], aoLado([henridu.x, henridu.y])) // não fica colado na mesa
}

/** Salão parado: fim do dia, painel aberto ou modo arrumar/vender/colocar (vender pausa como arrumar). */
/** Segundos de jogo com a casa vazia antes de o dia acabar: tempo de desistir de um clique sem querer. */
const ESPERA_FECHAR = 3
$('aberto').addEventListener('click', () => {
  if (relogio >= DIA || fimDoDia) return
  fechada = !fechada
  vazia = 0
  som.sino()
})
const parado = () => fimDoDia || arrumando || vendendo || zonando || portando || murando || !!colocando || !modal.hidden || !menu.hidden
function passo(dt: number) {
  if (parado()) return
  relogio += dt
  incomoda = 0
  for (const p of [...sujeira, ...pegadas]) {
    const t = (idade.get(p) ?? 0) + dt
    idade.set(p, t)
    if (t > SUJEIRA_TOLERA) incomoda++
  }
  const dodia = feriado(s.dia)
  if (dodia && !hoje.festa && aberto() && pronta(dodia)) comecaFesta(dodia) // vale a qualquer hora do dia
  if (fechada && relogio < DIA && (vazia = clientes.length ? 0 : vazia + dt) >= ESPERA_FECHAR) relogio = DIA // fechou mais cedo e a casa esvaziou
  if (aberto() && (chegada += dt) >= intervalo(famaAgora(), s.dia) / movimento() / (s.chuva && s.dia > 4 ? 1.3 : 1) * (s.neve && !hoje.festa ? demoraNaNeve(s.pecas) : 1) * ritmoFesta(!!hoje.festa, s.dia)) chegada = 0, entra() // neve sem fogo: bem menos gente
  const ritmoFogo = aula('cozinha')
  for (const [i, v] of vivo.entries()) if (v.receita) {
    const antes = pronto(v)
    v.t = avancaFogo(v.t, dt, v.receita.tempo, ritmoFogo)
    if (!antes && pronto(v)) som.pronto(), flutua(`${v.receita.nome} ready!`, s.pecas[i].x, s.pecas[i].y - 30, '#a8b46a') // aviso visível: senão estraga sem ninguém ver
  }
  for (const c of [...clientes]) cliente(c, dt)
  cresce(dt)
  confusao(dt)
  limpador(dt)
  for (const a of ajudantes) trabalha(a, dt)
  if (relogio < DIA) plateia(dt), arena(dt)
  rua(dt)
  for (const c of clientes) if (c.rota.length && c.emoteT) c.emoteT = Math.max(0, c.emoteT - dt) // quem anda também esquece
  for (const t of textos) t.t += dt
  textos.splice(0, textos.length, ...textos.filter((t) => t.t < 1.2))
  for (const g of gestos) g.t += dt
  gestos.splice(0, gestos.length, ...gestos.filter((g) => g.t < DURA_GESTO[g.tipo]))
  forcaFechar()
  if (relogio >= DIA && !clientes.length && !henridu.tarefa && !limpezas.length && henridu.mistura <= 0) resumo()
}

/** Rede de segurança do fim do dia: se algo prende um cliente (ou o Henridu), o dia fecha mesmo assim, sem travar para sempre. */
function forcaFechar() {
  const fase = fechamento(relogio)
  if (fase >= 2) for (const g of [...brigas]) separa(g)
  if (fase === 2) for (const c of clientes) { // quem ainda come termina agora (conta como servido); o resto vai embora
    if (c.estado === 'comendo') c.t = Math.max(c.t, tempoMesa('kobold', COMER_JOGO))
    else if (c.palco || c.estado === 'subindo') sair(c, false, false) // veio pelo show ou já comeu e ia para o quarto: não saiu com fome
    else if (c.estado !== 'saindo') vaiEmboraBravo(c, 0, 'bravo', false, false)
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
/** O balcão ou estoque que recebe essas porções (ver lugarDaProducao). */
const lugarPara = (r: Receita, porcoes: number, semBalcaoVazio = false) => lugarDaProducao([
  ...indices('balcao').map((i) => ({ i, id: vivo[i].prato?.receita.id, porcoes: vivo[i].prato?.porcoes ?? 0 })),
  ...indices('deposito').map((i) => ({ i, deposito: true, id: vivo[i].guardado?.receita.id, porcoes: vivo[i].guardado?.porcoes ?? 0 })),
], r.id, porcoes, semBalcaoVazio)
/** Este balcão está vazio e outro já serve o prato: pôr aqui ocuparia dois balcões com a mesma comida. Só o jogador, comprando na loja, faz isso. */
const repetiria = (b: number, r: Receita) => !vivo[b]?.prato && indices('balcao').some((o) => vivo[o].prato?.receita === r)
const semLugar = (r: Receita) => indices('balcao').some((b) => vivo[b].prato?.receita === r)
  ? `No room on the ${r.nome} counter: wait for guests to eat${diaAberto() >= DEPOSITO_DESDE ? ' or buy a Food storage' : ''}`
  : `Every counter is full: buy another one${diaAberto() >= DEPOSITO_DESDE ? ' or a Food storage' : ''}`
/** Põe as porções no lugar delas e diz onde ficaram; sem lugar, avisa e não põe nada. */
function guarda(r: Receita, porcoes: number, semBalcaoVazio = false): 'on the counter' | 'in storage' | undefined {
  const i = lugarPara(r, porcoes, semBalcaoVazio)
  if (i === undefined) return void avisar(indices('balcao').length ? semLugar(r) : 'Buy a counter: guests take food from there')
  const onde = s.pecas[i].tipo === 'deposito' ? 'guardado' : 'prato'
  vivo[i][onde] = { receita: r, porcoes: (vivo[i][onde]?.porcoes ?? 0) + porcoes }
  return onde === 'prato' ? 'on the counter' : 'in storage'
}
/** O estoque com mais porções deste prato. */
const depositoCom = (r: Receita): number | undefined => indices('deposito').filter((d) => vivo[d].guardado?.receita === r).sort((a, b) => vivo[b].guardado!.porcoes - vivo[a].guardado!.porcoes)[0]
/** Passa do estoque para o balcão o que couber; devolve quantas porções foram. */
function tiraDoDeposito(d: number, b: number) {
  const g = vivo[d]?.guardado, p = vivo[b]?.prato
  if (!g || s.pecas[b]?.tipo !== 'balcao' || (p && p.receita !== g.receita) || repetiria(b, g.receita)) return 0
  const n = Math.max(0, Math.min(g.porcoes, MAX_BALCAO - (p?.porcoes ?? 0)))
  if (!n) return 0
  vivo[b].prato = { receita: g.receita, porcoes: (p?.porcoes ?? 0) + n }
  if ((g.porcoes -= n) <= 0) vivo[d].guardado = undefined
  return n
}
/** Estoque clicado: quanto tem, mandar para um balcão ou jogar fora. */
function painelDeposito(d: number) {
  const g = vivo[d].guardado
  if (!g) return avisar('The storage is empty. When the counter with a dish is full, new batches of it come here.')
  const r = g.receita, cheio = (b: number) => vivo[b].prato?.porcoes ?? 0
  const b = indices('balcao').filter((b) => vivo[b].prato?.receita === r && cheio(b) < MAX_BALCAO).sort((a, b) => cheio(a) - cheio(b))[0] ?? balcoesVazios().find((b) => !repetiria(b, r))
  const n = b === undefined ? 0 : Math.min(g.porcoes, MAX_BALCAO - cheio(b))
  abrir(`<h2 class="painel-titulo">${r.nome}</h2>
    <p class="muted">${g.porcoes} / ${MAX_DEPOSITO} servings in this storage</p>
    <div class="lista"><button class="btn produto" data-a="leva" ${n ? '' : 'disabled'}>
      <span class="produto-info"><b>${n ? `Move ${n}` : 'Move'}</b><span class="muted">${n ? 'To a counter' : 'No counter has room'}</span></span>${svg(icone(r.icone), 24)}</button></div>
    <p class="muted small">Guests only take food from counters.${diaAberto() >= FUNCAO_DESDE.estoque ? ' A supplier restocks them from here for free.' : ''}</p>
    <div class="linha"><button class="btn btn-descarta" data-a="descarta" title="Empties the storage, no gold back">Discard</button></div>`, {
    leva: () => {
      const foi = vivo[d].guardado === g && b !== undefined ? tiraDoDeposito(d, b) : 0
      if (!foi) return som.erro()
      som.serve()
      modal.hidden = true
      avisar(`${foi} ${r.nome} on the counter.`)
    },
    descarta: () => {
      if (vivo[d].guardado !== g) return som.erro()
      vivo[d].guardado = undefined
      som.poe()
      modal.hidden = true
      avisar(`${r.nome} discarded. The storage is free.`)
    },
  })
}
/** Balcão com comida: painel só com aquele prato, para comprar mais (até MAX_BALCAO porções; o último lote sai proporcional). */
function reabastece(b: number) {
  const pr = vivo[b].prato!, r = pr.receita, cabe = Math.max(0, MAX_BALCAO - pr.porcoes) // um lote inteiro pode passar do máximo
  const n = Math.min(r.porcoes, cabe), preco = Math.ceil((precoLoja(r) * n) / r.porcoes)
  const especial = semReposicao(r.id) // especial da barraca só se compra na barraca
  const ok = n > 0 && preco <= s.ouro && !especial && !soAlquimia(r)
  abrir(`<h2 class="painel-titulo">${r.nome}</h2>
    <p class="muted">${pr.porcoes} / ${MAX_BALCAO} servings on this counter</p>
    <div class="lista"><button class="btn produto" data-a="mais" ${ok ? '' : 'disabled'}>
      <span class="produto-info"><b>+${n} servings</b><span class="muted">${n === 0 ? 'Counter is full' : especial ? 'Only at the street stall' : soAlquimia(r) ? r.cervejaria && diaAberto() >= CERVEJARIA_DESDE ? 'Brew more at a vat or an Alchemy table' : 'Brew more at an Alchemy table' : 'Restock'}</span></span>
      <span class="produto-preco">${n ? `${preco}g` : ''}</span>${svg(icone(r.icone), 24)}</button></div>
    <div class="linha"><button class="btn btn-descarta" data-a="descarta" title="Empties the counter, no gold back">Discard</button></div>`, {
    descarta: () => { // sem devolver ouro; quem vinha buscar procura outro prato ao chegar
      if (vivo[b].prato?.receita !== r) return som.erro()
      vivo[b].prato = null
      for (const a of ajudantes) a.lembra?.delete(b) // senão o fornecedor punha o mesmo prato de volta
      som.poe()
      modal.hidden = true
      avisar(`${r.nome} discarded. The counter is free.`)
    },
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
  if (diaAberto() < EXPANSAO_DESDE) return avisar('This part of the tavern is still locked.')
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
/** Henridu às vezes acena quando recebe uma tarefa; na maioria das vezes só vai. */
const CHANCE_FALAR = 0.3
function acenaHenridu() {
  if (Math.random() < CHANCE_FALAR) gesto('aceno', henridu.x, henridu.y - 18)
}
function alvo(x: number, y: number): (() => void) | undefined {
  const perto = ([px, py]: Ponto, r: number) => Math.hypot(px - x, py - y) < r
  const naFila = (g: Briga) => [henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'briga' && t.briga === g)
  const longe = (g: Briga) => Math.hypot(g.x - x, g.y - 14 - y)
  const briga = brigas.filter((g) => longe(g) < 27 && !naFila(g)).sort((a, b) => longe(a) - longe(b))[0] // duas nuvens juntas: a mais perto do clique
  if (briga) return () => { // Henridu larga o que está fazendo; a tarefa dele volta para a fila
    if (henridu.tarefa?.tipo === 'briga') return void limpezas.unshift({ tipo: 'briga', briga }) // já corre para outra: esta é a próxima
    if (henridu.tarefa) limpezas.unshift(henridu.tarefa)
    henridu.tarefa = undefined
    henridu.rota = []
    henridu.mistura = 0
    limpezas.unshift({ tipo: 'briga', briga })
    acenaHenridu()
  }
  const dorme = clientes.find((c) => c.estado === 'dormindo' && naCaixa([x, y], [c.x, c.y], 8, 18))
  if (dorme && ![henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'acorda' && t.quem === dorme)) return () => (limpezas.push({ tipo: 'acorda', quem: dorme }), acenaHenridu())
  const gob = ajudantes.find((a) => ehGoblin(a.quem) && a.roubado && Math.abs(a.x - x) <= 7 && y >= a.y - 16 && y <= a.y + 2)
  if (gob && ![henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'goblin')) return () => (limpezas.push({ tipo: 'goblin', quem: gob }), acenaHenridu())
  const marca = pegadas.find((p) => perto(p, 7))
  if (marca && ![henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'pegada' && t.ponto === marca)) return () => (limpezas.push({ tipo: 'pegada', ponto: marca }), acenaHenridu()) // Henridu vai até a pegada
  const mancha = diaAberto() >= SUJEIRA_DESDE ? sujeira.find((p) => perto(p, 9)) : undefined
  if (mancha && ![henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'mancha' && t.ponto === mancha)) return () => {
    limpezas.push({ tipo: 'mancha', ponto: mancha })
    som.serve()
    acenaHenridu()
  }
  const ci = indices('cadeira').find((i) => vivo[i].resto?.limpar === false && perto(pratoEm(i), 9))
  if (ci !== undefined) return () => {
    vivo[ci].resto!.limpar = true
    limpezas.push({ tipo: 'mesa', cadeira: ci })
    som.serve()
    acenaHenridu()
  }
  const quebrado = s.pecas.find((p, i) => p.quebrado && dentro([x, y], caixaDe(i)))
  if (quebrado) return () => {
    const preco = consertoDe(quebrado)
    if (s.ouro < preco) return som.erro(), avisar(`Fixing it costs ${preco}g.`)
    conserta(quebrado, preco)
  }
  const sala = salaEm(x, y)
  if (sala && !ehSalao(sala)) return () => cliqueSala(sala)
  const lote = slotsAVenda().find(({ caixa }) => dentro([x, y], caixa))
  if (lote) return () => comprarSlot(lote.lado, lote.slot)
  const area = areaEm(x, y)
  if (!s.estrada && diaAberto() >= ESTRADA_DESDE && x >= ESTRADA[0] && x < ESTRADA[1]) return comprarEstrada
  if (area >= 15 && diaAberto() < plotDesde(area)) return // ainda é só mato
  if (area >= PLOT_0) { const acao = cliquePlot(area); if (acao) return acao }
  if (area >= 0 && !s.areas.includes(area)) return () => comprarArea(area)
  if (diaAberto() >= ENTRADA_DESDE && portasDaRua().some((q) => dentro([x, y], q))) return melhoraEntrada
  if (naCaixa([x, y], QUADRO, 13, 20)) return () => avisar('Menu board: passers-by read it. The more popular the tavern, the more of them walk in.')
  if (especialHoje() && naCaixa([x, y], BANCA, 16, 30)) return () => hoje.barraca ? (som.erro(), avisar('The stall is sold out for today. Come back next time!')) : ((balcaoAlvo = undefined), colocar(especialHoje()!)) // sem o balcão clicado antes (e desistido) na loja; uma compra por dia
  const pote = s.pecas.find((p, i) => p.tipo === 'pote' && dentro([x, y], caixaDe(i)))
  if (pote && !indoAoPote(pote)) return () => {
    if (!potes.get(pote)) return avisar('The tip jar is empty. Guests seated nearby drop their tips in it.')
    limpezas.push({ tipo: 'pote', pote })
    som.serve()
    acenaHenridu()
  }
  const palco = s.pecas.findIndex((p, i) => p.tipo === 'palco' && dentro([x, y], caixaDe(i)))
  if (palco >= 0) { const k = s.pecas[palco].k as Palco; return () => (gorjetaPalco[k] ? recolhePalco(k) : painelPalco(k)) } // moedas no palco: o clique recolhe primeiro
  const vazio = balcoesVazios().find((b) => dentro([x, y], caixaBalcao(b)))
  if (vazio !== undefined) return () => ((balcaoAlvo = vazio), (abaLoja = 'comida'), loja())
  const cheio = indices('balcao').find((b) => vivo[b].prato && dentro([x, y], caixaBalcao(b)))
  if (cheio !== undefined) return () => reabastece(cheio)
  const deposito = indices('deposito').find((d) => dentro([x, y], caixaDe(d)))
  if (deposito !== undefined) return () => painelDeposito(deposito)
  const i = s.pecas.findIndex((_, i) => cozinha(i) && dentro([x, y], caixaDe(i)))
  if (i < 0) return
  return () => {
    const v = vivo[i], r = v.receita
    if (v.espera) return avisar(`Henridu is on the way to mix the ${v.espera.nome}`)
    if (r && v.t < 0) return avisar(`Henridu is mixing the ${r.nome}`)
    if (!r) return cardapio(i)
    if (estragou(v)) return (v.receita = undefined), som.erro(), avisar(`The ${r.nome} spoiled. Collect food on time!`)
    if (!pronto(v)) return avisar(`${r.nome} ready in ${noFogo(r.tempo - v.t)}s`)
    recolhe(i)
  }
}
/** Comida pronta na estação vai para o balcão ou o estoque; sem lugar, espera. */
function recolhe(i: number) {
  const r = vivo[i].receita!
  const onde = guarda(r, rende(i))
  if (!onde) return
  vivo[i].receita = undefined
  som.serve()
  flutua(`${r.nome} ${onde}!`, s.pecas[i].x, s.pecas[i].y - 30, '#a8b46a')
}

const canvas = cena.querySelector('canvas')!
const ponto = (ev: Pick<MouseEvent, 'clientX' | 'clientY'>): Ponto => {
  const r = canvas.getBoundingClientRect()
  return [cam.x + ((ev.clientX - r.left) / r.width) * W, cam.y + ((ev.clientY - r.top) / r.height) * H]
}
const pecaEm = (p: Ponto) => { const em = s.pecas.flatMap((_, i) => (dentro(p, caixaDe(i)) ? [i] : [])).reverse(); return em.find((i) => !rasa(s.pecas[i])) ?? em[0] } // o tapete fica embaixo do resto
/** `novo`: peça da loja rápida presa no cursor, ainda não paga (o preço sai só ao confirmar o lugar). */
let arrasto: { i: number; dx: number; dy: number; de: Ponto; ok: boolean; novo?: number; sai?: boolean; grupo?: Levada[] } | undefined // sai: o modo arrumar foi aberto pela compra e fecha depois dela
/** Cada peça de um grupo sendo movido: de onde saiu e por que não cabe onde está agora. */
type Levada = { i: number; de: Ponto; erro?: string }
let grupo: number[] = [] // peças selecionadas juntas no modo arrumar (duas ou mais; uma só é a `escolhida`)
let laco: { de: Ponto; mouse: { clientX: number; clientY: number } } | undefined // retângulo de seleção sendo puxado; o canto solto acompanha a câmera
const caixaLaco = ({ de, mouse }: NonNullable<typeof laco>): Caixa => { const [x, y] = ponto(mouse); return [Math.min(de[0], x), Math.min(de[1], y), Math.max(de[0], x), Math.max(de[1], y)] }
/** Peça que não sai do lugar com o grupo: em uso, ou cadeira de uma mesa em uso (senão a mesa ficava sem ela). */
const ficaParada = (i: number) => presa(i) || (s.pecas[i].tipo === 'cadeira' && mesaDa(i) >= 0 && presa(mesaDa(i)))
/** As peças que o retângulo toca. Tapete só inteiro dentro: ele fica embaixo de tudo e viria junto sem querer. */
const pecasNoLaco = (c: Caixa) => s.pecas.flatMap((p, i) => {
  if (p.k === 'vaga') return []
  const o = caixaDe(i)
  return (p.tipo === 'tapete' ? o[0] >= c[0] && o[1] >= c[1] && o[2] <= c[2] && o[3] <= c[3] : cruza(o, c)) ? [i] : []
})
/** Solta o retângulo: seleciona o que ele pegou e dá para mover. */
function fechaLaco() {
  const pegas = pecasNoLaco(caixaLaco(laco!)), livres = pegas.filter((i) => !ficaParada(i)), presas = pegas.length - livres.length
  escolhe(livres.length === 1 ? livres[0] : undefined)
  if (livres.length > 1) grupo = livres
  if (!pegas.length) return
  const sobra = presas ? ` ${presas} in use ${presas > 1 ? 'stay' : 'stays'} put.` : ''
  avisar(livres.length ? `${livres.length} selected. Drag ${livres.length > 1 ? 'any of them' : 'it'} or use the arrows/WASD.${sobra}` : 'Everything there is in use: wait until it is empty')
}
/** Leva a peça ou o grupo do arrasto para `dx`, `dy` de onde saiu e confere se tudo cabe lá. */
function leva(dx: number, dy: number) {
  const a = arrasto!, todas: Levada[] = a.grupo ?? [{ i: a.i, de: a.de }]
  for (const { i, de } of todas) [s.pecas[i].x, s.pecas[i].y] = [de[0] + dx, de[1] + dy] // todas antes de conferir: uma do grupo não esbarra em onde a outra estava
  for (const l of todas) l.erro = porQueNao(l.i, [s.pecas[l.i].x, s.pecas[l.i].y])
  a.ok = todas.every((l) => !l.erro)
}
const pegaGrupo = () => (grupo.length ? grupo.map((i): Levada => ({ i, de: [s.pecas[i].x, s.pecas[i].y] })) : undefined)
let ultimoPonto: Ponto | undefined // onde o mouse está no mundo: a peça nova aparece ali
let toque: { cx: number; cy: number; camx: number; camy: number; ponto: Ponto; mexeu: boolean } | undefined
canvas.addEventListener('pointerdown', (ev) => {
  if (ev.button) return // só o botão principal (e o toque)
  const [x, y] = ponto(ev)
  if (vendendo) { // modo vender: o clique vende a peça embaixo do cursor e continua no modo, até Done ou Esc
    const i = pecaEm([x, y])
    if (i === undefined) return avisar('Click a piece to sell it, or Esc to cancel.')
    escolhida = i
    $('vender').click()
    return escolhe(undefined)
  }
  if (colocando) return colocaEm(x, y)
  if (portando) {
    const porta = portaEm([x, y])
    if (porta) return (puxaPorta = { porta, de: [x, y], em: undefined, mexeu: false }), canvas.setPointerCapture(ev.pointerId)
  }
  if (!arrumando) { // arrastar move a câmera (celular sem teclado); toque sem arrastar é clique
    toque = { cx: ev.clientX, cy: ev.clientY, camx: cam.x, camy: cam.y, ponto: [x, y], mexeu: false }
    return canvas.setPointerCapture(ev.pointerId)
  }
  if (arrasto?.novo !== undefined) { // peça nova no cursor: o clique (ou toque) diz onde ela vai
    const p = s.pecas[arrasto.i]
    ;[p.x, p.y] = [Math.round((x - arrasto.dx) / 4) * 4, Math.round((y - arrasto.dy) / 4) * 4]
    arrasto.ok = cabe(arrasto.i, [p.x, p.y])
    if (!arrasto.ok) return som.erro(), avisar(porQueNao(arrasto.i, [p.x, p.y])!)
    const molde: Peca = { tipo: p.tipo, k: p.k === 'toalha' ? 'conjunto' : p.k, espelho: p.espelho, x: 0, y: 0 }
    solta()
    if (ev.shiftKey && s.pecas.includes(p) && p.pago !== undefined && molde.tipo !== 'palco') segura(molde, precoDe(molde)) // Shift: pagou e já pega outro igual (o palco é um de cada)
    return
  }
  solta() // uma peça movida pelo teclado e não confirmada é validada antes de pegar outra
  const aj = ajudanteEm(x, y)
  if (aj) return void ((puxado = { a: aj, de: [aj.x, aj.y] }), (aj.alvo = undefined), (aj.rota = []), canvas.setPointerCapture(ev.pointerId))
  const i = pecaEm([x, y])
  if (ev.shiftKey && i !== undefined) return copia(i)
  if (i === undefined || !grupo.includes(i)) escolhe(i)
  if (i === undefined) return void ((laco = { de: [x, y], mouse: ev }), canvas.setPointerCapture(ev.pointerId)) // do chão vazio: puxa a seleção de várias peças
  if (presa(i)) return avisar(s.pecas[i].tipo === 'balcao' ? 'This counter has food on it: wait until it is empty' : comPreparo(i) ? 'It is busy: collect what it made first' : 'Wait until the table is empty and clean')
  const p = s.pecas[i]
  arrasto = { i, dx: x - p.x, dy: y - p.y, de: [p.x, p.y], ok: true, grupo: pegaGrupo() }
  canvas.setPointerCapture(ev.pointerId)
})
canvas.addEventListener('pointermove', (ev) => {
  if (toque) {
    const dx = ev.clientX - toque.cx, dy = diaAberto() >= EXPANSAO_DESDE ? ev.clientY - toque.cy : 0
    if (Math.hypot(dx, dy) > 8) toque.mexeu = true
    if (toque.mexeu) cam.y = prendeY(toque.camy - (dy / canvas.getBoundingClientRect().height) * H)
    if (toque.mexeu) cam.x = prendeX(toque.camx - (dx / canvas.getBoundingClientRect().width) * W)
    return
  }
  const [x, y] = ponto(ev)
  ultimoPonto = [x, y]
  if (laco) return void (laco.mouse = ev)
  if (puxaPorta) return puxaPortaPara([x, y])
  if (portando && !toque) return void (canvas.style.cursor = portaEm([x, y]) ? 'grab' : paredeEm([x, y]) ? 'copy' : '')
  if (puxado) return void ((puxado.a.x = x), (puxado.a.y = y))
  if (arrumando && !arrasto && ajudanteEm(x, y)) return void (canvas.style.cursor = 'grab')
  if (murando) return void (canvas.style.cursor = paredeSob([x, y]) ? 'pointer' : 'not-allowed')
  if (!arrasto) return void (canvas.style.cursor = zonando ? (zonaEm([x, y]) ? 'pointer' : 'not-allowed') : vendendo ? (pecaEm([x, y]) !== undefined ? 'pointer' : 'not-allowed') : arrumando ? (pecaEm([x, y]) !== undefined ? 'grab' : '') : alvo(x, y) ? 'pointer' : '')
  const { dx, dy, de } = arrasto, passo4 = (v: number) => Math.round(v / 4) * 4
  if (arrasto.grupo) leva(passo4(x - dx - de[0]), passo4(y - dy - de[1])) // o grupo anda de 4 em 4 px: cada peça continua alinhada como estava
  else leva(passo4(x - dx) - de[0], passo4(y - dy) - de[1])
})
canvas.addEventListener('pointerup', (ev) => {
  const t = toque
  toque = undefined
  if (puxaPorta) return soltaPorta()
  const igual = t && !t.mexeu && ev.shiftKey && !zonando ? pecaEm(t.ponto) : undefined
  if (igual !== undefined) copia(igual)
  else if (t && !t.mexeu) (murando ? () => cliqueObra(t.ponto) : portando ? () => cliqueParede(t.ponto) : zonando ? () => cliqueZona(t.ponto) : macieira(...t.ponto) ?? alvo(...t.ponto))?.()
  if (puxado) larga()
  if (laco) return (laco.mouse = ev), fechaLaco()
  if (arrasto?.grupo && s.pecas[arrasto.i].x === arrasto.de[0] && s.pecas[arrasto.i].y === arrasto.de[1]) escolhe(arrasto.i) // clique sem arrastar: fica só com esta
  if (arrasto?.novo === undefined) solta() // peça comprada só se põe no clique (senão o Shift, que já pegou a próxima, a soltaria aqui mesmo)
})
canvas.addEventListener('pointercancel', () => ((toque = laco = undefined), soltaAjudante()))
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
  const chao = p[0] >= 0 && tile(Math.floor(p[0] / 16), Math.floor(p[1] / 16)) !== '#' && (p[0] < 160 || areaEm(...p) >= 0 || noPatio(...p)) && corpoLivre(p[0], p[1], s.areas) && pecaEm(p) === undefined
  if (!chao) return void ([a.x, a.y] = de), som.erro(), avisar("They can't wait there")
  s.casas[chaveCasa(a)] = p
  som.poe(), avisar(`${a.quem.nome.split(' ')[0]} will wait here`)
}
/** O conjunto pago vira uma mesa (o k 'toalha', nome antigo que os saves usam) e quatro cadeiras comuns: cada uma se move, quebra e se vende sozinha. */
function separaConjunto(p: Peca): Peca[] {
  const pago = (tipo: 'mesa' | 'cadeira') => MOVEIS.find((m) => m.tipo === tipo)!.base
  const cadeiras = ([[0, -29], [-14, -12], [14, -12], [0, 0]] as const).map(([dx, dy]): Peca => ({ tipo: 'cadeira', x: p.x + dx, y: p.y + dy, pago: pago('cadeira') }))
  p.k = 'toalha'
  p.y -= 16
  p.pago = pago('mesa')
  for (const c of cadeiras) s.pecas.push(c), vivo.push(novoVivo())
  return [p, ...cadeiras]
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
    if (p.k === 'triplo') for (const _ of [1, 2]) s.pecas.push({ tipo: 'balcao', k: 'vaga', x: p.x, y: p.y }), vivo.push(novoVivo())
    fez('compra', p.k === 'conjunto' ? separaConjunto(p) : [p])
    naMao.delete(p)
    botoes() // já é sua: Cancel vira Sell
    som.moeda()
    explode(p.x, p.y, 6, POEIRA, 20)
    return avisar('Placed!')
  }
  const p = s.pecas[arrasto.i], todas: Levada[] = arrasto.grupo ?? [{ i: arrasto.i, de: arrasto.de }]
  const mexeu = p.x !== arrasto.de[0] || p.y !== arrasto.de[1]
  if (!arrasto.ok) som.erro(), avisar(todas.map(({ i }) => porQueNao(i, [s.pecas[i].x, s.pecas[i].y])).find(Boolean) ?? 'No room there'), leva(0, 0)
  else if (mexeu) {
    fez('lugar', todas.map(({ i }) => s.pecas[i]), todas.map(({ i, de }) => [...de, s.pecas[i].espelho]))
    som.poe(), avisar('Placed!')
    for (const { i } of todas) explode(s.pecas[i].x, s.pecas[i].y, 6, POEIRA, 20)
  }
  arrasto = undefined
}
/** Teclado no modo arrumar: setas/WASD empurram a peça escolhida, ou o grupo, de 4 em 4 px. */
const EMPURRA: Record<string, Ponto> = { a: [-1, 0], arrowleft: [-1, 0], d: [1, 0], arrowright: [1, 0], w: [0, -1], arrowup: [0, -1], s: [0, 1], arrowdown: [0, 1] }
function empurra([dx, dy]: Ponto) {
  const i = arrasto?.grupo ? arrasto.i : grupo[0] ?? escolhida // já na mão: continua com a mesma peça de referência
  if (i === undefined) return avisar('Click a piece to select it first')
  if (presa(i)) return avisar(s.pecas[i].tipo === 'balcao' ? 'This counter has food on it: wait until it is empty' : comPreparo(i) ? 'It is busy: collect what it made first' : 'Wait until the table is empty and clean')
  const p = s.pecas[i]
  if (arrasto?.i !== i) solta(), (arrasto = { i, dx: 0, dy: 0, de: [p.x, p.y], ok: true, grupo: pegaGrupo() })
  const { de } = arrasto!
  leva(p.x - de[0] + dx * 4, p.y - de[1] + dy * 4)
}
/** Esc no meio de um movimento pelo teclado: a peça volta para onde estava. */
/** Desfaz a peça nova não paga (é sempre a última da lista). */
function tiraNova(i: number) {
  s.pecas.splice(i, 1)
  vivo.splice(i, 1)
  for (const c of clientes) { if (c.cadeira === i) c.cadeira = -1; if (c.banco === i) c.banco = undefined } // já tinham escolhido a cadeira que não foi paga
  refazLugares()
  escolhe(undefined)
}
/** Comprou (loja grande ou rápida): a peça fica presa no cursor até o clique que confirma o lugar, e só então é paga. */
/** Preço de agora de uma peça da loja (o próximo fogão, por exemplo, custa mais). */
function precoDe(p: Peca) {
  if (p.tipo === 'decor') return DECOR.find((d) => d.k === p.k)!.preco
  if (p.k === 'bar') return PRECO_BAR
  if (p.k === 'longa') return PRECO_LONGA
  if (p.k === 'conjunto') return PRECO_CONJUNTO
  if (p.k === 'canto') return PRECO_CANTO
  if (p.k === 'apostas') return PRECO_APOSTAS
  if (p.k === 'leitura') return PRECO_LEITURA
  if (p.k === 'triplo') return PRECO_TRIPLO
  if (p.tipo === 'palco') return PALCOS.find((pl) => pl.k === p.k)!.preco
  return precoMovel(MOVEIS.find((m) => m.tipo === p.tipo)!, indices(p.tipo).length)
}
function segura(nova: Peca, preco: number) {
  if (vendendo) modoVender(false) // não dá para vender e posicionar ao mesmo tempo
  if (zonando) modoZona(false)
  if (murando) modoParedes(false)
  if (portando) modoPortas(false)
  colocando = undefined
  if (arrasto?.novo !== undefined) cancelaArrasto()
  else solta() // peça movida pelo teclado: confere o lugar antes de pegar outra
  if (s.ouro < preco) return som.erro()
  modal.hidden = true
  vagasNova = nova.tipo === 'cadeira' && !semMesa(nova) ? lugaresDeCadeira().length : 0 // antes de a peça entrar na lista
  naMao.add(nova)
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
  botoes()
  const nome = nomePeca(nova)
  avisar(`Click where the ${nome.toLowerCase()} goes (${preco}g on placing). Hold Shift to place more. Esc cancels.`)
}
/** Shift + clique numa peça: pega outra igual no cursor, para comprar, com as mesmas regras da loja. */
function copia(i: number) {
  while (s.pecas[i].k === 'vaga') i-- // vaga do balcão triplo: a peça é a principal, logo antes
  const { tipo, k, espelho } = s.pecas[i], molde: Peca = { tipo, k: k === 'toalha' ? 'conjunto' : k, espelho, x: 0, y: 0 }, preco = precoDe(molde), nivel = DECOR.find((d) => tipo === 'decor' && d.k === k)?.nivel ?? 0
  const trava = tipo === 'palco' ? 'Only one stage of each kind' : famaAgora() < nivel ? `Needs ${nivel}% popularity` : s.ouro < preco ? `Not enough gold: another one costs ${preco}g` : ''
  if (trava) return som.erro(), avisar(trava)
  segura(molde, preco)
}
function cancelaArrasto() {
  if (laco) return (laco = undefined), true
  if (!arrasto) return false
  if (arrasto.novo !== undefined) { const { i, sai } = arrasto; arrasto = undefined; tiraNova(i); if (sai) modoArrumar(false); avisar('Cancelled.'); return true }
  leva(0, 0)
  arrasto = undefined
  avisar('Cancelled.')
  return true
}
/** Liga ou desliga o modo arrumar; `peca` já entra selecionada (a recém-comprada). */
function modoArrumar(liga: boolean, peca?: number) {
  if (!liga) solta(), soltaAjudante()
  teclas.clear()
  if (liga) colocando = undefined
  arrumando = liga
  avisar(peca !== undefined ? 'Drag it or use the arrows/WASD, then Space to place.' : arrumando ? 'Drag a piece to move it. Drag over the floor to select several.' : DE_VOLTA)
  escolhe(peca)
  if (!arrumando) refazLugares()
  if (!arrumando) refazRotas()
}
/** Móveis mudaram: quem está andando refaz o caminho. */
function refazRotas() { for (const a of [...clientes, henridu]) if (a.rota.length) a.rota = rota([a.x, a.y], a.rota.at(-1)!, (a as { reto?: boolean }).reto) }
/** Done com a peça comprada ainda vermelha (não cabe ali): não joga a compra fora, avisa e continua segurando. */
const novaSemLugar = () => arrasto?.novo !== undefined && !cabe(arrasto.i, [s.pecas[arrasto.i].x, s.pecas[arrasto.i].y])
const terminaArrumar = () => (novaSemLugar() ? (som.erro(), avisar(`${porQueNao(arrasto!.i, [s.pecas[arrasto!.i].x, s.pecas[arrasto!.i].y])}: click a free spot, or Esc to cancel`)) : modoArrumar(false))
$('arrumar').addEventListener('click', () => (vendendo && modoVender(false), zonando && modoZona(false), portando && modoPortas(false), murando && modoParedes(false), arrumando ? terminaArrumar() : modoArrumar(true)))

// ---------------------------------------------------------------- vender e virar a peça escolhida
let escolhida: number | undefined
const consertoDe = (p: Peca) => precoConserto(p.pago ?? MOVEIS.find((m) => m.tipo === p.tipo)?.base ?? 20)
const reembolso = (p: Peca) => Math.floor((p.pago ?? MOVEIS.find((m) => m.tipo === p.tipo)?.base ?? DECOR.find((d) => d.k === p.k)?.preco ?? 0) / 2)
function escolhe(i: number | undefined) {
  escolhida = i
  grupo = []
  laco = undefined
  botoes()
}
let vagasNova = 0 // lugares de cadeira livres, contados ao pegar uma cadeira nova
/** Botões do rodapé conforme o momento. Peça nova no cursor: Fill, Flip e Cancel. Arrumando: Flip e Sell da peça escolhida, e Done. Vendendo ou trocando zona: só Done. Fora disso: Sell, Arrange e Zone. */
const DE_VOLTA = 'Back to work!' // aviso ao sair de qualquer modo
function botoes() {
  const preco = arrasto?.novo, nova = preco !== undefined
  $('selecao').hidden = escolhida === undefined
  $('encher').hidden = !nova || !vagasNova
  if (nova) $('encher').textContent = `Fill all tables · ${vagasNova * preco}g`, $('encher').title = `Buy ${vagasNova} chairs, one for every free spot around your tables (${preco}g each)`
  if (escolhida !== undefined) $('vender').textContent = nova ? 'Cancel' : `Sell +${reembolso(s.pecas[escolhida])}g`
  // os três modos se comportam igual: o ligado vira Done na cor dele e os outros dois somem até sair
  for (const [id, nome, ligado] of [['vendermodo', 'Sell', vendendo], ['arrumar', 'Arrange', arrumando], ['zonas', 'Zone', zonando], ['portas', 'Doors', portando]] as const) {
    if (id === 'portas') ($(id).lastElementChild as HTMLElement).hidden = !ligado
    else $(id).lastElementChild!.textContent = ligado ? 'Done' : nome
    $(id).setAttribute('aria-pressed', String(ligado))
    $(id).hidden = !ligado && (vendendo || arrumando || zonando || portando || murando || (id === 'zonas' && !zonas().length) || (id === 'portas' && diaAberto() < ENTRADA_DESDE))
  }
  $('paredes').setAttribute('aria-pressed', String(murando))
  ;($('paredes').lastElementChild as HTMLElement).hidden = !murando
  $('paredes').hidden = !murando && (vendendo || arrumando || zonando || portando || nova || diaAberto() < ENTRADA_DESDE)
  if (nova) $('arrumar').hidden = true // o clique no salão é que confirma o lugar
}
/** Compra uma cadeira para cada lugar livre em volta das mesas, até acabar o ouro. */
$('encher').addEventListener('click', () => {
  if (arrasto?.novo === undefined) return
  const { i, novo: preco, sai } = arrasto
  arrasto = undefined
  tiraNova(i) // a do cursor não foi paga: sai da frente
  const vagas = lugaresDeCadeira(), postas = vagas.slice(0, Math.floor(s.ouro / preco))
  for (const [x, y] of postas) {
    s.pecas.push({ tipo: 'cadeira', x, y, pago: preco })
    vivo.push(novoVivo())
    s.ouro -= preco
    explode(x, y, 6, POEIRA, 20)
  }
  if (postas.length) fez('compra', s.pecas.slice(-postas.length))
  if (sai) modoArrumar(false)
  if (!postas.length) return som.erro(), avisar(vagas.length ? 'Not enough gold' : 'Every table is already full')
  som.moeda()
  avisar(`${postas.length} chair${postas.length > 1 ? 's' : ''} placed for ${postas.length * preco}g${postas.length < vagas.length ? `: no gold for the other ${vagas.length - postas.length}` : '!'}`)
})
$('girar').addEventListener('click', () => {
  const i = escolhida
  if (i === undefined) return
  if (presa(i)) return som.erro(), avisar('It is in use: empty it first')
  const p = s.pecas[i]
  p.espelho = !p.espelho
  if (!cabe(i, [p.x, p.y])) return (p.espelho = !p.espelho), som.erro(), avisar("No room to flip it there")
  if (arrasto?.novo === undefined) fez('lugar', [p], [[p.x, p.y, !p.espelho]])
  som.poe()
})
/** Botão Sell do rodapé: o próximo clique numa peça vende por metade do que ela custou. */
let vendendo = false
function modoVender(liga: boolean) {
  if (liga && arrumando) cancelaArrasto(), arrumando && modoArrumar(false) // peça ainda na mão: desiste dela antes de vender
  if (liga && zonando) modoZona(false)
  if (liga && portando) modoPortas(false)
  if (liga && murando) modoParedes(false)
  if (liga) colocando = undefined
  vendendo = liga
  botoes()
  if (liga) avisar('Click a piece to sell it for half its price. Done or Esc to leave.')
}
/** Sai do modo vender ou zona pelo botão, Enter ou Esc. */
const saiDoModo = () => (modoVender(false), modoZona(false), modoPortas(false), modoParedes(false), avisar(DE_VOLTA))
$('vendermodo').addEventListener('click', () => (vendendo ? saiDoModo() : modoVender(true)))
// ---------------------------------------------------------------- modo Doors: mudar portas de lugar e abrir novas
type Porta = { tipo: 'rua'; i: number } | { tipo: 'fundos'; i: number } | { tipo: 'sala'; c: Comodo; i: number } | { tipo: 'lado'; i: number } | { tipo: 'fora'; i: number }
/** Onde a porta vai: a primeira linha (rua e fundos) ou a primeira coluna (sala). */
let portando = false, puxaPorta: { porta: Porta; de: Ponto; em?: number; parede?: { lado: Lado; b: number }; vira?: { w: Vago; nao?: string; caixa: Caixa }; mexeu: boolean } | undefined
function modoPortas(liga: boolean) {
  if (liga && arrumando) cancelaArrasto(), arrumando && modoArrumar(false)
  if (liga && vendendo) modoVender(false)
  if (liga && zonando) modoZona(false)
  if (liga && murando) modoParedes(false)
  if (liga) colocando = undefined
  portando = liga
  lugares = undefined
  puxaPorta = undefined
  botoes()
  if (liga) avisar('Drag a door to move it, for free. Click a wall to open a new one, or a door for its options. Press the button again or Esc to leave.')
}
$('portas').addEventListener('click', () => (portando ? saiDoModo() : modoPortas(true)))
/** As salas com porta para dentro: as do outro lado da rua têm a delas fixa na calçada. */
const salasComPorta = () => salas.filter((c) => c.lado !== 'oeste' && c.uso !== 'principal')
const posicaoDe = (p: Porta) => (p.tipo === 'fora' ? (foraAtivas[p.i].v ? foraAtivas[p.i].y : foraAtivas[p.i].x) : p.tipo === 'lado' ? laterais[p.i].y : p.tipo === 'rua' ? portasRua()[p.i].y : p.tipo === 'fundos' ? s.portasFundos[p.i] : colunasDe(p.c.sala)[p.i])
/** A faixa de parede onde ficam as portas de uma sala: a que ela divide com a taverna ou com a sala da frente. */
const paredeDaSala = ({ lado, chao: [x0, y0, x1, y1] }: Comodo): Caixa => (emCima(lado) ? [x0, y1, x1, y1 + 16] : [x0, y0 - 16, x1, y0])
function caixaPorta(p: Porta, em = posicaoDe(p), parede?: { lado: Lado; b: number }): Caixa {
  if (p.tipo === 'fora') return vaoDeFora(naLinha(foraAtivas[p.i], em))
  if (p.tipo === 'lado') return vaoLateral({ ...laterais[p.i], ...parede, y: em })
  if (p.tipo === 'rua') return [160, em * 16, 176, (em + portasRua()[p.i].n) * 16]
  if (p.tipo === 'fundos') return [464, em * 16, 480, em * 16 + 32]
  const [, y0, , y1] = paredeDaSala(p.c)
  return [em * 16, y0, em * 16 + 32, y1]
}
const todasAsPortas = (): Porta[] => [
  ...portasRua().map((_, i): Porta => ({ tipo: 'rua', i })),
  ...(temFundos() ? s.portasFundos.map((_, i): Porta => ({ tipo: 'fundos', i })) : []),
  ...salasComPorta().flatMap((c) => vaosDe(c.sala).map((_, i): Porta => ({ tipo: 'sala', c, i }))),
  ...laterais.map((_, i): Porta => ({ tipo: 'lado', i })),
  ...foraAtivas.map((_, i): Porta => ({ tipo: 'fora', i })),
]
/** A porta de fora levada ao longo da parede dela. */
const naLinha = <T extends PortaFora>(p: T, em: number): T => (p.v ? { ...p, y: em } : { ...p, x: em })
/** A porta de fora que começaria na parede clicada. */
function paredeDeForaEm([x, y]: Ponto): PortaFora | undefined {
  const i = Math.floor(x / 16), j = Math.floor(y / 16), perto: PortaFora[] = [
    { x: Math.round(x / 16) - 1, y: j, v: false }, { x: Math.round(x / 16) - 1, y: j - 1, v: false }, { x: i, y: Math.round(y / 16) - 1, v: true },
  ]
  return perto.find((p) => { const d = grossura(p); return !!d && dentro([x, y], vaoDeFora({ ...p, d })) })
}
/** As paredes entre duas salas vizinhas em que se anda, com as linhas de chão onde uma porta pode começar. */
const paredesLaterais = () => (['cima2', 'baixo2', 'cima', 'baixo'] as const).flatMap((lado) => [1, 2].filter((b) => divide(lado, b)).map((b) => { const [, y0, , y1] = salaDoLote(lado, b)!.chao; return { lado, b, x: SLOTS[b] * 16, y0, y1 } }))
const paredeLateralEm = ([x, y]: Ponto) => paredesLaterais().find((w) => x >= w.x - 6 && x <= w.x + 22 && y >= w.y0 && y < w.y1)
const portaEm = (p: Ponto) => todasAsPortas().find((porta) => { const [x0, y0, x1, y1] = caixaPorta(porta); return dentro(p, [x0 - 4, y0, x1 + 4, y1]) })
/** A parede clicada, e onde a porta nova começaria nela. */
function paredeEm([x, y]: Ponto): { tipo: 'rua'; em: number } | { tipo: 'fundos'; em: number } | { tipo: 'sala'; em: number; c: Comodo } | { tipo: 'lado'; em: number; lado: Lado; b: number } | ({ tipo: 'fora'; em: number } & PortaFora) | undefined {
  const linha = Math.max(2, Math.min(10, Math.round(y / 16) - 1)), lateral = paredeLateralEm([x, y]), deFora = paredeDeForaEm([x, y])
  if (lateral) return { tipo: 'lado', lado: lateral.lado, b: lateral.b, em: Math.max(lateral.y0 / 16, Math.min(lateral.y1 / 16 - 2, Math.round(y / 16) - 1)) }
  if (deFora) return { tipo: 'fora', ...deFora, em: deFora.v ? deFora.y : deFora.x }
  const sala = salasComPorta().find((c) => dentro([x, y], paredeDaSala(c)))
  if (sala) return { tipo: 'sala', c: sala, em: Math.round(x / 16) - 1 }
  if (y < 32 || y > 192) return
  if (x >= 152 && x <= 184) return { tipo: 'rua', em: linha }
  if (temFundos() && x >= 456 && x <= 488) return { tipo: 'fundos', em: linha }
}
const MOVEL_NA_FRENTE = 'Move or sell the furniture in the way first'
const semMovel = (areas: Caixa[]) => (s.pecas.some((p, i) => p.tipo !== 'tapete' && p.k !== 'vaga' && areas.some((a) => cruza(caixaDe(i), a))) ? MOVEL_NA_FRENTE : undefined)
const LOCKED = 'It would open onto a locked area: unlock it first'
/** Por que não cabe uma porta na linha ou coluna `em`. `i`: a que está sendo movida (-1: uma nova). `n`: a altura, na rua. */
function porQueNaoPorta(alvo: { tipo: Porta['tipo']; c?: Comodo; lado?: Lado; b?: number }, em: number, i = -1, n = 2): string | undefined {
  if (alvo.tipo === 'fora') {
    const de = i < 0 ? undefined : foraAtivas[i], p = naLinha(de ?? (alvo as unknown as PortaFora), em)
    // a própria porta não conta como parede ocupada: sai do mapa enquanto se confere o lugar novo
    const todas = foraAtivas
    foraAtivas = todas.filter((o) => o !== de)
    const d = grossura(p)
    foraAtivas = todas
    if (!d) return 'A door needs a free stretch of outer wall with open floor behind it'
    return semMovel(frentesDeFora({ ...p, d }))
  }
  if (alvo.tipo === 'lado') {
    const { lado, b } = alvo as { lado: Lado; b: number }, w = paredesLaterais().find((w) => w.lado === lado && w.b === b)
    if (!w || em * 16 < w.y0 || (em + 2) * 16 > w.y1) return 'A side door goes on the wall between two rooms'
    if (laterais.some((p, k) => k !== i && p.lado === lado && p.b === b && Math.abs(p.y - em) < 3)) return 'Doors need a bit of wall between them'
    if (derrubada(SLOTS[b], em) || derrubada(SLOTS[b], em + 1)) return 'Build that wall back first (Walls)'
    return semMovel(frentesLaterais({ lado, b, y: em }))
  }
  const linha = alvo.c ? Math.floor(paredeDaSala(alvo.c)[1] / 16) : 0
  if (Array.from({ length: n }, (_, k) => em + k).some((v) => alvo.tipo === 'sala' ? derrubada(v, linha) : derrubada(alvo.tipo === 'rua' ? 10 : 29, v))) return 'Build that wall back first (Walls)'
  if (alvo.tipo === 'rua') {
    if (!cabePorta(em, n, portasRua().filter((_, k) => k !== i))) return 'Doors need a bit of wall between them'
    if (![em, em + n - 1].every((y) => aberta(184, y * 16 + 8))) return LOCKED
    return semMovel([[176, em * 16 - 4, 204, (em + n) * 16 + 4]])
  }
  if (alvo.tipo === 'fundos') {
    if (!cabePorta(em, 2, s.portasFundos.filter((_, k) => k !== i).map((y) => ({ y, n: 2 })))) return 'Doors need a bit of wall between them'
    if (![em, em + 1].every((y) => aberta(456, y * 16 + 8))) return LOCKED
    return semMovel([[436, em * 16 - 4, 464, em * 16 + 36]])
  }
  const c = alvo.c!, lote = loteDaPorta(em), tras = c.lado in FRENTE
  const na = tras ? daFrente(c.lado, lote) : undefined // a sala da frente, por onde a de trás entra
  if (!cabeNaSala(em, c.sala.slots) || (tras ? !na || !cabeNaSala(em, na.sala.slots) : em < 11 || em > 27)) return tras ? 'A door needs a clear stretch of wall, with one room in front' : 'A door needs a clear stretch of wall, facing the tavern'
  if (vaosDe(c.sala).some((x, k) => k !== i && Math.abs(x - em) < 3)) return 'Doors need a bit of wall between them'
  const [, y0, , y1] = paredeDaSala(c), x = em * 16, fora: Caixa = emCima(c.lado) ? [x, y1, x + 32, y1 + 12] : [x, y0 - 12, x + 32, y0], dela: Caixa = emCima(c.lado) ? [x, y0 - 12, x + 32, y0] : [x, y1, x + 32, y1 + 12]
  if (tras ? (i >= 0 || !vaosDe(c.sala).length) && !passaPor(na!.uso, c.uso) : ![8, 24].every((dx) => aberta(x + dx, emCima(c.lado) ? 40 : 186))) return tras ? 'No way through the room in front there' : LOCKED
  return semMovel([fora, dela])
}
const portasRuaAMais = () => Math.max(0, portasRua().length - ENTRADAS[s.entrada].portas.length)
/** Depois de mexer nas portas: redesenha, tira quem ficou dentro da parede e todos refazem o caminho. */
function aplicaPortas() {
  pintaFundo()
  const semRua = isolado([56, 2]) // nenhuma porta liga o salão à rua: os clientes vão todos embora, menos quem está no quarto
  for (const c of [...clientes]) { // e também quem estava onde a última porta fechou
    if (c.estado === 'quarto' || (!semRua && !isolado([c.x, c.y]))) continue
    if (c.cadeira >= 0 && vivo[c.cadeira]?.cliente === c) vivo[c.cadeira].cliente = undefined
    explode(c.x, c.y, 6, POEIRA, 20), clientes.splice(clientes.indexOf(c), 1)
  }
  for (const a of [henridu, ...ajudantes]) if (isolado([a.x, a.y])) explode(a.x, a.y, 6, POEIRA, 20), ([a.x, a.y] = inicioAjudante()), (a.rota = []) // a equipe volta para o salão
  for (const a of [henridu, ...ajudantes, ...clientes]) {
    if (a.x >= 156 && a.x < 180 && a.y > 32 && a.y < 192 && tile(10, Math.floor(a.y / 16)) === '#') a.x = 184
    if (a.x >= 460 && a.x < 484 && a.y > 32 && a.y < 192 && tile(29, Math.floor(a.y / 16)) === '#') a.x = 456
    if (!salaoEm(a.x, a.y) && a.y < 0 || a.y > MH) { const k = [1, 2].find((b) => Math.abs(a.x - SLOTS[b] * 16 - 8) < 9); if (k && tile(SLOTS[k], Math.floor(a.y / 16)) === '#') a.x = SLOTS[k] * 16 - 8 } // ficou onde a porta de lado fechou
    if (!salaoEm(a.x, a.y) && tile(Math.floor(a.x / 16), Math.floor(a.y / 16)) === '#') [a.x, a.y] = inicioAjudante() // ficou dentro de uma parede que fechou
    if (a.rota.length) a.rota = rota([a.x, a.y], a.rota.at(-1)!, (a as { reto?: boolean }).reto)
  }
}
/** Troca as portas da rua, em ordem de cima para baixo. */
const poeRua = (portas: PortaRua[]) => ((s.semRua = !portas.length), (s.portasRua = [...portas].sort((a, b) => a.y - b.y)))
/** Troca as portas de uma sala; `vaos` são as colunas. */
function poeVaos(c: Comodo, vaos: number[], extras = c.sala.extras ?? 0) {
  if (vaos.length) delete c.sala.fechada, Object.assign(c.sala, { vaos, portas: vaos.map(loteDaPorta), extras })
  else Object.assign(c.sala, { fechada: true, extras }) // sem porta nenhuma: a última fica guardada
}
function movePorta(p: Porta, em: number, parede?: { lado: Lado; b: number }) {
  if (p.tipo === 'fora') { const de = foraAtivas[p.i]; s.portasFora = s.portasFora.map((o) => (o.x === de.x && o.y === de.y && o.v === de.v ? naLinha(o, em) : o)) }
  else if (p.tipo === 'lado') { const de = laterais[p.i]; s.passagens = s.passagens.map((o) => (o === de ? { ...de, ...parede, y: em } : o)) }
  else if (p.tipo === 'rua') poeRua(portasRua().map((o, i) => (i === p.i ? { ...o, y: em } : o)))
  else if (p.tipo === 'fundos') s.portasFundos = s.portasFundos.map((y, i) => (i === p.i ? em : y))
  else poeVaos(p.c, colunasDe(p.c.sala).map((x, i) => (i === p.i ? em : x)))
  aplicaPortas()
  som.poe()
}
function puxaPortaPara([x, y]: Ponto) {
  const a = puxaPorta!, p = a.porta
  if (Math.hypot(x - a.de[0], y - a.de[1]) > 6) a.mexeu = true
  if (!a.mexeu) return
  const w = paredeEm([x, y])
  if (w && outraParede(p, w)) { // por cima de outra parede: a porta vira para caber nela
    const caixa = caixaVaga(w)
    if (a.vira?.caixa.join() !== caixa.join()) a.vira = { w, caixa }, (a.vira.nao = viraPorta(p, w, false))
    return
  }
  a.vira = undefined
  a.em = posicaoDe(p) + Math.round((p.tipo === 'sala' ? x - a.de[0] : y - a.de[1]) / 16)
  if (p.tipo === 'fora') a.em = posicaoDe(p) + Math.round((foraAtivas[p.i].v ? y - a.de[1] : x - a.de[0]) / 16)
  if (p.tipo !== 'lado') return
  const lateral = paredeLateralEm([x, y]) // a porta de lado pode ir para outra parede entre salas
  a.parede = lateral && { lado: lateral.lado, b: lateral.b }
  if (lateral) a.em = Math.max(lateral.y0 / 16, Math.min(lateral.y1 / 16 - 2, Math.round(y / 16) - 1))
}
function soltaPorta() {
  const { porta, em, parede, vira, mexeu } = puxaPorta!
  puxaPorta = undefined
  if (!mexeu) return opcoesPorta(porta)
  if (vira) { const nao = viraPorta(porta, vira.w, true); return nao ? (som.erro(), avisar(nao)) : undefined }
  if (em === undefined || mesmoLugar(porta, em, parede)) return
  const nao = naoVai(porta, em, parede)
  if (nao) return som.erro(), avisar(nao)
  movePorta(porta, em, parede)
}
const mesmoLugar = (p: Porta, em: number, parede?: { lado: Lado; b: number }) => em === posicaoDe(p) && (!parede || p.tipo !== 'lado' || (parede.lado === laterais[p.i].lado && parede.b === laterais[p.i].b))
/** Por que a porta puxada não pode cair ali. */
const naoVai = (p: Porta, em: number, parede?: { lado: Lado; b: number }) => porQueNaoPorta(p.tipo === 'lado' ? { ...laterais[p.i], ...parede, tipo: 'lado' } : p, em, p.i, p.tipo === 'rua' ? portasRua()[p.i].n : 2)
const PAPEL: Record<PortaRua['modo'], [string, string]> = { both: ['In and out', 'Anyone passes, whichever way'], in: ['Way in only', 'People only come in through it'], out: ['Way out only', 'People only leave through it'] }
/** Toda porta pode sair: quanto ela devolve (só as abertas a mais; as que vieram com a casa ou com a sala, nada) e como tirar. */
function fechavel(p: Porta): { preco: number; tira: () => void } {
  if (p.tipo === 'rua') {
    const portas = portasRua()
    return { preco: portasRuaAMais() && portas[p.i].n === 2 ? PRECO_PORTA_RUA : 0, tira: () => poeRua(portas.filter((_, i) => i !== p.i)) }
  }
  if (p.tipo === 'fundos') return { preco: s.portasFundos.length > 1 ? PRECO_PORTA : 0, tira: () => (s.portasFundos = s.portasFundos.filter((_, i) => i !== p.i)) }
  if (p.tipo === 'fora') { const de = foraAtivas[p.i]; return { preco: PRECO_PORTA, tira: () => (s.portasFora = s.portasFora.filter((o) => !(o.x === de.x && o.y === de.y && o.v === de.v))) } }
  if (p.tipo === 'lado') { const de = laterais[p.i]; return { preco: PRECO_PORTA, tira: () => (s.passagens = s.passagens.filter((o) => o !== de)) } }
  const extras = p.c.sala.extras ?? 0
  return { preco: extras ? PRECO_PORTA : 0, tira: () => poeVaos(p.c, vaosDe(p.c.sala).filter((_, i) => i !== p.i), Math.max(0, extras - 1)) }
}
const precoDaPorta = (tipo: Porta['tipo']) => (tipo === 'rua' ? PRECO_PORTA_RUA : PRECO_PORTA)
/** Abre a porta nova na parede `w`. */
function poePorta(w: Vago) {
  if (w.tipo === 'rua') poeRua([...portasRua(), { y: w.em, n: 2, modo: 'both' }])
  else if (w.tipo === 'fundos') s.portasFundos = [...s.portasFundos, w.em]
  else if (w.tipo === 'fora') s.portasFora = [...s.portasFora, { x: w.x, y: w.y, v: w.v }]
  else if (w.tipo === 'lado') s.passagens = [...s.passagens, { lado: w.lado, b: w.b, y: w.em }]
  else { const c = salas.find((o) => o.lado === w.c.lado && o.sala.slots.join() === w.c.sala.slots.join())!; poeVaos(c, [...vaosDe(c.sala), w.em], (c.sala.extras ?? 0) + 1) }
}
/** É outra parede, e não a mesma em que a porta já corre? */
function outraParede(p: Porta, w: Vago) {
  if (p.tipo === 'fora') { const de = foraAtivas[p.i]; return !(w.tipo === 'fora' && w.v === de.v && (de.v ? w.x === de.x : w.y === de.y)) }
  if (p.tipo === 'sala') return !(w.tipo === 'sala' && w.c.lado === p.c.lado && w.c.sala === p.c.sala)
  return w.tipo !== p.tipo // entre salas, a porta de lado já anda de parede em parede
}
function caixaVaga(w: Vago): Caixa {
  if (w.tipo === 'fora') return vaoDeFora({ ...w, d: grossura(w) ?? 1 })
  if (w.tipo === 'lado') return vaoLateral({ lado: w.lado, b: w.b, y: w.em })
  if (w.tipo === 'sala') { const [, y0, , y1] = paredeDaSala(w.c); return [w.em * 16, y0, w.em * 16 + 32, y1] }
  const x = w.tipo === 'rua' ? 160 : 464
  return [x, w.em * 16, x + 16, w.em * 16 + 32]
}
/** Tira a porta `p` e experimenta abrir em `w`. Sem `fica`, tudo volta ao que era. Devolve por que não dá. */
function viraPorta(p: Porta, w: Vago, fica: boolean): string | undefined {
  const f = fechavel(p)
  const custo = precoDaPorta(w.tipo) - f.preco
  if (s.ouro < custo) return `Not enough gold: moving it there costs ${custo}g`
  const antes = structuredClone({ semRua: s.semRua, portasRua: s.portasRua, portasFundos: s.portasFundos, passagens: s.passagens, portasFora: s.portasFora, anexos: s.anexos })
  f.tira()
  refazMapa()
  const alvo = w.tipo === 'sala' ? { ...w, c: salas.find((o) => o.lado === w.c.lado && o.sala.slots.join() === w.c.sala.slots.join())! } : w
  const nao = porQueNaoPorta(alvo, alvo.em)
  if (nao || !fica) Object.assign(s, antes), refazMapa()
  else poePorta(alvo), (s.ouro -= custo), aplicaPortas(), som.poe()
  return nao
}
/** O painel de uma porta: na da rua, o sentido; nas abertas a mais, fechar e receber o que custou. */
function opcoesPorta(p: Porta) {
  const botao = (a: string, nome: string, desc: string, preco = '', trava = false) => `<button class="btn produto" data-a="${a}" ${trava ? 'disabled' : ''}><span class="produto-info"><b>${nome}</b><span class="muted">${desc}</span></span><span class="produto-preco">${preco}</span></button>`
  const acoes: Record<string, () => void> = {}, botoesDele: string[] = []
  const fecha = (preco: number, tira: () => void) => {
    botoesDele.push(botao('fecha', 'Wall it up', preco ? 'Close this door and get its price back' : 'Close this door: it came with the place, so no gold back', preco ? `+${preco}g` : ''))
    acoes.fecha = () => (tira(), (s.ouro += preco), (modal.hidden = true), aplicaPortas(), som.moeda())
  }
  if (p.tipo === 'rua') {
    const portas = portasRua(), outras = portas.filter((_, i) => i !== p.i), serve = (l: PortaRua[]) => l.some((o) => o.modo !== 'out') && l.some((o) => o.modo !== 'in')
    for (const modo of ['both', 'in', 'out'] as const) {
      const [nome, desc] = PAPEL[modo], nova = portas.map((o, i) => (i === p.i ? { ...o, modo } : o)), atual = portas[p.i].modo === modo
      botoesDele.push(botao(modo, nome, serve(nova) ? desc : 'Another door must take the other way', atual ? 'Now' : '', atual || !serve(nova)))
      acoes[modo] = () => (poeRua(nova), (modal.hidden = true), aplicaPortas(), som.poe())
    }
  }
  const f = fechavel(p)
  fecha(f.preco, f.tira)
  abrir(`<h2 class="painel-titulo">${p.tipo === 'rua' ? 'Street door' : p.tipo === 'fundos' ? 'Back door' : p.tipo === 'lado' ? 'Door between rooms' : p.tipo === 'fora' ? chaoDosDoisLados(foraAtivas[p.i]) ? 'Inner door' : 'Outside door' : `${nomeSala(p.c)} door`}</h2><p class="muted small">Drag a door along its wall to move it.</p><div class="lista uma-coluna">${botoesDele.join('')}</div>`, acoes)
}
/** Clique numa parede sem porta: oferece abrir uma ali. */
function cliqueParede(ponto: Ponto) {
  const w = lugaresDePorta().find((l) => Math.abs(ponto[0] - l.x) <= 8 && Math.abs(ponto[1] - l.y) <= 8)?.w ?? paredeEm(ponto)
  if (!w) return avisar('Drag a door to move it, or click a wall to open a new one.')
  const nao = porQueNaoPorta(w, w.em)
  if (nao) return som.erro(), avisar(nao)
  const preco = w.tipo === 'rua' ? PRECO_PORTA_RUA : PRECO_PORTA
  abrir(`<h2 class="painel-titulo">New door</h2><p>${w.tipo === 'rua' ? 'Another way in and out from the street. People take whichever door is closest.' : w.tipo === 'fundos' ? 'Another way between the tavern and the back.' : w.tipo === 'lado' ? 'A way straight from one room to the next.' : w.tipo === 'fora' ? 'Another way in and out: people walk around the outside to use it when it is shorter.' : 'Another way into this room.'}</p>
    <div class="linha"><button class="btn btn-gold" data-a="abre" ${s.ouro < preco ? 'disabled' : ''}>Open it · ${preco}g</button></div>`, {
    abre: () => {
      if (s.ouro < preco) return som.erro()
      s.ouro -= preco
      poePorta(w)
      modal.hidden = true
      aplicaPortas()
      som.fanfarra()
      avisar('New door open!')
    },
  })
}
type Vago = NonNullable<ReturnType<typeof paredeEm>>
/** Um lugar por trecho de parede onde dá para abrir uma porta agora: é onde vai o ícone. */
/** O + aparece mesmo com móvel na frente: o clique diz o que tirar. */
const cabeOuTemMovel = (alvo: Parameters<typeof porQueNaoPorta>[0], em: number) => [undefined, MOVEL_NA_FRENTE].includes(porQueNaoPorta(alvo, em))
const chaoDosDoisLados = ({ x, y, v, d }: PortaFora & { d: number }) => (v ? [[x - 1, y], [x + 1, y]] : [[x, y - 1], [x, y + d]]).every(([i, j]) => tile(i, j) === 'w')
function lugaresDeFora() {
  const achados: { w: Vago; x: number; y: number }[] = [], entreSalas = paredesLaterais() // essas têm a porta de lado
  for (const v of [false, true]) for (let linha = v ? -10 : -16; linha < (v ? 40 : 28); linha++) for (let em = v ? -16 : -10, proximo = em; em < (v ? 28 : 40); em++) {
    const p = v ? { x: linha, y: em, v } : { x: em, y: linha, v }
    if (em < proximo) continue
    const d = grossura(p)
    if (!d || !cabeOuTemMovel({ tipo: 'fora', ...p }, em) || (v && entreSalas.some((w) => w.x === p.x * 16 && p.y * 16 >= w.y0 && p.y * 16 < w.y1))) continue
    const [x0, y0, x1, y1] = vaoDeFora({ ...p, d })
    achados.push({ w: { tipo: 'fora', ...p, em }, x: (x0 + x1) / 2, y: (y0 + y1) / 2 })
    proximo = em + 3
  }
  return achados
}
function lugaresDePorta(): { w: Vago; x: number; y: number }[] {
  return (lugares ??= procuraLugares())
}
function procuraLugares(): { w: Vago; x: number; y: number }[] {
  const varre = (de: number, ate: number, w: (em: number) => Vago, ponto: (em: number) => Ponto) => {
    const achados: { w: Vago; x: number; y: number }[] = []
    for (let em = de, proximo = de; em <= ate; em++) {
      const alvo = w(em)
      if (em < proximo || !cabeOuTemMovel(alvo, em)) continue
      const [x, y] = ponto(em)
      achados.push({ w: alvo, x, y })
      proximo = em + 3
    }
    return achados
  }
  return [
    ...varre(2, 10, (em) => ({ tipo: 'rua', em }), (em) => [168, em * 16 + 16]),
    ...(temFundos() ? varre(2, 10, (em) => ({ tipo: 'fundos', em }), (em) => [472, em * 16 + 16]) : []),
    ...salasComPorta().flatMap((c) => { const [, y0, , y1] = paredeDaSala(c); return varre(c.chao[0] / 16, c.chao[2] / 16 - 2, (em) => ({ tipo: 'sala', c, em }), (em) => [em * 16 + 16, (y0 + y1) / 2]) }),
    ...lugaresDeFora(),
    ...paredesLaterais().flatMap(({ lado, b, x, y0, y1 }) => varre(y0 / 16, y1 / 16 - 2, (em) => ({ tipo: 'lado', lado, b, em }), (em) => [x + 8, em * 16 + 16])),
  ]
}
/** Contorno em cada porta; a que está sendo puxada aparece onde vai cair, verde se cabe. */
function desenhaPortas() {
  const COR = '#e7bd99', contorna = (cor: string, [x0, y0, x1, y1]: Caixa) => ((ctx.strokeStyle = cor), ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0 - 1, y1 - y0 - 1), (ctx.fillStyle = cor + '30'), ctx.fillRect(x0 + 1, y0 + 1, x1 - x0 - 2, y1 - y0 - 2))
  ctx.lineWidth = 1
  for (const p of todasAsPortas()) contorna(COR, caixaPorta(p))
  if (!puxaPorta?.mexeu) for (const { x, y } of lugaresDePorta()) { // plaquinha com um + onde cabe uma porta nova
    const sob = !!ultimoPonto && Math.abs(ultimoPonto[0] - x) <= 8 && Math.abs(ultimoPonto[1] - y) <= 8
    rect('#2c1e1b', x - 6, y - 6, 13, 13), rect(sob ? '#a8b46a' : COR, x - 5, y - 5, 11, 11)
    rect('#2c1e1b', x, y - 3, 1, 7), rect('#2c1e1b', x - 3, y, 7, 1)
  }
  if (puxaPorta?.vira) contorna(puxaPorta.vira.nao ? '#db6b54' : '#a8b46a', puxaPorta.vira.caixa)
  else if (puxaPorta?.em !== undefined) {
    const { porta, em, parede } = puxaPorta, nao = !mesmoLugar(porta, em, parede) && naoVai(porta, em, parede)
    contorna(nao ? '#db6b54' : '#a8b46a', caixaPorta(porta, em, parede))
  }
  tituloDoModo('Doors: drag to move, click a wall to add', COR)
}

// ---------------------------------------------------------------- modo Walls: a taverna como grade de paredes
let murando = false
function modoParedes(liga: boolean) {
  if (liga && arrumando) cancelaArrasto(), arrumando && modoArrumar(false)
  if (liga && vendendo) modoVender(false)
  if (liga && zonando) modoZona(false)
  if (liga && portando) modoPortas(false)
  if (liga) colocando = undefined
  murando = liga
  botoes()
  if (liga) avisar(`Click a wall to knock it all down, or a dashed line to build one (${PRECO_PAREDE}g a tile). Press the button again or Esc to leave.`)
}
$('paredes').addEventListener('click', () => (murando ? saiDoModo() : modoParedes(true)))
type Tile = [number, number]
/** A parede inteira sob o ponteiro, com 3 px de folga. */
function paredeSob([px, py]: Ponto): Trecho | undefined {
  const { paredes } = paredesDoMapa()
  for (const [dx, dy] of [[0, 0], [-3, 0], [3, 0], [0, -3], [0, 3]]) {
    const x = Math.floor((px + dx) / 16), y = Math.floor((py + dy) / 16), achou = paredes.find((p) => p.tiles.some(([a, b]) => a === x && b === y))
    if (achou) return achou
  }
}
const rectDe = ([x, y]: Tile): Caixa => [x * 16, y * 16, x * 16 + 16, y * 16 + 16]
function trancado([x, y]: Tile) { return areaEm(x * 16 + 8, y * 16 + 8) >= 0 && !aberta(x * 16 + 8, y * 16 + 8) }
/** Dá para andar neste tile? (para não fechar chão sem saída) */
function chaoDeObra(x: number, y: number) { return x >= -ESQ / 16 && x < LARGO / 16 && y >= -FORA / 16 && y < (ALTO - FORA) / 16 && ['w', 'p'].includes(tile(x, y)) && !trancado([x, y]) }
function porQueNaoParede(celula: Tile[]): string | undefined {
  if (celula.some(trancado)) return 'Unlock that area first'
  const perto = celula.map((t): Caixa => { const [x0, y0, x1, y1] = rectDe(t); return [x0 - 3, y0 - 3, x1 + 3, y1 + 9] }) // folga: quem usa o móvel fica um pouco à frente dele
  if (s.pecas.some((p, i) => !rasa(p) && perto.some((q) => cruza(peDaPeca(caixaDe(i)), q)))) return 'Move or sell the furniture in the way first'
  const portas = [...frentes(), ...frentesDosFundos(), ...salas.flatMap(frentesDaSala), ...foraAtivas.flatMap(frentesDeFora)]
  if (celula.some((t) => portas.some((f) => cruza(rectDe(t), f)))) return 'Too close to a door'
  if ([...sujeira, ...pegadas].some((m) => celula.some((t) => dentro(m, rectDe(t))))) return 'Clean the floor there first'
  if (isolaChao(chaoDeObra, [3, Math.floor(PORTA[1] / 16)], celula)) return 'That would seal part of the floor off: leave a way through'
}
/** O que o clique faz numa parede: derrubar ou erguer, e quanto de ouro sai (negativo: volta). */
function obraEm({ tiles, nova }: Trecho) {
  const derruba = tiles.some(([x, y]) => tile(x, y) === '#')
  return { derruba, custo: nova ? (derruba ? -1 : 1) * PRECO_PAREDE * tiles.length : 0 }
}
function cliqueObra(ponto: Ponto) {
  const parede = paredeSob(ponto)
  if (!parede) return avisar('Click a wall, or a dashed line to build one.')
  const { tiles, nova } = parede, { derruba, custo } = obraEm(parede)
  const nao = derruba ? (nova ? undefined : tiles.some(trancado) && 'Unlock that area first') : porQueNaoParede(tiles)
  if (nao) return som.erro(), avisar(nao)
  if (s.ouro < custo) return som.erro(), avisar(`Not enough gold: this wall costs ${custo}g`)
  s.ouro -= custo
  s.paredes = s.paredes.filter(([x, y]) => !tiles.some(([a, b]) => a === x && b === y))
  if (derruba !== nova) s.paredes.push(...tiles.map(([x, y]): Obra => [x, y, nova]))
  aplicaPortas()
  if (!derruba) for (const a of [henridu, ...ajudantes, ...clientes]) { // quem estava ali sai para o chão ao lado
    const x = Math.floor(a.x / 16), y = Math.floor(a.y / 16)
    if (!erguida(x, y)) continue
    const lado = [[x - 1, y], [x + 1, y], [x, y + 1], [x, y - 1], [x - 2, y], [x + 2, y], [x, y + 2], [x, y - 2]].find(([i, j]) => chaoDeObra(i, j))
    if (lado) [a.x, a.y] = [lado[0] * 16 + 8, lado[1] * 16 + 8], a.rota.length && (a.rota = rota([a.x, a.y], a.rota.at(-1)!, (a as { reto?: boolean }).reto))
  }
  som.poe()
  if (derruba) tiles.forEach(([x, y]) => explode(x * 16 + 8, y * 16 + 8, 4, POEIRA, 24))
}
/** Cada parede como uma peça só: cheia se está de pé, tracejada vermelha se caiu, um fio tracejado se dá para erguer. */
function desenhaParedes() {
  ctx.lineWidth = 1
  const contorno = (tiles: Ponto[], cor: string) => { // só as bordas de fora, sem riscar entre os tiles
    const tem = new Set(tiles.map((t) => t.join()))
    ctx.fillStyle = cor
    for (const [x, y] of tiles) {
      if (!tem.has(`${x},${y - 1}`)) ctx.fillRect(x * 16, y * 16, 16, 1)
      if (!tem.has(`${x},${y + 1}`)) ctx.fillRect(x * 16, y * 16 + 15, 16, 1)
      if (!tem.has(`${x - 1},${y}`)) ctx.fillRect(x * 16, y * 16, 1, 16)
      if (!tem.has(`${x + 1},${y}`)) ctx.fillRect(x * 16 + 15, y * 16, 1, 16)
    }
  }
  const pinta = (tiles: Ponto[], cor: string) => { ctx.fillStyle = cor; for (const [x, y] of tiles) ctx.fillRect(x * 16, y * 16, 16, 16) }
  const sob = ultimoPonto && paredeSob(ultimoPonto)
  for (const parede of paredesDoMapa().paredes) {
    const { tiles, nova } = parede
    if (tiles.some(([x, y]) => tile(x, y) === '#')) pinta(tiles, '#c49ad070'), contorno(tiles, '#ead6f0')
    else if (!nova) pinta(tiles, '#db6b5420'), contorno(tiles, '#db6b54')
    else { // o fio liga os dois pedaços por cima do vão: é uma parede só
      const xs = tiles.map(([x]) => x * 16 + 8), ys = tiles.map(([, y]) => y * 16 + 8)
      ctx.strokeStyle = '#c49ad0'
      ctx.setLineDash([3, 3])
      ctx.beginPath(), ctx.moveTo(Math.min(...xs), Math.min(...ys)), ctx.lineTo(Math.max(...xs), Math.max(...ys)), ctx.stroke()
      ctx.setLineDash([])
    }
  }
  if (sob) {
    const { derruba, custo } = obraEm(sob), nao = derruba ? !sob.nova && sob.tiles.some(trancado) : porQueNaoParede(sob.tiles) || s.ouro < custo, cor = nao ? '#db6b54' : '#a8b46a'
    pinta(sob.tiles, cor + '60'), contorno(sob.tiles, cor)
    const [x, y] = sob.tiles[0]
    if (!nao && custo) texto(custo > 0 ? `-${custo}g` : `+${-custo}g`, x * 16 + 8, y * 16 - 3, cor)
  }
  tituloDoModo('Walls: click a wall to knock it down or build it', '#c49ad0')
}

/** Botão Zone: o próximo clique numa sala ou num terreno abre o painel de trocar o uso. Arrastar continua movendo a câmera. */
let zonando = false
function modoZona(liga: boolean) {
  if (liga && arrumando) cancelaArrasto(), arrumando && modoArrumar(false)
  if (liga && vendendo) modoVender(false)
  if (liga && portando) modoPortas(false)
  if (liga && murando) modoParedes(false)
  if (liga) colocando = undefined
  zonando = liga
  botoes()
  if (liga) avisar('Click what is yours to change it, or what is for sale (yellow) to buy it. Gray is still locked. Done or Esc to leave.')
}
$('zonas').addEventListener('click', () => (zonando ? saiDoModo() : modoZona(true)))
/** Um lote de sala até o meio da parede dividida com o vizinho. */
const caixaZona = (l: Lado, k: number): Caixa => { const [x0, y0, x1, y1] = caixaSlot(l, k), v = l === 'oeste' ? 8 : 0; return [x0 + 8 - v, y0 + v, x1 - 8 + v, y1 - v] }
/** Tudo que já tem um uso: cada lote de sala, cada terreno comprado e a entrada. */
/** A entrada inteira (uma ou duas portas) numa zona só, com meio tile de folga em volta: a porta sozinha é um alvo pequeno. */
const caixaEntrada = (): Caixa => { const abertas = portasDaRua(), p: Caixa[] = abertas.length ? abertas : [[160, PORTA[1] - 16, 176, PORTA[1] + 16]]; return [p[0][0] - 8, p[0][1] - 8, p[0][2] + 8, p.at(-1)![3] + 8] }
const zonas = (): Vaga[] => [
  ...salas.flatMap((c) => c.sala.slots.map((k) => ({ nome: nomeSala(c), caixa: caixaZona(c.lado, k), abre: () => comprarSlot(c.lado, k) }))),
  ...PLOTS.filter((k) => s.fazenda[k]).map((k) => ({ nome: USOS.find(([uso]) => uso === s.fazenda[k].uso)![1], caixa: caixaArea(k), abre: () => comprarPlot(k) })),
  ...(diaAberto() >= ENTRADA_DESDE ? [{ nome: 'Entry', caixa: caixaEntrada(), abre: melhoraEntrada, cor: '#e5b74b' }] : []),
]
/** O que ainda não é seu: à venda ou, com `trava`, ainda fechado (`nome` diz até quando). */
type Vaga = { caixa: Caixa; abre: () => void; nome: string; trava?: string; cor?: string }
function vagas(): Vaga[] {
  const vaga = (caixa: Caixa, abre: () => void, dia: number, falta = ''): Vaga => diaAberto() < dia ? { caixa, abre, nome: `Day ${dia}`, trava: `This one opens on day ${dia}.` } : { caixa, abre, nome: falta && 'Locked', trava: falta || undefined }
  const mapa = ZOOMS[ZOOMS.length - 1][1]
  return [
    ...Array.from({ length: PLOT_0 }, (_, k) => k).filter((k) => !s.areas.includes(k)).map((k) => vaga(caixaArea(k), () => comprarArea(k), EXPANSAO_DESDE)),
    ...LADOS.flatMap((l) => lotesDe(l).flatMap((k) => s.anexos[l]?.some((a) => a.slots.includes(k)) ? [] : [vaga(caixaZona(l, k), () => comprarSlot(l, k), ladoDesde(l), l in FRENTE && !daFrente(l, k) ? 'Build the plot in front of this one first.' : '')])),
    ...PLOTS.filter((k) => !s.fazenda[k]).map((k) => vaga(caixaArea(k), () => comprarPlot(k), plotDesde(k))),
    ...(s.estrada ? [] : [vaga([ESTRADA[0], (MH - mapa) / 2, ESTRADA[1], (MH + mapa) / 2], comprarEstrada, ESTRADA_DESDE)]),
  ]
}
const zonaEm = (p: Ponto): Vaga | undefined => zonas().find((z) => dentro(p, z.caixa)) ?? vagas().find((z) => dentro(p, z.caixa))
function cliqueZona(p: Ponto) {
  const z = zonaEm(p)
  if (!z) return avisar('Click a room, a farm plot or the main entry, or Esc to cancel.')
  if (z.trava) return som.erro(), avisar(z.trava)
  modoZona(false)
  z.abre()
}
/** Peças que ficariam sem chão com a mudança. Só experimenta: no fim tudo volta ao que era. */
function semChao([x0, y0, x1, y1]: Caixa, aplica: () => void) {
  const { anexos, fazenda, areas } = s, perto = s.pecas.flatMap((p, i) => (p.k !== 'vaga' && cruza(caixaDe(i), [x0 - 24, y0 - 24, x1 + 24, y1 + 24]) && cabe(i, [p.x, p.y]) ? [i] : []))
  aplica(), refazMapa()
  const n = perto.filter((i) => !cabe(i, [s.pecas[i].x, s.pecas[i].y])).length
  Object.assign(s, { anexos, fazenda, areas }), refazMapa()
  return n
}
/** Por que a zona não pode virar aquilo; vazio se pode. */
const travaZona = (igual: boolean, caixa: Caixa, aplica: () => void) => { const n = igual ? 0 : semChao(caixa, aplica); return igual ? E_ISSO : n ? `Move or sell the ${n > 1 ? `${n} pieces` : 'piece'} there first` : '' }
/** Troca o uso de uma zona: quem estava nela sai, e some o serviço que contava com o que havia ali. `quartos`: os que deixam de existir. */
function mudaZona(caixa: Caixa, aplica: () => void, plot = -1, quartos: number[] = []) {
  if (gorjetaPalco[`g${plot}`]) recolhePalco(`g${plot}`)
  for (const id of s.fazenda[plot]?.artistas ?? []) acerta(id)
  if (s.fazenda[plot]?.uso === 'arena') {
    if (gorjetaPalco.arena) recolhePalco('arena')
    if (arenas().length < 2 && palcoDe('arena') < 0) for (const id of s.lutadores) acerta(id) // sem arena no salão para onde voltar
  }
  const hospedes = clientes.filter((c) => c.quarto !== undefined && quartos.includes(c.quarto)).map((c) => ({ c, porta: passagem(doQuarto(c.quarto!)) }))
  for (const g of [...brigas]) if (dentro([g.x, g.y], caixa)) separa(g)
  aplica()
  juntaGorjetas()
  pintaFundo()
  const sumiu = (p: Ponto) => dentro(p, caixa) && !aberta(...p), fora = (p: Ponto) => (!sumiu(p) ? p : plot >= 0 ? pontoPlot(s.fazenda[plot]?.uso === 'arena' ? arenaGrande() : s.fazenda[plot]?.uso === 'palco' ? palcoGrandeDe(plot)[0] : plot) : caixa[0] < 0 ? [8, p[1]] as Ponto : pisa(p))
  for (const lista of [sujeira, pegadas]) lista.splice(0, lista.length, ...lista.filter((p) => !sumiu(p)))
  const velha = (t?: Limpeza) => t?.tipo === 'horta' ? t.k === plot : t?.tipo === 'anexo' ? !salas.some((c) => c.sala === t.sala.sala) : (t?.tipo === 'mancha' || t?.tipo === 'pegada') && sumiu(t.ponto)
  limpezas.splice(0, limpezas.length, ...limpezas.filter((t) => !velha(t)))
  if (velha(henridu.tarefa)) henridu.tarefa = undefined, henridu.rota = []
  for (const a of ajudantes) a.servico = a.estoque = a.alvo = undefined, a.rota = [] // escolhem de novo
  for (const { c, porta } of hospedes) { // quem já pagou o quarto vai embora sem dar nota; quem ainda come só perde a reserva
    const la = c.estado === 'quarto'
    if (la) [c.x, c.y] = porta
    c.quarto = undefined
    if (la || c.estado === 'subindo') sair(c, false, false)
  }
  for (const a of [henridu, ...ajudantes, ...clientes]) {
    ;[a.x, a.y] = fora([a.x, a.y])
    if (a.rota.length) a.rota = rota([a.x, a.y], fora(a.rota.at(-1)!), (a as { reto?: boolean }).reto)
  }
  for (const c of clientes) if (c.vaga && sumiu(c.vaga)) c.vaga = c.banco = c.dardos = c.vendo = undefined, c.rota = rota([c.x, c.y], esperaEm(c) ?? [c.x, c.y], c.reto)
}
/** Metade esquerda do desenho (o ícone é espelhado): f folha, F o lado da folha com a argola, espaço vão. */
const portaG = (meia: string) => ic(Array.from({ length: 10 }, (_, y) => meia.replace(/f/gi, (c) => !y || y === 9 ? 'k' : y === 2 || y === 7 ? 'g' : y === 5 && c === 'F' ? 'y' : 'b')), { k: '#2c1e1b', b: '#ae7740', g: '#745d4f', y: '#e5b74b' })
const PORTAS_G: Record<Entrada, Grid> = { dupla: portaG('....kfFk'), duas: portaG('kfFkFfk.'), grande: portaG('kfFkkFfk') }
const AREA_DA_ENTRADA = 6 // a porta maior desce até esta área do salão
/** Painel da entrada, pela porta da rua ou pelo Zone. Quem já tem uma maior troca pela metade; voltar à de sempre é de graça. */
function melhoraEntrada() {
  const opcoes = (Object.keys(ENTRADAS) as Entrada[]).map((e) => {
    const { nome, desc, preco } = ENTRADAS[e], n = s.pecas.filter((p, i) => p.tipo !== 'tapete' && frentes(e).some((f) => cruza(caixaDe(i), f))).length
    const trava = e === s.entrada ? E_ISSO : preco && !s.areas.includes(AREA_DA_ENTRADA) ? 'Unlock the bottom left hall area first' : n ? `Move or sell the ${n > 1 ? `${n} pieces` : 'piece'} in the way first` : ''
    return { e, nome, desc: trava || desc, trava, preco: s.entrada === 'dupla' ? preco : precoTroca(preco) }
  })
  abrir(`<h2 class="painel-titulo">Main entry</h2><p class="muted small">A bigger entry keeps those who come in out of the way of those who leave.</p>
    <div class="lista uma-coluna">${opcoes.map(({ e, nome, desc, trava, preco }) => `<button class="btn produto" data-a="${e}" ${s.ouro < preco || trava ? 'disabled' : ''}><span class="produto-info"><b>${nome}</b><span class="muted">${desc}</span></span><span class="produto-preco">${e === s.entrada ? '' : preco ? `${preco}g` : 'Free'}</span>${svg(PORTAS_G[e], 24)}</button>`).join('')}</div>`,
  Object.fromEntries(opcoes.map(({ e, nome, trava, preco }) => [e, () => {
    if (trava || s.ouro < preco) return som.erro()
    s.ouro += portasRuaAMais() * PRECO_PORTA_RUA - preco // a entrada nova vem no lugar dela: as portas abertas a mais são devolvidas
    s.entrada = e
    s.portasRua = [], s.semRua = false
    aplicaPortas()
    modal.hidden = true
    som.fanfarra()
    for (const [x0, y0, x1, y1] of portasDaRua()) explode((x0 + x1) / 2, (y0 + y1) / 2, 24, CONFETE, 60)
    avisar(`${nome} ready!`)
  }])))
}
/** Tira a peça do salão e acerta todos os índices guardados. */
function removePeca(i: number) {
  esvaziaPote(s.pecas[i]) // vendeu o pote: o que estava dentro é seu
  if (s.pecas[i].k === 'triplo') removePeca(i + 2), removePeca(i + 1)
  s.pecas.splice(i, 1)
  vivo.splice(i, 1)
  // quem guardava índice depois do vendido anda uma casa
  for (const c of clientes) if (c.cadeira === i) c.cadeira = -1; else if (c.cadeira > i) c.cadeira--
  for (const c of clientes) if (c.balcao !== undefined && c.balcao > i) c.balcao--
  for (const c of clientes) if (c.banco !== undefined && c.banco > i) c.banco--
  const sumiu = (t?: Limpeza) => t?.tipo === 'mesa' && t.cadeira === i // outro já tinha levado a gorjeta e a cadeira foi vendida
  limpezas.splice(0, limpezas.length, ...limpezas.filter((t) => !sumiu(t)))
  if (sumiu(henridu.tarefa)) henridu.tarefa = undefined, henridu.rota = []
  for (const tarefa of [henridu.tarefa, ...limpezas]) {
    if (tarefa?.tipo === 'mesa' && tarefa.cadeira > i) tarefa.cadeira--
    if (tarefa?.tipo === 'alquimia' && tarefa.peca > i) tarefa.peca--
  }
  for (const a of ajudantes) if (a.alvo?.tipo === 'mesa') { if (a.alvo.cadeira === i) a.alvo = undefined; else if (a.alvo.cadeira > i) a.alvo.cadeira-- }
  for (const a of ajudantes) { // índices mudaram: o fornecedor escolhe de novo, sem esquecer o prato de cada balcão
    a.estoque = undefined
    if (a.lembra) a.lembra = new Map([...a.lembra].filter(([b]) => b !== i).map(([b, r]) => [b > i ? b - 1 : b, r]))
  }
  for (const a of ajudantes) if (a.preparo !== undefined) { if (a.preparo === i) a.preparo = undefined; else if (a.preparo > i) a.preparo-- }
  refazLugares()
}
const emUso = (i: number) => presa(i) || !!vivo[i].prato || !!vivo[i].guardado || !!vivo[i].receita || clientes.some((c) => c.estado === 'buscando' && c.balcao === i)
$('vender').addEventListener('click', () => {
  const i = escolhida
  if (i === undefined) return
  if (arrasto?.novo !== undefined && arrasto.i === i) return void cancelaArrasto() // peça ainda não paga: vender só desiste dela
  solta() // movida pelo teclado e não confirmada: o arrasto guardaria o índice da peça vendida
  const p = s.pecas[i]
  if (emUso(i)) return som.erro(), avisar('It is in use: empty it before selling')
  const artista = p.tipo === 'palco' && s.artistas[p.k as Palco]
  if (artista) acerta(artista)
  if (p.k === 'arena' && arenaGrande() === undefined) for (const id of s.lutadores) acerta(id)
  s.ouro += reembolso(p)
  flutua(`+${reembolso(p)}g`, p.x, p.y - 14)
  explode(p.x, p.y - 4, 10, OURO)
  som.vende()
  removePeca(i)
  fez('venda', [p])
  escolhe(undefined)
})
document.addEventListener('pointerdown', tocarMusica, { once: true })

// ---------------------------------------------------------------- desfazer (Ctrl+Z ou o botão): móvel comprado, vendido, mudado de lugar ou virado, do mais novo ao mais velho
const PRAZO_DESFAZ = 30 // segundos de taverna aberta (parada, não conta): senão dava para usar a decoração o dia todo e pegar o ouro de volta
type Lugar = [number, number, boolean | undefined] // x, y e se está virada
const lugaresDe = (pecas: Peca[]) => pecas.map((p): Lugar => [p.x, p.y, p.espelho])
type Feito = { tipo: 'compra' | 'venda' | 'lugar'; pecas: Peca[]; antes?: Lugar[]; quando: number; fama: number } // antes: o lugar de cada peça; fama: a de antes da ação
let feitos: Feito[] = [], refeitos: Feito[] = [] // refeitos: o que foi desfeito e ainda dá para refazer; uma mudança nova esvazia
const fez = (tipo: Feito['tipo'], pecas: Peca[], antes?: Feito['antes']) => void (feitos.push({ tipo, pecas, antes, quando: relogio, fama: famaAgora() }), (refeitos = []))
/** O último que ainda dá para desfazer. Venda tem a peça fora do salão; os outros, dentro. */
function ultimoFeito() {
  feitos = feitos.filter((f) => relogio - f.quando <= PRAZO_DESFAZ)
  for (let f; (f = feitos.at(-1)); feitos.pop()) if (f.pecas.every((p) => s.pecas.includes(p) !== (f!.tipo === 'venda'))) return f // peça que sumiu por outro motivo: pula
}
function desfaz() {
  if (cancelaArrasto()) return // no meio de um movimento, desiste dele
  const f = ultimoFeito()
  if (!f) return avisar('Nothing to undo.')
  const lugares = lugaresDe(f.pecas), erro = volta(f)
  if (erro) return som.erro(), avisar(`Can't undo: ${erro}`)
  feitos.pop()
  refeitos.push({ ...f, antes: lugares })
  refazLugares(), refazRotas(), escolhe(undefined), som.poe(), hud()
  avisar({ compra: 'Undone: the gold is back.', venda: 'Undone: it is yours again.', lugar: 'Undone.' }[f.tipo])
}
/** Refaz a última coisa desfeita: compra e vende de novo pelo mesmo preço. */
function refaz() {
  if (cancelaArrasto()) return
  const f = refeitos.at(-1)
  if (!f) return avisar('Nothing to redo.')
  const p = f.pecas[0], i = s.pecas.indexOf(p), lugares = lugaresDe(f.pecas), fama = famaAgora()
  let erro: string | undefined
  if (f.tipo === 'compra') {
    const preco = f.pecas.reduce((n, q) => n + (q.pago ?? 0), 0), falta = s.ouro < preco ? undefined : f.pecas.findIndex((q) => !devolve(q))
    if (falta === undefined) erro = 'not enough gold'
    else if (falta >= 0) f.pecas.slice(0, falta).forEach((q) => removePeca(s.pecas.indexOf(q))), (erro = 'something is in the way')
    else s.ouro -= preco
  } else if (f.pecas.some((q) => !s.pecas.includes(q))) return refeitos.pop(), avisar('Nothing to redo.') // a peça sumiu por outro motivo
  else if (f.tipo === 'lugar') erro = volta(f)
  else if (emUso(i)) erro = 'it is in use'
  else esvaziaPote(p), s.ouro += reembolso(p), removePeca(i)
  if (erro) return som.erro(), avisar(`Can't redo: ${erro}`)
  refeitos.pop()
  feitos.push({ ...f, antes: lugares, quando: relogio, fama })
  refazLugares(), refazRotas(), escolhe(undefined), som.poe(), hud()
  avisar({ compra: 'Redone: bought again.', venda: 'Redone: sold again.', lugar: 'Redone.' }[f.tipo])
}
/** Põe de volta no salão uma peça que saiu dele; falso (e nada muda) se o lugar foi ocupado. */
function devolve(p: Peca) {
  const n = s.pecas.length
  s.pecas.push(p), vivo.push(novoVivo())
  if (!cabe(n, [p.x, p.y])) return s.pecas.pop(), vivo.pop(), false
  if (p.k === 'triplo') for (const _ of [1, 2]) s.pecas.push({ tipo: 'balcao', k: 'vaga', x: p.x, y: p.y }), vivo.push(novoVivo())
  return true
}
/** Desfaz uma ação; se não der, não muda nada e diz por quê. */
function volta({ tipo, pecas, antes, fama }: Feito): string | undefined {
  const p = pecas[0]
  if (tipo === 'compra') {
    if (pecas.some((q) => emUso(s.pecas.indexOf(q)))) return 'it is in use'
    for (const q of pecas) esvaziaPote(q), s.ouro += q.pago ?? 0, removePeca(s.pecas.indexOf(q))
    s.fama = semDecor(s.fama, fama, pecas.reduce((n, q) => n + famaDe(q), 0)) // a fama que a peça trouxe volta junto com o ouro
  } else if (tipo === 'lugar') {
    const quais = pecas.map((q) => s.pecas.indexOf(q)), agora = lugaresDe(pecas)
    if (quais.some(presa)) return pecas.length > 1 ? 'some of it is in use' : 'it is in use'
    const poe = (lugares: Lugar[]) => pecas.forEach((q, n) => ([q.x, q.y, q.espelho] = lugares[n]))
    poe(antes!)
    if (quais.some((i) => !cabe(i, [s.pecas[i].x, s.pecas[i].y]))) return poe(agora), 'something is in the way'
  } else {
    if (s.ouro < reembolso(p)) return 'you already spent the gold'
    if (!devolve(p)) return 'something is in the way'
    s.ouro -= reembolso(p)
  }
}
$('desfazer').addEventListener('click', desfaz)
$('refazer').addEventListener('click', refaz)

// ---------------------------------------------------------------- faíscas: moedas, confete, poeira
const OURO = ['#e5b74b', '#f6da89', '#e4b64c']
const CONFETE = ['#dc6a54', '#8cb0bc', '#e5b74b', '#a8b46a', '#895c7e', '#fbf3da']
const AGUA = ['#8aaeba', '#fcf3db', '#8aaebb']
const POEIRA = ['#b8a488', '#927a62', '#b9a689']
const faiscas: { x: number; y: number; vx: number; vy: number; t: number; cor: string }[] = []
function explode(x: number, y: number, n: number, cores: string[], forca = 45) {
  for (let k = 0; k < n; k++) faiscas.push({ x, y, vx: (Math.random() - 0.5) * forca * 2, vy: -Math.random() * forca - 15, t: Math.random() * 0.2, cor: sorteia(cores) })
}

// ---------------------------------------------------------------- desenho
const ALTURA_TITULO = matchMedia('(pointer: coarse)').matches ? 0.19 : 0.13 // título dos modos, logo abaixo da barra do topo (mais alta no toque)
let ctx = canvas.getContext('2d')!
/** Onde balões, barras e números são montados antes de ir para a tela (ver `profundidade.ts`). */
const telaAvisos = document.createElement('canvas').getContext('2d')!
const rostos = new Map<string, Grid>()
const rosto = (a: Anao, h: Expressao, traje = 0) => { const id = a.id + h + traje; return rostos.get(id) ?? rostos.set(id, vestido(a, h, traje)).get(id)! }
/** Pixels a mais que um anão na altura: humano, elfo e orc são mais altos. */
const aMais = (a: Anao) => Math.max(0, recorte(rosto(a, 'neutro')).length - 16)
const uniforme = (a: Anao) => { const id = `${a.id}-cor${s.cor}-${s.chapeu}`; return rostos.get(id) ?? rostos.set(id, vestir(a)).get(id)! }
/** Henridu e equipe na cor da taverna e com o chapéu escolhido; -1 (Default): sem uniforme, cada um com a própria roupa. */
function vestir(a: Anao, chapeu = s.chapeu): Grid { return comChapeu(s.cor < 0 ? spriteDe(a) : deUniforme(a, CORES[s.cor].cor), chapeu) }
/** Cor da placa; sem uniforme, a primeira da lista. */
const corDaCasa = () => (CORES[s.cor] ?? CORES[0]).cor
/** Tabuleta na parede do fundo com o nome da taverna, na cor dela. O subtítulo só aparece no painel. */
function tabuleta() {
  if (!s.titulo) return
  ctx.font = '10px VT323, monospace'
  const w = 6 + Math.ceil(ctx.measureText(s.titulo).width), longe = fundoEm(248), x = longe ? 242 : 226, y = 21 + longe // no vão livre entre as portas dos lotes de cima
  for (let t = Math.floor(x / 16); t <= Math.floor((x + w) / 16); t++) if (derrubada(t, longe / 16 + 1)) return // sem parede, sem tabuleta
  ctx.fillStyle = '#2c1e1b'
  ctx.fillRect(x - 1, y - 1, w + 2, 13)
  ctx.fillStyle = corDaCasa()
  ctx.fillRect(x, y, w, 11)
  ctx.textAlign = 'center'
  ctx.fillStyle = '#f8f0d7'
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
  rect('#c38050', x, y, 3, 3), rect('#c38050', x, y + 4, 3, 2) // sola e calcanhar
  rect('#e3b54c', x + 1, y, 1, 2), rect('#e3b54c', x + 1, y + 4, 1, 1) // miolo mais claro
  rect('#f5d987', x, y, 1, 1) // brilho da lama molhada
}
function rect(c: string, x: number, y: number, w: number, h: number) {
  ctx.fillStyle = c
  ctx.fillRect(Math.round(x), Math.round(y), w, h)
}
/** O zoom mais distante: de tão longe, preços, números, emotes, Zzz, avisos dos terrenos e barras de produção só tapam o mapa, então não aparecem. */
const mapaInteiro = () => W >= ZOOMS.at(-1)![0]
/** Escala das letras no mundo: com o zoom afastado a letra dobra no mundo e fica do mesmo tamanho na tela, legível; no mais longe para aí, senão um número cobre o outro. */
const letra = () => Math.min(2, W / 320)
function texto(txt: string, x: number, y: number, cor: string) {
  const e = letra()
  ctx.font = `${10 * e}px VT323, monospace`
  ctx.textAlign = 'center'
  ctx.fillStyle = '#2c1e1b'
  ctx.fillText(txt, x + e, y + e)
  ctx.fillStyle = cor
  ctx.fillText(txt, x, y)
}
/** Algarismos do selo (5×9 pontos): em pé com dois pontos de largura e deitados com um, mais leves que a fonte do jogo sem sumir. */
const FINOS = ['.###.|#...#|#...#|#...#|#...#|#...#|#...#|#...#|.###.', '..#..|.##..|..#..|..#..|..#..|..#..|..#..|..#..|.###.', '.###.|#...#|....#|....#|...#.|..#..|.#...|#....|#####', '.###.|#...#|....#|....#|..##.|....#|....#|#...#|.###.', '...#.|..##.|..##.|.#.#.|.#.#.|#..#.|#####|...#.|...#.', '#####|#....|#....|####.|....#|....#|....#|#...#|.###.', '.###.|#...#|#....|#....|####.|#...#|#...#|#...#|.###.', '#####|....#|....#|...#.|...#.|..#..|..#..|.#...|.#...', '.###.|#...#|#...#|#...#|.###.|#...#|#...#|#...#|.###.', '.###.|#...#|#...#|#...#|.####|....#|....#|#...#|.###.'].map((d) => d.split('|'))
/** Número centrado em `x`, com o topo em `y`; `p` é o tamanho de cada ponto. */
function numeroFino(n: string, x: number, y: number, p: number, cor: string) {
  ctx.fillStyle = cor
  const k = ctx.getTransform().a, justo = (v: number) => Math.round(v * k) / k // no pixel inteiro do canvas, senão o traço fino sai apagado
  let esq = justo(x - ((n.length * 8 - 2) * p) / 2)
  y = justo(y)
  for (const d of n) {
    FINOS[Number(d)].forEach((linha, j) => [...linha].forEach((c, i) => c === '#' && ctx.fillRect(esq + i * p, y + j * p, 2 * p, p)))
    esq += 8 * p
  }
}

/** Selo com as porções de cada prato, nos balcões e nos estoques, no tamanho da letra. No balcão triplo fica em cima do seu prato; com o zoom afastado a letra cresce, e o selo que cobriria outro sobe. */
function selosBalcao(fundo: Fila) {
  const e = letra(), postos: Caixa[] = []
  const selo = (base: number, n: string, x: number, y: number, w: number) => fundo.aviso(base, () => (rect('#927a62', x, y, w, 8 * e), (ctx.fillStyle = '#2e201d', ctx.fillRect(Math.round(x) + e / 2, Math.round(y) + e / 2, Math.round(w) - e, 7 * e)), numeroFino(n, x + w / 2, y + 1.75 * e, e / 2, '#fbf2da')))
  const comPrato = indices('balcao').filter((b) => vivo[b].prato).sort((a, b) => Number(!!s.pecas[a].k) - Number(!!s.pecas[b].k) || s.pecas[a].x - s.pecas[b].x) // os balcões simples primeiro: o selo deles não sai do lugar
  for (const b of comPrato) {
    const p = s.pecas[b], n = String(vivo[b].prato!.porcoes), w = (n.length * 4 + 3) * e, x = p.k ? p.x - w / 2 : p.x + 3
    let y = p.y - (p.k ? 16 : 14) - 8 * e
    const cobre = () => postos.find(([x0, y0, x1, y1]) => x < x1 - e && x + w > x0 + e && y < y1 - e && y + 8 * e > y0 + e) // dividir a borda pode
    if (p.k) for (let c = cobre(); c; c = cobre()) y = c[1] - 7 * e
    postos.push([x, y, x + w, y + 8 * e])
    selo(baseDe(b), n, x, y, w)
  }
  for (const d of indices('deposito')) {
    const g = vivo[d].guardado, p = s.pecas[d]
    if (g) selo(baseDe(d), String(g.porcoes), p.x + 5, p.y - 16 - 8 * e, (String(g.porcoes).length * 4 + 3) * e)
  }
}
/** Título do modo ligado (vender, arrumar, zona) ou aviso de casa fechada, num painel escuro no alto da tela, logo abaixo da barra do topo. `linha`: quantos painéis já estão acima. */
function tituloDoModo(txt: string, cor: string, linha = 0) {
  const e = letra(), x = Math.round(cam.x + W / 2), y = Math.round(cam.y + H * ALTURA_TITULO + (4 + 16 * linha) * e)
  ctx.font = `${10 * e}px VT323, monospace`
  const w = Math.ceil(ctx.measureText(txt).width / 2) * 2 + 12 * e, l = x - w / 2, t = y - 9 * e, h = 13 * e
  rect('#392b28', l - e, t - e, w + 2 * e, h + 2 * e)
  rect('#927a62', l, t, w, h)
  rect('#3a2b28', l + e, t + e, w - 2 * e, h - 2 * e)
  texto(txt, x, y, cor)
}
/** Balão branco com o ícone do prato. */
/** Sem escala fracionada (cada pixel da arte = 1 pixel do jogo). `recorte`: só corta a borda vazia. `pequena`: a única versão pequena de cada sprite, a metade exata do recorte (blocos 2×2). */
/** O desenho sem cor (`cinza`, de 0 a 1) e mais escuro (`luz`). Pinta os pixels em vez de usar ctx.filter, que nem todo navegador tem. */
const apagadas = new Map<Grid, Grid>()
function apagada(g: Grid, cinza: number, luz: number): Grid {
  const pinta = (c: string) => {
    const rgb = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), media = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]
    return '#' + rgb.map((v) => Math.round((v + (media - v) * cinza) * luz).toString(16).padStart(2, '0')).join('') + c.slice(7)
  }
  return apagadas.get(g) ?? apagadas.set(g, g.map((l) => l.map((c) => c && pinta(c)))).get(g)!
}
const recortes = new Map<Grid, Grid>(), pequenas = new Map<Grid, Grid>()
function recorte(g: Grid): Grid {
  if (recortes.has(g)) return recortes.get(g)!
  const ys = g.flatMap((r, y) => (r.some((c) => c) ? [y] : [])), xs = g[0].flatMap((_, x) => (g.some((r) => r[x]) ? [x] : []))
  const m = g.slice(ys[0], ys.at(-1)! + 1).map((r) => r.slice(xs[0], xs.at(-1)! + 1))
  recortes.set(g, m)
  return m
}
/** Cabeça e barba de um anão deitado de costas, com a cabeça para a esquerda. */
const deitados = new Map<Grid, Grid>()
function deitadoG(g: Grid): Grid {
  const r = recorte(g)
  const borda = Math.max(0, Math.round((r[0].length - 12) / 2)) // sem os braços dos lados
  return deitados.get(g) ?? deitados.set(g, r[0].map((_, x) => r.slice(0, 12).map((l) => l[x])).slice(borda, borda + 12)).get(g)!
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
  rect('#2c1e1b', x - 8, y - 13, 16, 13)
  rect('#fdf5dc', x - 7, y - 12, 14, 11)
  rect('#fdf5dc', x - 1, y, 2, 2)
  desenha(pequena(g), x, y - 2)
}

/** Sombra de pixel: elipse em três linhas. */
function sombra(x: number, y: number, w: number) {
  w = Math.max(6, Math.round(w))
  rect('#2e1f1c30', x - w / 2 + 2, y - 2, w - 4, 1)
  rect('#2e1f1c38', x - w / 2, y - 1, w, 2)
  rect('#2e1f1c30', x - w / 2 + 2, y + 1, w - 4, 1)
}
const racaDe = (a: Anao): Raca => (ehGoblin(a) ? 'goblin' : a.raca === 'troll' ? 'orc' : (a.raca ?? (a.visual?.humano ? 'humano' : 'anao')))
/** Canequinha na mão de quem bebe. */
const CANECA_G: Grid = [['#2c1e1b', '#2c1e1b', '#2c1e1b', '#2c1e1b', null], ['#2c1e1b', '#f8f0d7', '#f8f0d7', '#2c1e1b', null], ['#2c1e1b', '#c28e2d', '#c28e2d', '#2c1e1b', '#2c1e1b'], ['#2c1e1b', '#c28e2d', '#c28e2d', '#2c1e1b', '#2c1e1b'], ['#2c1e1b', '#2c1e1b', '#2c1e1b', '#2c1e1b', null]]
/** Desenha alguém do jeito da raça dele. `fase` (ms) desencontra os iguais; `x`, `y` são os pés, que não mudam. */
function boneco(quem: Anao, g: Grid, x: number, y: number, espelho: boolean, acao: Acao | undefined, fase = 0) {
  const raca = racaDe(quem), p = acao ? quadroDe(raca, acao, tempo + Math.abs(fase)) : PARADO
  desenha(posar(g, raca, p), x, y - p.sobe, espelho)
  if (p.caneca) desenha(CANECA_G, x + (espelho ? -p.caneca.x : p.caneca.x), y - p.caneca.y + 2, espelho)
}
const andar = (a: Ator): Acao | undefined => (a.rota.length ? 'andar' : undefined)
const temPiada = (l: LugarPalco) => emCena().some((e) => e.l === l && e.a.palco === 'piadas')
/** A cara que ele mostra: os olhos ^^ são só de quem está muito feliz (rindo, ou saindo encantado). */
const cara = (c: Cliente, acao?: Acao): Expressao => (c.humor === 'bravo' || c.humor === 'dormindo' ? c.humor : acao === 'rir' || (c.emoteT && c.emote === 'amor') ? 'feliz' : 'neutro')
/** O que o freguês parado está fazendo: rindo de vez em quando (muito mais com humorista em cena) ou bebendo. */
function acaoDe(c: Cliente): Acao | undefined {
  if (c.rota.length) return 'andar'
  const comendo = c.estado === 'comendo', vendo = c.estado === 'assistindo' ? c.palco : c.estado === 'esperando' ? c.vendo?.l : undefined
  if (vendo ? temPiada(vendo) && riNaHora(tempo, c.x, true) : comendo && c.humor === 'feliz' && riNaHora(tempo, c.x + c.y, emCena().some((e) => e.a.palco === 'piadas'))) return 'rir'
  return comendo && c.prato?.onde === 'barril' && !ehLeitura(c.cadeira) ? 'beber' : undefined
}

// ---------------------------------------------------------------- luz: manhã quente, noite azul, lanternas depois das 18h
const LANTERNAS_IGUAIS = [206, 282, 358, 434] // a mesma distância entre elas e metade disso até as paredes dos lados (168 e 472)
const LANTERNAS_NOS_VAOS = [216, 320, 368, 440] // com porta no fundo, nos vãos entre as portas dos lotes de cima; ver `fundoEm`
const lanternasDaParede = () => (LANTERNAS_IGUAIS.some(portaNaLanterna) ? LANTERNAS_NOS_VAOS : LANTERNAS_IGUAIS)
/** Acesa: em área liberada e sem uma porta mudada para cima dela. */
const temLanterna = (x: number) => aberta(x, 40) && !portaNaLanterna(x) && !derrubada(Math.floor(x / 16), fundoEm(x) / 16 + 1)
const portaNaLanterna = (x: number) => salas.some((c) => c.lado === (fundoEm(x) ? 'cima2' : 'cima') && vaosDe(c.sala).some((k) => k * 16 < x + 6 && k * 16 + 32 > x - 6)) || foraAtivas.some((p) => !p.v && p.y * 16 < fundoEm(x) + 32 && (p.y + p.d) * 16 > fundoEm(x) && p.x * 16 < x + 6 && (p.x + 2) * 16 > x - 6)
/** Luz dos terrenos comprados: dois pontos por terreno, nos cantos de cima; vizinhos dividem o do meio. */
const luzFazenda = (fora = false): Ponto[] => [...new Map(PLOTS.filter((k) => s.fazenda[k]).flatMap((k) => { const [x0, y0, x1] = caixaArea(k); return ([[x0 - 4, y0 + 6, x0 - 12], [x1 + 4, y0 + 6, x1 + 12]]).filter(([, y, vizinho]) => !fora || !s.fazenda[areaEm(vizinho, y)]).map(([x, y]): Ponto => [x, y]) }).filter((p) => !noVao(p)).map((p) => [p.join(), p])).values(), ...(s.estrada ? [-130, -30, 70, 170, 270, 370].map((y): Ponto => [871, y]) : [])] // e os da estrada
/** Poste de verdade só na beirada: entre dois terrenos comprados fica a luz, sem poste. */
const postesFazenda = () => luzFazenda(true)
const ACENDE = 18
const corLuz = () => CORES[s.corLuz]?.luz // cor escolhida: tudo aceso o dia inteiro
const acende = (h: number) => h >= ACENDE || !!corLuz()
const noite = Object.assign(document.createElement('canvas'), { width: TOTAL, height: ALTO })
const nctx = noite.getContext('2d')!
nctx.translate(ESQ, FORA)
const chama = (k: number) => Math.sin(tempo / 90 + k * 1.7) * 2
function lanternas(h: number) {
  lanternasDaParede().forEach((x, k) => {
    if (derrubada(Math.floor(x / 16), fundoEm(x) / 16 + 1)) return // sem parede, sem lanterna
    if (portaNaLanterna(x)) return
    const acesa = acende(h) && temLanterna(x) // lanterna sobre área trancada fica apagada
    const y = fundoEm(x)
    rect('#2c1e1b', x - 1, y + 16, 2, 3) // gancho
    rect('#2c1e1b', x - 4, y + 19, 8, 9)
    rect(acesa ? (Math.floor(tempo / 140 + k) % 3 ? corLuz() ?? '#e5b74b' : '#f6da89') : '#765e51', x - 3, y + 20, 6, 7)
    rect('#70594c', x - 4, y + 28, 8, 1)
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
  enche(ctx, cor)
  ctx.globalCompositeOperation = 'screen' // só clareia
  const brilho = (x: number, y: number, r: number, forca: number) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, cor)
    g.addColorStop(1, `${cor}00`)
    ctx.globalAlpha = forca
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  lanternasDaParede().forEach((x, k) => { if (temLanterna(x)) brilho(x, fundoEm(x) + 26, 44 + chama(k), 0.4) })
  for (const [x, y] of luzFazenda()) brilho(x, y - 10, 70, 0.4)
  for (const [x, y] of luzPalcos()) brilho(x, y, 70, 0.12)
  ctx.restore()
}
/** Meio de cada palco grande: ele também ilumina, para o lado da plateia. */
const luzPalcos = () => PLOTS.filter((k) => s.fazenda[k]?.uso === 'arena' || (s.fazenda[k]?.uso === 'palco' && palcoGrandeDe(k)[0] === k)).map((k): Ponto => { const [x0, , x1, y1] = s.fazenda[k].uso === 'palco' ? caixaGrande(k) : caixaArea(k); return [(x0 + x1) / 2, y1 - 28] })
/** A fileira de tiles logo acima do chão de uma sala: a luz pega só a face da parede, sem a borda escura de 4 px no alto; passagem e chão aberto acendem inteiros. */
const paredeAcesa = (x0: number, x1: number, chao: number) => Array.from({ length: (x1 - x0) / 16 + 2 }, (_, k): Caixa | undefined => {
  const x = x0 + (k - 1) * 16, y = chao - 16, parede = tile(x / 16, y / 16) === '#'
  // nas colunas dos lados só acende o que mostra a face: sem a parede de baixo (derrubada), o canto ficava mais claro que o resto
  if ((x < x0 || x >= x1) && !(parede && ['w', 'p'].includes(tile(x / 16, chao / 16)))) return
  return [x, parede ? y + 4 : y, x + 16, chao]
}).filter((c) => !!c)
/** Áreas liberadas do salão (e a parede acima delas) e os anexos: o que a luz enche. As portas para fora ficam em `portasAcesas`. */
const iluminadas = () => s.areas.filter((k) => k < PLOT_0).map((k) => { const [x0, y0, x1, y1] = caixaArea(k); return [x0, y0 === SALAO[1] ? y0 - 16 : y0, x1, y1] }).concat(
  s.areas.filter((k) => k < PLOT_0).flatMap((k): Caixa[] => { // lateral derrubada: o canto da parede do fundo que sobra entra inteiro na penumbra
    const [x0, y0, x1] = caixaArea(k)
    if (y0 !== SALAO[1]) return []
    return [...(x0 === SALAO[0] && derrubada(x0 / 16 - 1, y0 / 16) ? [[x0 - 16, y0 - 16, x0, y0] as Caixa] : []), ...(x1 === SALAO[2] && derrubada(x1 / 16, y0 / 16) ? [[x1, y0 - 16, x1 + 16, y0] as Caixa] : [])]
  }),
  salas.flatMap(({ lado, chao: [x0, y0, x1, y1], vao, sala, porta }): Caixa[] => [[x0, y0, x1, y1], ...paredeAcesa(x0, x1, y0), ...(porta !== undefined || !emCima(lado) ? [] : vao ? [[vao[0], y1, vao[2], y1 + 16] as Caixa] : vaosDe(sala).map((x): Caixa => [x * 16, y1, x * 16 + 32, y1 + 16]))]), // como no salão: o piso, a parede do fundo e a passagem; as outras paredes ficam no escuro
  laterais.map(vaoLateral), foraAtivas.map(vaoDeFora), s.paredes.filter(([x, y]) => derrubada(x, y)).map(([x, y]): Caixa => [x * 16, y * 16, x * 16 + 16, y * 16 + 16]), meiasAcesas, patio)
/** As portas que dão para fora e para que lado a luz sai (-1: esquerda): as da rua, a dos fundos e as das salas do outro lado da rua. */
const portasAcesas = (): [Caixa, -1 | 1][] => [
  ...portasDaRua().map((c): [Caixa, -1] => [c, -1]),
  ...s.portasFundos.flatMap((y): [Caixa, 1][] => (temFundos() && aberta(456, y * 16 + 16) ? [[[464, y * 16, 480, y * 16 + 32], 1]] : [])),
  ...salas.flatMap(({ porta }): [Caixa, 1][] => porta === undefined ? [] : [[[-16, porta * 16, 0, porta * 16 + 16], 1]])]
const VAO = 16, DERRAMA = 36 // fundura da porta e até onde a luz dela chega lá fora
const luzesDePorta = new Map<string, HTMLCanvasElement>()
/** A luz que sai por uma porta de altura `alto`, para a direita: cheia do lado de dentro, some aos poucos e abre em leque lá fora. `curta`: some já na soleira. */
function luzDePorta(alto: number, cor: string, curta = false) {
  const chave = `${alto} ${cor} ${curta}`, pronta = luzesDePorta.get(chave)
  if (pronta) return pronta
  const tela = Object.assign(document.createElement('canvas'), { width: VAO + DERRAMA, height: alto + 2 * DERRAMA }), c = tela.getContext('2d')!
  const img = c.createImageData(tela.width, tela.height)
  for (let y = 0; y < tela.height; y++) for (let x = 0; x < tela.width; x++) {
    const fora = x + 0.5 - VAO, desvio = Math.max(0, DERRAMA - y - 0.5, y + 0.5 - DERRAMA - alto) // quanto passou da soleira e do vão
    if (fora < 0 && desvio) continue // a parede em volta da porta
    const perto = curta ? Math.max(0, -fora / VAO) : Math.max(0, 1 - (VAO + Math.hypot(Math.max(0, fora), desvio) + Math.min(0, fora)) / (VAO + DERRAMA))
    const leque = Math.max(0, 1 - desvio / (Math.max(0, fora) + 4))
    img.data[(y * tela.width + x) * 4 + 3] = 255 * perto * perto * (3 - 2 * perto) * leque
  }
  c.putImageData(img, 0, 0)
  c.globalCompositeOperation = 'source-in'
  c.fillStyle = cor
  c.fillRect(0, 0, tela.width, tela.height)
  luzesDePorta.set(chave, tela)
  return tela
}
/** Enche de `cor` tudo que está aceso, com a força do globalAlpha: as áreas por igual e as portas num degradê para fora. */
function enche(c: CanvasRenderingContext2D, cor: string) {
  c.fillStyle = cor
  for (const [x0, y0, x1, y1] of iluminadas()) c.fillRect(x0, y0, x1 - x0, y1 - y0)
  enchePortas(c, cor)
}
/** Só o degradê das portas para fora. */
function enchePortas(c: CanvasRenderingContext2D, cor: string, curta = false) {
  for (const [[x0, y0, x1, y1], lado] of portasAcesas()) {
    c.save()
    c.translate(lado < 0 ? x1 : x0, y0 - DERRAMA)
    c.scale(lado, 1)
    c.drawImage(luzDePorta(y1 - y0, cor, curta), 0, 0)
    c.restore()
  }
}
/** Onde há vela de mesa: mesas de refeição (balcão de bar e mesa de apostas ficam sem). `y` é o pé da vela, no fundo do tampo, para não tapar os pratos. */
function velasDeMesa(): { i: number; x: number; y: number }[] {
  return s.pecas.flatMap((p, i) => {
    if (p.tipo !== 'mesa' || p.quebrado || p.k === 'bar' || p.k === 'canto' || p.k === 'apostas' || p.k === 'vaga') return []
    const y = p.k === 'conjunto' ? p.y - 16 - MESA_ARREDONDADA_G.length + 10 : p.y - gradeDe(p).length + 10
    return [{ i, x: p.x, y }]
  })
}
function velaDeMesa(x: number, y: number, k: number) {
  rect('#1b1410', x - 1, y - 1, 3, 1) // pires
  rect('#f4ecd8', x, y - 3, 1, 2)
  rect(Math.floor(tempo / 160 + k) % 3 ? '#ffd23b' : '#ff9a3a', x, y - 5, 1, 2)
}
/** As fontes de chama: meio, alcance da poça de luz e força. A lareira manda; as velas fazem poças pequenas. */
function chamas(h: number): [x: number, y: number, r: number, forca: number, corte?: number, vela?: boolean][] {
  return [
    ...s.pecas.flatMap((p, i): [number, number, number, number][] => p.tipo === 'lareira' && !p.quebrado ? [[p.x, p.y - 4, 92 + chama(i) * 1.5, 1]]
      : p.k === 'braseiro' ? [[p.x, p.y - 8, 52 + chama(i), 0.8]]
      : p.tipo === 'forno' && vivo[i].receita ? [[p.x, p.y - 8, 40 + chama(i), 0.6]] : []),
    ...velasDeMesa().map(({ i, x, y }): [number, number, number, number, undefined, boolean] => [x, y - 2, 36 + chama(i) * 0.6, 0.7, undefined, true]),
    ...lanternasDaParede().flatMap((x, k): [number, number, number, number, number][] => acende(h) && temLanterna(x) ? [[x, fundoEm(x) + 30, 48 + chama(k), 0.7, fundoEm(x) + 16]] : []),
  ]
}
/** Poça de luz redonda, pintada uma vez por cor e depois esticada: criar um degradê por chama a cada quadro pesa. `meio`: onde ela ainda tem 70% da força. */
const pocas = new Map<string, HTMLCanvasElement>()
function poca(cor: string, meio?: number) {
  const chave = `${cor} ${meio}`, pronta = pocas.get(chave)
  if (pronta) return pronta
  const tela = Object.assign(document.createElement('canvas'), { width: 128, height: 128 }), c = tela.getContext('2d')!
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, cor)
  if (meio) g.addColorStop(meio, `${cor}b3`)
  g.addColorStop(1, `${cor}00`)
  c.fillStyle = g
  c.fillRect(0, 0, 128, 128)
  pocas.set(chave, tela)
  return tela
}
/** Salão na penumbra o dia todo, mais escuro à noite, com as poças de luz das chamas. */
function escuridao(h: number) {
  const quente = h < 10 ? ((10 - h) / 2) * 0.12 : h > 16 ? Math.min(1, (h - 16) / 3) * 0.14 : 0
  if (quente) (ctx.fillStyle = `rgba(255,140,40,${quente})`), ctx.fillRect(-ESQ, -FORA, TOTAL, ALTO)
  const noiteCheia = Math.min(1, Math.max(0, (h - ACENDE) / 3.5))
  const escuro = noiteCheia * 0.6, dentro = 0.2 + noiteCheia * 0.16 // dentro de casa nunca é claro como a rua
  const vx = Math.floor(cam.x) - 1, vy = Math.floor(cam.y) - 1 // só o pedaço que a câmera vê: o mundo inteiro pesa na placa de vídeo
  const fontes = chamas(h).filter(([x, y, r]) => naTela([x - r, y - r, x + r, y + r]))
  nctx.save()
  nctx.beginPath()
  nctx.rect(vx, vy, W + 3, H + 3)
  nctx.clip()
  nctx.globalCompositeOperation = 'source-over'
  nctx.clearRect(-ESQ, -FORA, TOTAL, ALTO)
  nctx.fillStyle = `rgba(12,8,36,${escuro})`
  nctx.fillRect(-ESQ, -FORA, TOTAL, ALTO)
  nctx.globalCompositeOperation = 'destination-out'
  const furo = (x: number, y: number, r: number, forca = 1) => {
    nctx.globalAlpha = forca
    nctx.drawImage(poca('#000000', 0.45), x - r, y - r, r * 2, r * 2)
    nctx.globalAlpha = 1
  }
  // o pátio só clareia; as salas trocam o escuro da noite pela penumbra de dentro
  nctx.fillStyle = 'rgba(0,0,0,0.85)'
  for (const [x0, y0, x1, y1] of patio) nctx.fillRect(x0, y0, x1 - x0, y1 - y0)
  // nas portas, a penumbra de dentro vira aos poucos a luz de fora, partindo do mesmo tom do salão: à noite se espalha pela rua; de dia acaba na soleira, para não sombrear a calçada
  enchePortas(nctx, '#000')
  nctx.globalCompositeOperation = 'lighter'
  nctx.globalAlpha = dentro * noiteCheia
  enchePortas(nctx, 'rgb(20,10,28)')
  nctx.globalAlpha = dentro * (1 - noiteCheia)
  enchePortas(nctx, 'rgb(20,10,28)', true)
  nctx.globalAlpha = 1
  const salao = iluminadas().slice(0, -patio.length || undefined) // o pátio é a céu aberto
  nctx.globalCompositeOperation = 'source-over'
  nctx.fillStyle = `rgba(20,10,28,${dentro})`
  for (const [x0, y0, x1, y1] of salao) nctx.clearRect(x0, y0, x1 - x0, y1 - y0), nctx.fillRect(x0, y0, x1 - x0, y1 - y0)
  nctx.globalCompositeOperation = 'destination-out'
  POSTES.forEach(([x, y], k) => escuro && furo(x, y - 18, 44 + chama(k + 4)))
  for (const [x, y] of luzFazenda()) for (let n = 0; n < 2; n++) furo(x, y + 14, 88) // luz forte e firme, dobrada para clarear o terreno todo
  for (const [x, y] of luzPalcos()) furo(x, y, 80) // mais fraca que a dos terrenos: o palco se destaca sem clarear a fazenda
  nctx.fillStyle = 'rgba(0,0,0,0.7)'
  for (const c of casas) nctx.fillRect(-64, c.y * 16 + 32, 48, 48), furo(-40, c.y * 16 + 50, 34) // casas acesas por dentro
  // a lanterna está na face da parede: o clarão dela não sobe para a grama de trás (a parede tem um tile só)
  const semPassar = (c: CanvasRenderingContext2D, corte: number | undefined, pinta: () => void) => {
    if (corte === undefined) return pinta()
    c.save(), c.beginPath(), c.rect(-ESQ, corte, TOTAL, ALTO), c.clip(), pinta(), c.restore()
  }
  for (const [x, y, r, forca, corte] of fontes) semPassar(nctx, corte, () => furo(x, y, r, forca))
  nctx.restore()
  ctx.save()
  ctx.beginPath()
  ctx.rect(vx, vy, W + 3, H + 3)
  ctx.clip()
  ctx.drawImage(noite, -ESQ, -FORA)
  // cor de fogo nas poças (com a cor de luz escolhida, ela no lugar do laranja)
  const cor = corLuz() ?? '#ff9a30'
  ctx.globalCompositeOperation = 'soft-light'
  for (const [x, y, r, forca, corte, vela] of fontes) vela || semPassar(ctx, corte, () => { // vela de mesa só clareia, sem o tom: são dezenas
    ctx.globalAlpha = forca * (0.4 + noiteCheia * 0.2)
    ctx.drawImage(poca(cor), x - r, y - r, r * 2, r * 2)
  })
  ctx.restore()
  if (corLuz() || !escuro) return // a luz colorida entra no lugar do tom de lanterna
  for (const [x, y] of luzPalcos()) { // luz de ribalta: sai do palco grande e se espalha na plateia
    const g = ctx.createRadialGradient(x, y, 0, x, y, 84)
    g.addColorStop(0, `rgba(255,200,90,${escuro * 0.25})`)
    g.addColorStop(1, 'rgba(255,200,90,0)')
    ctx.fillStyle = g
    ctx.fillRect(x - 84, y - 84, 168, 168)
  }
}

// ---------------------------------------------------------------- câmera: WASD ou setas
const CAM_Y = 14 // a taverna inteira na tela; W/S só saem daqui do dia da expansão em diante (limitesCameraY)
const prendeX = (x: number) => nivelZoom === ZOOMS.length - 1 ? LARGO - W : Math.max(diaAberto() >= MAIS_PLOTS_DESDE ? -240 : diaAberto() >= FAZENDA_DESDE ? -80 : 0, Math.min((diaAberto() >= MAIS_PLOTS_DESDE ? LARGO : diaAberto() >= FAZENDA_DESDE ? MW + 240 : diaAberto() >= EXPANSAO_DESDE ? MW + 80 : MW) - W, x)) // do dia FAZENDA_DESDE anda 5 tiles a mais para cada lado, passando da fazenda; do dia MAIS_PLOTS_DESDE, mais 10 à esquerda e 18 à direita; o cenário da direita também só abre no dia da expansão
const prendeY = (y: number) => {
  const mapa = ZOOMS[ZOOMS.length - 1][1], [cima, baixo] = limitesCameraY(diaAberto(), CAM_Y)
  const [min, max] = diaAberto() >= (nivelZoom > ZOOM_NORMAL ? MAIS_PLOTS_DESDE : FILEIRA_DESDE) ? [(MH - mapa) / 2, (MH + mapa) / 2 - H] : [cima, baixo + 180 - H] // afastado, do dia MAIS_PLOTS_DESDE (de perto, só com a segunda fileira de salas): alcança tudo que o zoom do mapa inteiro mostra
  return max < min ? (min + max) / 2 : Math.min(max, Math.max(min, y)) // afastado antes do dia FAZENDA_DESDE: a altura toda já está na tela, fica no meio
}
const fimLiberado = Math.max(...s.areas.filter((k) => k < PLOT_0).map((k) => caixaArea(k)[2])) // borda direita da parte já liberada do salão
const cam = { x: Math.min(MW - W, Math.max(0, fimLiberado - W)), y: CAM_Y } // começa com a borda direita no fim do que está liberado: nada trancado à direita. Y no meio da taverna
const DIRECOES: Record<string, Ponto> = { a: [-1, 0], arrowleft: [-1, 0], d: [1, 0], arrowright: [1, 0], w: [0, -1], arrowup: [0, -1], s: [0, 1], arrowdown: [0, 1] }
const teclas = new Set<string>()
addEventListener('keydown', (e) => { const k = e.key.toLowerCase(); 
  if (e.ctrlKey || e.metaKey || e.altKey) return teclas.clear() // atalho do navegador; no Mac, com Cmd, o keyup da letra nem chega
  if (!(k in DIRECOES) || arrumando || (e.target as HTMLElement).closest?.('input')) return // arrumando: câmera parada, as setas movem a peça
  if (modal.hidden) return teclas.add(k), e.preventDefault()
  if (k.startsWith('arrow')) e.preventDefault(), caixa.scrollBy(DIRECOES[k][0] * 40, DIRECOES[k][1] * 40) // painel aberto: as setas rolam ele
})
addEventListener('keyup', (e) => (e.key === 'Meta' ? teclas.clear() : teclas.delete(e.key.toLowerCase())))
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
  if (!ZOOMS[novo] || diaAberto() < ZOOMS[novo][3]) return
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
  if (modal.hidden) for (const k of teclas) (dx += DIRECOES[k][0]), (dy += DIRECOES[k][1])
  cam.x = prendeX(cam.x + dx * 150 * seg)
  cam.y = prendeY(cam.y + dy * 150 * seg)
}

// ---------------------------------------------------------------- rua: árvores, canteiros, lampiões e quem passa
const naFazenda = ([x, y]: Ponto) => x > MW && x < 648 && y > -32 && y < 264 // árvore, arbusto e poça não nascem em cima dos terrenos
/** Vegetação da orla que a câmera só alcança do dia FAZENDA_DESDE em diante: grade de pontos tremida, fora da rua. */
const ORLA = Array.from({ length: 156 }, (_, k): Ponto => [-84 + (k % 13) * 64 + ((k * 37) % 29) - 14, -160 + ((Math.floor(k / 13) + 1) % 12 - 1) * 58 + ((k * 53) % 31) - 15]) // a última volta é a fileira de cima de todas
  .filter(([x, y]) => x > 110 && x < 645 && (y < -104 || y > 322))
/** Mato das pontas do mapa, que só aparecem do dia MAIS_PLOTS_DESDE em diante: quatro fileiras atrás das casas e sete depois da fazenda (as duas últimas, depois da estrada). */
const COLUNAS_MATO = [-152, -112, 736, 776, 816, 856, 906, 964, -232, -192, 986]
const PONTAS = Array.from({ length: 12 * COLUNAS_MATO.length }, (_, k): Ponto => { const c = k % COLUNAS_MATO.length, l = Math.floor(k / COLUNAS_MATO.length) - 1; return [COLUNAS_MATO[c] + ((c * 17 + l * 29) % 21) - 10, -150 + l * 58 + (c % 2) * 28 + ((c * 31 + l * 13) % 19) - 9] })
/** Móveis de cada casa, em pixels a partir do canto dela: cama e fogo na parede de cima, mesa embaixo. */
const MOVEIS_CASA: [Grid, number, number][][] = [
  [[props.N, 25, 46], [props.k, 48, 46], [MESA_G, 27, 74], [CADEIRA_G, 43, 76]],
  [[props.k, 32, 46], [props.E, 55, 44], [MESA_REDONDA_G, 28, 76], [CADEIRA_G, 44, 77]],
  [[props.B, 24, 46], [props.k, 48, 46], [props.R, 26, 74]],
]
const ARVORES: Ponto[] = ([...ORLA.filter((_, k) => k % 3), ...PONTAS.filter((_, k) => k % 3), [670, -128], [704, -76], [666, -30], [698, 34], [664, 74], [686, 142], [662, 226], [700, 262], [676, 330], [706, 372], // à direita da fazenda
  [14, 44], [118, 30], [14, 134], [124, 200], [140, 176],
  [16, -52], [120, -14], [132, -66], [196, -30], [268, -58], [330, -22], [402, -50], [456, -18], [18, 262], [126, 280], [184, 258], [250, 290], [318, 262], [386, 284], [448, 256],
  [506, -40], [544, -68], [532, 6], [500, 62], [546, 92], [512, 142], [540, 186], [498, 228], [536, 274], [588, -44], [622, -8], [580, 34], [616, 84], [578, 122], [624, 164], [586, 212], [614, 262],
  [500, -62], [614, -60], [498, 294], [560, 300], [618, 292]] as Ponto[]).filter((p) => !naFazenda(p)) // y < 0, y > 208 e x > 480: cenário que a câmera alcança do dia 10
const COM_MACA = ARVORES.map(() => Math.random() < 0.4), SEM_MACA = arvore()
const TRONCOS = COM_MACA.map((maca) => (maca ? arvore(true) : SEM_MACA))
const colhidas = new Set<number>() // macieiras já colhidas hoje: voltam a dar no dia seguinte
const MACAS_POR_ARVORE = 2
const MACA = RECEITAS.find((r) => r.id === 'maca-crua')!
const temMaca = (k: number) => COM_MACA[k] && !colhidas.has(k) && !semArvore(...ARVORES[k])
/** Onde se fica em pé para colher. */
const peDaArvore = (k: number): Ponto => [ARVORES[k][0], ARVORES[k][1] + 6]
const indoColher = (k: number) => [henridu.tarefa, ...limpezas].some((t) => t?.tipo === 'maca' && t.k === k)
/** Dá para o Henridu chegar ao pé da árvore? Atrás da taverna e no quintal das casas ninguém anda. */
function alcanca(k: number) {
  const [x, y] = peDaArvore(k), fim = rota([henridu.x, henridu.y], [x, y]).at(-1)
  return !!fim && Math.hypot(fim[0] - x, fim[1] - y) < 4
}
/** Segredo: clicar numa macieira manda o Henridu até lá colher; as maçãs vão para o balcão. Fica fora de alvo() para o cursor não entregar. */
function macieira(x: number, y: number): (() => void) | undefined {
  const k = ARVORES.findIndex(([ax, ay], k) => temMaca(k) && naCaixa([x, y], [ax, ay - 8], 14, 28)) // só a copa
  if (k < 0 || (lugarPara(MACA, MACAS_POR_ARVORE) === undefined && alvo(x, y))) return // sem balcão para as maçãs, a árvore não fica na frente do lote à venda
  return () => {
    if (indoColher(k)) return avisar('Henridu is on his way to the tree.')
    if (lugarPara(MACA, MACAS_POR_ARVORE) === undefined) return som.erro(), avisar(semLugar(MACA))
    if (!alcanca(k)) return som.erro(), avisar('Henridu can\'t get to that tree.')
    limpezas.push({ tipo: 'maca', k })
    som.serve()
    acenaHenridu()
  }
}
function colheMaca(k: number, fazendeiro = false) {
  if (!temMaca(k) || !guarda(MACA, MACAS_POR_ARVORE, fazendeiro)) return // sem lugar: as maçãs continuam no pé
  colhidas.add(k)
  const [x, y] = ARVORES[k]
  som.poe()
  explode(x, y - 24, 10, ['#b93f3f', '#eac19d', '#7a844d'], 30)
  flutua(`+${MACAS_POR_ARVORE} apples`, x, y - 34, '#a8b46a')
}
const CANTEIROS = ([...[ORLA, PONTAS].flatMap((g) => g.filter((_, k) => k % 3 === 0)).map((p, k) => [k % 2 ? 'u' : 'l', p]),
  ['u', [696, -112]], ['l', [660, -70]], ['l', [694, -8]], ['u', [666, 22]], ['u', [706, 92]], ['l', [660, 122]], ['u', [664, 178]], ['l', [698, 200]], ['u', [672, 280]], ['l', [704, 312]], // à direita da fazenda
  ['u', [100, 40]], ['u', [140, 40]], ['l', [104, 178]], ['l', [20, 84]], ['u', [22, 200]], ['l', [112, 156]],
  ['u', [104, -48]], ['l', [226, -12]], ['u', [300, -44]], ['l', [366, -70]], ['u', [430, -72]], ['u', [110, 244]], ['l', [22, 226]], ['l', [214, 236]], ['u', [286, 248]], ['l', [352, 240]], ['u', [418, 238]],
  ['u', [500, -8]], ['l', [528, 44]], ['u', [502, 98]], ['l', [548, 132]], ['u', [502, 180]], ['l', [530, 226]], ['l', [600, 20]], ['u', [598, 142]], ['l', [566, 178]], ['u', [570, 254]]] as [string, Ponto][]).filter(([, p]) => !naFazenda(p))
/** Os canteiros que cabem lá fora: some o que encostaria o desenho inteiro (não só o pé) numa parede, com 2 px de folga. */
const canteiros = () => {
  const paredes = predios()
  return CANTEIROS.filter(([k, [x, y]]) => {
    const [a, b, c, d] = contorno(props[k])
    return !construido(x, y) && !paredes.some(([x0, y0, x1, y1]) => x + c > x0 - 2 && x + a < x1 + 2 && y + d > y0 - 2 && y + b < y1 + 2)
  })
}
const BANCA: Ponto = [110, 88] // barraca da especial
const POCAS = ([[40, 30], [70, 150], [124, 116], [20, 176], [60, 80], [96, 136], [44, -40], [150, -50], [240, -70], [380, -24], [66, 240], [160, 232], [290, 270], [420, 262], [524, 76], [520, 206]] as Ponto[]).filter((p) => !naFazenda(p))
const naCaixa = ([x, y]: Ponto, [px, py]: Ponto, w = 10, h = 26) => x >= px - w && x <= px + w && y >= py - h && y <= py
type Passante = Ator & { quem: Anao; traje: number; viu?: boolean }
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
    const quem = sorteia(fas.length ? fas : (s.dia >= VIP_DESDE ? ANOES : COMUNS).filter((a) => !deFora(a) || s.dia >= GOBLIN_CLIENTE_DESDE))
    passantes.push({ quem, traje: veste(quem), x, y: de[1], rota: [[x, ate[1]]] })
  }
  for (const p of [...passantes]) {
    if (!p.viu && Math.abs(p.y - PORTA[1]) < 3) { // passou na frente da porta: lê o cardápio
      p.viu = true
      if (aberto() && Math.random() < chanceEntrar(famaAgora()) * movimento() && entra(p)) {
        passantes.splice(passantes.indexOf(p), 1)
        gesto('aceno', p.x, p.y - 18)
        continue
      }
    }
    if (anda(p, 28 * dt)) passantes.splice(passantes.indexOf(p), 1)
  }
}
/** Quadro-negro na porta: os pratos que estão no balcão agora. */
function quadroNegro([x, y]: Ponto) {
  rect('#8a5b2c', x - 11, y - 5, 2, 5) // mais largo: cabem 3 pratos por linha
  rect('#8a5b2c', x + 9, y - 5, 2, 5)
  rect('#2c1e1b', x - 13, y - 20, 26, 16)
  rect('#523f3a', x - 12, y - 19, 24, 14)
  const pratos = [...new Set(vivo.flatMap((v) => (v.prato ? [v.prato.receita] : [])))].slice(0, 6)
  if (!pratos.length) rect('#f4ecd3', x - 6, y - 12, 12, 1)
  pratos.forEach((r, k) => desenha(pequena(icone(r.icone)), x - 7 + (k % 3) * 7, y - 12 + Math.floor(k / 3) * 6))
}
/** Portas da rua: cada uma abre quando alguém chega perto, com sininho. Aberta, sobram só o batente e as duas folhas viradas para dentro. */
const portaAberta: boolean[] = []
function porta() {
  portasDaRua().forEach(([, y0, , y1], n) => {
    const meio = (y0 + y1) / 2, perto = clientes.some((c) => Math.abs(c.x - PORTA[0]) < 22 && Math.abs(c.y - meio) < (y1 - y0) / 2 + 6)
    if (perto && !portaAberta[n]) som.sino()
    portaAberta[n] = perto
    rect('#70594c', 160, y0 - 3, 16, 3) // batente de cima, mais grosso; o de baixo foi tirado
    const { modo } = portasRua()[n]
    if (modo !== 'both') { // plaquinha: seta verde na de entrar, vermelha na de sair
      const sai = modo === 'out', cor = sai ? '#d67059' : '#a6b26c', y = y0 - 11
      rect('#2c1e1b', 161, y - 1, 14, 8), rect('#533f3a', 162, y, 12, 6)
      rect(cor, 164, y + 2, 8, 2)
      for (let k = 0; k < 2; k++) rect(cor, sai ? 165 + k : 170 - k, y + 1 - k, 1, 4 + k * 2)
    }
    if (perto) { // aberta para dentro: as duas folhas giram na dobradiça, uma para cada lado do vão
      for (const y of [y0, y1 - 3]) {
        rect('#2c1e1b', 176, y - 1, 14, 5) // contorno
        rect(MADEIRA.n, 177, y, 12, 3) // a folha vista de lado
        rect(MADEIRA.N, 177, y, 12, 1) // luz em cima
        for (const fx of [180, 186]) rect('#745d4f', fx, y, 1, 3) // cintas de ferro
        rect('#2c1e1b', 175, y, 2, 2) // dobradiça
      }
      return
    }
    for (let y = y0; y < y1; y += 16) { // cada folha: moldura, tábuas com veio, duas cintas de ferro com rebites
      rect('#2c1e1b', 160, y, 16, 16)
      rect(MADEIRA.n, 161, y + 1, 14, 14)
      for (const x of [164, 168, 172]) rect(MADEIRA.d, x, y + 1, 1, 14)
      rect(MADEIRA.N, 161, y + 1, 14, 1)
      for (const fy of [y + 3, y + 11]) {
        rect('#3a2c28', 161, fy, 14, 2)
        rect('#745d4f', 161, fy, 14, 1)
        rect('#2c1e1b', 162, fy + 1, 1, 1), rect('#2c1e1b', 173, fy + 1, 1, 1)
      }
    }
    for (let y = y0 + 16; y < y1; y += 32) { // cada par: fresta e argolas
      rect('#2c1e1b', 160, y - 1, 16, 2)
      rect('#e5b74b', 167, y - 4, 2, 2), rect('#e5b74b', 167, y + 2, 2, 2)
      rect('#93671d', 167, y - 3, 2, 1), rect('#93671d', 167, y + 3, 2, 1)
    }
  })
}
/** Tudo que é céu aberto: a rua e a grama em volta da taverna. */
function pintaFora(cor: string) {
  ctx.fillStyle = cor
  ctx.beginPath()
  ctx.rect(-ESQ, -FORA, ESQ + 160, ALTO)
  for (const c of casas) ctx.rect(-80, c.y * 16, 80, 96) // dentro das casas não
  ctx.rect(160, -FORA, LARGO - 160, FORA)
  ctx.rect(160, MH, LARGO - 160, FORA)
  ctx.rect(MW, 0, LARGO - MW, MH)
  for (const [x0, y0, x1, y1] of [...semSobra(), ...fechos()]) ctx.rect(x0, y0, x1 - x0, y1 - y0) // nem dentro dos anexos
  for (const [x, y] of gramaNaPlanta()) ctx.rect(x * 16, y * 16, 16, 16) // onde a parede de 2 tiles virou de 1: é grama, o tempo chega até a parede
  ctx.fill('evenodd')
}
/** Os tiles que eram a linha de cima de uma parede dupla e hoje são grama (ver `aparado`), sem repetir os que duas salas dividem. */
function gramaNaPlanta(): Ponto[] {
  const linhas: [number, number, number][] = [[10, 29, 0], ...salas.map(({ tiles: [a, b, c] }): [number, number, number] => [a, c, b])]
  return [...new Map(linhas.flatMap(([a, c, y]) => Array.from({ length: c - a + 1 }, (_, i): Ponto => [a + i, y])).filter(([x, y]) => aparado(x, y)).map((p) => [p.join(), p])).values()]
}
/** Espalha `n` gotas ou flocos pelo mundo, só onde é céu aberto. Os passos 0.7549 e 0.5698 (sequência R2) espalham sem formar linhas. */
function caindo(n: number, pos: (k: number) => Ponto, desenhaUm: (x: number, y: number, k: number) => void) {
  for (let k = 0; k < n; k++) {
    const [px, py] = pos(k), x = Math.floor(px % TOTAL) - ESQ, y = Math.floor(py % ALTO) - FORA
    if (x < cam.x - 4 || x > cam.x + W + 4 || y < cam.y - 6 || y > cam.y + H + 4) continue // fora da câmera
    if (ceuAberto(x, y)) desenhaUm(x, y, k)
  }
}
const ceuAberto = (x: number, y: number) => aparado(Math.floor(x / 16), Math.floor(y / 16)) || (x < 160 && !emCasa(x, y) && !salaEm(x, y) && !fechos().some((c) => dentro([x, y], c))) || x >= MW || (x >= 160 && (y < -4 || y >= MH || (y < 16 && tileDaPlanta(Math.floor(x / 16), 0) === ',')) && !construido(x, y))

// ---------------------------------------------------------------- vida lá fora: tudo sai do relógio do desenho (`tempo`), sem guardar estado; só o passarinho lembra que se assustou
/** No alto da parede, acima de cada fogo da taverna, e nas casas da rua. `acesa`: solta fumaça agora. */
function chamines(): [x: number, y: number, acesa: boolean][] {
  const nossas = s.pecas.flatMap((p, i): [number, number, boolean][] => {
    if (!['lareira', 'forno', 'fornalha'].includes(p.tipo) || p.x < 160 || p.y > MH) return []
    let y = fundoEm(p.x)
    while (y > 24 - FORA && construido(p.x, y - 8)) y -= 8 // sala em cima: a chaminé atravessa e sai no telhado dela
    return [[p.x, y, p.tipo === 'lareira' || (!!vivo[i].receita && vivo[i].t >= 0 && !pronto(vivo[i]))]]
  })
  return [...nossas, ...casas.map((c, k): [number, number, boolean] => [k % 2 ? -26 : -56, c.y * 16, k % 3 !== 1])]
}
function fumaca() {
  chamines().forEach(([x, y, acesa], n) => {
    if (!acesa || !naTela([x - 8, y - 48, x + 24, y])) return
    for (let k = 0; k < 6; k++) {
      const t = (tempo / 3600 + k / 6 + n * 0.13) % 1, l = 3 + Math.round(t * 7) // sobe, abre, vai com o vento e some
      rect('#f1e8d0' + Math.round((1 - t) * 170).toString(16).padStart(2, '0'), x - l / 2 + Math.sin(tempo / 700 + k * 2 + n) * 2 + t * t * 16, y + 4 - l / 2 - t * 42, l, l)
    }
  })
}
function vagalumes(h: number) {
  if (s.chuva || s.neve) return
  const forca = Math.min(1, h - ACENDE)
  caindo(450, (k) => [k * 0.7549 * TOTAL + Math.sin(tempo / 1500 + k) * 16 + TOTAL, k * 0.5698 * ALTO + Math.cos(tempo / 1900 + k * 2.3) * 11 + ALTO], (x, y, k) => {
    const brilho = Math.sin(tempo / 420 + k * 1.9) * forca
    if (brilho < 0.15) return
    rect('#f3d786' + Math.round(brilho * 60).toString(16).padStart(2, '0'), x - 1, y - 1, 3, 3)
    rect('#f3d785', x, y, 1, 1)
  })
}
const POUSOS = ARVORES.filter((_, k) => k % 2 === 0).map(([x, y], k): Ponto => [x + 9 + (k % 3) * 4, y + 5])
const susto: (number | undefined)[] = []
/** De manhã, com tempo bom: uns ciscam perto das árvores e levantam voo quando alguém chega perto, outros cruzam o mapa em bando. */
function passarinhos(h: number) {
  if (s.chuva || s.neve) return
  const gente = [henridu, ...ajudantes, ...clientes, ...passantes]
  const asas = (x: number, y: number, k: number) => { const cima = Math.floor(tempo / 110 + k) % 2; rect('#3a2c29', x - 1, y, 3, 1), rect('#53403a', x - 3, y - (cima ? 1 : -1), 2, 1), rect('#53403a', x + 2, y - (cima ? 1 : -1), 2, 1) }
  POUSOS.forEach(([x, y], k) => {
    if (h > 9.5 + (k % 5) * 0.4 || !naTela([x, y - 60, x + 70, y]) || !ceuAberto(x, y)) return // vão embora aos poucos
    if (susto[k] === undefined && gente.some((g) => Math.hypot(g.x - x, g.y - y) < 22)) susto[k] = tempo
    const voo = susto[k] === undefined ? undefined : tempo - susto[k]!
    if (voo !== undefined) return voo > 20000 ? void (susto[k] = undefined) : voo < 2000 ? asas(Math.round(x + voo * 0.035), Math.round(y - voo * 0.03), k) : undefined
    const passo = Math.floor(tempo / 220 + k * 3) % 11, pulo = passo === 0 ? 1 : 0, bica = passo > 6 && passo % 2 // cisca, para e dá um pulinho
    rect('#786153', x - 2, y - 3 - pulo, 4, 2), rect(k % 2 ? '#d6705a' : '#53748a', x, y - 2 - pulo, 2, 1) // corpo e peito
    rect('#786153', x + 1, y - (bica ? 3 : 5) - pulo, 2, 2), rect('#deb151', x + 3, y - (bica ? 2 : 4) - pulo, 1, 1) // cabeça e bico
  })
  for (let k = 0; k < 9; k++) {
    const bando = Math.floor(k / 3), lugar = k % 3, x = Math.floor((tempo * 0.045 + bando * 610) % (TOTAL + 60)) - ESQ - 30 - lugar * 7, y = Math.round(-150 + bando * 210 + Math.sin(tempo / 900 + bando) * 6 + (lugar === 2 ? 6 : lugar * -6))
    if (naTela([x, y, x, y]) && ceuAberto(x, y)) asas(x, y, k)
  }
}
function chuvaNoChao() {
  if (!s.chuva) return
  POCAS.forEach(([x, y], k) => {
    if (construido(x, y)) return
    rect('#53758a90', x - 6, y - 1, 12, 3)
    rect('#82a7b380', x - 4, y - 2, 8, 1)
    const t = (tempo / 500 + k * 0.37) % 1 // respingo abrindo
    rect('#f1e8cf', x - 1 - Math.round(t * 4), y, 1, 1), rect('#f1e8cf', x + Math.round(t * 4), y, 1, 1)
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
  ctx.fillStyle = '#fbf3da'
  caindo(1690, (k) => [k * 0.7549 * TOTAL + Math.sin(tempo / 900 + k) * 6 + TOTAL, k * 0.5698 * ALTO + tempo * 0.02], (x, y, k) => ctx.fillRect(x, y, k % 3 ? 1 : 2, k % 3 ? 1 : 2))
}
function chuvaNoAr() {
  if (!s.chuva) return
  pintaFora('rgba(30,40,70,.18)')
  ctx.fillStyle = '#82a6b3a0'
  caindo(965, (k) => [k * 0.7549 * TOTAL + tempo * 0.02, k * 0.5698 * ALTO + tempo * 0.3], (x, y) => ctx.fillRect(x, y, 1, 4))
}
function poste(x: number, y: number, acesa: boolean, cor = '#e5b74b') {
  rect('#2c1e1b', x - 1, y - 20, 3, 20)
  rect('#2c1e1b', x - 4, y - 26, 9, 7)
  rect(acesa ? cor : '#765e51', x - 3, y - 25, 7, 5)
}

/** Balão de humor: coração servido, raiva saindo com fome, ampulheta esperando demais. */
const EMOTES: Record<Emote, [string, string[]]> = {
  amor: ['#b93f3f', ['.rr.rr.', 'rrrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...']],
  bravo: ['#b93f3f', ['r..r..r', '.r.r.r.', '..rrr..', 'rrr.rrr', '..rrr..', '.r.r.r.']],
  sozinho: ['#b93f3f', ['.rrrrr.', 'r.p.rrr', 'rpppr.r', 'r.rp.pr', 'rrr.ppr', '.rrrrr.']], // proibido grupo: gente (p) cortada pela faixa
  joinha: ['#79854d', ['...r...', '..rr...', 'rrrrrr.', 'rrrrrrr', 'rrrrrr.', 'rrrrr..']], // gostou (nota boa, não ótima)
  meh: ['#bf8b31', ['.rrrrr.', 'rr.r.rr', 'rrrrrrr', 'r.....r', 'rrrrrrr', '.rrrrr.']], // mais ou menos: boca reta
  ruim: ['#88412b', ['rrrrr..', 'rrrrrr.', 'rrrrrrr', 'rrrrrr.', '..rr...', '...r...']], // não gostou: joinha para baixo
  lotado: ['#b93f3f', ['p.p.p.p', 'ppppppp', 'ppppppp', '.......', 'rrrrrrr', '.......']], // gente demais: multidão riscada
  espera: ['#b44443', ['rrrrrrr', '.r...r.', '..r.r..', '..r.r..', '.r.r.r.', 'rrrrrrr']], // ampulheta: a paciência está acabando
}
function emote(e: Emote, x: number, base: number) {
  const [cor, linhas] = EMOTES[e]
  rect('#2c1e1b', x - 6, base - 10, 13, 10)
  rect('#fdf5dc', x - 5, base - 9, 11, 8)
  rect('#fdf5dc', x - 1, base - 1, 2, 2)
  linhas.forEach((l, y) => [...l].forEach((ch, k) => ch !== '.' && rect(ch === 'p' ? '#70594c' : cor, x - 3 + k, base - 8 + y, 1, 1)))
}

/** Sprites largados nos terrenos de cacareco. */
const LIXO = { barril: velho(props.B, true), mesa: velho(MESA_G), cadeira: velho(CADEIRA_G, true), balcao: velho(BALCAO_G), barrilEmPe: velho(props.B) }
/** Um lado do ringue grande: dois postes e duas cordas, a de cima em `y`. */
function cercaGrande(chao: Chao, x0: number, x1: number, y: number) {
  const K = '#2c1e1b', passo = (x1 - x0 - 5) / Math.max(1, Math.round((x1 - x0) / 64))
  const postes = Array.from({ length: Math.round((x1 - x0 - 5) / passo) + 1 }, (_, n) => Math.round(x0 + n * passo))
  if (chao === 'grama') { // cerca rústica de madeira: duas tábuas e estacas pontudas
    for (const d of [0, 6]) rect(K, x0 + 2, y + d - 1, x1 - x0 - 4, 4), rect('#9b6836', x0 + 2, y + d, x1 - x0 - 4, 2), rect('#c2874b', x0 + 2, y + d, x1 - x0 - 4, 1)
    for (let x = x0; x <= x1 - 4; x += (x1 - x0 - 4) / Math.round((x1 - x0) / 10)) { const e = Math.round(x); rect(K, e, y - 3, 4, 14), rect(K, e + 1, y - 4, 2, 1), rect('#795129', e + 1, y - 3, 2, 13), rect('#c2874b', e + 1, y - 3, 1, 13) }
  } else if (chao === 'pedra') { // correntes de ferro entre pilares de pedra
    for (const d of [1, 7]) for (let x = x0 + 4; x < x1 - 4; x += 4) { const cai = Math.round(Math.sin((((x - x0) % passo) / passo) * Math.PI) * 2); rect(K, x, y + d + cai - 1, 4, 3), rect('#baa68a', x + 1, y + d + cai - 1, 2, 1), rect('#8f7d65', x, y + d + cai, 1, 1), rect('#8f7d65', x + 3, y + d + cai, 1, 1) }
    for (const x of postes) rect(K, x - 1, y - 4, 7, 16), rect('#8f7d65', x, y - 3, 5, 14), rect('#b6a386', x, y - 3, 5, 3), rect('#765f52', x, y + 3, 5, 1), rect('#765f52', x + 2, y + 4, 1, 7), rect(K, x + 1, y - 7, 3, 3), rect('#baa68a', x + 2, y - 6, 1, 2)
  } else { // areia: as cordas do ringue, na cor da cortina
    const c = cortina()
    for (const d of [0, 5]) rect(c?.c ?? '#b93e3e', x0 + 4, y + d, x1 - x0 - 8, 1), rect(c?.C ?? '#6d2f23', x0 + 4, y + d + 1, x1 - x0 - 8, 1)
    for (const x of postes) rect(K, x, y - 4, 5, 15), rect('#9b6836', x + 1, y - 3, 3, 13), rect('#c2874b', x + 1, y - 3, 1, 13), rect('#e5b74b', x + 1, y - 3, 3, 2)
  }
}
/** Os lados da cerca, entre a de trás e a da frente. */
function ladosDaCerca(chao: Chao, x0: number, x1: number, y0: number, y1: number) {
  for (const x of [x0 + 1, x1 - 3]) {
    if (chao === 'pedra') for (let y = y0; y < y1; y += 4) rect('#2c1e1b', x, y, 2, 4), rect('#baa68a', x, y + 1, 2, 2)
    else rect(chao === 'grama' ? '#9b6836' : cortina()?.c ?? '#b93e3e', x, y0, 2, y1 - y0), rect(chao === 'grama' ? '#795129' : cortina()?.C ?? '#6d2f23', x + 1, y0, 1, y1 - y0)
  }
}
/** A parte parada de um terreno, desenhada uma vez numa tela própria, 1 pixel por pixel do mundo, e depois só copiada. `chave`: tudo que muda o desenho. */
const assados = new Map<string, HTMLCanvasElement>()
function assado(chave: string, [x0, y0, x1, y1]: Caixa, pinta: () => void) {
  const id = `${chave} ${x0} ${y0} ${x1}`, folga = 8
  let tela = assados.get(id)
  if (!tela) {
    tela = Object.assign(document.createElement('canvas'), { width: x1 - x0 + 2 * folga, height: y1 - y0 + 2 * folga })
    const c = tela.getContext('2d')!, antes = ctx
    c.translate(folga - x0, folga - y0)
    c.imageSmoothingEnabled = false
    ctx = c
    try { pinta() } finally { ctx = antes }
    assados.set(id, tela)
  }
  ctx.drawImage(tela, x0 - folga, y0 - folga)
}
/** Chão e conteúdo de um terreno da fazenda, abandonado ou já comprado. */
function terreno(k: number) {
  const [x0, y0, x1, y1] = caixaArea(k), p = s.fazenda[k], w = x1 - x0, h = y1 - y0
  const moldura = () => {
    rect('#2c1e1b', x0, y0, w, 3), rect('#2c1e1b', x0, y1 - 4, w, 4), rect('#2c1e1b', x0, y0, 3, h), rect('#2c1e1b', x1 - 3, y0, 3, h) // moldura
    rect('#c2874b', x0 + 1, y0 + 1, w - 2, 1), rect('#ae7740', x0 + 1, y1 - 3, w - 2, 2), rect('#ae7740', x0 + 1, y0 + 1, 1, h - 2), rect('#ae7740', x1 - 2, y0 + 1, 1, h - 2)
    for (const x of [x0, x1 - 4]) for (const y of [y0 - 1, y1 - 6]) rect('#2c1e1b', x, y, 4, 6), rect('#c38150', x + 1, y + 1, 2, 4)
  }
  const sulcos = (terra: string, claro: string, fundo: string) => {
    rect(terra, x0, y0, w, h)
    for (let y = y0 + 4; y + 18 < y1; y += 24) rect(claro, x0 + 3, y + 10, w - 6, 5), rect(fundo, x0 + 3, y + 15, w - 6, 3)
  }
  if (!p) {
    if (k >= 15) return // terreno novo: fica o cenário, só com o preço por cima (avisosFazenda)
    if (abandonado(k) === 'podre') {
      sulcos('#53403b', '#786154', '#3b2c29')
      for (let n = 0; n < 9; n++) {
        const x = x0 + 12 + (n % 3) * 20, y = y0 + 17 + Math.floor(n / 3) * 24, v = (n * 7 + k) % 4
        if (v === 0) rect('#2c1e1b', x - 6, y - 8, 12, 9), rect('#8d6d22', x - 5, y - 7, 10, 7), rect('#354b2e', x - 2, y - 7, 1, 7), rect('#354b2e', x + 2, y - 7, 1, 7), rect('#3b2d29', x - 1, y - 5, 4, 4), rect('#a5b26c', x - 5, y - 7, 3, 2), rect('#566e3f', x - 1, y - 10, 2, 3) // abóbora mofada
        else if (v !== 3) { // pé seco, tombado
          rect('#2c1e1b', x - 1, y - 12, 3, 13), rect('#92681d', x, y - 11, 1, 12)
          rect('#8e7e66', x + 1, y - 12, 5, 2), rect('#8d6d23', x + 5, y - 10, 2, 5), rect('#8e7e66', x - 5, y - 8, 4, 2), rect('#8d6d23', x - 6, y - 6, 2, 4)
        } else rect('#3b2d2a', x - 5, y - 2, 10, 3), rect('#8d6d23', x - 4, y - 2, 6, 1), rect('#8d6d23', x + 1, y - 1, 4, 1) // caído no chão
      }
      for (let n = 0; n < 3; n++) rect('#2c1e1b', x0 + 32 + Math.sin(tempo / 400 + n * 2 + k) * 20, y0 + 40 + Math.cos(tempo / 300 + n * 3) * 26, 1, 1) // moscas
    } else {
      rect('#796154', x0, y0, w, h)
      for (let n = 0; n < 14; n++) rect(n % 2 ? '#54403b' : '#796254', x0 + 3 + ((n * 23 + k * 5) % (w - 8)), y0 + 4 + ((n * 37 + k * 11) % (h - 8)), 4, 2)
      const lixo = (g: Grid, x: number, y: number) => { sombra(x0 + x, y0 + y, 14); desenha(g, x0 + x, y0 + y) }
      lixo(LIXO.balcao, 18, 24), lixo(LIXO.barril, 46, 30), lixo(LIXO.mesa, 42, 53), lixo(LIXO.cadeira, 16, 48), lixo(LIXO.barrilEmPe, 20, 74)
      rect('#2c1e1b', x0 + 38, y0 + 62, 18, 5), rect('#796255', x0 + 39, y0 + 63, 16, 3), rect('#2c1e1b', x0 + 42, y0 + 68, 16, 5), rect('#7a6255', x0 + 43, y0 + 69, 14, 3) // tábuas soltas
    }
    for (let x = x0; x < x1; x += 10) if ((x * 3 + k * 7) % 5) rect('#2c1e1b', x, y0 - 3, 4, 8), rect('#7a6355', x + 1, y0 - 2, 2, 6) // cerca quebrada
    rect('#7a6355', x0 + 2, y0, 22, 1), rect('#7a6355', x0 + 36, y0 + 1, 18, 1)
    return
  }
  if (p.uso === 'patio') return // o piso já está no fundo (pintaFundo)
  if (p.uso === 'palco') { // no palco gigante, cada metade desenha o todo
    const [x0, y0, x1, y1] = caixaGrande(k), w = x1 - x0, h = y1 - y0
    return assado(`palco ${s.corPalco}`, [x0, y0, x1, y1], () => {
    rect('#765f52', x0, y0, w, h)
    for (let y = y0; y < y1; y += 8) for (let x = x0 + ((y / 8) & 1 ? 0 : 6); x < x1; x += 12) rect('#8f7d65', x, y, Math.min(10, x1 - x), 6)
    const y = y1 - 24 // pé do tablado (posPalco)
    rect('#2c1e1b', x0 + 1, y - 46, w - 2, 50)
    for (let x = x0 + 2; x < x1 - 2; x += 4) rect(cortina()?.c ?? '#882833', x, y - 41, 3, 30), rect(cortina()?.C ?? '#4d221e', x + 3, y - 41, 1, 30)
    rect('#e2b54d', x0 + 2, y - 45, w - 4, 2)
    for (let x = x0 + 4; x < x1 - 4; x += 6) rect('#e2b54d', x, y - 43, 4, 2), rect('#f6da89', x + 1, y - 44, 2, 2) // luzinhas na borda, sempre acesas
    rect('#c2874b', x0 + 2, y - 11, w - 4, 6), rect('#9b6836', x0 + 2, y - 5, w - 4, 7), rect('#795129', x0 + 2, y + 2, w - 4, 1)
    })
  }
  if (p.uso === 'arena') { // ringue largo: chão escolhido, estrado e a cerca de trás; a da frente passa por cima dos lutadores (pintaArena). Na dupla, cada metade desenha o todo
    const chao = p.chao ?? 'areia', [base, escuro, claro] = COR_CHAO[chao], [x0, y0, x1, y1] = caixaArena()!, w = x1 - x0, h = y1 - y0
    return assado(`arena ${chao} ${s.corPalco}`, [x0, y0, x1, y1], () => {
    rect('#765f52', x0, y0, w, h)
    for (let y = y1 - 22; y < y1; y += 8) for (let x = x0 + ((y / 8) & 1 ? 0 : 6); x < x1; x += 12) rect('#8f7d65', x, y, Math.min(10, x1 - x), 6) // onde a plateia fica
    rect('#2c1e1b', x0, y0 + 7, w, 54), rect('#c2874b', x0 + 1, y0 + 8, w - 2, 50), rect('#795129', x0 + 1, y0 + 58, w - 2, 2), rect(base, x0 + 3, y0 + 10, w - 6, 46)
    if (chao === 'pedra') for (let y = y0 + 17, n = 0; y < y0 + 56; y += 8, n++) { rect(escuro, x0 + 3, y, w - 6, 1); for (let x = x0 + (n % 2 ? 9 : 15); x < x1 - 4; x += 12) rect(escuro, x, y - 7, 1, 7) }
    for (let n = 0; n < (w > 64 ? 96 : 44); n++) { const x = x0 + 4 + ((n * 23 + n * n) % (w - 10)), y = y0 + 12 + ((n * 37) % 41); if (chao === 'grama') rect(n % 3 ? escuro : claro, x, y, 1, 3), rect(n % 3 ? escuro : claro, x + 2, y + 1, 1, 2); else rect(n % 2 ? escuro : claro, x, y, chao === 'areia' && n % 3 ? 2 : 1, 1) }
    ladosDaCerca(chao, x0, x1, y0 + 18, y1 - 26)
    cercaGrande(chao, x0, x1, y0 + 9)
    })
  }
  if (p.uso === 'apiario') { // gramado florido, quatro colmeias de palha e abelhas voando
    assado('apiario', [x0, y0, x1, y1], () => {
    for (const [n, [dx, dy]] of [[8, 9], [31, 12], [54, 8], [8, 40], [56, 42], [32, 46], [44, 54], [19, 52], [10, 73], [55, 74], [31, 70]].entries()) rect(n % 2 ? '#e5b74b' : '#fbf3da', x0 + dx - 1, y0 + dy, 3, 1), rect(n % 2 ? '#e5b74b' : '#fbf3da', x0 + dx, y0 + dy - 1, 1, 3), rect(n % 2 ? '#b93f3f' : '#e5b74b', x0 + dx, y0 + dy, 1, 1)
    moldura()
    for (const [dx, dy] of [[18, 32], [46, 32], [18, 66], [46, 66]]) sombra(x0 + dx, y0 + dy, 14), desenha(COLMEIA_G, x0 + dx, y0 + dy)
    })
    for (let n = 0; n < 5; n++) { const a = tempo / 600 + n * 1.9; desenha(ABELHA_VOA_G, x0 + 32 + Math.round(Math.cos(a) * (8 + n * 3)), y0 + 42 + Math.round(Math.sin(a * 1.3) * (10 + n * 4)), Math.sin(a) > 0) }
    return
  }
  if (p.uso === 'galinheiro') { // terra batida, o galinheiro, o ninho e galinhas ciscando
    const ovos = Math.min(3, Math.floor(((p.t ?? 0) / TEMPO_CRIACAO) * 3))
    assado(`galinheiro ${ovos}`, [x0, y0, x1, y1], () => {
    rect('#7b6356', x0, y0, w, h)
    for (let n = 0; n < 24; n++) { const fx = x0 + 5 + ((n * 23 + k * 5) % (w - 11)), fy = y0 + 6 + ((n * 37 + k * 11) % (h - 12)); rect(n % 3 ? '#54413c' : '#e2b44d', fx, fy, 2, 1) } // torrões e palha
    moldura()
    sombra(x0 + 32, y0 + 36, 30), desenha(GALINHEIRO_G, x0 + 32, y0 + 36)
    sombra(x0 + 46, y0 + 72, 16), desenha(NINHOS_G[ovos], x0 + 46, y0 + 72)
    })
    for (const [n, [dx, dy]] of [[16, 50], [46, 52], [20, 70]].entries()) {
      const a = tempo / 1800 + n * 2.3, gx = x0 + dx + Math.round(Math.sin(a) * 5), bica = Math.floor(tempo / 450 + n * 2) % 5 === 0
      sombra(gx, y0 + dy, 8), desenha((bica ? GALINHA_BICA_G : GALINHA_G)[n % 2], gx, y0 + dy, Math.cos(a) < 0)
    }
    return
  }
  // horta: canteiro com moldura de madeira, três camalhões e nove pés
  const molhada = p.fase === 'crescendo'
  const [terra, claro, brilho, fundo] = molhada ? ['#4e3b36', '#54413b', '#7a6356', '#3c2d2a'] : ['#7b6356', '#7b6456', '#a66c51', '#54413c']
  assado(`horta ${molhada} ${k}`, [x0, y0, x1, y1], () => {
  rect(terra, x0, y0, w, h)
  for (let n = 0; n < 16; n++) rect(n % 2 ? fundo : claro, x0 + 4 + ((n * 23 + k * 5) % (w - 9)), y0 + 5 + ((n * 37 + k * 11) % (h - 10)), n % 3 ? 1 : 2, 1) // torrões
  for (let y = y0 + 12; y < y1 - 10; y += 24) {
    rect(fundo, x0 + 4, y + 2, w - 8, 9), rect(claro, x0 + 4, y + 1, w - 8, 7), rect(brilho, x0 + 5, y + 1, w - 10, 1)
    for (let x = x0 + 7; x < x1 - 6; x += 7) rect(fundo, x, y + 5 + (x % 2), 2, 1), rect(brilho, x + 3, y + 3, 1, 1)
  }
  moldura()
  })
  if (!p.cultura) return
  if (p.fase === 'plantar') { for (let n = 0; n < 9; n++) rect(fundo, x0 + 10 + (n % 3) * 20, y0 + 14 + Math.floor(n / 3) * 24, 5, 3); return } // covas abertas
  const f = molhada ? Math.min(1, (p.t ?? 0) / CRESCE) : 0
  for (let n = 0; n < 9; n++) peDaHorta(p.cultura, x0 + 12 + (n % 3) * 20, y0 + 18 + Math.floor(n / 3) * 24, f, n)
}
/** Um pé da horta, da semente (f = 0) ao ponto de colher (f = 1): cada cultura cresce do seu jeito. (x, y): onde sai da terra. */
function peDaHorta(cultura: string, x: number, y: number, f: number, n: number) {
  const K = '#2c1e1b', V = '#566e40', C = '#7a844d', L = '#a5b16c', pronto = f >= 1, vento = Math.round(Math.sin(tempo / 700 + n * 0.9))
  if (f <= 0) return rect('#3c2e2a', x - 4, y - 3, 9, 3), rect('#e8be9b', x - 3, y - 3, 1, 1), rect('#e8be9b', x, y - 2, 1, 1), rect('#e8be9b', x + 3, y - 3, 1, 1) // sementes
  if (cultura === 'cogumelo') { // cogumelos: um grande e dois pequenos, abrindo o chapéu
    for (const [dx, dy, t] of [[-6, 0, 0.6], [4, 1, 0.5], [0, 0, 1]]) {
      const alto = Math.max(1, Math.round(6 * f * t)), aba = Math.max(1, Math.round(5 * f * t))
      rect(K, x + dx - 2, y + dy - alto - 1, 4, alto + 2), rect('#f0e8cf', x + dx - 1, y + dy - alto, 2, alto + 1)
      if (f < 0.25) continue
      rect(K, x + dx - aba - 1, y + dy - alto - 3, aba * 2 + 2, 4), rect(K, x + dx - aba, y + dy - alto - 5, aba * 2, 6)
      rect('#a66c52', x + dx - aba, y + dy - alto - 2, aba * 2, 2), rect('#c38151', x + dx - aba + 1, y + dy - alto - 4, aba * 2 - 2, 3), rect('#e8be9a', x + dx - aba + 1, y + dy - alto - 4, Math.max(1, aba - 1), 1)
    }
    return
  }
  if (f >= 0.3 && cultura === 'trigo') { // trigo: hastes finas com a espiga na ponta
    const alto = Math.round(5 + f * 9)
    for (const [i, dx] of [-6, -2, 2, 6].entries()) {
      const a = alto - (i % 2) * 2, v = vento * (i % 2)
      rect(pronto ? '#deb051' : C, x + dx, y - a, 1, a)
      if (f > 0.6) rect(pronto ? '#be8b31' : V, x + dx - 1 + v, y - a - 4, 3, 5), rect(pronto ? '#f2d785' : L, x + dx + v, y - a - 6, 1, 6)
    }
    return
  }
  if (f >= 0.3 && cultura === 'uva') { // parreira: estaca, folhas e cachos
    rect(K, x - 1, y - 14, 3, 15), rect('#9b6836', x, y - 13, 1, 13), rect(K, x - 8, y - 17, 17, 7), rect(V, x - 7, y - 16, 15, 5), rect(C, x - 6 + vento, y - 16, 5, 3), rect(L, x + 1, y - 15, 4, 2)
    if (f > 0.6) for (const dx of [-6, 3]) rect(pronto ? '#60385b' : '#a4b06d', x + dx, y - 10, 4, 3), rect(pronto ? '#60385b' : '#a4b06d', x + dx + 1, y - 7, 2, 2), rect(pronto ? '#895d7e' : L, x + dx, y - 10, 2, 1)
    return
  }
  if (f < 0.3) return rect(K, x - 1, y - 5, 3, 6), rect(C, x, y - 4, 1, 4), rect(L, x - 3, y - 6, 3, 2), rect(L, x + 1, y - 6, 3, 2) // broto de duas folhas
  if (cultura === 'pao-cevada') { // cevada: touceira que balança no vento e doura
    const alto = Math.round(4 + f * 9), cana = pronto ? '#be8b31' : f > 0.7 ? '#a5b16d' : C
    for (const [i, dx] of [-7, -4, -1, 2, 5].entries()) {
      const a = alto - (i % 2) * 2, v = vento * (i % 2 ? 1 : f > 0.6 ? 1 : 0)
      rect(i % 2 ? V : cana, x + dx, y - a, 1, a), rect(cana, x + dx + 1, y - Math.round(a / 2), 2, 1)
      if (f > 0.6) rect(pronto ? '#8c6d23' : V, x + dx - 1 + v, y - a - 5, 3, 6), rect(pronto ? '#deb051' : '#a4b16d', x + dx + v, y - a - 5, 1, 5), rect(pronto ? '#f2d785' : L, x + dx - 1 + v, y - a - 3, 1, 1), rect(pronto ? '#f2d785' : L, x + dx + 1 + v, y - a - 4, 1, 1)
    }
    return
  }
  const maca = cultura === 'maca-crua', r = Math.round(3 + f * 4), topo = maca ? y - 5 - Math.round(f * 3) : y - 1 // macieirinha tem tronco; as frutas vermelhas são uma moita
  if (maca) rect(K, x - 2, topo - 1, 4, y - topo + 2), rect('#9b6836', x - 1, topo - 1, 2, y - topo + 1)
  rect(K, x - r - 1, topo - r - 2, r * 2 + 2, r + 1), rect(K, x - r + 1, topo - r - 4, r * 2 - 2, r + 5) // copa redonda, luz de cima à esquerda
  rect(V, x - r, topo - r - 1, r * 2, r - 1), rect(V, x - r + 2, topo - r - 3, r * 2 - 4, r + 3)
  rect(C, x - r + 1, topo - r - 1, r * 2 - 3, r - 2), rect(C, x - r + 2, topo - r - 3, r * 2 - 5, 3)
  rect(L, x - r + 2, topo - r - 2, 2, 1), rect(L, x - r + 4, topo - r - 3 + (vento > 0 ? 1 : 0), 2, 1), rect(L, x + 1, topo - r, 2, 1)
  if (f < 0.55) return
  const frutas: Ponto[] = maca ? [[-5, -6], [1, -8], [3, -4], [-2, -3]] : [[-6, -5], [-2, -8], [3, -7], [4, -4], [-3, -3], [1, -4]]
  for (const [dx, dy] of frutas) {
    if (f < 0.75) rect('#fbf3da', x + dx, topo + dy, 2, 1), rect('#e5b74b', x + dx, topo + dy + 1, 1, 1) // flor
    else rect(pronto ? (maca ? '#b93f3f' : '#b44444') : maca ? '#a4b06d' : '#d5705a', x + dx, topo + dy, maca ? 3 : 2, maca ? 3 : 2), rect(pronto ? '#eac19d' : '#f2d685', x + dx, topo + dy, 1, 1)
  }
}
/** Avisos por cima dos terrenos (acima da luz da noite): preço, pedido de água, progresso e ponto de colheita. */
function avisosFazenda(fundo: Fila) {
  if (mapaInteiro()) return
  if (!s.estrada && diaAberto() >= ESTRADA_DESDE) { const cor = s.ouro >= PRECO_ESTRADA ? '#e5b74b' : '#917b64'; texto('Road', MEIO_ESTRADA, 105 - 8 * letra(), cor), texto(`${PRECO_ESTRADA}g`, MEIO_ESTRADA, 107, cor) }
  for (const k of PLOTS) {
    const [x0, y0, x1, y1] = caixaArea(k), p = s.fazenda[k], x = (x0 + x1) / 2, y = (y0 + y1) / 2
    if (!p) { if (diaAberto() >= plotDesde(k)) { const preco = precoPlot('horta', Object.keys(s.fazenda).length); texto(`${preco}g`, x, y + 3, s.ouro >= preco ? '#e5b74b' : '#917b64') } continue }
    if (!ehCanteiro(p.uso) && !CRIACOES[p.uso]) continue
    fundo.aviso(y1, () => {
    const acao = proximaAcao(p), pula = Math.round(Math.sin(tempo / 200) * 1.5)
    if (acao === 'escolher') balao(BROTO_G, x, y + pula)
    else if (acao === 'regar') balao(GOTA_G, x, y + pula)
    else if (acao === 'colher') balao(iconeColheita(p), x, y + pula)
    else if (acao === 'esperar') rect('#2c1e1b', x - 13, y - 3, 26, 5), rect('#a8b46a', x - 12, y - 2, Math.round((24 * (p.t ?? 0)) / (CRIACOES[p.uso] ? TEMPO_CRIACAO : CRESCE)), 3)
    })
  }
}
/** Vinícola, na escala dos móveis (nada passa de 24 px). Cada lote: tinas que enchem com a produção e a prensa no fundo, parreira e barris no meio, mesa de engarrafar e uvas na frente. */
function vinicola({ lado, chao, sala: { slots } }: Comodo, cheio: number) {
  const K = '#2c1e1b', M = '#ae7740', E = '#795129', C = '#a56c52', ferro = '#7b6457', sombra = (x: number, y: number, w: number) => rect('#2e1f1c30', x + 1, y - 1, w, 2)
  const cacho = (x: number, y: number) => { rect('#60385b', x, y, 4, 3), rect('#60385b', x + 1, y + 3, 2, 1), rect('#895d7e', x, y, 2, 1), rect('#895d7f', x + 2, y + 1, 1, 1) }
  const garrafa = (x: number, y: number, cor: string) => { rect(cor, x, y - 5, 3, 5), rect(cor, x + 1, y - 7, 1, 2), rect('#fdf5dc', x, y - 3, 3, 1) }
  /** Tina aberta, vista de cima e de frente, com o vinho subindo. `y` é o pé. */
  const tina = (x: number, y: number, n: number) => {
    sombra(x, y + 1, 16)
    rect(K, x + 1, y - 17, 14, 17), rect(K, x, y - 15, 16, 13)
    for (let i = 0; i < 7; i++) rect(i % 2 ? M : '#9b6836', x + 1 + i * 2, y - 9, 2, i && i < 6 ? 8 : 7)
    rect(ferro, x + 1, y - 7, 14, 1), rect(ferro, x + 1, y - 3, 14, 1)
    rect(C, x + 2, y - 16, 12, 8), rect(C, x + 1, y - 15, 14, 6), rect('#3c2e2b', x + 3, y - 15, 10, 6), rect('#3c2e2b', x + 2, y - 14, 12, 4)
    const a = Math.round(5 * cheio)
    if (a) rect('#892632', x + 3, y - 9 - a, 10, a), rect('#b34444', x + 3, y - 9 - a, 10, 1)
    for (let i = 0; i < 3 && a > 1; i++) { const v = (tempo / 1300 + i * 0.37 + n * 0.3) % 1; rect(v > 0.75 ? '#e7be9a' : '#d86d57', x + 4 + ((i * 4 + n) % 8), y - 10 - Math.round(v * (a - 1)), 1, 1) } // bolhas
    rect('#e2b54d', x + 7, y - 5, 2, 2) // torneira
  }
  const prensa = (x: number, y: number) => {
    const aperta = Math.round((Math.sin(tempo / 700) + 1) * 1.5)
    sombra(x, y + 1, 16)
    rect(K, x, y - 20, 3, 20), rect(K, x + 13, y - 20, 3, 20), rect(M, x + 1, y - 19, 1, 18), rect(M, x + 14, y - 19, 1, 18)
    rect(K, x, y - 22, 16, 4), rect(C, x + 1, y - 21, 14, 2)
    rect('#b09c80', x + 7, y - 18, 2, 4 + aperta), rect(K, x + 3, y - 14 + aperta, 10, 3), rect(C, x + 4, y - 13 + aperta, 8, 1), rect('#60385b', x + 4, y - 11 + aperta, 8, 3)
    rect(K, x + 3, y - 9, 10, 9)
    for (let i = 0; i < 4; i++) rect(i % 2 ? M : C, x + 4 + i * 2, y - 8, 2, 7)
    rect(ferro, x + 4, y - 5, 8, 1)
    rect(K, x + 17, y - 6, 7, 6), rect('#8e7e67', x + 18, y - 5, 5, 4), rect('#892632', x + 18, y - 5, 5, 1) // balde
    if (Math.floor(tempo / 200) % 3) rect('#b34444', x + 15, y - 3, 2, 1)
  }
  const parreira = (x: number, y: number) => {
    rect(K, x - 1, y - 4, 38, 5), rect('#4e3b36', x, y - 3, 36, 3), rect('#533f3a', x, y - 3, 36, 1)
    for (const px of [1, 17, 33]) rect(K, x + px - 1, y - 15, 4, 13), rect(M, x + px, y - 14, 2, 11)
    for (let i = 0; i < 9; i++) rect(i % 3 ? '#78874b' : '#576e40', x + i * 4, y - 14 + ((i * 5) % 3), 5, 4), rect('#a8b46a', x + 1 + i * 4, y - 13 + ((i * 5) % 3), 1, 1)
    for (let i = 0; i < 4; i++) cacho(x + 5 + i * 8, y - 10 + (i % 2))
  }
  const deitado = (x: number, y: number) => { rect(K, x + 1, y - 11, 10, 11), rect(K, x, y - 10, 12, 9), rect(M, x + 2, y - 10, 8, 9), rect(M, x + 1, y - 9, 10, 7), rect(ferro, x + 2, y - 10, 8, 1), rect(ferro, x + 2, y - 2, 8, 1), rect(C, x + 3, y - 8, 3, 1), rect(E, x + 4, y - 7, 1, 5), rect(E, x + 7, y - 7, 1, 5), rect('#e2b54d', x + 5, y - 4, 2, 2) }
  const pilha = (x: number, y: number) => { sombra(x, y + 1, 24), deitado(x + 6, y - 9), deitado(x, y), deitado(x + 12, y) }
  for (const k of slots) {
    const o = (SLOTS[k] + 1) * 16, w = (SLOTS[k + 1] - SLOTS[k] - 1) * 16, troca = k % 2
    // parede do fundo: prateleira de garrafas e cachos pendurados
    const p = o + (troca ? w - 46 : 8), v = o + (troca ? 10 : w - 36)
    if (paredeLivre(lado, p, 38)) rect(K, p - 1, -97, 40, 13), rect('#3d2e2b', p, -96, 38, 11), rect(M, p, -86, 38, 1)
    for (let n = 0; n < 9 && paredeLivre(lado, p, 38); n++) garrafa(p + 1 + n * 4, -87, ['#354b2f', '#6f3125', '#354b2f', '#8c6e23'][(n + k) % 4])
    if (paredeLivre(lado, v, 26)) rect(K, v, -96, 26, 3), rect(C, v + 1, -95, 24, 1)
    for (let n = 0; n < 3 && paredeLivre(lado, v, 26); n++) rect('#78874b', v + 3 + n * 8, -94, 4, 2), cacho(v + 3 + n * 8, -92)
    // fundo
    for (let n = 0; n < 3; n++) tina(o + (troca ? 36 : 6) + n * 19, -54, n)
    prensa(o + (troca ? 6 : 68), -54)
    // meio
    parreira(o + (troca ? w - 42 : 6), -28)
    pilha(o + (troca ? 10 : 58), -28)
    // frente, com a porta livre no meio
    sombra(o + 6, -5, 16), desenha(naMadeira(MESA_G), o + 14, -5)
    for (let n = 0; n < 3; n++) garrafa(o + 8 + n * 4, -12, n % 2 ? '#6f3125' : '#354b2f')
    const u = o + w - (w > 96 ? 36 : 14)
    rect(K, u - 1, -13, 11, 8), rect(M, u, -12, 9, 6), rect(E, u, -9, 9, 1), cacho(u, -14), cacho(u + 4, -15) // caixote de uvas
    if (w > 96) for (const y of lado === 'oeste' ? [-34, -8] : [-54, -28]) sombra(o + w - 13, y + 1, 11), desenha(props.B, o + w - 8, y)
    if (o + w < chao[2]) for (const y of [-54, -28]) sombra(o + w + 2, y + 1, 11), desenha(props.B, o + w + 8, y) // no lugar da parede que saiu
  }
}
/** Nenhuma porta da fileira de trás se abre neste pedaço da parede do fundo: dá para pendurar coisas nele. */
const paredeLivre = (lado: Lado, x: number, w: number) => !salas.some((o) => FRENTE[o.lado] === lado && vaosDe(o.sala).some((k) => k * 16 < x + w && k * 16 + 32 > x))
/** Viveiro: tanque de pedra com fundo de areia, algas, vitórias-régias e bica; em volta, redes, varas, balde e caixas de peixe no gelo. */
function viveiro({ lado, chao: [x0, , x1], sala: { slots, portas } }: Comodo, cheio: number) {
  const K = '#2c1e1b', M = '#ae7740', E = '#795129', C = '#a56c52', tem = (k: number) => slots.includes(k)
  ctx.translate(32, 0) // os números daqui contam os lotes a partir de x = 96, 208 e 320
  // parede do fundo: rede com boias, peixe de troféu e varas
  if (tem(1) && paredeLivre(lado, 254, 44)) {
  rect(E, 222, -95, 44, 2)
  for (let n = 0; n < 11; n++) rect('#b4a084', 223 + n * 4, -93, 1, 9 - Math.abs(n - 5)), n < 10 && rect('#b09c7f', 224 + n * 4, -91 + (n % 2) * 3, 3, 1)
  for (const x of [226, 242, 258]) rect(K, x - 1, -94, 5, 5), rect('#b34544', x, -93, 3, 3), rect('#fdf5dc', x, -92, 3, 1)
  }
  if (tem(1)) {
  rect(K, 279, -96, 24, 14), rect(M, 280, -95, 22, 12), rect('#3d2e2b', 282, -93, 18, 8)
  rect('#82a6b2', 286, -91, 10, 4), rect('#81a6b2', 286, -89, 9, 2), rect('#537589', 296, -92, 3, 6), rect(K, 287, -90, 1, 1)
  }
  if (tem(2) && paredeLivre(lado, 378, 24)) for (const x of [346, 354, 362]) rect(C, x, -96, 1, 17), rect(K, x - 1, -84, 3, 5), rect('#f7eed6', x + 1, -96, 3, 1), rect('#f7eed6', x + 3, -95, 1, 6)
  for (const x of [...(tem(0) ? [104, 152] : []), ...(tem(2) ? [384] : [])].filter((x) => paredeLivre(lado, x + 32, 32))) { // prateleira com potes de ração
    rect(K, x, -95, 32, 14), rect(M, x + 1, -94, 30, 12), rect(E, x + 1, -88, 30, 1)
    for (let n = 0; n < 4; n++) for (const y of [-93, -87]) rect(['#bf8b31', '#7a844e', '#ba3e3d', '#af9c7f'][(n + (y & 2)) % 4], x + 3 + n * 7, y, 5, 4), rect('#fdf5dc', x + 3 + n * 7, y, 5, 1)
  }
  /** Um tanque a partir de x = `l`, com `w` de largura. */
  const tanque = (l: number, w: number, plantas: Ponto[]) => {
    // borda de pedra, de cantos arredondados
    rect('#2e1f1c38', l + 1, -19, w - 2, 3)
    rect(K, l + 3, -72, w - 6, 54), rect(K, l, -69, w, 48)
    rect('#7c6457', l + 4, -71, w - 8, 52), rect('#7c6457', l + 1, -68, w - 2, 46)
    for (let x = l + 4; x < l + w - 7; x += 13) ((c, d) => (rect('#8d7e67', x, -71, c, 4), rect('#af9b7f', x, -71, c, 1), rect('#8d7e67', x + 2, -25, d, 3), rect('#af9b7f', x + 2, -25, d, 1), rect('#7c6557', x + 2, -22, d, 2)))(Math.min(11, l + w - 4 - x), Math.min(11, l + w - 6 - x)) // a última pedra é cortada na beira
    for (let y = -65; y < -28; y += 9) rect('#8d7e67', l + 2, y, 4, 7), rect('#8d7e67', l + w - 6, y, 4, 7), rect('#af9b7f', l + 2, y, 4, 1), rect('#af9b7f', l + w - 6, y, 4, 1)
    // água: escura no fundo de cima, clareando até a areia da beira
    rect(K, l + 7, -66, w - 14, 40)
    rect('#314766', l + 8, -65, w - 16, 38), rect('#547589', l + 8, -56, w - 16, 29), rect('#547689', l + 8, -46, w - 16, 19), rect('#547688', l + 8, -36, w - 16, 9)
    rect('#314767', l + 8, -65, w - 16, 2) // sombra da borda
    for (let x = l + 8; x < l + w - 8; x += 6) rect('#8d7f67', x, -29 - ((x * 7) % 3), Math.min(6, l + w - 8 - x), 2 + ((x * 7) % 3)), rect('#af9b7e', x + (x % 4), -28, 2, 1) // areia
    for (let n = 0; n < Math.round(w / 24); n++) rect(n % 2 ? '#557688' : '#8d7f68', l + 15 + ((n * 47) % (w - 32)), -31 + (n % 2), 4 + (n % 3), 3), rect('#ae9b7e', l + 15 + ((n * 47) % (w - 32)), -31 + (n % 2), 2, 1) // seixos
    for (let n = 0; n < Math.round(w / 18); n++) { // algas balançando
      const x = l + 13 + ((n * 61) % (w - 26)), alto = 6 + (n % 3) * 3
      for (let j = 0; j < alto; j += 2) rect(j > alto - 4 ? '#a4b06e' : '#576f40', x + Math.round(Math.sin(tempo / 800 + n + j * 0.4) * (j / 6)), -30 - j, 2, 2)
    }
    // peixes: aparecem conforme o lote cresce, com a sombra no fundo
    const CORES_PEIXE = [['#be8a31', '#f5d987', '#a45e39'], ['#f7eed5', '#fbf3da', '#d5715a'], ['#deb052', '#f6da89', '#be8a32'], ['#81a5b2', '#fcf3db', '#557788']]
    for (let n = 0; n < Math.ceil(cheio * Math.round(w / 15)); n++) {
      const v = tempo / (2200 + n * 170) + n * 1.7, x = l + w / 2 + Math.sin(v) * (w / 2 - 21 - (n % 4) * 9), y = -58 + (n % 7) * 4 + Math.sin(v * 2.3) * 1.5
      const d = Math.cos(v) < 0 ? -1 : 1, [cor, luz, nada] = CORES_PEIXE[n % 4], rabo = Math.floor(tempo / 160 + n) % 2
      const px = (c: string, a: number, dy: number, w: number, h: number) => rect(c, Math.round(x) + (d > 0 ? a : -a - w), Math.round(y) + dy, w, h) // a: distância para a frente do peixe
      rect('#32476750', Math.round(x) - 4, Math.round(y) + 6, 8, 2)
      px(nada, -7, rabo ? -1 : 0, 2, 2), px(nada, -7, rabo ? 2 : 3, 2, 2), px(nada, -5, 1, 1, 2) // rabo em V
      px(nada, -1, -1, 3, 1), px(cor, -4, 0, 8, 4), px(cor, 4, 1, 1, 2), px(luz, -3, 3, 6, 1), px(nada, -1, 1, 1, 2), px(K, 2, 1, 1, 1)
    }
    for (let n = 0; n < Math.round(w / 27); n++) { const v = (tempo / 2600 + n * 0.29) % 1; rect('#f0e7cf', l + 19 + ((n * 53) % (w - 38)) + Math.round(Math.sin(v * 9 + n)), -32 - Math.round(v * 30), v > 0.6 ? 2 : 1, v > 0.6 ? 2 : 1) } // bolhas
    for (let n = 0; n < Math.round(w / 15); n++) { const v = Math.sin(tempo / 900 + n * 1.9); if (v > -0.2) rect('#81a5b1', l + 13 + ((n * 43) % (w - 32)) + Math.round(v * 3), -62 + ((n * 17) % 28), 4 + Math.round(v * 4), 1) } // brilho na superfície
    // vitórias-régias
    for (const [n, [x, y]] of plantas.entries()) {
      const b = Math.round(Math.sin(tempo / 1100 + n * 2))
      rect('#314767', x - 5 + b, y + 1, 12, 4), rect('#536b3c', x - 6 + b, y - 1, 12, 4), rect('#536b3c', x - 4 + b, y - 2, 8, 6), rect('#a3b06e', x - 4 + b, y - 1, 7, 2), rect('#547689', x + 2 + b, y + 1, 4, 1)
      if (n % 2 === 0) rect('#d5715b', x - 2 + b, y - 4, 5, 3), rect('#e7bd9a', x - 1 + b, y - 5, 3, 2), rect('#e5b74b', x + b, y - 3, 1, 1)
    }
  }
  const l = x0 - 32 + 4, folga = lado === 'oeste' ? 14 : 0, w = x1 - x0 - 8 - folga, bica = (PORTA_SLOT[portas[0]] + 1) * 16 - 32 + (portas[0] ? 28 : -28) - folga // folga: a passagem em frente à porta da rua; um tanque só, do tamanho da sala; a bica ao lado da porta, longe do aviso de pronto
  tanque(l, w, ([[l + 23, -56], [l + w - 20, -46], [l + w - 34, -55], [l + 37, -49], [l + w - 48, -46]] as Ponto[]).slice(0, w > 150 ? 5 : 2).filter(([x]) => Math.abs(x - bica) > 14))
  // bica de pedra: a água cai e abre anéis
  ctx.save()
  ctx.translate(bica - 340, 0)
  rect(K, 332, -78, 16, 12), rect('#8d7e67', 333, -77, 14, 9), rect('#af9b7f', 333, -77, 14, 1), rect(K, 337, -73, 6, 5)
  rect('#81a5b1', 338, -71, 4, 13), rect('#fcf3db', 338 + (Math.floor(tempo / 90) % 4), -71 + (Math.floor(tempo / 60) % 9), 1, 4)
  const anel = (tempo / 700) % 1
  rect('#fcf3db', 336, -59, 8, 1), rect('#81a5b1', 340 - Math.round(4 + anel * 6), -57, 3, 1), rect('#81a5b1', 338 + Math.round(4 + anel * 6), -57, 3, 1)
  ctx.restore()
  // chão da frente: caixas de peixe no gelo, balde e puçá, com a frente das portas livre
  for (const x of [...(tem(0) ? [98, 122] : []), ...(tem(1) ? [212, 278] : [])]) {
    rect(K, x, -15, 24, 13), rect(M, x + 1, -9, 22, 6), rect(C, x + 1, -9, 22, 1), rect(E, x + 1, -6, 22, 1), rect('#f0e7ce', x + 1, -14, 22, 5), rect('#fbf3da', x + 3, -14, 5, 2), rect('#80a5b1', x + 12, -11, 7, 1)
    for (let n = 0; n < 3; n++) rect(n % 2 ? '#81a5b2' : '#be8a31', x + 3 + n * 7, -13 + (n % 2), 5, 3), rect(n % 2 ? '#557788' : '#a45e39', x + 8 + n * 7 - (n === 2 ? 1 : 0), -13 + (n % 2), 1, 3), rect(K, x + 4 + n * 7, -12 + (n % 2), 1, 1)
  }
  if (!tem(2)) return
  rect(K, 330, -14, 14, 12), rect('#8e7e67', 331, -13, 12, 10), rect('#ae9a7e', 332, -13, 3, 9), rect('#547688', 332, -13, 10, 3), rect('#81a5b1', 333, -13, 4, 1) // balde
  rect(C, 386, -6, 26, 1), rect(E, 386, -5, 26, 1), rect(K, 409, -12, 14, 11), rect('#b4a084', 410, -11, 12, 9) // puçá
  for (let n = 0; n < 3; n++) rect('#8c7f68', 412 + n * 4, -11, 1, 9), rect('#8c7f68', 410, -9 + n * 3, 12, 1)
}
/** O recheio da sala, por cima do piso do fundo. Antes da compra o lote é só cenário, com o preço em cima (avisosAnexo). */
function anexo(c: Comodo) {
  if (ehSalao(c)) return // o piso já está no fundo, e os móveis são do jogador
  const [x0, y0, x1, y1] = c.chao
  ctx.save()
  ctx.beginPath()
  ctx.rect(x0, y0 - 32, x1 - x0, y1 - y0 + 32) // nada passa das paredes dela
  ctx.clip()
  const longe = c.lado === 'oeste' // o prédio usa os desenhos da taverna, levados para o outro lado da rua: quartos só descem, vinho e peixe são o lote da ponta direita
  if (c.quartos.length) ctx.translate(0, quartoY(c.quartos[0])), quartos(c)
  else {
    ctx.translate(longe ? -480 : 0, longe ? y1 : DESLOCA[c.lado] ?? 0)
    ;(c.uso === 'peixe' ? viveiro : vinicola)(longe ? { ...c, chao: [352, -80, 464, 0], sala: { ...c.sala, slots: [2], portas: [2], vaos: undefined } } : c, Math.min(1, c.sala.t / produto(c)!.tempo))
  }
  ctx.restore()
}
function quartos({ uso, quartos: lista, chao }: Comodo) {
  const casais = uso === 'casais' // quartos: corredor em y 208, camas de y 226 a 304
  const K = '#2c1e1b', corT = CORES[s.corTapete]?.cor, tapete = corT ?? (casais ? '#882834' : '#576f41'), borda = corT ? tom(corT, 0.6) : (casais ? '#6f3126' : '#364b2f')
  for (const k of lista) {
    const x = quartoX(k), folga = estreito(k) ? 4 : 0
    if (k % QUARTOS === 0 && x + folga > chao[0]) rect(K, x + folga - 18, 222, 20, 82), rect('#7c6558', x + folga - 17, 223, 18, 81), rect('#8c8068', x + folga - 17, 223, 18, 2) // entre dois lotes juntos sobra um tile: divisória grossa
    rect(borda, x + 6, 238, 44, 58), rect(tapete, x + 8, 240, 40, 54), rect(tom(tapete, 1.3), x + 10, 242, 36, 1), rect(tom(tapete, 1.3), x + 10, 291, 36, 1) // tapete na cor escolhida, com friso e franja
    for (let n = 0; n < 11; n++) rect('#e7bd99', x + 7 + n * 4, 296, 2, 2)
    if (k % QUARTOS) rect(K, x + folga - 2, 224, 4, 80), rect('#7c6558', x + folga - 1, 225, 2, 79)
    rect(K, x, 222, 18, 5), rect('#7c6558', x, 223, 17, 3), rect(K, x + 38, 222, 18, 5), rect('#7c6558', x + 39, 223, 17, 3) // parede com o vão da porta
    const vela = (vx: number, vy: number) => { // criado-mudo com vela
      rect('#2e1f1c30', vx - 4, vy + 6, 10, 2), rect(K, vx - 4, vy - 2, 9, 9), rect('#c2874b', vx - 3, vy - 1, 7, 3), rect('#9b6836', vx - 3, vy + 2, 7, 4), rect('#e2b54d', vx, vy + 3, 1, 1)
      rect('#fdf5dc', vx, vy - 5, 2, 4), rect(Math.floor(tempo / 160 + k + vy) % 2 ? '#e5b74b' : '#ddb052', vx, vy - 8, 2, 3), rect('#f8f0d7', vx, vy - 6, 1, 1)
    }
    for (const [cx, cy, w] of camas(k)) cama(cx, cy - quartoY(k), w)
    if (casais) {
      vela(x + 6 + folga, 284), vela(x + 49 - folga, 284)
      for (const [n, [px, py]] of ([[16, 281], [22, 288], [30, 283], [37, 287], [41, 279], [26, 294]] as Ponto[]).entries()) rect(n % 2 ? '#d5715b' : '#b34545', x + px, py, 2, 1), rect('#e6bd99', x + px, py, 1, 1) // pétalas no tapete
    } else vela(x + 28, 243), vela(x + 28, 277)
  }
}
/** Camas do quarto k: meio (x, y) e largura. Uma de casal, ou quatro de solteiro. */
const camas = (k: number): [number, number, number][] => { const x = quartoX(k), y = quartoY(k), f = estreito(k) ? 1 : 0; return doQuarto(k).uso === 'casais' ? [[x + 28, y + 258, 32]] : [[x + 14 + f, y + 252, 16], [x + 42 - f, y + 252, 16], [x + 14 + f, y + 286, 16], [x + 42 - f, y + 286, 16]] } // quarto estreito: 1 px para dentro, senão a parede corta a cabeceira
/** Cama sem a coberta: sombra, cabeceira torneada, colchão e um travesseiro por pessoa. */
function cama(cx: number, cy: number, w: number) {
  const K = '#2c1e1b', l = cx - w / 2
  rect('#2e1f1c38', l - 2, cy + 15, w + 5, 3)
  rect(K, l - 2, cy - 17, w + 4, 33), rect(K, l + 2, cy - 19, w - 4, 4) // contorno, com a cabeceira em arco
  rect('#ae7740', l - 1, cy - 16, w + 2, 6), rect('#ae7740', l + 3, cy - 18, w - 6, 3), rect('#bd8a32', l + 3, cy - 18, w - 6, 1), rect('#795129', l + 2, cy - 14, w - 4, 1)
  for (const x of [l - 2, l + w - 1]) rect(K, x - 1, cy - 20, 5, 5), rect('#e2b54d', x, cy - 19, 3, 3), rect('#f6da89', x, cy - 19, 1, 1) // bolas douradas
  rect('#af9c7f', l, cy - 11, w, 24), rect('#fdf5dc', l, cy - 11, w, 22) // lençol
  const n = w > 20 ? 2 : 1, tw = w / n - 3
  for (let i = 0; i < n; i++) { const x = l + 1.5 + i * (w / n); rect('#baa689', x, cy - 10, tw, 7), rect('#fbf3da', x, cy - 11, tw, 6), rect('#efe7ce', x + 2, cy - 7, tw - 4, 1) }
  coberta(cx, cy, w)
  rect(K, l - 2, cy + 11, w + 4, 5), rect('#ae7740', l - 1, cy + 12, w + 2, 3), rect('#bd8a32', l - 1, cy + 12, w + 2, 1) // peseira
}
/** A coberta de retalhos na cor do uniforme, com o lençol dobrado por cima. Desenhada de novo sobre quem está deitado. */
function coberta(cx: number, cy: number, w: number) {
  const l = cx - w / 2, manta = (CORES[s.corCama] ?? CORES[0]).cor, clara = tom(manta, 1.35), escura = tom(manta, 0.72)
  rect(manta, l, cy - 2, w, 13), rect('#f8f0d7', l, cy - 4, w, 3), rect('#ae9a7d', l, cy - 1, w, 1) // dobra do lençol
  for (let y = 0; y < 3; y++) for (let x = 0; x < w / 4; x++) if ((x + y) % 2) rect(clara, l + x * 4, cy + y * 4, 4, y < 2 ? 4 : 3), rect(manta, l + x * 4 + 1, cy + y * 4 + 1, 2, 2)
  rect(escura, l, cy, 1, 11), rect(escura, l + w - 1, cy, 1, 11)
}
/** Onde fica o balão de pronto: na coluna da porta. */
const avisoX = (c: Comodo) => (c.lado === 'oeste' ? -80 : (colunasDe(c.sala)[0] + 1) * 16)
function avisosAnexo(fundo: Fila) {
  if (!mapaInteiro()) for (const { lado, caixa: [x0, y0, x1, y1] } of slotsAVenda()) {
    const preco = Math.min(...ANEXOS.filter((a) => a.lado === lado).map((a) => a.preco))
    texto(`${preco}g`, lado === 'oeste' ? -40 : (x0 + x1) / 2, (y0 + y1) / 2 + 3, s.ouro >= preco ? '#e5b74b' : '#917b64')
  }
  for (const c of salas) {
    const r = produto(c)
    if (!r) continue
    const x = avisoX(c), y = c.chao[3]
    fundo.aviso(y, () => {
    if (lotePronto(c)) balao(icone(r.icone), x, y - 66 + Math.round(Math.sin(tempo / 200) * 1.5))
    else if (!mapaInteiro()) rect('#2c1e1b', x - 13, y - 83, 26, 5), rect('#a8b46a', x - 12, y - 82, Math.round(24 * c.sala.t / r.tempo), 3)
    })
  }
}
/** Área ainda não comprada: chão escurecido com hachura diagonal; do dia da expansão em diante mostra o preço. */
function areaTrancada(k: number) {
  let [x0, y0, x1, y1] = caixaArea(k).map(Math.round)
  const preco: Ponto = [(x0 + x1) / 2, (y0 + y1) / 2 + 3], linha = Math.floor(y0 / 16) + 1
  // o chão que a parede em pé deixou escurece junto, senão sobra uma tira clara ao lado da área
  if (x0 === SALAO[0] && meia(x0 / 16 - 1, linha) === -1) x0 -= 8
  if (x1 === SALAO[2] && meia(x1 / 16, linha) === 1) x1 += 8
  rect('#2e201dd8', x0, y0, x1 - x0, y1 - y0)
  ctx.strokeStyle = '#4c3933'
  for (let d = 0; d < x1 - x0 + y1 - y0; d += 8) {
    ctx.beginPath()
    ctx.moveTo(x0 + Math.max(0, d - (y1 - y0)), y0 + Math.min(d, y1 - y0))
    ctx.lineTo(x0 + Math.min(d, x1 - x0), y0 + Math.max(0, d - (x1 - x0)))
    ctx.stroke()
  }
  if (diaAberto() >= EXPANSAO_DESDE && !mapaInteiro()) texto(`${precoProxArea()}g`, ...preco, s.ouro >= precoProxArea() ? '#e5b74b' : '#917b64')
}

/** Nuvem de poeira da briga, com pés, estrelas e quanto tempo falta para dar errado. */
function nuvem(g: Briga) {
  const n = Math.floor(tempo / 120)
  for (let k = 0; k < 11; k++) {
    const a = (k / 11) * Math.PI * 2 + n * 0.4, r = 14 + ((n + k) % 3) * 2, x = g.x + Math.cos(a) * 17, y = g.y - 14 + Math.sin(a) * 10
    ctx.fillStyle = k % 2 ? '#af9c7f' : '#baa689'
    ctx.fillRect(Math.round(x - r / 2), Math.round(y - r / 2) + 3, r, r - 6) // cruz de dois retângulos: canto arredondado
    ctx.fillRect(Math.round(x - r / 2) + 3, Math.round(y - r / 2), r - 6, r)
  }
  rect('#fdf5dc', g.x - 17, g.y - 20, 34, 13), rect('#fdf5dc', g.x - 13, g.y - 24, 26, 21)
  desenha(rosto(g.a.quem, 'bravo', g.a.traje), g.x - 8 + (n % 2) * 2, g.y - 5 - (n % 3) * 2)
  desenha(rosto(g.b.quem, 'bravo', g.b.traje), g.x + 8 - (n % 2) * 2, g.y - 5 - ((n + 1) % 3) * 2, true)
  for (let k = 0; k < 4; k++) { // estrelas voando em volta
    const a = (k / 4) * Math.PI * 2 - n * 0.5, x = g.x + Math.cos(a) * 27, y = g.y - 16 + Math.sin(a) * 17
    rect('#e5b74b', x - 2, y, 5, 1), rect('#e5b74b', x, y - 2, 1, 5), rect('#e5b74b', x - 1, y - 1, 3, 3)
  }
}
/** Quanto falta para a briga dar errado. */
function barraBriga(g: Briga) {
  rect('#2c1e1b', g.x - 17, g.y - 45, 34, 6)
  rect('#db6b54', g.x - 16, g.y - 44, Math.max(1, Math.round(32 * (1 - g.t / BRIGA_TEMPO))), 4)
}
/** Braseiro na mão ou escolhido: mostra até onde o calor chega e quais assentos ele esquenta. */
function alcance() {
  const p = s.pecas[arrasto?.i ?? escolhida ?? -1]
  if (p?.k !== 'braseiro' && p?.tipo !== 'pote') return
  const pote = p.tipo === 'pote', cor = pote ? '#e5b74b' : '#c77d4d'
  ctx.fillStyle = cor + '20'
  ctx.strokeStyle = cor
  ctx.beginPath()
  if (pote) ctx.rect(p.x - POTE_ALCANCE + 0.5, p.y - POTE_ALCANCE + 0.5, POTE_ALCANCE * 2 - 1, POTE_ALCANCE * 2 - 1)
  else ctx.arc(p.x, p.y, CALOR_BRASEIRO, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  for (const c of s.pecas) if (c.tipo === 'cadeira' && (pote ? noPote(c, p) : aquecido(c, [p]))) rect(cor, c.x - 2, c.y - 20, 4, 4)
}
/** Vão entre duas mesas (posições em px) num eixo, com o tamanho em tiles. `q`: onde a régua fica no outro eixo. */
function regua(eixo: 'x' | 'y', a: number, b: number, q: number, cor: string) {
  const vao = Math.abs(a - b) - 16, de = Math.min(a, b) + (eixo === 'x' ? 8 : 0) // a posição é o pé da mesa: meio na largura, embaixo na altura
  if (vao < 4) return // encostadas
  const r = (d: number, l: number, w: number, h: number) => (eixo === 'x' ? rect(cor, de + d, q + l, w, h) : rect(cor, q + l, de + d, h, w))
  r(0, 0, vao, 1), r(0, -2, 1, 5), r(vao - 1, -2, 1, 5)
  const n = `${+(vao / 16).toFixed(2)}`
  if (eixo === 'x') texto(n, de + vao / 2, q - 3, cor)
  else texto(n, q + 8, de + vao / 2 + 3, cor)
}
/** Mesa sendo movida ou colocada, tudo a 50%: linha tracejada até as mesas na mesma coluna ou fileira, o vão até as vizinhas e, em dourado, onde ela repetiria o vão que as outras já têm (verde quando está lá). Só mostra, não puxa a peça. */
function guiasDeMesa() {
  const i = arrasto?.i
  if (i === undefined || s.pecas[i].tipo !== 'mesa') return
  const p = s.pecas[i], [x0, y0, x1, y1] = caixaDe(i), outras = indices('mesa').filter((j) => j !== i && !grupo.includes(j)) // as do grupo andam junto
  const coluna = outras.filter((j) => s.pecas[j].x === p.x).map((j) => caixaDe(j)), fileira = outras.filter((j) => s.pecas[j].y === p.y).map((j) => caixaDe(j))
  const mx = Math.round((x0 + x1) / 2), my = Math.round((y0 + y1) / 2)
  /** Com a mesa em `la` (e o grupo junto) tudo caberia? Experimenta e volta. */
  const caberia = (la: Ponto) => {
    const { de } = arrasto!, [ax, ay] = [p.x - de[0], p.y - de[1]]
    leva(la[0] - de[0], la[1] - de[1])
    const { ok } = arrasto!
    leva(ax, ay)
    return ok
  }
  ctx.save()
  ctx.globalAlpha = 0.5
  ctx.strokeStyle = '#8aaeba'
  ctx.setLineDash([4, 2])
  ctx.beginPath()
  if (coluna.length) ctx.moveTo(mx + 0.5, Math.min(y0, ...coluna.map((c) => c[1])) - 6), ctx.lineTo(mx + 0.5, Math.max(y1, ...coluna.map((c) => c[3])) + 6)
  if (fileira.length) ctx.moveTo(Math.min(x0, ...fileira.map((c) => c[0])) - 6, my + 0.5), ctx.lineTo(Math.max(x1, ...fileira.map((c) => c[2])) + 6, my + 0.5)
  ctx.stroke()
  for (const [eixo, q, antes, depois] of [['x', 'y', -18, 5], ['y', 'x', -14, 12]] as const) { // antes e depois: de que lado da mesa vai cada régua
    const linha = outras.map((j) => s.pecas[j]).filter((o) => Math.abs(o[q] - p[q]) <= 8)
    for (const { vizinho, igual } of espacos(p[eixo], linha.map((o) => o[eixo]))) {
      const base = linha.find((o) => o[eixo] === vizinho)![q], certo = igual?.alvo === p[eixo], cor = certo ? '#a8b46a' : '#e5b74b'
      regua(eixo, vizinho, p[eixo], base + depois, certo ? cor : '#8aaeba')
      if (!igual) continue
      const la: Ponto = eixo === 'x' ? [igual.alvo, base] : [base, igual.alvo]
      if (!certo && !caberia(la)) continue
      regua(eixo, ...igual.par, base + antes, cor)
      if (!certo) regua(eixo, vizinho, igual.alvo, base + antes, cor), desenha(gradeDe(p), ...la)
    }
  }
  ctx.restore()
}
/** A caixa (com folga) aparece na câmera agora? */
const naTela = ([x0, y0, x1, y1]: Caixa) => x1 + 8 > cam.x && x0 - 8 < cam.x + W && y1 + 8 > cam.y && y0 - 24 < cam.y + H
let tempo = 0, anterior = 0, velocidade = 1, ultimoSom = 0
/** Borda que pisca; na pausa fica sempre acesa. */
const pisca = (ms: number) => !velocidade || Math.floor(tempo / ms) % 2 === 1
/** O fogo se ouve com a câmera perto de uma lareira ou braseiro. */
function somDeFundo() {
  climaMusica(hoje.festa ? 'festa' : hora(relogio) >= ACENDE ? 'noite' : 'dia')
  const perto = s.pecas.filter((p) => p.tipo === 'lareira' || p.k === 'braseiro').map((p) => 1 - Math.hypot(p.x - cam.x - W / 2, p.y - cam.y - H / 2) / 260)
  ambiente({ chuva: s.chuva ? 1 : 0, fogo: Math.max(0, ...perto) })
}
function quadro(agora: number) {
  requestAnimationFrame(quadro) // primeiro: um erro num quadro não para o jogo
  const antes = anterior || agora
  const dt = Math.min(50, agora - antes) * velocidade
  anterior = agora
  tempo += dt
  alinhaVagas()
  passo(dt / 1000)
  hud()
  ;($('desfazer') as HTMLButtonElement).disabled = !!arrasto || !ultimoFeito()
  ;($('refazer') as HTMLButtonElement).disabled = !!arrasto || !refeitos.length
  confereConquistas(agora)
  mostraDica(agora)

  moveCamera(Math.min(50, agora - antes) / 1000)
  if (agora - ultimoSom > 250) ultimoSom = agora, somDeFundo()
  const real = new Date()
  mesasDoQuadro = new Map()
  try { pinta(Math.min(50, agora - antes) / 1000, menu.hidden ? hora(relogio) : horaReal(real.getHours() + real.getMinutes() / 60)) } // no menu, a luz é a da hora de verdade
  finally { mesasDoQuadro = undefined }
}
/** A taverna vista de frente no fim do dia, sem HUD, com luz de dia e de noite: vai no save e é o fundo do menu. */
function fotografa() {
  const antes = [cam.x, cam.y, W, H, canvas.width, canvas.height] as const
  ;[cam.x, cam.y, W, H, canvas.width, canvas.height] = [MW - 320, CAM_Y, 320, 180, 640, 360] // sempre o mesmo zoom, com os textos nítidos
  const fotos = [13, 22].map((h) => (pinta(0, h), canvas.toDataURL()))
  ;[cam.x, cam.y, W, H, canvas.width, canvas.height] = antes // o quadro de agora ainda vai ser pintado: a troca não aparece na tela
  return fotos
}
const virados = new Map<Grid, Grid>()
/** O changeling disfarçado: o desenho do rival, puxado para o lilás dele. */
const disfarce = (g: Grid): Grid => virados.get(g) ?? virados.set(g, g.map((l) => l.map((c) => c && '#' + [1, 3, 5].map((i, k) => Math.round(parseInt(c.slice(i, i + 2), 16) * 0.6 + [176, 150, 220][k] * 0.4).toString(16).padStart(2, '0')).join('')))).get(g)!
const caidos = new Map<string, Grid>()
const dwarfDormindo = (id: string) => artistaDe(id).g('dormindo')
/** Nocauteado: sentado no chão, de olhos fechados. */
function derrotado(a: Artista): Grid {
  let g = caidos.get(a.id)
  if (!g) caidos.set(a.id, (g = CAIDOS[a.id] ?? derrubado(recorte(dwarfDormindo(a.id)))))
  return g
}
/** Três estrelas rodando em volta da cabeça de quem caiu. */
function estrelinhas(x: number, y: number) {
  for (let n = 0; n < 3; n++) { const a = tempo / 260 + (n * Math.PI * 2) / 3, ex = Math.round(x + Math.cos(a) * 9), ey = Math.round(y + Math.sin(a) * 3); rect('#e5b74b', ex - 1, ey, 3, 1), rect('#e5b74b', ex, ey - 1, 1, 3), rect('#fdf5dc', ex, ey, 1, 1) }
}
/** Ponto de base de um freguês: sentado, vale a cadeira (e a mesa ao lado, na mesma fileira); na rede, a rede; em pé, os próprios pés. */
function baseDoCliente(c: Cliente): number {
  if (c.deitado) return baseDe(s.pecas.indexOf(c.rede!))
  if (c.rota.length) return pisoDe(rosto(c.quem, c.humor, c.traje), c.y)
  if (c.banco !== undefined) return baseDe(c.banco)
  if (!sentou(c)) return pisoDe(rosto(c.quem, c.humor, c.traje), c.y)
  const mi = mesaDa(c.cadeira)
  return Math.max(baseDe(c.cadeira), mi >= 0 && Math.abs(s.pecas[mi].y - s.pecas[c.cadeira].y) < 8 ? baseDe(mi) : -Infinity)
}
const RACA_DO_LUTADOR: Record<string, Raca> = { pip: 'halfling', vex: 'changeling', sable: 'tabaxi', rhazek: 'draconato', morgath: 'minotauro' } // os outros são anões
/** Os olhos acesos do minotauro e o clarão em volta. Vai na camada dos avisos: a noite não apaga e quem está à frente cobre. */
function olhosEmBrasa(g: Grid, x: number, y: number, espelho: boolean) {
  const w = g[0].length, l = Math.round(x - w / 2), t = Math.round(y - g.length) // o mesmo canto de `desenha`
  const olhos = g.flatMap((linha, j) => linha.flatMap((c, i): Ponto[] => c === OLHO_MINOTAURO ? [[l + (espelho ? w - 1 - i : i), t + j]] : []))
  const pulso = 1 + Math.sin(tempo / 220) * 0.12
  for (const [px, py] of olhos) {
    const r = 3 * pulso, luz = ctx.createRadialGradient(px + 0.5, py + 0.5, 0, px + 0.5, py + 0.5, r)
    luz.addColorStop(0, `${OLHO_MINOTAURO}38`)
    luz.addColorStop(1, `${OLHO_MINOTAURO}00`)
    ctx.fillStyle = luz
    ctx.fillRect(px + 0.5 - r, py + 0.5 - r, r * 2, r * 2)
  }
  for (const [px, py] of olhos) rect(OLHO_MINOTAURO, px, py, 1, 1) // depois dos clarões, para o miolo ficar vivo
}
/** Os lutadores entre as cordas de trás (na peça) e as da frente (aqui). */
function pintaArena(objs: Fila) {
  const onde = posPalco('arena')
  if (!onde) return
  const [x, y] = onde, dupla = naArena(), brigam = temLuta() && relogio < DIA, g = arenaGrande(), [mx, my] = passeio(), chao = y - 13 + my, base = g === undefined ? baseDe(palcoDe('arena')) : chao
  const volta = luta.ganhou === undefined ? 1 : Math.max(0, 1 - luta.golpe / 3) // quem venceu volta ao meio do ringue
  dupla.forEach((a, n) => {
    const lado = n ? 1 : -1, copia = a.graca === 'copia' && brigam && luta.t > 2.5, g = copia ? disfarce(rivalDe(a)!.g()) : a.g()
    const caiu = brigam && luta.ganhou !== undefined && luta.ganhou !== n, venceu = brigam && luta.ganhou === n
    if (caiu) { // no chão, o changeling volta a ser ele mesmo
      const quedo = derrotado(a), cx = Math.round(x + mx + lado * (afastados() + 1))
      return objs.objeto(base, CAMADA.emCima, () => (desenha(quedo, cx, chao + 1, n > 0), estrelinhas(cx, chao + 1 - quedo.length)))
    }
    const bate = brigam && !venceu && luta.golpe < 0.3 && luta.t > 1, investida = bate ? Math.sin((luta.golpe / 0.3) * Math.PI) : 0
    const dx = luta.vez === n ? -lado * 7 * investida : lado * 3 * investida // um avança, o outro recua
    // cada raça espera o golpe e comemora do seu jeito; o changeling disfarçado se mexe como quem copia
    const raca = RACA_DO_LUTADOR[(copia ? rivalDe(a)! : a).id] ?? 'anao', anda = mx && (venceu ? volta > 0 && volta < 1 : luta.ganhou === undefined && Math.abs(Math.cos(luta.t * 0.9)) > 0.5), p = !brigam || bate ? PARADO : quadroDe(raca, anda ? 'andar' : venceu ? 'rir' : 'guarda', tempo + n * 700)
    const quadro = posar(g, raca, p), px = Math.round(x + mx * (venceu ? volta : 1) + lado * afastados() + dx), py = chao - p.sobe
    objs.objeto(base, CAMADA.emCima, () => desenha(quadro, px, py, n > 0))
    if (a.id === 'morgath') objs.aviso(base, () => olhosEmBrasa(quadro, px, py, n > 0)) // o disfarce do changeling tem outra cor: não acende
  })
  const frente = g === undefined ? base : caixaArena()![3] - 22 // ringue grande: as cordas da frente ficam mais perto de quem olha
  if (g === undefined) objs.objeto(base, CAMADA.louca, () => desenha(cordasPintadas(), x, y))
  else { const [x0, , x1, y1] = caixaArena()!; objs.objeto(frente, CAMADA.louca, () => cercaGrande(s.fazenda[g].chao ?? 'areia', x0, x1, y1 - 32)) }
  if (gorjetaPalco.arena) objs.objeto(frente, CAMADA.gorjeta, () => desenha(recorte(MOEDAS), x, y - 2))
}
/** Desenha o mundo como a câmera o vê, com a luz da hora `h`. `seg`: segundos desde o último desenho, para as faíscas. */
function pinta(seg: number, h: number) {
  const k = canvas.width / W // pixels do canvas por pixel do mundo (ver ZOOMS)
  ctx.setTransform(k, 0, 0, k, -Math.round(cam.x) * k, -Math.round(cam.y) * k)
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(fundo, -ESQ, -FORA)
  for (const k of PLOTS) if (naTela(caixaArea(k))) terreno(k)
  for (const c of salas) if (naTela(c.caixa)) anexo(c)
  for (const p of s.pecas) if (p.tipo === 'tapete') desenha(gradeDe(p), p.x, p.y) // no chão, embaixo de tudo
  for (const [x, y] of sujeira) rect('#725b4d', x - 5, y - 2, 10, 4), rect('#92681e', x - 3, y - 3, 6, 2), rect('#c38f2d', x - 1, y - 2, 2, 1)
  for (const [x, y] of pegadas) pe(x - 4, y - 2), pe(x + 1, y - 6) // pé esquerdo e direito, um passo à frente
  chuvaNoChao()
  neveNoChao()
  for (let k = 0; k < 9; k++) if (!s.areas.includes(k)) areaTrancada(k)
  porta()
  lanternas(h)
  tabuleta()
  for (const [x, y] of chamines()) rect('#2c1e1b', x - 6, y + 1, 12, 11), rect('#745d50', x - 5, y + 2, 10, 9), rect('#8c8069', x - 5, y + 2, 10, 2), rect('#2c1e1b', x - 3, y + 5, 6, 4)
  if (h < 11.5) passarinhos(h)
  const arvores = ARVORES.flatMap((p, k) => (semArvore(...p) ? [] : [k]))
  // sombras: tudo que está no chão
  s.pecas.forEach((p, i) => { if (rasa(p) || p.tipo === 'mesa' || p.tipo === 'cadeira' || p.tipo === 'balcao') return; const [x0, , x1] = caixaDe(i); sombra((x0 + x1) / 2, p.y, (x1 - x0) * 0.9) })
  for (const c of clientes) if (!sentou(c) && c.estado !== 'brigando' && c.estado !== 'quarto') sombra(c.x, c.y, 10) // sentado, a cadeira já cobre
  for (const a of [henridu, ...ajudantes, ...passantes]) sombra(a.x, a.y, 10)
  for (const [x, y] of [...arvores.map((k) => ARVORES[k]), ...POSTES, ...postesFazenda(), QUADRO, ...(s.barraca ? [BANCA] : [])]) if (!construido(x, y)) sombra(x, y, 14)

  const objs = fila()
  // o fogo da lareira se mexe sempre (cada uma num quadro); fornalha muda de cara: apagada, cozinhando (fogo) e pronta (brasa)
  const visual = (p: Peca, i: number) => p.tipo === 'pote' ? POTES_G[Math.min(4, Math.ceil(((potes.get(p) ?? 0) / POTE_MAX) * 4))] : p.tipo === 'cervejaria' ? CERVEJARIA_ESTADOS[vivo[i].receita && !estragou(vivo[i]) ? (vivo[i].receita!.id === 'cerveja' ? 'clara' : 'escura') : 'vazia'] : p.tipo === 'lareira' && !p.quebrado ? LAREIRA_QUADROS[Math.floor(tempo / 130 + i) % LAREIRA_QUADROS.length] : p.tipo !== 'fornalha' ? gradeDe(p) : !vivo[i].receita || vivo[i].t < 0 ? FORNALHA_ESTADOS.vazia : pronto(vivo[i]) ? FORNALHA_ESTADOS.pronta : FORNALHA_ESTADOS.cozinhando
  s.pecas.forEach((p, i) => rasa(p) || objs.objeto(baseDe(i), CAMADA.movel, () => {
    desenha(p.quebrado ? apagada(rachado(visual(p, i)), 0.4, 0.7) : visual(p, i), p.x, p.y, espelhado(i))
  }))
  const baseBriga = (g: Briga) => Math.max(g.y, g.mesa ? baseDe(s.pecas.indexOf(g.mesa)) : g.y)
  for (const g of brigas) objs.objeto(baseBriga(g), CAMADA.nuvem, () => nuvem(g))
  for (const { a, l, dx } of emCena()) { // artista no tablado, pulando no ritmo; de vez em quando solta brilho, confete ou risada. Sem público, fica parado
    if (l === 'arena') continue
    const [px, py] = posPalco(l)!, p = { x: px + dx, y: py }, publico = publicoDe(l) > 0
    const base = l[0] === 'g' ? pisoDe(a.g(), p.y - 6) : baseDe(palcoDe(l as Palco))
    objs.objeto(base, CAMADA.emCima, () => desenha(a.g(), p.x, p.y - 6 - (publico ? Math.abs(Math.round(Math.sin(tempo / 180) * 2)) : 0)))
    if (gorjetaPalco[l] && dx <= 0) objs.objeto(base, CAMADA.gorjeta, () => desenha(recorte(MOEDAS), px + (dx ? 0 : 15), p.y - 2)) // moedas na beira do tablado
    if (publico && velocidade && !parado() && relogio < DIA && Math.random() < 0.004 * Math.max(1, gracaDe(a))) {
      if (a.licao) gesto('livro', p.x + (Math.random() * 20 - 10), p.y - 30)
      else if (a.palco === 'piadas') gesto('riso', p.x, p.y - 20)
      else explode(p.x, p.y - 20, 6, a.palco === 'magia' ? OURO : CONFETE, 30)
    }
  }
  pintaArena(objs)
  for (const { i, x, y } of velasDeMesa()) objs.objeto(baseDe(i), CAMADA.louca, () => velaDeMesa(x, y, i))
  for (const ci of indices('cadeira')) { // prato sendo comido: em cima da mesa, atrás de quem está sentado
    const c = vivo[ci].cliente, mi = mesaDa(ci)
    if (c?.estado !== 'comendo' || c.rota.length || mi < 0) continue
    const [x, y] = pratoEm(ci)
    objs.objeto(baseDe(mi), CAMADA.louca, () => desenha(pequena(icone(c.prato!.icone)), x, y + 2))
  }
  for (const ci of indices('cadeira')) {
    const resto = vivo[ci].resto, mi = mesaDa(ci)
    if (!resto?.louca) continue
    const [x, y] = pratoEm(ci), louca = resto.louca
    objs.objeto(baseDe(mi < 0 ? ci : mi), CAMADA.louca, () => desenha(pequena(louca), x, y + 2))
  }
  for (const c of clientes) {
    if (c.estado === 'brigando') continue // está dentro da nuvem
    if (c.deitado) { // na rede: de lado, com a beirada do pano por cima
      const { x, y } = c.rede!
      objs.objeto(baseDe(s.pecas.indexOf(c.rede!)), CAMADA.pessoa, () => (desenha(deitadoG(rosto(c.quem, cara(c), c.traje)), x - 1, y - 7), desenha(naMadeira(REDE_FRENTE_G), x, y)))
      continue
    }
    const senta = sentou(c) && !c.rota.length, mi = senta ? mesaDa(c.cadeira) : -1
    const esq = c.rota.length ? c.rota[0][0] < c.x : senta ? mi >= 0 && s.pecas[mi].x < c.x : c.x > (c.dardos?.x ?? c.vendo?.em[0] ?? 336)
    const pulo = c.estado === 'dormindo' && !c.rede ? -3 : 0 // dormindo: debruçado na mesa
    const base = baseDoCliente(c)
    const naCama = c.estado === 'quarto' ? Math.min(7, aMais(c.quem)) : 0 // na cama, os altos descem: a cabeça fica no travesseiro e os pés, embaixo da coberta
    objs.objeto(base, CAMADA.pessoa, () => {
      const acao = acaoDe(c)
      boneco(c.quem, rosto(c.quem, cara(c, acao), c.traje), c.x, c.y - pulo + naCama, esq, acao, c.cadeira * 370 + c.traje * 190)
      if (c.estado === 'levando') desenha(pequena(icone(c.prato!.icone)), c.x + (esq ? -5 : 5), c.y - 10 - pulo) // prato na mão
      if (senta && ehLeitura(c.cadeira) && c.estado === 'comendo') desenha(LIVRO_G, c.x, c.y - 2 - pulo)
      if (c.dardos && c.estado === 'esperando' && !c.rota.length) { // o dardo sai da mão e chega no alvo
        const voo = ((tempo + c.x * 90) % 1800) / 350
        if (voo < 1) rect('#e5b74b', Math.round(c.x + (c.dardos.x - c.x) * voo), Math.round(c.y - 12 + (c.dardos.y - c.y - 4) * voo), 1, 3)
      }
    })
  }
  for (const a of ajudantes) objs.objeto(pisoDe(uniforme(a.quem), a.y), CAMADA.pessoa, () => boneco(a.quem, uniforme(a.quem), a.x, a.y, !!a.rota.length && a.rota[0][0] < a.x, andar(a), 330))
  objs.objeto(pisoDe(uniforme(HENRIDU), henridu.y), CAMADA.pessoa, () => {
    boneco(HENRIDU, uniforme(HENRIDU), henridu.x, henridu.y, !!henridu.rota.length && henridu.rota[0][0] < henridu.x, andar(henridu))
  })
  for (const c of clientes) if (c.estado === 'quarto') { // deitado: a coberta passa por cima do corpo
    const leito = camas(c.quarto!).find(([cx, cy, w]) => Math.abs(cx - c.x) <= w / 2 && Math.abs(cy + 4 - c.y) < 4)
    if (leito) objs.objeto(baseDoCliente(c), CAMADA.coberta, () => coberta(...leito))
  }
  CASAS.forEach((c, k) => { if (casas.includes(c)) for (const [g, x, y] of MOVEIS_CASA[k % MOVEIS_CASA.length]) objs.objeto(pisoDe(g, c.y * 16 + y), CAMADA.movel, () => desenha(g, x - 80, c.y * 16 + y)) })
  for (const k of arvores) { const [x, y] = ARVORES[k]; objs.objeto(y, CAMADA.movel, () => ctx.drawImage(colhidas.has(k) ? SEM_MACA : TRONCOS[k], x - 16, y - TRONCOS[k].height)) }
  for (const [k, [x, y]] of canteiros()) objs.objeto(pisoDe(props[k], y), CAMADA.movel, () => desenha(props[k], x, y))
  for (const [x, y] of POSTES) objs.objeto(y, CAMADA.movel, () => poste(x, y, h >= ACENDE))
  for (const [x, y] of postesFazenda()) objs.objeto(y, CAMADA.movel, () => poste(x, y, acende(h), corLuz()))
  const especial = especialHoje()
  if (especial) {
    objs.objeto(BANCA[1], CAMADA.movel, () => desenha(arteTaverna.barraca, ...BANCA))
    if (!hoje.barraca) objs.aviso(BANCA[1], () => balao(icone(especial.icone), BANCA[0], BANCA[1] - 34 + Math.round(Math.sin(tempo / 300)))) // esgotou: sem balão
  }
  objs.objeto(QUADRO[1], CAMADA.movel, () => quadroNegro(QUADRO))
  for (const p of passantes) objs.objeto(pisoDe(rosto(p.quem, 'neutro', p.traje), p.y), CAMADA.pessoa, () => boneco(p.quem, rosto(p.quem, 'neutro', p.traje), p.x, p.y, p.rota[0]?.[1] < p.y, andar(p), p.traje * 210))
  // comida, bebida e gorjeta são coisas do mundo: ficam embaixo da luz/sombra da noite
  s.pecas.forEach((p, i) => {
    const v = vivo[i], r = v.receita
    if (p.tipo === 'balcao' && v.prato) { const g = icone(v.prato.receita.icone); objs.objeto(baseDe(i), CAMADA.emCima, () => desenha(p.k ? pequena(g) : recorte(g), p.x, p.y - 8)) }
    if (v.guardado) { const g = recorte(icone(v.guardado.receita.icone)); objs.objeto(baseDe(i), CAMADA.emCima, () => desenha(g, p.x, p.y - 4)) } // na frente do vão do estoque
    if (!r || !pronto(v)) return
    const topo = caixaDe(i)[1] - 2
    objs.objeto(baseDe(i), CAMADA.emCima, () => { // pronto em cima do fogão/barril/mesa de alquimia
      const pula = estragou(v) ? 0 : Math.round(Math.sin(tempo / 150) * 2)
      rect(estragou(v) ? '#715a4c' : '#fdf5dc', p.x - 9, topo - 18 + pula, 18, 16)
      const g = recorte(icone(r.icone))
      desenha(estragou(v) ? apagada(g, 1, 0.6) : g, p.x, topo - 3 + pula)
      if (!estragou(v)) rect('#e5b74b', p.x - 9, topo - 19 + pula, 18, 1)
    })
  })
  for (const ci of indices('cadeira')) {
    const resto = vivo[ci].resto, mi = mesaDa(ci)
    if (!resto?.gorjeta) continue
    const [x, y] = pratoEm(ci)
    objs.objeto(baseDe(mi < 0 ? ci : mi), CAMADA.gorjeta, () => {
      const bob = Math.round(Math.sin(tempo / 200 + x) * 1.5)
      desenha(recorte(resto.vip ? icone('d') : MOEDAS), x + 1, y - 1 + bob)
      if (resto.vip && Math.floor(tempo / 200) % 3 === 0) rect('#fbf3da', x + 5, y - 11 + bob, 1, 1)
    })
  }
  objs.mundo()
  fumaca()
  chuvaNoAr()
  neveNoAr()
  luzes(h)
  if (h > ACENDE) vagalumes(h)
  // daqui até `objs.avisos`: balões, barras e números, cada um no ponto de base do dono
  for (const g of brigas) objs.aviso(baseBriga(g), () => barraBriga(g))
  avisosAnexo(objs)
  avisosFazenda(objs)
  for (const [p, v] of potes) objs.aviso(baseDe(s.pecas.indexOf(p)), () => texto(v >= POTE_MAX ? 'Full' : `${v}g`, p.x, p.y - 15, '#e5b74b'))

  if (!mapaInteiro()) selosBalcao(objs)
  s.pecas.forEach((p, i) => {
    const v = vivo[i]
    const r = v.receita
    if (!r) return
    const topo = caixaDe(i)[1] - 2
    if ((p.tipo === 'forno' || p.tipo === 'fornalha') && !pronto(v) && v.t >= 0) { // fogo aceso
      objs.aviso(baseDe(i), () => {
      const luz = ctx.createRadialGradient(p.x, p.y - 10, 0, p.x, p.y - 10, 22)
      luz.addColorStop(0, '#c77d4d' + ['36', '48', '40', '30'][Math.floor(tempo / 125) % 4])
      luz.addColorStop(1, '#c77d4d00')
      ctx.fillStyle = luz
      ctx.fillRect(p.x - 22, p.y - 32, 44, 44)
      })
    }
    if (pronto(v) || mapaInteiro()) return
    if (p.tipo === 'alquimia' || p.tipo === 'cervejaria') return objs.aviso(baseDe(i), () => barraAlquimia(p.x, topo, r, v.t))
    objs.aviso(baseDe(i), () => {
      rect('#2c1e1b', p.x - 11, topo - 5, 22, 5)
      rect('#a8b46a', p.x - 10, topo - 4, Math.round(20 * Math.max(0, v.t / r.tempo)), 3)
    })
  })
  if (pisca(250)) for (const tarefa of [henridu.tarefa, ...limpezas]) { // mancha e pegada na fila do Henridu piscam como a mesa
    if (tarefa?.tipo === 'acorda' && tarefa.quem.estado === 'dormindo') { // dorminhoco na fila: contorno em volta do corpo, 3 px mais baixo (debruçado)
      const { quem, traje, humor, x, y, rede } = tarefa.quem, [x0, y0, x1, y1] = contorno(rosto(quem, humor, traje))
      ctx.strokeStyle = '#8aaeba'
      if (tarefa.quem.deitado) { const [a, b, d, e] = caixaDe(s.pecas.indexOf(rede!)); ctx.strokeRect(a - 1.5, b - 1.5, d - a + 3, e - b + 3) }
      else ctx.strokeRect(Math.round(x) + x0 - 1.5, Math.round(y) + (rede ? 0 : 3) + y0 - 1.5, x1 - x0 + 3, y1 - y0 + 3)
    }
    if (tarefa?.tipo !== 'mancha' && tarefa?.tipo !== 'pegada') continue
    const [x, y] = tarefa.ponto
    ctx.strokeStyle = '#8aaeba'
    if (tarefa.tipo === 'mancha') ctx.strokeRect(x - 7.5, y - 5.5, 15, 9) // mancha: x-5..x+5, y-3..y+2
    else ctx.strokeRect(x - 6.5, y - 8.5, 13, 15) // pegadas: x-4..x+4, y-6..y+4
  }
  for (const ci of indices('cadeira')) {
    const resto = vivo[ci].resto
    if (!resto) continue
    const [x, y] = pratoEm(ci)
    if (resto.limpar && pisca(250)) ctx.strokeStyle = '#8aaeba', ctx.strokeRect(x - 6.5, y - 9.5, 14, 13) // na fila do Henridu
  }
  for (const c of clientes) objs.aviso(c.estado === 'brigando' ? c.y : baseDoCliente(c), () => {
    const alto = aMais(c.quem) // tudo sobe junto com a cabeça
    if (c.pedido) rect('#e5b74b', c.x - 2, c.y - 17 - alto, 5, 1), rect('#e5b74b', c.x - 2, c.y - 19 - alto, 1, 2), rect('#e5b74b', c.x, c.y - 19 - alto, 1, 2), rect('#e5b74b', c.x + 2, c.y - 19 - alto, 1, 2) // coroa na cabeça
    if (c.estado === 'brigando') return
    if (c.estado === 'quarto' && doQuarto(c.quarto!).uso === 'casais') return
    if ((c.estado === 'dormindo' || c.estado === 'quarto') && !mapaInteiro()) texto('Zzz'.slice(0, 1 + Math.floor(tempo / 500) % 3), c.x + 6, c.y - 16 - (c.estado === 'dormindo' && !c.deitado ? alto : 0) - Math.floor(tempo / 250) % 3, '#84a9b5')
    const limite = c.estado === 'fila' ? PACIENCIA_FILA : c.pedido ? PACIENCIA_VIP : PACIENCIA
    const espera = (c.estado === 'esperando' || c.estado === 'fila') && !c.rota.length
    const humor: Emote | undefined = c.emoteT ? c.emote : espera && c.sozinho ? 'sozinho' : espera && !c.vendo ? emoteDaEspera(c.t, limite) : undefined // quem quer ficar sozinho mostra isso enquanto espera
    if (humor && !mapaInteiro()) emote(humor, c.x, c.y - (espera ? 28 : 19) - alto)
    if (!espera) return
    const resta = 1 - c.t / limite
    // de baixo para cima, sem encostar: coroa, paciência, balão do pedido
    if (!c.vendo) { // entretido não mostra a barra de espera
      rect('#2c1e1b', c.x - 7, c.y - 25 - alto, 14, 4)
      rect(resta > 0.5 ? '#a8b46a' : resta > 0.25 ? '#e5b74b' : '#db6b54', c.x - 6, c.y - 24 - alto, Math.max(1, Math.round(12 * resta)), 2)
    }
    if (c.pedido) balao(icone(c.pedido.icone), c.x, c.y - 29 - alto)
  })
  if (telaAvisos.canvas.width !== canvas.width || telaAvisos.canvas.height !== canvas.height) [telaAvisos.canvas.width, telaAvisos.canvas.height] = [canvas.width, canvas.height]
  const tela = ctx
  telaAvisos.setTransform(1, 0, 0, 1, 0, 0)
  telaAvisos.clearRect(0, 0, canvas.width, canvas.height)
  telaAvisos.setTransform(tela.getTransform())
  telaAvisos.imageSmoothingEnabled = false
  ctx = telaAvisos
  try { objs.avisos(ctx) } finally { ctx = tela }
  ctx.save()
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.drawImage(telaAvisos.canvas, 0, 0)
  ctx.restore()
  if (colocando && pisca(300)) { // modo colocar: balcões vazios piscando em dourado
    ctx.lineWidth = 1
    ctx.strokeStyle = '#e5b74b'
    for (const b of balcoesVazios()) { const [x0, y0, x1, y1] = caixaBalcao(b); ctx.strokeRect(x0 - 1.5, y0 - 1.5, x1 - x0 + 3, y1 - y0 + 3) }
  }
  if (arrumando) {
    ctx.lineWidth = 1
    const area = laco && caixaLaco(laco), pegas = area ? pecasNoLaco(area).filter((i) => !ficaParada(i)) : grupo
    s.pecas.forEach((p, i) => {
      if (p.k === 'vaga') return
      const [x0, y0, x1, y1] = caixaDe(i), levada = arrasto?.grupo?.find((l) => l.i === i), solto = !!levada || arrasto?.i === i
      ctx.strokeStyle = solto ? (arrasto!.ok ? '#a8b46a' : levada && !levada.erro ? '#db6b5480' : '#db6b54') : i === escolhida || pegas.includes(i) ? '#fbf3da' : presa(i) ? '#db6b5460' : '#89aebac0' // azul é a cor do modo arrumar
      ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0 - 1, y1 - y0 - 1)
    })
    if (area) {
      const [x0, y0, x1, y1] = area.map(Math.round)
      ctx.fillStyle = '#89aeba30', ctx.fillRect(x0, y0, x1 - x0, y1 - y0)
      ctx.strokeStyle = '#fbf3da', ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0, y1 - y0)
    }
    guiasDeMesa()
    alcance()
    for (const a of ajudantes) { // ajudantes contratados também se arrastam: mesmo contorno (verde enquanto segura)
      ctx.strokeStyle = puxado?.a === a ? '#a8b46a' : '#89aebac0'
      ctx.strokeRect(Math.round(a.x) - 7.5, Math.round(a.y) - 16.5, 15, 18)
    }
    // cadeira sem mesa do lado não recebe ninguém
    for (const ci of indices('cadeira')) if (mesaDa(ci) < 0 && !semMesa(s.pecas[ci])) texto('?', s.pecas[ci].x, s.pecas[ci].y - 12, '#db6b54')
    tituloDoModo(pegas.length > 1 ? `Arrange: ${pegas.length} selected` : 'Arrange: drag anything', '#89aeba') // no alto, entre os painéis do topo: o painel de dicas fica embaixo
  }
  if (vendendo) { // modo vender: contorno em tudo que dá para vender, o preço em cima da peça sob o cursor
    ctx.lineWidth = 1
    const sob = ultimoPonto ? pecaEm(ultimoPonto) : undefined
    s.pecas.forEach((p, i) => {
      if (p.k === 'vaga') return
      const [x0, y0, x1, y1] = caixaDe(i), emUso = presa(i) || !!vivo[i].prato || !!vivo[i].guardado || !!vivo[i].receita
      ctx.strokeStyle = emUso ? '#db6b5440' : i === sob ? '#a8b46a' : '#a8b46a80' // verde é a cor do modo vender (azul é do arrumar)
      ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0 - 1, y1 - y0 - 1)
      if (i === sob) texto(emUso ? 'In use' : `+${reembolso(p)}g`, (x0 + x1) / 2, y0 - 3, emUso ? '#db6b54' : '#a8b46a')
    })
    tituloDoModo('Sell: click a piece for half its price', '#a8b46a')
  }
  if (portando) desenhaPortas()
  if (murando) desenhaParedes()
  if (zonando) { // modo zona: cada sala e terreno com o nome do que é; borda amarela no que está à venda (o preço já está lá), cinza no que ainda não abriu
    ctx.lineWidth = 1
    for (const { nome, trava, caixa: c } of vagas()) {
      const [x0, y0, x1, y1] = c, cor = trava ? '#ad9a7d' : '#e5b74b'
      if (trava) ctx.fillStyle = '#2e201d60', ctx.fillRect(x0 + 2, y0 + 2, x1 - x0 - 4, y1 - y0 - 4)
      ctx.strokeStyle = !trava && ultimoPonto && dentro(ultimoPonto, c) ? '#fbf3da' : cor
      ctx.strokeRect(x0 + 2.5, y0 + 2.5, x1 - x0 - 5, y1 - y0 - 5)
      if (nome) texto(nome, (x0 + x1) / 2, (y0 + y1) / 2 + 3, cor)
    }
    const sob = ultimoPonto && zonaEm(ultimoPonto)?.caixa.join()
    for (const { nome, caixa: [x0, y0, x1, y1], cor = '#8aaeba' } of zonas()) {
      const nela = sob === [x0, y0, x1, y1].join()
      ctx.fillStyle = cor + (nela ? '50' : '20')
      ctx.fillRect(x0 + 2, y0 + 2, x1 - x0 - 4, y1 - y0 - 4)
      ctx.strokeStyle = nela ? '#fbf3da' : cor
      ctx.strokeRect(x0 + 2.5, y0 + 2.5, x1 - x0 - 5, y1 - y0 - 5)
      texto(nome, (x0 + x1) / 2, (y0 + y1) / 2 + 3, nela ? '#fbf3da' : cor)
    }
    tituloDoModo('Zone: click to change or to buy', '#e5b74b')
  }
  for (const f of faiscas) (f.t += seg), (f.vy += 160 * seg), (f.x += f.vx * seg), (f.y += f.vy * seg), rect(f.cor, f.x, f.y, f.t < 0.3 ? 2 : 1, 1)
  faiscas.splice(0, faiscas.length, ...faiscas.filter((f) => f.t < 0.9))
  for (const g of gestos) g.icone ? g.t >= 0 && balao(g.icone as Grid, g.segue!.x, g.segue!.y + g.y) : desenhaGesto(rect, g)
  for (const t of textos) texto(t.txt, t.x, t.y - t.t * 14, t.cor)
  if (cam.x > 40 && s.dia <= 2 && !fimDoDia) texto('◄ A', cam.x + 12, cam.y + 58, '#fdf5dc') // acima da porta
  if (!aberto() && !fimDoDia) tituloDoModo('Closed: finishing the last guests', '#e5b74b', arrumando || vendendo || zonando || portando || murando ? 1 : 0) // com um modo ligado, desce uma linha para não cobrir o título dele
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
// ---------------------------------------------------------------- menu principal: aparece ao abrir a página, com a taverna parada atrás
const menu = $('menu')
let jogando = false // já saiu do menu uma vez: dá para continuar mesmo no dia 1, que ainda não tem save
const fotoDe = (v: Partial<typeof s>, noite = false) => { const f = v.foto?.[noite ? 1 : 0]; return f?.startsWith('data:image/') ? f : '' } // save de antes das fotos: vazio até fechar um dia
/** Entra no slot `n`. O de agora só fecha o menu; outro recarrega a página, porque o jogo inteiro é montado a partir do save. */
function abreTaverna(n: number, como = 'normal') {
  if (n === slotAtual && (noSlot(n) || como === 'normal')) return mostraMenu(false)
  try { localStorage.setItem(SLOT, String(n)), sessionStorage.setItem(PULA_MENU, como) } catch { /* modo privado: não há slots */ }
  location.reload()
}
/** O arquivo escolhido para importar: a taverna que há nele ou por que não serve. Só vai para um slot quando o jogador escolhe qual. */
let importada: ReturnType<typeof deArquivo> = { erro: '' }
/** Abre a escolha de arquivo e mostra no menu o que veio. Cancelar não muda nada. */
function escolheArquivo() {
  const campo = document.createElement('input')
  campo.type = 'file'
  campo.accept = '.json,application/json'
  campo.addEventListener('change', async () => {
    const arquivo = campo.files?.[0]
    if (!arquivo) return
    const ilegivel = { erro: 'This file could not be read.' }
    importada = arquivo.size > ARQUIVO_MAX ? { erro: 'This file is too big to be a Tavern Manager save.' }
      : await arquivo.text().then((t) => deArquivo(t, { decor: (k) => Object.hasOwn(props, k), artista: (id) => ARTISTAS.some((a) => a.id === id) }), () => ilegivel)
    modal.hidden = true
    if (menu.hidden) mostraMenu(true)
    menuPrincipal('importar')
  })
  campo.click()
}
/** Telas do menu: a inicial, a lista de slots, o começo de uma taverna no slot `n`, a confirmação de apagar a do slot `n`, para onde vai a importada e a confirmação de pôr ela no lugar da do slot `n`. */
function menuPrincipal(tela: 'inicio' | 'slots' | 'novo' | 'apagar' | 'importar' | 'trocar' = 'inicio', n = slotAtual) {
  const fundoDoMenu = fotoDe(s, horaReal(new Date().getHours()) >= ACENDE), livre = SAVES.find((k) => !noSlot(k)), temJogo = !!noSlot(slotAtual), avancado = recordes.dia > 1 // só para quem já passou do primeiro dia em alguma taverna
  menu.style.setProperty('--foto', fundoDoMenu ? `url("${fundoDoMenu}")` : 'none') // sem foto, aparece a taverna parada atrás
  const aviso = !jogando ? '' : `<p>${novo && s.dia === 1 ? 'Day 1 is not saved yet: leaving now loses this tavern.' : `Day ${s.dia} is not over: if you leave now, it starts over when you come back.`}</p>`
  const telas = {
    inicio: () => `${temJogo ? '<button class="btn btn-gold continua" data-m="joga">Continue<small data-slot="' + slotAtual + '"></small></button><div class="par"><button class="btn" data-m="novo">New game</button><button class="btn" data-m="lista">Load game</button></div>' : '<button class="btn btn-gold" data-m="novo">New game</button><button class="btn" data-m="arquivo">Import a tavern</button>'}
      <div><button class="btn" data-m="recordes">${svg(ICONE_TROFEU, 16)}Records</button><button class="btn" data-m="config">${svg(ICONE_CONFIG, 16)}Settings</button><a class="btn" href="/guide" target="_blank" rel="noopener">${svg(ICONE_LIVRO, 16)}Guide</a></div>`,
    slots: () => `${aviso}${livre ? '' : '<p>All 3 slots are full. Delete a tavern to start a new one.</p>'}
      ${SAVES.map((k) => `<div class="save">${noSlot(k)
        ? `<button class="btn${k === slotAtual ? ' btn-gold' : ''}" data-m="slot-${k}"><b>${k}</b><span data-slot="${k}"></span></button>${lerSave(chaveDo(k)) ? `<button class="btn" data-m="exporta-${k}" aria-label="Export the tavern in slot ${k} to a file" title="Export to file">${svg(ICONE_EXPORTA, 16)}</button>` : ''}<button class="btn perigo" data-m="apagar-${k}" aria-label="Delete the tavern in slot ${k}" title="Delete">✕</button>`
        : `<button class="btn vazio" data-m="novo-${k}"><b>${k}</b><span>Empty · New game</span></button>`}</div>`).join('')}
      <div class="par"><button class="btn" data-m="arquivo">Import a tavern</button><button class="btn" data-m="volta">Back</button></div>`,
    novo: () => `${aviso}<button class="btn btn-gold modo" data-m="normal">New game<small>Tools and panels open one by one as the days go by.</small></button>
      ${avancado ? `<button class="btn modo" data-m="avancado"><span>${svg(MARTELOS, 16)}Advanced</span><small>Every tool and panel is open on day 1. Dirt, rain, fights and crowds still come with the days.</small></button>` : ''}
      <button class="btn" data-m="volta">Back</button>`,
    apagar: () => `<p>Delete this tavern?</p><p class="qual" data-slot="${n}"></p><p>${lerSave(chaveDo(n)) ? 'You can bring it back in Settings, until you delete another one.' : 'Day 1 is not saved yet, so it will be lost.'}</p>
      <button class="btn" data-m="volta">Keep it</button><button class="btn perigo" data-m="apaga">Yes, delete it</button>`,
    importar: () => 'erro' in importada
      ? `<p class="vermelho" role="alert">${importada.erro}</p><p>Your taverns were not changed.</p>
        <button class="btn btn-gold" data-m="arquivo">Choose another file</button><button class="btn" data-m="volta">Back</button>`
      : `<p>Import this tavern?</p><p class="qual importada"></p><p>Choose a slot for it.</p>
        ${SAVES.map((k) => `<div class="save"><button class="btn${noSlot(k) ? '' : ' vazio'}" data-m="poe-${k}"><b>${k}</b>${noSlot(k) ? `<span data-slot="${k}"></span>` : '<span>Empty</span>'}</button></div>`).join('')}
        <button class="btn" data-m="volta">Cancel</button>`,
    trocar: () => `<p>Replace this tavern?</p><p class="qual" data-slot="${n}"></p><p>With the one from the file:</p><p class="qual importada"></p>
      <p>${lerSave(chaveDo(n)) ? 'You can bring the old one back in Settings, until you delete or replace another one.' : 'Day 1 is not saved yet, so it will be lost.'}</p>
      <button class="btn" data-m="volta">Keep it</button><button class="btn perigo" data-m="troca">Yes, replace it</button>`,
  }
  menu.innerHTML = `<h1><span class="caneca" aria-hidden="true">${svg(COPO_VAZIO, 64)}${svg(icone('B'), 64)}</span><span>Tavern<br><b>Manager</b></span></h1>
    <nav aria-label="Main menu">${telas[tela]()}</nav>`
  menu.querySelectorAll<HTMLElement>('[data-slot]').forEach((e) => {
    const v = noSlot(Number(e.dataset.slot))!
    e.textContent = resumoDoSave(v)
    if (v.avancado) e.insertAdjacentHTML('afterbegin', svg(MARTELOS, 16))
  })
  const nova = menu.querySelector('.importada')
  if (nova && 'save' in importada) nova.textContent = resumoDoSave(importada.save)
  const poe = (k: number) => {
    if (!('save' in importada)) return
    if (!guardaImportada(k, importada.save)) return (importada = { erro: 'There is no room left in this browser for another save.' }), menuPrincipal('importar')
    if (k !== slotAtual && noSlot(slotAtual)) return menuPrincipal('slots') // a de agora segue como está
    try { localStorage.setItem(SLOT, String(k)) } catch { /* modo privado */ }
    location.reload()
  }
  const acoes: Record<string, (k: number) => void> = {
    arquivo: escolheArquivo,
    exporta: exportaTaverna,
    poe: (k) => (noSlot(k) ? menuPrincipal('trocar', k) : poe(k)),
    troca: () => poe(n),
    joga: () => mostraMenu(false),
    lista: () => menuPrincipal('slots'),
    novo: (k) => { const alvo = k || livre; !alvo ? menuPrincipal('slots') : avancado || jogando ? menuPrincipal('novo', alvo) : abreTaverna(alvo) },
    slot: (k) => abreTaverna(k),
    normal: () => abreTaverna(n),
    avancado: () => abreTaverna(n, 'avancado'),
    apagar: (k) => menuPrincipal('apagar', k),
    volta: () => menuPrincipal(tela === 'apagar' ? 'slots' : tela === 'trocar' ? 'importar' : 'inicio'),
    apaga: () => {
      apagaTaverna(n)
      if (n === slotAtual) location.reload()
      else menuPrincipal('slots')
    },
    recordes: painelRecordes,
    config: () => config(),
  }
  menu.querySelectorAll<HTMLButtonElement>('[data-m]').forEach((b) => b.addEventListener('click', () => { const [a, k] = b.dataset.m!.split('-'); acoes[a](Number(k)) }))
  menu.querySelector<HTMLElement>('nav .btn')!.focus()
}
function mostraMenu(liga: boolean) {
  menu.hidden = !liga
  for (const e of cena.children) (e as HTMLElement).inert = liga && e !== menu && e !== modal // nada do jogo recebe clique nem teclado; o painel abre por cima do menu
  musica.pausada = !liga && velocidade === 0 // jogo pausado também tem música no menu
  trocaMusica(liga)
  if (liga) return menuPrincipal()
  ultimaDica = performance.now() // a mensagem de boas-vindas fica um pouco
  avisar(!novo || jogando ? 'Welcome back!' : s.avancado ? 'Advanced start: every tool and panel is open. Spend your gold wisely!' : 'Day 1: sit back and watch. Your first guest is coming!')
  if (!novo && !jogando) anunciaDia() // o dia foi salvo ao fechar o anterior: os avisos dele ainda não apareceram
  jogando = true
  try { localStorage.setItem(SLOT, String(slotAtual)) } catch { /* modo privado */ }
}
addEventListener('keydown', (e) => { // os atalhos do jogo só valem depois do menu
  if (menu.hidden) return
  e.stopImmediatePropagation()
  tocarMusica() // uma tecla também serve de primeiro gesto
  if (e.key === 'Escape') modal.hidden ? menuPrincipal() : (modal.hidden = true)
}, true)

// ---------------------------------------------------------------- recordes e conquistas: de todas as tavernas, fora do save
const RECORDES = 'tavern-manager-recordes'
let recordes: Recordes = SEM_RECORDES
try { recordes = { ...SEM_RECORDES, ...JSON.parse(localStorage.getItem(RECORDES) ?? '{}') } } catch { /* sem recordes ainda */ }
/** Confere a taverna de agora e devolve as conquistas novas. `dia`: o dia a que ela já chegou. */
/** Conquista nova vira aviso no balão e no painel do Henridu. */
function anunciaConquistas(lista: typeof CONQUISTAS) {
  for (const c of lista) {
    const txt = `Achievement: ${c.nome}! ${c.desc}.`
    anota(txt)
    filaDicas.push(txt)
  }
}
/** Confere as conquistas no meio do dia, uma vez por segundo, contando o dia ainda aberto. */
let conferido = 0
function confereConquistas(agora: number) {
  if (!jogando || !menu.hidden || fimDoDia || agora - conferido < 1000) return
  conferido = agora
  const parcial: DiaFechado = { dia: s.dia, vendas: hoje.vendas, gorjetas: hoje.gorjetas, custos: hoje.custos, salarios: 0, lucro: 0, servidos: hoje.servidos, bravos: 1, vips: hoje.vips, nota: null, fama: famaAgora() } // bravos e nota só valem com o dia fechado
  anunciaConquistas(atualizaRecordes(s.dia, [...s.historico.filter((d) => d.dia !== s.dia), parcial]))
}
function atualizaRecordes(dia: number, historico = s.historico) {
  const antes = recordes.conquistas
  recordes = juntaRecordes(recordes, { dia, servidos: s.servidos, fama: s.fama, areas: s.areas.filter((k) => k < PLOT_0).length, equipe: s.equipe, historico })
  try { localStorage.setItem(RECORDES, JSON.stringify(recordes)) } catch { /* modo privado */ }
  return CONQUISTAS.filter((c) => recordes.conquistas.includes(c.id) && !antes.includes(c.id))
}
function painelRecordes() {
  const r = recordes, tem = (id: string) => r.conquistas.includes(id)
  abrir(`<h2 class="painel-titulo">Records</h2>
    <p class="muted small">The best of every tavern you ran on this device.</p>
    <div class="dia-grade fin-grade">
      ${cartaoFin('Furthest day', `Day ${r.dia}`)}${cartaoFin('Most earned in a day', `${r.ganho}g`)}${cartaoFin('Best day rating', r.nota ? r.nota.toFixed(1) : '-')}
      ${cartaoFin('Most guests in a day', String(r.cheio))}${cartaoFin('Guests in one tavern', String(r.servidos))}${cartaoFin('Achievements', `${CONQUISTAS.filter((c) => tem(c.id)).length} / ${CONQUISTAS.length}`)}
    </div>
    <h3>Achievements</h3>
    <ul class="conquistas">${CONQUISTAS.map((c) => `<li class="${tem(c.id) ? 'ganha' : ''}">${svg(tem(c.id) ? ESTRELA : ESTRELA_APAGADA, 24)}<span><b>${c.nome}</b><small class="muted">${c.desc}</small></span></li>`).join('')}</ul>`)
}
addEventListener('storage', (e) => { // só chega o que outra aba gravou
  if (e.key !== CHAVE || !e.newValue || !jogando) return
  const texto = 'This tavern was just saved in another tab. The last tab to close a day replaces what the other one saved.'
  if (fimDoDia) return avisar(texto)
  abrir(`<h2 class="painel-titulo">Open in two tabs</h2><p>${texto}</p><div class="linha"><button class="btn btn-gold" data-a="recarrega">Load that save here</button><button class="btn" data-a="fica">Keep playing here</button></div>`, { recarrega: () => location.reload(), fica: () => { modal.hidden = true } })
})
if (!novo) atualizaRecordes(s.dia) // taverna de antes dos recordes: conta o que ela já fez
mostraMenu(!modo)
tocarMusica() // onde o navegador deixa, já toca; senão espera o primeiro clique ou tecla
// trapaças de teste: segurar O e P e apertar = (mais um dia), M (+10000 de ouro) ou E (equipe de graça, todas as abas)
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
  if (k === 'm') s.ouro += 10000, som.moeda(), avisar('Cheat: +10000 gold'), hud()
  if (k === 'e') s.gratis = !s.gratis, avisar(s.gratis ? 'Cheat: free staff' : 'Cheat off: staff wages are back'), hud(), equipe()
})
// atalhos: E loja, R arrumar, Espaço pausa/volta, Esc fecha a janela aberta ou abre a configuração
let antesDaPausa = 1
addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && ['z', 'y'].includes(e.key.toLowerCase()) && modal.hidden && !fimDoDia) return e.preventDefault(), e.shiftKey || e.key.toLowerCase() === 'y' ? refaz() : desfaz()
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
  if (k === 'escape' && colocando && !aberto) return e.preventDefault(), (colocando = undefined), avisar('Cancelled.')
  if ((k === 'escape' || k === 'enter') && (vendendo || zonando || portando || murando) && !aberto) return e.preventDefault(), saiDoModo()
  if (k === 'escape') return e.preventDefault(), aberto ? (fimDoDia || (modal.hidden = true)) : $('config').click()
  if (k === ' ' && aberto && (e.target as HTMLElement).closest?.('button, a')) return // botão de um painel: o Espaço aperta ele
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
  if (k === 'z' && zonas().length) $('zonas').click()
  if (k === 'f' && diaAberto() >= ENTRADA_DESDE) $('portas').click()
  if (k === 'b' && diaAberto() >= ENTRADA_DESDE) $('paredes').click()
  if (k === 'k') $('vendermodo').click() // K liga/desliga o modo vender
})
requestAnimationFrame(quadro)
// peças fora da área liberada (saves de antes da grade 3x3) vão para o lugar livre mais próximo dentro dela:
// mesas primeiro, depois cadeiras (que procuram o lado de uma mesa) e o resto
const ordem = (t: Tipo) => (t === 'mesa' ? 0 : t === 'cadeira' ? 1 : 2)
for (const i of s.pecas.map((_, i) => i).sort((a, b) => ordem(s.pecas[a].tipo) - ordem(s.pecas[b].tipo))) {
  const p = s.pecas[i]
  if (p.k === 'vaga' || cabe(i, [p.x, p.y])) continue
  const antes: Ponto = [p.x, p.y]
  ;[p.x, p.y] = [-999, -999] // sai do caminho enquanto procura
  ;[p.x, p.y] = lugarLivre(i) ?? antes // sem lugar livre, fica onde estava
}
