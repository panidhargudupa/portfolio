import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'
import ComingSoon from './pages/ComingSoon.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ComingSoon />
  </StrictMode>,
)
