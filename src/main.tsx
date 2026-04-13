import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { register } from 'extendable-media-recorder'
import { connect } from 'extendable-media-recorder-wav-encoder'
import './index.css'
import App from './App.tsx'

await register(await connect());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
