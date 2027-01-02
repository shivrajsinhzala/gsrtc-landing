/**
 * The GSRTC Volvo timetable pages. Times and fares come from volvo.gen.mjs, which was copied
 * from GSRTC's own booking search for one weekday, so every count here is worded as "on that
 * day's list", never as a promise for every date.
 *
 * These sit beside the corridor pages (/ahmedabad-surat-bus and so on), which list every bus
 * class. Searches such as "ahmedabad to surat volvo gsrtc time table" landed there on pages
 * where the Volvo rows were spread through 160 to 350 others, with no Volvo fare at all.
 */
import { clock12, duration } from './timetables.mjs';
import { VOLVO, VOLVO_CHECKED, VOLVO_TRAVEL } from './volvo.gen.mjs';

const APP = 'https://tracker.shivrajsinh.in';
const BOOK = '<a href="https://gsrtc.in/site/" target="_blank" rel="noopener">gsrtc.in</a>';
const CHECKED = '2 January 2027';
const TRAVEL = 'Wednesday 6 January 2027';
if (VOLVO_CHECKED !== '2027-01-02' || VOLVO_TRAVEL !== '2027-01-06') throw new Error('volvo.data.mjs: update CHECKED and TRAVEL with the new data');

const [TIME, FROM, TO, MINS, FARE, VIA] = [0, 1, 2, 3, 4, 5];
const ids = { ahmedabad: [464, 'Ahmedabad'], surat: [505, 'Surat'], vadodara: [502, 'Vadodara'], rajkot: [470, 'Rajkot'] };
const appUrl = (a, b) => `${APP}/?from=${ids[a][0]}&amp;to=${ids[b][0]}&amp;fromName=${ids[a][1]}&amp;toName=${ids[b][1]}`;
const rows = (pair) => VOLVO[pair].volvo;
const t = (row) => clock12(row[TIME]);
const first = (pair) => t(rows(pair)[0]);
const firstMorning = (pair) => t(rows(pair).find((r) => r[TIME] >= '04:00'));
const last = (pair) => t(rows(pair).at(-1));
const count = (pair, via) => rows(pair).filter((r) => !via || r[VIA] === via).length;
const fares = (pair) => [...new Set(rows(pair).map((r) => r[FARE]))].sort((a, b) => a - b);
const fareText = (pair) => { const f = fares(pair); return f.length === 1 ? `₹${f[0]}` : `₹${f[0]} to ₹${f.at(-1)}`; };
/** The journey time most of the buses are listed at. */
const usual = (pair) => {
  const n = new Map();
  for (const r of rows(pair)) n.set(r[MINS], (n.get(r[MINS]) || 0) + 1);
  return duration([...n].sort((a, b) => b[1] - a[1])[0][0]);
};
const list = (items) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items.at(-1)}` : items[0]);
const timesOf = (pair, test) => list(rows(pair).filter(test).map(t));

const BUCKETS = [['05:00', 'Before 5 AM'], ['12:00', 'Morning'], ['17:00', 'Afternoon'], ['21:00', 'Evening'], ['24:00', 'Night']];
const VIA_LABEL = { city: 'Through Vadodara', bypass: 'Vadodara bypass', nonstop: 'Non-stop' };

/** Departures for one direction. The fare column appears only where buses differ in price. */
function table(pair, { withVia = false } = {}) {
  const showFare = fares(pair).length > 1;
  let from = '00:00';
  return BUCKETS.map(([until, label]) => {
    const part = rows(pair).filter((r) => r[TIME] >= from && r[TIME] < until);
    from = until;
    if (!part.length) return '';
    return `
  <h3 class="tt-group">${label} <span>· ${part.length} ${part.length === 1 ? 'bus' : 'buses'}</span></h3>
  <div class="table-wrap tt google-anno-skip">
  <table>
    <thead><tr><th scope="col">Departs</th><th scope="col">Runs</th>${withVia ? '<th scope="col">Way</th>' : ''}${showFare ? '<th scope="col">Fare</th>' : ''}</tr></thead>
    <tbody>
${part.map((r) => `      <tr><td class="tt-time">${t(r)}</td><td>${r[FROM]} to ${r[TO]}<span class="tt-dur">${duration(r[MINS])}</span></td>${withVia ? `<td>${VIA_LABEL[r[VIA]]}</td>` : ''}${showFare ? `<td>₹${r[FARE]}</td>` : ''}</tr>`).join('\n')}
    </tbody>
  </table>
  </div>`;
  }).join('');
}

const chips = (pair) => `<p class="tt-times google-anno-skip">${rows(pair).map((r) => `<span>${t(r)}</span>`).join(' ')}</p>`;

const facts = (items) => `
  <div class="table-wrap tt google-anno-skip">
  <table class="reveal route-facts">
    ${items.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('\n    ')}
  </table>
  </div>`;

const source = (from, to) => `<p class="reveal tt-note">Source: GSRTC’s booking search on ${BOOK}, checked on ${CHECKED} for travel on ${TRAVEL}. The time is when the bus leaves ${from} on the way out and ${to} on the way back. Journey times are the ones GSRTC lists. Times, fares and the number of buses can change by date, so check your own date before you travel. This is an independent guide, not a GSRTC website.</p>`;

const AS = 'ahmedabad>surat'; const SA = 'surat>ahmedabad';
const AV = 'ahmedabad>vadodara'; const VA = 'vadodara>ahmedabad';
const VS = 'vadodara>surat'; const SV = 'surat>vadodara';
const AR = 'ahmedabad>rajkot'; const RA = 'rajkot>ahmedabad';

const L = {
  hub: { href: '/gsrtc-volvo-bus-time-table', label: 'GSRTC Volvo bus time table: all main routes' },
  as: { href: '/ahmedabad-to-surat-volvo-bus-time-table', label: 'Ahmedabad to Surat Volvo time table' },
  av: { href: '/ahmedabad-to-vadodara-volvo-bus-time-table', label: 'Ahmedabad to Vadodara Volvo time table' },
  vs: { href: '/vadodara-to-surat-volvo-bus-time-table', label: 'Vadodara to Surat Volvo time table' },
  track: { href: '/gsrtc-volvo-sleeper-ac-bus-tracking', label: 'Track a GSRTC Volvo bus live' },
  pnr: { href: '/gsrtc-online-booking-pnr-tracking', label: 'Find your bus from the PNR on your ticket' },
  cancel: { href: '/gsrtc-ticket-cancellation-refund', label: 'GSRTC ticket cancellation and refund rules' },
};

/** Which Volvo page each corridor page should link to (used by pages.data.mjs). */
export const VOLVO_LINKS = {
  'ahmedabad-surat-bus': [L.as, L.hub],
  'ahmedabad-vadodara-bus': [L.av, L.hub],
  'vadodara-surat-bus': [L.vs, L.hub],
  'ahmedabad-rajkot-bus': [{ ...L.hub, href: `${L.hub.href}#rajkot`, label: 'Ahmedabad to Rajkot Volvo times and fare' }],
  'gsrtc-volvo-sleeper-ac-bus-tracking': [L.hub, L.as, L.av, L.vs],
};

const hub = {
  slug: 'gsrtc-volvo-bus-time-table',
  plateForm: false,
  title: 'GSRTC Volvo Bus Time Table & Fare 2027: All Main Routes',
  description: `GSRTC Volvo timings and fares: Ahmedabad to Vadodara ${fareText(AV)}, Rajkot ${fareText(AR)}, Surat ${fareText(AS)}, Vadodara to Surat ${fareText(VS)}. First and last bus.`,
  crumbLabel: 'GSRTC Volvo time table',
  eyebrow: 'Volvo time table',
  h1: 'GSRTC Volvo bus time table and fare',
  lede: `Times and fares for Gujarat ST’s Volvo buses, from GSRTC’s own booking list checked on ${CHECKED}. Ahmedabad to Vadodara is the busiest, with ${count(AV)} Volvo buses in one day.`,
  body: `
  <h2 class="reveal">GSRTC Volvo routes, fares and timings</h2>
  <p class="reveal">Ahmedabad times are for Nehrunagar, where every bus in this table stops. Fares are for one adult.</p>
  <div class="table-wrap tt google-anno-skip">
  <table>
    <thead><tr><th scope="col">Route</th><th scope="col">First</th><th scope="col">Last</th><th scope="col">Fare</th></tr></thead>
    <tbody>
${[[AV, 'Ahmedabad to Vadodara', L.av.href], [VA, 'Vadodara to Ahmedabad', `${L.av.href}#return`], [AS, 'Ahmedabad to Surat', L.as.href], [SA, 'Surat to Ahmedabad', `${L.as.href}#return`], [AR, 'Ahmedabad to Rajkot', '#rajkot'], [RA, 'Rajkot to Ahmedabad', '#rajkot'], [VS, 'Vadodara to Surat', L.vs.href], [SV, 'Surat to Vadodara', `${L.vs.href}#return`]]
    .map(([p, name, href]) => `      <tr><td><a href="${href}">${name}</a><span class="tt-dur">${count(p)} buses, about ${usual(p)}</span></td><td class="tt-time">${first(p)}</td><td class="tt-time">${last(p)}</td><td>${fareText(p)}</td></tr>`).join('\n')}
    </tbody>
  </table>
  </div>
  <p class="reveal">A first bus soon after midnight is a night service passing through from another city. If you want the first morning Volvo, it is ${firstMorning(AV)} from Ahmedabad to Vadodara and Surat, ${firstMorning(AR)} to Rajkot and ${firstMorning(VA)} from Vadodara to Ahmedabad.</p>

  <h2 class="reveal" id="rajkot">Ahmedabad to Rajkot Volvo timings</h2>
  <p class="reveal">All ${count(AR)} Volvo buses cost ${fareText(AR)} and most take ${usual(AR)}. You never wait more than an hour between 5:15 AM and 10:15 PM. Most start at Geeta Mandir and then stop at Nehrunagar. Times below are from Nehrunagar.</p>
  ${chips(AR)}
  <p class="reveal">The quickest listed bus is the 7:40 AM, at 3 h 50 min. The 7:15 AM starts at Ahmedabad Airport Terminal 2, which saves a trip into the city if you have just landed.</p>
  <h3 class="tt-group">Rajkot to Ahmedabad <span>· ${count(RA)} Volvo buses</span></h3>
  ${chips(RA)}
  <p class="reveal">Going back, the 5:00 PM from Rajkot runs to Ahmedabad Airport Terminal 2. The 1:30 AM, 5:00 AM, 2:30 PM, 4:20 PM and 11:40 PM continue to Gandhinagar. For every other bus class, see the <a href="/ahmedabad-rajkot-bus">full Ahmedabad to Rajkot time table</a>.</p>

  <h2 class="reveal">Volvo buses to Somnath, Dwarka, Jamnagar, Bhuj and beyond</h2>
  <p class="reveal">A few Volvo services run much further than the main city pairs. These were on the same day’s list:</p>
  <div class="table-wrap tt google-anno-skip">
  <table>
    <thead><tr><th scope="col">Going to</th><th scope="col">Board at</th><th scope="col">Time</th></tr></thead>
    <tbody>
      <tr><td>Somnath, by Rajkot, Junagadh and Sasan</td><td>Nehrunagar</td><td class="tt-time">6:00 AM</td></tr>
      <tr><td>Somnath, by Rajkot and Junagadh</td><td>Nehrunagar</td><td class="tt-time">8:30 PM</td></tr>
      <tr><td>Dwarka, by Rajkot and Jamnagar</td><td>Nehrunagar</td><td class="tt-time">10:15 PM</td></tr>
      <tr><td>Jamnagar, by Rajkot</td><td>Nehrunagar</td><td class="tt-time">7:00 AM<br>3:45 PM</td></tr>
      <tr><td>Bhuj, by Gandhidham</td><td>Vadodara</td><td class="tt-time">6:00 AM<br>9:50 PM</td></tr>
      <tr><td>Nathdwara, by Godhra and Udaipur</td><td>Surat Adajan</td><td class="tt-time">4:00 PM</td></tr>
      <tr><td>Ambaji</td><td>Surat Adajan</td><td class="tt-time">6:00 PM</td></tr>
      <tr><td>Deesa, by Mehsana and Palanpur</td><td>Surat Central</td><td class="tt-time">6:00 AM</td></tr>
      <tr><td>Rajkot, by Vadodara</td><td>Surat Adajan</td><td class="tt-time">8:30 AM</td></tr>
      <tr><td>Navsari</td><td>Nehrunagar</td><td class="tt-time">10:00 PM</td></tr>
      <tr><td>Vapi, by Surat</td><td>Nehrunagar</td><td class="tt-time">11:00 PM</td></tr>
    </tbody>
  </table>
  </div>
  <p class="reveal">We checked that these buses are listed, not the full fare to their last stop. With one or two a day, miss one and the next may be tomorrow, so book these ahead.</p>

  <h2 class="reveal">Volvo, AC Luxury or sleeper: what you pay</h2>
  <p class="reveal">Volvo was the most expensive class on every route here. AC Luxury is also air-conditioned and costs about 30% less, but there are only a few a day.</p>
  <div class="table-wrap tt google-anno-skip">
  <table>
    <thead><tr><th scope="col">Route</th><th scope="col">Volvo</th><th scope="col">AC Luxury</th><th scope="col">Times</th></tr></thead>
    <tbody>
${[[AV, 'Ahmedabad to Vadodara'], [AS, 'Ahmedabad to Surat'], [VS, 'Vadodara to Surat'], [AR, 'Ahmedabad to Rajkot']].map(([p, name]) => `      <tr><td>${name}</td><td>${fareText(p)}</td><td>₹${VOLVO[p].acLuxury[0][FARE]}</td><td>${list(VOLVO[p].acLuxury.map(t))}</td></tr>`).join('\n')}
    </tbody>
  </table>
  </div>
  <p class="reveal">Want a bed for a night trip? That is the Sleeper class, which GSRTC lists separately. See <a href="/gsrtc-bus-types-classes">how each GSRTC bus class differs</a>.</p>

  <h2 class="reveal">How to find Volvo buses on the GSRTC booking site</h2>
  <p class="reveal">The site uses its own stop names, and each stop gives its own list of buses. Type these:</p>
  <ul class="reveal">
    <li><b>Ahmedabad:</b> AHMEDABAD NEHRUNAGAR, or AHMEDABAD GITA MANDIR BUS PORT</li>
    <li><b>Vadodara:</b> BARODA CENTRAL BUS STATION (it is filed under Baroda)</li>
    <li><b>Surat:</b> SURAT CENTRAL BUS STAND, or SURAT ADAJAN BUS STAND</li>
    <li><b>Rajkot:</b> RAJKOT BUSPORT</li>
  </ul>
  <p class="reveal">Choose each name from the drop-down, pick the date and search. The results are grouped by class, so look for the <b>VOLVO</b> heading. It also shows the total number of Volvo trips.</p>

  <h2 class="reveal">See where your Volvo is now</h2>
  <p class="reveal">On the day, open <a href="${APP}">ST Tracker</a> and search by number plate, route or PNR. Our <a href="/gsrtc-volvo-sleeper-ac-bus-tracking">Volvo tracking guide</a> explains each way.</p>

  <div lang="gu">
  <h2 class="reveal">GSRTC વોલ્વો બસનો સમય અને ભાડું</h2>
  <p class="reveal">અમદાવાદથી વડોદરા ₹310, રાજકોટ ₹547 અને સુરત ₹666 થી ₹695. વડોદરાથી સુરત ₹370 થી ₹384. અમદાવાદમાં મોટા ભાગની વોલ્વો નહેરુનગરથી મળે છે. આ સમય અને ભાડાં ${BOOK} પર 2 જાન્યુઆરી 2027ના રોજ જોયેલાં છે. મુસાફરી પહેલાં તમારી તારીખ ફરી તપાસો.</p>
  </div>
  ${source('the first city', 'the second city')}`,
  faq: [
    { q: 'What is the GSRTC Volvo fare from Ahmedabad?', a: `From Ahmedabad Nehrunagar, a Volvo seat costs ${fareText(AV)} to Vadodara, ${fareText(AR)} to Rajkot and ${fareText(AS)} to Surat, as listed on gsrtc.in on ${CHECKED}.` },
    { q: 'Which GSRTC route has the most Volvo buses?', a: `Ahmedabad to Vadodara, with ${count(AV)} Volvo buses in each direction on the day we checked. Ahmedabad to Surat had ${count(AS)}, Ahmedabad to Rajkot ${count(AR)} and Vadodara to Surat ${count(VS)}.` },
    { q: 'Is there a GSRTC Volvo from Ahmedabad to Somnath or Dwarka?', a: 'Yes. From Nehrunagar, two Volvo buses go on to Somnath, at 6:00 AM and 8:30 PM, and one goes to Dwarka at 10:15 PM. All three run through Rajkot.' },
    { q: 'Does any GSRTC Volvo go to Ahmedabad Airport?', a: 'Yes, on the Rajkot route. A 7:15 AM Volvo to Rajkot starts at Ahmedabad Airport Terminal 2, and the 5:00 PM from Rajkot ends there.' },
    { q: 'Is a GSRTC Volvo the same as a sleeper bus?', a: 'No. Volvo buses are AC seaters. Sleeper buses have berths and are a separate class on the booking site, with lower fares on the routes we checked.' },
  ],
  related: [L.as, L.av, L.vs, L.track, { href: '/gsrtc-bus-types-classes', label: 'GSRTC bus types: Express, Gurjarnagri, Sleeper and Volvo' }],
};

const ahmedabadSurat = {
  slug: 'ahmedabad-to-surat-volvo-bus-time-table',
  plateForm: false,
  title: 'Ahmedabad to Surat Volvo Bus Time Table & Fare (GSRTC)',
  description: `${count(AS)} GSRTC Volvo buses from Ahmedabad Nehrunagar to Surat, ${fareText(AS)}. See every timing, which ones are non-stop, and the Surat to Ahmedabad list.`,
  crumbLabel: 'Ahmedabad to Surat Volvo',
  eyebrow: 'Volvo time table',
  h1: 'Ahmedabad to Surat Volvo bus time table',
  lede: `GSRTC lists ${count(AS)} Volvo buses in a day from Ahmedabad Nehrunagar to Surat for ${fareText(AS)}. Three of them go non-stop and are both quicker and cheaper.`,
  body: `
  <h2 class="reveal">Ahmedabad to Surat Volvo at a glance</h2>
  ${facts([
    ['Fare', '₹695 on most buses · ₹666 non-stop'],
    ['Journey time', 'About 5 h · 4 h 30 min non-stop'],
    ['First morning bus', `${firstMorning(AS)} from Nehrunagar`],
    ['Last bus', `${last(AS)} from Nehrunagar (Bhuj to Vapi service)`],
    ['Where it stops in Surat', `Surat Central for ${rows(AS).filter((r) => r[TO] === 'Surat Central').length} buses, Adajan for ${rows(AS).filter((r) => r[TO] === 'Surat Adajan').length}`],
  ])}

  <h2 class="reveal">Take the non-stop if you can</h2>
  <p class="reveal">The ${timesOf(AS, (r) => r[VIA] === 'nonstop')} are marked “Non Stop New Highway” by GSRTC. They take 4 h 30 min, half an hour less than the usual bus, and cost ₹29 less. Take care with the 1:45 PM: it ends at Adajan, not at Surat Central.</p>
  <p class="reveal">The other buses take one of two ways. ${count(AS, 'city')} go through Vadodara city. ${count(AS, 'bypass')} use the Vadodara bypass and do not stop at Vadodara Central, yet they save only 5 to 10 minutes on GSRTC’s own timings. Between those two, choose by departure time.</p>

  <h2 class="reveal" id="timings">Ahmedabad Nehrunagar to Surat: all Volvo timings</h2>
  <p class="reveal">From 4:46 AM until early evening there is a bus roughly every 30 minutes. After the ${t(rows(AS).find((r) => r[TIME] === '19:01'))} they thin out, and there is nothing between the 1:00 AM and the 4:46 AM.</p>
  ${table(AS, { withVia: true })}

  <h2 class="reveal" id="return">Surat to Ahmedabad: all Volvo timings</h2>
  <p class="reveal">${count(SA)} buses come back, from ${first(SA)} to ${last(SA)}. Here the gain is bigger: the 8:00 AM and 9:30 AM from Adajan use the Bharat Mala highway without a stop and are listed at 4 hours, against 4 h 50 min for most others. The 11:30 AM starts in Navsari, runs non-stop from Surat and is the cheapest at ₹650.</p>
  ${table(SA, { withVia: true })}

  <h2 class="reveal">Surat Central or Adajan?</h2>
  <p class="reveal">GSRTC treats these as two different stops. If you search only for Adajan you will miss most of the buses, because ${rows(AS).filter((r) => r[TO] === 'Surat Central').length} of the ${count(AS)} end at Surat Central. Adajan is useful for the west side of the city. Buses to Vyara, Navsari, Valsad and Vapi also pass through Surat, so check the drop-off point on your ticket.</p>

  <h2 class="reveal">Cheaper ways to travel the same route</h2>
  <p class="reveal">Volvo is almost the whole list from Nehrunagar. On the day we checked, the cheaper choices included one AC Luxury bus at 7:01 AM for ₹483 (it runs on to Shirdi), a 3:30 PM Luxury for ₹264 and a 4:50 AM Express for ₹226. Many more ordinary buses leave from Geeta Mandir. See <a href="/ahmedabad-surat-bus">every Ahmedabad to Surat ST bus</a>.</p>

  <h2 class="reveal">Book and track</h2>
  <p class="reveal">On ${BOOK}, pick AHMEDABAD NEHRUNAGAR and SURAT CENTRAL BUS STAND from the drop-down, then look under the VOLVO heading. On the day, see running buses in the app:</p>
  <p class="reveal"><a class="btn primary" href="${appUrl('ahmedabad', 'surat')}">Ahmedabad → Surat</a> &nbsp; <a class="btn" href="${appUrl('surat', 'ahmedabad')}">Surat → Ahmedabad</a></p>

  <div lang="gu">
  <h2 class="reveal">અમદાવાદથી સુરત વોલ્વો બસ</h2>
  <p class="reveal">નહેરુનગરથી સુરત માટે દિવસની ${count(AS)} વોલ્વો બસ છે. ભાડું ₹695 છે. સવારે 6:45, બપોરે 1:45 અને 2:46 ની બસ નોન-સ્ટોપ છે, તેનું ભાડું ₹666 છે અને તે સાડા ચાર કલાકમાં પહોંચાડે છે.</p>
  </div>
  ${source('Nehrunagar', 'Surat')}`,
  faq: [
    { q: 'What is the GSRTC Volvo fare from Ahmedabad to Surat?', a: `₹695 on most buses and ₹666 on the three non-stop ones, from Nehrunagar. One through bus from Bhuj is listed at ₹680. These were the fares on gsrtc.in on ${CHECKED}.` },
    { q: 'Which Ahmedabad to Surat Volvo is non-stop?', a: `The ${timesOf(AS, (r) => r[VIA] === 'nonstop')} from Nehrunagar. The 1:45 PM goes to Adajan and the other two to Surat Central.` },
    { q: 'How long does the Volvo take from Ahmedabad to Surat?', a: 'Most are listed at about 5 hours from Nehrunagar. The non-stop buses are listed at 4 hours 30 minutes.' },
    { q: 'What time is the last Volvo from Ahmedabad to Surat?', a: 'The 11:00 PM from Nehrunagar, a Bhuj to Vapi service. Before it there is a 10:00 PM bus that runs on to Navsari.' },
    { q: 'What time is the first Volvo from Surat to Ahmedabad?', a: 'The 5:30 AM from Adajan. From Surat Central the first is at 6:31 AM.' },
  ],
  related: [L.hub, L.vs, L.av, { href: '/ahmedabad-surat-bus', label: 'Ahmedabad to Surat: all GSRTC buses' }, L.pnr],
};

const ahmedabadVadodara = {
  slug: 'ahmedabad-to-vadodara-volvo-bus-time-table',
  plateForm: false,
  title: 'Ahmedabad to Vadodara Volvo Bus Time Table: ₹310 (GSRTC)',
  description: `${count(AV)} GSRTC Volvo buses a day from Ahmedabad Nehrunagar to Vadodara (Baroda), all ₹310, about 2 hours. Every timing, Ranip buses and the return list.`,
  crumbLabel: 'Ahmedabad to Vadodara Volvo',
  eyebrow: 'Volvo time table',
  h1: 'Ahmedabad to Vadodara (Baroda) Volvo time table',
  lede: `There is a GSRTC Volvo from Nehrunagar to Vadodara every 15 to 30 minutes for most of the day. All ${count(AV)} cost ₹310 and take about 2 hours on the expressway.`,
  body: `
  <h2 class="reveal">Do you need to book?</h2>
  <p class="reveal">With this many buses, a missed one usually costs you 15 to 30 minutes, not your day. The times to plan for are the edges: after 9:15 PM the gaps grow to 45 minutes or an hour, and after the 11:00 PM there is one bus at 1:00 AM and then none until 4:46 AM.</p>
  ${facts([
    ['Fare', '₹310 on every Volvo, both ways'],
    ['Journey time', 'About 2 h from Nehrunagar'],
    ['First morning bus', `${firstMorning(AV)} (a Surat bus) · 6:00 AM (ends at Vadodara)`],
    ['Last bus', last(AV)],
    ['Vadodara stop', 'Baroda Central Bus Station'],
  ])}

  <h2 class="reveal">Boarding at Ranip, Nehrunagar or Geeta Mandir</h2>
  <p class="reveal">Nehrunagar has every bus on this page. If you live in the north of the city, five morning buses start at <b>Ranip</b> and reach Nehrunagar at ${timesOf(AV, (r) => r[FROM] === 'Ranip')}. So leave Ranip before those times. GSRTC lists Nehrunagar, Ahmedabad and CTM as the stops on them.</p>
  <p class="reveal">The 10:00 AM is the one bus that lists Paldi and the central bus stand by name before CTM. For other buses, check the boarding points on the booking page before you go to Geeta Mandir, as not every expressway bus shows it.</p>

  <h2 class="reveal" id="timings">Ahmedabad Nehrunagar to Vadodara: all Volvo timings</h2>
  <p class="reveal">${rows(AV).filter((r) => r[TO] === 'Vadodara Central').length} of these end at Vadodara Central. The rest continue to Surat and South Gujarat, with the same ₹310 fare as far as Vadodara. If your bus is full, try one of those.</p>
  ${table(AV)}

  <h2 class="reveal" id="return">Vadodara to Ahmedabad: all Volvo timings</h2>
  <p class="reveal">The way back is just as busy, with ${count(VA)} buses. Buses from Surat and Valsad pass through Vadodara late into the night, at 10:15 PM, 11:15 PM and 11:55 PM, and again at 12:40, 1:15 and 2:15 AM. The next one after that is at 6:00 AM. Buses marked Ranip, from 5:30 PM to 8:00 PM, go past Nehrunagar to the north side.</p>
  ${table(VA)}

  <h2 class="reveal">A ₹215 AC bus on the same road</h2>
  <p class="reveal">Three AC Luxury buses cover this route for ₹215, which is ₹95 less than the Volvo. From Nehrunagar they leave at 5:50 AM (to the Statue of Unity), 7:01 AM (to Shirdi) and 3:20 PM (from Bhuj). They are listed at 2 h 10 min to 2 h 40 min. Coming back, look for the 7:10 AM, 6:45 PM and 10:35 PM from Vadodara.</p>
  <p class="reveal">For non-AC Express and Gurjarnagri buses, mostly from Geeta Mandir, see <a href="/ahmedabad-vadodara-bus">every Ahmedabad to Vadodara ST bus</a>.</p>

  <h2 class="reveal">Searching on the GSRTC site</h2>
  <p class="reveal">The booking site files the main stand under the old name. Type BARODA and choose BARODA CENTRAL BUS STATION, and AHMEDABAD NEHRUNAGAR at the other end. Then look under the VOLVO heading. To see what is on the road now, use the app:</p>
  <p class="reveal"><a class="btn primary" href="${appUrl('ahmedabad', 'vadodara')}">Ahmedabad → Vadodara</a> &nbsp; <a class="btn" href="${appUrl('vadodara', 'ahmedabad')}">Vadodara → Ahmedabad</a></p>

  <div lang="gu">
  <h2 class="reveal">અમદાવાદથી વડોદરા વોલ્વો બસ</h2>
  <p class="reveal">નહેરુનગરથી વડોદરા માટે દિવસની ${count(AV)} વોલ્વો બસ છે. દરેકનું ભાડું ₹310 છે અને આશરે 2 કલાક લાગે છે. સવારની પહેલી બસ 4:46 વાગ્યે અને છેલ્લી રાત્રે 11:00 વાગ્યે છે. રાણીપથી સવારે પાંચ વોલ્વો બસ ઉપડે છે.</p>
  </div>
  ${source('Nehrunagar', 'Vadodara')}`,
  faq: [
    { q: 'What is the Volvo bus fare from Ahmedabad to Vadodara?', a: `₹310 from Nehrunagar to Baroda Central, on all ${count(AV)} GSRTC Volvo buses listed when we checked on ${CHECKED}. The fare back to Ahmedabad is the same.` },
    { q: 'What time does the first Volvo leave Nehrunagar for Vadodara?', a: 'The first morning bus is at 4:46 AM and runs on to Surat. The first one that ends at Vadodara is at 6:00 AM. There is also a night bus from Morbi at 1:00 AM.' },
    { q: 'Is there a Volvo from Ranip to Vadodara?', a: `Yes. Five start at Ranip in the morning. They reach Nehrunagar at ${timesOf(AV, (r) => r[FROM] === 'Ranip')}, so they leave Ranip a little earlier.` },
    { q: 'How often do Volvo buses run between Ahmedabad and Vadodara?', a: 'Every 15 to 30 minutes from 6:00 AM until about 9:15 PM. After that they are up to an hour apart.' },
    { q: 'What time is the last Volvo from Vadodara to Ahmedabad?', a: 'The last before midnight is at 11:55 PM. More Surat and Valsad buses pass at 12:40, 1:15 and 2:15 AM.' },
  ],
  related: [L.hub, L.as, L.vs, { href: '/ahmedabad-vadodara-bus', label: 'Ahmedabad to Vadodara: all GSRTC buses' }, L.cancel],
};

const vadodaraSurat = {
  slug: 'vadodara-to-surat-volvo-bus-time-table',
  plateForm: false,
  title: 'Vadodara to Surat Volvo Bus Time Table & Fare (GSRTC)',
  description: `${count(VS)} GSRTC Volvo buses from Vadodara (Baroda) to Surat for ${fareText(VS)}. See all timings, the afternoon gap to avoid, and Surat to Vadodara buses.`,
  crumbLabel: 'Vadodara to Surat Volvo',
  eyebrow: 'Volvo time table',
  h1: 'Vadodara to Surat Volvo bus time table',
  lede: `${count(VS)} GSRTC Volvo buses link Baroda Central with Surat for ${fareText(VS)}. Look at the times before you go: there is no Volvo between 3:30 PM and 6:45 PM.`,
  body: `
  <h2 class="reveal">Two gaps to know about</h2>
  <p class="reveal">None of these buses starts in Vadodara. They come from Ahmedabad, Gandhinagar and further away, so they arrive in groups instead of at even times.</p>
  <ul class="reveal">
    <li><b>Afternoon:</b> after the 3:30 PM, the next Volvo is at 6:45 PM.</li>
    <li><b>Early morning:</b> after the 3:00 AM, the next is at 7:00 AM.</li>
  </ul>
  <p class="reveal">If you need to leave in a gap, this is still a very busy route for other classes. GSRTC listed ${VOLVO[VS].classes.express} Express and ${VOLVO[VS].classes.gurjarnagri} Gurjarnagri trips on the same day. They are on our <a href="/vadodara-surat-bus">full Vadodara to Surat time table</a>.</p>
  ${facts([
    ['Fare', '₹384 · ₹370 on two through buses'],
    ['Journey time', 'Usually 2 h 45 min · up to 4 h 15 min'],
    ['First bus after 5 AM', '7:00 AM'],
    ['Last bus', `${last(VS)} (on to Valsad)`],
    ['Vadodara stop', 'Baroda Central Bus Station'],
  ])}

  <h2 class="reveal">Check the Surat stop before you choose</h2>
  <p class="reveal">Buses to <b>Surat Central</b> are the quick ones, at 2 h 30 min to 2 h 55 min. Most of those to <b>Adajan</b> are listed at 3 h 25 min to 4 h 15 min. For the same ₹384, the 8:00 AM to Adajan takes 4 hours while the 7:30 AM to Surat Central takes 2 h 45 min. The one quick Adajan bus is the 7:15 PM, also 2 h 45 min.</p>
  <p class="reveal">The fastest on the list are the 7:01 PM and 9:00 PM from Gandhinagar, both 2 h 30 min.</p>

  <h2 class="reveal" id="timings">Vadodara to Surat: all Volvo timings</h2>
  ${table(VS)}

  <h2 class="reveal" id="return">Surat to Vadodara: all Volvo timings</h2>
  <p class="reveal">This direction is more even. ${count(SV)} buses run from ${first(SV)} to ${last(SV)}, and the longest wait is from 12:01 PM to 1:45 PM. Surat Central has ${rows(SV).filter((r) => r[FROM] === 'Surat Central').length} of them and Adajan ${rows(SV).filter((r) => r[FROM] === 'Surat Adajan').length}. Do not pick an Ahmedabad bus marked “By Pass Brd” or “Non Stop”. Those skip Vadodara Central and are not in this list.</p>
  ${table(SV)}

  <h2 class="reveal">Volvo or a cheaper bus at night?</h2>
  <p class="reveal">Overnight, sleeper buses from Saurashtra, Kutch and North Gujarat pass through Vadodara every few minutes between midnight and about 5:15 AM. GSRTC shows each at two prices, mostly ₹289 and ₹194, so open the seat map and check what you are paying for. Both are well below the Volvo’s ₹384. In the day, one AC Luxury bus leaves Vadodara at 9:40 AM for ₹268. It is on its way to Shirdi.</p>

  <h2 class="reveal">Book and track</h2>
  <p class="reveal">Search BARODA CENTRAL BUS STATION to SURAT CENTRAL BUS STAND on ${BOOK}. This search returns over 400 trips, so go straight to the VOLVO heading. Because these buses have already come a long way, check where yours is before leaving home:</p>
  <p class="reveal"><a class="btn primary" href="${appUrl('vadodara', 'surat')}">Vadodara → Surat</a> &nbsp; <a class="btn" href="${appUrl('surat', 'vadodara')}">Surat → Vadodara</a></p>

  <div lang="gu">
  <h2 class="reveal">વડોદરાથી સુરત વોલ્વો બસ</h2>
  <p class="reveal">વડોદરાથી સુરત માટે ${count(VS)} વોલ્વો બસ છે અને ભાડું ₹384 છે. બપોરે 3:30 પછીની વોલ્વો સીધી સાંજે 6:45 વાગ્યે છે. સુરત સેન્ટ્રલ જતી બસ આશરે પોણા ત્રણ કલાકમાં પહોંચે છે, પણ અડાજણ જતી મોટા ભાગની બસને વધુ સમય લાગે છે.</p>
  </div>
  ${source('Vadodara', 'Surat')}`,
  faq: [
    { q: 'What is the Volvo fare from Vadodara to Surat?', a: `₹384 on 26 of the ${count(VS)} GSRTC Volvo buses, and ₹370 on the through buses from Bhuj and Rajkot, as listed on gsrtc.in on ${CHECKED}.` },
    { q: 'How long does the Volvo take from Baroda to Surat?', a: 'Usually 2 hours 45 minutes to Surat Central. Most buses to Adajan are listed at 3 hours 25 minutes or more.' },
    { q: 'Is there a Volvo from Vadodara to Surat in the afternoon?', a: 'Yes, until 3:30 PM. After that the next Volvo is at 6:45 PM, so take an Express or Gurjarnagri bus if you need to leave in between.' },
    { q: 'What time is the first Volvo from Surat to Vadodara?', a: 'The 4:31 AM from Surat Central, which goes on to Gandhinagar. From Adajan the first is at 8:30 AM.' },
  ],
  related: [L.hub, L.as, L.av, { href: '/vadodara-surat-bus', label: 'Vadodara to Surat: all GSRTC buses' }, L.track],
};

export const VOLVO_PAGES = [hub, ahmedabadSurat, ahmedabadVadodara, vadodaraSurat];
