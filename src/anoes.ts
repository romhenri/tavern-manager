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
export const HENRIDU: Anao = { id: 'henridu', nome: 'Henridu the Rookie', oficio: 'Forager', visual: { cabelo: '#2b1d1a', pele: '#eec4a0', barba: 'curta', roupa: '#4c6e90' } }

/** Os anões da Taverna do Autômato, agora só moradores da fortaleza. */
export const ANOES: Anao[] = [
  { id: 'hidromel', nome: 'Borin Ironbeard', oficio: 'Miner' },
  { id: 'cerveja', nome: 'Dagna Redhammer', oficio: 'Hammerdwarf' },
  { id: 'grogue', nome: 'Thrain the Grumpy', oficio: 'Metalsmith' },
  { id: 'licor', nome: 'Gimra Stonefoot', oficio: 'Farmer' },
  { id: 'furia', nome: 'Urist Forgelove', oficio: 'Brewer', empregado: { tipo: 'cervejeiro' } },
  { id: 'contra', nome: 'Nali the Contrarian', oficio: 'Axedwarf' },
  { id: 'teclados', nome: 'Gabi of the Keys', oficio: 'Mechanic', visual: { cabelo: '#f8dc8a', barba: 'nenhuma', longo: true, roupa: '#5c3458' } },
  { id: 'nobre', nome: 'Lari the Noble', oficio: 'Noble', visual: { cabelo: '#4a3732', pele: '#fff6dd', barba: 'nenhuma', longo: true, franja: true, roupa: '#bc3c3c' } },
  { id: 'trapacas', nome: 'Arthur the Trickster', oficio: 'Trapaceiro', visual: { cabelo: '#4b3732', barba: 'cheia', oculos: true, roupa: '#32482c' } },
  { id: 'lampadas', nome: 'Rita of the Lamps', oficio: 'Lamplighter', visual: { cabelo: '#4b3732', pele: '#fff6dd', barba: 'nenhuma', longo: true, roupa: '#c4902c' } },
  { id: 'moderado', nome: 'Barios', oficio: 'Trapaceiro', visual: { cabelo: '#4b3732', barba: 'cheia', oculos: true, roupa: '#5d3458' } },
  { id: 'comprido', nome: 'Rômulo the Tall', oficio: 'Farmer', visual: { cabelo: '#6b2d22', barba: 'bigode' } },
  { id: 'mari', nome: 'Mari the Seamstress', oficio: 'Gardener', visual: { cabelo: '#bb3c3c', pele: '#a86a50', barba: 'nenhuma', longo: true, cachos: true, roupa: '#748a48' } },
  { id: 'aquecido', nome: 'Sergio Whiterat', oficio: 'Doctor', visual: { pele: '#fff6dd', barba: 'nenhuma', roupa: '#fef6dd' } },
  { id: 'pontes', nome: 'Mariana the Bridgebuilder', oficio: 'Engineer', visual: { cabelo: '#a76a50', pele: '#fff6dd', barba: 'nenhuma', longo: true, roupa: '#4d6e90' }, empregado: { tipo: 'engenheira' } },
  { id: 'papagaios', nome: 'Gui of the Parrots', oficio: 'Animal Trainer', visual: { cabelo: '#2c1d1a', pele: '#6c2d22', barba: 'nenhuma', roupa: '#758a48' } },
  { id: 'scarlett', nome: 'Scarlett', oficio: 'Dancer', visual: { cabelo: '#bb3d3c', pele: '#edc4a0', barba: 'nenhuma', longo: true, roupa: '#8c2430' } },
  { id: 'formigas', nome: 'The Ant Master', oficio: 'Mestre', visual: { cabelo: '#fef5dd', pele: '#edc3a0', barba: 'curta', roupa: '#6e574a' } },
  // candidatos a ajudante (no fim da lista: não mudam os favoritos de quem já existe)
  { id: 'grikk', nome: 'Grikk Quickfingers', oficio: 'Peasant', empregado: { tipo: 'goblin' } },
  { id: 'elena', nome: 'Elena Penny', oficio: 'Peasant', visual: { humano: true, cabelo: '#4a3732', pele: '#edc39f', barba: 'nenhuma', longo: true, roupa: '#94661c' }, empregado: { tipo: 'humano' } },
  { id: 'bram', nome: 'Bram Goodbrew', oficio: 'Brewer', visual: { cabelo: '#c87c4c', barba: 'cheia', roupa: '#50683a' }, empregado: { tipo: 'bom' } },
  // fregueses de fora (dia 20+): goblins às vezes levam uma gorjeta, o troll come 3 de uma vez
  { id: 'snag', nome: 'Snag the Goblin', oficio: 'Peasant', raca: 'goblin' },
  { id: 'rikket', nome: 'Rikket Shinygrab', oficio: 'Peasant', raca: 'goblin' },
  { id: 'grob', nome: 'Grob the Orc', oficio: 'Peasant', raca: 'troll' },
  { id: 'ziz', nome: 'Ziz the Kobold', oficio: 'Peasant', raca: 'kobold' },
  { id: 'kreeb', nome: 'Kreeb Tunnelnose', oficio: 'Peasant', raca: 'kobold' },
  { id: 'lirael', nome: 'Lirael Moonleaf', oficio: 'Peasant', raca: 'elfo' },
  { id: 'thalion', nome: 'Thalion Silverbough', oficio: 'Peasant', raca: 'elfo' },
  { id: 'torvik', nome: 'Torvik Deepstone', oficio: 'Miner', visual: { cabelo: '#6f574a', barba: 'cheia', roupa: '#6f584a' }, empregado: { tipo: 'mestre' } }, // ex-capataz da mina
  { id: 'murg', nome: 'Murg the Orc', oficio: 'Peasant', raca: 'troll' },
  { id: 'thudda', nome: 'Thudda the Orc', oficio: 'Peasant', raca: 'troll' },
  // doze fregueses novos (no fim da lista: não mudam os favoritos de quem já existe)
  { id: 'orla', nome: 'Orla Brightbraid', oficio: 'Weaver', visual: { cabelo: '#e6b84a', pele: '#edc3a0', barba: 'nenhuma', trancas: true, roupa: '#bb3d3d' } },
  { id: 'durgan', nome: 'Durgan Longbeard', oficio: 'Scholar', visual: { cabelo: '#fef5dc', pele: '#eec4a0', barba: 'longa', roupa: '#2e4464' } },
  { id: 'keldra', nome: 'Keldra One-Eye', oficio: 'Axedwarf', visual: { cabelo: '#8b2430', pele: '#bba78a', barba: 'nenhuma', longo: true, tapaOlho: true, roupa: '#6f584b' } },
  { id: 'bofri', nome: 'Bofri Baldpate', oficio: 'Brewer', visual: { cabelo: '#ba3d3d', pele: '#edc3a0', barba: 'cheia', careca: true, roupa: '#93661c' } },
  { id: 'hesta', nome: 'Hesta Coalhand', oficio: 'Metalsmith', visual: { cabelo: '#2c1d1a', pele: '#8a402a', barba: 'nenhuma', coque: true, roupa: '#a85a36' } },
  { id: 'magnur', nome: 'Magnur Twinbraid', oficio: 'Hunter', visual: { cabelo: '#c87c4c', pele: '#edc3a0', barba: 'trancas', roupa: '#51683a' } },
  { id: 'runa', nome: 'Runa Pagewright', oficio: 'Librarian', visual: { cabelo: '#2c1e1a', pele: '#a86a50', barba: 'nenhuma', coque: true, oculos: true, roupa: '#4d6f90' } },
  { id: 'skorri', nome: 'Skorri Saltbeard', oficio: 'Fisher', visual: { cabelo: '#baa78a', pele: '#bba78a', barba: 'curta', tapaOlho: true, roupa: '#4d6f8f' } },
  { id: 'yrsa', nome: 'Yrsa Snowlock', oficio: 'Miner', visual: { cabelo: '#fef5dd', pele: '#8a402a', barba: 'nenhuma', trancas: true, franja: true, roupa: '#8c5a7c' } },
  { id: 'tormund', nome: 'Tormund Barrelchest', oficio: 'Peasant', visual: { cabelo: '#4a1f1c', pele: '#a86a50', barba: 'trancas', careca: true, roupa: '#c3902c' } },
  { id: 'eydis', nome: 'Eydis Curlhammer', oficio: 'Hunter', visual: { cabelo: '#e5b84a', pele: '#6c2d22', barba: 'nenhuma', longo: true, cachos: true, roupa: '#758948' } },
  { id: 'fargrim', nome: 'Fargrim Mossbeard', oficio: 'Farmer', visual: { cabelo: '#758949', pele: '#eec4a0', barba: 'longa', roupa: '#70584b' } },
]

/** Só ajudantes: não vêm como fregueses. Os quatro primeiros também são artistas, com os mesmos ids do palco. */
export const SO_AJUDANTES: Anao[] = [
  { id: 'tikki', nome: 'Tikki the Kobold', oficio: 'Peasant', raca: 'kobold', empregado: { tipo: 'kobold' } },
  { id: 'brina', nome: 'Brina Off-Key', oficio: 'Peasant', empregado: { tipo: 'cantora' }, visual: { cabelo: '#bb3c3c', barba: 'nenhuma', longo: true, roupa: '#94661c' } },
  { id: 'grumbo', nome: 'Grumbo the Orc', oficio: 'Peasant', raca: 'troll', empregado: { tipo: 'troll' } },
  { id: 'fizz', nome: 'Fizzwick the Fumbler', oficio: 'Peasant', empregado: { tipo: 'mago' }, visual: { cabelo: '#94661c', barba: 'curta', roupa: '#8b5a7c' } },
  { id: 'hilda', nome: 'Hilda Shieldarm', oficio: 'Hammerdwarf', empregado: { tipo: 'guarda' }, visual: { cabelo: '#e5b74a', pele: '#edc3a0', barba: 'nenhuma', longo: true, roupa: '#937962' } },
  { id: 'faelyn', nome: 'Faelyn Quickstep', oficio: 'Peasant', raca: 'elfo', empregado: { tipo: 'elfa' } },
]

// Aniversário: a Gabi vai de chapéu de festa listrado, com pompom.
const CHAPEU = ['.......kk.......', '......kYYk......', '......krbk......', '.....krbrbk.....']
const COR_CHAPEU: Record<string, string> = { k: '#2c1e1b', Y: '#e5b74b', r: '#dc6a54', b: '#8cb0bc' }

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
]], { g: '#768949', e: '#db6a54', w: '#fdf5dc', c: '#4a3732' })
/** Goblin só aparece como freguês a partir deste dia (contratado, trabalha desde o dia 14). */
export const GOBLIN_CLIENTE_DESDE = 20
export const ehGoblin = (a: Anao) => a.empregado?.tipo === 'goblin' || a.raca === 'goblin'
/** Goblins, troll, kobolds e elfos: só entram como fregueses do dia GOBLIN_CLIENTE_DESDE. */
export const deFora = (a: Anao) => ehGoblin(a) || !!a.raca
/** Sprite de qualquer um: goblin usa o do Forager; o resto sai do gerador de anões. */
export const spriteDe = (a: Anao, h: Expressao = 'neutro'): Grid => (ehGoblin(a) ? GOBLIN : a.raca === 'troll' ? ORC : a.raca === 'kobold' ? KOBOLD : a.raca === 'elfo' ? ELFO : dwarfSprite(a.nome, a.oficio, h, a.visual))

/** Contratado veste a cor da taverna, a mesma do Henridu: nos anões e humanos troca a roupa; em goblin, kobold, orc e elfo, as cores do pano no sprite pronto. */
export const deUniforme = (a: Anao, cor: string): Grid => {
  if (!ehGoblin(a) && !a.raca) return spriteDe({ ...a, visual: { ...a.visual, roupa: cor } })
  const clara = '#' + [1, 3, 5].map((i) => Math.min(255, parseInt(cor.slice(i, i + 2), 16) + 48).toString(16).padStart(2, '0')).join('') // brilho no ombro do orc
  const pano: Record<string, string> = { '#4a3732': cor, '#4b3832': cor, '#927962': clara, '#51693a': cor, '#a8b46a': clara }
  return spriteDe(a).map((l) => l.map((c) => (c && pano[c]) ?? c))
}

// ---------------------------------------------------------------- guarda-roupa: a mesma pessoa pode estar no salão mais de uma vez, mas nunca com a mesma roupa
const PANOS = ['#ba3e3d', '#c77c4c', '#e4b74b', '#768849', '#51693b', '#8bb0bc', '#4e6f8f', '#2f4464', '#5c3458', '#8b5b7c', '#6b2d22', '#927962', '#fdf4dc', '#24140f']
const distancia = (a: string, b: string) => Math.hypot(...[1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)))
const CORTES: Pick<Visual, 'cabeca' | 'listras'>[] = [{}, { cabeca: 'capuz' }, { cabeca: 'gorro' }, { listras: true }, { cabeca: 'lenco' }, { cabeca: 'aba' }]
const CORTES_BARBUDO = CORTES.filter((c) => c.cabeca) // a barba cheia cobre o peito: sem nada na cabeça, a troca de roupa mal se vê
const cortesDe = (a: Anao) => (['cheia', 'longa', undefined].includes(a.visual?.barba) ? CORTES_BARBUDO : CORTES)
/** Cores de pano que se distinguem da roupa de sempre dele e, em quem não é anão, da própria pele. */
const panosDe = (a: Anao) => {
  const evita = a.raca === 'troll' ? ['#4b3832', '#76884a'] : a.raca === 'kobold' ? ['#4a3732', '#a75a36'] : a.raca === 'elfo' ? ['#51693a'] : ehGoblin(a) ? ['#4a3732', '#768949'] : [a.visual?.roupa ?? CLOTH[a.oficio] ?? '#6e574a']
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
  const detalhe = distancia(cor, '#f7dc8a') > 160 ? '#f7dc8a' : '#4a3732' // claro no pano escuro, escuro no claro
  if (!ehGoblin(a) && !a.raca) return dwarfSprite(a.nome, a.oficio, h, { ...a.visual, roupa: cor, detalhe, ...cortes[(k + n) % cortes.length] })
  const base = spriteDe(a, h), novo = deUniforme(a, cor)
  return n ? novo.map((l, y) => l.map((c, x) => (y % 3 === 0 && c === cor && base[y][x] !== c ? detalhe : c))) : novo // listras no pano
}

// Sprites do Tavern Forager (os mesmos de lá), para os fregueses de fora.
const grade = (rows: string[], pal: Record<string, string>): Grid => rows.map((r) => [...r].map((c) => (c === '.' ? null : (pal[c] ?? '#2c1e1b'))))
/** Elfo: alto e esguio, 1 tile de largura e 2 de altura. */
export const ELFO = grade([
  '........', '.....kkk', '....kyyy', '...kyyyy', '...kyyyy', '...kyyss', 'k..kysss', 'ksskyess',
  '.kkkysss', '...kyyss', '...kyykk', '...kykgg', '..kyykgg', '..kykggG', '.kgkgggg', '.kgkgggg',
  '.kgkgGgg', '.kgkgggg', '.kskgggg', '.kkkbbbb', '...kgggg', '...kgggg', '...kgggk', '....kddk',
  '....kddk', '....kddk', '....kddk', '....kddk', '...kDDDk', '...kDDDk', '...kDDDk', '...kkkkk',
].map((r) => r + [...r].reverse().join('')), { y: '#f7db8a', s: '#edc3a0', e: '#2c1e1b', g: '#51693a', G: '#a8b46a', b: '#93661c', d: '#70594b', D: '#2d1f1b' })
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
].map((r) => r + [...r].reverse().join('')), { g: '#76884a', G: '#52693b', e: '#db6a54', w: '#fdf5dc', A: '#4b3832', a: '#927962', m: '#70584b', d: '#2d1f1b', D: '#2d1f1c' })
export const KOBOLD = compose([['........', '..k.....', '..kh....', '...khkkk', '...krrrr', '..krrerr', '..krrrrr', '...krrRR', '....kkkk', '...kbbbb', '..krbbbb', '..krbbbb', '...kbbbb', '....krrk', '....krrk', '....kkkk']], { r: '#a75a36', R: '#c77d4c', h: '#ecc39f', e: '#f7db89', b: '#4a3732' })

// ---------------------------------------------------------------- chapéus da equipe (dia 25). Linhas de 8 são espelhadas; a última cai na testa.
/** `preco`: paga-se uma vez e o chapéu fica. */
export type Chapeu = { id: string; nome: string; preco: number; g: Grid }
const COR_DO_CHAPEU: Record<string, string> = { r: '#ba3e3e', R: '#8b2530', w: '#fdf4db', W: '#8bafbc', y: '#e4b64b', Y: '#c3902c', l: '#f6db89', m: '#8bafbb', M: '#baa68a', o: '#fcf4db', O: '#baa689', p: '#5d3558', P: '#5d3559', b: '#8aafbb' }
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
