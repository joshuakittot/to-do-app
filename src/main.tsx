import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Footer from './Footer.tsx'
import ToDo from './ToDo.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <ToDo/>
    <Footer/>
  </StrictMode>,
)
