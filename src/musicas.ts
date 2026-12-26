// As músicas do jogo, só notas. Quem toca é o audio.ts.
/** 'A4:2' dura 2 passos; '-' é pausa de 1 passo. */
const frase = (s: string) => s.split(' ').map((x): [string, number] => { const [n, d] = x.split(':'); return [n, Number(d ?? 1)] })
export type Parte = { notas: [string, number][]; passo: number; baixo: string[]; cada: number; onda: OscillatorType; vol: number }
const DIA: Parte[] = [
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
  { // polca em dó maior: alegre, 2/4
    notas: frase('C5 E5 G5:2 E5 C5 D5:2 F5 A5 G5:2 F5 D5 E5:2 E5 G5 C6:2 B5 G5 A5:2 F5 D5 G5 F5 E5 D5 C5:2'),
    passo: 0.15, baixo: 'C3 G2 G2 D3 G2 C3 F2 C3'.split(' '), cada: 4, onda: 'square', vol: 0.009 },
  { // balada em ré dórico: cantada, 3/4
    notas: frase('D5:2 E5 F5:3 G5:2 F5 E5:3 D5:2 C5 A4:3 B4:2 C5 D5:3 F5:2 G5 A5:3 G5:2 E5 C5:3 E5:2 C5 D5:3'),
    passo: 0.24, baixo: 'D3 D3 C3 C3 A2 F2 G2 D3 F2 C3 A2 C3 A2 D3'.split(' '), cada: 3, onda: 'triangle', vol: 0.02 },
  { // dança em sol: pergunta e resposta, com pausas
    notas: frase('G4 B4 D5 - D5 E5 D5 B4 C5 E5 G5 - F#5 E5 D5 - B4 D5 G5 - G5 A5 G5 E5 D5 C5 B4 A4 G4:2 - -'),
    passo: 0.18, baixo: 'G2 D3 C3 D3 G2 C3 D3 G2'.split(' '), cada: 4, onda: 'square', vol: 0.009 },
]
/** Depois das 18h: lentas, esparsas e suaves. */
const NOITE: Parte[] = [
  { // acalanto
    notas: frase('E5:4 C5:2 A4:6 F5:4 E5:2 C5:6 D5:4 B4:2 G4:6 C5:2 B4:2 G#4:2 A4:6'),
    passo: 0.34, baixo: 'A2 E3 F2 C3 G2 D3 E2 A2'.split(' '), cada: 6, onda: 'triangle', vol: 0.018 },
  { // brasas: poucas notas, com respiro
    notas: frase('A4:3 E5:3 D5:3 C5:3 B4:6 - - - - - - G4:3 D5:3 C5:3 B4:3 A4:6 - - - - - - F4:3 C5:3 B4:3 A4:3 G#4:3 B4:3 E4:6 A4:9 - - -'),
    passo: 0.3, baixo: 'A2 A2 E2 E2 G2 G2 A2 A2 F2 F2 E2 E2 A2 A2'.split(' '), cada: 6, onda: 'sine', vol: 0.022 },
]
/** Durante uma festa: rápidas e com o baixo batendo mais vezes. */
const FESTA: Parte[] = [
  { // saltarelo
    notas: frase('A4 C5 E5 E5 D5 C5 D5 E5 F5 E5:2 C5 A4 C5 E5 A5 G5 E5 F5 D5 B4 C5:2 A4 G5 G5 E5 F5 F5 D5 E5 D5 C5 D5:2 B4 C5 D5 E5 A5 E5 C5 B4 C5 B4 A4:3'),
    passo: 0.13, baixo: 'A2 E3 D3 A2 A2 E3 G2 A2 C3 G2 F2 C3 A2 D3 E2 A2'.split(' '), cada: 3, onda: 'square', vol: 0.01 },
  { // roda em dó
    notas: frase('G5 E5 C5 E5 G5 G5 A5 G5 F5 D5 B4 D5 F5 F5 G5 F5 E5 C5 G4 C5 E5 G5 C6:2 B5 A5 G5 F5 E5 D5 C5:2'),
    passo: 0.13, baixo: 'C3 G2 C3 G2 D3 G2 D3 G2 C3 G2 C3 E3 G2 D3 G2 C3'.split(' '), cada: 2, onda: 'square', vol: 0.01 },
]
export const RODIZIO = { dia: DIA, noite: NOITE, festa: FESTA }
export type Clima = keyof typeof RODIZIO

/** Menu principal: valsa lenta em dó, em tom maior e sem nota curta, mais calma que as do dia. */
export const MENU: Parte = {
  notas: frase('C5:2 E5 G5:2 E5 A4:2 C5 E5:3 F4:2 A4 C5:2 A4 G4:3 B4:3 C5:2 G4 E5:2 D5 C5:2 A4 G4:3 F4:2 A4 D5:2 B4 C5:6'),
  passo: 0.36, baixo: 'C3 C3 A2 A2 F2 F2 G2 G2 C3 C3 A2 A2 F2 G2 C3 C3'.split(' '), cada: 3, onda: 'triangle', vol: 0.02 }
