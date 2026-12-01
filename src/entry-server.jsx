import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
export { getHead, siteOrigin, pages, sectionRoutes, allowIndexing, socialImagePath } from './seo.js'
export function render(path) { return renderToString(<App path={path} />) }
