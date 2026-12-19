import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import IntroScene from './intro/intro.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <IntroScene />
  </StrictMode>,
)
