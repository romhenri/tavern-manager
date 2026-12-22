// Guia do jogo em linha do tempo: um divisor por dia e, embaixo, a seção daquele dia.
import './style.css'
import './guia.css'
import { ANOES, ARTISTAS_AJUDANTES, HENRIDU, spriteDe, type Anao } from './anoes.ts'
import { APOSTAS_G, BALCAO_G, barG, CADEIRA_G, COPO_VAZIO, CURSOR_G, MANCHA_G, MESA_G, PALCO_G, PEGADAS_G, FORNALHA_G, LAREIRA_G, BANCO_G } from './arte.ts'
import { arteTaverna } from './livre.ts'
import { ANEXO_DESDE, ANEXOS, DOS_ANEXOS, ESTADIA, QUARTOS, FILA_PORTA_DESDE, FILA_MAX, PACIENCIA_FILA, ESTILO_DESDE, COR_DESDE, MATERIAL_DESDE, DOIS_ESTILOS_DESDE, PISOS, PAREDES, MADEIRAS, FINANCAS_DESDE, FUNCAO_DESDE, CRESCE, COLHEITA, BRIGA_DESDE, SONO_DESDE, APOSTAS_DESDE, ALQUIMIA_DESDE, DECOR_DESDE, EMPREGADOS_DESDE, ENTRETENIMENTO_DESDE, BARRACA_DESDE, ESCOLHA_DESDE, EXPANSAO_DESDE, FILA_DESDE, GRUPOS_DESDE, BONUS_CADEIRA, ESPECIAIS, precoPronto, CHUVA_DESDE, PUBLICO_DESDE, RECEITAS, GORJETA_DESDE, SUJEIRA_DESDE, VIPS, VIP_DESDE, gostos } from './regras.ts'
import { CADEADO, ESTRELA, PEPITA, compose, dwarfSprite, icone, svg } from './sprites.ts'

const { props, barraca } = arteTaverna
/** O balão "proibido grupo" do jogo, em tamanho de ícone. */
const SOZINHO_G = compose([['................', '...kkkkkkkkkk...', '..kwwwwwwwwwwk..', '..kwwrrrrrwwwk..', '..kwrwpwrrrwwk..', '..kwrpppwrwrwk..', '..kwrwrwpwprwk..', '..kwrrrwppprwk..', '..kwwrrrrrwwwk..', '..kwwwwwwwwwwk..', '...kkkkwkkkkk...', '.......kk.......', '................', '................', '................', '................']], { w: '#f4ecd8', r: '#e02a3a', p: '#3d322a' })
const henridu = dwarfSprite(HENRIDU.nome, HENRIDU.oficio, 'feliz', HENRIDU.visual)
/** Os dois primeiros fregueses de um prato, pela mesma regra do jogo. */
const comuns = ANOES.filter((a) => !VIPS.includes(a.id)), gosto = gostos(comuns.map((a) => a.id))
const fas = (receita: string) => comuns.filter((a) => gosto[a.id][0] === receita).slice(0, 2).map((a) => a.id)
/** Anão de cara fechada, para "experiência ruim". */
const bravo = (id: string) => { const a = ANOES.find((x) => x.id === id) as Anao; return svg(spriteDe(a, 'bravo'), 24) }
const feliz = (id: string) => { const a = ANOES.find((x) => x.id === id) as Anao; return svg(spriteDe(a), 40) }
const ajudante = (id: string) => svg(spriteDe(ARTISTAS_AJUDANTES.find((x) => x.id === id)!), 40)
const anao = (id: string) => { const a = ANOES.find((x) => x.id === id) as Anao; return svg(spriteDe(a), 40) }

/** As chaves numéricas ordenam o guia por dia de desbloqueio. */
const nomes = (l: { nome: string }[]) => l.map((m) => m.nome).join(', ')
const DIAS: Record<string, string> = {
  1: `<h2 class="painel-titulo">Growth cycle</h2>
    <div class="ciclo">
      <div>${svg(icone('B'), 40)}<span>Food or drink</span><p>Served from your counters.</p></div><i>→</i>
      <div>${anao('hidromel')}<span>Specific clients</span><p>Guests come for their favorites.</p></div><i>→</i>
      <div>${feliz('licor')}<span>Good experience</span><p>Serve guests before they lose patience.</p></div><i>→</i>
      <div><em class="grupo">${anao('furia')}${anao('mari')}${anao('pontes')}</em><span>More clients</span><p>Happy guests raise fame, and fame fills the tavern.</p></div>
    </div>
    <p class="nota">${svg(COPO_VAZIO, 28)} Beer and mead leave an empty cup. Click it. Henridu will clear it so another guest can sit.</p>
    <p class="nota">${svg(ESTRELA, 28)} A day rated below 2 stars costs up to 3% of your fame. Better days let it grow back.</p>`,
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
        <p class="fama">${bravo('licor')} <span>Dirt lowers the experience</span></p></div>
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
      <div><p><span class="icone-chuva" aria-hidden="true">☂</span> Rain can bring muddy footprints into the tavern.</p><p><b>Click each footprint</b> and Henridu will clean it.</p><p class="fama">${bravo('licor')} <span>Dirt lowers the experience</span></p></div>
    </div>`,
  [BARRACA_DESDE]: `<h2 class="painel-titulo">Street stall specials</h2>
    <div class="ciclo">
      <div>${svg(barraca, 40)}<span>Street stall</span><p>Some days it shows up on the street.</p></div><i>→</i>
      <div><em class="grupo">${ESPECIAIS.map((e) => svg(icone(e.icone), 32)).join('')}</em><span>One special a day</span><p>Click the stall: ${ESPECIAIS[0].porcoes} ready servings for ${precoPronto(ESPECIAIS[0])}g.</p></div><i>→</i>
      <div><em class="grupo">${VIPS.map(anao).join('')}</em><span>VIPs from day ${VIP_DESDE}</span><p>Each VIP only comes for their own special.</p></div>
    </div>`,
  [VIP_DESDE]: `<h2 class="painel-titulo">VIP guests</h2>
    <div class="vips"><span>${VIPS.map(anao).join('')}</span>
      <p>Look for the crown. VIPs pay <b>double</b> for their order and leave <b>triple</b> the tip. Each one only comes when their special from the street stall is on a counter, and higher fame brings them in more often.</p>
    </div>`,
  [ESCOLHA_DESDE]: `<h2 class="painel-titulo">Favorite dishes</h2>
    <div class="ciclo">
      <div>${anao(comuns[0].id)}<span>More than one favorite</span><p>A dwarf can like more than one dish.</p></div><i>→</i>
      <div><em class="grupo">${gosto[comuns[0].id].map((id) => svg(icone(RECEITAS.find((r) => r.id === id)!.icone), 32)).join('')}</em><span>Options to choose</span><p>The more of their favorites are on the counters at once, the better.</p></div><i>→</i>
      <div>${svg(ESTRELA, 40)}<span>Happier guest</span><p>They rate their visit higher. The star in the top bar shows the average.</p></div>
    </div>`,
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
      <div><em class="grupo">${svg(barG(false, true), 32)}${svg(barG(true, false), 32)}</em><span>Only at the Bar</span><p>They never sit at a table, only on a chair in front of a Bar.</p></div><i>→</i>
      <div>${svg(CADEIRA_G, 40)}<span>Keep bar seats</span><p>With no free bar seat they keep waiting, and may leave hungry.</p></div>
    </div>`,
  [EMPREGADOS_DESDE]: `<h2 class="painel-titulo">Staff</h2>
    <div class="ciclo">
      <div><em class="grupo">${['grikk', 'elena', 'bram'].map((id) => anao(id)).join('')}</em><span>Hire helpers</span><p>A new button at the top right opens the staff panel. It starts with cleaning, and a new job opens every day until day 20.</p></div><i>→</i>
      <div>${svg(MANCHA_G, 40)}<span>They work alone</span><p>The cleaner mops spills and footprints with no clicks. Your staff wear blue, like Henridu. Each person does one job at a time.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>Daily wages</span><p>Anyone can take any job, but each is better at some. More stars work faster and cost more.</p></div>
    </div>
    <h2 class="painel-titulo">Snow days</h2>
    <div class="ciclo">
      <div>${svg(PEGADAS_G, 40)}<span>It snows</span><p>Some days now bring snow, and few guests leave home in the cold.</p></div><i>→</i>
      <div>${svg(LAREIRA_G, 40)}<span>Build a Fireplace</span><p>Find it in the Shop's Furniture tab. One is enough to keep the tavern warm.</p></div><i>→</i>
      <div>${feliz('hidromel')}<span>Warm and full</span><p>With a fireplace, guests keep coming on snowy days as usual.</p></div>
    </div>
    <h2 class="painel-titulo">Groups of up to 3</h2>
    <div class="ciclo">
      <div><em class="grupo">${comuns.slice(0, 3).map((a) => anao(a.id)).join('')}</em><span>Bigger groups</span><p>Groups can now be 2 or 3 guests.</p></div><i>→</i>
      <div><em class="grupo">${svg(CADEIRA_G, 32)}${svg(MESA_G, 32)}${svg(MESA_G, 32)}${svg(CADEIRA_G, 32)}</em><span>Make room</span><p>A group of 3 needs 3 free chairs at the same table, or at tables placed side by side.</p></div>
    </div>`,
  [DECOR_DESDE]: `<h2 class="painel-titulo">A prettier tavern</h2>
    <div class="ciclo">
      <div>${svg(props.l, 40)}<span>Decorate</span><p>Decor from the Shop has always raised fame. From now on it does more.</p></div><i>→</i>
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
      <div>${svg(PEPITA, 40)}<span>Tips by themselves</span><p>The collector picks up tips, empty dishes and the coins on your stages.</p></div><i>→</i>
      <div>${anao('grikk')}<span>Fast, not honest</span><p>Grikk is quick and cheap, but pockets part of the tips. Click him and Henridu gets most of it back.</p></div>
    </div>`,
  [ENTRETENIMENTO_DESDE]: `<h2 class="painel-titulo">Entertainment</h2>
    <div class="ciclo">
      <div><em class="grupo">${svg(PALCO_G.magia, 40)}${svg(PALCO_G.musica, 40)}${svg(PALCO_G.piadas, 40)}</em><span>Build stages</span><p>The Shop has a new Entertainment tab: a magic stage, a music stage and a comedy stage.</p></div><i>→</i>
      <div>${anao('scarlett')}<span>Hire a performer</span><p>Click a stage to pick who goes on it. Better performers cost more each day.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>One more round!</span><p>A fun show makes guests order again before leaving, and every round leaves a bigger tip.</p></div>
    </div>
    <p class="nota">A famous singer on your stage won't come in as a guest that day.</p>
    <h2 class="painel-titulo">The supplier</h2>
    <div class="ciclo">
      <div>${svg(BALCAO_G, 40)}<span>Running low</span><p>The Staff panel's Supply tab opens today. The supplier watches the counters and restocks them before they run out.</p></div><i>→</i>
      <div>${svg(FORNALHA_G, 40)}<span>Fancy orders</span><p>Drinks and furnace dishes can't be bought ready, so the supplier orders them from Henridu or the cook, then carries them to a counter.</p></div><i>→</i>
      <div>${svg(icone('B'), 40)}<span>Never empty</span><p>A counter that empties while the supplier works gets the same dish again. One that was already empty stays empty.</p></div>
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
      <div>${svg(CURSOR_G, 40)}<span>Click the cloud</span><p>Henridu drops everything and runs to break it up. You have 8 seconds.</p></div><i>→</i>
      <div>${svg(CADEIRA_G, 40)}<span>Too late?</span><p>A piece of furniture breaks, both leave, and everyone inside rates their visit 1 point lower.</p></div>
    </div>
    <p class="nota">Click a broken piece to fix it for half its price. Nobody can use it until then.</p>
    <h2 class="painel-titulo">The cook</h2>
    <div class="ciclo">
      <div>${anao('bram')}<span>Hire a cook</span><p>The cook prepares everything at the Furnace and the Alchemy table, so Henridu stays free.</p></div><i>→</i>
      <div>${ajudante('brina')}<span>A new face</span><p>Brina can't sing, but she cooks well and has a way with plants. From now on, one new person can join the staff each day until day 20.</p></div>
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
      <div><em class="grupo">${svg(icone('g'), 32)}${svg(MESA_G, 32)}${svg(PALCO_G.musica, 32)}</em><span>Choose its use</span><p>A crop field, a patio for tables, chairs and decor, or a big stage for two performers of any kind.</p></div><i>→</i>
      <div>${svg(CURSOR_G, 40)}<span>Work the field</span><p>Click to plant, click to water, wait ${CRESCE} seconds, then click to harvest ${COLHEITA} servings onto a counter.</p></div>
    </div>
    <p class="nota">Every plot you own gets bright lamp posts for the night. The choice for each plot is final, and every plot you own makes the next one cost 100g more. The camera now goes 5 tiles further in every direction, zoomed out too.</p>
    <h2 class="painel-titulo">The farmer</h2>
    <div class="ciclo">
      <div>${ajudante('tikki')}<span>Tikki</span><p>Fast, cheap and dumb: 1 in 4 jobs goes wrong. Brina is just as fast and gets it right, for more gold.</p></div><i>→</i>
      <div>${svg(icone('g'), 40)}<span>The field runs itself</span><p>Plant a field once. The farmer waters it, harvests it and plants the same crop again, paying for the seeds.</p></div>
    </div>
    <p class="nota">A harvest needs a free counter, or one with the same dish and room for it. Performers can't be on stage and on staff at once.</p>`,
  [APOSTAS_DESDE]: `<h2 class="painel-titulo">The gambling table</h2>
    <div class="ciclo">
      <div>${svg(APOSTAS_G, 40)}<span>Buy the table</span><p>It is in the Shop's Furniture tab. Put chairs around it, up to 4.</p></div><i>→</i>
      <div>${svg(icone('B'), 40)}<span>Drink and play</span><p>Only guests who drink alcohol sit there, and they stay twice as long.</p></div><i>→</i>
      <div>${svg(PEPITA, 40)}<span>The house wins</span><p>With 2 or more players, you keep 20% of every bet.</p></div>
    </div>
    <p class="nota">Any game can end in a fight. If nobody stops it, the table itself may break.</p>
    <h2 class="painel-titulo">Security</h2>
    <div class="ciclo">
      <div>${svg(PEPITA, 40)}<span>Order in the house</span><p>Security runs to break up fights, and gets back most of what a goblin on your staff pockets.</p></div><i>→</i>
      <div>${ajudante('grumbo')}<span>Grumbo</span><p>The most expensive, and the best: with him at work, no fight even starts.</p></div>
    </div>
    <p class="nota">From day 20, security also catches goblin guests trying to steal tips.</p>`,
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
    </div>`,
  [ESTILO_DESDE]: `<h2 class="painel-titulo">Make it yours</h2>
    <div class="ciclo">
      <div>${svg(CURSOR_G, 40)}<span>Customize</span><p>A new button at the top right. Name your tavern: it goes on a sign on the back wall. You can change it any time.</p></div><i>→</i>
      <div><em class="grupo">${svg(icone('B'), 32)}${svg(icone('Q'), 32)}${svg(PALCO_G.musica, 32)}</em><span>Pick a subtitle</span><p>Bar, Restaurant, Entertainment, Gambling or Cultures. Half of your new guests come because of it.</p></div>
    </div>
    <p class="nota">Entertainment needs a performer on stage, and Gambling needs a gambling table: its players bet double. Cultures brings goblins, orcs, elves and kobolds, unless you banned them.</p>`,
  [COR_DESDE]: `<h2 class="painel-titulo">Your color</h2>
    <div class="ciclo">
      <div>${svg(henridu, 40)}<span>Pick a color</span><p>Eight colors for the clothes of Henridu and all your staff, for the sign and for the beds in your rooms. Default means no uniform.</p></div>
      <div>${svg(PALCO_G.musica, 40)}<span>Stages</span><p>One color for all the curtains and for the rugs in your rooms, or Default to keep the color of each stage.</p></div>
      <div>${svg(LAREIRA_G, 40)}<span>Lights</span><p>By default, lamps only light up at night. Pick a color and every tavern lamp stays on day and night.</p></div>
    </div>`,
  [MATERIAL_DESDE]: `<h2 class="painel-titulo">New materials</h2>
    <div class="ciclo">
      <div>${svg(MESA_G, 40)}<span>Redecorate</span><p>Every change costs gold. Floor: ${nomes(PISOS)}. Walls: ${nomes(PAREDES)}. Furniture: ${nomes(MADEIRAS)}.</p></div>
    </div>`,
  [DOIS_ESTILOS_DESDE]: `<h2 class="painel-titulo">Two subtitles</h2>
    <div class="ciclo">
      <div><em class="grupo">${svg(icone('B'), 32)}${svg(icone('Q'), 32)}</em><span>Bar & Restaurant</span><p>Pick a second subtitle. The guests who come for them are split between the two.</p></div>
    </div>`,
  [ANEXO_DESDE]: `<h2 class="painel-titulo">Build above and below</h2>
    <div class="ciclo">
      ${ANEXOS.filter((a) => a.lado === 'cima').map((a) => { const r = DOS_ANEXOS.find((x) => x.id === a.uso)!; return `<div>${svg(icone(r.icone), 40)}<span>${a.nome}, ${a.preco}g</span><p>${a.desc}. A batch of ${r.porcoes} every ${r.tempo}s, ${r.preco}g each. Click it when it is ready.</p></div>` }).join('<i>or</i>')}
    </div>
    <div class="ciclo">
      ${ANEXOS.filter((a) => a.lado === 'baixo').map((a) => { const e = ESTADIA[a.uso as keyof typeof ESTADIA]; return `<div>${svg(a.uso === 'casais' ? icone('V') : props.k, 40)}<span>${a.nome}, ${a.preco}g</span><p>${a.desc}. ${QUARTOS} rooms, ${e.preco}g per guest for ${e.tempo}s.</p></div>` }).join('<i>or</i>')}
    </div>
    <p class="nota">One building on each side, and the choice is final. The rooms need the hall area at the bottom middle. Couples only come if you serve alcohol. More of them come while a show is on. Keep a counter free for the wine or the fish.</p>`,
}

document.querySelector<HTMLElement>('#guia')!.innerHTML = `
  <header class="topo">
    <div class="marca">${svg(henridu, 72)}<div><p class="sobre">Henridu's</p><h1>Tavern Manager</h1><p class="lema">Cook, serve, clean, decorate. Fill your tavern with dwarves.</p></div></div>
    <a class="btn btn-gold" href="/">Play</a>
  </header>
  ${Object.entries(DIAS).map(([d, conteudo]) => `<div class="divisor"><span>Day ${d}</span></div>\n  <section class="painel">${conteudo}</section>`).join('\n  ')}`
