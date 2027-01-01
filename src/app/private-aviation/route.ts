const page = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="canonical" href="https://www.ukinboundgroundtransport.com/private-aviation/">
<meta name="description" content="B2B private aviation coach and crew transfers at Heathrow, Gatwick, Luton, Stansted, London City, Farnborough and London Biggin Hill. Trade enquiries for flight handlers, brokers and operators.">
<title>Private Aviation Coach &amp; Crew Transfers | UK Inbound Ground Transport</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet">
<style>
:root{--navy:#132238;--gold:#765623;--line:#ded6c9;--ivory:#faf8f4;--muted:#4b596a;--white:#fff}
*{box-sizing:border-box}
body{margin:0;background:var(--ivory);color:var(--navy);font:1rem/1.55 system-ui,sans-serif}
h1,h2,h3,.brand strong{font-family:Georgia,serif;font-weight:400;line-height:1.12;margin:0}
h1{font-size:clamp(2.75rem,6vw,5.25rem);letter-spacing:-.045em}
h2{font-size:clamp(2rem,4vw,3rem);letter-spacing:-.025em}
h3{font-size:1.45rem}
p{margin:.65rem 0;color:var(--muted)}
a{color:inherit}
.wrap{width:min(70rem,calc(100% - 2.5rem));margin:auto}
header,footer,.white{background:#fff}
header{border-bottom:1px solid var(--line)}
.header,footer .wrap,.actions{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap}
.header{padding:1.1rem 0}.brand{text-decoration:none}.brand strong{font-size:1.25rem}
nav{display:flex;gap:1.15rem;flex-wrap:wrap;font-size:.9rem}nav a{text-decoration:none}nav a:hover{text-decoration:underline}
section{padding:clamp(2.75rem,6vw,5.75rem) 0;border-bottom:1px solid var(--line)}
 .hero-copy{max-width:56rem}
.intro{font-size:1.09rem;max-width:48rem;margin:1.35rem 0 2rem}.actions{justify-content:flex-start}
button,.button{font:inherit;font-weight:500;cursor:pointer;display:inline-block;padding:.68rem 1.05rem;border:1px solid var(--navy);background:var(--navy);color:#fff;border-radius:.55rem;text-decoration:none}
.secondary{background:#fff;color:var(--navy);border-color:var(--line)}
button:hover,.button:hover{filter:brightness(.94)}:focus-visible{outline:3px solid #946622;outline-offset:3px}
.cards,.trust{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.5rem;margin-top:2rem}
.card{padding:1.5rem;border:1px solid var(--line);border-radius:1rem;background:var(--ivory);display:flex;flex-direction:column;align-items:flex-start}
.card p{flex:1}.card .actions{gap:.5rem;margin-top:.65rem}
.card button{font-size:.82rem;padding:.56rem .75rem}
.trust{grid-template-columns:repeat(4,minmax(0,1fr));padding-top:2rem;margin-top:3.5rem;border-top:1px solid var(--line)}
.trust .card,.fleet .card{background:#fff}.trust .card{border-radius:.75rem;padding:1.15rem}.trust p{font-size:.88rem;margin-bottom:0}
.fleet{grid-template-columns:repeat(4,minmax(0,1fr))}.fleet .selected{outline:2px solid #9e7b42;outline-offset:-2px}
.matcher{display:grid;grid-template-columns:1fr 1.15fr 1fr 1.3fr;gap:1.2rem;align-items:center;background:#fff;border:1px solid var(--line);border-radius:1rem;margin-top:1.75rem;padding:1.5rem}
.matcher input[type=range]{padding:0;accent-color:var(--navy)}.match-result{background:var(--linen);padding:1rem;border:1px solid var(--line);border-radius:.75rem}.match-result p{font-size:.9rem}
.airport-top{display:flex;justify-content:space-between;align-items:flex-end;gap:1rem;flex-wrap:wrap}
.filters button[aria-pressed=true]{background:var(--navy);color:#fff;border-color:var(--navy)}
.airport-code{font-size:.75rem;font-weight:600;letter-spacing:.12em;background:#fff;border:1px solid var(--line);border-radius:.35rem;padding:.2rem .5rem;margin-bottom:.75rem}
.split{display:grid;grid-template-columns:1fr 1fr;gap:2rem}.details{max-width:45rem;margin-bottom:1.5rem}
details{border-bottom:1px solid var(--line);padding:.8rem 0}summary{cursor:pointer;font-weight:500}
form,.brief{border:1px solid var(--line);padding:1.2rem;background:#fff}.fields{display:grid;grid-template-columns:repeat(2,1fr);gap:1rem}.full{grid-column:1/-1}
label{display:block;font-size:.94rem;font-weight:500}input,select,textarea{display:block;width:100%;margin-top:.35rem;padding:.65rem;font:inherit;border:1px solid #8a919a;border-radius:.2rem;background:#fff;color:var(--navy);min-width:0}textarea{resize:vertical}fieldset{padding:0;border:0;margin:0}.check{display:flex;gap:.5rem;align-items:center}.check input{width:auto;margin:0}
pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;font-size:.93rem;background:var(--ivory);padding:1rem;min-height:10rem}
.status{min-height:1.5em}.brief{align-self:start}
footer .wrap{padding:1.6rem 0}footer p{margin:0}
dialog{width:min(43rem,calc(100% - 2rem));max-height:90vh;padding:1.4rem;border:1px solid var(--line);color:var(--navy)}dialog::backdrop{background:#132238aa}table{border-collapse:collapse;width:100%;margin:1rem 0}th,td{text-align:left;padding:.45rem;border-bottom:1px solid var(--line)}
@media(max-width:760px){.hero,.split{grid-template-columns:1fr}.cards{grid-template-columns:repeat(2,1fr)}}
@media(max-width:480px){.cards,.fields{grid-template-columns:1fr}.wrap{width:calc(100% - 1.5rem)}}
@media print{@page{size:A4;margin:14mm}body:has(dialog[open])>*:not(dialog){display:none}dialog[open]{display:block;position:static;margin:0;width:100%;max-height:none;border:0;padding:0}dialog::backdrop,.no-print{display:none}}
html{scroll-padding-top:6rem}
:root{--gold:#805e2e;--line:#e2dacb;--linen:#f3efe7;--muted:#566171}
body{font-family:Inter,system-ui,sans-serif}
h1,h2,h3,.brand strong{font-family:"Cormorant Garamond",Georgia,serif;font-weight:400;color:#293c55}
h1{font-size:clamp(2.5rem,5.1vw,3.8rem);letter-spacing:-.012em}
h3{font-size:1.55rem}.wrap{width:min(80rem,calc(100% - 3.5rem))}
.utility{background:var(--linen);border-bottom:1px solid var(--line);font-size:.78rem}
.utility .wrap{display:flex;gap:.6rem 1rem;justify-content:space-between;flex-wrap:wrap;padding:.48rem 0}
header{position:sticky;top:0;z-index:2;background:#fffffff5;backdrop-filter:blur(8px)}
.brand strong{font-size:1.55rem;font-weight:400;display:block}
.brand small{display:block;border-top:1px solid #b08d57;margin-top:.35rem;padding-top:.3rem;letter-spacing:.16em;text-transform:uppercase;font-size:.65rem;color:var(--gold);font-weight:600}
.header{min-height:5rem;padding:.8rem 0}.header nav{align-items:center}
.mobile-toggle{display:none}.kicker{font-size:.75rem}.hero-copy>.kicker::before{content:"";display:inline-block;width:2rem;height:1px;background:#9e7b42;margin-right:.6rem;vertical-align:middle}
.details,.brief,#enquiry-form{border:1px solid var(--line);border-radius:1rem}.details{background:var(--ivory);padding:.3rem 1.4rem;max-width:none;margin-top:1.6rem}
.details details:last-child{border-bottom:0}.brief{position:sticky;top:6.5rem}.split{grid-template-columns:7fr 5fr}.note{max-width:48rem}.field-row{margin-top:1.5rem}
input,select,textarea,pre{background:var(--ivory);border:1px solid var(--line);border-radius:.5rem}
footer .wrap{padding:2rem 0}
[hidden]{display:none!important}
@media(max-width:960px){.mobile-toggle{display:block}.header nav{display:none;width:100%}.header nav.open{display:flex;padding:.5rem 0}.header .desktop-cta{display:none}.matcher,.fleet,.trust{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){.split{grid-template-columns:1fr}.brief{position:static}.cards{grid-template-columns:repeat(2,minmax(0,1fr))}.wrap{width:calc(100% - 2rem)}}
@media(max-width:490px){.cards,.trust,.matcher,.fields{grid-template-columns:1fr}.brand strong{font-size:1.25rem}.header{gap:.5rem}}
</style>
</head>
<body>
<div class="utility"><div class="wrap"><strong>Trade-only coach and crew transfers</strong><a href="mailto:info@ukinboundgroundtransport.com">info@ukinboundgroundtransport.com</a></div></div>
<header><div class="wrap header">
<a class="brand" href="/"><strong>UK Inbound Ground Transport</strong><small>Private Aviation &amp; FBO Division</small></a>
<button type="button" class="secondary mobile-toggle" id="menu" aria-expanded="false" aria-controls="navigation">Menu</button>
<nav id="navigation" aria-label="Main navigation"><a href="#airports">Terminals</a><a href="#vehicles">Fleet &amp; Matcher</a><a href="#operations">Operations</a><a href="#service-sheet" id="nav-sheet">Service Sheet</a></nav>
<a class="button desktop-cta" href="#enquiry">Trade Enquiry</a>
</div></header>
<main id="top">
<section><div class="wrap">
<div class="hero-copy"><p class="kicker">Independent UK &amp; European Coach Partner</p>
<h1>Discreet coach &amp; crew transport across seven private aviation airports in and around London.</h1>
<p class="intro">Executive coach and mini-coach transfers at <strong>Heathrow, Gatwick, Luton, Stansted, London City, Farnborough and London Biggin Hill</strong> for flight crews, sports and entertainment charters, corporate delegations and diversion enquiries.</p>
<div class="actions"><a class="button" href="#enquiry">Build Dispatch Brief</a><button type="button" class="secondary" id="open-sheet">Open Printable Spec Sheet</button></div></div>
<div class="trust">
<article class="card"><h3>Flight References</h3><p>Share timing updates, tail numbers or operator references.</p></article>
<article class="card"><h3>Seven Airports</h3><p>Confirm the handler and exact pickup point for each movement.</p></article>
<article class="card"><h3>Coach &amp; Mini-Coach</h3><p>Vehicle options based on passengers, luggage and kit.</p></article>
<article class="card"><h3>UK &amp; Europe</h3><p>Onward routes on request from our Heathrow and Feltham base.</p></article>
</div>
</div></section>
<section class="white" id="airports"><div class="wrap">
<div class="airport-top"><div><p class="kicker">Terminal Reference Hub</p><h2>London Private Aviation Terminals &amp; FBOs</h2></div><div id="coverage" class="actions filters" aria-label="Filter airport cards"></div></div>
<div id="airport-cards" class="cards"></div>
<p class="field-row">Independent trade coach service. Confirm the exact terminal, handling agent and landside pickup point when you enquire.</p>
</div></section>
<section id="vehicles"><div class="wrap">
<p class="kicker">Coach &amp; Mini-Coach Specialists</p><h2>Fleet Lineup &amp; Vehicle Payload Matcher</h2>
<p class="note">Include suitcases, garment bags and equipment so we can confirm the right vehicle for the movement.</p>
<div class="matcher">
<label>Passengers <output id="count" for="matcher-pax">14</output><input id="matcher-pax" type="range" min="1" max="53" value="14"></label>
<label>Luggage / kit profile<select id="matcher-bags"><option>Standard suitcases</option><option>Light cabin bags</option><option>Oversized luggage or kit</option></select></label>
<label>Movement type<select id="matcher-movement"><option>Crew transfer</option><option>Charter group</option><option>Corporate delegation</option><option>Diversion or airport change</option></select></label>
<div class="match-result"><strong id="recommendation" aria-live="polite"></strong><p>Final fit depends on availability and luggage.</p><button type="button" id="apply">Use in Dispatch Brief</button></div>
</div>
<div class="cards fleet">
<article class="card" data-vehicle="Executive mini-coach"><h3>16-Seat Executive Mini-Coach</h3><p>Small crew rotations and light-bag delegations. Confirm bag counts before dispatch.</p></article>
<article class="card" data-vehicle="Mini-coach with luggage support"><h3>16-Seat Mini-Coach + Luggage Van</h3><p>Dedicated luggage support on request for crews with full rollaboards or oversized kit.</p></article>
<article class="card" data-vehicle="Midi coach"><h3>Midi Coach · 24–35 Seats</h3><p>For medium-sized groups or movements that need extra luggage space.</p></article>
<article class="card" data-vehicle="Executive coach"><h3>Executive Coach · 49–53 Seats</h3><p>For charter groups, sports teams and larger delegations.</p></article>
</div>
</div></section>
<section id="operations" class="white"><div class="wrap">
<p class="kicker">Operational Standards &amp; Terms</p><h2>Dispatch Rules for Aviation Desks</h2>
<div class="details">
<details open><summary>Pickup and flight changes</summary><p>Agree the landside pickup point with the handling desk. Provide an aircraft or operator reference if available, and flag any revised arrival time, diversion or airport change.</p></details>
<details><summary>Extra luggage and equipment</summary><p>Include bag counts and dimensions for large cases. Dedicated luggage support can be discussed when you enquire.</p></details>
<details><summary>Waiting, standby and booking confirmation</summary><p>Vehicle availability, waiting arrangements and any applicable charges are confirmed in writing for each movement. Advance authorisation is required for any requested airside access.</p></details>
<details><summary>Driver cover</summary><p>Extended waiting, long routes and overnight movements may require relief driver cover. Share the planned timings when you enquire.</p></details>
<details><summary>Out-of-hours enquiries and fees</summary><p>Availability, airport charges and any additional costs are confirmed for each movement.</p></details>
<details><summary>Cancellation and payment</summary><p>Agreed cancellation and payment terms are included with the written quotation.</p></details>
<details><summary>White-label movements</summary><p>Request unbranded presentation or confidentiality requirements in the dispatch brief.</p></details>
</div>
</div></section>
<section id="enquiry"><div class="wrap">
<p class="kicker">Trade Enquiries</p><h2>Build Your Dispatch Brief</h2><p class="note">Build your transfer brief, then copy it or open it in your email app to send to our team.</p>
<div class="split">
<form id="enquiry-form">
<div class="fields">
<label>Airport<select name="Airport" id="airport-select"></select></label>
<label>Movement<select name="Movement" id="movement"><option>Crew transfer</option><option>Charter group</option><option>Corporate delegation</option><option>Diversion or airport change</option><option>Other trade movement</option></select></label>
<label>Travel date<input type="date" name="Travel date" required></label>
<label>Local pickup time<input type="time" name="Local pickup time"></label>
<label class="full">Handling agent or landside meeting point<input id="handler" name="Handling agent or meeting point" maxlength="180"></label>
<label>Aircraft or operator reference<input name="Aircraft or operator reference" maxlength="80"></label>
<label>Passengers<input type="number" id="passengers" name="Passengers" min="1" required></label>
<label class="full">Pickup and destination<input name="Pickup and destination" maxlength="220" required></label>
<label class="full">Luggage and vehicle requirements<textarea id="requirements" name="Luggage and vehicle requirements" rows="2" maxlength="500"></textarea></label>
<label>Company<input name="Company" autocomplete="organization" maxlength="100" required></label>
<label>Contact name<input name="Contact name" autocomplete="name" maxlength="100" required></label>
<label>Work email<input name="Work email" type="email" autocomplete="email" maxlength="130" required></label>
<label>Telephone<input name="Telephone" type="tel" autocomplete="tel" maxlength="50"></label>
<label class="check full"><input type="checkbox" name="Unbranded presentation requested" value="Yes">Request unbranded presentation</label>
</div>
</form>
<aside class="brief"><h3>Live Dispatch Brief</h3><pre id="brief"></pre>
<div class="actions"><button type="submit" form="enquiry-form">Open email draft</button><button type="button" class="secondary" id="copy">Copy brief</button></div>
<p class="status" id="status" role="status"></p>
</aside></div></div></section>
</main>
<footer><div class="wrap"><div><a href="/"><strong>UK Inbound Ground Transport</strong></a><p>A trading name of Evershine Transport Limited · Feltham, West London</p></div><a href="mailto:info@ukinboundgroundtransport.com">info@ukinboundgroundtransport.com</a></div></footer>
<dialog id="service-sheet" aria-labelledby="sheet-title">
<p class="kicker">UK Inbound Ground Transport</p><h2 id="sheet-title">Private aviation coach &amp; crew transfers</h2>
<p>Trade service for flight handlers, charter brokers and crew travel desks. Operating base in Feltham, West London.</p>
<h3>Airports</h3><p id="sheet-airports"></p>
<table><thead><tr><th scope="col">Vehicle</th><th scope="col">Indicative use</th></tr></thead><tbody>
<tr><td>Executive mini-coach · up to 16 seats</td><td>Small groups and crews, subject to luggage</td></tr>
<tr><td>Mini-coach + luggage van</td><td>Dedicated luggage support on request</td></tr>
<tr><td>Midi coach · 24–35 seats</td><td>Medium-sized groups or extra luggage space</td></tr>
<tr><td>Executive coach · 49–53 seats</td><td>Charter groups, delegations and sports teams</td></tr>
</tbody></table>
<h3>What to send</h3><p>Airport, handling agent, date and local time, passenger and bag counts, meeting point and destination. Availability, vehicle allocation, waiting and charges are confirmed in writing. Standard pickup is landside.</p>
<p><strong>Trade enquiries</strong><br>info@ukinboundgroundtransport.com</p>
<div class="actions no-print"><button type="button" id="print">Print / save as PDF</button><form method="dialog" style="padding:0;border:0"><button class="secondary">Close</button></form></div>
</dialog>
<script>
const airports = [
  ['LHR', 'London Heathrow', 'From our Feltham base for crew hotel transfers, charter groups and cross-airport positioning.'],
  ['LGW', 'London Gatwick', 'Transfers from the agreed private aviation meeting point to hotels, London or onward destinations.'],
  ['LTN', 'London Luton', 'Crew and charter group transfers. Include the handling agent and terminal when you enquire.'],
  ['STN', 'London Stansted', 'Coach movements for charter groups, crew rotations and diversion enquiries.'],
  ['LCY', 'London City', 'Crew and executive group transfers to Canary Wharf, the City and onward destinations.'],
  ['FAB', 'Farnborough Airport', 'Crew and charter coach transfers to London, Hampshire and onward destinations. Confirm the landside meeting point with the handling desk.'],
  ['BQH', 'London Biggin Hill', 'Crew and charter coach transfers to London, Kent and onward destinations. Include the name of your handling agent and the agreed landside pickup point.']
];
const find = id => document.getElementById(id);
const form = find('enquiry-form');
const airport = find('airport-select');
const address = 'info@ukinboundgroundtransport.com';
let previousAirport = airports[0][0];

function renderBrief() {
  const data = new FormData(form);
  data.set('Airport', airport.selectedOptions[0].textContent);
  const entries = [...data].filter(([, value]) => value.trim() !== '');
  const lines = entries.map(([key, value]) => key + ': ' + value.trim());
  const briefing = ['Private aviation trade enquiry', '', ...lines].join('\\n');
  find('brief').textContent = briefing;
  return briefing;
}

function selectAirport(code) {
  if (code !== previousAirport) {
    find('handler').value = '';
    previousAirport = code;
  }
  airport.value = code;
  renderBrief();
}

function makeFilter(code, label) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'secondary';
  button.textContent = label;
  button.dataset.filter = code;
  button.setAttribute('aria-pressed', String(code === 'all'));
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(item => {
      item.setAttribute('aria-pressed', String(item.dataset.filter === code));
    });
    document.querySelectorAll('[data-airport]').forEach(card => {
      card.hidden = code !== 'all' && card.dataset.airport !== code;
    });
  });
  find('coverage').append(button);
}

async function copyText(value, feedback) {
  try {
    await navigator.clipboard.writeText(value);
    feedback(true);
  } catch {
    feedback(false);
  }
}

makeFilter('all', 'All Hubs');
for (const [code, name, description] of airports) {
  airport.add(new Option(name + ' (' + code + ')', code));
  makeFilter(code, code);

  const card = document.createElement('article');
  card.className = 'card';
  card.id = 'airport-' + code;
  card.dataset.airport = code;
  const badge = document.createElement('span');
  badge.className = 'airport-code';
  badge.textContent = code;
  const heading = document.createElement('h3');
  heading.textContent = name;
  const copy = document.createElement('p');
  copy.textContent = description;
  const buttons = document.createElement('div');
  buttons.className = 'actions';
  const ref = document.createElement('button');
  ref.type = 'button';
  ref.className = 'secondary';
  ref.textContent = 'Copy Reference Brief';
  ref.addEventListener('click', () => {
    copyText(name + ' (' + code + '). ' + description + ' Confirm the handler and landside pickup point.', copied => {
      ref.textContent = copied ? 'Copied' : 'Copy unavailable';
      setTimeout(() => { ref.textContent = 'Copy Reference Brief'; }, 1700);
    });
  });
  const enquire = document.createElement('button');
  enquire.type = 'button';
  enquire.textContent = 'Enquire for ' + code;
  enquire.addEventListener('click', () => {
    selectAirport(code);
    find('enquiry').scrollIntoView();
    airport.focus({preventScroll:true});
  });
  buttons.append(ref, enquire);
  card.append(badge, heading, copy, buttons);
  find('airport-cards').append(card);
}
find('sheet-airports').textContent = airports.map(([code, name]) => name + ' (' + code + ')').join(' · ');

function matchVehicle() {
  const passengers = find('matcher-pax');
  const count = passengers.valueAsNumber;
  if (!passengers.checkValidity() || !Number.isFinite(count)) return '';
  const luggage = find('matcher-bags').value;
  if (count > 35) return 'Executive coach';
  if (count > 16) return 'Midi coach';
  if (luggage === 'Oversized luggage or kit' || (count > 12 && luggage === 'Standard suitcases')) {
    return 'Mini-coach with luggage support';
  }
  return 'Executive mini-coach';
}

function showRecommendation() {
  const match = matchVehicle();
  find('count').textContent = find('matcher-pax').value;
  find('recommendation').textContent = match;
  document.querySelectorAll('[data-vehicle]').forEach(card => {
    card.classList.toggle('selected', card.dataset.vehicle === match);
  });
}
find('matcher-pax').addEventListener('input', showRecommendation);
find('matcher-bags').addEventListener('change', showRecommendation);
find('apply').addEventListener('click', () => {
  const match = matchVehicle();
  if (!match) {
    find('matcher-pax').focus();
    return;
  }
  find('passengers').value = find('matcher-pax').value;
  find('movement').value = find('matcher-movement').value;
  const requirements = find('requirements');
  const addition = find('matcher-bags').value + '. Suggested vehicle: ' + match + '.';
  if (!requirements.value.includes(addition)) {
    requirements.value = [requirements.value, addition].filter(Boolean).join('\\n');
  }
  renderBrief();
  find('enquiry').scrollIntoView();
  find('passengers').focus({preventScroll:true});
});
airport.addEventListener('change', () => selectAirport(airport.value));
form.addEventListener('input', renderBrief);
form.addEventListener('submit', event => {
  event.preventDefault();
  const subject = 'Private aviation trade enquiry — ' + airport.value;
  const body = renderBrief();
  location.href = 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  find('status').textContent = 'If your email app does not open, copy the brief and email it directly.';
});
find('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(renderBrief());
    find('status').textContent = 'Transfer brief copied.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(find('brief'));
    selection.removeAllRanges();
    selection.addRange(range);
    find('status').textContent = 'Transfer brief selected. Use your device’s Copy command.';
  }
});
function openSheet(event) {
  event.preventDefault();
  find('service-sheet').showModal();
}
find('open-sheet').addEventListener('click', openSheet);
find('nav-sheet').addEventListener('click', openSheet);
find('menu').addEventListener('click', () => {
  const open = find('navigation').classList.toggle('open');
  find('menu').setAttribute('aria-expanded', String(open));
});
find('print').addEventListener('click', () => window.print());
showRecommendation();
renderBrief();
</script>
</body>
</html>
`;

export function GET() {
  return new Response(page, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
