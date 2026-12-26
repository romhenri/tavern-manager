// Wiki secreta (sem link em lugar nenhum): os dois pratos favoritos de cada anão comum, tirado das mesmas regras do jogo.
import './style.css'
import './guia.css'
import { ANOES, spriteDe } from './anoes.ts'
import { ALQUIMIA_DESDE, CERVEJARIA_DESDE, BARRACA_DESDE, ESPECIAIS, RECEITAS, daAlquimia, VIPS, VIP_DESDE, gostos, precoPronto, publicoDaReceita } from './regras.ts'
import { dwarfSprite, icone, svg } from './sprites.ts'

const comuns = ANOES.filter((a) => !VIPS.includes(a.id))
const gosto = gostos(comuns.map((a) => a.id))
/** Pratos e bebidas da taverna (sem as especiais da barraca), na ordem em que destravam. */
const porDia = RECEITAS.filter((r) => !ESPECIAIS.some((e) => e.id === r.id)).sort((a, b) => a.dia - b.dia)

document.querySelector<HTMLElement>('#guia')!.innerHTML = `
  <header class="topo"><div class="marca"><div><p class="sobre">Secret</p><h1>Tavern Wiki</h1></div></div></header>
  <section class="painel"><h2 class="painel-titulo">Guests and favorites</h2>
    <div class="fregueses">${comuns.map((a) => {
      const rs = RECEITAS.filter((x) => gosto[a.id].includes(x.id))
      return `<div class="fregues">${svg(spriteDe(a), 40)}<b>${a.nome}</b>${rs.map((r) => `<span>${svg(icone(r.icone), 24)} ${r.nome}${publicoDaReceita(r) === 'alcool' ? ' <span class="tipo-publico">Alcohol</span>' : ''}</span>`).join('')}</div>`
    }).join('')}</div>
  </section>
  <section class="painel"><h2 class="painel-titulo">Foods and drinks by day</h2>
    <p>The day each dish or drink unlocks in the shop. From day ${ALQUIMIA_DESDE}, the ones marked Alchemy are only brewed at an Alchemy table. The ones marked Furnace are only cooked at a Furnace. From day ${CERVEJARIA_DESDE}, a Brewing vat makes Ale and Dwarven stout too.</p>
    <div class="fregueses">${[...new Set(porDia.map((r) => r.dia))].map((dia) => `<div class="fregues"><b>Day ${dia}</b>${porDia.filter((r) => r.dia === dia).map((r) =>
      `<span>${svg(icone(r.icone), 24)} ${r.nome}${publicoDaReceita(r) === 'alcool' ? ' <span class="tipo-publico">Alcohol</span>' : ''}${daAlquimia(r) ? ' <span class="tipo-publico">Alchemy</span>' : ''}${r.fornalha ? ' <span class="tipo-publico">Furnace</span>' : ''}</span>`).join('')}</div>`).join('')}</div>
  </section>
  <section class="painel"><h2 class="painel-titulo">Street stall specials</h2>
    <p>The stall always shows up on day ${BARRACA_DESDE}, then on about 1 day in 5, selling one special. Click it, then an empty counter: ${ESPECIAIS[0].porcoes} servings for ${precoPronto(ESPECIAIS[0])}g, ${ESPECIAIS[0].preco}g each. Leftovers stay on the counter for the next day.</p>
    <p>From day ${VIP_DESDE}, each VIP only comes in when their special is on a counter, and orders it.</p>
    <div class="fregueses">${ESPECIAIS.map((e) => {
      const a = ANOES.find((x) => x.id === e.vip)!
      return `<div class="fregues">${svg(dwarfSprite(a.nome, a.oficio, 'neutro', a.visual), 40)}<b>${a.nome}</b><span class="tipo-publico">VIP${publicoDaReceita(e) === 'alcool' ? ' · Alcohol' : ''}</span><span>${svg(icone(e.icone), 24)} ${e.nome}</span></div>`
    }).join('')}</div>
  </section>`
