// Tavern Manager: cozinha, serve, limpa e decora. Mais fama, mais anões entrando.
import './style.css'
import './cena.css'
import './jogo.css'
import { ANOES, HENRIDU, type Anao } from './anoes.ts'
import { arteTaverna } from './livre.ts'
import { audio, musica, som, tocarMusica } from './audio.ts'
import { BALCAO_G, CADEIRA_G, MADEIRA, MESA_G, MESA_REDONDA_G } from './arte.ts'
import { PEPITA, dwarfSprite, icone, svg, type Expressao, type Grid } from './sprites.ts'
import {
  COMER, DECOR, DIA, ESTRAGA, MOVEIS, NIVEIS, PACIENCIA, PACIENCIA_VIP, RECEITAS, VIPS,
  FEIRA_ATE, PLACAS, caminho, chanceEntrar, chanceVip, custoCozinha, estrelas, fama, gorjeta, hora, intervalo, pico, precoMovel, precoPronto, type Receita, type Tipo,
} from './regras.ts'

const { props, piso, sprite, arvore } = arteTaverna
type Ponto = [number, number]
type Caixa = [number, number, number, number]
const W = 320, H = 180 // tela lógica, desenhada em dobro no canvas 640x360
const MW = 480, MH = 208 // mundo: rua (10 tiles) à esquerda + taverna (20 tiles)

// ---------------------------------------------------------------- estado salvo
type Peca = { tipo: Tipo; k?: string; x: number; y: number; espelho?: boolean; pago?: number } // k: chave do prop, só decoração
const CHAVE = 'tavern-manager-5' // -5: rua à esquerda, taverna deslocada 160 px
/** Taverna nova: uma mesa com duas cadeiras e um balcão já com maçãs, para o dia 1 andar sozinho. */
const INICIO: Peca[] = [
  { tipo: 'balcao', x: 336, y: 64, pago: 25 },
  { tipo: 'mesa', x: 312, y: 140, pago: 20 },
  { tipo: 'cadeira', x: 298, y: 144, pago: 10 },
  { tipo: 'cadeira', x: 326, y: 144, pago: 10 },
]
const s = { ouro: 150, dia: 1, pecas: INICIO, sat: 10, mudo: false, musica: true, dicas: [] as string[], placa: 0, chuva: false, feira: false, recorde: 0 }
let novo = true
try { novo = !localStorage.getItem(CHAVE) } catch { /* modo privado */ }
try { Object.assign(s, JSON.parse(localStorage.getItem(CHAVE) ?? '{}')) } catch { /* sem save, começa do zero */ }
audio.mudo = s.mudo
audio.musica = s.musica
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(s)) } catch { /* modo privado */ } }

// ---------------------------------------------------------------- planta: rua à esquerda, porta no meio da parede esquerda
/** Pontas da rua: os anões chegam e vão embora por cima ou por baixo. */
const RUA: Ponto[] = [[56, 2], [56, MH - 2]]
const PORTA: Ponto = [168, 112]
const ENTRADA: Caixa = [176, 92, 204, 132] // ninguém bloqueia a porta por dentro
const CHAO: Caixa = [176, 20, 464, 192] // o pé até 188: a câmera fica 14 px para baixo
const mapa = Array.from({ length: 13 }, (_, y) => Array.from({ length: 30 }, (_, x) => {
  if (x < 10) return (x >= 2 && x <= 4) || ((y === 6 || y === 7) && x > 4) ? 'p' : ',' // calçada e grama
  if (x === 10 && (y === 6 || y === 7)) return 'p' // soleira
  return y < 2 || y === 12 || x === 10 || x === 29 ? '#' : 'w'
}))
const fundo = Object.assign(document.createElement('canvas'), { width: MW, height: MH })
mapa.forEach((linha, y) => linha.forEach((t, x) => piso(fundo.getContext('2d')!, t, x, y, mapa)))

const cache = new Map<Grid, HTMLCanvasElement>()
const img = (g: Grid) => cache.get(g) ?? cache.set(g, sprite(g)).get(g)!

const GRADES: Record<Exclude<Tipo, 'decor'>, Grid> = { mesa: MESA_G, cadeira: CADEIRA_G, balcao: BALCAO_G, forno: props.N, barril: props.B }
const gradeDe = (p: Peca) => (p.tipo === 'decor' ? props[p.k!] : p.tipo === 'mesa' && p.k === 'redonda' ? MESA_REDONDA_G : GRADES[p.tipo])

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
  quem: Anao; x: number; y: number; rota: Ponto[]; estado: 'indo' | 'buscando' | 'levando' | 'esperando' | 'comendo' | 'saindo'
  t: number; cadeira: number; humor: Expressao; prato?: Receita; pedido?: Receita; balcao?: number // pedido: só VIP
  lama?: number; marcas?: number; emote?: Emote; emoteT?: number; vaga?: number // vaga: lugar na fila do balcão
}
type Prato = { receita: Receita; porcoes: number }
type Emote = 'amor' | 'bravo' | 'sono'
type Vivo = { receita?: Receita; t: number; prato: Prato | null; cliente?: Cliente; gorjeta: number; sujo: boolean; vip: boolean; limpar: boolean }
const novoVivo = (): Vivo => ({ t: 0, prato: null, gorjeta: 0, sujo: false, vip: false, limpar: false })
const vivo: Vivo[] = s.pecas.map(novoVivo)
if (novo) vivo[0].prato = { receita: RECEITAS.find((r) => r.id === 'maca')!, porcoes: 12 }
const indices = (tipo: Tipo) => s.pecas.flatMap((p, i) => (p.tipo === tipo ? [i] : []))

/** Mesa encostada na cadeira: mesma altura, de lado. */
function mesaDa(ci: number) {
  const c = s.pecas[ci]
  let melhor = -1, d = 99
  for (const i of indices('mesa')) {
    const m = s.pecas[i], dx = Math.abs(m.x - c.x)
    if (Math.abs(m.y + 4 - c.y) <= 6 && dx >= 8 && dx <= 18 && dx < d) (melhor = i), (d = dx)
  }
  return melhor
}
const assentos = () => indices('cadeira').filter((i) => mesaDa(i) >= 0)
function pratoEm(ci: number): Ponto {
  const c = s.pecas[ci], mi = mesaDa(ci)
  if (mi < 0) return [c.x, c.y - 12]
  const m = s.pecas[mi]
  return [m.x + Math.sign(c.x - m.x) * 5, m.y - 10]
}

const clientes: Cliente[] = []
const sujeira: Ponto[] = []
const pegadas: Ponto[] = [] // lama da chuva, entra com os anões
const textos: { txt: string; x: number; y: number; t: number; cor: string }[] = []
const henridu = { x: 358, y: 66, // começa no canto dele, ao lado do balcão
  rota: [] as Ponto[], mesa: undefined as number | undefined }
const limpezas: number[] = [] // cadeiras clicadas, na fila do Henridu
let relogio = 0, chegada = 4.5, fimDoDia = false, arrumando = false, lotou = false
let hoje = { servidos: 0, bravos: 0, vendas: 0, gorjetas: 0, vips: 0 }

const decorFama = () => s.pecas.reduce((n, p) => n + (DECOR.find((d) => d.k === p.k)?.fama ?? 0), 0)
const variedade = () => new Set(vivo.map((v) => v.prato?.receita.id).filter(Boolean)).size
const sujo = () => sujeira.length + pegadas.length / 2 + vivo.filter((v) => v.sujo).length / 2
const famaAgora = () => fama({ decor: decorFama() + PLACAS[s.placa].fama, variedade: variedade(), sat: s.sat, sujeira: sujo() })
/** Dica do tutorial: só no dia 1, cada uma uma vez. */
function dica(id: string, txt: string) {
  if (s.dia !== 1 || s.dicas.includes(id)) return
  s.dicas.push(id)
  salvar()
  filaDicas.push(txt)
}
/** Uma dica por vez, cada uma fica ao menos 3,5 s na tela. */
const filaDicas: string[] = []
let ultimaDica = performance.now() // a mensagem de boas-vindas fica um pouco
function mostraDica(agora: number) {
  if (!filaDicas.length || agora - ultimaDica < 3500) return
  ultimaDica = agora
  avisar(filaDicas.shift()!)
  const ficha = cena.querySelector('.cena-ficha')!
  ficha.classList.remove('dica')
  void (ficha as HTMLElement).offsetWidth // reinicia a animação
  ficha.classList.add('dica')
}
const flutua = (txt: string, x: number, y: number, cor = '#ffd23b') => textos.push({ txt, x, y, t: 0, cor })
const sorteia = <T>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)]

// ---------------------------------------------------------------- caminhos: grade de 8px, móveis bloqueiam pela base
const COLS = MW / 8, LINHAS = MH / 8
function rota(de: Ponto, ate: Ponto) {
  const bases = s.pecas.map((_, i) => { const c = caixaDe(i); return [c[0], Math.max(c[1], c[3] - 6), c[2], c[3]] as Caixa })
  const livre = (cx: number, cy: number) => {
    const p: Ponto = [cx * 8 + 4, cy * 8 + 4]
    return (mapa[Math.floor(p[1] / 16)]?.[Math.floor(p[0] / 16)] ?? '#') !== '#' && !bases.some((b) => dentro(p, b))
  }
  return caminho(livre, COLS, LINHAS, de, ate)
}
type Ator = { x: number; y: number; rota: Ponto[] }
/** Anda pela rota; true quando chega no fim. */
function anda(a: Ator, v: number) {
  while (a.rota.length && v > 0) {
    const [tx, ty] = a.rota[0], d = Math.hypot(tx - a.x, ty - a.y)
    if (d > v) return (a.x += ((tx - a.x) / d) * v), (a.y += ((ty - a.y) / d) * v), false
    ;[a.x, a.y] = a.rota.shift()!
    v -= d
  }
  return !a.rota.length
}

// ---------------------------------------------------------------- arrumar e colocar peças
function cabe(i: number, pos: Ponto) {
  const c = caixaDe(i, pos)
  if (c[0] < CHAO[0] || c[2] > CHAO[2] || c[1] < CHAO[1] || pos[1] > CHAO[3] - 4 || cruza(c, ENTRADA)) return false
  return !s.pecas.some((_, j) => j !== i && cruza(c, caixaDe(j)))
}
/** Cadeira procura lado livre de mesa, balcão encosta em balcão; o resto varre o salão. */
function lugarLivre(i: number): Ponto | undefined {
  const p = s.pecas[i]
  const perto: Ponto[] = p.tipo === 'cadeira'
    ? indices('mesa').flatMap((m) => [14, 15, 16, 17].flatMap((dx): Ponto[] => [[s.pecas[m].x - dx, s.pecas[m].y + 4], [s.pecas[m].x + dx, s.pecas[m].y + 4]]))
    : p.tipo === 'balcao' ? indices('balcao').filter((j) => j !== i).flatMap((j): Ponto[] => [[s.pecas[j].x + 16, s.pecas[j].y], [s.pecas[j].x - 16, s.pecas[j].y]]) : []
  const achou = perto.find((q) => cabe(i, q))
  if (achou) return achou
  // mesa nova deixa espaço para uma cadeira de cada lado e vai para o meio do salão
  const folga = ([x, y]: Ponto) => p.tipo !== 'mesa' ||
    (x - 20 >= CHAO[0] && x + 20 <= CHAO[2] && !cruza([x - 22, y - 12, x + 22, y + 6], ENTRADA) && !s.pecas.some((_, j) => j !== i && cruza([x - 28, y - 12, x + 28, y + 6], caixaDe(j))))
  for (let y = p.tipo === 'mesa' ? 96 : 48; y <= 186; y += 4) for (let x = 184; x <= 456; x += 8) if (cabe(i, [x, y]) && folga([x, y])) return [x, y]
}
/** Mesa com cliente ou prato sujo em alguma cadeira, ou cadeira ocupada, não sai do lugar. */
function presa(i: number) {
  const ocupada = (c: number) => !!vivo[c].cliente || vivo[c].sujo
  if (s.pecas[i].tipo === 'cadeira') return ocupada(i)
  return s.pecas[i].tipo === 'mesa' && indices('cadeira').some((c) => mesaDa(c) === i && ocupada(c))
}

// ---------------------------------------------------------------- HUD
const cena = document.querySelector<HTMLElement>('#cena')!
cena.innerHTML = `
  <canvas width="640" height="360" aria-label="Taverna"></canvas>
  <header class="cena-topo">
    <div class="painel cena-recursos">
      <span>${svg(PEPITA, 16)} Gold <b id="ouro"></b></span>
      <span title="Decoration + menu variety + happy guests - dirt">${svg(props['^'], 16)} Fame <b id="fama"></b></span>
      <span>${svg(icone('B'), 16)} Served <b id="servidos"></b></span>
    </div>
    <div class="painel cena-tempo">
      <span id="dia"></span>
      <span class="ceu" aria-hidden="true"><i id="astro"></i></span>
      <button class="btn" data-speed="0" aria-label="Pause">Ⅱ</button>
      <button class="btn" data-speed="1" aria-label="Normal speed">▶</button>
      <button class="btn" data-speed="2" aria-label="Double speed">2×</button>
      <button class="btn" data-speed="3" aria-label="Triple speed">3×</button>
      <button class="btn" id="som" aria-label="Sound effects"></button>
      <button class="btn" id="musica" aria-label="Music"></button>
    </div>
  </header>
  <footer class="cena-rodape">
    <div class="painel cena-ficha">${svg(dwarfSprite(HENRIDU.nome, HENRIDU.oficio, 'feliz', HENRIDU.visual), 25)}
      <div><b>Henridu's Tavern</b><br><span id="aviso"></span></div>
    </div>
    <div class="linha"><span class="linha" id="selecao" hidden><button class="btn" id="girar">Flip</button><button class="btn" id="vender"></button></span><a class="btn" href="/guide" target="_blank" rel="noopener" aria-label="Open the guide">?</a><button class="btn" id="arrumar" aria-pressed="false">Arrange</button><button class="btn btn-gold" id="loja">Shop</button></div>
  </footer>
  <div class="modal" hidden><div class="painel"></div></div>`

const $ = (id: string) => cena.querySelector<HTMLElement>('#' + id)!
const modal = cena.querySelector<HTMLElement>('.modal')!
const caixa = modal.firstElementChild as HTMLElement
const avisar = (txt: string) => ($('aviso').textContent = txt)
avisar(novo ? 'Day 1: sit back and watch. Your first guest is coming!' : 'Click a stove or a barrel to cook')
let ouroVisto = s.ouro
function hud() {
  const d = s.ouro - ouroVisto // o ouro conta até o valor novo
  if (d) ouroVisto += Math.sign(d) * Math.max(1, Math.ceil(Math.abs(d) * 0.12))
  $('ouro').textContent = String(ouroVisto)
  $('ouro').classList.toggle('sobe', d > 0)
  const astro = $('astro'), noite = hora(relogio) >= ACENDE
  astro.style.left = `${Math.min(1, relogio / DIA) * 100}%`
  astro.textContent = noite ? '☾' : '☀'
  astro.className = noite ? 'lua' : 'sol'
  $('fama').textContent = String(famaAgora())
  $('servidos').textContent = String(hoje.servidos)
  const h = hora(relogio)
  $('dia').textContent = `${s.chuva ? '☂ ' : ''}Day ${s.dia} · ${relogio >= DIA ? 'Closed' : `${String(Math.floor(h)).padStart(2, '0')}:${Math.floor((h % 1) * 6)}0${pico(h) ? ' · Rush!' : ''}`}`
}

function abrir(html: string, acoes: Record<string, () => void> = {}) {
  caixa.innerHTML = html + (fimDoDia ? '' : '<div class="linha"><button class="btn" data-a="fechar">Close</button></div>') // fim do dia só fecha abrindo o próximo
  modal.hidden = false
  caixa.querySelectorAll<HTMLButtonElement>('[data-a]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.a !== 'fechar') acoes[b.dataset.a!]()
    else if (!fimDoDia) modal.hidden = true
  }))
}
modal.addEventListener('click', (e) => { if (e.target === modal && !fimDoDia) modal.hidden = true })

const custoAgora = (r: Receita) => (s.feira ? custoCozinha(r.custo, hora(relogio)) : r.custo)
function cardapio(i: number) {
  const e = s.pecas[i], v = vivo[i]
  const lista = RECEITAS.filter((r) => r.onde === e.tipo)
  const acoes = Object.fromEntries(lista.map((r) => [r.id, () => {
    const custo = custoAgora(r)
    if (s.ouro < custo) return
    s.ouro -= custo
    v.receita = r
    v.t = 0
    modal.hidden = true
    ;(e.tipo === 'forno' ? som.chiado : som.borbulha)()
    dica('cozinha', 'Cooking! When the dish pops up, click it to send it to the counter.')
    avisar(`${r.nome} cooking: ready in ${r.tempo}s`)
  }]))
  abrir(`<h2 class="painel-titulo">${e.tipo === 'forno' ? 'Stove' : 'Barrel'}</h2><div class="lista">${lista.map((r) =>
    {
    const custo = custoAgora(r), feira = custo < r.custo
    return `<button class="btn" data-a="${r.id}" ${r.dia > s.dia || custo > s.ouro ? 'disabled' : ''}>${svg(icone(r.icone), 24)}
      <span><b>${r.nome}</b><br><span class="muted">${r.dia > s.dia ? `Unlocks on day ${r.dia}` : `<span class="${feira ? 'verde' : ''}">${custo}g</span> · ${r.tempo}s · ${r.porcoes} servings × ${r.preco}g`}</span></span></button>`
  }).join('')}</div>${s.feira && hora(relogio) < FEIRA_ATE ? '<p class="verde small">Morning market: ingredients 30% off until 11:00</p>' : ''}`, acoes)
}

/** Compra: a peça entra no primeiro lugar livre; sem lugar, devolve o erro. */
function compra(p: Peca, preco: number) {
  if (s.ouro < preco) return
  s.pecas.push(p)
  vivo.push(novoVivo())
  const pos = lugarLivre(s.pecas.length - 1)
  if (!pos) return s.pecas.pop(), vivo.pop(), som.erro(), avisar('No free spot: arrange the tavern first')
  ;[p.x, p.y] = pos
  p.pago = preco
  s.ouro -= preco
  som.moeda()
  salvar()
  avisar(p.tipo === 'cadeira' && mesaDa(s.pecas.length - 1) < 0 ? 'A chair needs a table beside it to seat guests' : 'Bought! Use Arrange to move it')
  loja()
}

type Aba = 'moveis' | 'decor' | 'comida'
const ABAS: [Aba, string][] = [['moveis', 'Furniture'], ['decor', 'Decor'], ['comida', 'Food']]
let abaLoja: Aba = 'moveis'
function loja() {
  const f = famaAgora()
  const botao = (id: string, nome: string, g: Grid, preco: number, trava?: string) =>
    `<button class="btn" data-a="${id}" ${trava || preco > s.ouro ? 'disabled' : ''}>${svg(g, 24)}<span><b>${nome}</b><br><span class="muted">${trava ?? `${preco}g`}</span></span></button>`
  const acoes: Record<string, () => void> = {}
  for (const [id] of ABAS) acoes[`aba-${id}`] = () => ((abaLoja = id), loja())
  let corpo = ''
  if (abaLoja === 'moveis') corpo = `<div class="lista">${MOVEIS.map((m) => {
    const preco = precoMovel(m, indices(m.tipo).length)
    acoes[m.tipo] = () => compra({ tipo: m.tipo, x: 0, y: 0 }, preco)
    return botao(m.tipo, m.nome, GRADES[m.tipo], preco)
  }).join('')}${(() => {
    acoes['mesa-redonda'] = () => compra({ tipo: 'mesa', k: 'redonda', x: 0, y: 0 }, 30)
    return botao('mesa-redonda', 'Round table', MESA_REDONDA_G, 30)
  })()}</div><p class="muted small">Guests sit on chairs beside a table. Each counter holds one dish.</p>`
  if (abaLoja === 'decor') {
    for (const d of DECOR) acoes[d.k] = () => compra({ tipo: 'decor', k: d.k, x: 0, y: 0 }, d.preco)
    corpo = NIVEIS.map(([n, nome]) => `<h3 class="${f < n ? 'muted' : 'ouro'}">${nome}${f < n ? ` · ${n} fame` : ''}</h3>
      <div class="lista">${DECOR.filter((d) => d.nivel === n).map((d) => botao(d.k, `${d.nome} +${d.fama}`, props[d.k], d.preco, f < d.nivel ? `Needs ${d.nivel} fame` : undefined)).join('')}</div>`).join('')
  }
  if (abaLoja === 'comida') corpo = `<div class="lista">${RECEITAS.map((r) => {
    const preco = precoPronto(r)
    acoes[`comida-${r.id}`] = () => {
      if (s.ouro < preco || !noBalcao(r, r.porcoes)) return som.erro()
      s.ouro -= preco
      som.moeda()
      salvar()
      loja()
    }
    return botao(`comida-${r.id}`, `${r.nome} ×${r.porcoes}`, icone(r.icone), preco)
  }).join('')}</div><p class="muted small">Ready to serve: goes straight to a counter. Cooking it yourself is cheaper.</p>`
  abrir(`<h2 class="painel-titulo">Shop · ${s.ouro}g</h2>
    <div class="abas" role="tablist">${ABAS.map(([id, nome]) => `<button class="btn" role="tab" data-a="aba-${id}" aria-selected="${id === abaLoja}">${nome}</button>`).join('')}</div>
    ${corpo}`, acoes)
}
$('loja').addEventListener('click', loja)

function placaModal() {
  const agora = PLACAS[s.placa], prox = PLACAS[s.placa + 1]
  abrir(`<h2 class="painel-titulo">Tavern sign</h2>
    <p>Now: <b class="ouro">${agora.nome}</b> (+${agora.fama} fame)</p>
    ${prox ? `<div class="linha"><button class="btn btn-gold" data-a="sobe" ${s.ouro < prox.preco ? 'disabled' : ''}>${prox.nome}: +${prox.fama} fame · ${prox.preco}g</button></div>` : '<p class="muted">The finest sign in town.</p>'}`, {
    sobe: () => {
      if (!prox || s.ouro < prox.preco) return
      s.ouro -= prox.preco
      s.placa++
      som.fanfarra()
      explode(PLACA[0], PLACA[1] - 18, 30, CONFETE, 60)
      salvar()
      placaModal()
    },
  })
}

function resumo() {
  fimDoDia = true
  const novas = RECEITAS.filter((r) => r.dia === s.dia + 1)
  const n = estrelas(hoje, s.dia), total = hoje.vendas + hoje.gorjetas, recorde = total > s.recorde && s.dia > 1
  if (total > s.recorde) s.recorde = total
  const conta = (v: number, cls = 'ouro') => `<b class="${cls}" data-n="${v}">0</b>`
  abrir(`<h2 class="painel-titulo">Day ${s.dia} closed</h2>
    <p class="estrelas">${[0, 1, 2].map((k) => `<span class="${k < n ? 'ganhou' : ''}" style="animation-delay:${0.3 + k * 0.35}s">★</span>`).join('')}</p>
    ${recorde ? '<p class="recorde">New record day!</p>' : ''}
    <p>Guests served: ${conta(hoje.servidos)} (VIPs: ${conta(hoje.vips)}) · left hungry: ${conta(hoje.bravos, 'vermelho')}</p>
    <p>Sales: ${conta(hoje.vendas)}g · tips collected: ${conta(hoje.gorjetas)}g · total: ${conta(total)}g</p>
    <p>Fame: <b class="ouro">${famaAgora()}</b> ${novas.length ? `<br>New recipe tomorrow: <b class="verde">${novas.map((r) => r.nome).join(', ')}</b>` : ''}</p>
    <div class="linha"><button class="btn btn-gold" data-a="abrir">Open day ${s.dia + 1}</button></div>`, {
    abrir: () => {
      s.dia++
      s.chuva = Math.random() < 0.3
      s.feira = Math.random() < 0.35 // evento: banca na rua, ingredientes mais baratos de manhã
      if (s.chuva) avisar('Rainy day! Fewer passers-by, but more of them come in to dry off.')
      if (s.feira) avisar(`Market day! A stall is on the street: cooking costs 30% less until ${FEIRA_ATE}:00.`)
      relogio = chegada = 0
      hoje = { servidos: 0, bravos: 0, vendas: 0, gorjetas: 0, vips: 0 }
      fimDoDia = false
      modal.hidden = true
      salvar()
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
  salvar()
}

// ---------------------------------------------------------------- simulação
const COMUNS = ANOES.filter((a) => !VIPS.includes(a.id))
const sentado = (ci: number): Ponto => [s.pecas[ci].x, s.pecas[ci].y - 2]
const serve = (c: Cliente, b: number) => { const p = vivo[b].prato; return !!p && (!c.pedido || p.receita === c.pedido) }

const livres = () => assentos().filter((i) => !vivo[i].cliente && !vivo[i].sujo)
/** Onde espera quem chegou e não achou comida: em pé, enfileirado na frente do primeiro balcão. */
function esperaEm(c: Cliente): Ponto {
  const ocupadas = new Set(clientes.flatMap((o) => (o !== c && o.vaga !== undefined ? [o.vaga] : [])))
  let k = 0
  while (ocupadas.has(k)) k++
  c.vaga = k // a vaga é dele até pegar a comida ou ir embora: ninguém para em cima
  const b = indices('balcao')[0], [x, y]: Ponto = b === undefined ? [210, 140] : [s.pecas[b].x, s.pecas[b].y + 18]
  return [x - 21 + (k % 4) * 14, y + Math.floor(k / 4) * 14]
}
/** Chega pela rua (ou é um passante que gostou do cardápio). Primeiro pega a comida, depois senta. */
function entra(de?: Passante) {
  const lugares = livres()
  if (!lugares.length) return false
  const ci = sorteia(lugares)
  const vipsFora = ANOES.filter((x) => VIPS.includes(x.id) && !clientes.some((c) => c.quem === x))
  const vip = !de && vipsFora.length > 0 && Math.random() < chanceVip(famaAgora())
  const quem = de?.quem ?? (vip ? sorteia(vipsFora) : sorteia(COMUNS))
  const pedido = vip ? sorteia(RECEITAS.filter((r) => r.dia <= s.dia)) : undefined
  const [ox, oy] = de ? [de.x, de.y] : sorteia(RUA)
  const c: Cliente = { quem, x: ox, y: oy, rota: [], estado: 'indo', t: 0, cadeira: ci, humor: 'neutro', pedido }
  c.rota = rota([ox, oy], esperaEm(c))
  vivo[ci].cliente = c
  clientes.push(c)
  busca(c)
  if (pedido) avisar(`VIP! ${quem.nome} wants ${pedido.nome}: pays double, tips triple`), flutua('VIP!', PORTA[0], PORTA[1] - 16), som.fanfarra(), explode(PORTA[0], PORTA[1], 16, OURO)
  return true
}

/** O anão vai sozinho ao balcão buscar um prato que sirva; a porção já fica reservada para ele. */
function busca(c: Cliente) {
  const b = indices('balcao').find((b) => serve(c, b))
  if (b === undefined) return false
  const p = vivo[b].prato!
  c.prato = p.receita
  if (--p.porcoes === 0) vivo[b].prato = null
  if (p.porcoes <= 4) dica('acabando', 'Food is running low! Shop: buy a barrel, then click it to brew Ale.')
  c.balcao = b
  c.vaga = undefined
  c.estado = 'buscando'
  c.rota = rota([c.x, c.y], [s.pecas[b].x, s.pecas[b].y + 6])
  dica('busca', 'Guests grab food from the counter by themselves.')
  return true
}

function sair(c: Cliente) {
  c.vaga = undefined
  c.estado = 'saindo'
  vivo[c.cadeira].cliente = undefined
  c.rota = rota([c.x, c.y], sorteia(RUA))
}

function cliente(c: Cliente, dt: number) {
  if (c.rota.length) {
    const [x0, y0] = [c.x, c.y], chegou = anda(c, 45 * dt)
    if (s.chuva && c.x > 190 && (c.estado === 'indo' || c.estado === 'buscando') && (c.marcas ?? 0) < 4) { // pés molhados deixam marca
      c.lama = (c.lama ?? 0) + Math.hypot(c.x - x0, c.y - y0)
      if (c.lama > 14) (c.lama = 0), (c.marcas = (c.marcas ?? 0) + 1), pegadas.push([Math.round(c.x), Math.round(c.y)]), dica('lama', 'Muddy footprints from the rain! Click them to clean.')
    }
    if (!chegou) return
    if (c.estado === 'buscando') return (c.estado = 'levando'), (c.rota = rota([c.x, c.y], sentado(c.cadeira))), som.serve()
    if (c.estado === 'levando') return (c.estado = 'comendo'), (c.t = 0), (c.humor = 'feliz'), (c.emote = 'amor'), (c.emoteT = 2), dica('serviu', 'Now the guest eats, then pays and leaves a tip.')
    if (c.estado === 'indo') (c.estado = 'esperando'), (c.t = 0), dica('sentou', 'No food on the counter: the guest waits by it. Cook something!')
    if (c.estado === 'saindo') clientes.splice(clientes.indexOf(c), 1)
    return
  }
  c.t += dt
  if (c.emoteT) c.emoteT = Math.max(0, c.emoteT - dt)
  if (c.estado === 'esperando' && !busca(c) && c.t > (c.pedido ? PACIENCIA_VIP : PACIENCIA)) {
    c.humor = 'bravo'
    c.emote = 'bravo'
    c.emoteT = 2.5
    s.sat = Math.max(0, s.sat - (c.pedido ? 6 : 3))
    hoje.bravos++
    flutua(c.pedido ? 'How rude!' : 'Hmph!', c.x, c.y - 18, '#ff5a4a')
    som.bravo()
    dica('bravo', 'A guest left hungry! Keep food on the counter.')
    sair(c)
  } else if (c.estado === 'comendo' && c.t >= COMER) {
    const vip = !!c.pedido, preco = c.prato!.preco * (vip ? 2 : 1), v = vivo[c.cadeira]
    s.ouro += preco
    hoje.vendas += preco
    hoje.servidos++
    if (vip) hoje.vips++
    flutua(`+${preco}`, c.x, c.y - 18)
    som.pago()
    dica('gorjeta', 'Paid! Click the coin on the table: Henridu goes to clean it and takes the tip.')
    v.gorjeta = gorjeta(c.prato!.preco, famaAgora()) * (vip ? 3 : 1)
    v.sujo = true
    v.vip = vip
    s.sat = Math.min(30, s.sat + (vip ? 3 : 1))
    if (Math.random() < (s.dicas.includes('mancha') ? 0.25 : 0.5)) sujeira.push([c.x, c.y + 8]), dica('mancha', 'A spill on the floor! Click it to clean: dirt lowers fame.')
    sair(c)
  }
}

/** Lugar do Henridu quando não tem mesa para limpar: ao lado do primeiro balcão. */
function canto(): Ponto {
  const b = indices('balcao')[0]
  return b === undefined ? [440, 60] : [s.pecas[b].x + 22, s.pecas[b].y + 2]
}
/** Henridu limpa as mesas que o jogador clicou, na ordem dos cliques, e recolhe a gorjeta. */
function limpador(dt: number) {
  const chegou = anda(henridu, 70 * dt)
  if (henridu.mesa === undefined) {
    const ci = limpezas.shift()
    if (ci === undefined) return
    henridu.mesa = ci
    henridu.rota = rota([henridu.x, henridu.y], [s.pecas[ci].x, s.pecas[ci].y + 8])
    return
  }
  if (!chegou) return
  const ci = henridu.mesa, v = vivo[ci], [px, py] = pratoEm(ci)
  henridu.mesa = undefined
  s.ouro += v.gorjeta
  hoje.gorjetas += v.gorjeta
  flutua(`+${v.gorjeta} tip`, px, py, v.vip ? '#5ce6e6' : '#ffd23b')
  som.limpa()
  if (v.vip) som.diamante(), explode(px, py, 40, CONFETE, 70)
  else som.moeda(), explode(px, py, 8, OURO)
  dica('pegou', 'Clean table, tip in the pocket! The seat is free again.')
  Object.assign(v, { gorjeta: 0, sujo: false, vip: false, limpar: false })
  if (!limpezas.length) henridu.rota = rota([henridu.x, henridu.y], canto()) // não fica parado do lado da mesa
}

function passo(dt: number) {
  if (fimDoDia || arrumando || !modal.hidden) return
  relogio += dt
  const lotado = pico(hora(relogio)) && relogio < DIA
  if (lotado && !lotou) avisar('Rush hour! The tavern fills up')
  lotou = lotado
  musica.rapida = lotado
  if (relogio < DIA && (chegada += dt) >= intervalo(famaAgora(), s.dia, lotado) / (s.chuva ? 1.3 : 1)) chegada = 0, entra()
  for (const v of vivo) if (v.receita) {
    const antes = pronto(v)
    v.t += dt
    if (!antes && pronto(v)) som.pronto()
  }
  for (const c of [...clientes]) cliente(c, dt)
  limpador(dt)
  rua(dt)
  for (const c of clientes) if (c.rota.length && c.emoteT) c.emoteT = Math.max(0, c.emoteT - dt) // quem anda também esquece
  for (const t of textos) t.t += dt
  textos.splice(0, textos.length, ...textos.filter((t) => t.t < 1.2))
  if (relogio >= DIA && !clientes.length) resumo()
}

// ---------------------------------------------------------------- cliques
const pronto = (v: Vivo) => !!v.receita && v.t >= v.receita.tempo
const estragou = (v: Vivo) => !!v.receita && v.t >= v.receita.tempo + ESTRAGA
/** Põe porções no balcão com o mesmo prato, senão no primeiro vazio. */
function noBalcao(r: Receita, porcoes: number) {
  const balcoes = indices('balcao')
  if (!balcoes.length) return avisar('Buy a counter: guests take food from there'), false
  const b = balcoes.find((b) => vivo[b].prato?.receita === r) ?? balcoes.find((b) => !vivo[b].prato)
  if (b === undefined) return avisar('Every counter is full: buy another one'), false
  vivo[b].prato = { receita: r, porcoes: (vivo[b].prato?.porcoes ?? 0) + porcoes }
  return true
}
const cozinha = (i: number) => s.pecas[i].tipo === 'forno' || s.pecas[i].tipo === 'barril'

function alvo(x: number, y: number): (() => void) | undefined {
  const perto = ([px, py]: Ponto, r: number) => Math.hypot(px - x, py - y) < r
  const marca = pegadas.find((p) => perto(p, 7))
  if (marca) return () => (pegadas.splice(pegadas.indexOf(marca), 1), som.limpa(), explode(marca[0], marca[1], 6, AGUA, 25))
  const mancha = sujeira.find((p) => perto(p, 9))
  if (mancha) return () => (sujeira.splice(sujeira.indexOf(mancha), 1), flutua('Clean!', mancha[0], mancha[1] - 6, '#5ce6e6'), som.limpa(), explode(mancha[0], mancha[1], 10, AGUA, 30))
  const ci = indices('cadeira').find((i) => vivo[i].sujo && !vivo[i].limpar && perto(pratoEm(i), 9))
  if (ci !== undefined) return () => {
    vivo[ci].limpar = true
    limpezas.push(ci)
    som.serve()
    flutua('On my way!', henridu.x, henridu.y - 18, '#f4ecd8')
  }
  if (naCaixa([x, y], PLACA)) return placaModal
  if (naCaixa([x, y], QUADRO, 9, 20)) return () => avisar('Menu board: passers-by read it. More different dishes on the counter, more walk-ins.')
  if (s.feira && naCaixa([x, y], BANCA, 16, 30)) return () => avisar(hora(relogio) < FEIRA_ATE ? 'Morning market: cooking costs 30% less until 11:00!' : 'The market closed at 11:00. Cook early tomorrow to save gold.')
  const i = s.pecas.findIndex((_, i) => cozinha(i) && dentro([x, y], caixaDe(i)))
  if (i < 0) return
  return () => {
    const v = vivo[i], r = v.receita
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
let arrasto: { i: number; dx: number; dy: number; de: Ponto; ok: boolean } | undefined
canvas.addEventListener('pointerdown', (ev) => {
  const [x, y] = ponto(ev)
  if (!arrumando) return alvo(x, y)?.()
  const i = pecaEm([x, y])
  escolhe(i)
  if (i === undefined) return
  if (presa(i)) return avisar('Wait until the table is empty and clean')
  const p = s.pecas[i]
  arrasto = { i, dx: x - p.x, dy: y - p.y, de: [p.x, p.y], ok: true }
  canvas.setPointerCapture(ev.pointerId)
})
canvas.addEventListener('pointermove', (ev) => {
  const [x, y] = ponto(ev)
  if (!arrasto) return void (canvas.style.cursor = arrumando ? (pecaEm([x, y]) !== undefined ? 'grab' : '') : alvo(x, y) ? 'pointer' : '')
  const p = s.pecas[arrasto.i]
  ;[p.x, p.y] = [Math.round((x - arrasto.dx) / 4) * 4, Math.round((y - arrasto.dy) / 4) * 4]
  arrasto.ok = cabe(arrasto.i, [p.x, p.y])
})
canvas.addEventListener('pointerup', () => {
  if (!arrasto) return
  const p = s.pecas[arrasto.i]
  const mexeu = p.x !== arrasto.de[0] || p.y !== arrasto.de[1]
  if (!arrasto.ok) [p.x, p.y] = arrasto.de, som.erro(), avisar("It doesn't fit there")
  else if (mexeu) som.poe(), explode(p.x, p.y, 6, POEIRA, 20), avisar('Placed!')
  arrasto = undefined
  salvar()
})
$('arrumar').addEventListener('click', () => {
  arrumando = !arrumando
  $('arrumar').textContent = arrumando ? 'Done' : 'Arrange'
  $('arrumar').setAttribute('aria-pressed', String(arrumando))
  avisar(arrumando ? 'Drag anything. Click to select, then Flip or Sell.' : 'Back to work!')
  escolhe(undefined)
  if (!arrumando) for (const a of [...clientes, henridu]) if (a.rota.length) a.rota = rota([a.x, a.y], a.rota.at(-1)!) // móveis mudaram: refaz o caminho
})

// ---------------------------------------------------------------- vender e virar a peça escolhida
let escolhida: number | undefined
const reembolso = (p: Peca) => Math.floor((p.pago ?? MOVEIS.find((m) => m.tipo === p.tipo)?.base ?? DECOR.find((d) => d.k === p.k)?.preco ?? 0) / 2)
function escolhe(i: number | undefined) {
  escolhida = i
  $('selecao').hidden = i === undefined
  if (i !== undefined) $('vender').textContent = `Sell +${reembolso(s.pecas[i])}g`
}
$('girar').addEventListener('click', () => {
  const i = escolhida
  if (i === undefined) return
  const p = s.pecas[i]
  p.espelho = !p.espelho
  if (!cabe(i, [p.x, p.y])) return (p.espelho = !p.espelho), som.erro(), avisar("No room to flip it there")
  som.poe()
  salvar()
})
$('vender').addEventListener('click', () => {
  const i = escolhida
  if (i === undefined) return
  const p = s.pecas[i], v = vivo[i]
  if (presa(i) || v.prato || v.receita || clientes.some((c) => c.estado === 'buscando' && c.balcao === i)) return som.erro(), avisar('It is in use: empty it before selling')
  s.ouro += reembolso(p)
  flutua(`+${reembolso(p)}g`, p.x, p.y - 14)
  explode(p.x, p.y - 4, 10, OURO)
  som.vende()
  s.pecas.splice(i, 1)
  vivo.splice(i, 1)
  // quem guardava índice depois do vendido anda uma casa
  for (const c of clientes) if (c.cadeira > i) c.cadeira--
  for (const c of clientes) if (c.balcao !== undefined && c.balcao > i) c.balcao--
  limpezas.forEach((ci, k) => { if (ci > i) limpezas[k]-- })
  if (henridu.mesa !== undefined && henridu.mesa > i) henridu.mesa--
  escolhe(undefined)
  salvar()
})
const marcaSom = () => ($('som').textContent = s.mudo ? '♪̸' : '♪')
$('som').addEventListener('click', () => {
  s.mudo = audio.mudo = !s.mudo
  marcaSom()
  salvar()
  som.serve()
})
marcaSom()
const marcaMusica = () => ($('musica').textContent = s.musica ? '♫' : '♫̸')
$('musica').addEventListener('click', () => {
  s.musica = audio.musica = !s.musica
  marcaMusica()
  salvar()
})
marcaMusica()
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
const rosto = (a: Anao, h: Expressao) => rostos.get(a.id + h) ?? rostos.set(a.id + h, dwarfSprite(a.nome, a.oficio, h, a.visual)).get(a.id + h)!
const HENRIDU_G = dwarfSprite(HENRIDU.nome, HENRIDU.oficio, 'feliz', HENRIDU.visual)

function desenha(g: Grid, x: number, y: number, espelho = false, k = 1) {
  const i = img(g), w = i.width * k, h = i.height * k, l = Math.round(x - w / 2), t = Math.round(y - h)
  if (!espelho) return ctx.drawImage(i, l, t, w, h)
  ctx.save()
  ctx.translate(l + w, t)
  ctx.scale(-1, 1)
  ctx.drawImage(i, 0, 0, w, h)
  ctx.restore()
}
function rect(c: string, x: number, y: number, w: number, h: number) {
  ctx.fillStyle = c
  ctx.fillRect(Math.round(x), Math.round(y), w, h)
}
function texto(txt: string, x: number, y: number, cor: string) {
  ctx.font = '10px VT323, monospace'
  ctx.textAlign = 'center'
  ctx.fillStyle = '#1b1410'
  ctx.fillText(txt, x + 1, y + 1)
  ctx.fillStyle = cor
  ctx.fillText(txt, x, y)
}
/** Balão branco com o ícone do prato. */
function balao(g: Grid, x: number, y: number) {
  rect('#1b1410', x - 8, y - 13, 16, 13)
  rect('#f4ecd8', x - 7, y - 12, 14, 11)
  rect('#f4ecd8', x - 1, y, 2, 2)
  desenha(g, x, y - 1, false, 0.6)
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
const POSTES: Ponto[] = [[92, 70], [92, 170]] // lampiões da rua
const ACENDE = 18
const noite = Object.assign(document.createElement('canvas'), { width: MW, height: MH })
const nctx = noite.getContext('2d')!
const chama = (k: number) => Math.sin(tempo / 90 + k * 1.7) * 2
function lanternas(h: number) {
  const acesa = h >= ACENDE
  LANTERNAS.forEach((x, k) => {
    rect('#1b1410', x - 1, 16, 2, 3) // gancho
    rect('#1b1410', x - 4, 19, 8, 9)
    rect(acesa ? (Math.floor(tempo / 140 + k) % 3 ? '#ffd23b' : '#fff0a0') : '#5a4e44', x - 3, 20, 6, 7)
    rect('#3d322a', x - 4, 28, 8, 1)
  })
}
function luzes(h: number) {
  const quente = h < 10 ? ((10 - h) / 2) * 0.12 : h > 16 ? Math.min(1, (h - 16) / 3) * 0.14 : 0
  if (quente) (ctx.fillStyle = `rgba(255,140,40,${quente})`), ctx.fillRect(0, 0, MW, MH)
  const escuro = Math.min(1, Math.max(0, (h - ACENDE) / 3.5)) * 0.6
  if (!escuro) return
  nctx.globalCompositeOperation = 'source-over'
  nctx.clearRect(0, 0, MW, MH)
  nctx.fillStyle = `rgba(12,8,36,${escuro})`
  nctx.fillRect(0, 0, MW, MH)
  nctx.globalCompositeOperation = 'destination-out'
  const furo = (x: number, y: number, r: number) => {
    const g = nctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, 'rgba(0,0,0,1)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    nctx.fillStyle = g
    nctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  LANTERNAS.forEach((x, k) => furo(x, 30, 62 + chama(k)))
  POSTES.forEach(([x, y], k) => furo(x, y - 18, 44 + chama(k + 4)))
  s.pecas.forEach((p, i) => { if (p.tipo === 'forno' && vivo[i].receita) furo(p.x, p.y - 10, 34 + chama(i)) })
  ctx.drawImage(noite, 0, 0)
  // brilho quente em volta das lanternas
  LANTERNAS.forEach((x, k) => {
    const g = ctx.createRadialGradient(x, 24, 0, x, 24, 26 + chama(k))
    g.addColorStop(0, '#ffb04a40')
    g.addColorStop(1, '#ffb04a00')
    ctx.fillStyle = g
    ctx.fillRect(x - 30, 0, 60, 54)
  })
}

// ---------------------------------------------------------------- câmera: WASD ou setas
const cam = { x: MW - W, y: 14 } // começa mostrando a taverna; a rua fica à esquerda. Y travado no meio
// ponytail: Y travado por enquanto (só A/D e setas laterais); W/S voltam quando o mundo crescer para baixo
const DIRECOES: Record<string, Ponto> = { a: [-1, 0], arrowleft: [-1, 0], d: [1, 0], arrowright: [1, 0] }
const teclas = new Set<string>()
addEventListener('keydown', (e) => { const k = e.key.toLowerCase(); if (k in DIRECOES) teclas.add(k), e.preventDefault() })
addEventListener('keyup', (e) => teclas.delete(e.key.toLowerCase()))
addEventListener('blur', () => teclas.clear())
function moveCamera(seg: number) {
  let dx = 0, dy = 0
  for (const k of teclas) (dx += DIRECOES[k][0]), (dy += DIRECOES[k][1])
  cam.x = Math.min(MW - W, Math.max(0, cam.x + dx * 150 * seg))
  cam.y = Math.min(MH - H, Math.max(0, cam.y + dy * 150 * seg))
}

// ---------------------------------------------------------------- rua: árvores, canteiros, lampiões e quem passa
const ARVORES: Ponto[] = [[14, 44], [118, 30], [14, 134], [124, 200], [140, 176]]
const TRONCOS = ARVORES.map(() => arvore(Math.random() < 0.4))
const CANTEIROS: [string, Ponto][] = [['u', [100, 40]], ['u', [140, 40]], ['l', [104, 178]], ['l', [20, 84]], ['u', [22, 200]], ['l', [112, 156]]]
const BANCA: Ponto = [110, 88] // feira da manhã
const PLACA: Ponto = [148, 152] // placa da taverna
const QUADRO: Ponto = [148, 90] // cardápio da porta
const POCAS: Ponto[] = [[40, 30], [70, 150], [124, 116], [20, 176], [60, 80], [96, 136]]
const naCaixa = ([x, y]: Ponto, [px, py]: Ponto, w = 10, h = 26) => x >= px - w && x <= px + w && y >= py - h && y <= py
type Passante = Ator & { quem: Anao; viu?: boolean }
const passantes: Passante[] = []
let proximoPassante = 2
function rua(dt: number) {
  if ((proximoPassante -= dt) <= 0) {
    proximoPassante = (4 + Math.random() * 7) * (s.chuva ? 2 : 1)
    const [de, ate] = Math.random() < 0.5 ? RUA : [RUA[1], RUA[0]], x = 42 + Math.random() * 28
    passantes.push({ quem: sorteia(ANOES), x, y: de[1], rota: [[x, ate[1]]] })
  }
  for (const p of [...passantes]) {
    if (!p.viu && Math.abs(p.y - PORTA[1]) < 3) { // passou na frente da porta: lê o cardápio
      p.viu = true
      if (relogio < DIA && Math.random() < chanceEntrar(variedade(), s.chuva) && entra(p)) {
        passantes.splice(passantes.indexOf(p), 1)
        flutua('Ooh, food!', p.x, p.y - 18, '#6cdc4a')
        dica('cardapio', 'A passer-by read your menu board and came in! More dishes on the counter, more walk-ins.')
        continue
      }
    }
    if (anda(p, 28 * dt)) passantes.splice(passantes.indexOf(p), 1)
  }
}
function placa([x, y]: Ponto) {
  const t = PLACAS[s.placa]
  rect('#1b1410', x - 1, y - 14, 3, 14)
  rect('#1b1410', x - 9, y - 24, 18, 11)
  rect(t.cor, x - 8, y - 23, 16, 9)
  desenha(icone('B'), x, y - 13, false, 0.55)
  if (s.placa === 2 && Math.floor(tempo / 250) % 4 === 0) rect('#ffffff', x + 6, y - 22, 1, 1)
}
/** Quadro-negro na porta: os pratos que estão no balcão agora. */
function quadroNegro([x, y]: Ponto) {
  rect('#6a4018', x - 7, y - 5, 2, 5)
  rect('#6a4018', x + 5, y - 5, 2, 5)
  rect('#1b1410', x - 9, y - 20, 18, 16)
  rect('#2a3a2a', x - 8, y - 19, 16, 14)
  const pratos = [...new Set(vivo.flatMap((v) => (v.prato ? [v.prato.receita] : [])))].slice(0, 4)
  if (!pratos.length) rect('#e8e0d0', x - 4, y - 12, 8, 1)
  pratos.forEach((r, k) => desenha(icone(r.icone), x - 3.5 + (k % 2) * 7, y - 12 + Math.floor(k / 2) * 6, false, 0.4))
}
/** Porta dupla da rua: abre quando alguém chega perto, com sininho. Aberta, sobra só o batente. */
let portaAberta = false
function porta() {
  const perto = clientes.some((c) => Math.hypot(c.x - PORTA[0], c.y - PORTA[1]) < 22)
  if (perto && !portaAberta) som.sino()
  portaAberta = perto
  rect('#3d322a', 160, 95, 16, 1) // batentes de pedra
  rect('#3d322a', 160, 128, 16, 1)
  if (portaAberta) return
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
function chuvaNoChao() {
  if (!s.chuva) return
  POCAS.forEach(([x, y], k) => {
    rect('#3a5a7a90', x - 6, y - 1, 12, 3)
    rect('#6a9aca80', x - 4, y - 2, 8, 1)
    const t = (tempo / 500 + k * 0.37) % 1 // respingo abrindo
    rect('#c8e0ff', x - 1 - Math.round(t * 4), y, 1, 1), rect('#c8e0ff', x + Math.round(t * 4), y, 1, 1)
  })
}
function chuvaNoAr() {
  if (!s.chuva) return
  ctx.fillStyle = 'rgba(30,40,70,.18)'
  ctx.fillRect(0, 0, 160, MH)
  ctx.fillStyle = '#a8c8ffa0'
  for (let k = 0; k < 70; k++) ctx.fillRect(Math.floor((k * 37 + tempo * 0.02) % 160), Math.floor((k * 61 + tempo * 0.3) % MH), 1, 4)
}
function poste(x: number, y: number, acesa: boolean) {
  rect('#1b1410', x - 1, y - 20, 3, 20)
  rect('#1b1410', x - 4, y - 26, 9, 7)
  rect(acesa ? '#ffd23b' : '#5a4e44', x - 3, y - 25, 7, 5)
}

/** Balão de humor: coração servido, raiva saindo com fome, sono esperando demais. */
const EMOTES: Record<Emote, [string, string[]]> = {
  amor: ['#e02a3a', ['.rr.rr.', 'rrrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...']],
  bravo: ['#e02a3a', ['r..r..r', '.r.r.r.', '..rrr..', 'rrr.rrr', '..rrr..', '.r.r.r.']],
  sono: ['#3a5aa8', ['rrrr...', '..r....', '.r..rrr', 'rrrr..r', '.....r.', '....rrr']],
}
function emote(e: Emote, x: number, base: number) {
  const [cor, linhas] = EMOTES[e]
  rect('#1b1410', x - 6, base - 10, 13, 10)
  rect('#f4ecd8', x - 5, base - 9, 11, 8)
  rect('#f4ecd8', x - 1, base - 1, 2, 2)
  linhas.forEach((l, y) => [...l].forEach((ch, k) => ch === 'r' && rect(cor, x - 3 + k, base - 8 + y, 1, 1)))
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
  ctx.setTransform(2, 0, 0, 2, -Math.round(cam.x) * 2, -Math.round(cam.y) * 2)
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(fundo, 0, 0)
  for (const [x, y] of sujeira) rect('#6a4a1a', x - 5, y - 2, 10, 4), rect('#8a6a2a', x - 3, y - 3, 6, 2), rect('#a88a4a', x - 1, y - 2, 2, 1)
  for (const [x, y] of pegadas) rect('#4a3018c0', x - 3, y - 1, 2, 3), rect('#4a3018c0', x + 1, y - 3, 2, 3) // pé esquerdo e direito
  const h = hora(relogio)
  chuvaNoChao()
  porta()
  lanternas(h)
  // sombras: tudo que está no chão
  s.pecas.forEach((p, i) => { if (p.tipo === 'mesa' || p.tipo === 'cadeira' || p.tipo === 'balcao') return; const [x0, , x1] = caixaDe(i); sombra((x0 + x1) / 2, p.y, (x1 - x0) * 0.9) })
  for (const c of clientes) if (c.estado !== 'comendo') sombra(c.x, c.y, 10) // sentado, a cadeira já cobre
  for (const a of [henridu, ...passantes]) sombra(a.x, a.y, 10)
  for (const [x, y] of [...ARVORES, ...POSTES, PLACA, QUADRO, ...(s.feira ? [BANCA] : [])]) sombra(x, y, 14)

  const objs: [number, () => void][] = []
  s.pecas.forEach((p, i) => objs.push([p.y, () => desenha(gradeDe(p), p.x, p.y, espelhado(i))]))
  for (const c of clientes) {
    const senta = c.estado === 'comendo' && !c.rota.length, mi = senta ? mesaDa(c.cadeira) : -1
    const esq = c.rota.length ? c.rota[0][0] < c.x : senta ? mi >= 0 && s.pecas[mi].x < c.x : c.x > 336
    const pulo = passinho(c, c.cadeira)
    objs.push([senta ? s.pecas[c.cadeira].y + 0.5 : c.y, () => {
      desenha(rosto(c.quem, c.humor), c.x, c.y - pulo, esq)
      if (c.estado === 'levando') desenha(icone(c.prato!.icone), c.x + (esq ? -5 : 5), c.y - 9 - pulo, false, 0.55) // prato na mão
    }])
  }
  objs.push([henridu.y, () => {
    desenha(HENRIDU_G, henridu.x, henridu.y - passinho(henridu, 7), !!henridu.rota.length && henridu.rota[0][0] < henridu.x)
  }])
  ARVORES.forEach(([x, y], k) => objs.push([y, () => ctx.drawImage(TRONCOS[k], x - 16, y - TRONCOS[k].height)]))
  for (const [k, [x, y]] of CANTEIROS) objs.push([y, () => desenha(props[k], x, y)])
  for (const [x, y] of POSTES) objs.push([y, () => poste(x, y, h >= ACENDE)])
  if (s.feira) objs.push([BANCA[1], () => {
    desenha(props.J, ...BANCA)
    if (h < FEIRA_ATE) texto('-30%', BANCA[0], BANCA[1] - 34 + Math.round(Math.sin(tempo / 300)), '#6cdc4a')
  }])
  objs.push([PLACA[1], () => placa(PLACA)])
  objs.push([QUADRO[1], () => quadroNegro(QUADRO)])
  for (const p of passantes) objs.push([p.y, () => desenha(rosto(p.quem, 'neutro'), p.x, p.y - passinho(p, p.x), p.rota[0]?.[1] < p.y)])
  objs.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f())
  chuvaNoAr()
  luzes(h)

  s.pecas.forEach((p, i) => {
    const v = vivo[i]
    if (p.tipo === 'balcao' && v.prato) {
      rect('#1b1410', p.x - 7, p.y - 9, 14, 3) // pratinho
      rect('#e8e0d0', p.x - 6, p.y - 9, 12, 2)
      rect('#ffffff', p.x - 4, p.y - 9, 8, 1)
      desenha(icone(v.prato.receita.icone), p.x, p.y - 7, false, 0.85)
      const n = String(v.prato.porcoes), bw = n.length * 4 + 3 // selo com as porções
      rect('#1b1410', p.x + 3, p.y - 22, bw, 8)
      rect('#b0302a', p.x + 4, p.y - 21, bw - 2, 6)
      texto(n, p.x + 3 + bw / 2, p.y - 15.5, '#fff0a0')
    }
    const r = v.receita
    if (!r) return
    const topo = caixaDe(i)[1] - 2
    if (p.tipo === 'forno' && !pronto(v)) { // fogo aceso
      const luz = ctx.createRadialGradient(p.x, p.y - 10, 0, p.x, p.y - 10, 22)
      luz.addColorStop(0, '#ff8a2a' + ['36', '48', '40', '30'][Math.floor(tempo / 125) % 4])
      luz.addColorStop(1, '#ff8a2a00')
      ctx.fillStyle = luz
      ctx.fillRect(p.x - 22, p.y - 32, 44, 44)
    }
    if (!pronto(v)) {
      rect('#1b1410', p.x - 11, topo - 5, 22, 5)
      rect('#6cdc4a', p.x - 10, topo - 4, Math.round(20 * (v.t / r.tempo)), 3)
      return
    }
    const pula = estragou(v) ? 0 : Math.round(Math.sin(tempo / 150) * 2)
    rect(estragou(v) ? '#4a3c30' : '#f4ecd8', p.x - 9, topo - 18 + pula, 18, 16)
    if (estragou(v)) ctx.filter = 'grayscale(1) brightness(.6)'
    desenha(icone(r.icone), p.x, topo - 2 + pula, false, 0.9)
    ctx.filter = 'none'
    if (!estragou(v)) rect('#ffd23b', p.x - 9, topo - 19 + pula, 18, 1)
  })
  for (const ci of indices('cadeira')) {
    const v = vivo[ci], [x, y] = pratoEm(ci)
    if (v.cliente?.estado === 'comendo') desenha(icone(v.cliente.prato!.icone), x, y + 4, false, 0.55)
    if (!v.sujo) continue
    if (v.limpar && Math.floor(tempo / 250) % 2) ctx.strokeStyle = '#5ce6e6', ctx.strokeRect(x - 6.5, y - 9.5, 14, 13) // na fila do Henridu
    rect('#c8c0b0', x - 4, y, 8, 2)
    rect('#f4ecd8', x - 3, y - 1, 6, 1)
    const bob = Math.round(Math.sin(tempo / 200 + x) * 1.5)
    desenha(v.vip ? icone('d') : PEPITA, x + 1, y - 1 + bob, false, v.vip ? 0.75 : 0.6)
    if (v.vip && Math.floor(tempo / 200) % 3 === 0) rect('#ffffff', x + 5, y - 11 + bob, 1, 1)
  }
  for (const c of clientes) {
    if (c.pedido) rect('#ffd23b', c.x - 2, c.y - 17, 5, 1), rect('#ffd23b', c.x - 2, c.y - 19, 1, 2), rect('#ffd23b', c.x, c.y - 19, 1, 2), rect('#ffd23b', c.x + 2, c.y - 19, 1, 2) // coroa na cabeça
    const espera = c.estado === 'esperando' && !c.rota.length
    const humor: Emote | undefined = c.emoteT ? c.emote : espera && !c.pedido && c.t > PACIENCIA / 2 ? 'sono' : undefined
    if (humor) emote(humor, c.x, c.y - (espera ? 28 : 19))
    if (!espera) continue
    const resta = 1 - c.t / (c.pedido ? PACIENCIA_VIP : PACIENCIA)
    // de baixo para cima, sem encostar: coroa, paciência, balão do pedido
    rect('#1b1410', c.x - 7, c.y - 25, 14, 4)
    rect(resta > 0.5 ? '#6cdc4a' : resta > 0.25 ? '#ffd23b' : '#ff5a4a', c.x - 6, c.y - 24, Math.max(1, Math.round(12 * resta)), 2)
    if (c.pedido) balao(icone(c.pedido.icone), c.x, c.y - 29)
  }
  if (arrumando) {
    ctx.lineWidth = 1
    s.pecas.forEach((_, i) => {
      const [x0, y0, x1, y1] = caixaDe(i), solto = arrasto?.i === i
      ctx.strokeStyle = solto ? (arrasto!.ok ? '#6cdc4a' : '#ff5a4a') : i === escolhida ? '#ffffff' : presa(i) ? '#ff5a4a60' : '#ffd23b80'
      ctx.strokeRect(x0 + 0.5, y0 + 0.5, x1 - x0 - 1, y1 - y0 - 1)
    })
    // cadeira sem mesa do lado não recebe ninguém
    for (const ci of indices('cadeira')) if (mesaDa(ci) < 0) texto('?', s.pecas[ci].x, s.pecas[ci].y - 12, '#ff5a4a')
    texto('Arrange: drag anything', cam.x + W / 2, cam.y + 176, '#ffd23b')
  }
  const seg = Math.min(50, agora - antes) / 1000
  for (const f of faiscas) (f.t += seg), (f.vy += 160 * seg), (f.x += f.vx * seg), (f.y += f.vy * seg), rect(f.cor, f.x, f.y, f.t < 0.3 ? 2 : 1, 1)
  faiscas.splice(0, faiscas.length, ...faiscas.filter((f) => f.t < 0.9))
  for (const t of textos) texto(t.txt, t.x, t.y - t.t * 14, t.cor)
  if (cam.x > 40 && s.dia <= 2) texto('◄ A', cam.x + 12, cam.y + 58, '#f4ecd8') // acima da porta
  if (relogio >= DIA && !fimDoDia) texto('Closed: finishing the last guests', cam.x + W / 2, cam.y + 176, '#ffd23b')
  requestAnimationFrame(quadro)
}

const controles = cena.querySelectorAll<HTMLButtonElement>('[data-speed]')
const marca = () => controles.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.speed) === velocidade)))
controles.forEach((b) => b.addEventListener('click', () => ((velocidade = Number(b.dataset.speed)), marca())))
marca()
requestAnimationFrame(quadro)
dica('rua', 'Tip: WASD or the arrow keys move the camera. The street is on the left.')
