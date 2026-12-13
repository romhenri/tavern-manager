// Guia do jogo: tudo que dá para ler nas regras sai daqui direto de regras.ts, para o guia nunca mentir.
import './style.css'
import './guia.css'
import { ANOES, HENRIDU } from './anoes.ts'
import { BALCAO_G, CADEIRA_G, MESA_G, MESA_REDONDA_G } from './arte.ts'
import { arteTaverna } from './livre.ts'
import {
  COMER, DECOR, DIA, ESTRAGA, FEIRA_ATE, MOVEIS, NIVEIS, PACIENCIA, PACIENCIA_VIP, PLACAS, RECEITAS, VIPS, precoMovel, precoPronto,
} from './regras.ts'
import { PEPITA, dwarfSprite, icone, svg, type Grid } from './sprites.ts'

const { props } = arteTaverna
const ico = (g: Grid, n = 24) => svg(g, n)
const anao = (id: string, expr: 'feliz' | 'neutro' | 'bravo' = 'feliz') => {
  const a = ANOES.find((x) => x.id === id)!
  return dwarfSprite(a.nome, a.oficio, expr, a.visual)
}
const henridu = dwarfSprite(HENRIDU.nome, HENRIDU.oficio, 'feliz', HENRIDU.visual)
const GRADE_MOVEL: Record<string, Grid> = { mesa: MESA_G, cadeira: CADEIRA_G, balcao: BALCAO_G, barril: props.B, forno: props.N }
const ONDE = { forno: ['Stove', props.N], barril: ['Barrel', props.B] } as const
const vips = ANOES.filter((a) => VIPS.includes(a.id))

const secoes: [string, string, string][] = [
  ['comeco', 'Your first day', `
    <p>Day 1 plays itself so you can watch the whole loop. Sit back, read the hints at the bottom, and step in when something needs a click.</p>
    <ol class="passos">
      <li>${ico(anao('furia', 'neutro'), 32)}<div><b>A guest walks in</b> from the street and heads straight for the counter.</div></li>
      <li>${ico(icone('a'), 32)}<div><b>They grab a dish</b> from the counter by themselves, then carry it to a free seat.</div></li>
      <li>${ico(anao('furia'), 32)}<div><b>They eat and pay.</b> Payment goes straight into your gold.</div></li>
      <li>${ico(PEPITA, 32)}<div><b>They leave a tip</b> on the table. Click the coin: Henridu walks over, cleans the table and pockets it.</div></li>
      <li>${ico(props.B, 32)}<div><b>Food runs out.</b> Buy a barrel or a stove, cook, and keep the counter full.</div></li>
    </ol>`],
  ['controles', 'Controls', `
    <dl class="teclas">
      <dt><kbd>Click</kbd></dt><dd>Stoves and barrels to cook, ready dishes to send them to the counter, coins to collect tips, spills and footprints to clean.</dd>
      <dt><kbd>A</kbd> <kbd>D</kbd> <kbd>←</kbd> <kbd>→</kbd></dt><dd>Move the camera. The street is on the left.</dd>
      <dt><kbd>Arrange</kbd></dt><dd>Pauses the tavern. Drag anything; click a piece to <b>Flip</b> or <b>Sell</b> it for half what you paid.</dd>
      <dt><kbd>Ⅱ ▶ 2× 3×</kbd></dt><dd>Pause and game speed.</dd>
      <dt><kbd>♪</kbd> <kbd>♫</kbd></dt><dd>Sound effects and music on or off.</dd>
    </dl>`],
  ['cozinha', 'Cooking', `
    <p>Click an empty stove or barrel and pick a recipe: you pay for the ingredients and it starts cooking. When the dish pops up, click it to put it on a counter. Leave it longer than <b>${ESTRAGA}s</b> and it spoils.</p>
    <div class="rolar"><table>
      <thead><tr><th></th><th>Dish</th><th>Made in</th><th>Cost</th><th>Time</th><th>Servings</th><th>Price</th><th>Unlocks</th></tr></thead>
      <tbody>${RECEITAS.map((r) => `<tr><td>${ico(icone(r.icone))}</td><td>${r.nome}</td><td class="onde">${ico(ONDE[r.onde][1], 18)} ${ONDE[r.onde][0]}</td>
        <td>${r.custo}g</td><td>${r.tempo}s</td><td>${r.porcoes}</td><td class="ouro">${r.preco}g</td><td>Day ${r.dia}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="nota">Each counter holds one dish. The same dish stacks on its counter; a new dish needs an empty one.</p>`],
  ['clientes', 'Guests and tips', `
    <div class="cartoes">
      <div class="cartao">${ico(anao('licor', 'neutro'), 40)}<h3>Patience</h3><p>No food on the counter? Guests wait in line by it for <b>${PACIENCIA}s</b>, then leave hungry and fame drops. A sleepy balloon means they are halfway there.</p></div>
      <div class="cartao">${ico(PEPITA, 40)}<h3>Tips</h3><p>After eating for ${COMER}s, guests pay and leave a coin. The seat stays blocked until you click it and Henridu cleans up. Higher fame, bigger tips.</p></div>
      <div class="cartao">${ico(icone('d'), 40)}<h3>VIPs</h3><p>${vips.map((a) => a.nome).join(', ')} wear a crown and order one dish. They wait ${PACIENCIA_VIP}s, pay <b>double</b> and tip <b>triple</b>, in diamonds.</p></div>
    </div>
    <p class="vips">${vips.map((a) => ico(anao(a.id), 40)).join('')}</p>`],
  ['fama', 'Fame', `
    <p>Fame decides how fast guests arrive and how much they tip. It is the sum of:</p>
    <ul class="soma">
      <li class="mais">Decoration and the tavern sign</li>
      <li class="mais">4 per different dish on the counters</li>
      <li class="mais">Happy guests (and VIPs count triple)</li>
      <li class="menos">Spills, muddy footprints and dirty tables</li>
      <li class="menos">Guests who left hungry</li>
    </ul>`],
  ['loja', 'The Shop', `
    <h3>Furniture</h3>
    <div class="grade">${MOVEIS.map((m) => `<div class="item">${ico(GRADE_MOVEL[m.tipo], 32)}<b>${m.nome}</b><span>${precoMovel(m, 0)}g${m.sobe ? `, +${m.sobe}g each` : ''}</span></div>`).join('')}
      <div class="item">${ico(MESA_REDONDA_G, 32)}<b>Round table</b><span>30g</span></div></div>
    <p class="nota">Guests only sit on a chair with a table right beside it. New chairs place themselves next to a table.</p>
    <h3>Decor</h3>
    ${NIVEIS.map(([n, nome]) => `<h4>${nome}${n ? ` <span class="muted">from ${n} fame</span>` : ''}</h4>
      <div class="grade">${DECOR.filter((d) => d.nivel === n).map((d) => `<div class="item">${ico(props[d.k], 32)}<b>${d.nome}</b><span>${d.preco}g · <em>+${d.fama} fame</em></span></div>`).join('')}</div>`).join('')}
    <h3>Food</h3>
    <p>Any dish, ready to serve, straight to a counter. It costs more than cooking: ${RECEITAS.slice(0, 3).map((r) => `${r.nome} ${precoPronto(r)}g`).join(', ')}.</p>`],
  ['rua', 'The street', `
    <div class="cartoes">
      <div class="cartao">${ico(icone('B'), 40)}<h3>Tavern sign</h3><p>Click it to upgrade: ${PLACAS.slice(1).map((p) => `${p.nome} <b>+${p.fama} fame</b> (${p.preco}g)`).join(', ')}.</p></div>
      <div class="cartao">${ico(icone('g'), 40)}<h3>Menu board</h3><p>Passers-by read it as they walk by the door. The more different dishes on your counters, the more of them come in.</p></div>
      <div class="cartao">${ico(props.J, 40)}<h3>Market day</h3><p>Some days a stall shows up: cooking costs <b>30% less</b> until ${FEIRA_ATE}:00. Cook early!</p></div>
      <div class="cartao"><span class="grande">☂</span><h3>Rain</h3><p>Fewer people on the street, but more of them come in to dry off. Watch for muddy footprints.</p></div>
    </div>`],
  ['dia', 'A day in the tavern', `
    <p>The tavern opens at 08:00 and closes at 22:00 (${DIA / 60} real minutes at normal speed). Lunch (12:00 to 13:30) and dinner (18:30 to 20:00) are <b>rush hours</b>: guests come much faster. Lanterns light up at 18:00.</p>
    <p>At closing you get <span class="ouro">★ ★ ★</span>: one for serving anyone, one if almost nobody left hungry, one for serving a lot. Beat your best total and it's a record day.</p>`],
  ['dicas', 'Tips from Henridu', `
    <ul class="dicas">
      <li>Keep two different dishes on the counters: variety is free fame and pulls in walk-ins.</li>
      <li>Collect tips fast. A dirty table is a seat nobody can use.</li>
      <li>Cook cheap ale between big recipes so the line never forms.</li>
      <li>Spend on chairs before decor: more seats, more guests, more tips.</li>
      <li>On market days, start every stove before 11:00.</li>
    </ul>`],
]

document.querySelector<HTMLElement>('#guia')!.innerHTML = `
  <header class="topo">
    <div class="marca">${ico(henridu, 72)}<div><p class="sobre">Henridu's</p><h1>Tavern Manager</h1><p class="lema">Cook, serve, clean, decorate. Fill your tavern with dwarves.</p></div></div>
    <a class="btn btn-gold" href="/">Play</a>
  </header>
  <nav class="indice painel" aria-label="Sections">${secoes.map(([id, titulo]) => `<a href="#${id}">${titulo}</a>`).join('')}</nav>
  ${secoes.map(([id, titulo, corpo]) => `<section id="${id}" class="painel"><h2 class="painel-titulo">${titulo}</h2>${corpo}</section>`).join('')}
  <footer class="rodape"><a class="btn btn-gold" href="/">Open the tavern</a></footer>`
