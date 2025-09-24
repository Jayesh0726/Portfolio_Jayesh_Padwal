/// <reference lib="dom" />

import React from 'react'
import { createRoot } from 'react-dom/client'
// @ts-ignore - allow importing plain CSS without type declarations
import './index.css'
import App from './App.js'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
