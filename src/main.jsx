import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import Suivi from './components/Suivi.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Suivi />
  </StrictMode>,
)
