import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'
import Reels from './pages/Reels.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Reels />
  </StrictMode>,
)
