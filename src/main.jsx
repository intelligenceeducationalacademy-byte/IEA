import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.jsx'

// Mark images once they finish (or fail) loading, so CSS can stop the shimmer
// placeholder. load/error don't bubble, so listen in the capture phase.
const markImageDone = (e) => {
  if (e.target instanceof HTMLImageElement) e.target.dataset.loaded = 'true'
}
document.addEventListener('load', markImageDone, true)
document.addEventListener('error', markImageDone, true)

const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
)

// Pages are pre-rendered to HTML at build time (scripts/prerender.mjs). When this HTML was made for
// the current address, React attaches to it instead of drawing the page again.
const root = document.getElementById('root')
const clean = (p) => (p || '/').replace(/\/+$/, '') || '/'
if (root.dataset.ssr && clean(root.dataset.ssr) === clean(window.location.pathname)) {
  hydrateRoot(root, app)
  // Pre-rendered images may have loaded before this script ran: mark them once the page has settled.
  const markAll = () => document.querySelectorAll('img').forEach((img) => { if (img.complete) img.dataset.loaded = 'true' })
  if (document.readyState === 'complete') setTimeout(markAll, 500)
  else window.addEventListener('load', () => setTimeout(markAll, 0), { once: true })
} else {
  // Drawing from scratch (e.g. an address with no ready-made page): drop the build-time title and
  // meta tags first, because the page adds its own and they would be doubled.
  let inSeo = false
  for (const node of [...document.head.childNodes]) {
    if (node.nodeType === Node.COMMENT_NODE && node.data.trim() === 'seo:start') inSeo = true
    else if (node.nodeType === Node.COMMENT_NODE && node.data.trim() === 'seo:end') inSeo = false
    else if (inSeo) node.remove()
  }
  root.textContent = ''
  createRoot(root).render(app)
}
