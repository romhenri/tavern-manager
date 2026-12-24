import { expect, test } from 'vitest'
import { deArquivo, nomeDoArquivo, paraArquivo } from './arquivo.ts'

const conhecidos = { decor: (k: string) => k === 'vaso', artista: (id: string) => id === 'fizz' }
const save = () => ({
  dia: 40, ouro: 1234, titulo: 'The <b>Mug</b>', cor: 0, corPalco: -1, areas: [0, 1, 3, 4, 9], bares: 3,
  pecas: [{ tipo: 'mesa', x: 272, y: 124, pago: 20 }, { tipo: 'decor', k: 'vaso', x: 300, y: 90 }, { tipo: 'palco', k: 'magia', x: 400, y: 90 }, { tipo: 'balcao', k: 'triplo', x: 272, y: 60 }, { tipo: 'balcao', k: 'vaga', x: 288, y: 60 }, { tipo: 'balcao', k: 'vaga', x: 304, y: 60 }],
  devido: 12, sobras: { fogo: [[4, 'assado', 10.5]], mesas: [[2, 1, 25, false, false]], palcos: { magia: 6, g10: 3 } },
  balcao: [[3, 'cerveja', 5]], equipe: { limpeza: ['toco'] }, casas: { limpeza: [200, 50] }, artistas: { magia: 'fizz' },
  anexos: { cima: [{ uso: 'vinho', t: 3, slots: [0, 1], portas: [0] }], cima2: [{ uso: 'peixe', t: 0, slots: [1], portas: [1] }] },
  fazenda: { 9: { uso: 'horta', cultura: 'torta', fase: 'seca', t: 0 }, 10: { uso: 'palco', artistas: ['fizz'] } },
  foto: ['data:image/png;base64,AAAA', 'data:image/png;base64,BBBB'], encomendas: [{ id: 'cerveja', n: 5, paga: 50, ate: 41 }],
  historico: [{ dia: 39, vendas: 10, gorjetas: 1, custos: 2, salarios: 3, lucro: 6, servidos: 4, bravos: 0, vips: 0, nota: null, fama: 20 }],
})
const le = (mais: object) => deArquivo(paraArquivo({ ...save(), ...mais }), conhecidos)

test('arquivo: a taverna volta igual', () => {
  expect(le({})).toEqual({ save: save() })
  expect(le({ mudo: true, outro: 1 })).toEqual({ save: save() }) // preferência do aparelho e campo desconhecido ficam de fora
})
test('arquivo: saves antigos também entram', () => {
  expect(le({ equipe: { limpeza: 'toco' }, bares: true, anexos: { cima: { uso: 'peixe', t: 9, ala: true } } })).toHaveProperty('save')
  expect(deArquivo(paraArquivo({ dia: 2, ouro: 0, pecas: [] }), conhecidos)).toHaveProperty('save')
})
test('arquivo: o que não é um save fica de fora', () => {
  for (const t of ['', 'oi', 'null', '[]', '{}', '{"dia":5}', '{"jogo":"outro","versao":1,"save":{}}', '{"jogo":"tavern-manager","versao":1,"save":[]}', paraArquivo(save()).slice(0, -20)]) expect(deArquivo(t, conhecidos)).toHaveProperty('erro')
  expect(deArquivo(JSON.stringify({ jogo: 'tavern-manager', versao: 2, save: save() }), conhecidos)).toEqual({ erro: expect.stringContaining('newer version') })
})
test('arquivo: valor que quebraria o jogo não entra', () => {
  const ruins: object[] = [
    { dia: 1 }, { dia: 1e9 }, { dia: '5' }, { ouro: null }, { ouro: '<img src=x>' }, { pecas: {} }, { cor: 99 }, { placa: -1 }, { piso: 0.5 }, { entrada: 'toString' },
    { pecas: [{ tipo: 'nada', x: 0, y: 0 }] }, { pecas: [{ tipo: 'mesa', x: 1e12, y: 0 }] }, { pecas: [{ tipo: 'decor', k: 'outro', x: 0, y: 0 }] }, { pecas: [{ tipo: 'palco', x: 0, y: 0 }] }, { pecas: [{ tipo: 'balcao', k: 'triplo', x: 0, y: 0 }] },
    { fazenda: { 9: { uso: 'horta', cultura: 'x' } } }, { fazenda: { 999: { uso: 'patio' } } }, { fazenda: { 9: { uso: 'palco', artistas: ['x'] } } },
    { anexos: { lua: [] } }, { anexos: { cima: [{ uso: 'vinho', t: 0, slots: [7], portas: [7] }] } }, { anexos: { cima: [{ uso: 'vinho', t: 0, slots: [0], portas: [] }] } }, { anexos: { cima2: [{ uso: 'vinho', t: 0, slots: [0], portas: [0] }] } },
    { devido: -5 }, { sobras: { fogo: [[0, '<b>', 1]], mesas: [], palcos: {} } }, { sobras: { fogo: [], mesas: [], palcos: { x: 1 } } },
    { encomendas: [{ id: 'x', n: 1, paga: 1, ate: 1 }] }, { equipe: { rei: ['toco'] } }, { dicas: ['<b>'] }, { historico: [null] }, { titulo: 5 }, { titulo: 'x'.repeat(99) }, { foto: ['data:image/png;base64,AA") , url("http://x'] },
  ]
  for (const r of ruins) expect(le(r), JSON.stringify(r)).toHaveProperty('erro')
})
test('arquivo: o nome serve em qualquer sistema', () => {
  expect(nomeDoArquivo({ dia: 12, titulo: 'Anão & Cia. / 2' })).toBe('tavern-manager-anao-cia-2-day-12.json')
  expect(nomeDoArquivo({ dia: 3, titulo: '' })).toBe('tavern-manager-day-3.json')
})
