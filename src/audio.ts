// Sons sintetizados na hora (WebAudio), nada de arquivo: bipes de 8 bits e ruído filtrado.
let ac: AudioContext | undefined
let canalMusica: GainNode | undefined
export const audio = { mudo: false, musica: true, volEfeitos: 1, volMusica: 1 } // volumes de 0 a 1

function contexto(musica = false) {
  if (!musica && audio.mudo) return
  ac ??= new AudioContext()
  if (ac.state === 'suspended') void ac.resume()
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
function ruido(dur: number, de: number, ate: number, vol = 0.05, tipo: BiquadFilterType = 'bandpass') {
  const c = contexto()
  if (!c) return
  const t = c.currentTime, b = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate), d = b.getChannelData(0)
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

export const som = {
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

// ---------------------------------------------------------------- música: uma giga em 6/8, lá menor, 8 compassos
const NOTA: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }
const hz = (n: string) => { const m = /^([A-G])(#?)(\d)$/.exec(n)!; return 440 * 2 ** ((NOTA[m[1]] + (m[2] ? 1 : 0) + (Number(m[3]) + 1) * 12 - 69) / 12) }
const MELODIA = (
  'A4 C5 E5 A5 G5 E5 D5 B4 G4 B4 D5 G5 F5 E5 C5 A4 C5 F5 E5 D5 B4 G#4 B4 E5 ' +
  'A5 E5 C5 A4 C5 E5 F5 D5 A4 D5 F5 A5 G#5 E5 B4 D5 C5 B4 A4 E4 A4 A4 - -'
).split(' ')
const BAIXO = 'A2 E2 G2 D2 F2 C3 E2 B2 A2 E2 D2 A2 E2 B2 A2 A2'.split(' ') // um a cada 3 colcheias

let passo = 0, proxima = 0, timer: number | undefined
export const musica = { pausada: false }
export function atualizarMusica() {
  if (canalMusica) canalMusica.gain.setValueAtTime(audio.musica && !musica.pausada ? audio.volMusica : 0, ac!.currentTime)
}
/** Agenda notas um pouco à frente do relógio do áudio. */
function agenda() {
  const c = ac
  if (!c || !audio.musica || musica.pausada) return
  if (proxima < c.currentTime) proxima = c.currentTime + 0.05
  while (proxima < c.currentTime + 0.12) {
    const colcheia = 0.2, n = MELODIA[passo % MELODIA.length]
    if (n !== '-') tom(hz(n), colcheia * 0.9, 'square', 0.009, 0, undefined, proxima)
    if (passo % 3 === 0) tom(hz(BAIXO[(passo / 3) % BAIXO.length]), colcheia * 2.6, 'triangle', 0.03, 0, undefined, proxima)
    passo++
    proxima += colcheia
  }
}
/** Liga a música (precisa de um gesto do jogador antes, regra do navegador). */
export function tocarMusica() {
  contexto(true)
  timer ??= window.setInterval(agenda, 25)
}
