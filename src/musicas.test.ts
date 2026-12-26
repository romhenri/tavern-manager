import { expect, test } from 'vitest'
import { MENU, RODIZIO } from './musicas.ts'

test('toda peça usa notas válidas e o baixo fecha junto com a melodia', () => {
  for (const [clima, lista] of [...Object.entries(RODIZIO), ['menu', [MENU]] as const])
    lista.forEach((p, i) => {
      for (const [n, d] of p.notas) expect(n, `${clima} ${i}`).toMatch(/^(-|[A-G]#?\d)$/), expect(d).toBeGreaterThan(0)
      const passos = p.notas.reduce((t, [, d]) => t + d, 0)
      expect(passos, `${clima} ${i}`).toBe(p.baixo.length * p.cada)
    })
})
