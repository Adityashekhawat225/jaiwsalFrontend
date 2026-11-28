import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './fonts.css'
import './index.css'
import './theme.css'
import App from './App.jsx'
import { normalizePath } from './seo.js'

const path = normalizePath(window.location.pathname)
const root = document.getElementById('root')
const app = <StrictMode><App path={path} /></StrictMode>
// The production build contains the same content before JavaScript runs.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
