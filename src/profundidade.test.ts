import { expect, test } from 'vitest'
import { CAMADA, fila } from './profundidade'

const registra = () => {
  const feito: string[] = [], f = fila(), tela = { globalCompositeOperation: 'source-over' as GlobalCompositeOperation }
  const d = (nome: string) => () => void feito.push(tela.globalCompositeOperation === 'destination-out' ? `-${nome}` : nome)
  return { feito, f, tela, d }
}

test('a base mais à frente cobre, qualquer que seja a camada', () => {
  const { feito, f, d } = registra()
  f.objeto(20, CAMADA.movel, d('mesa da frente'))
  f.objeto(10, CAMADA.nuvem, d('atrás'))
  f.mundo()
  expect(feito).toEqual(['atrás', 'mesa da frente'])
})

test('no mesmo ponto de base, a camada decide', () => {
  const { feito, f, d } = registra()
  f.objeto(10, CAMADA.pessoa, d('anão'))
  f.objeto(10, CAMADA.movel, d('cadeira'))
  f.mundo()
  expect(feito).toEqual(['cadeira', 'anão'])
})

test('o aviso segue o dono: quem está à frente o apaga, quem está atrás não', () => {
  const { feito, f, tela, d } = registra()
  f.objeto(30, CAMADA.pessoa, d('frente'))
  f.objeto(10, CAMADA.pessoa, d('atrás'))
  f.aviso(20, d('balão'))
  f.avisos(tela)
  expect(feito).toEqual(['balão', '-frente'])
  expect(tela.globalCompositeOperation).toBe('source-over')
})
