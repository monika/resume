import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// Cover letters are per-application and must never reach the public site, so
// the letter registry is only bundled when INCLUDE_LETTERS=1 (npm run dev and
// npm run pdf). The deploy build (npm run build) resolves it to an empty stub
// instead, and ?letter=… falls back to the resume.
const includeLetters = process.env.INCLUDE_LETTERS === '1'
const lettersModule = includeLetters
  ? './src/data/letters.ts'
  : './src/data/letters.empty.ts'

// base defaults to "/" (subdomain or domain-root deploy). For a subpath
// deploy (example.com/resume/), set VITE_BASE=/resume/ at build time.
//
// Public assets referenced by an absolute /… path (fonts in resume.css,
// favicons in index.html) get the base prefixed in automatically, but only
// when Vite can find the file on disk at build time — the CI-restored
// licensed fonts need to exist in public/fonts/ before this build runs, or
// they're left unprefixed and 404 under a subpath. Assets referenced from a
// plain JS/JSX string (the avatar <img>, pdfHref() in tracks.ts) are outside
// Vite's asset pipeline and are made base-relative by hand instead, via
// import.meta.env.BASE_URL.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@letters': fileURLToPath(new URL(lettersModule, import.meta.url)),
    },
  },
})
