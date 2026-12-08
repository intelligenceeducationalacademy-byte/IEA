import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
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

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
)
