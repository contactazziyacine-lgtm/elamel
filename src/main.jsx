import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { BASENAME } from './config.js'
import App from './App.jsx'
import './styles/global.css'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter basename={BASENAME}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Les pages publiques sont pré-rendues (SEO) : on hydrate. L'admin et la page 404 démarrent à vide.
if (container.firstElementChild) hydrateRoot(container, app)
else createRoot(container).render(app)
