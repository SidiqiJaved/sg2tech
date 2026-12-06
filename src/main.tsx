import { StrictMode } from 'react'
import { hydrateRoot, createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import './styles/index.css'
import './styles/site.css'
import './styles/diagrams.css'
import './styles/narrative.css'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Design-review palettes. The condition is a build-time constant, so production drops the import.
if (import.meta.env.VITE_PREVIEW_TOOLS === 'true')
  void import('./preview/palette').then((m) => m.startPaletteSwitcher())

// Production pages are prerendered, so hydrate. In `vite dev` the root is empty.
if (container.childElementCount > 0) hydrateRoot(container, app)
else createRoot(container).render(app)
