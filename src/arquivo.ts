// Taverna em arquivo: o que sai no exportar e a conferência do que entra no importar.
// O jogo monta tudo a partir do save ao abrir a página: um valor impossível ali deixaria a página quebrada
// e as outras tavernas fora de alcance. Por isso um arquivo só entra se tudo nele for algo que o jogo grava.
import { ANEXOS, CORES, CULTURAS, DOS_ANEXOS, ENTRADAS, FRENTE, FUNCAO_DESDE, INSUMOS, lotesDe, trocaReceitas, MADEIRAS, MOVEIS, PALCOS, PAREDES, PISOS, PLACAS, PLOTS, RECEITAS, TITULO_MAX, loteDaPorta, type Lado } from './regras.ts'

const JOGO = 'tavern-manager', VERSAO = 1
/** Folga de sobra: um save com as duas fotos tem bem menos de 1 MB. */
export const ARQUIVO_MAX = 5_000_000
const DIA_MAX = 100_000 // há listas com um item por dia

type Objeto = Record<string, unknown>
type Confere = (v: unknown) => boolean
/** O que só o main conhece: os desenhos de decoração e os artistas. */
export type Conhecidos = { decor: (k: string) => boolean; artista: (id: string) => boolean }

const objeto = (v: unknown): v is Objeto => typeof v === 'object' && v !== null && !Array.isArray(v)
const numero: Confere = (v) => typeof v === 'number' && Number.isFinite(v)
const inteiro = (min: number, max: number): Confere => (v) => Number.isInteger(v) && (v as number) >= min && (v as number) <= max
const sim: Confere = (v) => typeof v === 'boolean'
const id: Confere = (v) => typeof v === 'string' && /^[\w-]{0,40}$/.test(v) // ids vão para o HTML dos painéis: nada de marcação
const um = (lista: readonly unknown[]): Confere => (v) => lista.includes(v)
const lista = (item: Confere, max = 5000): Confere => (v) => Array.isArray(v) && v.length <= max && v.every(item)
const talvez = (c: Confere): Confere => (v) => v === undefined || c(v)
const tupla = (...itens: Confere[]): Confere => (v) => Array.isArray(v) && v.length === itens.length && itens.every((c, k) => c(v[k]))
const campos = (forma: Record<string, Confere>): Confere => (v) => objeto(v) && Object.entries(forma).every(([k, c]) => c(Object.hasOwn(v, k) ? v[k] : undefined))
const mapa = (chave: (k: string) => boolean, valor: Confere): Confere => (v) => objeto(v) && Object.entries(v).every(([k, x]) => chave(k) && valor(x))

const coord = inteiro(-5000, 5000), ponto = tupla(numero, numero), cor = inteiro(-1, CORES.length - 1)
const LADOS = Object.keys({ cima: 0, baixo: 0, oeste: 0, cima2: 0, baixo2: 0 } satisfies Record<Lado, 0>) as Lado[]
const cultura = um(CULTURAS.map((c) => c.id))
const margens = (item: Confere) => campos({ food: item, alcool: item, show: item })

/** As salas de um lado: lotes que existem, sem dois donos, e uma porta em cada sala. */
function salasDe(lado: Lado): Confere {
  const usos = ANEXOS.filter((a) => a.lado === lado).map((a) => a.uso), lote = um(lotesDe(lado))
  const antiga = campos({ uso: um(usos), t: numero, ala: (v) => v === undefined || v === true || campos({ uso: um(usos), t: numero })(v) }) // save de antes dos lotes: um prédio só
  const sala = campos({ uso: um(usos), t: numero, slots: lista(lote, 5), portas: lista(lote, 9), vaos: talvez(lista(inteiro(8, 27), 9)), extras: talvez(inteiro(0, 9)), fechada: talvez(sim) })
  return (v) => {
    if (!Array.isArray(v)) return (lado === 'cima' || lado === 'baixo') && antiga(v)
    if (!v.every(sala)) return false
    const salas = v as { uso: string; slots: number[]; portas: number[]; vaos?: number[] }[], todos = salas.flatMap((a) => a.slots)
    return new Set(todos).size === todos.length && salas.every((a) => a.slots.length > 0 && a.portas.every((k) => a.slots.includes(k)) && (!a.vaos || (a.vaos.length === a.portas.length && a.vaos.every((x, i) => loteDaPorta(x) === a.portas[i]))) && (a.portas.length > 0 || a.uso === 'principal'))
  }
}
/** A segunda fileira só existe atrás de um lote já comprado na da frente. */
function anexos(v: unknown) {
  if (!mapa((k) => LADOS.includes(k as Lado), () => true)(v)) return false
  const a = v as Partial<Record<Lado, unknown>>
  if (!LADOS.every((l) => a[l] === undefined || salasDe(l)(a[l]))) return false
  const lotes = (l: Lado) => (Array.isArray(a[l]) ? (a[l] as { slots: number[] }[]).flatMap((s) => s.slots) : a[l] ? [0, 1, 2] : [])
  return LADOS.every((l) => !FRENTE[l] || lotes(l).every((k) => lotes(FRENTE[l]!).includes(k)))
}
function pecas({ decor }: Conhecidos): Confere {
  const peca = campos({ tipo: um([...MOVEIS.map((m) => m.tipo), 'decor']), k: talvez(id), x: numero, y: numero, espelho: talvez(sim), pago: talvez(numero), quebrado: talvez(sim) })
  return (v) => lista(peca)(v) && (v as { tipo: string; k?: string; x: number; y: number }[]).every((p, i, todas) =>
    coord(Math.round(p.x)) && coord(Math.round(p.y))
    && (p.tipo !== 'decor' || (p.k !== undefined && decor(p.k)))
    && (p.tipo !== 'palco' || PALCOS.some((o) => o.k === p.k))
    && (p.k !== 'triplo' || (todas[i + 1]?.k === 'vaga' && todas[i + 2]?.k === 'vaga'))) // o balcão triplo guarda os outros dois pratos nas duas peças seguintes
}

/** Cada campo do save. Os que faltam são de versão antiga, e o jogo completa; os que não estão aqui ficam de fora (som e música são preferência do aparelho). */
const forma = (c: Conhecidos): Record<string, Confere> => ({
  dia: inteiro(2, DIA_MAX), ouro: numero, pecas: pecas(c), sat: numero, fama: numero, famaDesconto: numero, servidos: numero, recorde: numero,
  regraGorjeta: um(['livre', 'taxa', 'sem']), margens: margens(numero), picos: margens(numero),
  cor, corPalco: cor, corTapete: cor, corCama: cor, corLuz: cor, chapeu: id, chapeus: lista(id),
  piso: inteiro(0, PISOS.length - 1), parede: inteiro(0, PAREDES.length - 1), madeira: inteiro(0, MADEIRAS.length - 1), placa: inteiro(0, PLACAS.length - 1),
  manchas: lista(ponto), areas: lista(inteiro(0, PLOTS.at(-1)!)), dicas: lista(id), avisos: lista(tupla(numero, (v) => typeof v === 'string' && v.length <= 300), 30), chuva: sim, neve: sim, barraca: id,
  anexos, entrada: um(Object.keys(ENTRADAS)), portasRua: lista(campos({ y: inteiro(2, 10), n: um([2, 4] as never), modo: um(['both', 'in', 'out']) }), 5), portasFundos: lista(inteiro(2, 10), 5), semRua: sim, portasFora: lista(campos({ x: inteiro(-10, 60), y: inteiro(-20, 40), v: sim }), 40), passagens: lista(campos({ lado: um(['cima', 'baixo', 'cima2', 'baixo2']), b: um([1, 2] as never), y: inteiro(-14, 26) }), 40), paredes: lista(tupla(inteiro(-20, 80), inteiro(-30, 40), sim), 3000), estrada: sim, avancado: sim, gratis: sim,
  fazenda: mapa((k) => PLOTS.some((n) => String(n) === k), campos({ uso: um(['horta', 'patio', 'palco', 'apiario', 'galinheiro', 'arena', 'cogumelos']), chao: talvez(um(['areia', 'grama', 'pedra'])), cultura: talvez(cultura), ultima: talvez(cultura), fase: talvez(um(['plantar', 'seca', 'crescendo'])), t: talvez(numero), artistas: talvez(lista((v) => typeof v === 'string' && c.artista(v), 10)) })),
  insumos: mapa((k) => Object.hasOwn(INSUMOS, k), inteiro(0, 100_000)),
  banidos: lista(id), estilos: lista(um(['bar', 'restaurante', 'entretenimento', 'apostas', 'culturas']), 5),
  titulo: (v) => typeof v === 'string' && v.length <= TITULO_MAX,
  encomendas: lista(campos({ id: um([...RECEITAS, ...DOS_ANEXOS].map((r) => r.id)), n: numero, paga: numero }), 20),
  ultimaFesta: numero, festas: lista(tupla(numero, id)), exp: campos({ soma: numero, n: numero }),
  foto: lista((v) => typeof v === 'string' && /^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+/=]*$/.test(v), 2),
  devido: inteiro(0, 1e9),
  sobras: campos({ fogo: lista(tupla(inteiro(0, 5000), id, numero)), mesas: lista(tupla(inteiro(0, 5000), inteiro(0, 2), numero, sim, sim)), palcos: mapa((k) => PALCOS.some((p) => p.k === k) || PLOTS.some((n) => `g${n}` === k), numero) }),
  balcao: lista(tupla(inteiro(0, 5000), id, numero)), bares: (v) => sim(v) || numero(v),
  equipe: mapa((f) => Object.hasOwn(FUNCAO_DESDE, f), (v) => id(v) || lista(id, 50)(v)), // save antigo: um id só por função
  casas: mapa(id, ponto), artistas: mapa((k) => PALCOS.some((p) => p.k === k), id), lutadores: lista((v) => typeof v === 'string' && c.artista(v), 2),
  historico: lista(campos({ ...Object.fromEntries(['dia', 'vendas', 'gorjetas', 'custos', 'salarios', 'lucro', 'servidos', 'bravos', 'vips', 'fama'].map((k) => [k, numero])), nota: (v) => v === null || numero(v), avaliados: talvez(numero), taxas: talvez(margens(campos({ margem: numero, n: numero, g: numero }))) }), DIA_MAX),
})

export const paraArquivo = (save: object) => JSON.stringify({ jogo: JOGO, versao: VERSAO, save })
/** Só letras e números sem acento: vale em qualquer sistema. */
export const nomeDoArquivo = (v: { titulo?: string; dia?: number }) => {
  const nome = (v.titulo ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return `tavern-manager-${nome ? `${nome}-` : ''}day-${v.dia}.json`
}
/** Lê um arquivo exportado: o save, só com os campos conhecidos, ou o motivo de não servir. */
export function deArquivo(texto: string, conhecidos: Conhecidos): { save: Objeto } | { erro: string } {
  let v: unknown
  try { v = JSON.parse(texto) } catch { return { erro: 'This file is not a Tavern Manager save.' } }
  if (!objeto(v) || v.jogo !== JOGO || !objeto(v.save)) return { erro: 'This file is not a Tavern Manager save.' }
  if (typeof v.versao === 'number' && v.versao > VERSAO) return { erro: 'This save is from a newer version of the game. Reload the page and try again.' }
  trocaReceitas(v.save)
  const de = v.save, f = forma(conhecidos), tem = Object.keys(f).filter((k) => Object.hasOwn(de, k))
  if (!['dia', 'ouro', 'pecas'].every((k) => tem.includes(k)) || !tem.every((k) => f[k](de[k]))) return { erro: 'This save file is damaged, so it was not imported.' }
  return { save: Object.fromEntries(tem.map((k) => [k, de[k]])) }
}
