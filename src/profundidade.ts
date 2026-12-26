/**
 * Y-sort da taverna. Quem tem o ponto de base (a linha onde toca o chão) mais à frente é desenhado por cima.
 * A camada só desempata quem divide o mesmo ponto de base: o prato em cima da mesa, quem senta na cadeira,
 * o balão em cima do dono. Nunca passa na frente de uma base maior.
 */
export const CAMADA = { movel: 0, emCima: 1, louca: 2, gorjeta: 3, pessoa: 5, coberta: 6, nuvem: 8, aviso: 100 }
/** `aviso`: balão, barra ou número. Fica fora da luz da noite, mas quem está à frente do dono ainda o cobre. */
export type Item = { base: number; camada: number; aviso: boolean; desenha: () => void }
/** Do fundo para a frente. A ordenação é estável: no empate total, quem entrou depois fica por cima. */
export const ordena = (itens: readonly Item[]) => [...itens].sort((a, b) => a.base - b.base || a.camada - b.camada)

export function fila() {
  const itens: Item[] = []
  return {
    objeto: (base: number, camada: number, desenha: () => void) => void itens.push({ base, camada, aviso: false, desenha }),
    aviso: (base: number, desenha: () => void) => void itens.push({ base, camada: CAMADA.aviso, aviso: true, desenha }),
    /** Desenha só o mundo; os avisos esperam a luz. */
    mundo: () => ordena(itens).forEach((i) => i.aviso || i.desenha()),
    /** Desenha os avisos numa tela transparente, `tela`: cada objeto mais à frente apaga (`destination-out`) o que ele cobre. */
    avisos: (tela: { globalCompositeOperation: GlobalCompositeOperation }) => {
      let algum = false
      for (const i of ordena(itens)) {
        if (!i.aviso && !algum) continue // nada ainda para apagar
        algum = true
        tela.globalCompositeOperation = i.aviso ? 'source-over' : 'destination-out'
        i.desenha()
      }
      tela.globalCompositeOperation = 'source-over'
    },
  }
}
export type Fila = ReturnType<typeof fila>
