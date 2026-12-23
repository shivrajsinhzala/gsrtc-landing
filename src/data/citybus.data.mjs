/**
 * City bus pages: buses run by a municipal corporation, not by GSRTC.
 *
 * Why: searches such as "vadodara city bus timetable" reach the ST bus stand pages (Search Console,
 * 25 Sep to 24 Dec 2026: 2,546 impressions and 65 clicks on the Vadodara one), and those pages
 * list ST buses, so they do not answer the question.
 *
 * A city gets a page only when its corporation publishes a current timetable. Vadodara: the
 * PM e-Bus Sewa sheets on vmc.gov.in/pmebus.aspx (files dated 24 August 2026, stop list 8 August
 * 2026), read on 24 December 2026 into vadodara-city-bus.json. `out` and `back` are the departure
 * times from the first stop, in minutes after midnight. Checked and left out for now: Jamnagar
 * (the corporation's route list has no date and shows Rs 5 fares, from before its electric buses)
 * and Rajkot (no official timetable found online).
 */
import fs from 'node:fs';
import path from 'node:path';

const VMC = 'https://vmc.gov.in/pmebus.aspx';
const DATA = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/vadodara-city-bus.json'), 'utf8'));

const META = {
  Ajwa: { to: 'Ajwa', gu: 'આજવા', end: 'Ajwa Garden', note: 'In the afternoon sheet the listed times stop at Kamla Nagar Lake, so confirm with the conductor that your bus continues to Ajwa Garden.' },
  Manjusar_GIDC: { to: 'Manjusar GIDC', gu: 'મંજુસર GIDC', end: 'Manjusar GIDC Gate', note: 'The corporation\'s stop list calls this the Savli route, but its timetable covers Sayajigunj to Manjusar GIDC only.' },
  Nandesari: { to: 'Nandesari', gu: 'નંદેસરી', end: 'Nandesari Chokdi', note: 'It passes Chhani, GSFC and Ranoli on the way.' },
  Padra: { to: 'Padra', gu: 'પાદરા', end: 'M.K. Amin College, Padra', note: 'It passes Akshar Chowk, BAPS Hospital in Atladra and Bil Chokdi.' },
  Por_GIDC: { to: 'Por GIDC', gu: 'પોર GIDC', end: 'Por GIDC', note: 'It passes Lalbaug, Susen Circle and Makarpura bus depot.' },
  Sindhrot: { to: 'Sindhrot', gu: 'સિંધરોટ', end: 'Sindhrot Bridge', note: 'It passes Chakli Circle, GMERS Hospital in Gotri and Sevasi.' },
};

const clock = (m) => `${(Math.floor(m / 60) + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'AM' : 'PM'}`;
const range = (list) => `${clock(list[0])} to ${clock(list.at(-1))}`;
/** The longest wait between two departures: every route stops for a few hours around midday. */
function longest(list) {
  let best = [0, 0];
  for (let i = 1; i < list.length; i++) if (list[i] - list[i - 1] > best[1] - best[0]) best = [list[i - 1], list[i]];
  return best;
}
const part = (list, a, b) => list.filter((m) => m >= a && m < b).map((m) => clock(m).replace(' ', '&nbsp;')).join(', ') || 'None';

const routes = DATA.map((r) => ({ ...r, ...META[r.key], id: r.key.toLowerCase().replace(/_/g, '-') }));

const depTable = (r) => `
  <div class="table-wrap google-anno-skip"><table class="reveal">
    <tr><th>Leaves</th><th>Before noon</th><th>12 noon to 5 PM</th><th>After 5 PM</th></tr>
    <tr><td><b>Sayajigunj</b></td><td>${part(r.out, 0, 720)}</td><td>${part(r.out, 720, 1020)}</td><td>${part(r.out, 1020, 1441)}</td></tr>
    <tr><td><b>${r.to}</b></td><td>${part(r.back, 0, 720)}</td><td>${part(r.back, 720, 1020)}</td><td>${part(r.back, 1020, 1441)}</td></tr>
  </table></div>`;

const section = (r) => {
  const [a, b] = longest(r.out);
  return `
  <h2 class="reveal" id="${r.id}">Sayajigunj to ${r.to} city bus (${r.gu})</h2>
  <p class="reveal">${r.out.length} buses leave Sayajigunj, from ${range(r.out)}, and ${r.back.length} come back from ${r.to}, from ${range(r.back)}. No bus leaves Sayajigunj between ${clock(a)} and ${clock(b)}. ${r.note}</p>${depTable(r)}
  <p class="reveal"><b>Stops:</b> ${r.stops.map(([en, gu]) => `${en} (${gu})`).join(', ')}.</p>`;
};

const lastOut = [...routes].sort((a, b) => b.out.at(-1) - a.out.at(-1))[0];

export const CITY_BUS_PAGES = [{
  slug: 'vadodara-city-bus-timetable',
  plateForm: false,
  eyebrow: 'City bus',
  crumbLabel: 'Vadodara city bus timetable',
  title: 'Vadodara City Bus Timetable: 6 Routes, All Timings',
  description: 'Vadodara city bus timings from Sayajigunj to Ajwa, Manjusar, Nandesari, Padra, Por GIDC and Sindhrot: every departure both ways, first and last bus, and stops.',
  h1: 'Vadodara city bus timetable',
  lede: 'Every departure of the six electric city bus routes (વડોદરા સિટી બસ) from Sayajigunj, in both directions, from the municipal corporation\'s own timetable.',
  body: `
  <h2 class="reveal">First and last bus on each route</h2>
  <p class="reveal">All six routes start at Sayajigunj (Jan Mahel), next to Vadodara railway station, and the first bus leaves at ${clock(Math.min(...routes.map((r) => r.out[0])))}. The latest departure is the ${clock(lastOut.out.at(-1))} to ${lastOut.to}.</p>
  <div class="table-wrap google-anno-skip"><table class="reveal route-facts">
    <tr><th>Route</th><th>From Sayajigunj</th><th>Back to Sayajigunj</th><th>Midday break</th></tr>
    ${routes.map((r) => { const [a, b] = longest(r.out); return `<tr><td><a href="#${r.id}">Sayajigunj to ${r.to}</a></td><td>${range(r.out)}</td><td>${range(r.back)}</td><td>${clock(a)} to ${clock(b)}</td></tr>`; }).join('\n    ')}
  </table></div>
  <p class="reveal"><b>Watch the midday break.</b> The buses run in a morning and an afternoon shift, and no bus leaves Sayajigunj for two to four hours between them. If you travel around lunchtime, check the last column first.</p>
${routes.map(section).join('\n')}

  <h2 class="reveal">Before you travel</h2>
  <ul class="reveal">
    <li>The times are departures from the first stop. At later stops the bus comes after that, so be there early.</li>
    <li>The corporation's sheets do not say whether Sundays and holidays differ, and they show no fares. Ask the conductor or call the corporation on <a href="tel:18002330265">1800-233-0265</a>.</li>
    <li>These six are the electric PM e-Bus Sewa routes. Other city buses run in Vadodara too, and we found no current official timetable for them, so they are not listed here.</li>
  </ul>
  <p class="reveal">Source: <a href="${VMC}" rel="noopener" target="_blank">Vadodara Municipal Corporation, PM-eBus Sewa</a>. Timetable files dated 24 August 2026, checked on 24 December 2026. This site is independent and is not run by the corporation or GSRTC.</p>

  <h2 class="reveal">Going to another city?</h2>
  <p class="reveal">City buses stay around Vadodara. For Ahmedabad, Surat, Godhra and other towns take a GSRTC bus: see the <a href="/vadodara-st-bus-tracker">Vadodara bus stand time table</a>.</p>`,
  faq: [
    { q: 'What time does the first city bus start in Vadodara?', a: `On the six electric routes from Sayajigunj the first bus leaves at ${clock(routes[0].out[0])}, in both directions.` },
    { q: 'What time is the last city bus from Sayajigunj?', a: `${routes.map((r) => `${r.to}: ${clock(r.out.at(-1))}`).join('. ')}.` },
    { q: 'Is there a city bus from Vadodara to Padra?', a: (() => { const r = routes.find((x) => x.key === 'Padra'); return `Yes. ${r.out.length} buses leave Sayajigunj for Padra, from ${range(r.out)}, passing Lalbaug, Akshar Chowk and Bil Chokdi.`; })() },
    { q: 'Can I track a Vadodara city bus on ST Tracker?', a: 'No. ST Tracker shows GSRTC (state transport) buses only. City buses are run for the municipal corporation and are not in its data.' },
  ],
  related: [
    { href: '/vadodara-st-bus-tracker', label: 'Vadodara bus stand time table (GSRTC)' },
    { href: '/ahmedabad-vadodara-bus', label: 'Ahmedabad to Vadodara bus' },
    { href: '/vadodara-surat-bus', label: 'Vadodara to Surat bus' },
  ],
}];
