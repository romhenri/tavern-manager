import { CLOTH, compose, dwarfSprite, type Expressao, type Grid, type Visual } from './sprites.ts'
import type { TipoEmpregado } from './regras.ts'

export type Anao = {
  id: string
  nome: string
  /** Ofício do anão no cliente dwarf-fortress-api: define roupa e ferramenta do sprite. */
  oficio: string
  /** Aparência fixa; sem ela o sprite sai do hash do nome. */
  visual?: Visual
  /** Quem pode ser contratado no dia 14 (até lá, e se não for contratado, vem como freguês). */
  empregado?: { tipo: TipoEmpregado }
  /** Freguês que não é anão (só a partir do dia 20). */
  raca?: 'goblin' | 'troll' | 'kobold' | 'elfo' // a mesma pessoa limpa ou recolhe, mas só faz uma das duas
}

/** O jogador: anão novo na fortaleza, ninguém o conhece ainda. */
export const HENRIDU: Anao = { id: 'henridu', nome: 'Henridu the Rookie', oficio: 'Forager', visual: { cabelo: '#3a200e', pele: '#e4b48a', barba: 'curta', roupa: '#3a6a8a' } }

/** Os anões da Taverna do Autômato, agora só moradores da fortaleza. */
export const ANOES: Anao[] = [
  { id: 'hidromel', nome: 'Borin Ironbeard', oficio: 'Miner' },
  { id: 'cerveja', nome: 'Dagna Redhammer', oficio: 'Hammerdwarf' },
  { id: 'grogue', nome: 'Thrain the Grumpy', oficio: 'Metalsmith' },
  { id: 'licor', nome: 'Gimra Stonefoot', oficio: 'Farmer' },
  { id: 'furia', nome: 'Urist Forgelove', oficio: 'Brewer', empregado: { tipo: 'cervejeiro' } },
  { id: 'contra', nome: 'Nali the Contrarian', oficio: 'Axedwarf' },
  { id: 'teclados', nome: 'Gabi of the Keys', oficio: 'Mechanic', visual: { cabelo: '#f0d060', barba: 'nenhuma', longo: true, roupa: '#6a3a9a' } },
  { id: 'nobre', nome: 'Lari the Noble', oficio: 'Noble', visual: { cabelo: '#5a3a1a', pele: '#fbe6d4', barba: 'nenhuma', longo: true, franja: true, roupa: '#b0242a' } },
  { id: 'trapacas', nome: 'Arthur the Trickster', oficio: 'Trapaceiro', visual: { cabelo: '#3a3030', barba: 'cheia', oculos: true, roupa: '#2a4a3a' } },
  { id: 'lampadas', nome: 'Rita of the Lamps', oficio: 'Lamplighter', visual: { cabelo: '#3a3030', pele: '#fbe6d4', barba: 'nenhuma', longo: true, roupa: '#b07a1a' } },
  { id: 'moderado', nome: 'Barios', oficio: 'Trapaceiro', visual: { cabelo: '#3a3030', barba: 'cheia', oculos: true, roupa: '#6a2a4a' } },
  { id: 'comprido', nome: 'Rômulo the Tall', oficio: 'Farmer', visual: { cabelo: '#6a4224', barba: 'bigode' } },
  { id: 'mari', nome: 'Mari the Seamstress', oficio: 'Gardener', visual: { cabelo: '#c8501a', pele: '#a8704a', barba: 'nenhuma', longo: true, cachos: true, roupa: '#3a8a6a' } },
  { id: 'aquecido', nome: 'Sergio Whiterat', oficio: 'Doctor', visual: { pele: '#fbe6d4', barba: 'nenhuma', roupa: '#e8e8e0' } },
  { id: 'pontes', nome: 'Mariana the Bridgebuilder', oficio: 'Engineer', visual: { cabelo: '#a87040', pele: '#fbe6d4', barba: 'nenhuma', longo: true, roupa: '#2a5a9a' }, empregado: { tipo: 'engenheira' } },
  { id: 'papagaios', nome: 'Gui of the Parrots', oficio: 'Animal Trainer', visual: { cabelo: '#2a2020', pele: '#5a3420', barba: 'nenhuma', roupa: '#2a9a4a' } },
  { id: 'scarlett', nome: 'Scarlett', oficio: 'Dancer', visual: { cabelo: '#d8281a', pele: '#f2d0b0', barba: 'nenhuma', longo: true, roupa: '#8a1424' } },
  { id: 'formigas', nome: 'The Ant Master', oficio: 'Mestre', visual: { cabelo: '#f0f0e8', pele: '#f0c8a0', barba: 'curta', roupa: '#7a6a5a' } },
  // candidatos a ajudante (no fim da lista: não mudam os favoritos de quem já existe)
  { id: 'grikk', nome: 'Grikk Quickfingers', oficio: 'Peasant', empregado: { tipo: 'goblin' } },
  { id: 'elena', nome: 'Elena Penny', oficio: 'Peasant', visual: { humano: true, cabelo: '#5a3a1a', pele: '#f0d0b0', barba: 'nenhuma', longo: true, roupa: '#8a6a3a' }, empregado: { tipo: 'humano' } },
  { id: 'bram', nome: 'Bram Goodbrew', oficio: 'Brewer', visual: { cabelo: '#c87a2a', barba: 'cheia', roupa: '#2a7a5a' }, empregado: { tipo: 'bom' } },
  // fregueses de fora (dia 20+): goblins às vezes levam uma gorjeta, o troll come 3 de uma vez
  { id: 'snag', nome: 'Snag the Goblin', oficio: 'Peasant', raca: 'goblin' },
  { id: 'rikket', nome: 'Rikket Shinygrab', oficio: 'Peasant', raca: 'goblin' },
  { id: 'grob', nome: 'Grob the Orc', oficio: 'Peasant', raca: 'troll' },
  { id: 'ziz', nome: 'Ziz the Kobold', oficio: 'Peasant', raca: 'kobold' },
  { id: 'kreeb', nome: 'Kreeb Tunnelnose', oficio: 'Peasant', raca: 'kobold' },
  { id: 'lirael', nome: 'Lirael Moonleaf', oficio: 'Peasant', raca: 'elfo' },
  { id: 'thalion', nome: 'Thalion Silverbough', oficio: 'Peasant', raca: 'elfo' },
  { id: 'torvik', nome: 'Torvik Deepstone', oficio: 'Miner', visual: { cabelo: '#6a6a6a', barba: 'cheia', roupa: '#5a4a3a' }, empregado: { tipo: 'mestre' } }, // ex-capataz da mina
  { id: 'murg', nome: 'Murg the Orc', oficio: 'Peasant', raca: 'troll' },
  { id: 'thudda', nome: 'Thudda the Orc', oficio: 'Peasant', raca: 'troll' },
  // doze fregueses novos (no fim da lista: não mudam os favoritos de quem já existe)
  { id: 'orla', nome: 'Orla Brightbraid', oficio: 'Weaver', visual: { cabelo: '#e8a83a', pele: '#f0c8a0', barba: 'nenhuma', trancas: true, roupa: '#a8386a' } },
  { id: 'durgan', nome: 'Durgan Longbeard', oficio: 'Scholar', visual: { cabelo: '#e0e0d8', pele: '#e4b48a', barba: 'longa', roupa: '#3a4a8a' } },
  { id: 'keldra', nome: 'Keldra One-Eye', oficio: 'Axedwarf', visual: { cabelo: '#8a2a1a', pele: '#d8a07a', barba: 'nenhuma', longo: true, tapaOlho: true, roupa: '#5a5f6a' } },
  { id: 'bofri', nome: 'Bofri Baldpate', oficio: 'Brewer', visual: { cabelo: '#c43a1a', pele: '#f0c8a0', barba: 'cheia', careca: true, roupa: '#8a5a2a' } },
  { id: 'hesta', nome: 'Hesta Coalhand', oficio: 'Metalsmith', visual: { cabelo: '#2a2020', pele: '#7a4a2a', barba: 'nenhuma', coque: true, roupa: '#a8481a' } },
  { id: 'magnur', nome: 'Magnur Twinbraid', oficio: 'Hunter', visual: { cabelo: '#c87a2a', pele: '#f0c8a0', barba: 'trancas', roupa: '#3a6a3a' } },
  { id: 'runa', nome: 'Runa Pagewright', oficio: 'Librarian', visual: { cabelo: '#3a2a20', pele: '#a8704a', barba: 'nenhuma', coque: true, oculos: true, roupa: '#2a7a7a' } },
  { id: 'skorri', nome: 'Skorri Saltbeard', oficio: 'Fisher', visual: { cabelo: '#9aa0a0', pele: '#d8a07a', barba: 'curta', tapaOlho: true, roupa: '#2a5a8a' } },
  { id: 'yrsa', nome: 'Yrsa Snowlock', oficio: 'Miner', visual: { cabelo: '#f0f0e8', pele: '#7a4a2a', barba: 'nenhuma', trancas: true, franja: true, roupa: '#6a4a8a' } },
  { id: 'tormund', nome: 'Tormund Barrelchest', oficio: 'Peasant', visual: { cabelo: '#4a2a18', pele: '#a8704a', barba: 'trancas', careca: true, roupa: '#b8862a' } },
  { id: 'eydis', nome: 'Eydis Curlhammer', oficio: 'Hunter', visual: { cabelo: '#d8a84a', pele: '#5a3420', barba: 'nenhuma', longo: true, cachos: true, roupa: '#2f8a5a' } },
  { id: 'fargrim', nome: 'Fargrim Mossbeard', oficio: 'Farmer', visual: { cabelo: '#7a8a3a', pele: '#e4b48a', barba: 'longa', roupa: '#6a4a2a' } },
]

/** Só ajudantes: não vêm como fregueses. Os quatro primeiros também são artistas, com os mesmos ids do palco. */
export const SO_AJUDANTES: Anao[] = [
  { id: 'tikki', nome: 'Tikki the Kobold', oficio: 'Peasant', raca: 'kobold', empregado: { tipo: 'kobold' } },
  { id: 'brina', nome: 'Brina Off-Key', oficio: 'Peasant', empregado: { tipo: 'cantora' }, visual: { cabelo: '#c8501a', barba: 'nenhuma', longo: true, roupa: '#8a6a3a' } },
  { id: 'grumbo', nome: 'Grumbo the Orc', oficio: 'Peasant', raca: 'troll', empregado: { tipo: 'troll' } },
  { id: 'fizz', nome: 'Fizzwick the Fumbler', oficio: 'Peasant', empregado: { tipo: 'mago' }, visual: { cabelo: '#8a6a3a', barba: 'curta', roupa: '#6a5a8a' } },
  { id: 'hilda', nome: 'Hilda Shieldarm', oficio: 'Hammerdwarf', empregado: { tipo: 'guarda' }, visual: { cabelo: '#e8c85a', pele: '#f0c8a0', barba: 'nenhuma', longo: true, roupa: '#7a7f8a' } },
  { id: 'faelyn', nome: 'Faelyn Quickstep', oficio: 'Peasant', raca: 'elfo', empregado: { tipo: 'elfa' } },
]

// Aniversário: a Gabi vai de chapéu de festa listrado, com pompom.
const CHAPEU = ['.......kk.......', '......kYYk......', '......krbk......', '.....krbrbk.....']
const COR_CHAPEU: Record<string, string> = { k: '#1b1410', Y: '#ffd23b', r: '#ff6ab0', b: '#5cc8e6' }

export const retrato = (a: Anao) => {
  const g = dwarfSprite(a.nome, a.oficio, 'neutro', a.visual)
  if (a.id === 'teclados') CHAPEU.forEach((r, y) => [...r].forEach((c, x) => c !== '.' && (g[y][x] = COR_CHAPEU[c])))
  return g
}
export const GABI = ANOES.find((a) => a.id === 'teclados')!

/** Goblin do Tavern Forager (o mesmo sprite de lá): um só rosto, sem expressões. */
export const GOBLIN = compose([[
  '........', '........', '....kkkk', 'kk.kgggg', 'kgkggggg', '.kgggegg', '..kggggg', '...kgkww',
  '...kkggg', '..kccccc', '.kgkcccc', '.kgkcccc', '..kkcccc', '...kcckk', '...kggk.', '...kkkk.',
]], { g: '#6a9a2a', e: '#ff3b2f', w: '#f4ecd8', c: '#5a3a1a' })
/** Goblin só aparece como freguês a partir deste dia (contratado, trabalha desde o dia 14). */
export const GOBLIN_CLIENTE_DESDE = 20
export const ehGoblin = (a: Anao) => a.empregado?.tipo === 'goblin' || a.raca === 'goblin'
/** Goblins, troll, kobolds e elfos: só entram como fregueses do dia GOBLIN_CLIENTE_DESDE. */
export const deFora = (a: Anao) => ehGoblin(a) || !!a.raca
/** Sprite de qualquer um: goblin usa o do Forager; o resto sai do gerador de anões. */
export const spriteDe = (a: Anao, h: Expressao = 'feliz'): Grid => (ehGoblin(a) ? GOBLIN : a.raca === 'troll' ? ORC : a.raca === 'kobold' ? KOBOLD : a.raca === 'elfo' ? ELFO : dwarfSprite(a.nome, a.oficio, h, a.visual))

/** Contratado veste a cor da taverna, a mesma do Henridu: nos anões e humanos troca a roupa; em goblin, kobold, orc e elfo, as cores do pano no sprite pronto. */
export const deUniforme = (a: Anao, cor: string): Grid => {
  if (!ehGoblin(a) && !a.raca) return spriteDe({ ...a, visual: { ...a.visual, roupa: cor } })
  const clara = '#' + [1, 3, 5].map((i) => Math.min(255, parseInt(cor.slice(i, i + 2), 16) + 48).toString(16).padStart(2, '0')).join('') // brilho no ombro do orc
  const pano: Record<string, string> = { '#5a3a1a': cor, '#4a4a52': cor, '#8a8f99': clara, '#2f7a3a': cor, '#6cdc4a': clara }
  return spriteDe(a).map((l) => l.map((c) => (c && pano[c]) ?? c))
}

// ---------------------------------------------------------------- guarda-roupa: a mesma pessoa pode estar no salão mais de uma vez, mas nunca com a mesma roupa
const PANOS = ['#b0302a', '#d8702a', '#d8b03a', '#5a8a2a', '#1f6a4a', '#2f9aa0', '#2f5aa8', '#28305a', '#6a3a9a', '#c05a90', '#6a4224', '#8a8f99', '#e0dccc', '#2a2a30']
const distancia = (a: string, b: string) => Math.hypot(...[1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)))
const CORTES: Pick<Visual, 'cabeca' | 'listras'>[] = [{}, { cabeca: 'capuz' }, { cabeca: 'gorro' }, { listras: true }, { cabeca: 'lenco' }, { cabeca: 'aba' }]
const CORTES_BARBUDO = CORTES.filter((c) => c.cabeca) // a barba cheia cobre o peito: sem nada na cabeça, a troca de roupa mal se vê
const cortesDe = (a: Anao) => (['cheia', 'longa', undefined].includes(a.visual?.barba) ? CORTES_BARBUDO : CORTES)
/** Cores de pano que se distinguem da roupa de sempre dele e, em quem não é anão, da própria pele. */
const panosDe = (a: Anao) => {
  const evita = a.raca === 'troll' ? ['#4a4a52', '#5a7a3a'] : a.raca === 'kobold' ? ['#5a3a1a', '#a8502a'] : a.raca === 'elfo' ? ['#2f7a3a'] : ehGoblin(a) ? ['#5a3a1a', '#6a9a2a'] : [a.visual?.roupa ?? CLOTH[a.oficio] ?? '#7a6a5a']
  return PANOS.filter((p) => evita.every((e) => distancia(p, e) > 45))
}
/** Quantas roupas ele tem. A 0 é a de sempre; as seguintes trocam de cor a cada número e, quando as cores acabam, de corte. */
export const trajesDe = (a: Anao) => 1 + panosDe(a).length * (ehGoblin(a) || a.raca ? 2 : cortesDe(a).length)
/** Uma roupa que ninguém igual a ele está usando: metade das vezes a de sempre, senão uma numa cor que também não está em uso. undefined se já usou todas. */
export function trajeLivre(a: Anao, emUso: number[], sorte = Math.random): number | undefined {
  if (!emUso.includes(0) && sorte() < 0.5) return 0
  const cores = panosDe(a).length, cor = (t: number) => (t ? (t - 1) % cores : -1)
  const livres = Array.from({ length: trajesDe(a) }, (_, t) => t).filter((t) => !emUso.includes(t))
  const vezes = (t: number) => emUso.filter((u) => cor(u) === cor(t)).length, menos = Math.min(...livres.map(vezes))
  const bons = livres.filter((t) => vezes(t) === menos)
  return bons[Math.floor(sorte() * bons.length)]
}
/** O sprite dele com a roupa `t` do guarda-roupa. */
export function vestido(a: Anao, h: Expressao, t = 0): Grid {
  if (!t) return spriteDe(a, h)
  const panos = panosDe(a), cortes = cortesDe(a), k = (t - 1) % panos.length, cor = panos[k], n = Math.floor((t - 1) / panos.length)
  const detalhe = distancia(cor, '#f0e0b0') > 160 ? '#f0e0b0' : '#5a3a1a' // claro no pano escuro, escuro no claro
  if (!ehGoblin(a) && !a.raca) return dwarfSprite(a.nome, a.oficio, h, { ...a.visual, roupa: cor, detalhe, ...cortes[(k + n) % cortes.length] })
  const base = spriteDe(a, h), novo = deUniforme(a, cor)
  return n ? novo.map((l, y) => l.map((c, x) => (y % 3 === 0 && c === cor && base[y][x] !== c ? detalhe : c))) : novo // listras no pano
}

// Sprites do Tavern Forager (os mesmos de lá), para os fregueses de fora.
const grade = (rows: string[], pal: Record<string, string>): Grid => rows.map((r) => [...r].map((c) => (c === '.' ? null : (pal[c] ?? '#1b1410'))))
/** Elfo: alto e esguio, 1 tile de largura e 2 de altura. */
export const ELFO = grade([
  '........', '.....kkk', '....kyyy', '...kyyyy', '...kyyyy', '...kyyss', 'k..kysss', 'ksskyess',
  '.kkkysss', '...kyyss', '...kyykk', '...kykgg', '..kyykgg', '..kykggG', '.kgkgggg', '.kgkgggg',
  '.kgkgGgg', '.kgkgggg', '.kskgggg', '.kkkbbbb', '...kgggg', '...kgggg', '...kgggk', '....kddk',
  '....kddk', '....kddk', '....kddk', '....kddk', '...kDDDk', '...kDDDk', '...kDDDk', '...kkkkk',
].map((r) => r + [...r].reverse().join('')), { y: '#f0e070', s: '#f0c8a0', e: '#1b1410', g: '#2f7a3a', G: '#6cdc4a', b: '#8a5a2a', d: '#5a4a2a', D: '#3a2a18' })
/** Orc do Forager, usado como o troll: 1,5 tile de largura e 2 de altura. */
export const ORC = grade([
  '............', '.......kkkkk', '......kGGGGG', '......kggggg',
  '....k.kkkggg', '....kgkgeggg', '.....kkggggg', '......kgwggg',
  '......kwwkkk', '.......kgggg', '....kkkkkkkk', '...kaAAAAAAA',
  '..kaAAkAAAAA', '..kAAAkAAAAA', '..kkkkkAAAaA', '.kggk.kAAAAA',
  '.kggk.kAAAAA', '.kggk.kAaAAA', '.kggk.kAAAAA', '.kGGk.kmmmmm',
  '.kkkk.kAAAAA', '......kAAkAA', '......kddddk', '......kddddk',
  '......kddddk', '......kddddk', '......kddddk', '......kddddk',
  '.....kDDDDDk', '.....kDDDDDk', '.....kDDDDDk', '.....kkkkkkk',
].map((r) => r + [...r].reverse().join('')), { g: '#5a7a3a', G: '#3e5a28', e: '#ff3b2f', w: '#f4ecd8', A: '#4a4a52', a: '#8a8f99', m: '#6a4a2a', d: '#3a2a18', D: '#2a1e12' })
export const KOBOLD = compose([['........', '..k.....', '..kh....', '...khkkk', '...krrrr', '..krrerr', '..krrrrr', '...krrRR', '....kkkk', '...kbbbb', '..krbbbb', '..krbbbb', '...kbbbb', '....krrk', '....krrk', '....kkkk']], { r: '#a8502a', R: '#d88a5a', h: '#e8d8a8', e: '#ffe14a', b: '#5a3a1a' })

// ---------------------------------------------------------------- chapéus da equipe (dia 25). Linhas de 8 são espelhadas; a última cai na testa.
/** `preco`: paga-se uma vez e o chapéu fica. */
export type Chapeu = { id: string; nome: string; preco: number; g: Grid }
const COR_DO_CHAPEU: Record<string, string> = { r: '#d8303a', R: '#a01c28', w: '#f4f8ff', W: '#c0cce0', y: '#f0c040', Y: '#b8862a', l: '#fff6b0', m: '#8a94a4', M: '#c4ccd8', o: '#e8dcc0', O: '#b8a888', p: '#5a3aa0', P: '#3e2674', b: '#4ab0e8' }
const chapeu = (id: string, nome: string, preco: number, linhas: string[]): Chapeu => ({ id, nome, preco, g: grade(linhas.map((l) => (l.length === 8 ? l + [...l].reverse().join('') : l)), COR_DO_CHAPEU) })
export const CHAPEUS: Chapeu[] = [
  chapeu('natal', 'Santa hat', 100, ['.....kkkkk......', '...kkrrrrrkk....', '..krrrrrrrrrkk..', '..krRrrrrrRkwwk.', '..kRrrrrrrrkwWk.', '.kwwwwwwwwwwkk..', '.kwwWwwWwwWwwwk.', '..kkkkkkkkkkkk..']),
  chapeu('cozinheiro', 'Chef hat', 120, ['...kkkkk', '..kwwwkw', '.kwwwwww', '.kwwWwww', '..kwWwwW', '..kwwwww', '..kWWWWW', '..kkkkkk']),
  chapeu('mineiro', 'Miner helmet', 150, ['....kkkk', '..kkyyyy', '..kyyykk', '.kyyykll', '.kYYYkll', '.kkkkkkk']),
  chapeu('viking', 'Horned helmet', 250, ['.kk.....', 'kook....', 'kook.kkk', 'kOookmmm', '.kOokmMm', '..kkmmmM', '..kyyyyy', '..kkkkkk']),
  chapeu('mago', 'Wizard hat', 300, ['.......k', '......kp', '......kp', '.....kpp', '.....kpy', '....kppp', '...kpypp', '...kyyyy', '.kkPPPPP', '.kkkkkkk']),
  chapeu('palha', 'Straw hat', 60, ['.....kkk', '....kyyy', '...kyyYy', '...krrrr', '.kkyyyYy', 'kyyYyyyy', '.kkkkkkk']),
  chapeu('festa', 'Party hat', 80, ['......ky', '......ky', '......kk', '.....krr', '.....kbb', '....krrr', '....kbbb', '...krrrr', '...kkkkk']),
]
/** Põe o chapéu num sprite: em todas as raças a testa fica na linha 3. O sprite cresce para cima, e os pés ficam no lugar. */
export function comChapeu(g: Grid, id: string): Grid {
  const c = CHAPEUS.find((c) => c.id === id)?.g
  if (!c) return g
  const sobe = Math.max(0, c.length - 4), dx = (g[0].length - c[0].length) >> 1
  const r = [...Array.from({ length: sobe }, () => g[0].map(() => null)), ...g.map((l) => [...l])] as Grid
  c.forEach((l, y) => l.forEach((cor, x) => { if (cor) r[y + sobe + 4 - c.length][x + dx] = cor }))
  return r
}
