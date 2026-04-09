import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import CustomCursor from './components/CustomCursor'
import BackgroundParticles from './components/BackgroundParticles'

const container = document.getElementById('root');
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <CustomCursor />
    <BackgroundParticles />
    <App />
  </React.StrictMode>,
)
