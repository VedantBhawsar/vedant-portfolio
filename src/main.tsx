import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './fonts'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App.tsx'
import { initAnalytics } from './lib/analytics'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Production HTML is prerendered, so attach to it. The dev server starts empty.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)

initAnalytics()
