import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Status from './Status.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Status />
  </StrictMode>,
)
