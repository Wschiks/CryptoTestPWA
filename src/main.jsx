import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom"
import { registerSW } from 'virtual:pwa-register'

// Registreer service worker direct, geen const nodig
registerSW({
    onNeedRefresh() {
        console.log("⚡ Nieuwe versie beschikbaar. Refresh om de update te krijgen!")
    },
    onOfflineReady() {
        console.log("📱 App klaar voor offline gebruik 🚀")
    },
})

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </StrictMode>,
)
