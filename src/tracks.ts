// ── Tracks: the positionings the resume ships in ───────────────────────
// This is the single source for track identity. To rename, add, or remove a
// track, edit this file. TypeScript will then flag the spots that need to
// follow: the perTrack() calls in src/data/resume.ts. Also update the (not
// type-checked) check config in scripts/pdf.mjs by hand.
//
// One track is the normal case. Two positionings is a personal choice — mine —
// not something the app requires: set TRACKS to a single entry, trim the
// records below to match, and the switcher hides itself. perTrack() builds
// from TRACKS, so it keeps working at any count (a single-track resume can
// also just author plain values and never call it).

export const TRACKS = ["design-engineer"] as const;

export type Track = (typeof TRACKS)[number];

export const DEFAULT_TRACK: Track = "design-engineer";

// import.meta.env only exists under Vite (dev, build, or the app as rendered
// by pdf.mjs/publish.mjs's headless Chrome). scripts/docx.mjs, keywords.mjs,
// and letter.mjs bundle this file directly with rolldown via
// resume-data.mjs, entirely outside Vite, where import.meta.env is undefined
// — reading .BASE_URL off it there throws before any of those scripts get to
// run. Guarded so this module loads fine either way.
const BASE_URL = import.meta.env?.BASE_URL ?? "/";

// Labels for the screen-only track switcher. Unused while TRACKS has one
// entry (the switcher hides itself), kept typed for when there's more than one.
export const TRACK_LABELS: Record<Track, string> = {
  "design-engineer": "Resume",
};

// ── URLs ───────────────────────────────────────────────────────────────
// Each track is a path, so either positioning is a link you can drop into an
// application and a crawler can index separately. The default track keeps the
// bare root of wherever the app is mounted — import.meta.env.BASE_URL, not a
// hardcoded "/", so this stays correct under a subpath deploy (VITE_BASE=
// /resume/, see vite.config.ts) without hand-syncing the path here too.
export const TRACK_PATHS: Record<Track, string> = {
  "design-engineer": BASE_URL,
};

// Every path that resolves to a track, including aliases the canonical map
// above doesn't cover. Keys are compared with the trailing slash stripped.
export const TRACK_BY_PATH: Record<string, Track> = {};

// ── PDFs ───────────────────────────────────────────────────────────────
// KEEP IN SYNC with scripts/pdf.mjs, which derives the same filenames from
// its own NAME + per-track `name` config and is not type-checked. The two are
// hand-synced on purpose, matching the existing arrangement for the ATS check
// config; if they drift, the download button 404s.
const PDF_OWNER = "Monika Hoex";

const PDF_SUFFIX: Record<Track, string> = {
  "design-engineer": "Design-Engineer",
};

/**
 * Public path to a track's PDF. scripts/publish.mjs (batch 3) copies exactly
 * this file into dist/pdfs/. Cover letters are never copied.
 *
 * Base-relative like TRACK_PATHS: a plain href string in JSX isn't part of
 * Vite's asset pipeline, so it never gets the base prefix rewritten in for
 * it automatically the way index.html and CSS url()s do.
 */
export function pdfHref(track: Track): string {
  return `${BASE_URL}pdfs/${PDF_OWNER.replace(/\s+/g, "-")}-Resume-${PDF_SUFFIX[track]}.pdf`;
}

export const REPO_URL = "https://github.com/monika/resume";
// Origin only, no path: useDocumentMeta.ts appends TRACK_PATHS (which already
// carries the /resume prefix via BASE_URL) to build og:url / canonical, so a
// path here would double up into /resume/resume/. VITE_BASE must still be set
// to /resume/ for the deploy build (see package.json's "ship" script and
// vite.config.ts) so the two describe the same path.
export const SITE_URL = "https://monika.dev";
