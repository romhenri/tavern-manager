import { describe, expect, it, test } from 'vitest'
import { vaosDe, trocaReceitas, novaLuta, passoLuta, novasSafras, SAFRA_DESDE, MAX_SAFRA, PRECO_SAFRA, INSUMOS, bolsaDaLuta, DESCANSO_LUTA, ARENA_DESDE, DARDOS_DESDE, lugaresDardos, FILA_DESDE, LEITURA_DESDE, efeitoLicao, avancaFogo, LICAO, lugarDaProducao, MAX_DEPOSITO, DEPOSITO_DESDE, FAZENDA_DESDE as FAZENDA, custoCom, gastaInsumos, capacidadeDespensa, TEMPO_CRIACAO, luzEstrelas, bonusFesta, semDecor, salarioParcial, poteDe, POTE_ALCANCE, POTE_MAX, REGRAS_DESDE, VARIOS_DESDE, pesoDaEquipe, TAXAS_DESDE, MARGEM, PICO, BOLSO, novoPico, procura, lotesDe, quartosDoLote, FAMA_MINIMA, FILEIRA_DESDE, LINHAS_DESDE, passaPor, ENTRADAS, type Entrada, PREDIO_DESDE, SLOTS, PORTA_SLOT, caixaSlot, compraSlot, tiraSlot, precoTroca, comodos, salasDeAntes, vizinhas, type Sala, MAX_BALCAO, novasEncomendas, ehFino, demoraNaNeve, DECOR, historicoFestas, feriado, proximosFeriados, cumpre, podeFestejar, ritmoFesta, FESTAS, FESTAS_DESDE, plotDesde, ANEXO_DESDE, ANEXOS, DOS_ANEXOS, ESTADIA, QUARTOS, chanceQuarto, quartoLivre, bonusPolitica, FILA_PORTA_DESDE, ESTILO_DESDE, escolheEstilo, PISOS, PAREDES, MADEIRAS, atrai, CORES, FINANCAS_DESDE, POLITICAS_DESDE, implicante, tempoMesa, moedasDoShow, EMPREGADOS, FUNCAO_DESDE, NIVEL, salarioDe, podeContratar, chanceFlagra, goblinFlagrado, type Funcao, type TipoEmpregado, PLOTS, abandonado, precoPlot, proximaAcao, CULTURAS, CRESCE, podeBrigar, precoConserto, lucroAposta, dormeAoBeber, perdaFama, AREAS_INICIAIS, pisavel, precoArea, RECEITAS, mesasConectadas, tampos, encosta, LONGA_DESDE, REDE_DESDE, CANTO_DESDE, SONO_DESDE, SOZINHO_DESDE, publicoDaReceita, experiencia, areaEm, caixaArea, caminho, chanceEntrar, chanceVip, temBarraca, estrelas, gostos, maxClientes, fama, gorjeta, hora, intervalo, exp, chanceDesistir, GRUPOS_DESDE, maxGrupo, tamanhoGrupo, limitesCameraY, caminhoReto, juntaPalcos, lotado, LOTACAO_DESDE, chanceRepetir, gorjetaRodada, gracaDecor, andando, pratosDe, proximaTarefa, espacos, CHEGA_COM_O_DIA, CONQUISTAS, SEM_RECORDES, juntaRecordes, horaReal, type Fatos, notaDaTaverna, TAPETE_DESDE, CHUVA_DESDE, nomeCurto, travaDia, novidades, emoteDaNota, emoteDaEspera, fechamento, FECHA_FORCADO, DIA, bordaCamera, contaDoDia, corpoLivre, totaisHistorico, seguraPasso, faixaDasPortas, portasPadrao, cabePorta, loteDaPorta, cabeNaSala, colunasDe, custoVaga, semGente, quedaFama, voltaFama, QUEDA_MAX, chanceAtrair, PENA_PRATO } from './regras.ts'
import { icone } from './sprites.ts'
import { HALFLING_G, TABAXI_G, CHANGELING_G, DRACONATO_G, MINOTAURO_G } from './lutadores.ts'
import { ANOES, CHAPEUS, deFora, trajeLivre, trajesDe, vestido } from './anoes.ts'

test('fama sobe com decoração e cai com sujeira', () => {
  expect(fama({ decor: 10, variedade: 2, sat: 10, sujeira: 0 })).toBe(28)
  expect(fama({ decor: 0, variedade: 0, sat: 10, sujeira: 5 })).toBe(0)
})
test('mais fama e mais dias, mais clientes', () => {
  expect(intervalo(50, 1)).toBeLessThan(intervalo(1, 1))
  expect(intervalo(1, 5)).toBeLessThan(intervalo(1, 1))
  expect(intervalo(1e6, 99)).toBe(1.2)
})
const refeicao = { dia: 4, preco: 3, fama: 0, sujeira: 0, cadeiraLivre: false, espera: 0, vip: false }
test('antes do dia 4 não há gorjeta mesmo com cadeira livre', () => {
  for (const dia of [1, 2, 3]) expect(gorjeta({ ...refeicao, dia, cadeiraLivre: true })).toBe(0)
})
test('salão cheio mantém a gorjeta mínima de 1 e o efeito da fama e da sujeira', () => {
  expect(gorjeta(refeicao)).toBe(1)
  const cara = { ...refeicao, preco: 10, fama: 75 }
  expect(gorjeta(cara)).toBe(7)
  expect(gorjeta({ ...cara, sujeira: 1 })).toBe(5)
})
test('cadeira livre soma 1 à gorjeta antes do triplo do VIP', () => {
  expect(gorjeta({ ...refeicao, cadeiraLivre: true })).toBe(2)
  expect(gorjeta({ ...refeicao, dia: 8, cadeiraLivre: true, vip: true })).toBe(6)
  expect(gorjeta({ ...refeicao, preco: 10, fama: 75, sujeira: 1, cadeiraLivre: true })).toBe(6)
})
test('VIP só aparece do dia 8 em diante, com chance de até 35%', () => {
  for (let dia = 1; dia < 8; dia++) expect(chanceVip(1e6, dia)).toBe(0)
  expect(chanceVip(0, 8)).toBe(0.08)
  expect(chanceVip(100, 8)).toBeGreaterThan(chanceVip(0, 8))
  expect(chanceVip(1e6, 9)).toBe(0.35)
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
test('barraca: nunca antes do dia 7, garantida no 7, depois 1 em 5', () => {
  expect(temBarraca(6, 0)).toBe(false)
  expect(temBarraca(7, 0.99)).toBe(true)
  expect(temBarraca(8, 0.1)).toBe(true)
  expect(temBarraca(8, 0.3)).toBe(false)
})
test('passante entra com chance igual à % de fama', () => {
  expect(chanceEntrar(0)).toBe(0)
  expect(chanceEntrar(40)).toBe(0.4)
  expect(chanceEntrar(100)).toBe(1)
})
test('estrelas do fim do dia acendem de quarto em quarto, para baixo', () => {
  expect([0, 0.2, 0.3, 2.4, 2.5, 2.7, 2.8, 4.9, 5].map((n) => luzEstrelas(n).reduce((a, b) => a + b))).toEqual([0, 0, 0.25, 2.25, 2.5, 2.5, 2.75, 4.75, 5])
  expect(luzEstrelas(2.7)).toEqual([1, 1, 0.5, 0, 0])
})
test('estrelas do dia', () => {
  expect(estrelas({ servidos: 0, bravos: 0 }, 1)).toBe(0)
  expect(estrelas({ servidos: 3, bravos: 2 }, 1)).toBe(1)
  expect(estrelas({ servidos: 3, bravos: 0 }, 1)).toBe(2)
  expect(estrelas({ servidos: 6, bravos: 0 }, 1)).toBe(3)
})
test('cada anão comum gosta de dois pratos diferentes, e todo prato tem fregueses', () => {
  const ids = Array.from({ length: 14 }, (_, i) => `anao${i}`)
  const g = gostos(ids)
  expect(Object.keys(g)).toHaveLength(14)
  for (const [a, b] of Object.values(g)) expect(a).not.toBe(b)
  for (const r of RECEITAS.filter((r) => !r.fornalha && !r.todos)) expect(Object.values(g).flat()).toContain(r.id) // pratos da fornalha não entram nos favoritos
})
test('limite de clientes cresce gradualmente sem impedir as três estrelas', () => {
  expect(maxClientes(1)).toBe(2)
  expect(maxClientes(2)).toBe(8)
  expect(maxClientes(3)).toBe(10)
  expect(maxClientes(4)).toBe(12)
  for (let dia = 2; dia <= 8; dia++) {
    expect(maxClientes(dia)).toBeGreaterThan(maxClientes(dia - 1))
    expect(estrelas({ servidos: maxClientes(dia), bravos: 0 }, dia)).toBe(3)
  }
  expect([9, 10, 11, 12, 13, 14].map(maxClientes)).toEqual([28, 38, 50, 65, 80, Infinity])
})
test('na rampa as chegadas se espalham pelo dia', () => {
  for (let dia = 9; dia <= 13; dia++) {
    const ultimo = intervalo(1e6, dia) * maxClientes(dia)
    expect(ultimo).toBeGreaterThan(DIA * 0.65)
    expect(ultimo).toBeLessThan(DIA)
  }
})
test('nos primeiros dias o intervalo evita chegadas rápidas', () => {
  expect(intervalo(100, 3)).toBeGreaterThanOrEqual(8)
})
test('do dia 5 ao 8 o movimento cresce aos poucos, e do 14 em diante fica livre', () => {
  expect([4, 5, 6, 7, 8, 9, 11, 14].map((dia) => intervalo(1e6, dia))).toEqual([8, 6, 5, 4, 3, 3, 2, 1.2])
})
test('políticas: finanças no dia 8, políticas no 20', () => {
  expect(novidades(8, 20)).toEqual(['financas'])
  expect([FINANCAS_DESDE, POLITICAS_DESDE]).toEqual([8, 20])
})
test('personalizar: abre aos poucos do dia 22 ao 28, 8 cores diferentes, cada subtítulo puxa o seu público', () => {
  expect(ESTILO_DESDE).toBe(22)
  expect([22, 24, 25, 26, 27, 28].map((d) => novidades(d, 20))).toEqual([['estilo', 'maisPlots', 'inventario'], ['uniforme', 'festas', 'entrada'], ['chapeus'], ['cor', 'triplo'], ['materiais'], ['doisEstilos', 'encomendas']])
  expect(new Set(CORES.map((c) => c.cor)).size).toBe(8)
  expect([atrai('bar', false, 'alcool'), atrai('bar', false, 'food')]).toEqual([true, false])
  expect([atrai('restaurante', false, 'food'), atrai('restaurante', false, 'alcool')]).toEqual([true, false])
  expect([atrai('culturas', true, 'food'), atrai('culturas', false, 'food')]).toEqual([true, false])
  expect(atrai('apostas', false, 'alcool')).toBe(true)
})
test('subtítulos: um só até o dia 27, dois do 28, clicar de novo tira', () => {
  expect(escolheEstilo([], 'bar', 22)).toEqual(['bar'])
  expect(escolheEstilo(['bar'], 'apostas', 27)).toEqual(['apostas'])
  expect(escolheEstilo(['bar'], 'apostas', 28)).toEqual(['bar', 'apostas'])
  expect(escolheEstilo(['bar', 'apostas'], 'culturas', 28)).toEqual(['apostas', 'culturas'])
  expect(escolheEstilo(['bar', 'apostas'], 'bar', 28)).toEqual(['apostas'])
})
test('margens: em 0% nada muda; quanto maior, menos gente compra, e o que mais rende é o pico escondido', () => {
  expect([TAXAS_DESDE, VARIOS_DESDE, REGRAS_DESDE].map((d) => novidades(d, 20))).toEqual([['taxas'], ['varios'], ['regras']])
  const passos = Array.from({ length: (MARGEM.max - MARGEM.min) / MARGEM.passo + 1 }, (_, k) => MARGEM.min + k * MARGEM.passo)
  for (const pico of [PICO[0], 1.3, PICO[1]]) {
    const vem = passos.map((m) => procura(m, pico)), rende = passos.map((m, k) => (1 + m / 100) * vem[k])
    expect(procura(0, pico)).toBe(1)
    expect(vem.every((v, k) => v >= 0 && (!k || v < vem[k - 1] || v === 0))).toBe(true)
    expect(Math.abs(1 + passos[rende.indexOf(Math.max(...rende))] / 100 - pico)).toBeLessThanOrEqual(MARGEM.passo / 200 + 1e-9)
  }
  expect([novoPico(undefined, () => 0), novoPico(undefined, () => 1), novoPico(1.7, () => 1), novoPico(0.8, () => 0)]).toEqual([1.1, 1.7, 1.7, 1.1]) // save antigo, com pico abaixo do normal, sobe no dia seguinte
})
test('encomendas: 3 pratos diferentes, 75% finos e no máximo um simples e os finos pagam mais', () => {
  const preco = (id: string) => [...RECEITAS, ...DOS_ANEXOS].find((r) => r.id === id)!, ids = new Set<string>()
  let finas = 0, simples = 0
  for (let k = 0; k < 4000; k++) for (const [i, e] of novasEncomendas(28).entries()) {
    const r = preco(e.id)
    if (!i) simples = 0
    if (!ehFino(r)) expect(++simples).toBe(1)
    expect(e.n > 0 && e.n <= MAX_BALCAO).toBe(true)
    expect(e.paga / (e.n * r.preco)).toBeGreaterThan(ehFino(r) ? 2.4 : 1.4)
    ids.add(e.id)
    if (ehFino(r)) finas++
  }
  expect(finas / 12000).toBeCloseTo(0.75, 1)
  expect(ids.has('vinho') || ids.has('peixe') || ids.has('maca') || ids.has('maca-crua')).toBe(false) // sem o prédio, ninguém pede
  expect(Array.from({ length: 100 }, () => novasEncomendas(32, ['peixe', 'vinho'])).flat().some((e) => e.id === 'vinho')).toBe(true)
  const quadro = novasEncomendas(29)
  expect([quadro.length, new Set(quadro.map((e) => e.id)).size]).toEqual([3, 3])
})
test('chapéus: todos têm preço, e o gorro cabe no bolso de quem chega ao Natal', () => {
  expect(CHAPEUS.every((c) => c.preco > 0)).toBe(true)
  expect(CHAPEUS.find((c) => c.id === 'natal')!.preco).toBeLessThanOrEqual(100)
})
test('materiais: o primeiro é o original e os nomes não se repetem', () => {
  for (const l of [PISOS, PAREDES, MADEIRAS]) expect([l[0].cores, new Set(l.map((m) => m.nome)).size]).toEqual([{}, 8])
  for (const l of [PISOS, PAREDES, MADEIRAS]) expect(l.every((m) => m.preco > 0)).toBe(true)
})
test('políticas: cada proibição traz algo no lugar, só para quem ela agrada', () => {
  expect(bonusPolitica([], true, true)).toEqual({ porcoes: 1, gorjeta: 1 })
  expect(bonusPolitica(['goblin', 'elfo'], true, false)).toEqual({ porcoes: 2, gorjeta: 1.5 })
  expect(bonusPolitica(['goblin', 'elfo'], false, false)).toEqual({ porcoes: 1, gorjeta: 1 })
  expect(bonusPolitica(['show'], false, true).gorjeta).toBeGreaterThan(1)
  expect(bonusPolitica(['show'], false, false).gorjeta).toBe(1)
  expect(novidades(FILA_PORTA_DESDE, 20)).toEqual(['fila', 'rede'])
})
test('públicos: goblin libera a mesa antes, kobold enrola, o resto igual', () => {
  expect(tempoMesa('goblin', 10)).toBeLessThan(10)
  expect(tempoMesa('kobold', 10)).toBeGreaterThan(10)
  expect([tempoMesa('elfo', 10), tempoMesa('troll', 10), tempoMesa(undefined, 10)]).toEqual([10, 10, 10])
})
test('implicantes: perto de 1 em 3, sempre os mesmos, e a visita perde 1 ponto', () => {
  const n = Array.from({ length: 300 }, (_, i) => `anao-${i}`).filter(implicante).length
  expect(n).toBeGreaterThan(60)
  expect(n).toBeLessThan(140)
  const daqui = ANOES.filter((a) => !deFora(a)), parte = daqui.filter((a) => implicante(a.id)).length / daqui.length
  expect(parte).toBeGreaterThan(0.25)
  expect(parte).toBeLessThan(0.45)
  const visita = { servido: true, paciencia: 0, sujeira: 0, opcoes: 2, dia: 20 }
  expect(exp(visita) - exp({ ...visita, incomodo: true })).toBe(1)
  expect(exp(visita) - exp({ ...visita, acompanhado: true })).toBe(0.5) // queria ficar sozinho e sentou em mesa
})
test('guarda-roupa: cada roupa de cada freguês é diferente das outras dele', () => {
  for (const a of ANOES) {
    const n = trajesDe(a), vistas = new Set(Array.from({ length: n }, (_, t) => JSON.stringify(vestido(a, 'neutro', t))))
    expect(n, a.nome).toBeGreaterThanOrEqual(20)
    expect(vistas.size, a.nome).toBe(n)
  }
})
test('guarda-roupa: iguais no salão nunca repetem roupa, e só acaba depois de usar todas', () => {
  for (const a of ANOES) {
    const emUso: number[] = []
    for (let k = trajesDe(a); k > 0; k--) emUso.push(trajeLivre(a, emUso)!)
    expect(new Set(emUso).size, a.nome).toBe(trajesDe(a))
    expect(trajeLivre(a, emUso)).toBeUndefined()
  }
})
test('plateia: show melhor deixa mais moedas', () => {
  expect(moedasDoShow(3, 0)).toBeGreaterThan(moedasDoShow(1, 0.99))
})
test('equipe: uma função nova por dia, do 14 ao 20, e sempre com quem contratar', () => {
  expect(Object.values(FUNCAO_DESDE)).toEqual([14, 15, 16, 17, 18, 19, 20])
  const tipos = Object.keys(EMPREGADOS) as TipoEmpregado[]
  for (const [f, dia] of Object.entries(FUNCAO_DESDE) as [Funcao, number][]) {
    expect(tipos.filter((t) => podeContratar(t, f, dia)).length).toBeGreaterThanOrEqual(2)
    expect(tipos.some((t) => podeContratar(t, f, dia - 1))).toBe(false)
  }
})
test('equipe: 8 candidatos por função, as três primeiras abrem com 4 e do 17 ao 20 chega um por dia', () => {
  const tipos = Object.keys(EMPREGADOS) as TipoEmpregado[]
  for (const f of Object.keys(FUNCAO_DESDE) as Funcao[]) expect(tipos.filter((t) => podeContratar(t, f, 20))).toHaveLength(8)
  expect((Object.keys(FUNCAO_DESDE) as Funcao[]).map((f) => tipos.filter((t) => podeContratar(t, f, FUNCAO_DESDE[f])).length)).toEqual([4, 4, 4, 5, 6, 7, 8])
})
test('equipe: as 7 funções cabem em 7 pessoas diferentes', () => {
  const fs = Object.keys(FUNCAO_DESDE) as Funcao[], tipos = Object.keys(EMPREGADOS) as TipoEmpregado[]
  const cabe = (i: number, usados: TipoEmpregado[]): boolean => i === fs.length || tipos.some((t) => !usados.includes(t) && podeContratar(t, fs[i], 20) && cabe(i + 1, [...usados, t]))
  expect(cabe(0, [])).toBe(true)
})
test('salário: sobe com o nível, desconta defeito e cobra efeito bom', () => {
  expect(NIVEL[1].salario < NIVEL[2].salario && NIVEL[2].salario < NIVEL[3].salario).toBe(true)
  expect(salarioDe('goblin', 'coleta')).toBeLessThan(salarioDe('bom', 'estoque'))
  expect(salarioDe('goblin', 'cozinha')).toBe(NIVEL[1].salario) // cozinhando não tem o que roubar
  expect(salarioDe('kobold', 'limpeza')).toBeLessThan(salarioDe('bom', 'limpeza'))
  expect(salarioDe('troll', 'seguranca')).toBeGreaterThan(NIVEL[3].salario)
  expect([1, 2, 3].map((n) => chanceFlagra(n as 1 | 2 | 3))).toEqual([0.5, 0.8, 1])
  expect(goblinFlagrado(true, [1], () => 0.99)).toBe(true) // o pote está sempre guardado
  expect(goblinFlagrado(false, [1], () => 0.99)).toBe(false)
  expect(goblinFlagrado(true, [])).toBe(false)
})
test('fazenda: 6 terrenos em 3 linhas e 2 colunas, 3 de plantação podre e 3 de cacareco, com corredores entre eles', () => {
  const ANTIGOS = PLOTS.filter((k) => plotDesde(k) === 18)
  expect(ANTIGOS).toHaveLength(6)
  for (const k of ANTIGOS) {
    const [x0, y0, x1, y1] = caixaArea(k)
    expect(areaEm((x0 + x1) / 2, (y0 + y1) / 2)).toBe(k)
    expect(areaEm(x0 - 4, (y0 + y1) / 2)).toBe(-1) // corredor à esquerda de cada um
    expect(x0).toBeGreaterThanOrEqual(480)
    expect(x1).toBeLessThanOrEqual(640)
  }
  expect(new Set(ANTIGOS.map((k) => caixaArea(k)[0])).size).toBe(2)
  expect(new Set(ANTIGOS.map((k) => caixaArea(k)[1])).size).toBe(3)
  expect([caixaArea(ANTIGOS[0])[1], caixaArea(ANTIGOS[5])[3]]).toEqual([-24, 232]) // a taverna (0 a 208) + um quarto do espaço acima e abaixo
  expect(ANTIGOS.filter((k) => abandonado(k) === 'podre')).toHaveLength(3)
  expect(ANTIGOS.filter((k) => abandonado(k) === 'cacareco')).toHaveLength(3)
})
test('dia 22: mais uma linha em cima, uma embaixo e duas colunas à direita, sem encostar nos outros', () => {
  const novos = PLOTS.filter((k) => plotDesde(k) === 22)
  expect(novos).toHaveLength(14)
  expect(new Set(PLOTS.map((k) => caixaArea(k).join())).size).toBe(35) // grade de 5 por 7, nenhum repetido
  expect(caixaArea(28)).toEqual([712, 240, 776, 320])
  expect(novos.slice(0, 4).map(caixaArea)).toEqual([[496, -112, 560, -32], [568, -112, 632, -32], [496, 240, 560, 320], [568, 240, 632, 320]])
  for (const k of novos) { const [x0, y0, x1, y1] = caixaArea(k); expect(areaEm((x0 + x1) / 2, (y0 + y1) / 2)).toBe(k) }
  const linhas = PLOTS.filter((k) => plotDesde(k) === LINHAS_DESDE)
  expect(linhas.map((k) => caixaArea(k)[1])).toEqual([-200, -200, -200, -200, 328, 328, 328, 328, -200, -112, -24, 64, 152, 240, 328]) // uma em cima de tudo, uma embaixo e uma coluna à direita
  expect(new Set(linhas.slice(8).map((k) => caixaArea(k)[0]))).toEqual(new Set([784]))
  for (const k of linhas) { const [x0, y0, x1, y1] = caixaArea(k); expect(areaEm((x0 + x1) / 2, (y0 + y1) / 2)).toBe(k) }
  expect(novidades(LINHAS_DESDE, 20)).toEqual(['linhas'])
  expect(novidades(22, 20)).toContain('maisPlots')
  expect(novidades(23, 20)).toEqual(['estrada', 'canto'])
})
test('braseiro: na neve só vale pelos assentos em volta; a lareira vale por todos', () => {
  const perto = { tipo: 'cadeira', x: 20, y: 0 }, longe = { tipo: 'cadeira', x: 300, y: 0 }, fogo = { tipo: 'decor', k: 'braseiro', x: 0, y: 0 }
  expect(demoraNaNeve([])).toBeCloseTo(3)
  expect(demoraNaNeve([perto, longe])).toBeCloseTo(3)
  expect(demoraNaNeve([perto, longe, fogo])).toBeCloseTo(1.5) // metade aquecida
  expect(demoraNaNeve([perto, longe, fogo, fogo])).toBeCloseTo(1.5) // dois no mesmo canto não somam
  expect(demoraNaNeve([perto, fogo])).toBeCloseTo(1)
  expect(demoraNaNeve([perto, longe, { tipo: 'lareira', x: 0, y: 0 }])).toBe(1)
})
test('festas: Natal no 25 e a cada 75 dias, Dia do Fogo nos múltiplos de 10, cada uma só com decoração e comida', () => {
  expect([20, 24, 25, 26, 30, 35, 40].map((d) => feriado(d)?.id)).toEqual([undefined, undefined, 'natal', undefined, 'fogo', undefined, 'fogo'])
  expect([24, 25, 26, 30, 31].map((d) => proximosFeriados(d).map((f) => f.dia))).toEqual([[25, 30], [25, 30], [30, 100], [30, 100], [40, 100]])
  expect([99, 100, 101, 175].map((d) => feriado(d)?.id)).toEqual([undefined, 'natal', undefined, 'natal']) // a cada 75 dias; no dia 100 o Natal vence o Dia do Fogo
  expect(proximosFeriados(95).map((f) => f.dia)).toEqual([100, 110])
  const p = (k: string, n: number) => Array.from({ length: n }, () => ({ tipo: 'decor', k })), natal = feriado(25)!
  const tudo = [...p('arvore-natal', 2), ...p('presente', 1), ...p('boneco-neve', 2)]
  expect(cumpre(natal, tudo, ['nozes'], 'natal')).toBe(true)
  expect(cumpre(natal, tudo, ['nozes'], 'viking')).toBe(false) // sem o gorro não vale
  expect(cumpre(natal, tudo, ['cerveja'], 'natal')).toBe(false)
  expect(cumpre(natal, tudo.slice(1), ['nozes'], 'natal')).toBe(false)
  expect(cumpre(natal, tudo.slice(0, -1), ['nozes'], 'natal')).toBe(false)
  for (const f of [natal, feriado(30)!, ...FESTAS]) expect(!f.chapeu || CHAPEUS.some((c) => c.id === f.chapeu)).toBe(true)
  for (const f of [natal, feriado(30)!, ...FESTAS]) { // tudo o que se pede existe e se compra
    expect(f.decor.flatMap((d) => d.ks).every((k) => DECOR.some((d) => d.k === k))).toBe(true)
    expect(f.comidas.length).toBeGreaterThanOrEqual(f.n)
    expect(f.comidas.every((c) => RECEITAS.some((r) => r.id === c && r.dia <= FESTAS_DESDE))).toBe(true)
  }
  expect([podeFestejar(26, 0), podeFestejar(28, 26), podeFestejar(29, 26), podeFestejar(30, 0)]).toEqual([true, false, true, false])
  expect(historicoFestas(25, [])).toEqual([])
  expect(historicoFestas(32, [[25, 'natal'], [27, 'aniversario']]).map((f) => [f.dia, f.festa.id, f.feita])).toEqual([[30, 'fogo', false], [27, 'aniversario', true], [25, 'natal', true]])
  expect(historicoFestas(200, []).map((f) => f.dia)).toEqual([190, 180, 175, 170, 160, 150, 140, 130, 100, 25]) // o Natal não sai da lista
  expect([ritmoFesta(true, 25), ritmoFesta(false, 25), ritmoFesta(false, 26)]).toEqual([0.5, 2, 1])
  expect([bonusFesta(), bonusFesta('fogo'), bonusFesta('aniversario'), bonusFesta(feriado(25)!.id)]).toEqual([1, 1.5, 1.5, 2])
})
test('terreno: cada um comprado encarece o próximo em 150g', () => {
  expect([0, 1, 5].map((n) => precoPlot('horta', n))).toEqual([300, 450, 1050])
  expect(precoPlot('palco', 0)).toBeGreaterThan(precoPlot('patio', 0))
})
test('horta: plantar, regar, esperar e colher, nessa ordem', () => {
  expect(proximaAcao({ uso: 'horta' })).toBe('escolher')
  expect(proximaAcao({ uso: 'horta', cultura: 'torta', fase: 'plantar' })).toBe('plantar')
  expect(proximaAcao({ uso: 'horta', cultura: 'torta', fase: 'seca' })).toBe('regar')
  expect(proximaAcao({ uso: 'horta', cultura: 'torta', fase: 'crescendo', t: CRESCE - 1 })).toBe('esperar')
  expect(proximaAcao({ uso: 'horta', cultura: 'torta', fase: 'crescendo', t: CRESCE })).toBe('colher')
  for (const c of CULTURAS.filter((c) => !c.da)) expect(RECEITAS.some((r) => r.id === c.id)).toBe(true)
})
test('briga: do dia 17, com 6 ou mais na casa e no máximo 2 por dia', () => {
  expect(podeBrigar(16, 20, 0)).toBe(false)
  expect(podeBrigar(17, 5, 0)).toBe(false)
  expect(podeBrigar(17, 6, 1)).toBe(true)
  expect(podeBrigar(17, 20, 2)).toBe(false)
})
test('briga não separada tira 1 ponto de quem estava no salão', () => {
  const ok = { servido: true, paciencia: 0, sujeira: 0, opcoes: 1, dia: 17 }
  expect([0, 1, 2, 9].map((brigas) => exp({ ...ok, brigas }))).toEqual([3.5, 2.5, 1.5, 0])
})
test('conserto custa metade do preço pago', () => {
  expect([120, 20, 15, 1].map(precoConserto)).toEqual([60, 10, 8, 1])
})
test('só quem bebeu álcool dorme na mesa, do dia 18 em diante', () => {
  const r = (id: string) => RECEITAS.find((x) => x.id === id)!
  expect(dormeAoBeber(r('cerveja'), 18, 0.1)).toBe(true)
  expect(dormeAoBeber(r('cerveja'), 18, 0.2)).toBe(false)
  expect(dormeAoBeber(r('cerveja'), 17, 0)).toBe(false)
  expect(dormeAoBeber(r('suco'), 18, 0)).toBe(false)
  expect(dormeAoBeber(r('torta'), 18, 0)).toBe(false)
})
test('a casa fica com 20% das apostas', () => {
  expect(lucroAposta([5, 5])).toBe(2)
  expect(lucroAposta([15, 15])).toBe(6)
})
test('só dia com nota abaixo de 1 tira fama, só 1%, e nunca abaixo do mínimo', () => {
  expect([5, 2, 1.9, 1.5, 1.4, 1, 0.9, 0].map((n) => perdaFama(n, 90))).toEqual([0, 0, 0, 0, 0, 0, 1, 1])
  expect([FAMA_MINIMA + 1, FAMA_MINIMA].map((f) => perdaFama(0, f))).toEqual([1, 0])
})
test('acontecimentos tiram fama até o máximo do dia e nunca abaixo do mínimo', () => {
  expect(quedaFama(1, 0, 90)).toBe(1)
  expect(quedaFama(1, QUEDA_MAX, 90)).toBe(0)
  expect(quedaFama(1, 0, FAMA_MINIMA)).toBe(0)
  expect(quedaFama(0, 0, 90)).toBe(0)
})
test('um dia bom devolve mais fama do que um dia tira, um dia ruim não devolve', () => {
  expect(voltaFama(3)).toBeGreaterThan(QUEDA_MAX)
  expect(voltaFama(4.5)).toBeGreaterThan(QUEDA_MAX)
  expect([voltaFama(2.5), voltaFama(null), voltaFama(1.9)]).toEqual([3, 3, 0])
})
test('salão em grade 3x3: começa com o 2x2 de cima à esquerda, o resto custa', () => {
  expect(areaEm(180, 40)).toBe(0)
  expect(areaEm(460, 40)).toBe(2)
  expect(areaEm(180, 190)).toBe(6)
  expect(areaEm(460, 190)).toBe(8)
  expect(areaEm(100, 100)).toBe(-1)
  for (let k = 0; k < 9; k++) {
    const [x0, y0, x1, y1] = caixaArea(k)
    expect(areaEm((x0 + x1) / 2, (y0 + y1) / 2)).toBe(k)
  }
})
test('experiência: lugar limpo é 1, cada sujeira tira um quarto, mínimo 0,25', () => {
  expect(experiencia(0)).toBe(1)
  expect(experiencia(1)).toBe(0.75)
  expect(experiencia(10)).toBe(0.25)
})

test('esperar reduz a gorjeta, mantendo o mínimo', () => {
  const cliente = { ...refeicao, preco: 10, fama: 75 }
  expect(gorjeta({ ...cliente, espera: 10 })).toBeLessThan(gorjeta(cliente))
  expect(gorjeta({ ...cliente, espera: 20 })).toBe(1)
})

test('mesas lado a lado formam grupos transitivos e diagonais ficam separadas', () => {
  const mesas = [{ id: 1, x: 100, y: 100 }, { id: 2, x: 116, y: 100 }, { id: 3, x: 116, y: 116 }, { id: 4, x: 132, y: 132 }]
  expect(mesasConectadas(mesas, 1).sort()).toEqual([1, 2, 3])
  expect(mesasConectadas(mesas, 4)).toEqual([4])
})
test('classifica público: álcool de um lado, comida e bebida sem álcool do outro', () => {
  expect(publicoDaReceita(RECEITAS.find((r) => r.id === 'cerveja')!)).toBe('alcool')
  expect(publicoDaReceita(RECEITAS.find((r) => r.id === 'suco')!)).toBe('food') // bebida sem álcool fica com a comida
  expect(publicoDaReceita(RECEITAS.find((r) => r.id === 'maca-crua')!)).toBe('food')
})

test('compartilhar mesa com outro público reduz gorjeta a partir do dia 5', () => {
  const cliente = { ...refeicao, preco: 10, fama: 75 }
  expect(gorjeta({ ...cliente, dia: 4, publicoMisturado: true })).toBe(gorjeta(cliente))
  expect(gorjeta({ ...cliente, dia: 5, publicoMisturado: true })).toBeLessThan(gorjeta({ ...cliente, dia: 5 }))
})
test('experiência: 0 sem servir, 3 limpo, +1 com 2 favoritos e +1,5 com 3 no dia 9, cada sujeira que ficou tira 0,25 (até 1)', () => {
  const ok = { servido: true, paciencia: 0.4, sujeira: 0, opcoes: 1, dia: 5 }
  expect(exp({ ...ok, servido: false })).toBe(0)
  expect(exp(ok)).toBe(3)
  expect(exp({ ...ok, opcoes: 2 })).toBe(3)
  expect(exp({ ...ok, opcoes: 2, dia: 9 })).toBe(4)
  expect(exp({ ...ok, opcoes: 3, dia: 9 })).toBe(4.5)
  expect([1, 2, 4, 9].map((sujeira) => exp({ ...ok, sujeira }))).toEqual([2.75, 2.5, 2, 2])
})
test('cardápio variado: 5, 9 e 12 opções nos balcões somam 0,5, 1 e 1,5, em qualquer dia', () => {
  const ok = { servido: true, paciencia: 0.4, sujeira: 0, opcoes: 0, dia: 1 }
  expect([0, 4, 5, 8, 9, 11, 12, 20].map((variedade) => exp({ ...ok, variedade }))).toEqual([3, 3, 3.5, 3.5, 4, 4, 4.5, 4.5])
  expect(exp({ ...ok, servido: false, variedade: 12 })).toBe(0)
})
test('bom show no salão soma 0,5, mas só para quem comeu, e a nota nunca passa de 5', () => {
  const ok = { servido: true, paciencia: 0.4, sujeira: 0, opcoes: 1, dia: 16, show: true }
  expect(exp(ok)).toBe(3.5)
  expect(exp({ ...ok, servido: false })).toBe(0)
  expect(exp({ ...ok, paciencia: 0, opcoes: 3, decor: 60 })).toBe(5)
})
test('espera: rápido soma 0,5, até metade da paciência não muda nada, depois tira 0,5, 1 e 1,5', () => {
  const ok = { servido: true, paciencia: 0, sujeira: 0, opcoes: 1, dia: 5 }
  expect([0, 0.24, 0.25, 0.5, 0.6, 0.8, 0.95, 2].map((paciencia) => exp({ ...ok, paciencia }))).toEqual([3.5, 3.5, 3, 3, 2.5, 2, 1.5, 1.5])
  expect(exp({ ...ok, paciencia: 0.6, opcoes: 3, dia: 9 })).toBe(4) // esperar não apaga mais os bônus
  expect(exp({ ...ok, paciencia: 2, sujeira: 9, brigas: 1 })).toBe(0) // nunca abaixo de 0
})
test('áreas trancadas: 50g a primeira, dobrando a cada compra', () => {
  expect([0, 1, 2, 3, 4].map(precoArea)).toEqual([50, 100, 200, 400, 800])
})
test('desistir da fila (dia 11+): 0 com menos de 3 em pé, 40% com 3, sobe 15% por anão, até 90%', () => {
  expect(chanceDesistir(2)).toBe(0)
  expect(chanceDesistir(5, 10)).toBe(0) // só a partir do dia 11
  expect(chanceDesistir(3)).toBeCloseTo(0.4)
  expect(chanceDesistir(4)).toBeCloseTo(0.55)
  expect(chanceDesistir(10)).toBe(0.9)
})
test('grupo sentado junto deixa gorjeta 1,5x', () => {
  const g = { ...refeicao, dia: GRUPOS_DESDE, preco: 10, fama: 75 }
  expect(gorjeta({ ...g, grupo: true })).toBe(Math.round(gorjeta(g) * 1.5))
})
test('mesa comprida: grupo dá 1,5x em cima do bônus de grupo; sozinho não muda nada', () => {
  const g = { ...refeicao, dia: LONGA_DESDE, preco: 40, fama: 75 }
  expect(gorjeta({ ...g, grupo: true, longa: true })).toBe(Math.round(gorjeta(g) * 1.5 * 1.5))
  expect(gorjeta({ ...g, longa: true })).toBe(gorjeta(g))
})
test('mesa comprida: 6 lugares, e se liga a uma mesa encostada em qualquer ponta', () => {
  const m = { k: 'longa', x: 100, y: 100 }, em = (x: number, y: number) => Number.isFinite(encosta(m, { x, y }))
  expect([em(78, 104), em(122, 104), em(92, 90), em(108, 90), em(92, 118), em(108, 118), em(100, 118)]).toEqual(Array(7).fill(true))
  expect([em(70, 104), em(130, 104), em(100, 104), em(78, 118)]).toEqual([false, false, false, false])
  const nos = (x: number) => [...tampos(m).map(([a, b], n) => ({ id: n, x: a, y: b })), { id: 9, x, y: 100 }]
  expect(mesasConectadas(nos(124), 0).sort()).toEqual([0, 1, 9])
  expect(mesasConectadas(nos(76), 1).sort()).toEqual([0, 1, 9])
  expect(mesasConectadas(nos(140), 0).sort()).toEqual([0, 1])
})
test('canto de bar: senta na frente e do lado de fora, que troca de lado quando virado', () => {
  const em = (espelho: boolean, x: number, y: number) => Number.isFinite(encosta({ k: 'canto', x: 100, y: 100, espelho }, { x, y }))
  expect([em(false, 100, 118), em(false, 114, 96), em(false, 114, 84), em(false, 86, 96), em(false, 100, 90)]).toEqual([true, true, true, false, false])
  expect([em(true, 100, 118), em(true, 86, 96), em(true, 86, 84), em(true, 114, 96)]).toEqual([true, true, true, false])
  expect(Number.isFinite(encosta({ k: 'bar', x: 100, y: 100 }, { x: 114, y: 96 }))).toBe(false)
})
test('móveis novos abrem depois do problema que resolvem', () => {
  expect(LONGA_DESDE).toBeGreaterThan(GRUPOS_DESDE)
  expect(REDE_DESDE).toBeGreaterThan(SONO_DESDE)
  expect(DARDOS_DESDE).toBeGreaterThan(FILA_DESDE)
  expect(LEITURA_DESDE).toBeGreaterThan(SOZINHO_DESDE)
  expect(CANTO_DESDE).toBeGreaterThan(SOZINHO_DESDE)
})
test('alvo de dardos: dois jogadores lado a lado na frente, sem se sobrepor nem encostar no alvo', () => {
  const [a, b] = lugaresDardos({ x: 100, y: 60 })
  expect([a, b]).toEqual([[91, 84], [109, 84]])
  expect(b[0] - a[0]).toBeGreaterThanOrEqual(16)
  expect(a[1] - 60).toBeGreaterThan(12)
})
test('caminho reto: anda em L (só horizontal e vertical, uma curva só)', () => {
  const pts = caminhoReto(() => true, 10, 10, [4, 4], [60, 52])
  const todos = [[4, 4], ...pts]
  let curvas = 0
  for (let i = 1; i < todos.length; i++) {
    const [x0, y0] = todos[i - 1], [x1, y1] = todos[i]
    if (i > 1) expect(x0 === x1 || y0 === y1).toBe(true) // sem diagonal (o primeiro passo só centraliza na célula)
    if (i > 2) { const [xa, ya] = todos[i - 2]; if ((xa === x0) !== (x0 === x1) || (ya === y0) !== (y0 === y1)) curvas++ }
  }
  expect(curvas).toBeLessThanOrEqual(2)
})

test('lotação na porta: só do dia 10, quando a gente passa das cadeiras mais uma fila curta', () => {
  expect(lotado(20, 4, LOTACAO_DESDE - 1)).toBe(false)
  expect(lotado(6, 4, LOTACAO_DESDE)).toBe(false)
  expect(lotado(7, 4, LOTACAO_DESDE)).toBe(true)
})

test('caminho sem saída devolve só o destino: quem chama precisa tratar, senão o anão atravessa parede', () => {
  const livre = (cx: number, cy: number) => !(cx === 2 || cy === 2) // parede em cruz isolando o canto de cima
  const r = caminho(livre, 6, 6, [4, 4], [36, 36])
  expect(r).toEqual([[36, 36]])
})

test('diversão: mais graça, mais chance de comprar de novo; nunca passa de 3 compras e a gorjeta cresce a cada rodada', () => {
  expect(chanceRepetir(0, 0)).toBe(0)
  expect(chanceRepetir(9, 0)).toBeGreaterThan(chanceRepetir(3, 0))
  expect(chanceRepetir(9, 1)).toBeLessThan(chanceRepetir(9, 0))
  expect(chanceRepetir(9, 2)).toBe(0)
  expect(chanceRepetir(100, 0)).toBeLessThanOrEqual(0.6)
  expect(gorjetaRodada(4, 0)).toBe(4)
  expect(gorjetaRodada(4, 1)).toBe(6)
  expect(gorjetaRodada(4, 2)).toBe(8)
})

test('decoração: melhora a visita (com teto) e conta como graça para comprar de novo', () => {
  const ok = { servido: true, paciencia: 0.4, sujeira: 0, opcoes: 0, dia: 15 }
  expect(exp({ ...ok, dia: 14, decor: 40 })).toBe(3) // antes do dia 15 a decoração só dá fama
  expect([0, 9, 10, 25, 40, 60, 200].map((decor) => exp({ ...ok, decor }))).toEqual([3, 3, 3.25, 3.5, 4, 4.5, 4.5])
  expect(exp({ ...ok, paciencia: 0.95, decor: 40 })).toBe(2.5) // a decoração compensa parte da espera
  expect(gracaDecor(0)).toBe(0)
  expect(gracaDecor(1000)).toBe(3)
  expect(chanceRepetir(gracaDecor(30), 0)).toBeGreaterThan(0)
})

test('rota impossível (vazia com destino) ainda conta como andando, para o anão tentar de novo e o dia poder fechar', () => {
  expect(andando([])).toBe(false)
  expect(andando([[1, 2]])).toBe(true)
  expect(andando(Object.assign([] as [number, number][], { ate: [40, 40] as [number, number] }))).toBe(true)
})

test('pratos da fornalha vendem: todo freguês aceita os seus favoritos e qualquer prato da fornalha', () => {
  const fornalha = RECEITAS.filter((r) => r.fornalha)
  expect(fornalha.length).toBeGreaterThan(0)
  for (const fav of Object.values(gostos(['a', 'b', 'c', 'd']))) {
    const ok = pratosDe(fav)
    for (const r of fornalha) expect(ok).toContain(r)
    for (const id of fav) expect(ok.map((r) => r.id)).toContain(id)
    expect(ok.filter((r) => !r.fornalha && !r.todos && !DOS_ANEXOS.includes(r)).length).toBe(fav.length) // os favoritos comuns não mudam
  }
})

test('fila do Henridu: o mais perto primeiro, mas briga e depois preparo passam na frente', () => {
  const fila = [{ tipo: 'mesa', n: 90 }, { tipo: 'mancha', n: 10 }, { tipo: 'alquimia', n: 80 }, { tipo: 'pegada', n: 40 }, { tipo: 'alquimia', n: 60 }, { tipo: 'briga', n: 99 }]
  const ordem = Array.from({ length: 7 }, () => proximaTarefa(fila, (t) => t.n)?.n)
  expect(ordem).toEqual([99, 60, 80, 10, 40, 90, undefined])
})

test('guia de mesa: a nova repete o vão das outras, e mostra o vizinho até 10 tiles', () => {
  expect(espacos(272, [200, 248])).toEqual([{ vizinho: 248, igual: { par: [248, 200], alvo: 296 } }]) // vão de 2 tiles: 48 px entre os meios
  expect(espacos(152, [200, 248])).toEqual([{ vizinho: 200, igual: { par: [200, 248], alvo: 152 } }])
  expect(espacos(248 + 176, [200, 248])[0].igual?.alvo).toBe(296) // a 10 tiles ainda mostra
  expect(espacos(248 + 180, [200, 248])).toEqual([])
  expect(espacos(400, [200, 216, 264, 280])[0].igual).toEqual({ par: [264, 216], alvo: 328 }) // duas duplas encostadas: vale o vão entre elas
  expect(espacos(250, [200, 300])).toEqual([{ vizinho: 200, igual: undefined }, { vizinho: 300, igual: undefined }]) // no meio de duas: só mede
})
test('recordes: nenhum diminui numa taverna nova, conquista não se perde nem repete, e nota só vale com 10 avaliações', () => {
  const d = (dia: number, o: object) => ({ dia, vendas: 0, gorjetas: 0, custos: 0, salarios: 0, lucro: 0, servidos: 0, bravos: 0, vips: 0, nota: null, fama: 20, ...o })
  const velha: Fatos = { dia: 9, servidos: 120, fama: 40, areas: 4, equipe: {}, historico: [d(1, { nota: 5, avaliados: 2, servidos: 2, bravos: 1 }), d(8, { vendas: 450, gorjetas: 60, servidos: 30, nota: 3.8, avaliados: 30 })] }
  const r = juntaRecordes(SEM_RECORDES, velha)
  expect(r).toEqual({ dia: 9, ganho: 510, nota: 3.8, cheio: 30, servidos: 120, conquistas: ['primeiro', 'semana', 'cem', 'ouro', 'feliz'] })
  expect(juntaRecordes(r, { dia: 1, servidos: 0, fama: 20, areas: 4, equipe: {}, historico: [] })).toEqual(r)
  const tudo: Fatos = { dia: 40, servidos: 5000, fama: 100, areas: 9, equipe: { limpeza: ['a'], coleta: ['a'], estoque: ['a'], cozinha: ['a'], fazenda: ['a'], seguranca: ['a'], conserto: ['a'] }, historico: [d(39, { vendas: 6000, servidos: 120, vips: 10, nota: 4, avaliados: 120 })] }
  expect(juntaRecordes(r, tudo).conquistas).toHaveLength(CONQUISTAS.length) // todas são possíveis
})
test('modo avançado: só público e problemas chegam com os dias, e as encomendas do dia 1 já pedem pratos finos', () => {
  const chegam = Array.from({ length: 60 }, (_, k) => novidades(k + 1, 20).filter((n) => CHEGA_COM_O_DIA.includes(n))).flat()
  expect(chegam).toEqual(['grupos', 'grupos3', 'neve', 'grupos4', 'brigas', 'dorminhocos', 'forasteiros', 'fila'])
  const pedidos = Array.from({ length: 100 }, () => novasEncomendas(Infinity)).flat()
  expect(pedidos.some((e) => e.id === 'assado')).toBe(true)
})
test('luz do menu: a hora real cabe no relógio do jogo, e de madrugada é noite', () => {
  expect([0, 5.9, 6, 7, 12.5, 19, 23.5].map(horaReal)).toEqual([22, 22, 8, 8, 12.5, 19, 22])
})
test('nota da taverna: os últimos 7 dias pesam 60%, a média de todas as visitas os outros 40%', () => {
  const d = (dia: number, nota: number | null, avaliados?: number) => ({ dia, vendas: 0, gorjetas: 0, custos: 0, salarios: 0, lucro: 0, servidos: 10, bravos: 5, vips: 0, nota, avaliados, fama: 20 })
  const nada = { soma: 0, n: 0 }
  expect(notaDaTaverna(nada, [], 1, nada)).toBeUndefined()
  expect(notaDaTaverna({ soma: 8, n: 2 }, [], 1, { soma: 8, n: 2 })).toBe(4) // primeiro dia: só hoje
  expect(notaDaTaverna({ soma: 200, n: 100 }, [d(3, 0, 50), d(4, 4, 10)], 10, nada)).toBeCloseTo(0.6 * 4 + 0.4 * 2) // o dia 3 já saiu da semana, o 4 é o último que conta
  expect(notaDaTaverna({ soma: 200, n: 100 }, [d(9, 5, 30), d(10, 1, 30)], 10, { soma: 10, n: 10 })).toBeCloseTo(0.6 * (160 / 40) + 0.4 * 2) // pesa por visita, e o próprio dia já fechado não conta duas vezes
  expect(notaDaTaverna({ soma: 200, n: 100 }, [d(8, 5), d(9, null)], 10, nada)).toBeCloseTo(0.6 * 5 + 0.4 * 2) // save antigo e dia sem visita
})

test('nomes e travas cabem numa linha: nome longo vira primeiro nome e inicial, a trava guarda o número do dia', () => {
  expect(nomeCurto('Grikk Quickfingers')).toBe('Grikk Q.')
  expect(nomeCurto('Torvik Deepstone')).toBe('Torvik D.')
  expect(nomeCurto('Tikki the Kobold')).toBe('Tikki')
  expect(nomeCurto('Elena Penny')).toBe('Elena Penny')
  expect(nomeCurto('The Ant Master')).toBe('The Ant Master')
  expect(travaDia(15)).toBe('From day 15')
})

test('fim do dia anuncia cada novidade do dia seguinte, e dia sem novidade fica vazio', () => {
  expect(novidades(10, 20)).toEqual(['areas'])
  expect(novidades(12, 20)).toEqual(['grupos', 'banco'])
  expect(novidades(14, 20)).toEqual(['grupos3', 'equipe', 'neve', 'lareira'])
  expect(novidades(15, 20)).toEqual(['decor', 'coleta', 'leitura', 'conjunto'])
  expect(novidades(16, 20)).toEqual(['grupos4', 'palcos', 'estoque'])
  expect([17, 18, 19].map((d) => novidades(d, 20))).toEqual([['brigas', 'cozinheiro', 'longa'], ['dorminhocos', 'fazenda', 'fazendeiro'], ['apostas', 'seguranca', 'cervejaria', 'deposito']])
  expect(novidades(20, 20)).toEqual(['conserto', 'politicas', 'forasteiros'])
  expect(novidades(TAPETE_DESDE, 20)).toEqual(['tapete'])
  expect(TAPETE_DESDE).toBeGreaterThan(CHUVA_DESDE) // primeiro a chuva, depois o que segura a lama
  expect(novidades(9, 20)).toEqual(['pote'])
})
test('pote de gorjetas: o mais perto que alcança o assento e ainda não encheu', () => {
  const a = { x: 0, y: 0, tem: 0 }, b = { x: 50, y: 0, tem: 0 }, tem = (p: { tem: number }) => p.tem
  expect(poteDe({ x: 10, y: 0 }, [b, a], tem)).toBe(a)
  expect(poteDe({ x: 10, y: 0 }, [b, { ...a, tem: POTE_MAX }], tem)).toBe(b)
  expect(poteDe({ x: 0, y: POTE_ALCANCE + 1 }, [a, b], tem)).toBeUndefined()
  expect(poteDe({ x: -POTE_ALCANCE, y: POTE_ALCANCE }, [a], tem)).toBe(a) // quadrado: o canto também conta
})

test('balões pela nota: coração só para a melhor visita, joinha para boa, mais ou menos e não gostou abaixo', () => {
  expect(emoteDaNota(4.5)).toBe('amor')
  expect(emoteDaNota(4)).toBe('amor')
  expect(emoteDaNota(3)).toBe('joinha')
  expect(emoteDaNota(2)).toBe('meh')
  expect(emoteDaNota(1)).toBe('ruim')
  expect(emoteDaNota(0)).toBe('ruim')
  const ok = { servido: true, paciencia: 0, sujeira: 0, opcoes: 0, dia: 15, decor: 0 }
  expect(emoteDaNota(exp(ok))).toBe('joinha') // visita limpa e sem espera: gostou
  expect(emoteDaNota(exp({ ...ok, decor: 40 }))).toBe('amor') // com decoração: amou
  expect(emoteDaNota(exp({ ...ok, paciencia: 0.6 }))).toBe('meh') // esperou: mais ou menos
})

test('balão de espera: nada até perto do limite, ampulheta no fim da paciência', () => {
  expect(emoteDaEspera(5, 20)).toBeUndefined()
  expect(emoteDaEspera(11, 20)).toBeUndefined()
  expect(emoteDaEspera(16, 20)).toBe('espera')
})

test('fim do dia nunca trava: espera os últimos, depois manda embora, depois esvazia', () => {
  expect(fechamento(DIA - 1)).toBe(0)
  expect(fechamento(DIA)).toBe(1)
  expect(fechamento(DIA + FECHA_FORCADO - 0.1)).toBe(1)
  expect(fechamento(DIA + FECHA_FORCADO)).toBe(2)
  expect(fechamento(DIA + 2 * FECHA_FORCADO)).toBe(3)
  expect(fechamento(DIA * 10)).toBe(3)
})

test('câmera pela borda: só nas pontas do canvas, para a esquerda ou a direita', () => {
  expect(bordaCamera(0.01)).toBe(-1)
  expect(bordaCamera(0.5)).toBe(0)
  expect(bordaCamera(0.06)).toBe(0)
  expect(bordaCamera(0.99)).toBe(1)
})

test('conta do dia: ganho (vendas + gorjetas) menos custos (comida + salários) dá o lucro, que pode ser negativo', () => {
  expect(contaDoDia({ vendas: 346, gorjetas: 107, custos: 120, salarios: 35 })).toEqual({ ganho: 453, custo: 155, lucro: 298 })
  expect(contaDoDia({ vendas: 10, gorjetas: 0, custos: 50, salarios: 25 }).lucro).toBe(-65)
})

test('ajudante só fica em chão liberado: corpo inteiro fora das áreas trancadas', () => {
  const abertas = [...AREAS_INICIAIS] // 0, 1, 3, 4: a coluna da direita (x >= 368) está trancada
  expect(corpoLivre(300, 60, abertas)).toBe(true)
  expect(corpoLivre(400, 60, abertas)).toBe(false) // dentro da área trancada
  expect(corpoLivre(364, 60, abertas)).toBe(false) // pé no aberto, mas o corpo entra na trancada
  expect(corpoLivre(100, 60, abertas)).toBe(true) // rua
  expect(corpoLivre(400, 60, [...abertas, 2])).toBe(true) // depois de comprar a área
})

test('grupos crescem: só duplas no dia 12, até 3 no 14, até 4 no 16', () => {
  expect([12, 13, 14, 15, 16, 30].map(maxGrupo)).toEqual([2, 2, 3, 3, 4, 4])
  expect([tamanhoGrupo(12, 0, 0.9), tamanhoGrupo(16, 0.5, 0.9), tamanhoGrupo(14, 0, 0.9), tamanhoGrupo(16, 0, 0), tamanhoGrupo(16, 0, 0.9)]).toEqual([2, 2, 3, 3, 4])
})

test('câmera na vertical: travada até o dia 9, 5 tiles para cada lado do dia 10', () => {
  expect(limitesCameraY(9, 14)).toEqual([14, 14])
  expect(limitesCameraY(17, 14)).toEqual([-66, 94])
  expect(limitesCameraY(18, 14)).toEqual([-146, 174])
})

test('destino em área trancada ou na parede vira o ponto liberado mais perto', () => {
  const abertas = [...AREAS_INICIAIS]
  expect(pisavel([300, 60], abertas)).toEqual([300, 60]) // já liberado: não mexe
  for (const p of [[440, 60], [300, 170], [500, 300], [300, 196]] as [number, number][]) expect(abertas).toContain(areaEm(...pisavel(p, abertas)))
  expect(pisavel([372, 60], abertas)).toEqual([364, 60]) // só até a borda
})

test('finanças: soma os dias fechados, acha o dia de maior lucro e faz a média só das notas que existem', () => {
  const d = (dia: number, lucro: number, nota: number | null) => ({ dia, vendas: 100, gorjetas: 20, custos: 30, salarios: 10, lucro, servidos: 10, bravos: 2, vips: 0, nota, fama: 20 })
  const t = totaisHistorico([d(1, 80, 3), d(2, -5, null), d(3, 120, 4)])
  expect(t.ganho).toBe(360)
  expect(t.custo).toBe(120)
  expect(t.lucro).toBe(195)
  expect(t.gorjetas).toBe(60)
  expect(t.servidos).toBe(30)
  expect(t.bravos).toBe(6)
  expect(t.melhor?.dia).toBe(3)
  expect(t.nota).toBe(3.5)
  expect(totaisHistorico([]).melhor).toBeUndefined()
  const pago = (lucro: number, salarios: number) => ({ ...d(1, lucro, 3), salarios })
  expect(pesoDaEquipe([pago(999, 0), ...Array(6).fill(pago(60, 40)), pago(90, 10)], 25)).toEqual({ antes: 100, lucro: 75, parte: 0.25 }) // só os últimos 7 dias, e com a equipe de hoje, não a que foi paga
  expect([pesoDaEquipe([], 25), pesoDaEquipe([pago(-50, 10)], 25)].map((p) => p.parte)).toEqual([undefined, undefined])
})

test('engarrafamento: parado e equipe não seguram ninguém; equipe nunca espera; cliente andando que chegou antes segura', () => {
  const cliente = { equipe: false }, equipe = { equipe: true }
  expect(seguraPasso(cliente, { equipe: false, andando: true, antes: true })).toBe(true)
  expect(seguraPasso(cliente, { equipe: false, andando: true, antes: false })).toBe(false) // os dois de frente não travam
  expect(seguraPasso(cliente, { equipe: false, andando: false, antes: true })).toBe(false) // parado é atravessado
  expect(seguraPasso(cliente, { equipe: true, andando: true, antes: true })).toBe(false) // ajudante não segura
  expect(seguraPasso(equipe, { equipe: false, andando: true, antes: true })).toBe(false) // ajudante não espera
})

test('porta de mão dupla: entrando pela faixa do meio, saindo pela de baixo', () => {
  const faixa = (e: Entrada, de: number, ate: number, y = 112) => faixaDasPortas(portasPadrao(e), [de, y], [ate, y])
  expect([faixa('dupla', 56, 300), faixa('dupla', 300, 56), faixa('dupla', 300, 200)]).toEqual([116, 124, 116]) // entra pelo meio, sai por baixo
  expect([40, 190].map((y) => faixa('duas', 56, 300, y))).toEqual([108, 116])
  expect([40, 190].map((y) => faixa('duas', 300, 56, y))).toEqual([156, 164]) // sai só pela de baixo
  expect([40, 190].map((y) => faixa('grande', 56, 300, y))).toEqual([108, 116])
  expect([40, 190].map((y) => faixa('grande', 300, 56, y))).toEqual([140, 148])
  const duas = [{ y: 2, n: 2, modo: 'both' as const }, { y: 9, n: 2, modo: 'both' as const }]
  expect(faixaDasPortas(duas, [56, 40], [300, 40])).toBe(52) // a porta mais perto
  expect(faixaDasPortas(duas, [56, 170], [300, 170])).toBe(164)
})

test('a new door needs wall around it, and keeps its column through room changes', () => {
  expect([cabePorta(2, 2, []), cabePorta(1, 2, []), cabePorta(11, 2, [])]).toEqual([true, false, false])
  expect([cabePorta(8, 2, [{ y: 6, n: 2 }]), cabePorta(9, 2, [{ y: 6, n: 2 }])]).toEqual([false, true])
  expect([7, 8, 13, 14, 15, 27, 28].map(loteDaPorta)).toEqual([-1, 0, 0, 1, 1, 2, -1])
  expect([cabeNaSala(13, [0]), cabeNaSala(13, [0, 1]), cabeNaSala(8, [0])]).toEqual([false, true, true]) // entre lotes juntos não há parede
  const duas: Sala[] = [{ uso: 'salao', t: 0, slots: [0], portas: [0], vaos: [12] }, { uso: 'salao', t: 0, slots: [2], portas: [2, 2], vaos: [22, 26], extras: 1 }]
  const junta = compraSlot(duas, 1, 'salao', true)
  expect(junta).toEqual([{ uso: 'salao', t: 0, slots: [0, 1, 2], portas: [0, 2, 2], vaos: [12, 22, 26], extras: 1 }])
  const partes = tiraSlot(junta, 1, () => true)!
  expect(partes.map(colunasDe)).toEqual([[12], [22, 26]])
  expect(partes[1].extras).toBe(1)
})

test('quem espera em pé sai do caminho: frente de balcão e meio do salão perdem para um canto um pouco mais longe', () => {
  const canto = custoVaga({ distancia: 60, frenteBalcao: false, encostado: true })
  expect(canto).toBeLessThan(custoVaga({ distancia: 10, frenteBalcao: true, encostado: true }))
  expect(canto).toBeLessThan(custoVaga({ distancia: 30, frenteBalcao: false, encostado: false }))
  expect(custoVaga({ distancia: 10, frenteBalcao: false, encostado: true })).toBeLessThan(canto) // perto e fora do caminho continua melhor
})

test('caminho contorna gente parada quando dá', () => {
  const livre = () => true
  const reto = caminho(livre, 6, 3, [4, 12], [44, 12])
  expect(reto.some(([x, y]) => x === 20 && y === 12)).toBe(true) // sem ninguém, passa pelo meio
  const desvio = caminho(semGente(livre, [[20, 12]]), 6, 3, [4, 12], [44, 12])
  expect(desvio.some(([x, y]) => x === 20 && y === 12)).toBe(false) // com alguém parado ali, dá a volta
  expect(desvio.at(-1)).toEqual([44, 12])
})

test('anexos: dia 32, três lotes por lado, da rua à ponta direita da taverna', () => {
  expect(novidades(ANEXO_DESDE, 20)).toEqual(['anexos'])
  for (const l of ['cima', 'baixo'] as const) expect(ANEXOS.filter((a) => a.lado === l).map((a) => a.uso).slice(-2)).toEqual(['salao', 'principal'])
  expect([caixaSlot('cima', 0)[0], caixaSlot('cima', 2)[2]]).toEqual([7 * 16, 480]) // a rua vai até o tile 4: sobram 2
  expect([caixaSlot('cima', 0)[3], caixaSlot('baixo', 0)[1]]).toEqual([0, 208]) // encostados na taverna
  PORTA_SLOT.forEach((p, k) => expect(p > SLOTS[k] && p + 1 < SLOTS[k + 1] && p > 10).toBe(true)) // a porta cai dentro do lote e do salão
})
test('lotes: novo tem porta própria; expandir junta com a vizinha; o do meio junta as duas', () => {
  const ver = (salas: Sala[]) => salas.map((a) => `${a.uso} ${a.slots.join('')} portas ${a.portas.join('')}`)
  let v = compraSlot(compraSlot([], 0, 'vinho', false), 2, 'vinho', false)
  expect(ver(v)).toEqual(['vinho 0 portas 0', 'vinho 2 portas 2'])
  expect(vizinhas(v, 1, 'vinho')).toHaveLength(2)
  expect(vizinhas(v, 1, 'peixe')).toHaveLength(0)
  expect(ver(compraSlot(structuredClone(v), 1, 'vinho', false))).toEqual(['vinho 0 portas 0', 'vinho 2 portas 2', 'vinho 1 portas 1'])
  v = compraSlot(v, 1, 'vinho', true)
  expect(ver(v)).toEqual(['vinho 012 portas 02'])
  expect(comodos('cima', v)[0].chao).toEqual([128, -80, 464, 16]) // a parede das portas é uma linha só
  const p = compraSlot(compraSlot([], 1, 'principal', false), 0, 'principal', false) // o salão principal se junta sozinho
  expect(ver(p)).toEqual(['principal 01 portas '])
  expect(comodos('baixo', p)[0].vao).toEqual([176, 192, 336, 208])
  expect(comodos('baixo', compraSlot(compraSlot([], 2, 'casais', false), 1, 'casais', true))[0].quartos).toEqual([2, 3, 4, 5])
})
test('dia 42: segunda fileira colada na primeira, com quartos só dela e caminho conforme o que há na frente', () => {
  expect(novidades(FILEIRA_DESDE, 20)).toEqual(['fileira'])
  for (const l of ['cima', 'baixo'] as const) expect(ANEXOS.filter((a) => a.lado === `${l}2`).map((a) => a.uso)).toEqual(ANEXOS.filter((a) => a.lado === l).map((a) => a.uso))
  expect([caixaSlot('cima2', 0)[3], caixaSlot('baixo2', 0)[1]]).toEqual([caixaSlot('cima', 0)[1], caixaSlot('baixo', 0)[3]])
  const sala = (uso: Sala['uso']): Sala[] => [{ uso, t: 0, slots: [0], portas: uso === 'principal' ? [] : [0] }]
  expect([comodos('cima2', sala('principal'))[0].vao, comodos('baixo2', sala('principal'))[0].vao]).toEqual([[128, -112, 224, -80], [128, 304, 224, 320]]) // a parede entre as duas
  expect(comodos('baixo2', sala('casais'))[0].quartos).toEqual([12, 13])
  expect((['vinho', 'salao', 'principal'] as const).map((uso) => (['peixe', 'salao', 'principal', undefined] as const).map((f) => passaPor(f, uso)))).toEqual([[true, true, true, false], [false, true, true, false], [false, false, true, false]])
})
test('prédio do dia 45: cinco lotes empilhados no lugar das casas, com os cinco usos e quartos só deles', () => {
  expect(novidades(PREDIO_DESDE, 20)).toEqual(['predio'])
  expect(ANEXOS.filter((a) => a.lado === 'oeste').map((a) => a.uso)).toEqual(['vinho', 'peixe', 'hospedagem', 'casais', 'salao'])
  const [a, b, c] = comodos('oeste', [0, 1, 2].map((k): Sala => ({ uso: k ? 'hospedagem' : 'vinho', t: 0, slots: [k], portas: [k] })))
  expect(a.caixa[3] - 16).toBe(b.caixa[1]) // a parede do meio é uma só
  expect([a.chao, b.chao]).toEqual([[-128, -16, -16, 64], [-128, 80, -16, 176]]) // o mesmo tamanho do maior lote da taverna
  expect(c.caixa[2]).toBe(0) // não encosta na rua
  for (const uso of ['vinho', 'peixe', 'hospedagem', 'casais', 'salao'] as const) for (const { porta, chao } of comodos('oeste', lotesDe('oeste').map((k): Sala => ({ uso, t: 0, slots: [k], portas: [k] })))) expect(porta! * 16).toBe(chao[1]) // a porta dá na primeira linha de chão: nos quartos, o corredor
  expect([...b.quartos, ...c.quartos]).toEqual([8, 9, 10, 11])
  expect(comodos('baixo', [{ uso: 'casais', t: 0, slots: [0, 1, 2], portas: [0] }])[0].quartos).toEqual([0, 1, 2, 3, 4, 5])
  const lotes = lotesDe('oeste'), quartos = [...(['baixo', 'baixo2', 'oeste'] as const).flatMap((l) => lotesDe(l).flatMap((k) => quartosDoLote(l, k)))]
  for (const k of lotes.slice(1)) expect(caixaSlot('oeste', k)[1]).toBe(caixaSlot('oeste', k - 1)[3] - 16) // um embaixo do outro, sem buraco
  expect([caixaSlot('oeste', lotes[0])[1], caixaSlot('oeste', lotes.at(-1)!)[3]]).toEqual([-160, 416]) // cabe no zoom do mapa inteiro (-238 a 446)
  expect(new Set(quartos).size).toBe(quartos.length) // nenhum quarto com o número de outro
})
test('zona: tirar o lote do meio separa a sala, com porta nova onde der; comprar barato e trocar nunca sai mais em conta', () => {
  const tres: Sala[] = [{ uso: 'peixe', t: 7, slots: [0, 1, 2], portas: [1] }]
  expect(tiraSlot(tres, 1, () => true)).toEqual([{ uso: 'peixe', t: 7, slots: [0], portas: [0] }, { uso: 'peixe', t: 7, slots: [2], portas: [2] }])
  expect(tiraSlot(tres, 0, () => false)).toEqual([{ uso: 'peixe', t: 7, slots: [1, 2], portas: [1] }]) // a porta do meio continua valendo
  expect(tiraSlot(tres, 1, (k) => k === 0)).toBeUndefined() // o lote 2 ficaria sem porta
  expect(tiraSlot([{ uso: 'principal', t: 0, slots: [0, 1], portas: [] }], 1, () => false)).toEqual([{ uso: 'principal', t: 0, slots: [0], portas: [] }])
  expect(tres[0].slots).toEqual([0, 1, 2]) // não mexe no original
  for (const l of ['cima', 'baixo', 'oeste'] as const) { const ps = ANEXOS.filter((a) => a.lado === l).map((a) => a.preco); for (const p of ps) expect(Math.min(...ps) + precoTroca(p)).toBeGreaterThanOrEqual(p) }
  for (let n = 0; n < 20; n++) expect(precoPlot('horta', n) + precoTroca(precoPlot('palco', n + 1))).toBeGreaterThan(precoPlot('palco', n))
})
test('lotes: o save com prédio e ala vira salas iguais', () => {
  expect(salasDeAntes({ uso: 'peixe', t: 9 })).toEqual([{ uso: 'peixe', t: 9, slots: [1, 2], portas: [1] }])
  expect(salasDeAntes({ uso: 'casais', t: 0, ala: true })[0].slots).toEqual([0, 1, 2])
  expect(salasDeAntes({ uso: 'peixe', t: 0, ala: { uso: 'salao', t: 0 } }).map((a) => a.slots)).toEqual([[1, 2], [0]])
})
test('anexos: vinho é bebida cara, peixe é comida, e todos aceitam os dois', () => {
  const [vinho, peixe] = DOS_ANEXOS
  expect([publicoDaReceita(vinho), publicoDaReceita(peixe)]).toEqual(['alcool', 'food'])
  expect(vinho.preco).toBeGreaterThan(Math.max(...RECEITAS.map((r) => r.preco)))
  expect(pratosDe([])).toEqual(expect.arrayContaining(DOS_ANEXOS))
})
test('quartos: família fica mais, casal paga mais e vem mais com show', () => {
  expect(ESTADIA.hospedagem.tempo).toBeGreaterThan(ESTADIA.casais.tempo)
  expect(ESTADIA.casais.preco).toBeGreaterThan(ESTADIA.hospedagem.preco)
  expect(chanceQuarto('casais', true)).toBeGreaterThan(chanceQuarto('casais', false))
  expect(quartoLivre([undefined, 0, 2], [0, 1, 2, 3])).toBe(1)
  expect(quartoLivre([0, 1, 2, 3], [0, 1, 2, 3])).toBeUndefined()
})

test('desfazer decoração: a fama que ela trouxe volta, a que subiu por outro motivo fica', () => {
  expect(semDecor(44, 20, 24)).toBe(20)
  expect(semDecor(50, 20, 24)).toBe(26) // 6 vieram dos clientes
  expect(semDecor(20, 20, 6)).toBe(20) // a peça nem chegou a subir a fama
})
test('salário de quem é dispensado: a parte do dia trabalhada, até um dia inteiro', () => {
  expect(salarioParcial(40, 0, DIA / 2)).toBe(20)
  expect(salarioParcial(40, 0, DIA + 15)).toBe(40) // depois de fechar já é o dia todo
  expect(salarioParcial(40, DIA / 2, DIA / 2)).toBe(0) // clique sem querer
  expect(salarioParcial(40, DIA / 2, DIA, 30)).toBe(40) // saiu, voltou e saiu de novo
  expect(salarioParcial(10, 0, DIA, 30)).toBe(30) // trocou por um serviço mais barato: o que já ganhou não some
})
test('histórico de festas: as de antes do primeiro Natal também aparecem', () => {
  expect(historicoFestas(27, [[24, 'colheita']]).map((f) => f.dia)).toEqual([25, 24])
  expect(historicoFestas(10, [[5, 'aniversario']]).map((f) => f.festa.id)).toEqual(['aniversario'])
})
test('despensa: a própria matéria-prima barateia o preparo, só quando há toda ela', () => {
  const [bolo, maca] = ['bolo', 'maca'].map((id) => RECEITAS.find((r) => r.id === id)!)
  const tem = { trigo: 4, mel: 2, ovo: 2 }
  expect(custoCom(bolo, tem)).toBe(48)
  expect(gastaInsumos(bolo, tem)).toEqual({ trigo: 2, mel: 0, ovo: 0 })
  expect(custoCom(bolo, { trigo: 4 })).toBe(120)
  expect(gastaInsumos(bolo, { trigo: 4 })).toEqual({ trigo: 4 })
  expect(custoCom(maca, tem, 2)).toBe(80)
  expect([capacidadeDespensa(0), capacidadeDespensa(2)]).toEqual([24, 152])
})
test('colmeias e galinheiro produzem sozinhos e esperam ser recolhidos', () => {
  expect(proximaAcao({ uso: 'apiario' })).toBe('esperar')
  expect(proximaAcao({ uso: 'galinheiro', t: TEMPO_CRIACAO })).toBe('colher')
})
test('pratos da fazenda: todo freguês aceita e os favoritos de antes não mudam', () => {
  expect(pratosDe([]).map((r) => r.id)).toContain('pao')
  expect(Object.values(gostos(['a'])).flat().some((id) => RECEITAS.find((r) => r.id === id)!.todos)).toBe(false)
})
test('estoque: recebe o que sobra do balcão, um prato só, até 64 porções', () => {
  const balcao = (i: number, id?: string, porcoes = 0) => ({ i, id, porcoes }), estoque = (i: number, id?: string, porcoes = 0) => ({ i, id, porcoes, deposito: true })
  expect(MAX_DEPOSITO).toBe(64)
  expect(DEPOSITO_DESDE).toBe(FAZENDA + 1)
  expect(lugarDaProducao([estoque(0, 'vinho', 8), balcao(1, 'vinho', 12)], 'vinho', 12)).toBe(1) // o balcão com espaço primeiro
  expect(lugarDaProducao([balcao(0, 'vinho', 24), balcao(1), estoque(2), estoque(3, 'vinho', 36)], 'vinho', 12)).toBe(3) // cheio: junta no estoque do mesmo prato
  expect(lugarDaProducao([balcao(0, 'vinho', 24), balcao(1), estoque(2), estoque(3, 'vinho', 53)], 'vinho', 12)).toBe(2) // não passa de 64
  expect(lugarDaProducao([balcao(0, 'vinho', 24), estoque(1, 'peixe', 6)], 'vinho', 4)).toBeUndefined() // um prato por estoque
  expect(lugarDaProducao([balcao(0, 'vinho', 13), balcao(1)], 'vinho', 12)).toBeUndefined() // o mesmo prato nunca abre outro balcão: espera
  expect(lugarDaProducao([estoque(0, 'vinho', 8), balcao(1)], 'vinho', 4)).toBe(1) // ninguém serve ainda: o balcão vazio vem antes, para vender
})
test('estoque: o fazendeiro nunca ocupa um balcão vazio, mas pode encher um estoque vazio', () => {
  expect(lugarDaProducao([{ i: 0, porcoes: 0 }], 'cogumelo', 12, true)).toBeUndefined()
  expect(lugarDaProducao([{ i: 0, porcoes: 0 }, { i: 1, porcoes: 0, deposito: true }], 'cogumelo', 12, true)).toBe(1)
})
test('palco de ensino: cada lição só vale com o seu professor em cena', () => {
  expect(efeitoLicao('cozinha', [])).toBe(1)
  expect(efeitoLicao('cozinha', [undefined, 'modos'])).toBe(1)
  expect(efeitoLicao('modos', [undefined, 'modos'])).toBe(LICAO.modos)
})
test('aula de cozinha: apressa o cozimento, mas não o preparo nem o tempo até estragar', () => {
  expect(avancaFogo(0, 4, 10, 1.25)).toBe(5)
  expect(avancaFogo(-4, 1, 10, 1.25)).toBe(-3)
  expect(avancaFogo(10, 4, 10, 1.25)).toBe(14)
  expect(avancaFogo(7.5, 3, 10, 1.25)).toBe(11) // fica pronto em 2 s e passa 1 s pronto
  expect(avancaFogo(3, 2, 10, 1)).toBe(5)
})
test('humano tem 1,5 tile de altura em qualquer roupa e expressão; anão continua com 1', () => {
  const [elena, borin] = ['elena', 'hidromel'].map((id) => ANOES.find((a) => a.id === id)!)
  for (let t = 0; t < trajesDe(elena); t++) for (const h of ['neutro', 'feliz', 'bravo', 'dormindo'] as const) expect([vestido(elena, h, t).length, vestido(elena, h, t)[0].length]).toEqual([24, 16])
  expect(vestido(borin, 'neutro').length).toBe(16)
})
test('arena: abre num dia sem mais nada novo, a luta sempre acaba, o mais forte ganha mais e outra luta começa', () => {
  expect(novidades(ARENA_DESDE, 20)).toEqual(['arena'])
  expect(RECEITAS.some((r) => r.dia === ARENA_DESDE)).toBe(false)
  const vitorias = [0, 0]
  for (let k = 0; k < 400; k++) {
    const l = novaLuta()
    let t = 0
    while (l.ganhou === undefined && t < 60) passoLuta(l, 0.1, [5, 2]), t += 0.1
    expect(t).toBeLessThan(30)
    vitorias[l.ganhou!]++
    expect(l.vida[l.ganhou! ? 0 : 1]).toBe(0)
    expect(passoLuta(l, DESCANSO_LUTA + 0.1, [5, 2])).toBe('recomeca')
    expect([l.vida, l.ganhou, l.n]).toEqual([[1, 1], undefined, 1])
  }
  expect(vitorias[0]).toBeGreaterThan(vitorias[1])
  expect(vitorias[1]).toBeGreaterThan(0)
})
test('arena: sem público não há moedas, e lutador melhor ou plateia maior paga mais', () => {
  expect(bolsaDaLuta(0, 6)).toBe(0)
  expect(bolsaDaLuta(10, 6)).toBeGreaterThan(bolsaDaLuta(10, 3))
  expect(bolsaDaLuta(10, 6)).toBeGreaterThan(bolsaDaLuta(4, 6))
})
test('lutadores: draconato com 1,5 tile, minotauro com 2, halfling mais baixo que um anão', () => {
  expect([HALFLING_G, TABAXI_G, CHANGELING_G, DRACONATO_G, MINOTAURO_G].map((g) => g.length)).toEqual([13, 21, 24, 24, 32])
})

test('show atrai quem espera: melhor artista atrai mais, mas nunca todos', () => {
  expect(chanceAtrair(2)).toBeGreaterThan(chanceAtrair(1))
  expect(chanceAtrair(3)).toBeLessThan(1)
})
test('safra: do dia 38, 3 matérias-primas diferentes, que cabem na despensa', () => {
  expect([SAFRA_DESDE, novidades(38, 20)]).toEqual([38, ['safra']])
  const vistas = new Set<string>()
  for (let k = 0; k < 500; k++) {
    const quadro = novasSafras()
    expect(new Set(quadro.map((e) => e.id)).size).toBe(MAX_SAFRA)
    for (const e of quadro) {
      vistas.add(e.id)
      expect(e.n).toBeLessThanOrEqual(capacidadeDespensa(1))
      expect(e.paga).toBe(e.n * PRECO_SAFRA[e.id])
    }
  }
  expect(vistas.size).toBe(Object.keys(INSUMOS).length)
})

test('receita que saiu do jogo vira a nova no save antigo, e toda receita e matéria-prima tem ícone', () => {
  const save = { balcao: [[1, 'vinho-uva', 3]], sobras: { fogo: [[2, 'vinho-uva', 1]] }, encomendas: [{ id: 'vinho-uva' }] }
  trocaReceitas(save)
  expect([save.balcao[0][1], save.sobras.fogo[0][1], save.encomendas[0].id]).toEqual(['cerveja-trigo', 'cerveja-trigo', 'cerveja-trigo'])
  for (const k of [...RECEITAS.map((r) => r.icone), ...Object.keys(INSUMOS)]) expect(icone(k), k).toBeDefined()
})

test('eating outside their taste scores a bit lower', () => {
  const visita = { servido: true, paciencia: 0.3, sujeira: 0, opcoes: 0, dia: 1 }
  expect(exp({ ...visita, outroPrato: true })).toBe(exp(visita) - PENA_PRATO)
})

test('big stages side by side join into one giant stage, two plots at most', () => {
  // 9 e 10 são vizinhos; 21 fica à direita do 10; 11 fica na linha de baixo
  expect(juntaPalcos([10, 9])).toEqual([[9, 10]])
  expect(juntaPalcos([21, 10, 9, 11])).toEqual([[9, 10], [21], [11]])
})

describe('sala sem porta', () => {
  it('ao juntar com uma sala com porta, fica com a porta da outra', () => {
    const [junta] = compraSlot([{ uso: 'salao', t: 0, slots: [0], portas: [0], fechada: true }, { uso: 'salao', t: 0, slots: [2], portas: [2] }], 1, 'salao', true)
    expect(vaosDe(junta).length).toBeGreaterThan(0)
    expect(junta.portas.length).toBe(colunasDe(junta).length)
  })
  it('sem porta nenhuma, continua sem', () => {
    const [junta] = compraSlot([{ uso: 'salao', t: 0, slots: [0], portas: [0], fechada: true }], 1, 'salao', true)
    expect(vaosDe(junta)).toEqual([])
  })
})
