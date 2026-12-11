/**
 * Pages folded into another page. Each old URL (and its legacy `.html` spelling) answers with a
 * 301 to `to`. Read by scripts/gen-redirects.mjs (writes the rules) and scripts/verify-build.mjs
 * (accepts these legacy URLs as resolved when their target is built).
 *
 * 2026-12-12: four generic "how to track a GSRTC bus" pages duplicated the homepage's own topic
 * and split its ranking for "gsrtc bus tracking" / "track bus gsrtc". City trackers,
 * /gsrtc-tracker, /st-bus-live-location and the Volvo page rank for distinct searches and stay.
 */
export const MERGED = [
  { from: 'gsrtc-tracking-app', to: '/' },
  { from: 'st-bus-tracking', to: '/' },
  { from: 'gsrtc-live-bus-tracking', to: '/' },
  { from: 'gsrtc-bus-arrival-alerts', to: '/' },
];
