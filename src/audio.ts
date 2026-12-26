// Sons sintetizados na hora (WebAudio), nada de arquivo: bipes de 8 bits e ruído filtrado.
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

/** Soco abafado: um baque grave e o estalo do pano. O tom muda um pouco a cada vez, para não cansar. */
const soco = (vol: number, quando = 0) => (tom(170 + Math.random() * 50, 0.13, 'triangle', 0.14 * vol, quando, 60), ruido(0.05, 1100, 300, 0.12 * vol, 'lowpass', quando))

export const som = {
  briga: () => (soco(0.7), soco(0.5, 0.14), soco(0.8, 0.33)),
  /** Arena: `perto` (0 a 1) é o quanto a câmera está perto dela. O nocaute leva um sininho e o público. */
  golpe: (perto: number) => soco(0.35 * perto),
  nocaute: (perto: number) => (soco(0.7 * perto), tom(1047, 0.5, 'triangle', 0.025 * perto, 0.12), tom(1047, 0.6, 'triangle', 0.025 * perto, 0.34), ruido(0.9, 700, 450, 0.05 * perto, 'bandpass', 0.15)),
  moeda: () => (tom(988, 0.06), tom(1319, 0.14, 'square', 0.06, 0.06)),
  diamante: () => arpejo([1047, 1319, 1568, 2093, 2637], 0.05, 'triangle', 0.07),
  fanfarra: () => arpejo([523, 659, 784, 1047, 784, 1047], 0.09, 'square', 0.045),
  pronto: () => (tom(1568, 0.08, 'triangle', 0.08), tom(2093, 0.18, 'triangle', 0.08, 0.08)),
  serve: () => tom(660, 0.07, 'triangle', 0.07),
  pago: () => tom(1319, 0.05, 'square', 0.03),
  bravo: () => tom(160, 0.35, 'sawtooth', 0.05, 0, 70),
  limpa: () => ruido(0.25, 3000, 600, 0.08),
  chiado: () => ruido(0.6, 5000, 2500, 0.04, 'highpass'),
  borbulha: () => [0, 0.08, 0.16].forEach((q) => tom(300 + Math.random() * 200, 0.06, 'sine', 0.08, q, 600)),
  poe: () => tom(180, 0.09, 'triangle', 0.14, 0, 70),
  vende: () => (tom(1319, 0.06), tom(988, 0.06, 'square', 0.06, 0.06), tom(784, 0.12, 'square', 0.06, 0.12)),
  erro: () => tom(220, 0.12, 'square', 0.04, 0, 180),
  sino: () => (tom(2093, 0.5, 'triangle', 0.05), tom(2637, 0.6, 'triangle', 0.04, 0.07)),
}

// ---------------------------------------------------------------- música: 4 peças em lá menor, cada uma com seu ritmo, tocadas 2 vezes e em rodízio
const NOTA: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }
const hz = (n: string) => { const m = /^([A-G])(#?)(\d)$/.exec(n)!; return 440 * 2 ** ((NOTA[m[1]] + (m[2] ? 1 : 0) + (Number(m[3]) + 1) * 12 - 69) / 12) }
/** 'A4:2' dura 2 passos; '-' é pausa de 1 passo. */
const frase = (s: string) => s.split(' ').map((x): [string, number] => { const [n, d] = x.split(':'); return [n, Number(d ?? 1)] })
type Parte = { notas: [string, number][]; passo: number; baixo: string[]; cada: number; onda: OscillatorType; vol: number }
const PARTES: Parte[] = [
  { // giga 6/8: saltitante, o baixo a cada 3 colcheias
    notas: frase('A4 C5 E5 A5 G5 E5 D5 B4 G4 B4 D5 G5 F5 E5 C5 A4 C5 F5 E5 D5 B4 G#4 B4 E5 A5 E5 C5 A4 C5 E5 F5 D5 A4 D5 F5 A5 G#5 E5 B4 D5 C5 B4 A4 E4 A4 A4 - -'),
    passo: 0.2, baixo: 'A2 E2 G2 D2 F2 C3 E2 B2 A2 E2 D2 A2 E2 B2 A2 A2'.split(' '), cada: 3, onda: 'square', vol: 0.009 },
  { // reel 4/4: corrido, colcheias retas e um pouco mais rápido
    notas: frase('E5 A4 A4 E5 D5 B4 G4 B4 D5 G4 G4 D5 C5 A4 E4 A4 C5 E5 A5 G5 E5 D5 C5 B4 C5 A4 B4 G4 A4:2 - -'),
    passo: 0.16, baixo: 'A2 G2 C3 A2 A2 G2 E2 A2'.split(' '), cada: 4, onda: 'square', vol: 0.009 },
  { // valsa lenta 3/4: notas longas, voz mais suave
    notas: frase('A4:2 C5 E5:2 D5 C5:2 B4 A4:3 G4:2 B4 D5:2 C5 B4:2 G#4 E4:3'),
    passo: 0.3, baixo: 'A2 A2 F2 E2 G2 G2 E2 E2'.split(' '), cada: 3, onda: 'triangle', vol: 0.02 },
  { // marcha 2/4: ritmo pontuado (longa-curta)
    notas: frase('A4:3 A4 C5:3 E5 D5:2 C5:2 B4:4 G4:3 G4 B4:3 D5 C5:2 B4:2 A4:4'),
    passo: 0.14, baixo: 'A2 E2 A2 E2 G2 D2 A2 E2'.split(' '), cada: 4, onda: 'square', vol: 0.009 },
]
/** Menu principal: valsa lenta em dó, em tom maior e sem nota curta, mais calma que as do jogo. */
const MENU: Parte = {
  notas: frase('C5:2 E5 G5:2 E5 A4:2 C5 E5:3 F4:2 A4 C5:2 A4 G4:3 B4:3 C5:2 G4 E5:2 D5 C5:2 A4 G4:3 F4:2 A4 D5:2 B4 C5:6'),
  passo: 0.36, baixo: 'C3 C3 A2 A2 F2 F2 G2 G2 C3 C3 A2 A2 F2 G2 C3 C3'.split(' '), cada: 3, onda: 'triangle', vol: 0.02 }
const VEZES = 2 // cada peça toca 2 vezes antes de passar para a próxima

let parte = 0, nota = 0, pos = 0, vez = 0, proxima = 0, timer: number | undefined
export const musica = { pausada: false }
let noMenu = false
/** Entra ou sai da música do menu principal, sempre do começo da peça. */
export function trocaMusica(menu: boolean) {
  if (noMenu !== menu) (noMenu = menu), (nota = pos = vez = 0)
  atualizarMusica()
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
    const P = noMenu ? MENU : PARTES[parte], [n, dura] = P.notas[nota]
    if (n !== '-') tom(hz(n), P.passo * dura * 0.9, P.onda, P.vol, 0, undefined, proxima)
    for (let k = pos; k < pos + dura; k++) if (k % P.cada === 0) tom(hz(P.baixo[(k / P.cada) % P.baixo.length]), P.passo * P.cada * 0.87, 'triangle', 0.03, 0, undefined, proxima + (k - pos) * P.passo)
    pos += dura
    proxima += dura * P.passo
    if (++nota < P.notas.length) continue
    nota = pos = 0
    if (noMenu) continue // repete enquanto o menu estiver aberto
    if (++vez >= VEZES) (vez = 0), (parte = (parte + 1) % PARTES.length)
  }
}
/** Liga a música (precisa de um gesto do jogador antes, regra do navegador). */
export function tocarMusica() {
  contexto(true)
  timer ??= window.setInterval(agenda, 25)
}

// ---------------------------------------------------------------- som de fundo: conversa do salão, chuva e fogo, em laços sintetizados; segue o volume dos efeitos
export type Camada = 'gente' | 'chuva' | 'fogo'
const VOLUME: Record<Camada, number> = { gente: 0.06, chuva: 0.009, fogo: 0.05 } // medidos para, no máximo, empatar com a música
let camadas: Record<Camada, GainNode> | undefined
/** 6 s de conversa abafada: várias vozes (dente de serra) falando sílabas soltas, sem palavra nenhuma. */
function conversa(d: Float32Array, taxa: number) {
  for (let voz = 0; voz < 14; voz++) {
    const base = 90 + Math.random() * 130
    for (let i = Math.floor(Math.random() * taxa); i < d.length - taxa * 0.35;) {
      const n = Math.floor(taxa * (0.09 + Math.random() * 0.2)), f = base * (0.85 + Math.random() * 0.4), forca = 0.3 + Math.random() * 0.7
      for (let k = 0; k < n; k++) d[i + k] += (((k * f) / taxa) % 1 - 0.5) * Math.sin((Math.PI * k) / n) * forca * 0.25
      i += n + Math.floor(taxa * (Math.random() < 0.25 ? 0.3 + Math.random() * 0.9 : 0.02)) // pausa de frase ou de sílaba
    }
  }
}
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
  return { gente: laco((d) => conversa(d, c.sampleRate), 'lowpass', 750), chuva: laco(chiado, 'highpass', 1800), fogo: laco(chiado, 'lowpass', 160) }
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
