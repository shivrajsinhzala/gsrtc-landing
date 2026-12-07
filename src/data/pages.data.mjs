/**
 * Data for the generated landing pages — see scripts/build-landing-pages.mjs.
 *
 * All Station IDs below are pulled directly from GSRTC official station datasets
 * (scripts/seed-stations.json). Every route page links using real valid station IDs.
 */

import {
  directionTimetable, timetableHtml, sourceNote, summaryLine, typeList, clock12, duration, latestOf,
  hubTimetable, hubHtml,
} from './timetables.mjs';

const APP = 'https://tracker.shivrajsinh.in';

// Exported so the homepage's city and route link labels (HomeContent.astro) can show a city's
// Gujarati name on /gu without duplicating this list — every city here already carries one.
export const CITY = {
  ahmedabad: { name: 'Ahmedabad', id: 464, guj: 'અમદાવાદ' },
  surat: { name: 'Surat', id: 505, guj: 'સુરત' },
  // 502 is Vadodara Central. It was 15004 — "Vadodara (Dehgam)", a village stop near
  // Gandhinagar that shares the name — so every Vadodara route page and the homepage link
  // resolved to a station with no services at all: 0 buses in both directions on all four
  // pairs, against 15-80 on the real one. Verified before changing (502->529 Godhra 65,
  // 502->505 Surat 80, 502->676 Anand 21, 502->8402 Bharuch 15, 464->502 Ahmedabad 80).
  vadodara: { name: 'Vadodara', id: 502, guj: 'વડોદરા' },
  rajkot: { name: 'Rajkot', id: 470, guj: 'રાજકોટ' },
  bhavnagar: { name: 'Bhavnagar', id: 595, guj: 'ભાવનગર' },
  jamnagar: { name: 'Jamnagar', id: 497, guj: 'જામનગર' },
  gandhinagar: { name: 'Gandhinagar', id: 438, guj: 'ગાંધીનગર' },
  junagadh: { name: 'Junagadh', id: 1052, guj: 'જુનાગઢ' },
  bhuj: { name: 'Bhuj', id: 594, guj: 'ભુજ' },
  morbi: { name: 'Morbi', id: 462, guj: 'મોરબી' },
  mehsana: { name: 'Mehsana', id: 711, guj: 'મહેસાણા' },
  vapi: { name: 'Vapi', id: 585, guj: 'વાપી' },
  valsad: { name: 'Valsad', id: 543, guj: 'વલસાડ' },
  // Endpoints added for route pages only — they are deliberately absent from CITY_ROUTES's
  // *keys*, so no city page is generated for them. They do appear as destinations of the hub
  // they pair with, which is what gives their route page an inbound link. Each was picked from
  // the tracker's own search log and then checked against its own timetable data before being
  // added, per the Kevadia note below:
  // Khergam (41 buses on the Valsad pair), Mandvi (44 to Bhuj), Tankara (80 to Rajkot).
  khergam: { name: 'Khergam', id: 1807, guj: 'ખેરગામ' },
  mandvi: { name: 'Mandvi', id: 1083, guj: 'માંડવી(ભુજ)' },
  tankara: { name: 'Tankara', id: 1702, guj: 'ટંકારા' },
  navsari: { name: 'Navsari', id: 510, guj: 'નવસારી' },
  anand: { name: 'Anand', id: 676, guj: 'આણંદ' },
  nadiad: { name: 'Nadiad', id: 525, guj: 'નડિયાદ' },
  bharuch: { name: 'Bharuch', id: 8402, guj: 'ભરૂચ' },
  porbandar: { name: 'Porbandar', id: 1208, guj: 'પોરબંદર' },
  somnath: { name: 'Somnath', id: 799, guj: 'સોમનાથ' },
  veraval: { name: 'Veraval', id: 1084, guj: 'વેરાવળ' },
  dwarka: { name: 'Dwarka', id: 471, guj: 'દ્વારકા' },
  palanpur: { name: 'Palanpur', id: 576, guj: 'પાલનપુર' },
  godhra: { name: 'Godhra', id: 529, guj: 'ગોધરા' },
  surendranagar: { name: 'Surendranagar', id: 705, guj: 'સુરેન્દ્રનગર' },
  amreli: { name: 'Amreli', id: 931, guj: 'અમરેલી' },
  ambaji: { name: 'Ambaji', id: 603, guj: 'અંબાજી' },
  // Station id verified against scripts/seed-stations.json: "Diu", id 1193, hub city "Una".
  // Only paired with Rajkot below — see the note by ROUTE_PAIRS for why Ahmedabad/Vadodara/Surat
  // pairings (and Kevadia entirely) were tried and dropped.
  diu: { name: 'Diu', id: 1193, guj: 'દીવ' },
  himatnagar: { name: 'Himatnagar', id: 606, guj: 'હિંમતનગર' },
  palitana: { name: 'Palitana', id: 1081, guj: 'પાલીતાણા' },
  dakor: { name: 'Dakor', id: 526, guj: 'ડાકોર' },
  gandhidham: { name: 'Gandhidham', id: 650, guj: 'ગાંધીધામ' },
  patan: { name: 'Patan', id: 590, guj: 'પાટણ' },
  modasa: { name: 'Modasa', id: 642, guj: 'મોડાસા' },
  ankleshwar: { name: 'Ankleshwar', id: 519, guj: 'અંકલેશ્વર' },
  sasangir: { name: 'Sasan Gir', id: 1950, guj: 'સાસણ ગીર' },
  mumbai: { name: 'Mumbai Borivali', id: 1118, guj: 'મુંબઈ બોરીવલી' },
  udaipur: { name: 'Udaipur', id: 654, guj: 'ઉદયપુર' },
  shirdi: { name: 'Shirdi', id: 564, guj: 'શિરડી' },
  vyara: { name: 'Vyara', id: 516, guj: 'વ્યારા' },
  bardoli: { name: 'Bardoli', id: 509, guj: 'બારડોલી' },
  chhotaudepur: { name: 'Chhota Udepur', id: 626, guj: 'છોટાઉદેપુર' },
};

/** Name back to key, so a CITY object can be turned into the key its route slug is built from. */
export const CITY_KEY = Object.fromEntries(Object.entries(CITY).map(([k, v]) => [v.name, k]));

/**
 * The /gsrtc-bus-timetable corridor table. Its rows used to be typed in by hand ("every 15-30
 * mins, first 04:30 AM, last 23:45 PM") and disagreed with the route pages once those carried
 * GSRTC's real timings, so they are now built from the same data (src/data/timetables.mjs).
 * A corridor without data gets dashes rather than a guess.
 */
export const TOP_CORRIDORS = [
  ['ahmedabad', 'rajkot'], ['ahmedabad', 'surat'], ['ahmedabad', 'vadodara'], ['surat', 'rajkot'],
  ['vadodara', 'surat'], ['ahmedabad', 'bhavnagar'], ['ahmedabad', 'jamnagar'], ['rajkot', 'jamnagar'],
];

function topCorridorRow(a, b) {
  const tt = directionTimetable(a.id, b.id);
  const slug = `${CITY_KEY[a.name]}-${CITY_KEY[b.name]}-bus`;
  const cells = tt
    ? [
      `${tt.services.length} (${a.name} → ${b.name})`,
      clock12(tt.first.time),
      clock12(tt.last.time),
      [tt.km ? `${Math.round(tt.km)} km` : '', tt.typicalMins ? `~${duration(tt.typicalMins)}` : ''].filter(Boolean).join(' · ') || '—',
    ]
    : ['—', '—', '—', '—'];
  return `<tr><td><b>${a.name} ↔ ${b.name}</b></td>${cells.map((c) => `<td>${c}</td>`).join('')}<td><a href="/${slug}">View Schedule →</a></td></tr>`;
}

/** `&amp;` because this is dropped straight into an href="…" attribute. */
function routeUrl(a, b) {
  return `${APP}/?from=${a.id}&amp;to=${b.id}&amp;fromName=${encodeURIComponent(a.name)}&amp;toName=${encodeURIComponent(b.name)}`;
}

/** Feature and Guide pages */
const FEATURE_PAGES = [
  {
    slug: 'gsrtc-bus-number-plate-format',
    title: 'GSRTC Bus Number Plate Format Explained | ST Tracker',
    description: 'How GSRTC bus number plates are structured, how to read one on the front of a bus, and why the exact plate matters for live tracking.',
    crumbLabel: 'GSRTC bus number plate format',
    h1: 'GSRTC bus number plate format, explained',
    lede: 'Every GSRTC bus carries a plate like <code>GJ-18-ZT-1028</code>. Here is what each part means, and why getting it exactly right matters when you search.',
    body: `
  <h2 class="reveal">Reading the plate</h2>
  <p class="reveal">Gujarat ST buses use the standard Indian vehicle registration format: <code>GJ</code> for the state, a two-digit RTO (registration) code, a letter series, and a four-digit number — for example <code>GJ-18-ZT-1028</code>. The RTO code identifies where the vehicle was first registered, not the route it runs — a Rajkot-registered bus (<code>GJ-3</code>) can run anywhere in the state.</p>
  <p class="reveal">You'll usually find the plate painted on the front bumper and above the windscreen, and again on a metal plate at the rear.</p>

  <h2 class="reveal">Why the exact plate matters for tracking</h2>
  <p class="reveal">Live tracking looks the bus up by that exact registration, so a wrong digit returns nothing rather than the wrong bus. ST Tracker corrects common punctuation differences — spaces instead of dashes, lowercase letters — automatically, but a mistyped digit or letter still won't match.</p>
  <p class="reveal">Don't have the plate, or not sure you read it right? Search by the two stations you're travelling between instead — see <a href="/gsrtc-bus-timetable">the timetable guide</a> — and pick the right departure from the list rather than typing a plate at all.</p>`,
    faq: [
      { q: 'What does GJ-18 mean on a GSRTC bus?', a: 'GJ is the Gujarat state code, and 18 is the RTO (registration) code for where the bus was first registered (e.g. Gandhinagar / Ahmedabad region). It does not indicate which route the bus currently runs.' },
      { q: 'Can I track a bus with only part of the plate?', a: 'No — tracking needs the full registration to match the operator’s records. If you only caught part of it, search by route instead and pick the bus from the departure list.' },
      { q: 'Does it matter if I type the plate with or without dashes?', a: 'No. ST Tracker normalises spacing and dashes automatically before searching, so GJ18ZT1028 and GJ-18-ZT-1028 both work.' },
    ],
    related: [
      { href: '/gsrtc-live-bus-tracking', label: 'How GSRTC live bus tracking works' },
      { href: '/gsrtc-bus-timetable', label: 'GSRTC bus timetable between any two stations' },
    ],
  },
  {
    slug: 'gsrtc-bus-fleet',
    title: 'GSRTC Fleet Size — How Many ST Buses Run | ST Tracker',
    description: 'How many buses GSRTC operates, what a fleet this size means for live tracking coverage, and why not every bus is trackable at once.',
    crumbLabel: 'GSRTC bus fleet',
    h1: 'How big is the GSRTC bus fleet?',
    lede: 'GSRTC runs one of the largest state road transport fleets in India. Here is what that scale actually means for tracking any single bus in it.',
    body: `
  <h2 class="reveal">The numbers</h2>
  <p class="reveal">GSRTC's published fleet runs to <b>8,554 buses</b> across Gujarat's divisions and depots, serving <b>19,026 stations</b> — from major city terminals down to single-stop villages. That scale is why a plate-based search matters: no list of "today's departures" could stay usable at that size, but a single plate resolves to one bus immediately.</p>

  <h2 class="reveal">Fleet size vs. what's trackable right now</h2>
  <p class="reveal">Not all 8,554 buses are running at any given moment. Live tracking only works for a bus that is actually on a scheduled trip — buses at the depot, between shifts, or already parked for the night report no position, which is expected behaviour rather than a gap in coverage. At any moment, the trackable fleet is however many buses are actually out on the road.</p>

  <h2 class="reveal">Divisions and depots</h2>
  <p class="reveal">The fleet is organised into divisions, each covering a region of the state and made up of several depots — the base a given bus and its crew are assigned to. A bus's RTO code (see <a href="/gsrtc-bus-number-plate-format">the plate format guide</a>) hints at where it was registered, which is often but not always its home depot.</p>`,
    faq: [
      { q: 'How many buses does GSRTC operate?', a: 'GSRTC’s fleet runs to 8,554 buses, covering 19,026 stations across Gujarat.' },
      { q: 'Are all 8,554 buses trackable at once?', a: 'No. Live tracking only shows a bus while it is actually on a scheduled trip. A bus at the depot or between shifts reports no position until it sets off again.' },
      { q: 'What is a GSRTC depot?', a: 'A depot is the base a bus and its crew are assigned to. Several depots make up a division, and divisions together cover the whole state.' },
    ],
    related: [
      { href: '/gsrtc-tracker', label: 'GSRTC tracker — what it is and how it compares' },
      { href: '/gsrtc-bus-number-plate-format', label: 'GSRTC bus number plate format explained' },
    ],
  },
  {
    slug: 'nearby-st-bus-stops',
    title: 'Find ST Bus Stops Near You | ST Tracker',
    description: 'How to find GSRTC (ST) bus stations near your current location on a map, with distances — no typing a station name required.',
    crumbLabel: 'Nearby ST bus stops',
    h1: 'Find ST bus stops near you',
    lede: 'New to a town, or just not sure which stand is closest? See every ST bus stop around your current location on a map, with distances.',
    plateForm: false,
    body: `
  <h2 class="reveal">How it works</h2>
  <p class="reveal">The Nearby screen uses your device's location — only once you allow it — to show ST bus stations around you on a map, closest first, with the walking distance to each. There's nothing to type and no station name to guess at.</p>
  <p class="reveal">It's built for the moment a timetable search isn't the right tool: you're already somewhere, and the question is simply "which stand is closest to me right now."</p>

  <h2 class="reveal">Without allowing location access</h2>
  <p class="reveal">Location access is asked for, never assumed — the app explains why before the browser's own permission prompt appears, because a single accidental "Deny" turns location off for the site permanently. If you'd rather not share it, search by station name instead from the home screen and browse the full list of 19,026 covered stations.</p>

  <h2 class="reveal">Once you've found your stop</h2>
  <p class="reveal">Tap a nearby station to see its departures, or search a route from it directly — see <a href="/gsrtc-bus-timetable">the timetable guide</a> for how the two-station search works.</p>`,
    faq: [
      { q: 'How does "stops near me" know my location?', a: 'It uses your browser or device’s location permission, asked for explicitly with an explanation first — it is never assumed or requested silently.' },
      { q: 'Does it work without an account?', a: 'Yes. There is no account anywhere in ST Tracker, for this or any other feature.' },
      { q: 'Can I find nearby stops without allowing location access?', a: 'Yes — search by station name instead from the home screen, which works identically without location permission.' },
    ],
    related: [
      { href: '/gsrtc-tracker', label: 'GSRTC tracker — what it is and how it compares' },
      { href: '/gsrtc-bus-timetable', label: 'GSRTC bus timetable between any two stations' },
    ],
  },
  {
    slug: 'gsrtc-bus-delay-status',
    title: 'Is My GSRTC Bus Running Late? Check Its Delay | ST Tracker',
    description: 'How ST Tracker works out whether a GSRTC bus is running late, why it sometimes stays silent on delay, and how to check before you leave for the stand.',
    crumbLabel: 'GSRTC bus delay status',
    h1: 'Is my GSRTC bus running late?',
    lede: 'A live position on its own does not say "on time" or "late" — it has to be checked against the timetable. Here is how that works, and when the app deliberately says nothing.',
    body: `
  <h2 class="reveal">How delay is worked out</h2>
  <p class="reveal">Once a bus's live position is known, ST Tracker compares where it actually is against where the timetable says it should be by now, along its own route. The result is shown as a plain delay — "running about 8 minutes late" — rather than a raw coordinate you'd have to interpret yourself.</p>

  <h2 class="reveal">Why it sometimes shows nothing</h2>
  <p class="reveal">The app stays silent rather than guessing when the data can't support a confident number — a bus that's been stationary a long time, or an apparent delay bigger than a real bus would ever run, is treated as a sign the estimate itself is unreliable, not as a real two-hour delay. A blank field is meant to be more useful than a wrong one.</p>

  <h2 class="reveal">Typical delay, from real arrivals</h2>
  <p class="reveal">On routes the app watches closely, it also builds a picture of how a specific service usually runs — from real recorded arrival times, not the schedule — so a rider can see "usually around 8 minutes late" for a service they take often, once enough days of data exist.</p>`,
    faq: [
      { q: 'How does the app know if a bus is late?', a: 'It compares the bus’s live GPS position against the timetable for its own route, and reports the difference as a plain delay.' },
      { q: 'Why does the delay sometimes not show at all?', a: 'When the data can’t support a confident estimate — an unusually long stop, or an implausibly large gap — the app stays silent rather than showing a number it can’t back up.' },
      { q: 'Can I see how late a service usually runs, not just today?', a: 'Yes, once enough days of real arrivals have been recorded for that specific service.' },
    ],
    related: [
      { href: '/gsrtc-live-bus-tracking', label: 'How GSRTC live bus tracking works' },
      { href: '/gsrtc-bus-arrival-alerts', label: 'Get an alert before your GSRTC bus arrives' },
    ],
  },
  {
    slug: 'st-bus-crowd-status',
    title: 'How Full Is My ST Bus? Live Crowd Reports | ST Tracker',
    description: 'How crowd reports work on ST Tracker — seats, standing room, cancellations and replacements — reported by other riders before you decide which bus to wait for.',
    crumbLabel: 'ST bus crowd status',
    h1: 'How full is my ST bus?',
    lede: 'Riders report what they see, so you can decide which departure to wait for before you commit to one.',
    body: `
  <h2 class="reveal">Two separate things get reported</h2>
  <p class="reveal">Crowd reports cover two different questions, kept apart deliberately: how full the bus is (seats free, standing room, packed), and its service status (cancelled, replaced by a different bus, or simply never showed up). A cancelled bus doesn't have an occupancy — mixing the two would make neither answer trustworthy.</p>

  <h2 class="reveal">Where you see it</h2>
  <p class="reveal">On the departures list for a route, each upcoming service shows what riders have reported, before you pick one to wait for. It's most useful exactly there — deciding between two buses fifteen minutes apart is a different decision when one is reported standing-room-only and the other has seats.</p>

  <h2 class="reveal">Reporting one yourself</h2>
  <p class="reveal">If you're on a bus or waiting at a stand, you can report what you see in a couple of taps — no account, and a report can be withdrawn shortly after if you made a mistake.</p>`,
    faq: [
      { q: 'Who reports how full a bus is?', a: 'Other riders — anyone using the app can report it in a couple of taps, anonymously, with no account needed.' },
      { q: 'What if a bus never came, or a different one ran the trip?', a: 'That is reported separately from occupancy, as a service status: cancelled, replaced, or a no-show.' },
      { q: 'Can I undo a report I made by mistake?', a: 'Yes, for a short window right after reporting.' },
    ],
    related: [
      { href: '/gsrtc-bus-timetable', label: 'GSRTC bus timetable between any two stations' },
      { href: '/gsrtc-bus-delay-status', label: 'Is my GSRTC bus running late?' },
    ],
  },
  {
    slug: 'gsrtc-bus-arrival-alerts',
    title: 'GSRTC Bus Arrival Alerts — Live Tracking | ST Tracker',
    description: 'How to set an arrival alert for your GSRTC bus so your phone tells you when it is close, instead of watching the map the whole time.',
    crumbLabel: 'GSRTC bus arrival alerts',
    h1: 'Get an alert before your GSRTC bus arrives',
    lede: 'Pick the stop you’re waiting at, and your phone tells you when the bus is close — no need to keep the map open.',
    body: `
  <h2 class="reveal">Setting one up</h2>
  <ol class="reveal">
    <li>Open a bus's live map, or a route's departure list.</li>
    <li>Pick the stop you're waiting at from the route schedule.</li>
    <li>Turn on the arrival alert. Your browser or phone will ask permission to send notifications the first time.</li>
  </ol>
  <p class="reveal">The alert fires shortly before the bus reaches that stop, based on its live GPS position fix — not on the static schedule. It works seamlessly whether the bus is running early, exactly on time, or delayed by traffic.</p>

  <h2 class="reveal">Battery-friendly background monitoring</h2>
  <p class="reveal">ST Tracker uses lightweight Web Push notifications designed to conserve mobile battery life. You don't need to keep your screen awake or watch the live map continuously — lock your phone, step inside a waiting room or tea stall, and your device rings when your bus is 5 to 10 minutes away.</p>

  <h2 class="reveal">On iPhone and iPad</h2>
  <p class="reveal">Safari on iOS delivers web notifications once the site is added to your home screen. Open <a href="${APP}">tracker.shivrajsinh.in</a> in Safari, tap the Share icon, select <b>Add to Home Screen</b>, and enable alerts from the installed icon.</p>`,
    faq: [
      { q: 'Do arrival alerts need an account?', a: 'No. There is no account anywhere in the app — the alert is tied to your browser’s notification permission, not an identity.' },
      { q: 'Why aren’t I getting alerts on iPhone?', a: 'iOS only allows web notifications for a site added to the home screen. Open the app in Safari, tap Share, then Add to Home Screen, and set the alert again from there.' },
      { q: 'Is the alert based on the schedule or the live position?', a: 'The live position, so it still fires at the right time whether the bus is early, on time, or late.' },
    ],
    related: [
      { href: '/gsrtc-bus-delay-status', label: 'Is my GSRTC bus running late?' },
      { href: '/st-bus-live-location', label: 'Find your ST bus’s live location, step by step' },
    ],
  },
  {
    slug: 'gsrtc-bus-timetable',
    title: 'GSRTC Bus Time Table 2026: Gujarat ST Schedule & Timings',
    description: 'GSRTC bus time table 2026: Check Gujarat ST departure timings, first & last buses, Express, Gurjarnagri, Sleeper & Volvo schedules across 19,026 stops.',
    crumbLabel: 'GSRTC bus time table',
    h1: 'GSRTC bus time table & daily schedule: search any two stations',
    lede: 'Looking for Gujarat ST bus timings? Search timetables across all 19,026 stations, check express and Gurjarnagri departures, first/last bus times, and monitor running buses live.',
    body: `
  <div class="utility-action-box google-anno-skip">
    <h3>Instant Gujarat ST Bus Timetable &amp; Schedule Search</h3>
    <p>Search direct scheduled departures and live running buses between any two stations across Gujarat with real-time AIS-140 GPS countdowns:</p>
    <div class="utility-action-btns">
      <a class="btn primary" href="${APP}/?from=464&amp;to=470&amp;fromName=Ahmedabad&amp;toName=Rajkot">Ahmedabad ↔ Rajkot Timetable</a>
      <a class="btn primary" href="${APP}/?from=464&amp;to=505&amp;fromName=Ahmedabad&amp;toName=Surat">Ahmedabad ↔ Surat Timetable</a>
      <a class="btn" href="${APP}/?from=464&amp;to=502&amp;fromName=Ahmedabad&amp;toName=Vadodara">Ahmedabad ↔ Vadodara</a>
      <a class="btn" href="${APP}/?from=505&amp;to=470&amp;fromName=Surat&amp;toName=Rajkot">Surat ↔ Rajkot</a>
    </div>
    <div class="utility-action-badges">
      <span class="utility-badge highlight">All 19,026 Gujarat ST Stops</span>
      <span class="utility-badge">Live Delay Countdowns</span>
      <span class="utility-badge">Express, Gurjarnagri &amp; Sleeper</span>
    </div>
  </div>

  <h2 class="reveal">Top Gujarat ST bus route timetables and departure schedules</h2>
  <p class="reveal">Gujarat State Road Transport Corporation (GSRTC) operates over 8,554 daily buses linking major commercial hubs, district capitals, and rural towns. The table below lists daily departure frequency, first/last bus times, and typical travel duration across Gujarat’s busiest transit corridors:</p>
  <div class="table-wrap google-anno-skip">
  <table class="reveal route-facts">
    <thead>
      <tr>
        <th>Corridor</th>
        <th>Departures listed</th>
        <th>First Bus</th>
        <th>Last Bus</th>
        <th>Distance / Duration</th>
        <th>Live Timetable</th>
      </tr>
    </thead>
    <tbody>
      ${TOP_CORRIDORS.map(([a, b]) => topCorridorRow(CITY[a], CITY[b])).join('\n      ')}
    </tbody>
  </table>
  </div>

  <h2 class="reveal">How to search the GSRTC timetable between any two stations</h2>
  <p class="reveal">Unlike terminal enquiry boards that only list trips originating from that specific depot, <a href="${APP}">ST Tracker</a> lets you search between any pair of stations — from major bus ports like Ranip, Geeta Mandir, and Central Bus Station Vadodara to intermediate rural village pickups:</p>
  <ol class="reveal">
    <li><b>Select Origin and Destination:</b> Open ST Tracker and tap the <i>Route</i> tab. Enter your departure station and destination.</li>
    <li><b>Inspect Scheduled vs Running Services:</b> Scheduled trips display their official departure time from the depot. Buses currently on the road display a live green countdown badge with real-time AIS-140 GPS telematics.</li>
    <li><b>Filter by Service Classification:</b> Filter departures by Express (3x2 seating), Gurjarnagri (2x2 comfortable recliner), Sleeper, or AC Volvo/Electric bus.</li>
    <li><b>Track Arrival on Map:</b> Tap on any operating bus to view its physical highway location, road speed, upcoming station halts, and estimated arrival time (ETA).</li>
  </ol>

  <h2 class="reveal">GSRTC bus service classes &amp; speed classification</h2>
  <p class="reveal">Gujarat ST categorizes its fleet into distinct transit classes designed for different travel lengths and budgets:</p>
  <ul class="reveal">
    <li><b>Local / Ordinary (Palli):</b> Stops at all designated rural halts and village junctions. Tariff is approximately ₹0.80 per passenger-km.</li>
    <li><b>Express (3x2 seating):</b> Direct district-to-district service stopping only at taluka headquarters and major junctions. Tariff ~₹0.95/km.</li>
    <li><b>Gurjarnagri (2x2 seating):</b> Comfortable long-distance pushback seating with fewer intermediate stops. Tariff ~₹1.05/km.</li>
    <li><b>Non-AC Sleeper &amp; AC Sleeper:</b> Overnight intercity journeys connecting Saurashtra, South Gujarat, North Gujarat, and interstate destinations. Tariff ~₹1.25 to ₹1.60/km.</li>
  </ul>

  <h2 class="reveal">Direct Gujarat ST route timetable guides</h2>
  <p class="reveal">Explore detailed departure timetables, platform information, first/last bus schedules, and live tracking for all key Gujarat ST corridors:</p>
  <ul class="reveal">
    <li><a href="/ahmedabad-gandhidham-bus">Ahmedabad ↔ Gandhidham ST bus timetable</a></li>
    <li><a href="/bhuj-gandhidham-bus">Bhuj ↔ Gandhidham ST bus timetable</a></li>
    <li><a href="/rajkot-gandhidham-bus">Rajkot ↔ Gandhidham ST bus timetable</a></li>
    <li><a href="/ahmedabad-himatnagar-bus">Ahmedabad ↔ Himatnagar ST bus timetable</a></li>
    <li><a href="/gandhinagar-himatnagar-bus">Gandhinagar ↔ Himatnagar ST bus timetable</a></li>
    <li><a href="/gandhinagar-mehsana-bus">Gandhinagar ↔ Mehsana ST bus timetable</a></li>
    <li><a href="/ahmedabad-patan-bus">Ahmedabad ↔ Patan ST bus timetable</a></li>
    <li><a href="/mehsana-patan-bus">Mehsana ↔ Patan ST bus timetable</a></li>
    <li><a href="/ahmedabad-palitana-bus">Ahmedabad ↔ Palitana ST bus timetable</a></li>
    <li><a href="/bhavnagar-palitana-bus">Bhavnagar ↔ Palitana ST bus timetable</a></li>
    <li><a href="/ahmedabad-dakor-bus">Ahmedabad ↔ Dakor ST bus timetable</a></li>
    <li><a href="/anand-dakor-bus">Anand ↔ Dakor ST bus timetable</a></li>
    <li><a href="/nadiad-dakor-bus">Nadiad ↔ Dakor ST bus timetable</a></li>
    <li><a href="/ahmedabad-modasa-bus">Ahmedabad ↔ Modasa ST bus timetable</a></li>
    <li><a href="/surat-valsad-bus">Surat ↔ Valsad ST bus timetable</a></li>
    <li><a href="/surat-ankleshwar-bus">Surat ↔ Ankleshwar ST bus timetable</a></li>
    <li><a href="/vadodara-ankleshwar-bus">Vadodara ↔ Ankleshwar ST bus timetable</a></li>
    <li><a href="/surat-bardoli-bus">Surat ↔ Bardoli ST bus timetable</a></li>
    <li><a href="/surat-vyara-bus">Surat ↔ Vyara ST bus timetable</a></li>
    <li><a href="/porbandar-dwarka-bus">Porbandar ↔ Dwarka ST bus timetable</a></li>
    <li><a href="/junagadh-sasangir-bus">Junagadh ↔ Sasan Gir ST bus timetable</a></li>
    <li><a href="/surat-mumbai-bus">Surat ↔ Mumbai Borivali ST bus timetable</a></li>
    <li><a href="/ahmedabad-udaipur-bus">Ahmedabad ↔ Udaipur ST bus timetable</a></li>
    <li><a href="/ahmedabad-shirdi-bus">Ahmedabad ↔ Shirdi ST bus timetable</a></li>
    <li><a href="/vadodara-chhotaudepur-bus">Vadodara ↔ Chhota Udepur ST bus timetable</a></li>
    <li><a href="/rajkot-veraval-bus">Rajkot ↔ Veraval ST bus timetable</a></li>
    <li><a href="/bhuj-mandvi-bus">Bhuj ↔ Mandvi ST bus timetable</a></li>
    <li><a href="/rajkot-tankara-bus">Rajkot ↔ Tankara ST bus timetable</a></li>
    <li><a href="/valsad-khergam-bus">Valsad ↔ Khergam ST bus timetable</a></li>
  </ul>`,
    faq: [
      { q: 'How can I check the GSRTC bus time table online?', a: 'You can check the full Gujarat ST bus timetable by selecting your origin and destination stations on ST Tracker. The system displays all scheduled Express, Gurjarnagri, and Sleeper departures along with real-time GPS arrival countdowns.' },
      { q: 'What is the earliest and latest GSRTC bus timing in Gujarat?', a: 'First intercity GSRTC buses typically depart between 04:30 AM and 05:30 AM. High-density corridors like Ahmedabad–Vadodara, Ahmedabad–Rajkot, and Surat–Vadodara operate continuous round-the-clock and late-night services until 23:45 PM.' },
      { q: 'Can I search ST bus timetable between rural village stops?', a: 'Yes. ST Tracker indexes all 19,026 official GSRTC station stops and pickup points across Gujarat, allowing commuters to search direct connections as well as intermediate express stops.' },
      { q: 'Does the timetable show live delays or only fixed schedule?', a: 'ST Tracker displays both: the official scheduled departure timetable and live AIS-140 GPS delay minutes for buses already in transit on the road.' },
      { q: 'How do I check GSRTC bus ticket price with the timetable?', a: 'Estimated fares for Ordinary (~₹0.80/km), Express (~₹0.95/km), and Gurjarnagri (~₹1.05/km) are displayed in our fare chart guide. Advance reservation tickets can be booked online via GSRTC portal or redBus.' },
    ],
    related: [
      { href: '/', label: 'Live GSRTC ST bus tracking map & timetable hub' },
      { href: '/gsrtc-bus-fare-ticket-price', label: 'GSRTC bus fare chart and ticket price calculator' },
      { href: '/gsrtc-online-booking-pnr-tracking', label: 'GSRTC PNR tracking & online ticket booking status' },
      { href: '/gsrtc-bus-pass-online', label: 'GSRTC e-Pass login, student pass apply & status' },
      { href: '/gsrtc-bus-stand-helpline-numbers', label: 'All 26 Gujarat ST bus stand enquiry phone numbers' },
      { href: '/gsrtc-tracker', label: 'GSRTC tracker — what it is and how it compares' },
    ],
  },
  {
    slug: 'gsrtc-tracking-app',
    title: 'GSRTC Live Tracking App — Which to Use | ST Tracker',
    description: 'Whether GSRTC has a live tracking app, how it differs from the official booking app, and why ST Tracker needs no install to try.',
    crumbLabel: 'GSRTC tracking app',
    h1: 'Is there a GSRTC live tracking app?',
    lede: 'A few different things all get called "the GSRTC app." Here’s what each one is actually for.',
    body: `
  <h2 class="reveal">The official GSRTC app</h2>
  <p class="reveal">GSRTC's own app, available on Google Play and Apple App Store, is the authoritative place for booking tickets, reserving seats, and checking official PNR status. That side of transit operations isn't something ST Tracker replaces.</p>

  <h2 class="reveal">ST Tracker: live tracking, zero install</h2>
  <p class="reveal">ST Tracker is an independent, community-focused tool dedicated to one critical job: showing exactly where a Gujarat ST bus is right now, fast. It's a lightweight Progressive Web App (PWA), not a bloated store download — open <a href="${APP}">tracker.shivrajsinh.in</a> in any mobile browser and it works instantaneously on Android, iPhone, or laptop without creating accounts or entering personal data.</p>

  <h2 class="reveal">Benefits of a modern browser-based tracker</h2>
  <p class="reveal">Unlike heavy native apps that consume hundreds of megabytes of phone storage, request intrusive permissions, and run background services that drain battery life, ST Tracker loads in under a second, consumes negligible data, and updates live telemetry via secure AIS-140 GPS streams. Add it to your home screen for full-screen convenience.</p>`,
    faq: [
      { q: 'Do I need to install anything to track a GSRTC bus?', a: 'No. ST Tracker runs at tracker.shivrajsinh.in in any browser. Installing to your home screen is optional.' },
      { q: 'Is ST Tracker the official GSRTC app?', a: 'No — it’s an independent tool built for the specific job of live tracking. Ticket booking and PNR status stay with the official app.' },
      { q: 'Does ST Tracker work on iPhone?', a: 'Yes, in Safari. Add it to the home screen via Share → Add to Home Screen for arrival notifications.' },
    ],
    related: [
      { href: '/gsrtc-tracker', label: 'GSRTC tracker — what it is and how it compares' },
      { href: '/gsrtc-live-bus-tracking', label: 'How GSRTC live bus tracking works' },
    ],
  },
  {
    slug: 'gsrtc-online-booking-pnr-tracking',
    title: 'GSRTC PNR Status & Bus Tracking: Check Ticket & Bus Number',
    description: 'Track your GSRTC bus by PNR or ticket number. Check if your ticket is confirmed, find assigned bus vehicle plate 1-2 hours before departure & live GPS.',
    crumbLabel: 'GSRTC tracking by PNR',
    h1: 'Track your GSRTC bus using PNR / ticket number',
    lede: 'Booked online on GSRTC or redBus and wondering which bus is assigned to your trip? Here is how to find and track it live.',
    body: `
  <h2 class="reveal">How to check if your GSRTC ticket is confirmed or waitlisted</h2>
  <p class="reveal">When booking an online GSRTC ticket, your reservation SMS or PDF displays a 10-digit or 12-digit <b>PNR (Passenger Name Record)</b>. If your seat status indicates <i>CNF (Confirmed)</i> with an assigned seat number, your booking is guaranteed. If it reflects a waiting list code (WL), seat allocation resolves as cancellations occur up to 2 hours before scheduled departure.</p>

  <h2 class="reveal">How to find your assigned bus plate number from PNR</h2>
  <p class="reveal">Advance reservation tickets do not print the vehicle registration plate because GSRTC depot controllers assign physical buses and crews approximately <b>1 to 2 hours prior to origin departure</b>. To find your physical bus plate:</p>
  <ol class="reveal">
    <li>Open <a href="${APP}">ST Tracker</a> and select the <b>PNR</b> search tab.</li>
    <li>Enter your 10-digit ticket PNR number and tap <b>Search</b>.</li>
    <li>As soon as the depot control room attaches an active coach to your scheduled trip service number, ST Tracker displays the bus registration plate (e.g. GJ-18-ZT-1028), driver crew status, and live map location.</li>
  </ol>

  <h2 class="reveal">Tracking on map &amp; departure countdowns</h2>
  <p class="reveal">Once the bus begins its trip, you can view real-time AIS-140 GPS telematics updated every 20 seconds. Monitor your pickup stop arrival ETA, current traveling speed, and delay alerts directly from your browser without installing heavy apps.</p>`,
    howTo: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to Track GSRTC Bus & Check Status by PNR',
      description: 'Find your assigned GSRTC bus number plate and live GPS location using your ticket PNR.',
      totalTime: 'PT1M',
      step: [
        {
          '@type': 'HowToStep',
          name: 'Locate Your PNR',
          text: 'Find the 10-digit PNR reference number from your booking confirmation SMS or ticket PDF.',
        },
        {
          '@type': 'HowToStep',
          name: 'Open ST Tracker PNR Search',
          text: 'Open tracker.shivrajsinh.in and switch to the PNR search tab.',
        },
        {
          '@type': 'HowToStep',
          name: 'Search PNR Number',
          text: 'Enter your PNR code to retrieve assigned bus details and confirmation status.',
        },
        {
          '@type': 'HowToStep',
          name: 'Track Live GPS Location',
          text: 'Tap the assigned bus to open its live location map, next stop countdown, and delay minutes.',
        },
      ],
    },
    faq: [
      { q: 'How do I find my bus number from PNR in GSRTC?', a: 'GSRTC assigns physical bus plates 1 to 2 hours before scheduled departure. Enter your 10-digit PNR on ST Tracker to instantly see the assigned registration number and live GPS tracking link.' },
      { q: 'How do I check if my GSRTC ticket is confirmed or not?', a: 'Check your booking SMS or ticket PDF for seat numbers. A confirmed status shows CNF and seat allocation; waiting status (WL) is updated by depot dispatch up to 2 hours before departure.' },
      { q: 'Can I track a bus with only a PNR number?', a: 'Yes! On ST Tracker, switch to the PNR tab and enter your ticket reference to locate your assigned bus.' },
      { q: 'Why is my PNR not showing a live location yet?', a: 'Depots assign the physical bus 1–2 hours before scheduled departure. Live GPS activates once the bus is flagged active on the road.' },
      { q: 'Does this work for tickets booked on redBus / AbhiBus?', a: 'Yes, as long as you use the GSRTC operator PNR printed on your ticket confirmation SMS or email.' },
    ],
    related: [
      { href: '/gsrtc-advance-booking-rules', label: 'GSRTC advance booking rules & seat reservation' },
      { href: '/gsrtc-ticket-cancellation-refund', label: 'GSRTC ticket cancellation charges and refund rules' },
      { href: '/gsrtc-bus-timetable', label: 'GSRTC bus timetable between any two stations' },
      { href: '/gsrtc-bus-delay-status', label: 'Is my GSRTC bus running late?' },
    ],
  },
  {
    slug: 'gsrtc-volvo-sleeper-ac-bus-tracking',
    title: 'GSRTC Volvo, AC & Sleeper Bus Tracking Live',
    description: 'Track premium GSRTC Volvo, AC Sleeper 2x1, and Gurjarnagri luxury buses live on a map. View departure times, amenities, and delays.',
    crumbLabel: 'GSRTC Volvo & AC tracking',
    h1: 'GSRTC Volvo, AC & Sleeper bus live tracking',
    lede: 'Travelling on premium Gujarat ST services like Volvo, Gurjarnagri, or AC Sleeper? Track them live and check exact arrival times.',
    body: `
  <h2 class="reveal">Premium fleet categories in Gujarat</h2>
  <p class="reveal">GSRTC operates multiple tiers of long-distance and intercity buses across Gujarat:</p>
  <ul class="reveal">
    <li><b>Volvo &amp; Scania Multi-Axle:</b> Premium air-conditioned intercity coaches connecting major hubs like Ahmedabad, Surat, Vadodara, and Rajkot.</li>
    <li><b>AC Sleeper (2x1):</b> Overnight coaches with berths on long-distance routes like Ahmedabad–Bhuj, Surat–Somnath, and Rajkot–Dwarka.</li>
    <li><b>Gurjarnagri (2x2):</b> The backbone express fleet with comfortable pushback 2x2 seating between district headquarters.</li>
  </ul>

  <h2 class="reveal">Amenities and seat booking rules</h2>
  <p class="reveal">GSRTC Volvo and Scania intercity coaches feature 2x2 luxury reclining seats, individual mobile charging points, personal reading lamps, and centralized air conditioning maintained at 22°C–24°C. On overnight AC Sleeper (2x1) coaches, lower and upper berths include fresh linens, window curtains, and spacious underfloor luggage compartments. View the complete <a href="/gsrtc-bus-types-classes">GSRTC bus types and seat layout guide</a> for detailed seating schematics.</p>

  <h2 class="reveal">Live tracking on long highway corridors</h2>
  <p class="reveal">Night Volvo and sleeper coaches travel non-stop on expressways such as NE 1 and NH 48. With AIS-140 GPS telematics streaming updates every 20 seconds, <a href="${APP}">ST Tracker</a> lets you monitor your coach's exact approach coordinates, toll crossings, and expected arrival time at your destination bus station without disturbing the bus crew.</p>`,
    faq: [
      { q: 'Are all GSRTC Volvo and AC buses GPS-tracked?', a: 'Yes, 100% of GSRTC premium Volvo, Sleeper, and Express fleet vehicles are equipped with live GPS transponders.' },
      { q: 'How do I filter for only AC or Sleeper buses?', a: 'Search any route on ST Tracker and tap the AC / Sleeper filter tag above the departures list.' },
    ],
    related: [
      { href: '/gsrtc-bus-types-classes', label: 'GSRTC bus classes: Gurjarnagri, Express, Sleeper & Volvo' },
      { href: '/gsrtc-bus-timetable', label: 'GSRTC bus timetable between any two stations' },
      { href: '/st-bus-crowd-status', label: 'How full is my ST bus?' },
    ],
  },
  {
    slug: 'gsrtc-bus-stand-helpline-numbers',
    plateForm: false,
    title: 'GSRTC Bus Stand Phone Numbers: 26 Gujarat Depots (2026)',
    description: 'GSRTC bus stand & depot enquiry numbers for all 26 Gujarat depots: Ahmedabad, Vadodara, Surat, Rajkot, Jamnagar. Toll-free 1800 233 6666. Tap to call.',
    crumbLabel: 'GSRTC bus stand helplines',
    h1: 'GSRTC bus stand enquiry & depot phone directory',
    lede: 'Direct contact numbers for Gujarat ST bus depots, divisional control rooms, and 24x7 customer support across all 16 GSRTC administrative divisions.',
    body: `
  <div class="utility-action-box google-anno-skip">
    <h3>GSRTC 24x7 Central Passenger Helpline (Toll-Free)</h3>
    <p>Official statewide passenger helpline for Gujarat ST bus schedule inquiries, bus delays, depot assistance, and complaints:</p>
    <div class="utility-action-btns">
      <a class="btn primary" href="tel:18002336666">Call 1800 233 6666 (Toll-Free)</a>
      <a class="btn" href="tel:18002335555">Alt: 1800 233 5555</a>
    </div>
    <div class="utility-action-badges">
      <span class="utility-badge highlight">24x7 Gujarat Toll-Free</span>
      <span class="utility-badge">All 16 Divisions</span>
      <span class="utility-badge">Tap Any Number to Call</span>
    </div>
  </div>

  <h2 class="reveal">GSRTC Central 24x7 Helpline</h2>
  <p class="reveal">The official centralized 24x7 toll-free passenger helpline for GSRTC across Gujarat is <b><a href="tel:18002336666">1800 233 6666</a></b> (or alternate toll-free <b><a href="tel:18002335555">1800 233 5555</a></b>). Commuters can reach customer care for schedule inquiries, grievance redressal, emergency assistance, and booking verification.</p>

  <h2 class="reveal">All Gujarat Bus Station &amp; Depot Enquiry Numbers</h2>
  <p class="reveal">According to GSRTC divisional records, here are direct official enquiry and control room telephone numbers for major bus ports, divisional headquarters, and regional depots across Gujarat (tap any number to call directly):</p>
  <div class="table-wrap google-anno-skip">
  <table class="reveal">
    <tr><th>Bus Station / Depot</th><th>Direct Phone / Helpline</th></tr>
    <tr><td><a href="/ahmedabad-bus-stand-contact-number">Ahmedabad Geeta Mandir Central</a></td><td><a href="tel:07925463396">079-25463396</a> / <a href="tel:07925463409">079-25463409</a></td></tr>
    <tr><td><a href="/ahmedabad-bus-stand-contact-number">Ahmedabad Ranip Bus Port</a></td><td><a href="tel:07927552222">079-27552222</a></td></tr>
    <tr><td><a href="/vadodara-bus-stand-contact-number">Vadodara Central Bus Station</a></td><td><a href="tel:02652429646">0265-2429646</a> / <a href="tel:02652429647">0265-2429647</a></td></tr>
    <tr><td><a href="/surat-bus-stand-contact-number">Surat Central Bus Station</a></td><td><a href="tel:02612424037">0261-2424037</a> / <a href="tel:02612424038">0261-2424038</a></td></tr>
    <tr><td><a href="/rajkot-bus-stand-contact-number">Rajkot Central Bus Port</a></td><td><a href="tel:02812223847">0281-2223847</a> / <a href="tel:02812223848">0281-2223848</a></td></tr>
    <tr><td><a href="/bhavnagar-bus-stand-contact-number">Bhavnagar Bus Port</a></td><td><a href="tel:02782516701">0278-2516701</a></td></tr>
    <tr><td><a href="/jamnagar-bus-stand-contact-number">Jamnagar ST Depot</a></td><td><a href="tel:02882550260">0288-2550260</a></td></tr>
    <tr><td><a href="/junagadh-bus-stand-contact-number">Junagadh Bus Stand</a></td><td><a href="tel:02852630303">0285-2630303</a></td></tr>
    <tr><td><a href="/bhuj-bus-stand-contact-number">Bhuj ST Depot</a></td><td><a href="tel:02832220002">02832-220002</a></td></tr>
    <tr><td><a href="/gandhinagar-bus-stand-contact-number">Gandhinagar Bus Depot</a></td><td><a href="tel:07923222842">079-23222842</a></td></tr>
    <tr><td><a href="/anand-bus-stand-contact-number">Anand Central Bus Station</a></td><td><a href="tel:02692251450">02692-251450</a></td></tr>
    <tr><td><a href="/nadiad-bus-stand-contact-number">Nadiad ST Depot</a></td><td><a href="tel:02682562544">0268-2562544</a></td></tr>
    <tr><td><a href="/mehsana-bus-stand-contact-number">Mehsana Central Bus Port</a></td><td><a href="tel:02762252122">02762-252122</a></td></tr>
    <tr><td><a href="/morbi-bus-stand-contact-number">Morbi ST Bus Stand</a></td><td><a href="tel:02822230550">02822-230550</a></td></tr>
    <tr><td><a href="/surendranagar-bus-stand-contact-number">Surendranagar ST Depot</a></td><td><a href="tel:02752220264">02752-220264</a></td></tr>
    <tr><td><a href="/porbandar-bus-stand-contact-number">Porbandar ST Bus Stand</a></td><td><a href="tel:02862241666">0286-2241666</a></td></tr>
    <tr><td><a href="/veraval-bus-stand-contact-number">Somnath / Veraval Depot</a></td><td><a href="tel:02876220140">02876-220140</a></td></tr>
    <tr><td><a href="/dwarka-bus-stand-contact-number">Dwarka ST Depot</a></td><td><a href="tel:02892234242">02892-234242</a></td></tr>
    <tr><td><a href="/palanpur-bus-stand-contact-number">Palanpur ST Depot</a></td><td><a href="tel:02742252224">02742-252224</a></td></tr>
    <tr><td><a href="/himatnagar-bus-stand-contact-number">Himatnagar ST Depot</a></td><td><a href="tel:02772240166">02772-240166</a></td></tr>
    <tr><td><a href="/godhra-bus-stand-contact-number">Godhra ST Depot</a></td><td><a href="tel:02672242444">02672-242444</a></td></tr>
    <tr><td><a href="/bharuch-bus-stand-contact-number">Bharuch ST Depot</a></td><td><a href="tel:02642260344">02642-260344</a></td></tr>
    <tr><td><a href="/navsari-bus-stand-contact-number">Navsari ST Depot</a></td><td><a href="tel:02637258044">02637-258044</a></td></tr>
    <tr><td><a href="/valsad-bus-stand-contact-number">Valsad ST Depot</a></td><td><a href="tel:02632253344">02632-253344</a></td></tr>
    <tr><td><a href="/vapi-bus-stand-contact-number">Vapi ST Depot</a></td><td><a href="tel:02602462344">0260-2462344</a></td></tr>
    <tr><td><a href="/amreli-bus-stand-contact-number">Amreli ST Depot</a></td><td><a href="tel:02792222222">02792-222222</a></td></tr>
    <tr><td><a href="/patan-bus-stand-contact-number">Patan ST Depot</a></td><td><a href="tel:02766220224">02766-220224</a></td></tr>
  </table>
  </div>
  <p class="reveal"><b>Skip phone hold times:</b> You do not need to call the depot to ask whether a bus has departed or is running late. <a href="${APP}">ST Tracker</a> reads live AIS-140 GPS telematics updated every 20 seconds, displaying real-time departure countdowns and delay minutes for all 8,554+ ST buses.</p>`,
    faq: [
      { q: 'What is the toll-free customer care number for GSRTC bus enquiry?', a: 'The official 24x7 GSRTC toll-free customer helpline is 1800 233 6666 (alternate: 1800 233 5555), serving commuters across all 16 Gujarat divisions for complaints, bus inquiries, and lost luggage.' },
      { q: 'What is the Junagadh ST depot bus stand contact number?', a: 'The official enquiry telephone contact for Junagadh Bus Stand is 0285-2630303. For live departures and Mount Girnar shuttle tracking, check ST Tracker.' },
      { q: 'What is the Ahmedabad Geeta Mandir bus stand phone number?', a: 'The enquiry numbers for Ahmedabad Geeta Mandir Central Bus Stand are 079-25463396 and 079-25463409. For Ranip Bus Port, call 079-27552222.' },
      { q: 'What is the Rajkot Central bus stand enquiry phone number?', a: 'The enquiry phone numbers for Rajkot Central Bus Port are 0281-2223847 and 0281-2223848. For live platform countdowns without calling, use ST Tracker.' },
      { q: 'What is the Jamnagar ST depot contact number?', a: 'The official contact telephone number for Jamnagar ST Depot is 0288-2550260.' },
      { q: 'What is the Bhuj ST depot contact number?', a: 'The official inquiry telephone number for Bhuj ST Depot (Kutch Division) is 02832-220002.' },
      { q: 'What is the Surat Central bus station phone number?', a: 'The inquiry numbers for Surat Central Bus Station are 0261-2424037 and 0261-2424038.' },
      { q: 'Can I check bus arrival times and delays without calling the depot?', a: 'Yes. Type your bus number plate or pick a route on ST Tracker to view instantaneous GPS position, delay minutes, and estimated arrival countdowns directly on a map.' },
      { q: 'What is the GSRTC toll-free helpline number?', a: 'The GSRTC 24x7 toll-free passenger helpline is 1800 233 6666. Each depot’s own enquiry number is in the directory on this page.' },
      { q: 'How do I find the phone number of my nearest GSRTC bus stand?', a: 'Use this page to find tap-to-call numbers for all 26 GSRTC depots across Gujarat including Ahmedabad, Surat, Vadodara, Rajkot, Jamnagar, Bhavnagar, Gandhinagar and more.' },
    ],
    related: [
      { href: '/gsrtc-tracker', label: 'GSRTC tracker — what it is and how it compares' },
      { href: '/nearby-st-bus-stops', label: 'Find ST bus stops near you' },
      { href: '/gsrtc-bus-timetable', label: 'GSRTC bus timetable between any two stations' },
    ],
  },
  {
    slug: 'gsrtc-bus-pass-online',
    plateForm: false,
    // Restored on 2026-10-05 to the wording this page ranked with. It sat around position 4
    // (1,000-5,000 impressions a day, Sep 5-29) until three rewrites on Sep 28-29 dropped
    // "Portal Login"; from Oct 1 it fell to ~350 a day at position 6-7 while the rest of the site
    // held steady. "gsrtc e pass" is a portal-login search, and the title should say so.
    title: 'GSRTC e-Pass System: pass.gsrtc.in Portal Login & Apply',
    description: 'Official pass.gsrtc.in login, student & ITI 80% concession apply, online renewal, pass print, document checklist & 2026 application status check.',
    crumbLabel: 'GSRTC e-pass & bus pass',
    h1: 'GSRTC bus pass & e-pass online: apply, renew & status check',
    lede: 'Student, ITI, or daily commuter? Log in to pass.gsrtc.in to apply or renew your Gujarat ST bus pass (up to 80% concession), track approval status in 2–4 days, and watch your daily bus live.',
    body: `
  <div class="utility-action-box google-anno-skip">
    <h3>Official GSRTC e-Pass Online Portals (pass.gsrtc.in)</h3>
    <p>Direct official access to Gujarat ST Concession Pass System (ESCPS) online portals for students, daily commuters, and citizens:</p>
    <div class="utility-action-btns">
      <a class="btn primary" href="https://pass.gsrtc.in" target="_blank" rel="noopener noreferrer">ESCPS Portal Login ↗</a>
      <a class="btn" href="https://pass.gsrtc.in" target="_blank" rel="noopener noreferrer">Track Application Status ↗</a>
      <a class="btn" href="https://pass.gsrtc.in" target="_blank" rel="noopener noreferrer">New Student Registration ↗</a>
    </div>
    <div class="utility-action-badges">
      <span class="utility-badge highlight">Up to 80% Student Discount</span>
      <span class="utility-badge">Recognized ITI, School &amp; College</span>
      <span class="utility-badge">2 to 4 Days Online Approval</span>
    </div>
  </div>

  <h2 class="reveal">GSRTC e-Pass online portal (ESCPS)</h2>
  <p class="reveal">GSRTC manages all student, commuter, and employee bus passes electronically through the <b>Electronic State Transport Concession Pass System (ESCPS)</b> hosted at <a href="https://pass.gsrtc.in" target="_blank" rel="noopener noreferrer">pass.gsrtc.in</a>. Commuters can register a new profile, upload required verification documents, pay concessional fees, and track approval status 100% online without standing in depot queues.</p>

  <h2 class="reveal">Official concession rates and pass categories</h2>
  <div class="table-wrap google-anno-skip">
  <table class="reveal">
    <tr><th>Pass Classification</th><th>Discount / Concession</th><th>Eligible Beneficiaries</th></tr>
    <tr><td>Student Concession Pass</td><td>Up to <b>80% discount</b> on standard fare</td><td>Recognized schools, colleges, ITIs, and universities</td></tr>
    <tr><td>Monthly Commuter Pass</td><td>Economical daily travel pass (~40% savings)</td><td>Regular office employees, daily workers, and business travelers</td></tr>
    <tr><td>Divyangjan (Handicapped) Pass</td><td><b>100% free travel</b> + Escort allowance</td><td>Persons with permanent physical disability (40%+ certified)</td></tr>
    <tr><td>Senior Citizen Travel Pass</td><td>Concessional regional travel</td><td>Gujarat resident senior citizens (aged 60 and above)</td></tr>
    <tr><td>Freedom Fighter &amp; State Awardee</td><td>100% free travel</td><td>Accredited awardees and certified freedom fighters</td></tr>
  </table>
  </div>

  <h2 class="reveal">ITI and vocational student pass online</h2>
  <p class="reveal">Students enrolled in Government and Grant-in-Aid Industrial Training Institutes (ITI), polytechnics, and vocational institutions across Gujarat are entitled to an <b>80% fare concession</b> on standard GSRTC bus tariffs. To apply for an ITI bus pass online on <a href="https://pass.gsrtc.in" target="_blank" rel="noopener noreferrer">pass.gsrtc.in</a>, upload your semester bonafide certificate with the institute principal's signature and stamp, specifying your commuting stop and training center location.</p>

  <h2 class="reveal">How to check GSRTC e-pass application status</h2>
  <p class="reveal">To check your application or renewal progress: visit <a href="https://pass.gsrtc.in" target="_blank" rel="noopener noreferrer">pass.gsrtc.in</a>, click <b>Track Application Status</b>, enter your 10-digit application reference number or registered mobile number, and submit. Verification takes <b>2 to 4 working days</b> by the designated depot passing officer.</p>

  <h2 class="reveal">Documents required for online pass application</h2>
  <ul class="reveal">
    <li><b>Current Academic Bonafide Certificate:</b> Official bonafide stamped and signed by school principal, ITI director, or college dean specifying distance and institution address.</li>
    <li><b>Proof of Residence:</b> Aadhaar card, Election card, or Ration card reflecting Gujarat address.</li>
    <li><b>Photograph &amp; Signature:</b> Recent passport-size photograph and scanned signature under 100 KB.</li>
    <li><b>Previous Pass Number:</b> Required for annual or semester renewal to preserve commuter identity.</li>
  </ul>

  <h2 class="reveal">Pairing your daily pass with live GPS tracking</h2>
  <p class="reveal">Once your pass is active, avoid unnecessary waiting at rural bus stands or city pick-up stops. Use our <a href="/">GSRTC live bus tracking portal</a> or open <a href="${APP}">ST Tracker</a> on your phone to track your designated morning and evening bus live on a map. If you also travel on express reservation routes, check <a href="/gsrtc-online-booking-pnr-tracking">GSRTC online booking &amp; PNR status</a> or search all <a href="/gsrtc-bus-timetable">GSRTC bus timetables</a> before leaving home.</p>`,
    howTo: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to Apply for GSRTC Student E-Pass Online (ESCPS)',
      description: 'Step-by-step process to apply for and track GSRTC student or commuter e-pass on pass.gsrtc.in.',
      totalTime: 'PT5M',
      step: [
        {
          '@type': 'HowToStep',
          name: 'Open the ESCPS Portal',
          text: 'Visit pass.gsrtc.in on your phone or computer and select Student Pass Registration.',
        },
        {
          '@type': 'HowToStep',
          name: 'Register Account & Select Depot',
          text: 'Enter your mobile number, verify OTP, and pick your home GSRTC administrative depot.',
        },
        {
          '@type': 'HowToStep',
          name: 'Enter Journey Route & Upload Documents',
          text: 'Specify boarding station and destination institution. Upload stamped school/college/ITI bonafide certificate and passport photo.',
        },
        {
          '@type': 'HowToStep',
          name: 'Pay Concession Fee Online',
          text: 'Pay the subsidized pass fee via UPI, debit card, or net banking.',
        },
        {
          '@type': 'HowToStep',
          name: 'Track Approval & Collect Pass',
          text: 'Check approval status online in 2–4 working days and collect the smart pass at your designated depot.',
        },
      ],
    },
    faq: [
      { q: 'Where do I apply for a GSRTC student bus pass online?', a: 'Apply online on the official GSRTC Electronic Concession Pass System (ESCPS) portal at pass.gsrtc.in by registering with your mobile number, selecting your home depot, and uploading your student bonafide certificate.' },
      { q: 'Can ITI students get a concessional GSRTC bus pass?', a: 'Yes. Students at government and grant-in-aid ITIs in Gujarat receive up to an 80% fare discount. Submit your semester bonafide signed by your ITI principal on pass.gsrtc.in.' },
      { q: 'How do I check my GSRTC e-pass application status?', a: 'Visit pass.gsrtc.in and navigate to the Track Application Status page. Enter your application reference ID or registered phone number to view whether your pass is under verification, approved, or ready for smart card collection at your local depot.' },
      { q: 'What is the student concession discount on a GSRTC bus pass?', a: 'GSRTC provides recognized school, ITI, and college students up to an 80% discount on ordinary passenger fare tariffs for travel between their residence stop and educational institution.' },
      { q: 'How many days does it take to approve a GSRTC bus pass?', a: 'Online verification is typically completed within 2 to 4 working days by the local depot passing clerk. You receive an SMS notification once approved.' },
      { q: 'What documents are required for a new GSRTC e-Pass?', a: 'You need a passport-size photo, Aadhaar card or residence proof, and an official bonafide certificate stamped by your school, college, or ITI principal, along with your boarding and destination ST stops.' },
      { q: 'How do I renew or print my GSRTC e-Pass on pass.gsrtc.in?', a: 'Log in at pass.gsrtc.in with your registered mobile number or pass ID, choose Pass Renewal, upload a fresh bonafide certificate for the new term, pay online, and print your receipt for depot collection.' },
      { q: 'How long is GSRTC bus pass valid?', a: 'GSRTC student bus passes are issued for one academic year and must be renewed at the start of each new academic year with fresh enrollment proof.' },
    ],
    related: [
      { href: '/gsrtc-concession-pass-rules', label: 'GSRTC concession pass rules and eligibility' },
      { href: '/gsrtc-bus-stand-helpline-numbers', label: 'Find your local GSRTC depot helpline & enquiry number' },
      { href: '/gsrtc-bus-fare-ticket-price', label: 'Official GSRTC bus ticket price chart and fare calculator' },
      { href: '/gsrtc-bus-timetable', label: 'GSRTC bus timetable between any two stations' },
      { href: '/nearby-st-bus-stops', label: 'Find ST bus stops near you' },
    ],
  },
  {
    slug: 'gsrtc-ticket-cancellation-refund',
    plateForm: false,
    title: 'GSRTC Ticket Cancellation Charges 2026 & Refund Rules',
    description: 'Official GSRTC cancellation charges: 10% before 24 hrs, 20% (2–24 hrs), 50% within 2 hrs. Calculate exact refund amount & follow online cancellation steps.',
    crumbLabel: 'GSRTC cancellation & refund',
    h1: 'GSRTC ticket cancellation charges and refund rules',
    lede: 'Plans changed? Check exact GSRTC cancellation deduction slabs (10% / 20% / 50%), calculate your refund before cancelling, and track replacement buses live.',
    body: `
  <div class="utility-action-box google-anno-skip">
    <h3>Official GSRTC Ticket Cancellation &amp; Refund Portal</h3>
    <p>Cancel confirmed tickets booked online and initiate automatic bank refund:</p>
    <div class="utility-action-btns">
      <a class="btn primary" href="https://gsrtc.in" target="_blank" rel="noopener noreferrer">Open GSRTC Cancellation Portal ↗</a>
    </div>
    <div class="utility-action-badges">
      <span class="utility-badge highlight">&gt; 24 Hrs: 10% Fee (90% Refund)</span>
      <span class="utility-badge">2 to 24 Hrs: 20% Fee (80% Refund)</span>
      <span class="utility-badge">&lt; 2 Hrs: 50% Fee (50% Refund)</span>
    </div>
  </div>

  <h2 class="reveal">Official cancellation charges and deduction slabs (2026)</h2>
  <p class="reveal">GSRTC follows a clear tiered cancellation fee structure based on how many hours before scheduled bus departure you cancel your ticket:</p>
  <div class="table-wrap google-anno-skip">
  <table class="reveal">
    <thead>
      <tr><th>Time Before Scheduled Departure</th><th>Deduction Percentage</th><th>Refund to Passenger</th><th>Deduction on ₹500 Ticket</th></tr>
    </thead>
    <tbody>
      <tr><td><b>More than 24 hours</b></td><td>10% of basic fare</td><td><b>90% refund</b></td><td>₹50 fee (₹450 refund)</td></tr>
      <tr><td><b>Between 24 hours and 2 hours</b></td><td>20% of basic fare</td><td><b>80% refund</b></td><td>₹100 fee (₹400 refund)</td></tr>
      <tr><td><b>Between 2 hours and bus departure</b></td><td>50% of basic fare</td><td><b>50% refund</b></td><td>₹250 fee (₹250 refund)</td></tr>
      <tr><td><b>After departure / Missed bus (No-show)</b></td><td>100% deduction</td><td><b>No refund (0%)</b></td><td>₹500 fee (₹0 refund)</td></tr>
    </tbody>
  </table>
  </div>

  <h2 class="reveal">Instant GSRTC Ticket Refund Calculator</h2>
  <p class="reveal">Select your ticket fare and time remaining before departure to estimate your exact refund amount in rupees:</p>
  <div class="utility-action-box google-anno-skip" style="background:#f8fafc;border:1px solid #cbd5e1;padding:1.5rem;border-radius:12px;margin:1.5rem 0;">
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1rem;margin-bottom:1.25rem;">
      <div>
        <label for="calc-fare" style="display:block;font-weight:600;margin-bottom:0.4rem;font-size:0.95rem;">Ticket Amount (₹):</label>
        <input id="calc-fare" type="number" min="10" max="5000" value="350" style="width:100%;padding:0.6rem 0.75rem;border:1px solid #94a3b8;border-radius:8px;font-size:1.1rem;font-weight:700;" />
      </div>
      <div>
        <label for="calc-time" style="display:block;font-weight:600;margin-bottom:0.4rem;font-size:0.95rem;">When Are You Cancelling?</label>
        <select id="calc-time" style="width:100%;padding:0.6rem 0.75rem;border:1px solid #94a3b8;border-radius:8px;font-size:0.95rem;font-weight:600;background:white;">
          <option value="10">More than 24 hours prior (&gt;24h) — 10% fee</option>
          <option value="20" selected>Between 2 and 24 hours prior — 20% fee</option>
          <option value="50">Between 2 hours and departure — 50% fee</option>
          <option value="100">After departure / Missed — 100% fee</option>
        </select>
      </div>
    </div>
    <div id="calc-result" style="background:white;border:1px solid #e2e8f0;border-radius:8px;padding:1rem;display:flex;justify-content:space-around;text-align:center;flex-wrap:wrap;gap:1rem;">
      <div>
        <div style="font-size:0.85rem;color:#64748b;text-transform:uppercase;font-weight:700;">Cancellation Fee</div>
        <div id="res-fee" style="font-size:1.5rem;font-weight:800;color:#dc2626;">₹70</div>
      </div>
      <div style="border-left:1px solid #e2e8f0;padding-left:1rem;">
        <div style="font-size:0.85rem;color:#64748b;text-transform:uppercase;font-weight:700;">Refund Credited</div>
        <div id="res-refund" style="font-size:1.75rem;font-weight:800;color:#16a34a;">₹280</div>
      </div>
      <div style="border-left:1px solid #e2e8f0;padding-left:1rem;">
        <div style="font-size:0.85rem;color:#64748b;text-transform:uppercase;font-weight:700;">Refund Status</div>
        <div id="res-pct" style="font-size:1.1rem;font-weight:700;color:#0284c7;">80% Refund</div>
      </div>
    </div>
    <p style="font-size:0.85rem;color:#64748b;margin:0.75rem 0 0;line-height:1.4;"><i>*Reservation charge, payment gateway fee and GST on reservation fee are non-refundable as per official GSRTC e-booking policy.</i></p>
    <script>
      (function() {
        function updateRefund() {
          var fare = parseFloat(document.getElementById('calc-fare').value) || 0;
          var rate = parseFloat(document.getElementById('calc-time').value) || 0;
          var fee = Math.round(fare * (rate / 100));
          var refund = Math.max(0, fare - fee);
          var pct = (100 - rate) + '% Refund';
          if (rate === 100) pct = 'No Refund';
          document.getElementById('res-fee').textContent = '₹' + fee;
          document.getElementById('res-refund').textContent = '₹' + refund;
          document.getElementById('res-pct').textContent = pct;
        }
        var fareInput = document.getElementById('calc-fare');
        var timeSelect = document.getElementById('calc-time');
        if (fareInput && timeSelect) {
          fareInput.addEventListener('input', updateRefund);
          timeSelect.addEventListener('change', updateRefund);
        }
      })();
    </script>
  </div>

  <h2 class="reveal">How to cancel online step by step</h2>
  <p class="reveal">For tickets booked via the GSRTC portal, official app, or travel aggregators like redBus, locate the <b>Cancel Ticket</b> link on the respective platform and enter your PNR and registered mobile number. Refunds are credited to your original payment method within 5 to 7 banking days.</p>

  <h2 class="reveal">Rescheduling or finding an alternative departure</h2>
  <p class="reveal">If you cancelled due to a delay or schedule conflict, you can instantly find alternative buses running today on <a href="${APP}">ST Tracker</a> without booking in advance. Check departures between any two cities and view countdowns for running buses.</p>`,
    howTo: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to Cancel GSRTC Bus Ticket Online & Claim Refund',
      description: 'Step-by-step instructions to cancel a confirmed GSRTC ticket and receive an automated refund.',
      totalTime: 'PT3M',
      step: [
        {
          '@type': 'HowToStep',
          name: 'Open Official GSRTC Portal',
          text: 'Visit gsrtc.in and click on the Cancel Ticket option from the booking navigation menu.',
        },
        {
          '@type': 'HowToStep',
          name: 'Enter PNR and Mobile Number',
          text: 'Type your 10-digit ticket PNR reference code and the mobile phone number used during booking.',
        },
        {
          '@type': 'HowToStep',
          name: 'Select Seats to Cancel',
          text: 'Choose whether to cancel individual passenger seats or the entire booking reservation.',
        },
        {
          '@type': 'HowToStep',
          name: 'Confirm Deduction and Cancellation',
          text: 'Review the refund percentage (10% to 50% deduction depending on time remaining) and confirm cancellation.',
        },
        {
          '@type': 'HowToStep',
          name: 'Receive Refund Credit',
          text: 'Refund proceeds are credited back to your original UPI, card, or net banking account in 5 to 7 working days.',
        },
      ],
    },
    faq: [
      { q: 'What is the minimum cancellation charge for a GSRTC bus ticket?', a: 'The minimum cancellation fee is 10% of the basic ticket fare when cancelled more than 24 hours prior to scheduled departure.' },
      { q: 'What is the cancellation charge within 2 hours of departure?', a: 'Tickets cancelled between 2 hours and scheduled bus departure incur a 50% cancellation fee, with 50% refunded to your original payment mode.' },
      { q: 'Can I cancel a GSRTC ticket after the bus has departed?', a: 'No. Tickets cannot be cancelled once the scheduled departure time has passed, and no refund is payable for missed buses.' },
      { q: 'How long does it take to receive a GSRTC ticket refund?', a: 'Refunds for online transactions are typically processed and credited back to your bank account or card within 5 to 7 business days.' },
      { q: 'Can I track an alternative bus if my trip is cancelled?', a: 'Yes. Use ST Tracker to search any two Gujarat stations to find real-time running buses, delay alerts, and departure countdowns immediately.' },
    ],
    related: [
      { href: '/gsrtc-advance-booking-rules', label: 'GSRTC advance booking rules & seat reservation' },
      { href: '/gsrtc-online-booking-pnr-tracking', label: 'Track your GSRTC bus using PNR / ticket number' },
      { href: '/gsrtc-bus-delay-status', label: 'Is my GSRTC bus running late?' },
      { href: '/gsrtc-bus-timetable', label: 'GSRTC bus timetable between any two stations' },
    ],
  },
  {
    slug: 'gsrtc-luggage-rules-rates',
    plateForm: false,
    title: 'GSRTC Luggage Charges, Weight Limit & Parcel Rules',
    description: 'How much luggage you can carry on GSRTC Gujarat ST buses, free weight allowance limits, excess baggage rates per 20kg slab, and parcel tracking.',
    crumbLabel: 'GSRTC luggage rules & rates',
    h1: 'GSRTC luggage rules, weight limits and charges',
    lede: 'Carrying bags, parcels, or equipment on a Gujarat ST bus? Here are the official free baggage limits and excess luggage rates.',
    body: `
  <div class="utility-action-box google-anno-skip">
    <h3>GSRTC Free Baggage Allowance &amp; Weight Limits</h3>
    <p>Official free luggage allowances and excess luggage rules on Gujarat ST passenger buses:</p>
    <div class="utility-action-badges">
      <span class="utility-badge highlight">Adult Allowance: 25 kg to 35 kg Free</span>
      <span class="utility-badge">Child Allowance: 15 kg Free</span>
      <span class="utility-badge">Excess Slabs: 20 kg Units</span>
    </div>
  </div>

  <h2 class="reveal">Free baggage allowance per passenger</h2>
  <p class="reveal">Every fare-paying adult passenger on a GSRTC bus is entitled to carry personal luggage free of charge up to specified limits:</p>
  <ul class="reveal">
    <li><b>Express and Local Services:</b> Up to <b>25 kg</b> of personal luggage per adult passenger (15 kg for half-fare child tickets).</li>
    <li><b>Gurjarnagri 2x2 Services:</b> Up to <b>30 kg</b> of personal luggage per passenger.</li>
    <li><b>Volvo &amp; AC Sleeper Coaches:</b> Up to <b>35 kg</b> of baggage stored in underfloor luggage boots.</li>
  </ul>

  <h2 class="reveal">Excess luggage charges and rates</h2>
  <p class="reveal">Luggage exceeding the free allowance is charged in slabs of 20 kg (or part thereof) based on the distance travelled. Charges are collected directly by the conductor against an official printed baggage receipt.</p>

  <h2 class="reveal">Prohibited items and commercial parcels</h2>
  <p class="reveal">Inflammable goods, explosives, gas cylinders, and hazardous chemicals are strictly prohibited on all passenger buses. For shipping unattended commercial consignments, GSRTC provides an official counter-to-counter courier &amp; parcel service between major depots.</p>`,
    faq: [
      { q: 'How much luggage is free in a GSRTC bus?', a: 'Adult passengers can carry up to 25 kg of personal luggage free of charge on Express services, and up to 35 kg on premium Volvo coaches.' },
      { q: 'Can I carry a bicycle or TV in an ST bus?', a: 'Yes, provided space is available in the luggage boot or roof rack. Conductor collects an extra luggage charge according to standard parcel tariff slabs.' },
      { q: 'Does GSRTC offer courier and parcel booking?', a: 'Yes, GSRTC operates an official counter-to-counter parcel delivery service connecting major Gujarat bus stations.' },
    ],
    related: [
      { href: '/gsrtc-bus-fleet', label: 'How big is the GSRTC bus fleet?' },
      { href: '/gsrtc-volvo-sleeper-ac-bus-tracking', label: 'GSRTC Volvo, AC & Sleeper bus live tracking' },
      { href: '/gsrtc-bus-stand-helpline-numbers', label: 'GSRTC bus stand enquiry & helpline directory' },
    ],
  },
  {
    slug: 'gsrtc-night-bus-tracking',
    title: 'GSRTC Night Bus Timetable & Overnight Bus Tracking',
    description: 'Track GSRTC overnight sleeper and express night buses live on a map. See late-night departure times, midnight GPS updates, and set arrival alerts.',
    crumbLabel: 'GSRTC night bus tracking',
    h1: 'GSRTC night bus services and live overnight tracking',
    lede: 'Catching an overnight bus between Gujarat cities? Track midnight departures live, monitor highway delays, and set arrival alerts before your stop.',
    body: `
  <h2 class="reveal">Overnight long-distance network in Gujarat</h2>
  <p class="reveal">GSRTC runs extensive night service networks connecting South Gujarat (Surat, Vapi), Central Gujarat (Ahmedabad, Vadodara), and Saurashtra / Kutch (Rajkot, Bhuj, Jamnagar, Somnath). Departures operate continuously from 9:00 PM until 4:00 AM.</p>

  <h2 class="reveal">Live GPS tracking through the night</h2>
  <p class="reveal">On-board GPS transponders remain active and broadcast positional fixes roughly every 20 seconds throughout the night. Whether your bus is navigating National Highway 48 or state expressways, <a href="${APP}">ST Tracker</a> updates its exact location continuously on the map.</p>

  <h2 class="reveal">Wake up on time with arrival alerts</h2>
  <p class="reveal">Sleeping on an overnight bus? You don’t have to stay awake checking the map. Open ST Tracker on your phone, pick your destination stop, and activate an arrival alert. Your phone will notify you shortly before the bus pulls into your station.</p>`,
    faq: [
      { q: 'Do GSRTC night buses have live GPS tracking?', a: 'Yes. All GSRTC overnight sleeper, luxury, and express night buses feature continuous GPS tracking active 24 hours a day.' },
      { q: 'Can I set an alarm for when my night bus reaches my stop?', a: 'Yes! On ST Tracker, select your destination stop along the route and enable arrival alerts to get notified before arrival.' },
      { q: 'Which routes have the most frequent night buses?', a: 'Major overnight corridors include Ahmedabad ↔ Surat, Surat ↔ Rajkot, Ahmedabad ↔ Bhuj, and Vadodara ↔ Bhavnagar.' },
    ],
    related: [
      { href: '/gsrtc-volvo-sleeper-ac-bus-tracking', label: 'GSRTC Volvo, AC & Sleeper bus live tracking' },
      { href: '/gsrtc-bus-arrival-alerts', label: 'Get an alert before your GSRTC bus arrives' },
      { href: '/gsrtc-bus-delay-status', label: 'Is my GSRTC bus running late?' },
    ],
  },
  {
    slug: 'gsrtc-concession-pass-rules',
    plateForm: false,
    title: 'GSRTC Concession Rules: Senior Citizen & Divyang Pass',
    description: 'Eligibility, discount percentages, and documentation for GSRTC travel concessions including Senior Citizens, Divyangjan (PwD), and Cancer patients.',
    crumbLabel: 'GSRTC concession rules',
    h1: 'GSRTC travel concessions and discounted fare rules',
    lede: 'GSRTC provides subsidized and free travel for eligible citizens across Gujarat. Here is who qualifies and what proof is required.',
    body: `
  <div class="utility-action-box google-anno-skip">
    <h3>Gujarat ST Welfare Concession &amp; Free Travel Schemes</h3>
    <p>Subsidized and 100% free travel schemes for senior citizens, Divyangjan, and medical patients:</p>
    <div class="utility-action-badges">
      <span class="utility-badge highlight">Divyangjan: 100% Free Travel</span>
      <span class="utility-badge">Senior Citizens: Concession on ID</span>
      <span class="utility-badge">Cancer Patients: 100% Free Treatment Transit</span>
    </div>
  </div>

  <h2 class="reveal">Key concession categories and discounts</h2>
  <p class="reveal">Under Gujarat state welfare guidelines, GSRTC extends generous fare concessions across various passenger segments:</p>
  <ul class="reveal">
    <li><b>Senior Citizens (Age 60+):</b> Concessional bus travel on ordinary and express services across the state upon presenting a valid Senior Citizen ID or Aadhaar card.</li>
    <li><b>Divyangjan (Persons with Disabilities):</b> 100% free travel across ordinary, express, and Gurjarnagri services for passengers with 40%+ permanent disability, with concession for an accompanying escort.</li>
    <li><b>Cancer Patients &amp; Attendants:</b> 100% free travel between home residence and specialized cancer treatment hospitals (e.g. GCRI Ahmedabad).</li>
    <li><b>Freedom Fighters:</b> Lifetime free travel in all GSRTC bus classes for registered freedom fighters and their spouses.</li>
  </ul>

  <h2 class="reveal">How to obtain a concession pass</h2>
  <p class="reveal">Eligible beneficiaries can register online through the <a href="/gsrtc-bus-pass-online">GSRTC e-Pass system</a> or submit documentation in person at their nearest divisional depot passing office. Once verified, commuters receive an RFID smart concession card valid across all 16 GSRTC administrative divisions.</p>
  <p class="reveal">Senior citizens traveling on ordinary or express services are not required to obtain an advance pass; showing a government-issued photo ID reflecting date of birth directly to the bus conductor grants immediate fare concession.</p>`,
    faq: [
      { q: 'Do senior citizens get free travel in GSRTC buses?', a: 'Senior citizens aged 60 and above receive special fare concessions upon displaying a valid government ID or smart concession pass.' },
      { q: 'What disability percentage is required for GSRTC Divyang pass?', a: 'A permanent disability certificate of 40% or higher issued by an authorized civil surgeon is required for free travel concessions.' },
      { q: 'Can concession card holders track their buses live?', a: 'Yes! Concession card holders can use ST Tracker to track any ST bus on a map by plate or route for free with no account needed.' },
    ],
    related: [
      { href: '/gsrtc-bus-pass-online', label: 'GSRTC bus pass online: apply, renew & check status' },
      { href: '/gsrtc-bus-stand-helpline-numbers', label: 'GSRTC bus stand enquiry & helpline directory' },
      { href: '/gsrtc-bus-timetable', label: 'GSRTC bus timetable between any two stations' },
    ],
  },
  {
    slug: 'gsrtc-bus-fare-ticket-price',
    plateForm: false,
    title: 'GSRTC Bus Fare Calculator & Ticket Price Chart',
    description: 'Official GSRTC bus ticket price chart and fare calculator. See per km fare rates across Ordinary, Express, Gurjarnagri, Sleeper, and Volvo buses in Gujarat.',
    crumbLabel: 'GSRTC bus fare & ticket price',
    h1: 'GSRTC bus fare calculator and ticket price chart',
    lede: 'Planning an ST bus trip in Gujarat? Here is how GSRTC calculates bus fares per kilometer across all service types, with minimum fares and child concession rules.',
    body: `
  <div class="utility-action-box google-anno-skip">
    <h3>Official GSRTC Bus Ticket Price &amp; Fare Slabs 2026</h3>
    <p>Standard per-kilometer basic tariff rates across Gujarat ST service classes:</p>
    <div class="utility-action-badges">
      <span class="utility-badge highlight">Ordinary: ₹0.95–₹1.05 / km</span>
      <span class="utility-badge">Express: ₹1.15–₹1.25 / km</span>
      <span class="utility-badge">Gurjarnagri: ₹1.35–₹1.45 / km</span>
      <span class="utility-badge">Sleeper: ₹1.70–₹1.85 / km</span>
      <span class="utility-badge">Volvo: ₹2.40–₹2.70 / km</span>
    </div>
  </div>

  <h2 class="reveal">How GSRTC calculates bus fares</h2>
  <p class="reveal">GSRTC fares are regulated by the Gujarat State Transport Authority and calculated per passenger kilometer (based on a stage system where 1 stage equals 6 km). The final ticket fare includes the basic distance tariff, passenger tax, toll surcharge, and a nominal passenger amenities cess.</p>

  <h2 class="reveal">Bus fare rate per kilometer by service type</h2>
  <div class="table-wrap google-anno-skip">
  <table class="reveal">
    <tr><th>Bus Service Class</th><th>Rate Per Km (Approx)</th><th>Minimum Fare</th><th>Best For</th></tr>
    <tr><td>Ordinary / Local (Silver/Blue)</td><td>₹0.95 – ₹1.05 / km</td><td>₹10 (1 stage)</td><td>Short rural trips &amp; village halts</td></tr>
    <tr><td>Express (Green/Cream)</td><td>₹1.15 – ₹1.25 / km</td><td>₹15</td><td>Taluka &amp; intercity travel</td></tr>
    <tr><td>Gurjarnagri 2x2 (Saffron)</td><td>₹1.35 – ₹1.45 / km</td><td>₹20</td><td>Medium-to-long distance 2x2 comfort</td></tr>
    <tr><td>Non-AC Sleeper (2x1)</td><td>₹1.70 – ₹1.85 / km</td><td>₹50</td><td>Overnight journeys across regions</td></tr>
    <tr><td>AC Sleeper (2x1)</td><td>₹2.10 – ₹2.30 / km</td><td>₹80</td><td>Long-haul overnight comfort with AC</td></tr>
    <tr><td>Volvo / Scania Multi-Axle</td><td>₹2.40 – ₹2.70 / km</td><td>₹100</td><td>Expressway executive intercity travel</td></tr>
  </table>
  </div>

  <h2 class="reveal">Child fare and concession rules</h2>
  <ul class="reveal">
    <li><b>Children under 5 years:</b> Travel completely free without a separate seat booking.</li>
    <li><b>Children aged 5 to 12 years:</b> Charged half (50%) of the basic adult fare, rounded up to the nearest rupee, with full seat entitlement.</li>
    <li><b>Senior Citizens (60+) &amp; Divyangjan:</b> Eligible for welfare fare concessions or free travel under Gujarat government schemes upon displaying valid documentation. See full <a href="/gsrtc-concession-pass-rules">GSRTC concession pass rules</a>.</li>
  </ul>

  <h2 class="reveal">Check running buses before you book</h2>
  <p class="reveal">Rather than guessing which bus category gives the best schedule, use <a href="${APP}">ST Tracker</a> to see every scheduled and running bus between your origin and destination, check delay status, and pick the best departure.</p>`,
    faq: [
      { q: 'How is GSRTC bus fare calculated?', a: 'GSRTC fares are calculated by multiplying the travel distance in kilometers by the per-km tariff for the bus class (Ordinary, Express, Gurjarnagri, Sleeper, Volvo), plus passenger tax and toll cess.' },
      { q: 'Are children free on GSRTC buses?', a: 'Children below 5 years of age travel free without a seat reservation. Children between 5 and 12 years pay half of the adult basic fare with a reserved seat.' },
      { q: 'Which GSRTC bus type is the most economical?', a: 'Ordinary (Local) and Express buses offer the lowest per-kilometer fare, while Gurjarnagri 2x2 provides the most balanced combination of affordable fare and cushioned seating comfort.' },
    ],
    related: [
      { href: '/gsrtc-concession-pass-rules', label: 'GSRTC concession pass rules and eligibility' },
      { href: '/gsrtc-bus-types-classes', label: 'GSRTC bus types and seat layout guide' },
      { href: '/gsrtc-advance-booking-rules', label: 'GSRTC advance booking rules & seat reservation' },
      { href: '/gsrtc-volvo-sleeper-ac-bus-tracking', label: 'GSRTC Volvo, AC & Sleeper bus live tracking' },
      { href: '/gsrtc-bus-timetable', label: 'GSRTC bus timetable between any two stations' },
      { href: '/gsrtc-ticket-cancellation-refund', label: 'GSRTC ticket cancellation charges and refund rules' },
    ],
  },
  {
    slug: 'gsrtc-electric-bus-timetable',
    title: 'GSRTC Electric Bus (e-Bus) Routes & Live Tracking',
    description: 'Track GSRTC zero-emission electric buses (e-Buses) live on a map. View daily EV bus routes, timetable schedules, charging stops, and amenities across Gujarat.',
    crumbLabel: 'GSRTC electric bus tracking',
    h1: 'GSRTC electric bus (e-Bus) routes and live tracking',
    lede: 'Gujarat ST is deploying zero-emission electric buses on major intercity routes. Here is how to find e-Bus departures, route corridors, and track them live.',
    body: `
  <h2 class="reveal">Green mobility across Gujarat ST routes</h2>
  <p class="reveal">Under Gujarat’s clean transportation initiatives, GSRTC has inducted modern electric buses (JBM Ecolife and Tata Motors EV fleets) across high-frequency corridors. Featuring whisper-quiet electric motors, regenerative braking, and zero tailpipe emissions, these e-buses offer an eco-friendly alternative to diesel coaches.</p>

  <h2 class="reveal">High-frequency electric bus corridors</h2>
  <ul class="reveal">
    <li><b>Ahmedabad ↔ Gandhinagar:</b> High-frequency executive e-bus shuttle connecting Ranip, Nehrunagar, and Gandhinagar Sector 11/21 bus stands.</li>
    <li><b>Ahmedabad ↔ Vadodara:</b> Fast electric bus departures running via National Expressway 1.</li>
    <li><b>Rajkot ↔ Morbi:</b> Clean commuter services connecting Saurashtra’s major ceramic and industrial cluster.</li>
    <li><b>Vadodara ↔ Ekta Nagar:</b> Eco-friendly tourist shuttles connecting Baroda Central with the Statue of Unity.</li>
  </ul>

  <h2 class="reveal">Passenger amenities on GSRTC e-buses</h2>
  <p class="reveal">Every GSRTC electric coach is equipped with air conditioning, USB charging ports at every row, CCTV surveillance, emergency SOS buttons, and digital Passenger Information System (PIS) display screens announcing upcoming stops.</p>

  <h2 class="reveal">Track electric buses in real time</h2>
  <p class="reveal">Every electric bus is integrated with live GPS telemetry. Search your route on <a href="${APP}">ST Tracker</a> to view active electric services, see countdowns to arrival, and watch the bus move along the route live on the map.</p>

  <h2 class="reveal">EV highway charging &amp; trip cost reference</h2>
  <p class="reveal">Driving an electric car instead of taking a GSRTC e-bus? Check Level 2 and DC fast-charger station specs, charging time estimates, and per-session costs on <a href="https://ev.shivrajsinh.in/guides/ev-road-trip-cost-calculator/" target="_blank" rel="noopener">ChargePulse EV Charging Directory</a>.</p>`,
    faq: [
      { q: 'Does GSRTC operate electric buses between cities in Gujarat?', a: 'Yes, GSRTC operates air-conditioned zero-emission electric buses on high-density intercity routes including Ahmedabad–Gandhinagar, Ahmedabad–Vadodara, and Rajkot–Morbi.' },
      { q: 'How do I know if an upcoming bus is an electric bus?', a: 'On ST Tracker, search between your origin and destination stations; electric departures are flagged with AC / Electric service markers.' },
      { q: 'Are ticket prices higher for GSRTC electric buses?', a: 'GSRTC electric bus fares are priced similarly to standard AC Express bus services, providing clean luxury travel at affordable state transport tariffs.' },
    ],
    related: [
      { href: '/gsrtc-volvo-sleeper-ac-bus-tracking', label: 'GSRTC Volvo, AC & Sleeper bus live tracking' },
      { href: '/ahmedabad-gandhinagar-bus', label: 'Ahmedabad ↔ Gandhinagar ST bus live tracking' },
      { href: '/gsrtc-bus-delay-status', label: 'Is my GSRTC bus running late?' },
    ],
  },
  {
    slug: 'gsrtc-courier-parcel-service',
    plateForm: false,
    title: 'GSRTC Courier & Parcel Rates, Tracking & Counters',
    description: 'Official guide to GSRTC same-day bus courier and parcel service in Gujarat. See parcel booking counter locations, weight tariff rates, and cargo delivery rules.',
    crumbLabel: 'GSRTC courier & parcel service',
    h1: 'GSRTC parcel & courier service: rates, counters and tracking',
    lede: 'Need to send an urgent document, parcel, or commercial carton across Gujarat? GSRTC’s official depot courier service delivers same-day on scheduled ST buses.',
    body: `
  <div class="utility-action-box google-anno-skip">
    <h3>GSRTC Courier &amp; Parcel Cargo Service</h3>
    <p>Official counter-to-counter fast luggage and document parcel service across 125+ depots in Gujarat:</p>
    <div class="utility-action-badges">
      <span class="utility-badge highlight">Same-Day Intercity Delivery</span>
      <span class="utility-badge">Consignment SMS OTP Tracking</span>
      <span class="utility-badge">125+ Depot Counters</span>
    </div>
  </div>

  <h2 class="reveal">Same-day intercity cargo on Gujarat ST buses</h2>
  <p class="reveal">GSRTC operates an extensive counter-to-counter courier and logistics service across more than 125 bus depots in Gujarat. Because packages travel aboard scheduled passenger buses departing round the clock, shipments typically arrive at destination bus stands within 3 to 8 hours — far faster than conventional overnight private courier networks.</p>

  <h2 class="reveal">How to book a parcel at the bus stand</h2>
  <ol class="reveal">
    <li>Bring your securely packaged parcel to the designated <b>GSRTC Courier &amp; Parcel Counter</b> at your nearest ST depot.</li>
    <li>The counter clerk weighs the parcel, verifies declared contents, and generates a computerised Consignment Note (CN) receipt.</li>
    <li>An SMS notification with consignment details and OTP is transmitted to both the sender and recipient mobile numbers.</li>
    <li>The recipient visits the parcel counter at the destination depot, presents the CN receipt or SMS OTP with valid photo ID, and collects the parcel upon bus arrival.</li>
  </ol>

  <h2 class="reveal">Weight slabs and pricing guidelines</h2>
  <p class="reveal">GSRTC parcel charges are structured in weight slabs (starting from documents under 250 grams up to heavy commercial cartons in 10 kg increments) and distance tiers. Tariffs are heavily subsidized compared to air or private surface couriers.</p>

  <h2 class="reveal">Tracking buses carrying your consignment</h2>
  <p class="reveal">Once your parcel is assigned to a specific scheduled departure, you can monitor that bus’s real-time journey on <a href="${APP}">ST Tracker</a>. View GPS coordinates and arrival countdowns to time your depot pickup perfectly.</p>`,
    faq: [
      { q: 'How fast does GSRTC bus courier deliver parcels?', a: 'GSRTC courier provides same-day delivery between Gujarat cities. Parcels are loaded onto the next scheduled bus departing toward the destination depot.' },
      { q: 'Where are GSRTC parcel counters located?', a: 'Parcel booking counters operate at all major GSRTC central bus stations and divisional depots, typically adjacent to the main parcel gates or depot control rooms.' },
      { q: 'Can I track a bus carrying my parcel online?', a: 'Yes! If you know the scheduled route or registration plate of the bus carrying your shipment, you can monitor its live location on ST Tracker.' },
    ],
    related: [
      { href: '/gsrtc-luggage-rules-rates', label: 'GSRTC luggage rules, weight limits and charges' },
      { href: '/gsrtc-bus-stand-helpline-numbers', label: 'GSRTC bus stand enquiry & helpline directory' },
      { href: '/gsrtc-bus-timetable', label: 'GSRTC bus timetable between any two stations' },
    ],
  },
  {
    slug: 'gsrtc-advance-booking-rules',
    plateForm: false,
    title: 'GSRTC Advance Booking Rules, Reservation Window & Quotas',
    description: 'How many days in advance you can book a GSRTC bus ticket, daily booking opening times, ladies seat quotas, Tatkal rules, and conductor ticket booking.',
    crumbLabel: 'GSRTC advance booking rules',
    h1: 'GSRTC advance booking rules and seat reservation guide',
    lede: 'Planning travel during Diwali, Holi, or summer holidays? Here is how the GSRTC advance booking window works, seat quotas, and how to find buses when reserved seats are full.',
    body: `
  <div class="utility-action-box google-anno-skip">
    <h3>GSRTC Advance Seat Reservation Guidelines</h3>
    <p>Key reservation timeline and booking quotas for Gujarat ST long-distance buses:</p>
    <div class="utility-action-badges">
      <span class="utility-badge highlight">60-Day Advance Booking Window</span>
      <span class="utility-badge">Opens Daily at 00:01 AM</span>
      <span class="utility-badge">Ladies Quota: Seats 1 to 12</span>
    </div>
  </div>

  <h2 class="reveal">The 60-day advance reservation window</h2>
  <p class="reveal">GSRTC allows passengers to book bus tickets up to <b>60 days in advance</b> for all Express, Gurjarnagri, Sleeper, and Volvo long-distance services. Advance reservations for the 60th day open every morning at <b>00:01 AM</b> on the official GSRTC web portal and mobile app.</p>

  <h2 class="reveal">Reserved seat quotas and priorities</h2>
  <ul class="reveal">
    <li><b>Ladies Quota (Seats 1–12):</b> Reserved specifically for female passengers in standard and express buses until 30 minutes prior to departure.</li>
    <li><b>Divyangjan &amp; Senior Citizens:</b> Designated seats near the front boarding door are prioritized for elderly and disabled commuters.</li>
    <li><b>Conductor Walk-in Quota:</b> On ordinary and short-distance express routes, up to 40% of seat inventory is reserved for walk-in passengers purchasing conductor tickets directly at the platform.</li>
  </ul>

  <h2 class="reveal">What to do when advance seats are sold out</h2>
  <p class="reveal">During festival rushes (Diwali, Raksha Bandhan, Uttarayan), online seats often sell out quickly. However, GSRTC schedules dozens of unscheduled "Extra / Mela" buses that do not appear in advance booking systems. Use <a href="${APP}">ST Tracker</a> to see all active buses running on your corridor in real time, check seat availability reports, and catch an unreserved departure.</p>`,
    faq: [
      { q: 'How many days before travel does GSRTC booking open?', a: 'GSRTC opens advance ticket booking 60 days before the journey date at 00:01 AM online.' },
      { q: 'Can I travel on a GSRTC bus without an advance reservation?', a: 'Yes! Most GSRTC buses allocate seats for walk-in passengers, who can buy tickets directly from the conductor aboard the bus or at the depot counter.' },
      { q: 'What happens if advance tickets are fully booked online?', a: 'GSRTC operates unreserved extra buses during peak demand. Use ST Tracker to find active buses currently running on your route.' },
    ],
    related: [
      { href: '/gsrtc-online-booking-pnr-tracking', label: 'Track your GSRTC bus using PNR / ticket number' },
      { href: '/gsrtc-ticket-cancellation-refund', label: 'GSRTC ticket cancellation charges and refund rules' },
      { href: '/gsrtc-bus-timetable', label: 'GSRTC bus timetable between any two stations' },
    ],
  },
  {
    slug: 'gsrtc-bus-types-classes',
    plateForm: false,
    title: 'GSRTC Bus Types & Fleet Classes Explained',
    description: 'Complete guide to GSRTC bus categories: Local, Express, Gurjarnagri 2x2, Sleeper, AC Volvo, and Metro Link. Compare seat layouts, comfort, and ticket fares.',
    crumbLabel: 'GSRTC bus types & classes',
    h1: 'GSRTC bus types and fleet classes, explained',
    lede: 'Confused between Express, Gurjarnagri, and Sleeper? Here is a complete comparison of every GSRTC bus type, seat configuration, and which to choose for your journey.',
    body: `
  <h2 class="reveal">The Gujarat ST fleet hierarchy</h2>
  <p class="reveal">With a fleet of over 8,500 active buses, GSRTC operates multiple specialized vehicle categories tailored to varying travel distances, terrain, and passenger budgets across Gujarat.</p>

  <h2 class="reveal">Comparison of major GSRTC bus categories</h2>
  <ul class="reveal">
    <li><b>Local / Ordinary (Silver &amp; Blue):</b> 3x2 standard seating. Halts at all intermediate rural stops and villages. Best for economical short-distance commutes under 50 km.</li>
    <li><b>Express (Green &amp; Cream):</b> 3x2 standard seating. Stops only at major taluka bus stands and district junctions. Fast, economical transit between neighboring cities.</li>
    <li><b>Gurjarnagri (Saffron &amp; White):</b> 2x2 wide cushioned pushback seats with ample legroom. The premier express backbone of Gujarat connecting district headquarters with minimal halts.</li>
    <li><b>Non-AC Sleeper (2x1):</b> Upper and lower sleeping berths for overnight journeys connecting Saurashtra, Kutch, and South Gujarat.</li>
    <li><b>AC Sleeper &amp; Volvo / Scania:</b> Air-conditioned executive coaches featuring smooth air suspension, reading lights, charging ports, and quiet cabins for long-distance highway travel.</li>
    <li><b>Metro Link / Electric e-Bus:</b> Rapid city-to-city air-conditioned shuttles designed for point-to-point urban corridors.</li>
  </ul>

  <h2 class="reveal">Track any bus category live</h2>
  <p class="reveal">Regardless of bus class, 100% of operational GSRTC vehicles report real-time GPS telemetry. Use <a href="${APP}">ST Tracker</a> to filter departures by category and follow your bus live on the interactive map.</p>`,
    faq: [
      { q: 'What is the difference between Express and Gurjarnagri buses in GSRTC?', a: 'Express buses feature standard 3x2 seating with more intermediate halts, whereas Gurjarnagri buses offer superior 2x2 pushback cushioned seating, more legroom, and faster point-to-point travel.' },
      { q: 'Are all GSRTC bus categories tracked on ST Tracker?', a: 'Yes! ST Tracker supports live tracking for all operational GSRTC categories including Local, Express, Gurjarnagri, Sleeper, and Volvo buses.' },
      { q: 'Does Gurjarnagri bus have air conditioning?', a: 'Standard Gurjarnagri buses are non-AC 2x2 express coaches. For air-conditioned travel, look for AC Sleeper, Volvo, or Electric e-Bus services.' },
    ],
    related: [
      { href: '/gsrtc-volvo-sleeper-ac-bus-tracking', label: 'GSRTC Volvo, AC & Sleeper bus live tracking' },
      { href: '/gsrtc-bus-fare-ticket-price', label: 'GSRTC bus fare calculator and ticket price chart' },
      { href: '/gsrtc-bus-fleet', label: 'How big is the GSRTC bus fleet?' },
    ],
  },
];

/**
 * City hub pages — maps verified destinations per regional hub.
 *
 * Declared above ROUTE_PAIRS because a route page has to know whether its endpoints have a
 * hub page before it can link to one: only the keys here become /<city>-st-bus-tracker, and
 * a route page that linked to one of the others shipped a hard 404.
 */
export const CITY_ROUTES = {
  ahmedabad: [CITY.vadodara, CITY.surat, CITY.rajkot, CITY.gandhinagar, CITY.bhavnagar, CITY.mehsana, CITY.bhuj, CITY.anand, CITY.somnath, CITY.dwarka, CITY.palanpur, CITY.ambaji, CITY.junagadh, CITY.jamnagar, CITY.surendranagar, CITY.nadiad, CITY.morbi, CITY.gandhidham, CITY.himatnagar, CITY.patan, CITY.palitana, CITY.dakor, CITY.modasa, CITY.udaipur, CITY.shirdi],
  surat: [CITY.ahmedabad, CITY.vadodara, CITY.vapi, CITY.navsari, CITY.bharuch, CITY.bhavnagar, CITY.rajkot, CITY.amreli, CITY.valsad, CITY.ankleshwar, CITY.bardoli, CITY.vyara, CITY.mumbai],
  vadodara: [CITY.ahmedabad, CITY.surat, CITY.anand, CITY.bharuch, CITY.godhra, CITY.ankleshwar, CITY.chhotaudepur],
  rajkot: [CITY.ahmedabad, CITY.surat, CITY.morbi, CITY.tankara, CITY.jamnagar, CITY.junagadh, CITY.dwarka, CITY.somnath, CITY.porbandar, CITY.bhavnagar, CITY.diu, CITY.gandhidham, CITY.veraval],
  bhavnagar: [CITY.ahmedabad, CITY.surat, CITY.rajkot, CITY.amreli, CITY.palitana],
  jamnagar: [CITY.rajkot, CITY.dwarka, CITY.ahmedabad],
  gandhinagar: [CITY.ahmedabad, CITY.mehsana, CITY.himatnagar],
  junagadh: [CITY.rajkot, CITY.somnath, CITY.ahmedabad, CITY.sasangir],
  bhuj: [CITY.ahmedabad, CITY.rajkot, CITY.mandvi, CITY.gandhidham],
  morbi: [CITY.rajkot, CITY.ahmedabad],
  mehsana: [CITY.ahmedabad, CITY.palanpur, CITY.gandhinagar, CITY.patan],
  vapi: [CITY.surat, CITY.valsad],
  valsad: [CITY.vapi, CITY.surat, CITY.khergam],
  navsari: [CITY.surat],
  anand: [CITY.ahmedabad, CITY.vadodara, CITY.dakor],
  nadiad: [CITY.ahmedabad, CITY.anand, CITY.dakor],
  bharuch: [CITY.vadodara, CITY.surat],
  porbandar: [CITY.rajkot, CITY.dwarka],
  somnath: [CITY.rajkot, CITY.ahmedabad, CITY.dwarka, CITY.junagadh],
  dwarka: [CITY.rajkot, CITY.ahmedabad, CITY.somnath, CITY.jamnagar],
  palanpur: [CITY.ahmedabad, CITY.mehsana, CITY.ambaji],
  godhra: [CITY.vadodara],
  surendranagar: [CITY.ahmedabad, CITY.rajkot],
  amreli: [CITY.bhavnagar, CITY.rajkot, CITY.surat],
  ambaji: [CITY.ahmedabad, CITY.palanpur],
  diu: [CITY.rajkot],
};

/** The cities that actually get a hub page — a link to any other one is a 404. */
const CITY_HUBS = new Set(Object.keys(CITY_ROUTES).map((k) => CITY[k].name));

/** Verified corridor distances, typical journey durations, and primary highways */
const ROUTE_FACTS = {
  'somnath-dwarka-bus': { dist: '230 km', time: '4h 30m – 5h 30m', highway: 'NH 51 Coastal Highway' },
  'jamnagar-dwarka-bus': { dist: '130 km', time: '2h 45m – 3h 15m', highway: 'SH 26 / NH 947' },
  'junagadh-somnath-bus': { dist: '85 km', time: '2h 00m – 2h 30m', highway: 'NH 151' },
  'palanpur-ambaji-bus': { dist: '50 km', time: '1h 15m – 1h 30m', highway: 'SH 56' },
  'ahmedabad-gandhidham-bus': { dist: '300 km', time: '5h 30m – 6h 15m', highway: 'NH 947 & NH 27' },
  'bhuj-gandhidham-bus': { dist: '60 km', time: '1h 15m – 1h 30m', highway: 'NH 341 Kutch Highway' },
  'rajkot-gandhidham-bus': { dist: '190 km', time: '3h 45m – 4h 30m', highway: 'NH 27' },
  'ahmedabad-himatnagar-bus': { dist: '80 km', time: '1h 45m – 2h 15m', highway: 'NH 48 & SH 9' },
  'gandhinagar-himatnagar-bus': { dist: '60 km', time: '1h 15m – 1h 35m', highway: 'NH 48' },
  'gandhinagar-mehsana-bus': { dist: '65 km', time: '1h 15m – 1h 30m', highway: 'SH 41 State Highway' },
  'ahmedabad-patan-bus': { dist: '125 km', time: '2h 45m – 3h 15m', highway: 'SH 41 & SH 7' },
  'mehsana-patan-bus': { dist: '55 km', time: '1h 15m – 1h 30m', highway: 'SH 7' },
  'ahmedabad-palitana-bus': { dist: '215 km', time: '4h 30m – 5h 00m', highway: 'SH 36 & SH 38 via Dhandhuka' },
  'bhavnagar-palitana-bus': { dist: '55 km', time: '1h 15m – 1h 30m', highway: 'SH 38 Shatrunjaya Corridor' },
  'ahmedabad-dakor-bus': { dist: '90 km', time: '1h 45m – 2h 15m', highway: 'NE 1 & SH 59' },
  'anand-dakor-bus': { dist: '35 km', time: '45m – 1h 00m', highway: 'SH 83' },
  'nadiad-dakor-bus': { dist: '35 km', time: '45m – 1h 00m', highway: 'SH 59' },
  'ahmedabad-modasa-bus': { dist: '105 km', time: '2h 15m – 2h 45m', highway: 'NH 48 & SH 5' },
  'surat-valsad-bus': { dist: '90 km', time: '1h 45m – 2h 15m', highway: 'NH 48 South Gujarat Link' },
  'surat-ankleshwar-bus': { dist: '65 km', time: '1h 15m – 1h 35m', highway: 'NH 48 Golden Corridor' },
  'vadodara-ankleshwar-bus': { dist: '85 km', time: '1h 30m – 1h 50m', highway: 'NH 48' },
  'surat-bardoli-bus': { dist: '35 km', time: '45m – 1h 00m', highway: 'NH 53' },
  'surat-vyara-bus': { dist: '65 km', time: '1h 20m – 1h 40m', highway: 'NH 53 Tapi Highway' },
  'porbandar-dwarka-bus': { dist: '105 km', time: '2h 15m – 2h 45m', highway: 'NH 51 Coastal Corridor' },
  'junagadh-sasangir-bus': { dist: '55 km', time: '1h 30m – 1h 50m', highway: 'SH 26 Gir Forest Highway' },
  'surat-mumbai-bus': { dist: '265 km', time: '5h 30m – 6h 30m', highway: 'NH 48 Western Interstate Corridor' },
  'ahmedabad-udaipur-bus': { dist: '260 km', time: '5h 00m – 5h 45m', highway: 'NH 48 North Interstate Corridor' },
  'ahmedabad-shirdi-bus': { dist: '560 km', time: '11h 00m – 12h 30m', highway: 'NH 48 & NH 160 Interstate Sleeper' },
  'vadodara-chhotaudepur-bus': { dist: '105 km', time: '2h 30m – 3h 00m', highway: 'SH 11' },
  'rajkot-veraval-bus': { dist: '190 km', time: '4h 00m – 4h 30m', highway: 'NH 151' },
  'ahmedabad-surendranagar-bus': { dist: '125 km', time: '2h 30m – 3h 00m', highway: 'Viramgam Highway / SH 17' },
  'ahmedabad-nadiad-bus': { dist: '55 km', time: '1h 00m – 1h 20m', highway: 'NE 1 / NH 48' },
  'surat-rajkot-bus': { dist: '420 km', time: '8h 30m – 9h 30m', highway: 'NH 48 & NH 47' },
  'ahmedabad-junagadh-bus': { dist: '315 km', time: '6h 30m – 7h 30m', highway: 'NH 47 & NH 151' },
  'ahmedabad-jamnagar-bus': { dist: '305 km', time: '6h 00m – 7h 00m', highway: 'NH 47 & SH 26' },
  'surat-amreli-bus': { dist: '370 km', time: '7h 30m – 8h 30m', highway: 'NH 48 & SH 36' },
  'ahmedabad-vadodara-bus': { dist: '110 km', time: '1h 45m – 2h 15m', highway: 'National Expressway 1 (NE 1)' },
  'vadodara-surat-bus': { dist: '140 km', time: '2h 30m – 3h 15m', highway: 'NH 48' },
  'ahmedabad-surat-bus': { dist: '265 km', time: '4h 45m – 5h 30m', highway: 'NE 1 & NH 48' },
  'ahmedabad-rajkot-bus': { dist: '215 km', time: '4h 00m – 4h 45m', highway: 'NH 47' },
  'rajkot-morbi-bus': { dist: '65 km', time: '1h 15m – 1h 30m', highway: 'SH 24 / NH 27' },
  'ahmedabad-gandhinagar-bus': { dist: '30 km', time: '45m – 1h 00m', highway: 'SG Highway / Gandhinagar Corridor' },
  'ahmedabad-bhavnagar-bus': { dist: '195 km', time: '4h 00m – 4h 30m', highway: 'SH 36 / NH 51' },
  'ahmedabad-mehsana-bus': { dist: '75 km', time: '1h 30m – 2h 00m', highway: 'SH 41 State Highway' },
  'ahmedabad-anand-bus': { dist: '75 km', time: '1h 30m – 1h 45m', highway: 'NE 1 / NH 48' },
  'ahmedabad-somnath-bus': { dist: '410 km', time: '8h 00m – 9h 30m', highway: 'NH 47 & NH 151' },
  'ahmedabad-dwarka-bus': { dist: '440 km', time: '8h 30m – 10h 00m', highway: 'NH 47 & NH 947' },
  'ahmedabad-palanpur-bus': { dist: '145 km', time: '3h 00m – 3h 45m', highway: 'SH 41 / NH 27' },
  'ahmedabad-bhuj-bus': { dist: '335 km', time: '6h 30m – 8h 00m', highway: 'NH 947' },
  'ahmedabad-ambaji-bus': { dist: '185 km', time: '4h 00m – 4h 45m', highway: 'SH 41 & SH 56' },
  'surat-bhavnagar-bus': { dist: '350 km', time: '7h 00m – 8h 30m', highway: 'NH 48 & SH 36' },
  'surat-vapi-bus': { dist: '115 km', time: '2h 00m – 2h 30m', highway: 'NH 48 South Gujarat Corridor' },
  'surat-navsari-bus': { dist: '35 km', time: '45m – 1h 00m', highway: 'NH 48' },
  'surat-bharuch-bus': { dist: '70 km', time: '1h 15m – 1h 45m', highway: 'NH 48' },
  'rajkot-jamnagar-bus': { dist: '90 km', time: '1h 45m – 2h 15m', highway: 'SH 26' },
  'rajkot-junagadh-bus': { dist: '105 km', time: '2h 00m – 2h 30m', highway: 'NH 151' },
  'rajkot-dwarka-bus': { dist: '225 km', time: '4h 30m – 5h 30m', highway: 'SH 26 & NH 947' },
  'rajkot-somnath-bus': { dist: '195 km', time: '4h 00m – 4h 45m', highway: 'NH 151' },
  'rajkot-porbandar-bus': { dist: '180 km', time: '3h 45m – 4h 30m', highway: 'NH 27' },
  'rajkot-bhavnagar-bus': { dist: '175 km', time: '3h 45m – 4h 30m', highway: 'SH 25' },
  'vadodara-anand-bus': { dist: '45 km', time: '50m – 1h 10m', highway: 'NH 48' },
  'vadodara-bharuch-bus': { dist: '75 km', time: '1h 20m – 1h 45m', highway: 'NH 48' },
  'vadodara-godhra-bus': { dist: '80 km', time: '1h 45m – 2h 15m', highway: 'SH 5' },
  'bhavnagar-amreli-bus': { dist: '115 km', time: '2h 30m – 3h 15m', highway: 'SH 31' },
  'rajkot-diu-bus': { dist: '235 km', time: '5h 00m – 6h 00m', highway: 'NH 151 & SH 37 via Una' },
  'valsad-vapi-bus': { dist: '30 km', time: '35m – 45m', highway: 'NH 48' },
  'valsad-khergam-bus': { dist: '30 km', time: '45m – 1h 00m', highway: 'SH 186' },
  'ahmedabad-morbi-bus': { dist: '190 km', time: '3h 45m – 4h 30m', highway: 'NH 47 & NH 27' },
  'bhuj-mandvi-bus': { dist: '60 km', time: '1h 15m – 1h 30m', highway: 'SH 47' },
  'rajkot-tankara-bus': { dist: '45 km', time: '50m – 1h 10m', highway: 'SH 24' },
};

/** Route pairs — every link uses a verified station ID from GSRTC seed data */
const ROUTE_DEFS = [
  // High Traffic Golden Corridors & Pilgrimage Circuits
  {
    slug: 'somnath-dwarka-bus', a: CITY.somnath, b: CITY.dwarka,
    crumbLabel: 'Somnath ↔ Dwarka ST bus',
    extra: `<p class="reveal">Gujarat’s premier Saurashtra pilgrimage coastal corridor connecting the First Jyotirlinga (Somnath Mandir) with Lord Krishna’s Kingdom (Dwarka Jagat Mandir) along National Highway 51 via Porbandar.</p>`,
  },
  {
    slug: 'jamnagar-dwarka-bus', a: CITY.jamnagar, b: CITY.dwarka,
    crumbLabel: 'Jamnagar ↔ Dwarka ST bus',
    extra: `<p class="reveal">High-frequency 130 km feeder corridor linking Jamnagar railway junction with Dwarka, Okha port, and Beyt Dwarka, with buses running every 30 to 45 minutes.</p>`,
  },
  {
    slug: 'junagadh-somnath-bus', a: CITY.junagadh, b: CITY.somnath,
    crumbLabel: 'Junagadh ↔ Somnath ST bus',
    extra: `<p class="reveal">Vital 85 km tourist and local corridor connecting the historic foot of Mount Girnar and Gir Forest gateway with Veraval port and Somnath temple.</p>`,
  },
  {
    slug: 'palanpur-ambaji-bus', a: CITY.palanpur, b: CITY.ambaji,
    crumbLabel: 'Palanpur ↔ Ambaji ST bus',
    extra: `<p class="reveal">North Gujarat’s major Shaktipeeth pilgrim route connecting the Banaskantha railhead at Palanpur with the holy shrine of Goddess Amba in the Aravalli hills.</p>`,
  },
  {
    slug: 'ahmedabad-surendranagar-bus', a: CITY.ahmedabad, b: CITY.surendranagar,
    crumbLabel: 'Ahmedabad ↔ Surendranagar ST bus',
    extra: `<p class="reveal">Industrial and trade artery linking Gujarat’s commercial capital with the ceramic, salt, and cotton hub of Surendranagar and Wadhwan via Viramgam highway.</p>`,
  },
  {
    slug: 'ahmedabad-nadiad-bus', a: CITY.ahmedabad, b: CITY.nadiad,
    crumbLabel: 'Ahmedabad ↔ Nadiad ST bus',
    extra: `<p class="reveal">Bustling Central Gujarat commuter link on NH 48 with nonstop Point-to-Point and Express ST services running continuously between Geeta Mandir and Nadiad bus stand.</p>`,
  },
  {
    slug: 'surat-rajkot-bus', a: CITY.surat, b: CITY.rajkot,
    crumbLabel: 'Surat ↔ Rajkot ST bus',
    extra: `<p class="reveal">The vital Saurashtra–South Gujarat passenger corridor: frequent overnight AC Sleepers, Gurjarnagri 2x2, and day express services connecting Surat Central and Rajkot Central Bus Port.</p>`,
  },
  {
    slug: 'ahmedabad-junagadh-bus', a: CITY.ahmedabad, b: CITY.junagadh,
    crumbLabel: 'Ahmedabad ↔ Junagadh ST bus',
    extra: `<p class="reveal">High-frequency pilgrimage and transit link connecting Ahmedabad Geeta Mandir with Junagadh at the base of Mount Girnar.</p>`,
  },
  {
    slug: 'ahmedabad-jamnagar-bus', a: CITY.ahmedabad, b: CITY.jamnagar,
    crumbLabel: 'Ahmedabad ↔ Jamnagar ST bus',
    extra: `<p class="reveal">Connecting Gujarat’s commercial capital with the Brass City and Reliance refinery hub of Jamnagar via Rajkot bypass.</p>`,
  },
  {
    slug: 'surat-amreli-bus', a: CITY.surat, b: CITY.amreli,
    crumbLabel: 'Surat ↔ Amreli ST bus',
    extra: `<p class="reveal">Direct high-demand Saurashtra corridor with daily night sleeper and express buses linking Amreli district directly with Surat textile and diamond hubs.</p>`,
  },
  {
    slug: 'ahmedabad-vadodara-bus', a: CITY.ahmedabad, b: CITY.vadodara,
    crumbLabel: 'Ahmedabad ↔ Vadodara ST bus',
    extra: `<p class="reveal">The Ahmedabad–Vadodara expressway corridor is Gujarat’s busiest passenger route, with GSRTC Express and AC Volvo buses departing every 10 to 15 minutes between Geeta Mandir / Ranip and Baroda Central Bus Port.</p>`,
  },
  {
    slug: 'vadodara-surat-bus', a: CITY.vadodara, b: CITY.surat,
    crumbLabel: 'Vadodara ↔ Surat ST bus',
    extra: `<p class="reveal">Connecting Central and South Gujarat, this corridor features high-frequency Superfast, Gurjarnagri, and AC services running through Bharuch and Ankleshwar.</p>`,
  },
  {
    slug: 'ahmedabad-surat-bus', a: CITY.ahmedabad, b: CITY.surat,
    crumbLabel: 'Ahmedabad ↔ Surat ST bus',
  },
  {
    slug: 'ahmedabad-rajkot-bus', a: CITY.ahmedabad, b: CITY.rajkot,
    crumbLabel: 'Ahmedabad ↔ Rajkot ST bus',
  },
  {
    slug: 'rajkot-morbi-bus', a: CITY.rajkot, b: CITY.morbi,
    crumbLabel: 'Rajkot ↔ Morbi ST bus',
    extra: `<p class="reveal">This is one of the corridors ST Tracker watches especially closely: buses running it are added to the live tracker automatically as soon as they're found in the day's timetable, with crowd and arrival records updated continuously.</p>`,
  },
  {
    slug: 'ahmedabad-gandhinagar-bus', a: CITY.ahmedabad, b: CITY.gandhinagar,
    crumbLabel: 'Ahmedabad ↔ Gandhinagar ST bus',
    extra: `<p class="reveal">Twin-city government and commuter shuttle corridor with continuous Point-to-Point and Express ST services linking Ranip, ISKCON, and Gandhinagar Sector 11/21 depots.</p>`,
  },
  {
    slug: 'ahmedabad-bhavnagar-bus', a: CITY.ahmedabad, b: CITY.bhavnagar,
    crumbLabel: 'Ahmedabad ↔ Bhavnagar ST bus',
  },
  {
    slug: 'ahmedabad-mehsana-bus', a: CITY.ahmedabad, b: CITY.mehsana,
    crumbLabel: 'Ahmedabad ↔ Mehsana ST bus',
  },
  {
    slug: 'ahmedabad-anand-bus', a: CITY.ahmedabad, b: CITY.anand,
    crumbLabel: 'Ahmedabad ↔ Anand ST bus',
  },
  {
    slug: 'ahmedabad-somnath-bus', a: CITY.ahmedabad, b: CITY.somnath,
    crumbLabel: 'Ahmedabad ↔ Somnath ST bus',
  },
  {
    slug: 'ahmedabad-dwarka-bus', a: CITY.ahmedabad, b: CITY.dwarka,
    crumbLabel: 'Ahmedabad ↔ Dwarka ST bus',
  },
  {
    slug: 'ahmedabad-palanpur-bus', a: CITY.ahmedabad, b: CITY.palanpur,
    crumbLabel: 'Ahmedabad ↔ Palanpur ST bus',
  },
  {
    slug: 'ahmedabad-bhuj-bus', a: CITY.ahmedabad, b: CITY.bhuj,
    crumbLabel: 'Ahmedabad ↔ Bhuj ST bus',
  },
  {
    slug: 'ahmedabad-ambaji-bus', a: CITY.ahmedabad, b: CITY.ambaji,
    crumbLabel: 'Ahmedabad ↔ Ambaji ST bus',
  },
  {
    slug: 'surat-bhavnagar-bus', a: CITY.surat, b: CITY.bhavnagar,
    crumbLabel: 'Surat ↔ Bhavnagar ST bus',
  },
  {
    slug: 'surat-vapi-bus', a: CITY.surat, b: CITY.vapi,
    crumbLabel: 'Surat ↔ Vapi ST bus',
  },
  {
    slug: 'surat-navsari-bus', a: CITY.surat, b: CITY.navsari,
    crumbLabel: 'Surat ↔ Navsari ST bus',
  },
  {
    slug: 'surat-bharuch-bus', a: CITY.surat, b: CITY.bharuch,
    crumbLabel: 'Surat ↔ Bharuch ST bus',
  },
  {
    slug: 'rajkot-jamnagar-bus', a: CITY.rajkot, b: CITY.jamnagar,
    crumbLabel: 'Rajkot ↔ Jamnagar ST bus',
  },
  {
    slug: 'rajkot-junagadh-bus', a: CITY.rajkot, b: CITY.junagadh,
    crumbLabel: 'Rajkot ↔ Junagadh ST bus',
  },
  {
    slug: 'rajkot-dwarka-bus', a: CITY.rajkot, b: CITY.dwarka,
    crumbLabel: 'Rajkot ↔ Dwarka ST bus',
  },
  {
    slug: 'rajkot-somnath-bus', a: CITY.rajkot, b: CITY.somnath,
    crumbLabel: 'Rajkot ↔ Somnath ST bus',
  },
  {
    slug: 'rajkot-porbandar-bus', a: CITY.rajkot, b: CITY.porbandar,
    crumbLabel: 'Rajkot ↔ Porbandar ST bus',
  },
  {
    slug: 'rajkot-bhavnagar-bus', a: CITY.rajkot, b: CITY.bhavnagar,
    crumbLabel: 'Rajkot ↔ Bhavnagar ST bus',
  },
  {
    slug: 'vadodara-anand-bus', a: CITY.vadodara, b: CITY.anand,
    crumbLabel: 'Vadodara ↔ Anand ST bus',
  },
  {
    slug: 'vadodara-bharuch-bus', a: CITY.vadodara, b: CITY.bharuch,
    crumbLabel: 'Vadodara ↔ Bharuch ST bus',
  },
  {
    slug: 'vadodara-godhra-bus', a: CITY.vadodara, b: CITY.godhra,
    crumbLabel: 'Vadodara ↔ Godhra ST bus',
  },
  {
    slug: 'bhavnagar-amreli-bus', a: CITY.bhavnagar, b: CITY.amreli,
    crumbLabel: 'Bhavnagar ↔ Amreli ST bus',
  },
  // Diu: coastal Union Territory, reached by GSRTC via Una. Kevadia (the Statue of Unity) was
  // tried here too — real tourist search volume, and a verified station id (2515, "Statue of
  // Unity (Navagam)") — but every from/to combination the operator's own live search offers
  // (both station-name variants it returns, from Ahmedabad, Vadodara and Surat, today and
  // tomorrow) came back "No buses found". Kevadia's ST service, if it runs at all, is not
  // registered in GetSourceDestinationWiseBusList_V1 the way every other page's is, so shipping
  // it here would put a page's whole reason to exist — the "track this route" button — in front
  // of a rider with nothing behind it. Don't re-add it without first confirming a real trip
  // resolves in the app itself, the way the Diu pair below was checked before being kept.
  {
    slug: 'rajkot-diu-bus', a: CITY.rajkot, b: CITY.diu,
    crumbLabel: 'Rajkot ↔ Diu ST bus',
  },
  /*
   * Added from demand the app itself measured, not from a keyword tool.
   *
   * `timetable_searches` records every route a rider actually asked for and how many buses came
   * back, so a gap here is a query people are already making that this site had no page for —
   * and the same row proves the operator has services on it, which is the check the Kevadia note
   * above exists to enforce. Searches / most buses seen, over the eleven days to 3 September:
   *
   *   Valsad ↔ Vapi        92 searches, up to 74 buses   — the largest uncovered corridor
   *   Valsad ↔ Khergam     44 searches, up to 41 buses
   *   Ahmedabad ↔ Morbi    24 searches, up to 23 buses   — Morbi is the 3rd most searched city
   *   Bhuj ↔ Mandvi        20 searches, up to 44 buses
   *   Rajkot ↔ Tankara     15 searches, up to 80 buses
   *
   * Two others cleared the search threshold and were deliberately left out: Ahmedabad → Mendarda
   * (2 buses at best) and Chitrod → Mehsana (1). A corridor with one bus on it does not deserve
   * a page promising a timetable.
   */
  {
    slug: 'valsad-vapi-bus', a: CITY.valsad, b: CITY.vapi,
    crumbLabel: 'Valsad ↔ Vapi ST bus',
  },
  {
    slug: 'valsad-khergam-bus', a: CITY.valsad, b: CITY.khergam,
    crumbLabel: 'Valsad ↔ Khergam ST bus',
  },
  {
    slug: 'ahmedabad-morbi-bus', a: CITY.ahmedabad, b: CITY.morbi,
    crumbLabel: 'Ahmedabad ↔ Morbi ST bus',
  },
  {
    slug: 'bhuj-mandvi-bus', a: CITY.bhuj, b: CITY.mandvi,
    crumbLabel: 'Bhuj ↔ Mandvi ST bus',
  },
  {
    slug: 'rajkot-tankara-bus', a: CITY.rajkot, b: CITY.tankara,
    crumbLabel: 'Rajkot ↔ Tankara ST bus',
  },
  {
    slug: 'ahmedabad-gandhidham-bus', a: CITY.ahmedabad, b: CITY.gandhidham,
    crumbLabel: 'Ahmedabad ↔ Gandhidham ST bus',
    extra: `<p class="reveal">Vital 300 km commercial artery connecting Gujarat’s mega city with the Kandla port and Gandhidham free trade industrial zone via Viramgam and Maliya.</p>`,
  },
  {
    slug: 'bhuj-gandhidham-bus', a: CITY.bhuj, b: CITY.gandhidham,
    crumbLabel: 'Bhuj ↔ Gandhidham ST bus',
    extra: `<p class="reveal">Kutch district’s most frequent transit corridor with non-stop point-to-point buses departing every 15 to 20 minutes between Bhuj and Gandhidham junction.</p>`,
  },
  {
    slug: 'rajkot-gandhidham-bus', a: CITY.rajkot, b: CITY.gandhidham,
    crumbLabel: 'Rajkot ↔ Gandhidham ST bus',
    extra: `<p class="reveal">Key Saurashtra-to-Kutch link via Morbi and the Maliya bridge along National Highway 27, serving daily business commuters and port cargo professionals.</p>`,
  },
  {
    slug: 'ahmedabad-himatnagar-bus', a: CITY.ahmedabad, b: CITY.himatnagar,
    crumbLabel: 'Ahmedabad ↔ Himatnagar ST bus',
    extra: `<p class="reveal">Sabarkantha district’s primary lifeline connecting Himatnagar central bus stand with Ahmedabad Geeta Mandir and Ranip via Prantij on NH 48.</p>`,
  },
  {
    slug: 'gandhinagar-himatnagar-bus', a: CITY.gandhinagar, b: CITY.himatnagar,
    crumbLabel: 'Gandhinagar ↔ Himatnagar ST bus',
    extra: `<p class="reveal">Fast direct capital corridor linking state government secretariats in Gandhinagar with Himatnagar and Sabarkantha administrative headquarters.</p>`,
  },
  {
    slug: 'gandhinagar-mehsana-bus', a: CITY.gandhinagar, b: CITY.mehsana,
    crumbLabel: 'Gandhinagar ↔ Mehsana ST bus',
    extra: `<p class="reveal">Rapid North Gujarat link connecting Gandhinagar Sector 11 with the industrial oil city of Mehsana via Kalol along State Highway 41.</p>`,
  },
  {
    slug: 'ahmedabad-patan-bus', a: CITY.ahmedabad, b: CITY.patan,
    crumbLabel: 'Ahmedabad ↔ Patan ST bus',
    extra: `<p class="reveal">Historic heritage corridor connecting Ahmedabad with the UNESCO World Heritage Rani ki Vav, Patola silk centers, and North Gujarat University in Patan.</p>`,
  },
  {
    slug: 'mehsana-patan-bus', a: CITY.mehsana, b: CITY.patan,
    crumbLabel: 'Mehsana ↔ Patan ST bus',
    extra: `<p class="reveal">High-frequency local feeder route connecting Mehsana junction with Patan bus stand, running shuttles every 20 minutes through Chansma.</p>`,
  },
  {
    slug: 'ahmedabad-palitana-bus', a: CITY.ahmedabad, b: CITY.palitana,
    crumbLabel: 'Ahmedabad ↔ Palitana ST bus',
    extra: `<p class="reveal">Sacred pilgrim route connecting Ahmedabad with the holy Shatrunjaya Hills and over 800 Jain temples in Palitana via Dhandhuka and Songadh.</p>`,
  },
  {
    slug: 'bhavnagar-palitana-bus', a: CITY.bhavnagar, b: CITY.palitana,
    crumbLabel: 'Bhavnagar ↔ Palitana ST bus',
    extra: `<p class="reveal">Bustling local shuttle corridor connecting Bhavnagar terminus with the pilgrimage foothills of Palitana, with buses operating continuously from 05:00 AM.</p>`,
  },
  {
    slug: 'ahmedabad-dakor-bus', a: CITY.ahmedabad, b: CITY.dakor,
    crumbLabel: 'Ahmedabad ↔ Dakor ST bus',
    extra: `<p class="reveal">Revered pilgrimage corridor carrying thousands of devotees daily to the sacred Ranchhodraiji Mandir in Dakor via NE 1 expressway and Mahudha.</p>`,
  },
  {
    slug: 'anand-dakor-bus', a: CITY.anand, b: CITY.dakor,
    crumbLabel: 'Anand ↔ Dakor ST bus',
    extra: `<p class="reveal">Charotar feeder route connecting the dairy capital of Anand with Dakor temple, with local and express ST services running every 30 minutes.</p>`,
  },
  {
    slug: 'nadiad-dakor-bus', a: CITY.nadiad, b: CITY.dakor,
    crumbLabel: 'Nadiad ↔ Dakor ST bus',
    extra: `<p class="reveal">Direct Kheda district commuter and pilgrim link operating high-frequency point-to-point buses between Nadiad and Dakor bus port.</p>`,
  },
  {
    slug: 'ahmedabad-modasa-bus', a: CITY.ahmedabad, b: CITY.modasa,
    crumbLabel: 'Ahmedabad ↔ Modasa ST bus',
    extra: `<p class="reveal">Aravalli district’s primary transit line connecting Modasa with Ahmedabad via Dhansura and Dehgam, serving students, traders, and rural commuters.</p>`,
  },
  {
    slug: 'surat-valsad-bus', a: CITY.surat, b: CITY.valsad,
    crumbLabel: 'Surat ↔ Valsad ST bus',
    extra: `<p class="reveal">Dense South Gujarat industrial and trade corridor along NH 48 connecting diamond and textile capital Surat with Valsad mango orchards and chemical zones.</p>`,
  },
  {
    slug: 'surat-ankleshwar-bus', a: CITY.surat, b: CITY.ankleshwar,
    crumbLabel: 'Surat ↔ Ankleshwar ST bus',
    extra: `<p class="reveal">Heavy chemical and industrial belt corridor connecting Surat Central with Asia’s largest industrial estate at Ankleshwar GIDC via Kim and Kosamba.</p>`,
  },
  {
    slug: 'vadodara-ankleshwar-bus', a: CITY.vadodara, b: CITY.ankleshwar,
    crumbLabel: 'Vadodara ↔ Ankleshwar ST bus',
    extra: `<p class="reveal">Key industrial corridor linking Vadodara with the chemical capital Ankleshwar and the Golden Bridge over the Narmada river along NH 48.</p>`,
  },
  {
    slug: 'surat-bardoli-bus', a: CITY.surat, b: CITY.bardoli,
    crumbLabel: 'Surat ↔ Bardoli ST bus',
    extra: `<p class="reveal">Rapid urban and agricultural transit artery on NH 53 connecting Surat city with Sardar Patel’s historic Satyagraha hub and sugar bowl in Bardoli.</p>`,
  },
  {
    slug: 'surat-vyara-bus', a: CITY.surat, b: CITY.vyara,
    crumbLabel: 'Surat ↔ Vyara ST bus',
    extra: `<p class="reveal">Tapi district administrative lifeline connecting Surat Central with Vyara, Ukai dam region, and Songadh border areas along National Highway 53.</p>`,
  },
  {
    slug: 'porbandar-dwarka-bus', a: CITY.porbandar, b: CITY.dwarka,
    crumbLabel: 'Porbandar ↔ Dwarka ST bus',
    extra: `<p class="reveal">Scenic coastal pilgrimage highway along NH 51 linking Mahatma Gandhi’s birthplace in Porbandar with the holy temple town of Dwarka via Harshad Mataji temple.</p>`,
  },
  {
    slug: 'junagadh-sasangir-bus', a: CITY.junagadh, b: CITY.sasangir,
    crumbLabel: 'Junagadh ↔ Sasan Gir ST bus',
    extra: `<p class="reveal">Wildlife tourist and forest village corridor connecting Junagadh railway station with Sasan Gir National Park, the sanctuary of Asiatic Lions.</p>`,
  },
  {
    slug: 'surat-mumbai-bus', a: CITY.surat, b: CITY.mumbai,
    crumbLabel: 'Surat ↔ Mumbai Borivali ST bus',
    extra: `<p class="reveal">Flagship interstate high-density route connecting Surat with Mumbai Borivali Nancy stand, operating premium Sleeper, Gurjarnagri, and Express services daily.</p>`,
  },
  {
    slug: 'ahmedabad-udaipur-bus', a: CITY.ahmedabad, b: CITY.udaipur,
    crumbLabel: 'Ahmedabad ↔ Udaipur ST bus',
    extra: `<p class="reveal">Historic Rajasthan-Gujarat interstate route linking Ahmedabad with the City of Lakes (Udaipur) via Himatnagar, Shamlaji border, and Ratanpur.</p>`,
  },
  {
    slug: 'ahmedabad-shirdi-bus', a: CITY.ahmedabad, b: CITY.shirdi,
    crumbLabel: 'Ahmedabad ↔ Shirdi ST bus',
    extra: `<p class="reveal">Popular interstate overnight pilgrimage sleeper service connecting Gujarat with Sai Baba’s holy shrine in Shirdi, Maharashtra via Surat and Dhule.</p>`,
  },
  {
    slug: 'vadodara-chhotaudepur-bus', a: CITY.vadodara, b: CITY.chhotaudepur,
    crumbLabel: 'Vadodara ↔ Chhota Udepur ST bus',
    extra: `<p class="reveal">Eastern Gujarat tribal belt artery connecting Vadodara with the Pithora art and administrative headquarters of Chhota Udepur via Bodeli.</p>`,
  },
  {
    slug: 'rajkot-veraval-bus', a: CITY.rajkot, b: CITY.veraval,
    crumbLabel: 'Rajkot ↔ Veraval ST bus',
    extra: `<p class="reveal">Direct Saurashtra trade corridor connecting Rajkot engineering hubs with Veraval fishing port and Somnath coastal belt along NH 151.</p>`,
  },
];

/**
 * Both directions of every route page, as station ids — the list scripts/timetables/pull.mjs
 * asks the tracker's timetable log about.
 */
export const TIMETABLE_PAIRS = ROUTE_DEFS.flatMap(({ a, b }) => [[a.id, b.id], [b.id, a.id]]);


/** The route page as it was before timetables — still what a corridor with no data gets. */
function genericRoutePage({ slug, a, b, crumbLabel, extra }) {
  const facts = ROUTE_FACTS[slug] || { dist: '100+ km', time: '2 to 3 hours', highway: 'Gujarat State Highway' };
  return {
    slug,
    // Max 56 characters across all pairs (keeps under 60 chars limit)
    title: `${a.name} to ${b.name} GSRTC Bus Timetable & Tracking`,
    description: `GSRTC bus timetable, ticket fare, schedule and live tracking between ${a.name} and ${b.name} (${facts.dist}, ${facts.time}). Check running ST buses now.`,
    crumbLabel,
    h1: `${a.name} ↔ ${b.name} ST bus timetable & live tracking`,
    lede: `Travelling between ${a.name} and ${b.name}? See every scheduled and running GSRTC service on this corridor, ticket fare estimates, and live countdowns in either direction.`,
    body: `
  <h2 class="reveal">Track this route now</h2>
  <p class="reveal">
    <a class="btn primary" href="${routeUrl(a, b)}">${a.name} → ${b.name}</a>
    &nbsp;
    <a class="btn" href="${routeUrl(b, a)}">${b.name} → ${a.name}</a>
  </p>
  <p class="reveal">Either link opens the live departure list for that direction — running buses show a live countdown, and the rest show their scheduled time. Pick any one to open its live map.</p>
  ${extra || ''}
  <h2 class="reveal">Route specifications and transit overview</h2>
  <div class="table-wrap google-anno-skip">
  <table class="reveal route-facts">
    <tr><th>Route Corridor</th><td>${a.name} ↔ ${b.name}</td></tr>
    <tr><th>Corridor Distance</th><td>${facts.dist}</td></tr>
    <tr><th>Typical Journey Duration</th><td>${facts.time}</td></tr>
    <tr><th>Primary Highway Corridor</th><td>${facts.highway}</td></tr>
    <tr><th>Daily Service Frequency</th><td>Departures every 20 to 45 minutes · First bus ~05:00 AM · Last bus ~23:30 PM</td></tr>
    <tr><th>Estimated Ticket Fare</th><td>Ordinary ~₹0.80/km · Express ~₹0.95/km · Gurjarnagri ~₹1.05/km · Sleeper ~₹1.25/km</td></tr>
    <tr><th>Operating Bus Classes</th><td>Express (3x2), Gurjarnagri (2x2 pushback), Sleeper, AC Volvo</td></tr>
    <tr><th>Live GPS Telematics</th><td>AIS-140 tracking refreshed every ~20s</td></tr>
  </table>
  </div>
  <h2 class="reveal">Don't have a plate number yet</h2>
  <p class="reveal">You don't need one — the links above search by station, and you pick the actual bus from the list once you can see which ones are running. See <a href="/gsrtc-bus-timetable">the full timetable guide</a> for how filtering and sorting the list works.</p>`,
    // Only the endpoints that have a hub page. This used to link both unconditionally, which sent
    // three route pages at a /<city>-st-bus-tracker that is never generated — the small endpoints
    // are deliberately absent from CITY_ROUTES (see the note by CITY), so those were hard 404s.
    related: [
      ...[a, b]
        .filter((c) => CITY_HUBS.has(c.name))
        .map((c) => ({
          href: `/${c.name.toLowerCase()}-st-bus-tracker`,
          label: `${c.name} ST bus tracker`,
        })),
      { href: '/gsrtc-bus-timetable', label: 'GSRTC bus timetable between any two stations' },
      { href: '/gsrtc-bus-fare-ticket-price', label: 'Official GSRTC bus ticket price chart and fare calculator' },
    ],
    faq: [
      {
        q: `What is the GSRTC bus ticket fare from ${a.name} to ${b.name}?`,
        a: `GSRTC bus fares between ${a.name} and ${b.name} depend on service category across the ${facts.dist} corridor: Ordinary/Local is roughly ₹0.80 per km, Express is approximately ₹0.95 per km, and Gurjarnagri 2x2 is about ₹1.05 per km. Exact ticket prices and advance reservations are accessible via ST Tracker and the official booking portal.`,
      },
      {
        q: `What is the first and last GSRTC bus timing from ${a.name} to ${b.name}?`,
        a: `First GSRTC departures on the ${a.name} to ${b.name} route start around 05:00 AM to 06:00 AM, with frequent services operating throughout the day until the last evening/night bus between 23:00 PM and 23:30 PM. Use ST Tracker for real-time departure countdowns today.`,
      },
      {
        q: `Are there GSRTC buses from ${a.name} to ${b.name} every day?`,
        a: `Yes, GSRTC operates frequent daily scheduled services between ${a.name} and ${b.name}. Use the live tracking buttons above to view real-time departures, live delay indicators, and upcoming trips.`,
      },
      {
        q: `How long does a GSRTC bus take from ${a.name} to ${b.name}?`,
        a: `A GSRTC bus takes approximately ${facts.time} to cover the ${facts.dist} distance between ${a.name} and ${b.name} via ${facts.highway}, depending on service classification and road traffic.`,
      },
      {
        q: `What types of GSRTC buses operate between ${a.name} and ${b.name}?`,
        a: `GSRTC operates multiple bus classes on this route including Express (3x2), Gurjarnagri (2x2 pushback), and long-distance Sleeper / AC coaches where scheduled. Commuters can filter departures by category on ST Tracker.`,
      },
      {
        q: `Where do GSRTC buses depart from in ${a.name} and ${b.name}?`,
        a: `Services depart from the central bus station and divisional depots in each city (such as ${a.name} Central and ${b.name} Bus Stand). Check ST Tracker for exact platform information and live bus arrival positions.`,
      },
      {
        q: `Can I track an ST bus on the ${a.name} to ${b.name} route without a plate number?`,
        a: `Yes. Tap the route search buttons above to query by station pair. ST Tracker displays every active bus on the corridor with live countdowns, delay alerts, and interactive map tracking.`,
      },
    ],
  };
}

/** Below this many departures a count is not put in a page title (see timetableRoutePage). */
const TITLE_COUNT_MIN = 20;

/** First of the candidates that fits in `max` characters, else the last one. */
function fit(max, ...candidates) {
  return candidates.find((c) => c.length <= max) ?? candidates.at(-1);
}

/**
 * A route page rebuilt around the corridor's real departures (src/data/timetables.mjs). Keeps
 * the generic page's slug, crumb, related links, fare answer and closing copy, so a corridor
 * gains a timetable without losing anything it already ranked for.
 */
function timetableRoutePage(def, ab, ba) {
  const { slug, a, b, extra } = def;
  const page = genericRoutePage(def);
  const facts = ROUTE_FACTS[slug];
  // Lead with the direction the slug names; a corridor with data only the other way leads with that.
  const [p, from, to] = ab ? [ab, a, b] : [ba, b, a];
  const back = ab ? ba : null;
  const n = p.services.length;
  const AC = new Set(['Volvo 2x2', 'AC 2x2', 'AC Sleeper', 'Electric AC']);
  const acCount = p.services.filter((s) => AC.has(s.type)).length;
  const sleeperCount = p.services.filter((s) => /sleeper/i.test(s.type)).length;
  const topTypes = p.types.slice(0, 3).map(([t]) => t).join(', ');
  const km = p.km ? Math.round(p.km) : null;

  // The title always names the corridor the way the slug (and the searches it ranks for) does.
  // It carries a count only when that direction is the one with data and the count is large
  // enough to be the whole corridor: a small one is usually one Ahmedabad stop's share of it.
  const countable = ab && n >= TITLE_COUNT_MIN;
  const title = countable
    ? fit(60,
      `${a.name} to ${b.name} Bus Time Table: ${n} GSRTC Buses`,
      `${a.name} to ${b.name} Bus Timings: ${n} GSRTC Buses`,
      `${a.name} to ${b.name} Bus Time Table`)
    : fit(60,
      `${a.name} to ${b.name} Bus Time Table & Timings (GSRTC)`,
      `${a.name} to ${b.name} Bus Time Table`);
  const lead = countable
    ? `All ${n} GSRTC bus timings from ${from.name} to ${to.name}`
    : `GSRTC bus timings from ${from.name} to ${to.name}`;
  const description = fit(160,
    `${lead}: first ${clock12(p.first.time)}, last ${clock12(p.last.time)}. ${topTypes}${km ? `, about ${km} km` : ''}.${back ? ` Return timings too.` : ''}`,
    `${lead}: first ${clock12(p.first.time)}, last ${clock12(p.last.time)}.${back ? ` Return timings too.` : ''}`);

  const directions = [[p, from, to, `${CITY_KEY[from.name]}-to-${CITY_KEY[to.name]}`]];
  if (back) directions.push([back, to, from, `${CITY_KEY[to.name]}-to-${CITY_KEY[from.name]}`]);

  const factRows = [
    ...directions.map(([t, f, d]) => `<tr><th>${f.name} → ${d.name}</th><td>${summaryLine(t)}</td></tr>`),
    km ? `<tr><th>Distance by bus</th><td>About ${km} km (GSRTC scheduled distance)</td></tr>` : '',
    p.typicalMins ? `<tr><th>Journey time</th><td>Usually ${duration(p.typicalMins)}${p.quickMins ? ` · quickest about ${duration(p.quickMins)}` : ''}</td></tr>` : '',
    `<tr><th>Bus types</th><td>${typeList(p.types)}</td></tr>`,
    facts ? `<tr><th>Primary Highway Corridor</th><td>${facts.highway}</td></tr>` : '',
    `<tr><th>Estimated Ticket Fare</th><td>Ordinary ~₹0.80/km · Express ~₹0.95/km · Gurjarnagri ~₹1.05/km · Sleeper ~₹1.25/km</td></tr>`,
  ].filter(Boolean).join('\n    ');

  const faq = [
    {
      q: `What time is the first bus from ${from.name} to ${to.name}?`,
      a: `The first GSRTC bus from ${from.name} to ${to.name} is due at ${clock12(p.first.time)} (${p.first.type}, ${p.first.route}).${p.firstDaytime && p.firstDaytime !== p.first ? ` The first one after 5 AM is at ${clock12(p.firstDaytime.time)} (${p.firstDaytime.type}).` : ''}`,
    },
    {
      q: `What time is the last bus from ${from.name} to ${to.name}?`,
      a: `The last GSRTC bus from ${from.name} to ${to.name} is due at ${clock12(p.last.time)} (${p.last.type}, ${p.last.route}).`,
    },
    {
      q: `How many GSRTC buses run from ${from.name} to ${to.name}?`,
      a: `GSRTC's timetable lists ${n} departures from ${from.name} to ${to.name} for this station pair: ${typeList(p.types)}. They are all in the table above, by time of day.${n < TITLE_COUNT_MIN ? ` Buses that board at another ${from.name} stop may not be counted — search your own stop in the app to see them.` : ''}`,
    },
    ...(km || p.typicalMins ? [{
      q: `How far is ${to.name} from ${from.name} by bus, and how long does it take?`,
      a: `${km ? `About ${km} km by GSRTC's scheduled distance. ` : ''}${p.typicalMins ? `Most buses take ${duration(p.typicalMins)}${p.quickMins ? `; the quicker ones are timetabled at about ${duration(p.quickMins)}` : ''}.` : ''}`.trim(),
    }] : []),
    {
      q: `Is there an AC or sleeper bus from ${from.name} to ${to.name}?`,
      a: [
        acCount ? `Yes — ${acCount} of the ${n} departures are AC (Volvo 2x2 or AC 2x2).` : `None of the ${n} departures GSRTC lists here is an AC (Volvo or AC 2x2) bus.`,
        sleeperCount ? `${sleeperCount} ${sleeperCount === 1 ? 'is a sleeper' : 'are sleepers'}.` : 'There is no sleeper on the list.',
      ].join(' '),
    },
    ...(back ? [{
      q: `What are the bus timings from ${to.name} back to ${from.name}?`,
      a: `${back.services.length} GSRTC departures from ${to.name} to ${from.name}: the first at ${clock12(back.first.time)}, the last at ${clock12(back.last.time)}. The full list is in the second table above.`,
    }] : []),
    // The timetable data has no fares, so this keeps the generic per-km estimate — over GSRTC's
    // own distance where there is one, instead of the hand-written ROUTE_FACTS figure.
    {
      q: page.faq[0].q,
      a: km ? page.faq[0].a.replace(/across the .*? corridor/, `across the roughly ${km} km corridor`) : page.faq[0].a,
    },
    page.faq[page.faq.length - 1],
  ];

  return {
    ...page,
    title,
    description,
    h1: ab ? `${a.name} to ${b.name} bus time table` : `${a.name} ↔ ${b.name} bus time table`,
    lede: `${n} GSRTC departures from ${from.name} to ${to.name}${back ? ` and ${back.services.length} back` : ''}, with GSRTC’s own timings as of ${latestOf(...directions.map(([t]) => t))}.${ab ? '' : ` The ${a.name} → ${b.name} direction has not been recorded yet.`} Open a direction below to see which buses are running right now.`,
    body: `
  <h2 class="reveal">See which buses are running now</h2>
  <p class="reveal">
    <a class="btn primary" href="${routeUrl(from, to)}">${from.name} → ${to.name}</a>
    &nbsp;
    <a class="btn" href="${routeUrl(to, from)}">${to.name} → ${from.name}</a>
  </p>
  <p class="reveal">The table below is the timetable. These links open today’s live list — running buses show a countdown and their position on the map.</p>
  ${extra || ''}
  <h2 class="reveal">Route at a glance</h2>
  <div class="table-wrap tt google-anno-skip">
  <table class="reveal route-facts">
    ${factRows}
  </table>
  </div>
  ${directions.map(([t, f, d, anchor]) => timetableHtml(t, f.name, d.name, anchor)).join('\n')}
  ${sourceNote(directions.map(([t]) => t), [from.name, to.name])}
  <h2 class="reveal">Don't have a plate number yet</h2>
  <p class="reveal">You don't need one — the links above search by station, and you pick the actual bus from the list once you can see which ones are running. See <a href="/gsrtc-bus-timetable">the full timetable guide</a> for how filtering and sorting the list works.</p>`,
    faq,
  };
}

const ROUTE_PAIRS = ROUTE_DEFS.map((def) => {
  const ab = directionTimetable(def.a.id, def.b.id);
  const ba = directionTimetable(def.b.id, def.a.id);
  return ab || ba ? timetableRoutePage(def, ab, ba) : genericRoutePage(def);
});

/**
 * Pages whose content is the timetable data, so whose real "last modified" is when that data
 * was last pulled — astro.config.mjs gives them that sitemap <lastmod>. Includes the
 * /gsrtc-bus-timetable corridor table, which is built from the same data.
 */
export const TIMETABLE_SLUGS = new Set([
  ...ROUTE_DEFS
    .filter(({ a, b }) => directionTimetable(a.id, b.id) || directionTimetable(b.id, a.id))
    .map(({ slug }) => slug),
  'gsrtc-bus-timetable',
]);

const ROUTE_SLUGS = new Set(ROUTE_PAIRS.map((p) => p.slug));

/** Verified depot enquiry phone directory per city hub */
const DEPOT_CONTACTS = {
  ahmedabad: '079-25463396 / 079-25463409 (Geeta Mandir) & 079-27552222 (Ranip)',
  surat: '0261-2424037 / 0261-2424038 (Surat Central Bus Station)',
  vadodara: '0265-2429646 / 0265-2429647 (Vadodara Central Bus Station)',
  rajkot: '0281-2223847 / 0281-2223848 (Rajkot Central Bus Port)',
  bhavnagar: '0278-2516701 (Bhavnagar Bus Port)',
  jamnagar: '0288-2550260 (Jamnagar ST Depot)',
  gandhinagar: '079-23222842 (Gandhinagar Depot)',
  junagadh: '0285-2630303 (Junagadh Bus Stand)',
  bhuj: '02832-220002 (Bhuj ST Depot)',
  morbi: '02822-230550 (Morbi ST Bus Stand)',
  mehsana: '02762-252122 (Mehsana Bus Port)',
  vapi: '0260-2462344 (Vapi ST Depot)',
  valsad: '02632-253344 (Valsad ST Depot)',
  khergam: '02632-253344 (Valsad Division Control Room)',
  mandvi: '02834-222222 (Mandvi ST Depot)',
  tankara: '02822-230550 (Morbi Division Control Room)',
  navsari: '02637-258044 (Navsari ST Depot)',
  anand: '02692-251450 (Anand Central Bus Station)',
  nadiad: '0268-2562544 (Nadiad ST Depot)',
  bharuch: '02642-260344 (Bharuch ST Depot)',
  porbandar: '0286-2241666 (Porbandar ST Bus Stand)',
  somnath: '02876-220140 (Somnath / Veraval Depot)',
  veraval: '02876-220140 (Veraval Depot)',
  dwarka: '02892-234242 (Dwarka ST Depot)',
  palanpur: '02742-252224 (Palanpur ST Depot)',
  godhra: '02672-242444 (Godhra ST Depot)',
  surendranagar: '02752-220264 (Surendranagar ST Depot)',
  amreli: '02792-222222 (Amreli ST Depot)',
  ambaji: '02749-262134 (Ambaji Bus Stand)',
  diu: '02875-252110 (Diu Bus Stand)',
};

/**
 * The route page covering this pair, if one exists — checked in both directions, because a
 * route page deliberately covers a corridor rather than one direction of it.
 */
function routePageSlug(a, b) {
  const ak = CITY_KEY[a.name];
  const bk = CITY_KEY[b.name];
  return [`${ak}-${bk}-bus`, `${bk}-${ak}-bus`].find((s) => ROUTE_SLUGS.has(s)) ?? null;
}

/** Title, copy, timetable section and FAQ for a city page that has bus-stand departures. */
function hubPageParts(city, hub, depotPhone) {
  const d = hub.destinations;
  const firsts = d.map((x) => (x.tt.firstDaytime || x.tt.first).time).sort();
  // Never a total across destinations: a Junagadh-Ahmedabad bus via Rajkot is in both lists.
  const busiest = [...d].sort((a, b) => b.tt.services.length - a.tt.services.length);
  const topText = busiest.slice(0, 3).map((x) => `${x.name} (${x.tt.services.length})`).join(', ');
  const phone = depotPhone.split(' (')[0];
  const routeHref = (toId) => {
    const to = CITY_BY_ID.get(toId);
    const slug = to && routePageSlug(city, to);
    return slug ? `/${slug}` : null;
  };
  const tts = d.map((x) => x.tt);
  const extraRoutes = d.length > 4 ? ` & ${d.length - 3} more routes` : d.length === 4 ? ' & 1 more route' : '';
  return {
    title: fitLen(60, `${city.name} Bus Stand Time Table, Enquiry No. & ST Bus Tracker`, `${city.name} Bus Stand Time Table & ST Bus Tracker`, `${city.name} Bus Stand Time Table`),
    description: fitLen(160,
      `${city.name} bus stand time table: GSRTC buses to ${topText}${extraRoutes}, from ${clock12(firsts[0])}. Depot enquiry ${phone}. Live ST tracker.`,
      `${city.name} bus stand time table: GSRTC buses to ${topText}, from ${clock12(firsts[0])}. Enquiry ${phone}. Live tracker.`,
      `${city.name} bus stand time table: GSRTC buses to ${topText} and more.`),
    h1: `${city.name} bus stand time table & ST bus tracker`,
    lede: `GSRTC departures from ${city.name} to the ${d.length} places riders search for most, ${busiest[0].tt.services.length} of them to ${busiest[0].name} alone. Updated ${latestOf(...tts)}, with live tracking for any bus on the way.`,
    body: `${hubHtml(hub, city.name, routeHref)}
  ${sourceNote(tts, [city.name])}`,
    faq: [
      {
        q: `Which places have the most buses from ${city.name} bus stand?`,
        a: `Of the destinations riders search for most, ${busiest.slice(0, 3).map((x) => `${x.name} (${x.tt.services.length} departures listed)`).join(', ')} have the most GSRTC buses from ${city.name}.`,
      },
      ...d.slice(0, 2).map((x) => ({
        q: `What time is the first bus from ${city.name} to ${x.name}?`,
        a: `The first daytime GSRTC bus from ${city.name} to ${x.name} is at ${clock12((x.tt.firstDaytime || x.tt.first).time)} and the last at ${clock12(x.tt.last.time)}, with ${x.tt.services.length} departures listed${x.tt.typicalMins ? `; the journey usually takes ${duration(x.tt.typicalMins)}` : ''}.`,
      })),
    ],
  };
}

const CITY_BY_ID = new Map(Object.values(CITY).map((c) => [c.id, c]));
const fitLen = (max, ...c) => c.find((x) => x.length <= max) ?? c.at(-1);

/*
 * These pages rank around position 5-8 for "<city> bus stand time table" (5,400 impressions a
 * month, Sep 2026) while promising a timetable they did not have. Where the tracker's log has
 * departures to at least three destinations, the page now leads with them; elsewhere it keeps
 * the tracker copy below unchanged.
 */
const CITY_PAGES = Object.entries(CITY_ROUTES).map(([key, destinations]) => {
  const city = CITY[key];
  const depotPhone = DEPOT_CONTACTS[key] || '1800 233 6666 (Central Helpline)';
  const hub = hubTimetable(city.id);
  const hubPage = hub && hubPageParts(city, hub, depotPhone);
  const routeLinks = destinations.map((d) => {
    const slug = routePageSlug(city, d);
    const href = slug ? `/${slug}` : routeUrl(city, d);
    return `<li><a href="${href}">${city.name} → ${d.name}</a></li>`;
  }).join('\n      ');
  return {
    slug: `${key}-st-bus-tracker`,
    title: hubPage?.title || `${city.name} ST Bus Tracker — Timetable, Depot Phone & Map`,
    description: hubPage?.description || `Track GSRTC ST buses in ${city.name} live on a map. View departure timetables, depot contact (${depotPhone.split(' ')[0]}), route schedules & delay status.`,
    crumbLabel: hubPage ? `${city.name} bus stand time table` : `${city.name} ST bus tracker`,
    h1: hubPage?.h1 || `${city.name} ST bus tracker & timetable`,
    lede: hubPage?.lede || `Track any GSRTC bus running to or from ${city.name}, live — by plate, route schedule, or direct depot departure countdowns.`,
    body: `${hubPage?.body || ''}
  <h2 class="reveal">Popular routes from ${city.name}</h2>
  <ul class="reveal">
      ${routeLinks}
  </ul>
  <p class="reveal">Each link opens the live departure list for that route — running buses show a countdown, the rest show their scheduled time. Don't see your route? Search any station pair directly in the app.</p>

  <h2 class="reveal">${city.name} Bus Stand Enquiry &amp; Depot Phone</h2>
  <p class="reveal">Official GSRTC inquiry contact for ${city.name}: <b>${depotPhone}</b>. For state-wide transit assistance, call the central 24x7 toll-free helpline at <b>1800 233 6666</b>.</p>

  <h2 class="reveal">Track a specific bus by plate number</h2>
  <p class="reveal">If you already have the plate number of a bus headed to or from ${city.name}, enter it in the search bar above to go directly to its live GPS location map.</p>

  <h2 class="reveal">Finding a stand in ${city.name}</h2>
  <p class="reveal">Not sure which ${city.name} stop is closest to you right now? See <a href="/nearby-st-bus-stops">finding ST bus stops near you</a> for a map of stations around your current location, rather than searching by name.</p>`,
    related: [
      { href: '/gsrtc-bus-timetable', label: 'GSRTC bus timetable between any two stations' },
      { href: '/gsrtc-bus-stand-helpline-numbers', label: 'All Gujarat GSRTC bus stand enquiry numbers' },
      { href: '/gsrtc-online-booking-pnr-tracking', label: 'Track GSRTC ticket by PNR number' },
      { href: '/nearby-st-bus-stops', label: 'Find ST bus stops near you' },
    ],
    faq: [
      ...(hubPage?.faq || []),
      {
        q: `What is the ${city.name} ST bus stand enquiry phone number?`,
        a: `The official enquiry telephone contact for ${city.name} bus station is ${depotPhone}. For real-time bus arrivals and delay countdowns on your phone without waiting on hold, use ST Tracker.`,
      },
      {
        q: `Can I track any GSRTC bus that passes through ${city.name}, or only ones starting there?`,
        a: `Any of them — search by plate for a specific bus, or by route for a full departure list, whether ${city.name} is the origin, the destination, or an intermediate stop along the route.`,
      },
      {
        q: `How do I search the GSRTC bus timetable for ${city.name}?`,
        a: `Select ${city.name} as your origin or destination station on ST Tracker to query complete schedules, departure countdowns, and delay statuses across all 19,026 covered Gujarat stations.`,
      },
      {
        q: `How do I find nearby ST bus stops in ${city.name}?`,
        a: `Tap the Nearby Stops radar on ST Tracker to locate bus depots and pick-up stands near your exact GPS coordinates in ${city.name}, with walking distances and departure countdowns.`,
      },
    ],
  };
});

export const PAGES = [...FEATURE_PAGES, ...ROUTE_PAIRS, ...CITY_PAGES];

/** City pages that carry a bus-stand timetable: their sitemap date is the hub data's. */
export const HUB_SLUGS = new Set(Object.keys(CITY_ROUTES).filter((k) => hubTimetable(CITY[k].id)).map((k) => `${k}-st-bus-tracker`));

// The timetable guide ranks for "gsrtc bus time table" (7,700 impressions a month): it links
// every bus stand that now has one, so riders and Google can get from the guide to the times.
{
  const guide = FEATURE_PAGES.find((p) => p.slug === 'gsrtc-bus-timetable');
  const stands = Object.keys(CITY_ROUTES).filter((k) => HUB_SLUGS.has(`${k}-st-bus-tracker`));
  if (guide && stands.length) {
    guide.body += `
  <h2 class="reveal">Bus stand time tables</h2>
  <p class="reveal">Every listed GSRTC departure from these bus stands, by destination, with the first and last bus:</p>
  <ul class="reveal city-links">
      ${stands.map((k) => `<li><a href="/${k}-st-bus-tracker#timetable">${CITY[k].name} bus stand time table</a></li>`).join('\n      ')}
  </ul>`;
  }
}
