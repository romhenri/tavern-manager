import { expect, test } from 'vitest'
import { caminho, chanceEntrar, chanceVip, custoCozinha, estrelas, fama, gorjeta, hora, intervalo, pico } from './regras.ts'

test('fama sobe com decoração e cai com sujeira', () => {
  expect(fama({ decor: 10, variedade: 2, sat: 10, sujeira: 0 })).toBe(28)
  expect(fama({ decor: 0, variedade: 0, sat: 10, sujeira: 5 })).toBe(0)
})
test('mais fama e mais dias, mais clientes', () => {
  expect(intervalo(50, 1)).toBeLessThan(intervalo(0, 1))
  expect(intervalo(0, 5)).toBeLessThan(intervalo(0, 1))
  expect(intervalo(1e6, 99)).toBe(1.2)
})
test('gorjeta mínima 1 e cresce com a fama', () => {
  expect(gorjeta(3, 0)).toBe(1)
  expect(gorjeta(10, 75)).toBe(7)
})
test('hora do rush: almoço e jantar trazem gente mais rápido', () => {
  expect(pico(hora(0))).toBe(false)
  expect(pico(12.5)).toBe(true)
  expect(pico(19)).toBe(true)
  expect(intervalo(10, 2, true)).toBeLessThan(intervalo(10, 2))
})
test('VIP fica mais comum com fama, até 35%', () => {
  expect(chanceVip(100)).toBeGreaterThan(chanceVip(0))
  expect(chanceVip(1e6)).toBe(0.35)
})
test('caminho contorna a parede pela única passagem', () => {
  // grade 5x5, parede na coluna 2 menos na linha 4
  const livre = (x: number, y: number) => !(x === 2 && y < 4)
  const rota = caminho(livre, 5, 5, [4, 4], [36, 4])
  expect(rota.at(-1)).toEqual([36, 4])
  expect(rota.slice(0, -1).every(([x, y]) => livre(Math.floor(x / 8), Math.floor(y / 8)))).toBe(true)
  expect(rota.some(([x, y]) => x === 20 && y === 36)).toBe(true)
})
test('sem passagem, vai reto', () => {
  expect(caminho((x) => x !== 2, 5, 5, [4, 4], [36, 4])).toEqual([[36, 4]])
})
test('feira da manhã: 30% mais barato antes das 11h', () => {
  expect(custoCozinha(10, 9)).toBe(7)
  expect(custoCozinha(10, 11)).toBe(10)
})
test('cardápio e chuva puxam passantes para dentro', () => {
  expect(chanceEntrar(3, false)).toBeGreaterThan(chanceEntrar(0, false))
  expect(chanceEntrar(0, true)).toBeGreaterThan(chanceEntrar(0, false))
  expect(chanceEntrar(99, true)).toBe(0.8)
})
test('estrelas do dia', () => {
  expect(estrelas({ servidos: 0, bravos: 0 }, 1)).toBe(0)
  expect(estrelas({ servidos: 3, bravos: 2 }, 1)).toBe(1)
  expect(estrelas({ servidos: 3, bravos: 0 }, 1)).toBe(2)
  expect(estrelas({ servidos: 6, bravos: 0 }, 1)).toBe(3)
})
