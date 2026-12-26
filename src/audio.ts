// Sons sintetizados na hora (WebAudio), nada de arquivo: bipes de 8 bits e ruído filtrado.
import { MENU, RODIZIO, type Clima } from './musicas.ts'
let ac: AudioContext | undefined
let canalMusica: GainNode | undefined
export const audio = { mudo: false, musica: true, volEfeitos: 1, volMusica: 1 } // volumes de 0 a 1

function contexto(musica = false) {
  if (!musica && audio.mudo) return
  ac ??= new AudioContext()
  if (ac.state === 'suspended' && !document.hidden) void ac.resume()
  return ac
}

/** Uma nota; `ate` desliza a frequência até lá. */
function tom(freq: number, dur: number, tipo: OscillatorType = 'square', vol = 0.06, quando = 0, ate?: number, em?: number) {
  const c = contexto(em !== undefined)
  if (!c) return
  const t = (em ?? c.currentTime) + quando, o = c.createOscillator(), g = c.createGain()
  o.type = tipo
  o.frequency.setValueAtTime(freq, t)
  if (ate) o.frequency.exponentialRampToValueAtTime(ate, t + dur)
  g.gain.setValueAtTime(em === undefined ? vol * audio.volEfeitos : vol, t) // música tem o volume no canal dela
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  if (em !== undefined) {
    if (!canalMusica) {
      canalMusica = c.createGain()
      canalMusica.connect(c.destination)
      atualizarMusica()
    }
    o.connect(g).connect(canalMusica)
  } else o.connect(g).connect(c.destination)
  o.start(t)
  o.stop(t + dur)
}

/** Ruído branco passando por um filtro: chiado de frigideira, vassoura. */
function ruido(dur: number, de: number, ate: number, vol = 0.05, tipo: BiquadFilterType = 'bandpass', quando = 0) {
  const c = contexto()
  if (!c) return
  const t = c.currentTime + quando, b = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate), d = b.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain()
  src.buffer = b
  f.type = tipo
  f.frequency.setValueAtTime(de, t)
  f.frequency.exponentialRampToValueAtTime(ate, t + dur)
  g.gain.setValueAtTime(vol * audio.volEfeitos, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  src.connect(f).connect(g).connect(c.destination)
  src.start(t)
}

const arpejo = (notas: number[], passo: number, tipo: OscillatorType, vol: number) => notas.forEach((f, i) => tom(f, passo * 1.6, tipo, vol, i * passo))

// Variações: os efeitos que se repetem muito têm algumas versões; nunca sai a mesma duas vezes seguidas.
const ultima: Record<string, number> = {}
function sorteia<T>(chave: string, opcoes: T[]): T {
  const antes = ultima[chave]
  let i = Math.floor(Math.random() * (antes === undefined ? opcoes.length : opcoes.length - 1))
  if (antes !== undefined && i >= antes) i++
  return opcoes[(ultima[chave] = i)]
}
/** Desafina de leve (até 3% para cada lado). */
const leve = () => 0.97 + Math.random() * 0.06
/** Duas ou três notas em sequência, todas desafinadas juntas para o intervalo não mudar. */
const notas = (freqs: number[], passo: number, dur: number, tipo: OscillatorType, vol: number) => {
  const k = leve()
  freqs.forEach((f, i) => tom(f * k, i === freqs.length - 1 ? dur * 2 : dur, tipo, vol, i * passo))
}

/** Pancadas: soco abafado, tapa estalado ou baque de madeira. O tom muda a cada vez. */
const PANCADAS: ((vol: number, quando: number) => void)[] = [
  (vol, q) => (tom(170 + Math.random() * 50, 0.13, 'triangle', 0.14 * vol, q, 60), ruido(0.05, 1100, 300, 0.12 * vol, 'lowpass', q)),
  (vol, q) => (tom(230 + Math.random() * 60, 0.07, 'triangle', 0.09 * vol, q, 90), ruido(0.07, 2400, 900, 0.11 * vol, 'bandpass', q)),
  (vol, q) => (tom(110 + Math.random() * 30, 0.18, 'triangle', 0.15 * vol, q, 45), ruido(0.03, 700, 200, 0.14 * vol, 'lowpass', q)),
]
const soco = (vol: number, quando = 0) => sorteia('soco', PANCADAS)(vol, quando)

export const som = {
  briga: () => sorteia('briga', [[0, 0.14, 0.33], [0, 0.22, 0.34], [0, 0.11, 0.21, 0.42]]).forEach((q) => soco(0.55 + Math.random() * 0.25, q)),
  /** Arena: `perto` (0 a 1) é o quanto a câmera está perto dela. O nocaute leva um sininho e o público. */
  golpe: (perto: number) => soco(0.35 * perto),
  nocaute: (perto: number) => (soco(0.7 * perto), tom(1047, 0.5, 'triangle', 0.025 * perto, 0.12), tom(1047, 0.6, 'triangle', 0.025 * perto, 0.34), ruido(0.9, 700, 450, 0.05 * perto, 'bandpass', 0.15)),
  moeda: () => sorteia('moeda', [
    () => notas([988, 1319], 0.06, 0.07, 'square', 0.06),
    () => notas([1047, 1397], 0.05, 0.065, 'square', 0.055),
    () => notas([880, 1175], 0.07, 0.07, 'square', 0.06),
    () => notas([1319, 1175, 1568], 0.045, 0.055, 'square', 0.045),
  ])(),
  diamante: () => arpejo([1047, 1319, 1568, 2093, 2637], 0.05, 'triangle', 0.07),
  fanfarra: () => arpejo([523, 659, 784, 1047, 784, 1047], 0.09, 'square', 0.045),
  pronto: () => sorteia('pronto', [
    () => notas([1568, 2093], 0.08, 0.09, 'triangle', 0.08),
    () => notas([1760, 2349], 0.07, 0.09, 'triangle', 0.075),
    () => notas([1319, 1568, 2093], 0.06, 0.07, 'triangle', 0.07),
    () => notas([2093, 1760, 2637], 0.07, 0.07, 'triangle', 0.06),
  ])(),
  serve: () => sorteia('serve', [
    () => tom(660 * leve(), 0.07, 'triangle', 0.07),
    () => tom(587 * leve(), 0.09, 'triangle', 0.07, 0, 700),
    () => notas([784, 698], 0.035, 0.035, 'triangle', 0.06),
    () => (tom(523 * leve(), 0.08, 'triangle', 0.07), ruido(0.03, 2500, 1200, 0.05)),
  ])(),
  pago: () => sorteia('pago', [1319, 1175, 1397, 1568].map((f) => () => tom(f * leve(), 0.05, 'square', 0.03)))(),
  bravo: () => sorteia('bravo', [
    () => tom(160 * leve(), 0.35, 'sawtooth', 0.05, 0, 70),
    () => (tom(190 * leve(), 0.16, 'sawtooth', 0.05, 0, 120), tom(150 * leve(), 0.25, 'sawtooth', 0.05, 0.18, 70)),
    () => tom(120 * leve(), 0.3, 'sawtooth', 0.05, 0, 170),
  ])(),
  limpa: () => sorteia('limpa', [
    () => ruido(0.25, 3000 * leve(), 600, 0.08),
    () => ruido(0.22, 900, 2800 * leve(), 0.075),
    () => (ruido(0.13, 2600 * leve(), 900, 0.075), ruido(0.15, 2000 * leve(), 600, 0.075, 'bandpass', 0.15)),
  ])(),
  chiado: () => sorteia('chiado', [
    () => ruido(0.6, 5000 * leve(), 2500, 0.04, 'highpass'),
    () => ruido(0.45, 3500 * leve(), 6000, 0.035, 'highpass'),
    () => (ruido(0.2, 6000 * leve(), 3500, 0.045, 'highpass'), ruido(0.4, 4500 * leve(), 2200, 0.04, 'highpass', 0.22)),
  ])(),
  borbulha: () => sorteia('borbulha', [[0, 0.08, 0.16], [0, 0.11, 0.17, 0.27], [0, 0.13]]).forEach((q) => tom(260 + Math.random() * 260, 0.06, 'sine', 0.08, q, 520 + Math.random() * 200)),
  poe: () => sorteia('poe', [
    () => tom(180 * leve(), 0.09, 'triangle', 0.14, 0, 70),
    () => (tom(140 * leve(), 0.11, 'triangle', 0.15, 0, 60), ruido(0.03, 900, 300, 0.07, 'lowpass')),
    () => (tom(240 * leve(), 0.06, 'triangle', 0.12, 0, 110), ruido(0.02, 2000, 900, 0.04)),
    () => (tom(170 * leve(), 0.05, 'triangle', 0.11, 0, 90), tom(130 * leve(), 0.08, 'triangle', 0.12, 0.055, 60)),
  ])(),
  vende: () => (tom(1319, 0.06), tom(988, 0.06, 'square', 0.06, 0.06), tom(784, 0.12, 'square', 0.06, 0.12)),
  erro: () => tom(220, 0.12, 'square', 0.04, 0, 180),
  sino: () => sorteia('sino', [
    () => (tom(2093, 0.5, 'triangle', 0.05), tom(2637, 0.6, 'triangle', 0.04, 0.07)),
    () => (tom(2349, 0.45, 'triangle', 0.045), tom(1976, 0.6, 'triangle', 0.045, 0.09)),
    () => (tom(1976, 0.5, 'triangle', 0.05), tom(2637, 0.3, 'triangle', 0.035, 0.06), tom(2349, 0.55, 'triangle', 0.035, 0.14)),
  ])(),
}

// ---------------------------------------------------------------- música: as peças ficam em musicas.ts; cada clima tem seu rodízio e cada peça toca 2 vezes
const VEZES = 2 // cada peça toca 2 vezes antes de passar para a próxima
const hz = (n: string) => { const m = /^([A-G])(#?)(\d)$/.exec(n)!; return 440 * 2 ** ((NOTA[m[1]] + (m[2] ? 1 : 0) + (Number(m[3]) + 1) * 12 - 69) / 12) }
const NOTA: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }

let nota = 0, pos = 0, vez = 0, proxima = 0, timer: number | undefined
let clima: Clima = 'dia', querClima: Clima = 'dia'
const parte: Record<Clima, number> = { dia: 0, noite: 0, festa: 0 } // onde cada rodízio parou
export const musica = { pausada: false }
let noMenu = false
/** Entra ou sai da música do menu principal, sempre do começo da peça. */
export function trocaMusica(menu: boolean) {
  if (noMenu !== menu) (noMenu = menu), (nota = pos = vez = 0)
  atualizarMusica()
}
/** Dia, noite ou festa: a troca espera a passada que está tocando terminar, para não cortar a frase. */
export function climaMusica(c: Clima) {
  querClima = c
}
export function atualizarMusica() {
  if (canalMusica) canalMusica.gain.setValueAtTime(audio.musica && !musica.pausada ? audio.volMusica : 0, ac!.currentTime)
}
/** Agenda notas um pouco à frente do relógio do áudio. */
function agenda() {
  const c = ac
  if (!c || document.hidden || !audio.musica || musica.pausada) return
  if (proxima < c.currentTime) proxima = c.currentTime + 0.05
  while (proxima < c.currentTime + 0.12) {
    if (!noMenu && !nota && clima !== querClima) {
      if (vez) parte[clima]++ // na volta, segue para a próxima em vez de repetir a mesma
      clima = querClima
      vez = 0
    }
    const lista = RODIZIO[clima], P = noMenu ? MENU : lista[parte[clima] % lista.length], [n, dura] = P.notas[nota]
    if (n !== '-') tom(hz(n), P.passo * dura * 0.9, P.onda, P.vol, 0, undefined, proxima)
    for (let k = pos; k < pos + dura; k++) if (k % P.cada === 0) tom(hz(P.baixo[(k / P.cada) % P.baixo.length]), P.passo * P.cada * 0.87, 'triangle', 0.03, 0, undefined, proxima + (k - pos) * P.passo)
    pos += dura
    proxima += dura * P.passo
    if (++nota < P.notas.length) continue
    nota = pos = 0
    if (noMenu) continue // repete enquanto o menu estiver aberto
    if (++vez >= VEZES) (vez = 0), parte[clima]++
  }
}
/** Liga a música (precisa de um gesto do jogador antes, regra do navegador). */
export function tocarMusica() {
  contexto(true)
  timer ??= window.setInterval(agenda, 25)
}

// ---------------------------------------------------------------- som de fundo: chuva e fogo, em laços sintetizados; segue o volume dos efeitos
export type Camada = 'chuva' | 'fogo'
const VOLUME: Record<Camada, number> = { chuva: 0.009, fogo: 0.05 } // medidos para, no máximo, empatar com a música
let camadas: Record<Camada, GainNode> | undefined
function montaCamadas(c: AudioContext): Record<Camada, GainNode> {
  const laco = (enche: (d: Float32Array) => void, tipo: BiquadFilterType, freq: number) => {
    const b = c.createBuffer(1, c.sampleRate * 6, c.sampleRate), src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain()
    enche(b.getChannelData(0))
    src.buffer = b
    src.loop = true
    f.type = tipo
    f.frequency.value = freq
    g.gain.value = 0
    src.connect(f).connect(g).connect(c.destination)
    src.start()
    return g
  }
  const chiado = (d: Float32Array) => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 }
  return { chuva: laco(chiado, 'highpass', 1800), fogo: laco(chiado, 'lowpass', 160) }
}
/** Volume de cada camada, de 0 a 1; chamado algumas vezes por segundo. Só começa depois do primeiro clique, como a música. */
export function ambiente(v: Record<Camada, number>) {
  if (!ac || (audio.mudo && !camadas)) return
  camadas ??= montaCamadas(ac)
  const geral = audio.mudo || musica.pausada ? 0 : audio.volEfeitos
  for (const k of Object.keys(camadas) as Camada[]) camadas[k].gain.setTargetAtTime(v[k] * VOLUME[k] * geral, ac.currentTime, 0.4)
  if (geral && Math.random() < v.fogo * 0.6) ruido(0.03, 3000, 1200, 0.05 * v.fogo) // estalo da lenha
}
// aba escondida: o jogo para, e o som também
document.addEventListener('visibilitychange', () => void (document.hidden ? ac?.suspend() : ac?.resume()))
