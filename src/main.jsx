import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/vendor/bootstrap/css/bootstrap.min.css'
import './assets/css/fontawesome.css'
import './assets/css/animate.css'
import './assets/css/templatemo-liberty-market.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
