import { StrictMode } from 'react'
import { hydrateRoot, createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import './styles/index.css'
import './styles/site.css'
import './styles/diagrams.css'
import './styles/narrative.css'
import './styles/product-mock.css'
import './styles/theme-light.css'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Production pages are prerendered, so hydrate. In `vite dev` the root is empty.
if (container.childElementCount > 0) hydrateRoot(container, app)
else createRoot(container).render(app)
