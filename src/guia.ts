// Guia do jogo em linha do tempo: um divisor por dia e, embaixo, a seção daquele dia.
import './style.css'
import './guia.css'
import { CHANGELING_G, DRACONATO_G, MINOTAURO_G } from './lutadores.ts'
import { ANOES, SO_AJUDANTES, HENRIDU, CHAPEUS, comChapeu, spriteDe, type Anao } from './anoes.ts'
import { DEPOSITO_G, POTES_G, BALCAO_TRIPLO_G, tapeteG, BAU_G, FESTA_G, APOSTAS_G, BALCAO_G, barG, CADEIRA_G, COPO_VAZIO, CURSOR_G, MANCHA_G, MESA_G, PALCO_G, PEGADAS_G, FORNALHA_G, CERVEJARIA_G, LAREIRA_G, BANCO_G, MESA_LONGA_G, REDE_G, DARDOS_G, LEITURA_G, cantoG } from './arte.ts'
import { arteTaverna } from './livre.ts'
import { PALCOS, ARENA_DESDE, DEPOSITO_DESDE, MAX_DEPOSITO, PRECO_LONGA, PRECO_CANTO, POTE_MAX, VARIOS_DESDE, REGRAS_DESDE, TAXA_SERVICO, SEM_GORJETA, TAXAS_DESDE, MARGEM, FAMA_MINIMA, FOME_POR_PONTO, QUEDA_MAX, PLATEIA_CHEIA, FILEIRA_DESDE, LINHAS_DESDE, ANEXO_DESDE, ENTRADAS, PREDIO_DESDE, ANEXOS, DOS_ANEXOS, ESTADIA, QUARTOS, FILA_PORTA_DESDE, FILA_MAX, PACIENCIA_FILA, ESTILO_DESDE, ESTRADA_DESDE, MAX_ENCOMENDAS, NATAL, NATAL_CADA, DESCANSO_FESTA, UNIFORME_DESDE, CHAPEU_DESDE, COR_DESDE, MATERIAL_DESDE, DOIS_ESTILOS_DESDE, PISOS, PAREDES, MADEIRAS, FINANCAS_DESDE, FUNCAO_DESDE, CRESCE, LOTE_CERVEJARIA, DESCONTO_INSUMO, COLHEITA, BRIGA_DESDE, SONO_DESDE, APOSTAS_DESDE, ALQUIMIA_DESDE, DECOR_DESDE, EMPREGADOS_DESDE, ENTRETENIMENTO_DESDE, BARRACA_DESDE, ESCOLHA_DESDE, EXPANSAO_DESDE, FILA_DESDE, GRUPOS_DESDE, BONUS_CADEIRA, ESPECIAIS, precoPronto, CHUVA_DESDE, PUBLICO_DESDE, RECEITAS, GORJETA_DESDE, SUJEIRA_DESDE, VIPS, VIP_DESDE, gostos, DESPENSA, SAFRA_DESDE, MAX_SAFRA } from './regras.ts'
import { CADEADO, ESTRELA, PEPITA, compose, dwarfSprite, icone, svg } from './sprites.ts'

const { props, barraca } = arteTaverna
/** O balão "proibido grupo" do jogo, em tamanho de ícone. */
const SOZINHO_G = compose([['................', '...kkkkkkkkkk...', '..kwwwwwwwwwwk..', '..kwwrrrrrwwwk..', '..kwrwpwrrrwwk..', '..kwrpppwrwrwk..', '..kwrwrwpwprwk..', '..kwrrrwppprwk..', '..kwwrrrrrwwwk..', '..kwwwwwwwwwwk..', '...kkkkwkkkkk...', '.......kk.......', '................', '................', '................', '................']], { w: '#fdf5dc', r: '#b93f3f', p: '#70594c' })
const TAPETE_G = tapeteG()
const henridu = dwarfSprite(HENRIDU.nome, HENRIDU.oficio, 'neutro', HENRIDU.visual)
/** Os dois primeiros fregueses de um prato, pela mesma regra do jogo. */
const comuns = ANOES.filter((a) => !VIPS.includes(a.id)), gosto = gostos(comuns.map((a) => a.id))
const fas = (receita: string) => comuns.filter((a) => gosto[a.id][0] === receita).slice(0, 2).map((a) => a.id)
/** Anão de cara fechada, para "experiência ruim". */
const bravo = (id: string) => { const a = ANOES.find((x) => x.id === id) as Anao; return svg(spriteDe(a, 'bravo'), 24) }
const feliz = (id: string) => { const a = ANOES.find((x) => x.id === id) as Anao; return svg(spriteDe(a), 40) }
const ajudante = (id: string) => svg(spriteDe(SO_AJUDANTES.find((x) => x.id === id)!), 40)
const salaVazia = (a: { nome: string; preco: number; desc: string }) => `<div>${svg(MESA_G, 40)}<span>${a.nome}, ${a.preco}g</span><p>${a.desc}. Guests eat there like in the hall.</p></div>`
const anao = (id: string) => { const a = ANOES.find((x) => x.id === id) as Anao; return svg(spriteDe(a), 40) }

/** As chaves numéricas ordenam o guia por dia de desbloqueio. */
const nomes = (l: { nome: string }[]) => l.map((m) => m.nome).join(', ')
const DIAS: Record<string, string> = {
  1: `<h2 class="painel-titulo">Growth cycle</h2>
    <div class="ciclo">
      <div>${svg(icone('B'), 40)}<span>Food or drink</span><p>Served from your counters.</p></div><i>→</i>
      <div>${anao('hidromel')}<span>Specific clients</span><p>Guests come for their favorites.</p></div><i>→</i>
      <div>${feliz('licor')}<span>Good experience</span><p>Serve guests before they lose patience.</p></div><i>→</i>
      <div><em class="grupo">${anao('furia')}${anao('mari')}${anao('pontes')}</em><span>More clients</span><p>Happy guests raise your popularity, and popularity fills the tavern.</p></div>
    </div>
    <p class="nota">${svg(COPO_VAZIO, 28)} Beer and mead leave an empty cup. Click it. Henridu will clear it so another guest can sit.</p>
    <p class="nota">${svg(ESTRELA, 28)} Fights, thefts, a day rated below 1 star and every ${FOME_POR_PONTO} guests who give up cost 1% of popularity, up to ${QUEDA_MAX}% a day. Break up a fight before furniture breaks and nobody talks about it.</p>
    <p class="nota">${svg(ESTRELA, 28)} A happy VIP, a party or ${PLATEIA_CHEIA} people watching one show win popularity. A day rated 3 stars or more wins back everything it lost and a bit more, and it never drops below ${FAMA_MINIMA}%.</p>`,
  2: `<h2 class="painel-titulo">More counters, more guests</h2>
    <div class="ciclo">
      <div>${svg(BALCAO_G, 40)}<span>Buy a counter</span><p>Each counter holds one kind of dish.</p></div><i>→</i>
      <div><em class="grupo">${svg(icone('B'), 40)}${svg(icone('a'), 40)}</em><span>More food and drink</span><p>Ale on one, apples on another.</p></div><i>→</i>
      <div><em class="grupo">${fas('cerveja').map(anao).join('')}${fas('maca-crua').map(anao).join('')}</em><span>More kinds of guests</span><p>Ale fans and apple fans.</p></div>
    </div>`,
  [SUJEIRA_DESDE]: `<h2 class="painel-titulo">Spills</h2>
    <div class="ilustrada">
      <div class="quadro">${svg(MANCHA_G, 64)}<span class="cursor">${svg(CURSOR_G, 24)}</span></div>
      <div><p>The spills in your tavern can now be cleaned. Guests may leave more.</p><p><b>Click the spill</b> to send Henridu to clean it.</p>
        <p class="fama">${bravo('licor')} <span>Dirt left on the floor lowers the experience</span></p></div>
    </div>`,
  [GORJETA_DESDE]: `<h2 class="painel-titulo">Tips</h2>
    <div class="formula">
      <figure><span class="riscado">${svg(MANCHA_G, 40)}</span><figcaption>No dirt</figcaption></figure><b>+</b>
      <figure>${svg(CADEIRA_G, 40)}<figcaption>A spare chair</figcaption></figure><b>=</b>
      <figure>${feliz('licor')}<figcaption>Good experience</figcaption></figure><b>→</b>
      <figure>${svg(PEPITA, 40)}<figcaption>Bigger tip</figcaption></figure>
    </div>
    <p class="nota">Click the tip to collect it and clear the seat. A clean tavern and shorter waits earn bigger tips. If another clean chair at a table is free when a guest finishes, they leave an extra <b>${BONUS_CADEIRA}g</b>.</p>`,
  [PUBLICO_DESDE]: `<h2 class="painel-titulo">Food and alcohol guests</h2>
    <div class="grupos-mesas">
      <div class="grupo-mesa"><div>${svg(icone('a'), 32)} ${fas('maca-crua').slice(0, 1).map(anao).join('')}</div><strong>Food guests</strong><div>${svg(CADEIRA_G, 32)}${svg(MESA_G, 32)}${svg(CADEIRA_G, 32)}</div></div>
      <div class="grupo-mesa"><div>${svg(icone('B'), 32)} ${fas('cerveja').slice(0, 1).map(anao).join('')}</div><strong>Alcohol guests</strong><div>${svg(CADEIRA_G, 32)}${svg(MESA_G, 32)}${svg(CADEIRA_G, 32)}</div></div>
    </div>
    <p class="nota">Guests prefer separate tables. Drinks without alcohol, like ${svg(icone('J'), 20)} Berry juice, count as food. If food and alcohol guests share a table, their experience suffers and they leave smaller tips. Tables placed together become one shared table. Chairs work on all four sides.</p>`,
  [CHUVA_DESDE]: `<h2 class="painel-titulo">Rain and muddy footprints</h2>
    <div class="ilustrada">
      <div class="quadro">${svg(PEGADAS_G, 64)}<span class="cursor">${svg(CURSOR_G, 24)}</span></div>
      <div><p><span class="icone-chuva" aria-hidden="true">☂</span> Rain can bring muddy footprints into the tavern.</p><p><b>Click each footprint</b> and Henridu will clean it.</p><p class="fama">${bravo('licor')} <span>Dirt left on the floor lowers the experience</span></p></div>
    </div>`,
  [BARRACA_DESDE]: `<h2 class="painel-titulo">Street stall specials</h2>
    <div class="ciclo">
      <div>${svg(barraca, 40)}<span>Street stall</span><p>Some days it shows up on the street.</p></div><i>→</i>
      <div><em class="grupo">${ESPECIAIS.map((e) => svg(icone(e.icone), 32)).join('')}</em><span>One special a day</span><p>Click the stall: ${ESPECIAIS[0].porcoes} ready servings for ${precoPronto(ESPECIAIS[0])}g.</p></div><i>→</i>
      <div><em class="grupo">${VIPS.map(anao).join('')}</em><span>VIPs from day ${VIP_DESDE}</span><p>Each VIP only comes for their own special.</p></div>
    </div>`,
  [VIP_DESDE]: `<h2 class="painel-titulo">VIP guests</h2>
    <div class="vips"><span>${VIPS.map(anao).join('')}</span>
      <p>Look for the crown. VIPs pay <b>double</b> for their order and leave <b>triple</b> the tip. Each one only comes when their special from the street stall is on a counter, and higher popularity brings them in more often.</p>
    </div>`,
  [ESCOLHA_DESDE]: `<h2 class="painel-titulo">Favorite dishes</h2>
    <div class="ciclo">
      <div>${anao(comuns[0].id)}<span>More than one favorite</span><p>A dwarf can like more than one dish.</p></div><i>→</i>
      <div><em class="grupo">${gosto[comuns[0].id].map((id) => svg(icone(RECEITAS.find((r) => r.id === id)!.icone), 32)).join('')}</em><span>Options to choose</span><p>The more of their favorites are on the counters at once, the better.</p></div><i>→</i>
      <div>${svg(ESTRELA, 40)}<span>Happier guest</span><p>They rate their visit higher. The star in the top bar is your rating.</p></div>
    </div>
    <p class="nota">A varied menu pleases everyone: ratings go up with <b>5</b>, <b>9</b> and <b>12</b> different foods and drinks on the counters at once.</p>
    <h2 class="painel-titulo">The tip jar</h2>
    <div class="ciclo">
      <div>${svg(POTES_G[0], 40)}<span>Put it near tables</span><p>Buy it in the Shop, Utility. The yellow square shows which seats it reaches.</p></div><i>→</i>
      <div>${svg(POTES_G[3], 40)}<span>Tips go in</span><p>Guests seated nearby drop their tips in the jar, so nobody else can pocket them. VIPs still leave theirs on the table.</p></div><i>→</i>
      <div>${svg(CURSOR_G, 40)}<span>Click to empty it</span><p>Henridu collects everything at once. A jar with ${POTE_MAX}g is full. What is left goes to you when the day ends.</p></div>
    </div>
    <p class="nota">Later on, goblin guests may rob the fullest jar. Empty it often, or hire security: with a guard around, the jar is never robbed.</p>`,
  [EXPANSAO_DESDE]: `<h2 class="painel-titulo">Bigger tavern</h2>
    <div class="ciclo">
      <div><span class="area-trancada" aria-hidden="true">${svg(CADEADO, 24)}</span><span>Locked area</span><p>The dark, striped parts of the hall.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>Click to unlock</span><p>Its price is written on it. Each new area costs more than the last.</p></div><i>→</i>
      <div><em class="grupo">${svg(MESA_G, 40)}${svg(CADEIRA_G, 40)}</em><span>More room</span><p>Space for more tables and decor.</p></div>
    </div>
    <p class="nota">The camera now also moves up, down and further right: use W/A/S/D, the arrow keys or drag to look around outside. The - and + buttons above the Shop change the zoom: from a close look to two wider views.</p>
    <h2 class="painel-titulo">No room!</h2>
    <div class="ciclo">
      <div><em class="grupo">${fas('cerveja').map(anao).join('')}</em><span>A packed hall</span><p>Far more guests inside than chairs to sit on.</p></div><i>→</i>
      <div>${bravo('licor')}<span>Turns back at the door</span><p>A newcomer sees it from the first step inside and leaves hungry.</p></div><i>→</i>
      <div><em class="grupo">${svg(MESA_G, 40)}${svg(CADEIRA_G, 40)}</em><span>More seats</span><p>Unlock areas and add tables and chairs so everyone fits.</p></div>
    </div>`,
  [FILA_DESDE]: `<h2 class="painel-titulo">Long lines</h2>
    <div class="ciclo">
      <div><em class="grupo">${fas('cerveja').map(anao).join('')}${fas('maca-crua').slice(0, 1).map(anao).join('')}</em><span>Guests standing around</span><p>Waiting for food or a seat.</p></div><i>→</i>
      <div>${bravo('licor')}<span>Newcomers give up</span><p>The longer the line, the more likely they turn back without waiting.</p></div><i>→</i>
      <div>${svg(ESTRELA, 40)}<span>Lower rating</span><p>A guest who waits too long and leaves hungry rates the visit badly. Those who turn back at once don't rate it.</p></div>
    </div>
    <p class="nota">Keep dishes on the counters and seats free so the line stays short.</p>
    <h2 class="painel-titulo">The rug</h2>
    <p class="nota">${svg(TAPETE_G, 28)} A <b>Rug</b> (Shop, Utility) cleans the feet of everyone who steps on it. Put it right at the door and no mud gets in on rainy days.</p>
    <h2 class="painel-titulo">Tip thieves</h2>
    <div class="ciclo">
      <div>${svg(PEPITA, 40)}<span>A tip left on the table</span><p>Waiting for Henridu to collect it.</p></div><i>→</i>
      <div>${anao(comuns[1].id)}<span>Some guests sit right there</span><p>Some pick that very seat and pocket the tip.</p></div><i>→</i>
      <div>${svg(COPO_VAZIO, 40)}<span>Not with dishes</span><p>A table with an empty plate or cup is never taken. Click tips fast!</p></div>
    </div>`,
  [GRUPOS_DESDE]: `<h2 class="painel-titulo">Waiting bench</h2>
    <div class="ciclo">
      <div>${svg(CADEIRA_G, 40)}<span>A chair with no table</span><p>Nobody eats there, but it is a fine place to wait.</p></div><i>→</i>
      <div>${anao(comuns[0].id)}<span>Sits while waiting</span><p>A guest waiting for a seat or food sits down on it.</p></div><i>→</i>
      <div>${svg(ESTRELA, 40)}<span>More patience</span><p>Sitting, they wait much longer before giving up, and the wait hurts their rating less.</p></div>
    </div>
    <h2 class="painel-titulo">Drinking bench</h2>
    <div class="ciclo">
      <div>${svg(BANCO_G, 40)}<span>Build a bench</span><p>The Shop's Furniture tab has a Drinking bench. It needs no table.</p></div><i>→</i>
      <div>${svg(icone('B'), 40)}<span>Drinks only</span><p>Guests who order a drink can sit there. Anyone who wants food still needs a table.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>More room</span><p>Drinkers free up the tables for the hungry ones.</p></div>
    </div>
    <h2 class="painel-titulo">Groups</h2>
    <div class="ciclo">
      <div><em class="grupo">${comuns.slice(0, 2).map((a) => anao(a.id)).join('')}</em><span>They arrive in pairs</span><p>For now, groups are always 2 guests. They come in side by side and wait next to each other.</p></div><i>→</i>
      <div><em class="grupo">${svg(CADEIRA_G, 32)}${svg(MESA_G, 32)}${svg(MESA_G, 32)}${svg(CADEIRA_G, 32)}</em><span>One table for all</span><p>They only sit together. Tables placed side by side count as one. Until there is room, they wait.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>Bigger tips</span><p>Seated together, every one of them tips more.</p></div>
    </div>
    <p class="nota">More tables and chairs, joined into bigger tables, keep groups from waiting.</p>`,
  [ALQUIMIA_DESDE]: `<h2 class="painel-titulo">Alchemy table</h2>
    <div class="ciclo">
      <div>${svg(props['>'], 40)}<span>Pick a drink</span><p>Stout and juice are now brewed here, not bought ready. Ale and mead are still bought ready.</p></div><i>→</i>
      <div>${svg(henridu, 40)}<span>Henridu mixes</span><p>He walks over and mixes it, then it brews for a while.</p></div><i>→</i>
      <div>${svg(icone('m'), 40)}<span>Collect it</span><p>When ready, it waits on the table. Click it to put it on a counter.</p></div>
    </div>
    <p class="nota">Each table brews one drink at a time: buy more tables to brew more at once.</p>
    <h2 class="painel-titulo">Guests who want to be alone</h2>
    <div class="ciclo">
      <div>${svg(SOZINHO_G, 40)}<span>No company, please</span><p>Some guests show this balloon: they came to be alone.</p></div><i>→</i>
      <div><em class="grupo">${svg(barG(false, true), 32)}${svg(barG(true, false), 32)}</em><span>The Bar comes first</span><p>They look for a chair in front of a Bar, or a Drinking bench if they ordered a drink.</p></div><i>→</i>
      <div>${svg(CADEIRA_G, 40)}<span>A table will do</span><p>With no free bar seat they take a table, an empty one if they can, and rate the visit half a star lower.</p></div>
    </div>
    <h2 class="painel-titulo">The dart board</h2>
    <div class="ciclo">
      <div>${svg(DARDOS_G, 40)}<span>Put one up</span><p>New in the Shop, Activities. Leave some free floor in front of it: up to 2 guests play at a time.</p></div><i>→</i>
      <div>${anao(comuns[0].id)}<span>A game while waiting</span><p>Guests waiting for food or a seat play darts, and wait twice as long before giving up.</p></div><i>→</i>
      <div>${svg(ESTRELA, 40)}<span>A smaller crowd</span><p>Players don't count as people standing around, so fewer newcomers turn back.</p></div>
    </div>`,
  [EMPREGADOS_DESDE]: `<h2 class="painel-titulo">Staff</h2>
    <div class="ciclo">
      <div><em class="grupo">${['grikk', 'elena', 'bram'].map((id) => anao(id)).join('')}</em><span>Hire helpers</span><p>A new button at the top right opens the staff panel. It starts with cleaning, and a new job opens every day until day 20.</p></div><i>→</i>
      <div>${svg(MANCHA_G, 40)}<span>They work alone</span><p>The cleaner mops spills and footprints with no clicks. Your staff wear blue, like Henridu. Each person does one job at a time.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>Daily wages</span><p>Anyone can take any job, but each is better at some. More stars work faster and cost more.</p></div>
    </div>
    <p class="nota">Not sure they are worth it? The Employees tab in Finances compares today's team with what the tavern makes.</p>
    <h2 class="painel-titulo">Snow days</h2>
    <div class="ciclo">
      <div>${svg(PEGADAS_G, 40)}<span>It snows</span><p>Some days now bring snow, and few guests leave home in the cold.</p></div><i>→</i>
      <div>${svg(LAREIRA_G, 40)}<span>Build a Fireplace</span><p>Find it in the Shop's Utility tab. One is enough to keep the tavern warm. A Brazier (Decor tab) is a small one: it warms only the seats near it.</p></div><i>→</i>
      <div>${feliz('hidromel')}<span>Warm and full</span><p>With a fireplace, guests keep coming on snowy days as usual.</p></div>
    </div>
    <h2 class="painel-titulo">Groups of up to 3</h2>
    <div class="ciclo">
      <div><em class="grupo">${comuns.slice(0, 3).map((a) => anao(a.id)).join('')}</em><span>Bigger groups</span><p>Groups can now be 2 or 3 guests.</p></div><i>→</i>
      <div><em class="grupo">${svg(CADEIRA_G, 32)}${svg(MESA_G, 32)}${svg(MESA_G, 32)}${svg(CADEIRA_G, 32)}</em><span>Make room</span><p>A group of 3 needs 3 free chairs at the same table, or at tables placed side by side.</p></div>
    </div>`,
  [DECOR_DESDE]: `<h2 class="painel-titulo">A prettier tavern</h2>
    <div class="ciclo">
      <div>${svg(props.l, 40)}<span>Decorate</span><p>Decor from the Shop has always raised popularity. From now on it does more.</p></div><i>→</i>
      <div>${feliz('hidromel')}<span>Nicer visits</span><p>Guests enjoy a well decorated hall: their visit counts for more in your day rating.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>One more round!</span><p>In a pretty tavern, guests sometimes order again before leaving, and the tip grows each round.</p></div>
    </div>
    <p class="nota">The more decor you place, the stronger it gets, up to a limit.</p>
    <h2 class="painel-titulo">The Furnace</h2>
    <div class="ciclo">
      <div>${svg(FORNALHA_G, 40)}<span>Build a Furnace</span><p>The Shop's Workshop tab has a Furnace for fancy dishes: Honey cake, Mushroom pasta and Roast boar.</p></div><i>→</i>
      <div>${svg(henridu, 40)}<span>Prepare</span><p>Like the Alchemy table, someone must prepare it first. Henridu does it, or a cook from day ${FUNCAO_DESDE.cozinha}.</p></div><i>→</i>
      <div>${svg(icone('Q'), 40)}<span>Big profits</span><p>They cost more to cook, but each serving sells for much more than anything bought ready.</p></div>
    </div>
    <h2 class="painel-titulo">The collector</h2>
    <div class="ciclo">
      <div>${svg(PEPITA, 40)}<span>Tips by themselves</span><p>The collector clears a whole table at once, tips and empty dishes, and picks up the coins on your stages.</p></div><i>→</i>
      <div>${anao('grikk')}<span>Fast, not honest</span><p>Grikk is quick and cheap, but pockets part of the tips. Click him and Henridu gets most of it back.</p></div>
    </div>
    <h2 class="painel-titulo">The reading chair</h2>
    <div class="ciclo">
      <div>${svg(LEITURA_G, 40)}<span>No table needed</span><p>New in the Shop, Activities. Put it anywhere in the tavern.</p></div><i>→</i>
      <div>${svg(SOZINHO_G, 40)}<span>Only for one</span><p>Guests who want to be alone pick it before the Bar, for food or drinks. Nobody else sits there.</p></div><i>→</i>
      <div>${svg(ESTRELA, 40)}<span>A better visit</span><p>They don't lose the half star that a shared table costs, and the Bar stays free for others.</p></div>
    </div>`,
  [ENTRETENIMENTO_DESDE]: `<h2 class="painel-titulo">Entertainment</h2>
    <div class="ciclo">
      <div><em class="grupo">${svg(PALCO_G.magia, 40)}${svg(PALCO_G.musica, 40)}${svg(PALCO_G.piadas, 40)}</em><span>Build stages</span><p>The Shop has a new Entertainment tab: magic, music, comedy and teaching stages.</p></div><i>→</i>
      <div>${anao('scarlett')}<span>Hire a performer</span><p>Click a stage to pick who goes on it. Better performers cost more each day.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>One more round!</span><p>A fun show makes guests order again before leaving, and every round leaves a bigger tip.</p></div>
    </div>
    <p class="nota">A famous singer on your stage won't come in as a guest that day. Guests who eat during a good show in the hall also rate their visit higher.</p>
    <p class="nota">While a performer is on stage, many guests waiting for a seat or a dish go watch the show. Better performers draw more of them. They don't get impatient, may leave coins on the stage, and still order as soon as they can.</p>
    <h2 class="painel-titulo">The teachers</h2>
    <div class="ciclo">
      <div>${svg(PALCO_G.ensino, 40)}<span>Teaching stage</span><p>Hire one teacher at a time. The lesson helps the whole tavern while the teacher is on stage.</p></div><i>→</i>
      <div>${svg(MESA_G, 40)}<span>Pick a lesson</span><p>Orsik teaches manners, so guests wait longer. With Maela, food and drinks cook faster. With Brunhild, your staff works faster.</p></div>
    </div>
    <h2 class="painel-titulo">The supplier</h2>
    <div class="ciclo">
      <div>${svg(BALCAO_G, 40)}<span>Running low</span><p>The Staff panel's Supply tab opens today. The supplier watches the counters and restocks them before they run out.</p></div><i>→</i>
      <div>${svg(FORNALHA_G, 40)}<span>Fancy orders</span><p>Drinks and furnace dishes can't be bought ready, so the supplier orders them from Henridu or the cook, then carries them to a counter.</p></div><i>→</i>
      <div>${svg(icone('B'), 40)}<span>Never empty</span><p>A counter that empties while the supplier works gets the same dish again, unless another counter already has it. One that was already empty only gets a dish from Food storage that no other counter has.</p></div>
    </div>
    <p class="nota">Restocks are paid from your gold, so keep some coins in the till.</p>
    <h2 class="painel-titulo">Groups of up to 4</h2>
    <div class="ciclo">
      <div><em class="grupo">${comuns.slice(0, 4).map((a) => anao(a.id)).join('')}</em><span>Bigger groups</span><p>Groups can now be 2, 3 or 4 guests.</p></div><i>→</i>
      <div><em class="grupo">${svg(CADEIRA_G, 32)}${svg(MESA_G, 32)}${svg(MESA_G, 32)}${svg(CADEIRA_G, 32)}</em><span>Make room</span><p>A group of 4 needs 4 free chairs together. Join tables side by side to fit them all.</p></div>
    </div>`,
  [BRIGA_DESDE]: `<h2 class="painel-titulo">Tavern fights</h2>
    <div class="ciclo">
      <div><em class="grupo">${bravo(comuns[1].id)}${bravo(comuns[3].id)}</em><span>A fight!</span><p>Two guests who drink alcohol may start a fight when the house is busy.</p></div><i>→</i>
      <div>${svg(CURSOR_G, 40)}<span>Click the cloud</span><p>Henridu drops everything and runs to break it up. After 4 seconds, a piece of furniture breaks.</p></div><i>→</i>
      <div>${svg(CADEIRA_G, 40)}<span>Too late?</span><p>After 8 seconds another piece breaks, both leave, and everyone inside rates their visit 1 point lower.</p></div>
    </div>
    <p class="nota">Click a broken piece to fix it for half its price. Nobody can use it until then.</p>
    <h2 class="painel-titulo">The cook</h2>
    <div class="ciclo">
      <div>${anao('bram')}<span>Hire a cook</span><p>The cook prepares everything at the Furnace and the Alchemy table, so Henridu stays free. Spoiled food goes out too.</p></div><i>→</i>
      <div>${ajudante('brina')}<span>A new face</span><p>Brina can't sing, but she cooks well and has a way with plants. From now on, one new person can join the staff each day until day 20.</p></div>
    </div>
    <h2 class="painel-titulo">The long table</h2>
    <div class="ciclo">
      <div>${svg(MESA_LONGA_G, 40)}<span>Room for six</span><p>New in the Shop, Furniture, for ${PRECO_LONGA}g. It takes the room of two Tables and has the same six seats.</p></div><i>→</i>
      <div><em class="grupo">${comuns.slice(0, 3).map((a) => anao(a.id)).join('')}</em><span>Groups sit there first</span><p>A group picks a Long table with room for everyone before any other table.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>Bigger tips</span><p>Everyone in a group tips 50% more there, on top of the usual group bonus. A guest alone tips as usual.</p></div>
    </div>`,
  [SONO_DESDE]: `<h2 class="painel-titulo">Sleepy drinkers</h2>
    <div class="ciclo">
      <div>${svg(icone('B'), 40)}<span>One too many</span><p>After an ale, mead or stout, some guests fall asleep in their chair.</p></div><i>→</i>
      <div>${svg(CURSOR_G, 40)}<span>Wake them</span><p>Click to free the seat right away. They leave no tip.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>Or let them nap</span><p>They keep the seat for 20 seconds, then leave a double tip.</p></div>
    </div>
    <h2 class="painel-titulo">The abandoned farm</h2>
    <div class="ciclo">
      <div>${svg(PEPITA, 40)}<span>Buy a plot</span><p>Six plots to the right of the tavern. A back door opens with the first one. Unlock the middle right hall area to get there.</p></div><i>→</i>
      <div><em class="grupo">${svg(icone('g'), 32)}${svg(MESA_G, 32)}${svg(PALCO_G.musica, 32)}</em><span>Choose its use</span><p>A patio for tables, chairs and decor, a big stage for two performers (two side by side join into a giant one for four), or a crop field, bee hives or a chicken coop.</p></div><i>→</i>
      <div>${svg(CURSOR_G, 40)}<span>Work the field</span><p>Click to plant, click to water, wait ${CRESCE} seconds, then click to harvest ${COLHEITA} servings onto a counter.</p></div>
    </div>
    <p class="nota">Every plot you own is lit at night, with lamp posts along the outer edge. Patios next to each other join into one floor. Every plot you own makes the next one cost 150g more. The Zone button, next to Sell and Arrange, turns a plot into something else for half the price of a new one. The camera now goes 5 tiles further in every direction, and the - button has one more step that shows almost all your land at once.</p>
    <h2 class="painel-titulo">From the farm to the counter</h2>
    <div class="ciclo">
      <div><em class="grupo">${svg(icone('trigo'), 32)}${svg(icone('uva'), 32)}${svg(icone('mel'), 32)}${svg(icone('ovo'), 32)}</em><span>Raw material</span><p>Barley, wheat and grapes grow on crop fields. Bees make honey and chickens lay eggs on their own plots.</p></div><i>→</i>
      <div>${svg(BAU_G, 40)}<span>Storage</span><p>Room for ${DESPENSA} of each, plus ${MAX_DEPOSITO} for every Food storage.</p></div><i>→</i>
      <div><em class="grupo">${svg(icone('pao'), 32)}${svg(icone('cerveja-trigo'), 32)}</em><span>Cook it</span><p>Recipes made with your own material cost ${DESCONTO_INSUMO * 100}% less. A supplier cooks and restocks from it.</p></div>
    </div>
    <p class="nota">Grapes go to the winery: with them in storage, a batch of wine comes out double.</p>
    <h2 class="painel-titulo">The farmer</h2>
    <div class="ciclo">
      <div>${ajudante('tikki')}<span>Tikki</span><p>Fast, cheap and dumb: 1 in 4 jobs goes wrong. Brina is just as fast and gets it right, for more gold.</p></div><i>→</i>
      <div>${svg(icone('g'), 40)}<span>The field runs itself</span><p>Plant a field once. The farmer waters it, harvests it and plants the same crop again, paying for the seeds.</p></div>
    </div>
    <p class="nota">When you harvest, the food goes to the counter that already has the dish, if it has room. A free counter only gets a dish that no other counter has. The farmer never takes a free counter: without one that already has the dish and room, the crop waits in the field until you harvest it. From day ${DEPOSITO_DESDE}, a Food storage can take it too. Performers can't be on stage and on staff at once.</p>`,
  [APOSTAS_DESDE]: `<h2 class="painel-titulo">The gambling table</h2>
    <div class="ciclo">
      <div>${svg(APOSTAS_G, 40)}<span>Buy the table</span><p>It is in the Shop's Activities tab. Put chairs around it, up to 4.</p></div><i>→</i>
      <div>${svg(icone('B'), 40)}<span>Drink and play</span><p>Only guests who drink alcohol sit there, and they stay twice as long.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>The house wins</span><p>With 2 or more players, you keep 20% of every bet.</p></div>
    </div>
    <p class="nota">Any game can end in a fight. If nobody stops it fast, the table itself may break.</p>
    <h2 class="painel-titulo">Security</h2>
    <div class="ciclo">
      <div>${svg(PEPITA, 40)}<span>Order in the house</span><p>Security runs to break up fights, wakes a sleeper when a waiting guest needs the seat, and gets back most of what a goblin on your staff pockets.</p></div><i>→</i>
      <div>${ajudante('grumbo')}<span>Grumbo</span><p>The most expensive, and the best: with him at work, no fight even starts.</p></div>
    </div>
    <p class="nota">From day 20, security also stops goblin guests from robbing the tip jar, and often catches them taking tips from tables.</p>
    <h2 class="painel-titulo">The food storage</h2>
    <div class="ciclo">
      <div>${svg(DEPOSITO_G, 40)}<span>One dish, ${MAX_DEPOSITO} servings</span><p>New in the Shop, Utility. When the counter with a dish is full, new batches of it go to the storage: crops, drinks, wine, fish, anything you make. Without a storage, the batch waits for room.</p></div><i>→</i>
      <div>${svg(BALCAO_G, 40)}<span>Back to a counter</span><p>Guests only take food from counters. Click the storage to move servings to one. A supplier does it for you, for free, before buying more.</p></div>
    </div>
    <p class="nota">The farmer also harvests into a storage, even an empty one.</p>
    <h2 class="painel-titulo">The brewing vat</h2>
    <div class="ciclo">
      <div>${svg(CERVEJARIA_G, 40)}<span>Brew your own beer</span><p>New in the Shop, Workshop. It makes Ale and Dwarven stout, ${LOTE_CERVEJARIA} batches at a time.</p></div><i>→</i>
      <div>${svg(icone('cevada'), 40)}<span>Grow barley</span><p>Harvested barley goes to storage. Ale and Dwarven stout made with it cost ${DESCONTO_INSUMO * 100}% less.</p></div><i>→</i>
      <div><em class="grupo">${svg(icone('B'), 32)}${svg(icone('S'), 32)}</em><span>Stock the counters</span><p>The cook or your supplier brews from storage and carries it over.</p></div>
    </div>
    <p class="nota">Henridu or the cook prepares it, like the Alchemy table. When ale or stout runs low on a counter, the cook brews more without being asked and carries it over. If you also have a supplier, the supplier orders it from the vat and does the carrying.</p>`,
  [FUNCAO_DESDE.conserto]: `<h2 class="painel-titulo">Repairs</h2>
    <div class="ciclo">
      <div>${svg(CADEIRA_G, 40)}<span>Broken furniture</span><p>Someone on repairs fixes what fights break, at the usual price, with no clicks.</p></div><i>→</i>
      <div>${ajudante('fizz')}<span>Free magic</span><p>Fizzwick repairs for free, but 1 in 4 tries fails. Torvik is much faster and always gets it right.</p></div>
    </div>
    <h2 class="painel-titulo">Outsiders</h2>
    <div class="ciclo">
      <div><em class="grupo">${anao('snag')}${anao('lirael')}</em><span>Goblins and elves</span><p>Goblins eat fast but may steal tips. Elves pay 4 times the price. One in three dwarves dislikes sharing the hall with them: a worse visit and no tip.</p></div><i>→</i>
      <div>${anao('grob')}<span>Orcs</span><p>They buy 3 servings at once, and their weight may break a chair or a table.</p></div><i>→</i>
      <div>${anao('ziz')}<span>Kobolds</span><p>They stay long after eating and never tip.</p></div>
    </div>
    <h2 class="painel-titulo">Policies</h2>
    <div class="ciclo">
      <div>${svg(PALCO_G.musica, 40)}<span>The show crowd</span><p>Some guests now come only for the show. They buy nothing, take up room and leave coins on the stage.</p></div><i>→</i>
      <div>${svg(CURSOR_G, 40)}<span>Set your rules</span><p>The Policies button at the top right bans or allows alcohol, the show crowd and each kind of outsider.</p></div><i>→</i>
      <div>${svg(icone('B'), 40)}<span>Find your style</span><p>Every ban gives something back. No alcohol: more families. No show crowd: better tips during a show. No goblins: dwarves tip 50% more. No elves: dwarves buy 2 servings.</p></div>
    </div>`,
  [FILA_PORTA_DESDE]: `<h2 class="painel-titulo">A line at the door</h2>
    <div class="ciclo">
      <div><em class="grupo">${anao('elena')}${anao('bram')}${anao('torvik')}</em><span>Full house</span><p>When the tavern is full, up to ${FILA_MAX} guests now line up outside instead of leaving.</p></div><i>→</i>
      <div>${svg(CADEIRA_G, 40)}<span>A seat opens</span><p>The next guest walks straight in. After ${PACIENCIA_FILA} seconds they give up, without rating you.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>Time to grow</span><p>A line all day long means more tables would pay off.</p></div>
    </div>
    <h2 class="painel-titulo">The hammock</h2>
    <div class="ciclo">
      <div>${svg(REDE_G, 40)}<span>Hang one up</span><p>New in the Shop, Activities. Each Hammock holds one sleeper.</p></div><i>→</i>
      <div>${svg(CADEIRA_G, 40)}<span>The seat is free</span><p>A guest who drank too much walks to a free Hammock. Clear the empty cup and someone else can sit down.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>Still a double tip</span><p>After the nap, the double tip goes straight to your gold, so nobody can take it. Click to wake them early, with no tip.</p></div>
    </div>`,
  [ESTILO_DESDE]: `<h2 class="painel-titulo">Make it yours</h2>
    <div class="ciclo">
      <div>${svg(CURSOR_G, 40)}<span>Customize</span><p>A new button at the top right. Name your tavern: it goes on a sign on the back wall. You can change it any time.</p></div><i>→</i>
      <div><em class="grupo">${svg(icone('B'), 32)}${svg(icone('Q'), 32)}${svg(PALCO_G.musica, 32)}</em><span>Pick a subtitle</span><p>Bar, Restaurant, Entertainment, Gambling or Cultures. Half of your new guests come because of it.</p></div>
    </div>
    <p class="nota">Entertainment needs a performer on stage, and Gambling needs a gambling table: its players bet double. Cultures brings goblins, orcs, elves and kobolds, unless you banned them.</p>
    <h2 class="painel-titulo">More farm plots</h2>
    <p class="nota">The land goes further to the left and to the right, with 14 more plots for sale: a row above the farm, a row below it and two new columns to the right. Click a price to buy one. Zoom out once more to see the whole map at once, with no need to move the camera.</p>
    <h2 class="painel-titulo">Inventory</h2>
    <div class="ciclo">
      <div>${svg(BAU_G, 40)}<span>The chest</span><p>A new button at the left, below your gold. It shows all the food on your counters and in storage, and what is ready to collect from your stations, your farm and the building above. Click a dish there to collect it.</p></div>
    </div>`,
  [ESTRADA_DESDE]: `<h2 class="painel-titulo">East road</h2>
    <p class="nota">Build a road at the far right, past the farm. Guests who come for the show arrive and leave by it, through your back door. It does not bring more guests.</p>
    <h2 class="painel-titulo">The corner bar</h2>
    <div class="ciclo">
      <div>${svg(cantoG(), 40)}<span>Turn the corner</span><p>New in the Shop, Furniture, for ${PRECO_CANTO}g. Put it at the end of a Bar. Flip it to turn the other way.</p></div><i>→</i>
      <div>${svg(CADEIRA_G, 40)}<span>Three seats</span><p>One in front and two on the outer side. Guests who want to be alone like them as much as any bar seat.</p></div>
    </div>`,
  [UNIFORME_DESDE]: `<h2 class="painel-titulo">Employees</h2>
    <div class="ciclo">
      <div>${svg(henridu, 40)}<span>Uniform</span><p>A new tab in Customize. Eight colors for the clothes of Henridu and all your staff and for the sign. Default means no uniform.</p></div>
    </div>
    <h2 class="painel-titulo">Main entry</h2>
    <p class="nota">Click the front door to make it bigger, for ${ENTRADAS.duas.preco}g: two double doors, one to come in and one to go out, or a big one with four leaves. Both keep those who come in out of the way of those who leave, and need the bottom left hall area. Changing it later costs half, and going back to the double door is free.</p>
    <h2 class="painel-titulo">Parties</h2>
    <div class="ciclo">
      <div>${svg(FESTA_G['arvore-natal'], 40)}<span>Holidays</span><p>Christmas is on day ${NATAL} and every ${NATAL_CADA} days after that, always with snow. Fire Day comes every 10 days. Each one asks for decor and food on your counters, and Christmas also for Santa hats.</p></div><i>→</i>
      <div>${svg(FESTA_G.estandarte, 40)}<span>Be ready</span><p>With everything in place, twice the guests come until closing time and tips are 50% bigger, or doubled at Christmas. If not, the day is much emptier. You can still finish it during the day. Party decor is sold only in the Parties panel and lasts one day.</p></div><i>→</i>
      <div>${svg(FESTA_G.baloes, 40)}<span>Make a party</span><p>Gather what a birthday, a harvest feast or an ale festival asks for and start it when you like, once every ${DESCANSO_FESTA} days.</p></div>
    </div>`,
  [CHAPEU_DESDE]: `<h2 class="painel-titulo">Hats</h2>
    <div class="ciclo">
      <div><em class="grupo">${CHAPEUS.slice(0, 4).map((c) => svg(comChapeu(henridu, c.id), 40)).join('')}</em><span>Dress your staff</span><p>In Customize, Employees: ${nomes(CHAPEUS)}. Henridu and all your staff wear the same one. Each hat is paid for once and is yours forever.</p></div>
    </div>
    <p class="nota">Christmas only starts with the Santa hat on.</p>`,
  [COR_DESDE]: `<h2 class="painel-titulo">Colors</h2>
    <div class="ciclo">
      <div>${svg(PALCO_G.musica, 40)}<span>Stages</span><p>One color for all the curtains, or Default to keep the color of each stage.</p></div>
      <div>${svg(TAPETE_G, 40)}<span>Carpets and beds</span><p>One color for the Carpet floor and the rugs in your rooms, and another for the blankets on the beds.</p></div>
      <div>${svg(LAREIRA_G, 40)}<span>Light</span><p>By default, lamps only light up at night. Pick a color and every tavern lamp stays on day and night.</p></div>
    </div>
    <h2 class="painel-titulo">Triple counter</h2>
    <div class="ciclo">
      <div>${svg(BALCAO_TRIPLO_G, 40)}<span>Three dishes</span><p>New in the Shop, Workshop: one counter that holds three different dishes at the same time, in the room of two counters. Click a third of it to fill or restock that dish.</p></div>
    </div>`,
  [MATERIAL_DESDE]: `<h2 class="painel-titulo">New materials</h2>
    <div class="ciclo">
      <div>${svg(MESA_G, 40)}<span>Redecorate</span><p>Every change costs gold. Floor: ${nomes(PISOS)}. Walls: ${nomes(PAREDES)}. Furniture: ${nomes(MADEIRAS)}.</p></div>
    </div>`,
  [DOIS_ESTILOS_DESDE]: `<h2 class="painel-titulo">Two subtitles</h2>
    <div class="ciclo">
      <div><em class="grupo">${svg(icone('B'), 32)}${svg(icone('Q'), 32)}</em><span>Bar & Restaurant</span><p>Pick a second subtitle. The guests who come for them are split between the two.</p></div>
    </div>
    <h2 class="painel-titulo">Food orders</h2>
    <div class="ciclo">
      <div>${svg(BAU_G, 40)}<span>Open the chest</span><p>A new Orders tab. It has ${MAX_ENCOMENDAS} orders a day. They are good until closing time, and every morning brings new ones.</p></div><i>→</i>
      <div><em class="grupo">${['Q', 'S', 'V', 'X'].map((i) => svg(icone(i), 32)).join('')}</em><span>Make fine food</span><p>Furnace dishes, alchemy drinks, wine and fish pay 2.5 times the normal price. Other food pays 1.5 times.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>Deliver</span><p>Click an order when the servings are on your counters or in storage: the food goes and the gold comes at once.</p></div>
    </div>`,
  [VARIOS_DESDE]: `<h2 class="painel-titulo">A bigger team</h2>
    <div class="ciclo">
      <div><em class="grupo">${anao('grikk')}${anao('elena')}</em><span>Same job, more hands</span><p>You can now hire several helpers for the same job, like two cleaners or two collectors.</p></div><i>→</i>
      <div>${svg(MANCHA_G, 40)}<span>They split the work</span><p>Each one goes for something different, and waits in a spot of their own.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>Everyone gets paid</span><p>See if it pays off in the Employees tab of Finances. Click someone hired to dismiss them.</p></div>
    </div>
    <h2 class="painel-titulo">Looking for work</h2>
    <div class="ciclo">
      <div>${anao('furia')}<span>Urist</span><p>Best at cooking.</p></div>
      <div>${anao('pontes')}<span>Mariana</span><p>Best at repairs.</p></div>
      <div>${ajudante('hilda')}<span>Hilda</span><p>Best at security.</p></div>
      <div>${ajudante('faelyn')}<span>Faelyn</span><p>Best at collecting and farming, and never steals.</p></div>
    </div>`,
  [REGRAS_DESDE]: `<h2 class="painel-titulo">House rules</h2>
    <div class="ciclo">
      <div>${svg(PEPITA, 40)}<span>Free tips</span><p>As always: happy guests leave more, but someone must collect it before it gets stolen.</p></div>
      <div>${svg(BAU_G, 40)}<span>Service charge</span><p>${TAXA_SERVICO * 100}% on every bill, straight to your gold. Nothing to steal, but no big tips either.</p></div>
      <div>${feliz('hidromel')}<span>No tipping</span><p>Nobody tips, and ${Math.round((SEM_GORJETA - 1) * 100)}% more guests come. Good with seats to spare.</p></div>
    </div>
    <p class="nota">Choose in the House rules tab of Policies. You can change it at any time, and it takes effect right away. Without tips, guests still leave a cup or a plate on the table to clear.</p>`,
  [TAXAS_DESDE]: `<h2 class="painel-titulo">Taxes</h2>
    <div class="ciclo">
      <div>${svg(PEPITA, 40)}<span>Set your prices</span><p>A new tab in Finances, with one profit margin each for food, drinks and entertainment: from ${MARGEM.min}% to +${MARGEM.max}% on top of the usual price. Entertainment covers rooms, betting and the coins thrown at the show.</p></div><i>→</i>
      <div><em class="grupo">${anao('furia')}${anao('mari')}${anao('pontes')}</em><span>Watch who comes</span><p>The more you add, the fewer people buy. Each one has a hidden margin that earns the most, and it moves a little every day.</p></div><i>→</i>
      <div>${svg(ESTRELA, 40)}<span>Adjust</span><p>The table shows what each day sold and earned. Tavern too full? Raise prices: fewer guests, more gold from each one.</p></div>
    </div>
    <p class="nota">Elves hardly look at the price. Goblins and kobolds count every coin. VIPs pay anything.</p>`,
  [ANEXO_DESDE]: `<h2 class="painel-titulo">Build above and below</h2>
    <div class="ciclo">
      ${ANEXOS.filter((a) => a.lado === 'cima').map((a) => { const r = DOS_ANEXOS.find((x) => x.id === a.uso); return !r ? salaVazia(a) : `<div>${svg(icone(r.icone), 40)}<span>${a.nome}, ${a.preco}g</span><p>${a.desc}. A batch of ${r.porcoes} every ${r.tempo}s, ${r.preco}g each. Click it when it is ready.</p></div>` }).join('<i>or</i>')}
    </div>
    <div class="ciclo">
      ${ANEXOS.filter((a) => a.lado === 'baixo').map((a) => { const e = ESTADIA[a.uso as keyof typeof ESTADIA]; return !e ? salaVazia(a) : `<div>${svg(a.uso === 'casais' ? icone('V') : props.k, 40)}<span>${a.nome}, ${a.preco}g</span><p>${a.desc}. ${QUARTOS} rooms, ${e.preco}g per guest for ${e.tempo}s.</p></div>` }).join('<i>or</i>')}
    </div>
    <p class="nota">Three plots on each side, bought one by one. The Zone button changes one later for half the price of a new one: what was there is lost, and the furniture has to go first if its floor goes away. A door needs the hall area next to it unlocked. Couples only come if you serve alcohol. More of them come while a show is on. Keep a counter free for the wine or the fish: a supplier brings each batch to it without a click.</p>
    <p class="nota">Next to a plot with the same use you can expand it (one bigger room, one bigger batch) or build a new one with its own door. An empty room has walls and a door. Expanding the main room takes the wall down, and the tavern itself gets bigger.</p>`,
  [ARENA_DESDE]: `<h2 class="painel-titulo">The arena</h2>
    <div class="ciclo">
      <div>${svg(PALCO_G.arena, 56)}<span>Build it</span><p>New in the Shop, Entertainment, for ${PALCOS.find((p) => p.k === 'arena')!.preco}g. It takes up a lot of floor: leave room in front for the crowd. A big one, with a sand, grass or stone floor, can be built on a farm plot.</p></div><i>→</i>
      <div><em class="grupo">${svg(DRACONATO_G, 40)}${svg(MINOTAURO_G, 48)}</em><span>Hire two fighters</span><p>A halfling, a changeling, a tabaxi, a dragonborn, a minotaur or one of three dwarves. The best ones cost more each day, and one alone does not fight.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>Knockout!</span><p>A crowd comes just to watch and throws coins after every fight. The more people watching and the better the fighters, the more it pays.</p></div>
    </div>
    <div class="ciclo">
      <div>${svg(CHANGELING_G, 40)}<span>The changeling's trick</span><p>The changeling turns into its rival. It costs less than the big fighters and fights as well as whoever is on the other side.</p></div></div>`,
  [SAFRA_DESDE]: `<h2 class="painel-titulo">Harvest orders</h2>
    <div class="ciclo">
      <div>${svg(BAU_G, 40)}<span>Open the chest</span><p>A new Harvest orders tab, with ${MAX_SAFRA} orders a day. They are good until closing time, and every morning brings new ones.</p></div><i>→</i>
      <div><em class="grupo">${(['cevada', 'trigo', 'uva', 'mel', 'ovo'] as const).map((i) => svg(icone(i), 32)).join('')}</em><span>Fill your storage</span><p>They ask for barley, wheat, grapes, honey or eggs, just as they come from the farm.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>Deliver</span><p>Click an order when your storage has enough: the goods go and the gold comes at once.</p></div>
    </div>`,
  [FILEIRA_DESDE]: `<h2 class="painel-titulo">A second row of rooms</h2>
    <p class="nota">Three more plots above and three more below, right behind the ones you already have, with the same uses and prices. A plot goes on sale once you own the one in front of it.</p>
    <p class="nota">Wine, fish and guest rooms work behind anything. An empty room needs an empty room or the main room in front, so people can walk to its door. The main room only grows from the main room: use the Zone button to turn an empty room into it.</p>`,
  [LINHAS_DESDE]: `<h2 class="painel-titulo">Even more farm plots</h2>
    <p class="nota">Fifteen more plots for the farm: a row at the very top, a row at the very bottom and a new column on the right. They work like all the others.</p>`,
  [PREDIO_DESDE]: `<h2 class="painel-titulo">The building across the street</h2>
    <div class="ciclo">
      <div>${svg(PEPITA, 40)}<span>Buy a house</span><p>The five houses across the street go on sale, one by one. Together they make one building, and each part has its own door to the street.</p></div><i>→</i>
      <div><em class="grupo">${svg(icone('V'), 32)}${svg(icone('X'), 32)}${svg(props.k, 32)}${svg(MESA_G, 32)}</em><span>Choose its use</span><p>${ANEXOS.filter((a) => a.lado === 'oeste').map((a) => `${a.nome}, ${a.preco}g`).join('. ')}.</p></div><i>→</i>
      <div>${svg(CURSOR_G, 40)}<span>Use it</span><p>It works like the rooms of the tavern. Henridu or a supplier crosses the street for the wine and the fish, and guests walk there by themselves.</p></div>
    </div>`,
}

document.querySelector<HTMLElement>('#guia')!.innerHTML = `
  <header class="topo">
    <div class="marca">${svg(henridu, 72)}<div><p class="sobre">Henridu's</p><h1>Tavern Manager</h1><p class="lema">Cook, serve, clean, decorate. Fill your tavern with dwarves.</p></div></div>
    <a class="btn btn-gold" href="/">Play</a>
  </header>
  ${Object.entries(DIAS).map(([d, conteudo]) => `<div class="divisor"><span>Day ${d}</span></div>\n  <section class="painel">${conteudo}</section>`).join('\n  ')}`
