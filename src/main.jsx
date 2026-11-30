import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/fontes.css'
import './styles/global.css'
import App from './App.jsx'
import { LangProvider } from './context/LangContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider>
      <App />
    </LangProvider>
  </StrictMode>
)
